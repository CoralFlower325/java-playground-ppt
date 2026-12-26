'use strict';

const { spawn } = require('child_process');
const crypto = require('crypto');
const fs = require('fs');
const path = require('path');
const { StringDecoder } = require('string_decoder');
const { killProcessTree, toPosixPath } = require('./env');
const { resolveCompilationUnit, parseJavacDiagnostics } = require('./compiler');

class RunManager {
  constructor(options) {
    this.projectRoot = path.resolve(options.projectRoot);
    this.workspaceManager = options.workspaceManager;
    this.buildBaseDir = path.join(
      path.resolve(options.buildBaseDir || path.join(this.projectRoot, '.build')),
      crypto.randomUUID()
    );
    this.timeoutMs = options.timeoutMs || 5 * 60 * 1000; // 5 minutes
    this.maxOutputBytes = options.maxOutputBytes || 1024 * 1024; // 1 MB
    this.sessions = new Map();
    this.checks = new Map();
  }

  cleanAllBuildDirs() {
    try {
      fs.rmSync(this.buildBaseDir, { recursive: true, force: true });
    } catch (_) {
      // ignore
    }
  }

  cleanBuildDir(dirPath) {
    const attempt = (retries) => {
      try {
        fs.rmSync(dirPath, { recursive: true, force: true });
      } catch (_) {
        if (retries > 0) {
          setTimeout(() => attempt(retries - 1), 150);
        }
      }
    };
    attempt(3);
  }

  pruneOldSessions() {
    const now = Date.now();
    for (const [id, session] of this.sessions.entries()) {
      if (session.done && now - session.endedAt > 5 * 60 * 1000) {
        this.sessions.delete(id);
      }
    }
  }

  emit(session, event, data) {
    const payload = { event, data };
    session.events.push(payload);
    const frame = `id: ${session.events.length}\nevent: ${event}\ndata: ${JSON.stringify(data)}\n\n`;
    for (const res of session.clients) {
      try {
        res.write(frame);
      } catch (_) {
        session.clients.delete(res);
      }
    }
  }

  finishSession(session, exitPayload) {
    if (session.done) return;
    session.done = true;
    session.endedAt = Date.now();
    if (session.timer) {
      clearTimeout(session.timer);
      session.timer = null;
    }
    session.child = null;
    this.emit(session, 'exit', {
      ...exitPayload,
      durationMs: Date.now() - session.startedAt,
    });
    for (const res of session.clients) {
      try {
        res.end();
      } catch (_) {
        // ignore
      }
    }
    session.clients.clear();
    if (session.buildDir) {
      this.cleanBuildDir(session.buildDir);
    }
  }

  startRun({ path: targetPath, scope = 'folder', mainClass, args = [], version, client, mode }) {
    this.pruneOldSessions();

    const unit = resolveCompilationUnit(this.workspaceManager, targetPath, scope);
    if (version)
      require('./library').checkVersion(this.workspaceManager.resolveSafe(targetPath).absPath, version);
    if (
      !Array.isArray(args) ||
      args.length > 100 ||
      args.some((a) => typeof a !== 'string' || a.includes('\0') || a.length > 4096)
    )
      throw new Error('运行参数格式或长度不正确');
    if (client && [...this.sessions.values()].some((s) => !s.done && s.client === client))
      throw Object.assign(new Error('当前页面已有运行任务'), { statusCode: 409 });
    const chosenMain = unit.entrypoints.some((e) => e.fqcn === mainClass) ? mainClass : unit.defaultMain;
    const limit =
      mode === 'gui'
        ? Math.max(this.timeoutMs, 1800000)
        : mode === 'loop'
          ? Math.min(this.timeoutMs, 15000)
          : this.timeoutMs;
    const runId = crypto.randomBytes(6).toString('hex');
    const buildDir = path.join(this.buildBaseDir, runId);
    fs.mkdirSync(buildDir, { recursive: true });

    const session = {
      id: runId,
      client,
      args,
      limit,
      mode,
      unit,
      mainClass: chosenMain,
      buildDir,
      phase: 'compiling',
      child: null,
      events: [],
      clients: new Set(),
      startedAt: Date.now(),
      endedAt: null,
      done: false,
      stoppedByUser: false,
      terminationReason: null,
      outputBytes: 0,
      timer: null,
    };

    this.sessions.set(runId, session);
    this.runCompileStage(session);

    return {
      runId,
      mainClass: chosenMain,
      files: unit.files,
      entrypoints: unit.entrypoints,
    };
  }

  getRelativeSpawnArg(absPath) {
    const rel = path.relative(this.projectRoot, absPath);
    if (!rel.startsWith('..') && !path.isAbsolute(rel)) {
      return toPosixPath(rel);
    }
    return absPath;
  }

  runCompileStage(session) {
    const { unit, buildDir } = session;
    this.emit(session, 'status', {
      phase: 'compiling',
      files: unit.files,
      mainClass: session.mainClass,
    });

    const relBuildDir = this.getRelativeSpawnArg(buildDir);
    const relSources = unit.files.map((relFile) =>
      this.getRelativeSpawnArg(path.join(this.workspaceManager.rootDir, relFile))
    );

    const javacArgs = ['-J-Dfile.encoding=UTF-8', '-encoding', 'UTF-8', '-d', relBuildDir];
    if (unit.sourceRootAbs) {
      javacArgs.push('-sourcepath', this.getRelativeSpawnArg(unit.sourceRootAbs));
    }
    javacArgs.push(...relSources);

    const spawnOpts = {
      cwd: this.projectRoot,
      windowsHide: true,
      detached: process.platform !== 'win32',
    };

    let javac;
    try {
      javac = spawn('javac', javacArgs, spawnOpts);
    } catch (err) {
      this.emit(session, 'stderr', { text: `无法启动 javac：${err.message}\n` });
      this.finishSession(session, { code: -1, reason: 'compile_error' });
      return;
    }

    session.child = javac;
    const outDecoder = new StringDecoder('utf8');
    const errDecoder = new StringDecoder('utf8');
    let stderrBuf = '';

    javac.stdout.on('data', (chunk) => {
      const text = outDecoder.write(chunk);
      if (text) this.emit(session, 'stdout', { text });
    });

    javac.stderr.on('data', (chunk) => {
      const text = errDecoder.write(chunk);
      if (text) {
        stderrBuf += text;
        this.emit(session, 'stderr', { text });
      }
    });

    javac.on('error', (err) => {
      const msg =
        err.code === 'ENOENT'
          ? '未检测到 javac 命令，请确认本机已安装 JDK 并配置好 PATH 环境变量。\n'
          : `启动 javac 失败：${err.message}\n`;
      this.emit(session, 'stderr', { text: msg });
      this.finishSession(session, { code: -1, reason: 'compile_error' });
    });

    javac.on('close', (code, signal) => {
      const remOut = outDecoder.end();
      if (remOut) this.emit(session, 'stdout', { text: remOut });
      const remErr = errDecoder.end();
      if (remErr) {
        stderrBuf += remErr;
        this.emit(session, 'stderr', { text: remErr });
      }

      if (session.done) return;

      const diagnostics = parseJavacDiagnostics(stderrBuf, this.projectRoot, this.workspaceManager.rootDir);
      if (diagnostics.length > 0) {
        this.emit(session, 'diagnostics', { diagnostics });
      }

      if (session.stoppedByUser) {
        this.finishSession(session, { code, signal, reason: 'stopped' });
        return;
      }

      if (code !== 0) {
        this.finishSession(session, { code, signal, reason: 'compile_error' });
        return;
      }

      if (!session.mainClass) {
        this.emit(session, 'stdout', {
          text: '编译成功（未找到 public static void main(String[] args) 入口方法，仅执行了语法检查）。\n',
        });
        this.finishSession(session, { code: 0, reason: 'compile_only' });
        return;
      }

      this.runJavaStage(session, relBuildDir);
    });
  }

  runJavaStage(session, relBuildDir) {
    session.phase = 'running';
    this.emit(session, 'status', {
      phase: 'running',
      mode: session.mode,
      limit: session.limit,
      mainClass: session.mainClass,
    });

    let runCwd;
    try {
      runCwd = require('./library').workingDirectory(session.unit, session.buildDir);
    } catch (err) {
      this.emit(session, 'stderr', { text: `无法准备运行目录：${err.message}\n` });
      this.finishSession(session, { code: -1, reason: 'runtime_error' });
      return;
    }
    const cpArg = toPosixPath(path.relative(runCwd, session.buildDir)) || '.';

    const javaArgs = [
      '-Dfile.encoding=UTF-8',
      '-Dstdout.encoding=UTF-8',
      '-Dstderr.encoding=UTF-8',
      '-cp',
      cpArg,
      session.mainClass,
      ...session.args,
    ];

    const spawnOpts = {
      cwd: runCwd,
      // Do NOT set windowsHide: true for `java` — on Windows, STARTF_USESHOWWINDOW=SW_HIDE
      // can hide the initial AWT Frame / Swing JFrame window.
      windowsHide: false,
      detached: process.platform !== 'win32',
    };

    let javaProc;
    try {
      javaProc = spawn('java', javaArgs, spawnOpts);
    } catch (err) {
      this.emit(session, 'stderr', { text: `无法启动 java：${err.message}\n` });
      this.finishSession(session, { code: -1, reason: 'runtime_error' });
      return;
    }

    session.child = javaProc;
    const outDecoder = new StringDecoder('utf8');
    const errDecoder = new StringDecoder('utf8');

    session.timer = setTimeout(() => {
      if (!session.done && session.child) {
        session.terminationReason = 'timeout';
        this.emit(session, 'stderr', {
          text: `\n[系统提示] 程序运行超过 ${Math.round(session.limit / 1000)} 秒，已自动停止。\n`,
        });
        killProcessTree(session.child);
      }
    }, session.limit);

    const handleOutput = (type, decoder, chunk) => {
      if (session.done || session.terminationReason === 'output_limit') return;
      session.outputBytes += chunk.length;
      if (session.outputBytes > this.maxOutputBytes) {
        session.terminationReason = 'output_limit';
        this.emit(session, 'stderr', {
          text: '\n[系统提示] 程序输出超过 1 MB 上限（可能存在死循环打印），已自动停止。\n',
        });
        killProcessTree(javaProc);
        return;
      }
      const text = decoder.write(chunk);
      if (text) this.emit(session, type, { text });
    };

    javaProc.stdout.on('data', (chunk) => handleOutput('stdout', outDecoder, chunk));
    javaProc.stderr.on('data', (chunk) => handleOutput('stderr', errDecoder, chunk));
    javaProc.stdin.on('error', () => {
      // Ignore EPIPE when program exits while writing stdin
    });

    javaProc.on('error', (err) => {
      this.emit(session, 'stderr', { text: `启动 java 失败：${err.message}\n` });
      this.finishSession(session, { code: -1, reason: 'runtime_error' });
    });

    javaProc.on('close', (code, signal) => {
      const remOut = outDecoder.end();
      if (remOut && session.terminationReason !== 'output_limit') {
        this.emit(session, 'stdout', { text: remOut });
      }
      const remErr = errDecoder.end();
      if (remErr && session.terminationReason !== 'output_limit') {
        this.emit(session, 'stderr', { text: remErr });
      }

      const reason = session.stoppedByUser
        ? 'stopped'
        : session.terminationReason || (code === 0 ? 'normal' : 'runtime_error');

      this.finishSession(session, { code, signal, reason });
    });
  }

  attachStream(runId, req, res) {
    const session = this.sessions.get(runId);
    if (!session) {
      return false;
    }

    res.writeHead(200, {
      'Content-Type': 'text/event-stream; charset=utf-8',
      'Cache-Control': 'no-cache, no-transform',
      Connection: 'keep-alive',
      'X-Accel-Buffering': 'no',
    });

    // Replay buffered events so fast runs never lose output
    const last = Number(req.headers['last-event-id']) || 0;
    for (const [index, item] of session.events.entries()) {
      if (index < last) continue;
      res.write(`id: ${index + 1}\nevent: ${item.event}\ndata: ${JSON.stringify(item.data)}\n\n`);
    }

    if (session.done) {
      res.end();
      return true;
    }

    session.clients.add(res);
    req.on('close', () => {
      session.clients.delete(res);
    });
    return true;
  }

  sendStdin(runId, data) {
    const session = this.sessions.get(runId);
    if (!session) {
      const err = new Error('运行会话不存在');
      err.statusCode = 404;
      throw err;
    }
    if (session.done || session.phase !== 'running' || !session.child || !session.child.stdin) {
      const err = new Error('当前程序未在等待输入状态');
      err.statusCode = 409;
      throw err;
    }
    if (session.child.stdin.writableEnded) {
      const err = new Error('标准输入流已关闭（已发送 EOF）');
      err.statusCode = 409;
      throw err;
    }
    session.child.stdin.write(String(data), 'utf8');
    return { sent: true };
  }

  sendEof(runId) {
    const session = this.sessions.get(runId);
    if (!session) {
      const err = new Error('运行会话不存在');
      err.statusCode = 404;
      throw err;
    }
    if (!session.done && session.child && session.child.stdin && !session.child.stdin.writableEnded) {
      session.child.stdin.end();
    }
    return { eof: true };
  }

  stopRun(runId) {
    const session = this.sessions.get(runId);
    if (!session) {
      const err = new Error('运行会话不存在');
      err.statusCode = 404;
      throw err;
    }
    if (!session.done) {
      session.stoppedByUser = true;
      if (session.child) {
        killProcessTree(session.child);
      } else {
        this.finishSession(session, { code: null, signal: 'SIGKILL', reason: 'stopped' });
      }
    }
    return { stopped: true };
  }

  checkSyntax({ path: targetPath, content, scope = 'folder', client = 'default' }) {
    return new Promise((resolve, reject) => {
      if (!targetPath || !String(targetPath).endsWith('.java')) {
        return resolve({ ok: true, diagnostics: [], durationMs: 0 });
      }

      let unit;
      try {
        unit = resolveCompilationUnit(this.workspaceManager, targetPath, scope);
      } catch (err) {
        return reject(err);
      }

      // Cancel previous in-flight live check to prevent javac pileup while typing
      const previous = this.checks.get(client);
      if (previous) {
        previous.cancelled = true;
        killProcessTree(previous.child);
      }
      const checkId = `check_${crypto.randomBytes(5).toString('hex')}`;
      const checkRoot = path.join(this.buildBaseDir, checkId);
      const shadowSrcRoot = path.join(checkRoot, 'src');
      const shadowOutDir = path.join(checkRoot, 'out');
      const shadowTargetAbs = path.join(shadowSrcRoot, unit.targetFile);

      try {
        fs.mkdirSync(path.dirname(shadowTargetAbs), { recursive: true });
        fs.mkdirSync(shadowOutDir, { recursive: true });
        fs.writeFileSync(shadowTargetAbs, typeof content === 'string' ? content : '', 'utf8');
      } catch (err) {
        this.cleanBuildDir(checkRoot);
        return reject(err);
      }

      const relOutDir = this.getRelativeSpawnArg(shadowOutDir);
      const relShadowTarget = this.getRelativeSpawnArg(shadowTargetAbs);
      const otherSources = unit.files
        .filter((f) => f !== unit.targetFile)
        .map((relFile) => this.getRelativeSpawnArg(path.join(this.workspaceManager.rootDir, relFile)));

      const javacArgs = ['-J-Dfile.encoding=UTF-8', '-encoding', 'UTF-8', '-d', relOutDir];
      if (unit.sourceRootAbs) {
        javacArgs.push('-sourcepath', this.getRelativeSpawnArg(unit.sourceRootAbs));
      }
      javacArgs.push(relShadowTarget, ...otherSources);

      const startedAt = Date.now();
      let javac;
      try {
        javac = spawn('javac', javacArgs, {
          cwd: this.projectRoot,
          windowsHide: true,
          detached: process.platform !== 'win32',
        });
      } catch (err) {
        this.cleanBuildDir(checkRoot);
        return reject(err);
      }

      const checkHandle = { child: javac, cancelled: false };
      this.checks.set(client, checkHandle);

      const errDecoder = new StringDecoder('utf8');
      let stderrBuf = '';

      javac.stderr.on('data', (chunk) => {
        stderrBuf += errDecoder.write(chunk);
      });

      javac.on('error', (err) => {
        if (this.checks.get(client) === checkHandle) this.checks.delete(client);
        this.cleanBuildDir(checkRoot);
        reject(err);
      });

      javac.on('close', (code) => {
        stderrBuf += errDecoder.end();
        if (this.checks.get(client) === checkHandle) this.checks.delete(client);
        this.cleanBuildDir(checkRoot);

        if (checkHandle.cancelled) {
          return resolve({ ok: true, cancelled: true, diagnostics: [], durationMs: Date.now() - startedAt });
        }

        const rawDiags = parseJavacDiagnostics(stderrBuf, this.projectRoot, this.workspaceManager.rootDir);

        // Map shadow file paths back to workspace-relative path of the edited file
        const shadowPrefixPosix = toPosixPath(path.relative(this.projectRoot, shadowSrcRoot)) + '/';
        const diagnostics = rawDiags.map((d) => {
          let file = d.file;
          if (file.includes(checkId)) {
            const idx = file.indexOf(shadowPrefixPosix);
            if (idx !== -1) {
              file = file.slice(idx + shadowPrefixPosix.length);
            } else {
              file = unit.targetFile;
            }
          }
          return { ...d, file };
        });

        resolve({
          ok: code === 0,
          diagnostics,
          durationMs: Date.now() - startedAt,
        });
      });
    });
  }

  cleanupAll() {
    for (const check of this.checks.values()) {
      check.cancelled = true;
      killProcessTree(check.child);
    }
    this.checks.clear();
    for (const session of this.sessions.values()) {
      if (!session.done && session.child) {
        session.stoppedByUser = true;
        killProcessTree(session.child);
      }
    }
    this.cleanAllBuildDirs();
  }
}

module.exports = {
  RunManager,
};

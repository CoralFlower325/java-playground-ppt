'use strict';

const http = require('http');
const fs = require('fs');
const path = require('path');
const { URL } = require('url');
const { detectEnvironment, openBrowser } = require('./lib/env');
const { WorkspaceManager, WorkspaceError } = require('./lib/workspace');
const { resolveCompilationUnit } = require('./lib/compiler');
const { RunManager } = require('./lib/runner');
const library = require('./lib/library');
const { createAiService } = require('./lib/ai');

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.ico': 'image/x-icon',
};

function sendJson(res, statusCode, payload) {
  const body = JSON.stringify(payload);
  res.writeHead(statusCode, {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store',
  });
  res.end(body);
}

function readJsonBody(req, limitBytes = 2 * 1024 * 1024) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    let total = 0;
    req.on('data', (chunk) => {
      total += chunk.length;
      if (total > limitBytes) {
        const err = new Error('请求体过大');
        err.statusCode = 413;
        reject(err);
        req.destroy();
        return;
      }
      chunks.push(chunk);
    });
    req.on('end', () => {
      if (chunks.length === 0) {
        resolve({});
        return;
      }
      try {
        resolve(JSON.parse(Buffer.concat(chunks).toString('utf8')));
      } catch (_) {
        const err = new Error('无效的 JSON 请求体');
        err.statusCode = 400;
        reject(err);
      }
    });
    req.on('error', reject);
  });
}

function createAppServer(options = {}) {
  const projectRoot = path.resolve(options.projectRoot || __dirname);
  const publicDir = path.resolve(options.publicDir || path.join(__dirname, 'public'));
  const workspaceDir = path.resolve(options.workspaceDir || path.join(projectRoot, 'workspace'));
  const buildBaseDir = path.resolve(options.buildBaseDir || path.join(projectRoot, '.build'));

  const workspace = new WorkspaceManager(workspaceDir);
  const runner = new RunManager({
    projectRoot,
    workspaceManager: workspace,
    buildBaseDir,
    timeoutMs: options.timeoutMs,
    maxOutputBytes: options.maxOutputBytes,
  });

  const envInfo = detectEnvironment(workspace.rootDir);
  const ai = createAiService(path.join(projectRoot, '.ai-settings.json'));

  const server = http.createServer(async (req, res) => {
    const parsedUrl = new URL(req.url, 'http://localhost');
    const pathname = parsedUrl.pathname;
    const method = req.method.toUpperCase();

    try {
      // API Routes
      if (pathname === '/api/info' && method === 'GET') {
        return sendJson(res, 200, envInfo);
      }

      if (pathname === '/api/ai/settings' && method === 'GET') {
        return sendJson(res, 200, ai.getSettings());
      }

      if (
        (pathname === '/api/ai/settings' && method === 'PUT') ||
        (['/api/ai/test', '/api/ai/ask'].includes(pathname) && method === 'POST')
      ) {
        const { origin, host, 'content-type': contentType } = req.headers;
        if (
          (origin && origin !== `http://${host}`) ||
          !/^application\/json(?:;|$)/i.test(contentType || '')
        ) {
          return sendJson(res, 403, { error: '请从本地 Java Playground PPT 页面使用 AI。' });
        }
        const body = (await readJsonBody(req)) || {};
        if (pathname === '/api/ai/settings') return sendJson(res, 200, ai.saveSettings(body));
        if (pathname === '/api/ai/test') return sendJson(res, 200, await ai.testConnection(body));
        if (body.stream === true) {
          const controller = new AbortController();
          res.once('close', () => controller.abort());
          const line = (obj) => {
            if (res.destroyed) return;
            if (!res.headersSent)
              res.writeHead(200, {
                'Content-Type': 'application/x-ndjson; charset=utf-8',
                'Cache-Control': 'no-store',
              });
            res.write(JSON.stringify(obj) + '\n');
          };
          try {
            await ai.ask(body, { signal: controller.signal, delta: (text) => line({ text }) });
            line({ done: true });
          } catch (err) {
            if (!res.headersSent) throw err;
            line({ error: err.message });
          }
          return res.end();
        }
        return sendJson(res, 200, await ai.ask(body));
      }

      if (pathname === '/api/practice' && method === 'POST') {
        const body = await readJsonBody(req);
        return sendJson(res, 201, library.practice(workspace, body.path, body.kind, body.challenge));
      }
      if (pathname === '/api/history' && method === 'GET') {
        const file = workspace.resolveSafe(parsedUrl.searchParams.get('path')).relPath;
        const items = library.history(workspace, file);
        const key = parsedUrl.searchParams.get('id');
        if (!key) return sendJson(res, 200, { items });
        if (!items.includes(key)) return sendJson(res, 404, { error: '没有这条历史记录' });
        return sendJson(res, 200, {
          content: fs.readFileSync(path.join(library.historyDir(workspace, file), key), 'utf8'),
        });
      }
      if (pathname === '/api/trash' && ['GET', 'POST'].includes(method)) {
        return sendJson(
          res,
          200,
          library.trash(workspace, method === 'POST' ? (await readJsonBody(req)).id : null)
        );
      }
      if (pathname === '/api/files' && method === 'GET') {
        return sendJson(res, 200, { tree: workspace.listTree() });
      }

      if (pathname === '/api/file' && method === 'GET') {
        const filePath = parsedUrl.searchParams.get('path') || '';
        return sendJson(res, 200, workspace.readFile(filePath));
      }

      if (pathname === '/api/file' && method === 'PUT') {
        const body = await readJsonBody(req);
        return sendJson(res, 200, workspace.writeFile(body.path, body.content, body.version));
      }

      if (pathname === '/api/file' && method === 'POST') {
        const body = await readJsonBody(req);
        return sendJson(res, 201, workspace.createEntry(body.path, body.type || 'file', body.content));
      }

      if (pathname === '/api/file/rename' && method === 'POST') {
        const body = await readJsonBody(req);
        return sendJson(res, 200, workspace.renameEntry(body.from, body.to));
      }

      if (pathname === '/api/file' && method === 'DELETE') {
        const filePath = parsedUrl.searchParams.get('path') || '';
        return sendJson(res, 200, workspace.deleteEntry(filePath));
      }

      if (pathname === '/api/entrypoints' && method === 'POST') {
        const body = await readJsonBody(req);
        const unit = resolveCompilationUnit(workspace, body.path, body.scope || 'folder');
        return sendJson(res, 200, unit);
      }

      if (pathname === '/api/check' && method === 'POST') {
        const body = await readJsonBody(req);
        const result = await runner.checkSyntax({
          path: body.path,
          content: body.content,
          client: body.client,
          scope: body.scope || 'folder',
        });
        return sendJson(res, 200, result);
      }

      if (pathname === '/api/run' && method === 'POST') {
        const body = await readJsonBody(req);
        const started = runner.startRun({
          path: body.path,
          client: body.client,
          scope: body.scope || 'folder',
          mainClass: body.mainClass,
          args: body.args,
          version: body.version,
          mode: body.mode,
        });
        return sendJson(res, 200, started);
      }

      const runMatch = pathname.match(/^\/api\/run\/([a-f0-9]+)\/(stream|stdin|eof|stop)$/);
      if (runMatch) {
        const runId = runMatch[1];
        const action = runMatch[2];

        if (action === 'stream' && method === 'GET') {
          const ok = runner.attachStream(runId, req, res);
          if (!ok) return sendJson(res, 404, { error: '运行会话不存在或已过期' });
          return;
        }
        if (action === 'stdin' && method === 'POST') {
          const body = await readJsonBody(req);
          return sendJson(res, 200, runner.sendStdin(runId, body.data ?? ''));
        }
        if (action === 'eof' && method === 'POST') {
          return sendJson(res, 200, runner.sendEof(runId));
        }
        if (action === 'stop' && method === 'POST') {
          return sendJson(res, 200, runner.stopRun(runId));
        }
      }

      if (pathname.startsWith('/api/')) {
        return sendJson(res, 404, { error: '未找到对应的 API 接口' });
      }

      // Static files from public/
      if (method !== 'GET' && method !== 'HEAD') {
        res.writeHead(405);
        res.end();
        return;
      }

      const safeReqPath = pathname === '/' ? '/index.html' : pathname;
      const decoded = decodeURIComponent(safeReqPath);
      const targetFile = path.resolve(publicDir, `.${decoded}`);
      const rel = path.relative(publicDir, targetFile);
      if (rel.startsWith('..') || path.isAbsolute(rel)) {
        res.writeHead(403);
        res.end('Forbidden');
        return;
      }

      if (!fs.existsSync(targetFile) || !fs.statSync(targetFile).isFile()) {
        res.writeHead(404);
        res.end('Not Found');
        return;
      }

      const ext = path.extname(targetFile).toLowerCase();
      res.writeHead(200, {
        'Content-Type': MIME_TYPES[ext] || 'application/octet-stream',
        'Cache-Control': 'no-cache',
      });
      if (method === 'HEAD') {
        res.end();
      } else {
        fs.createReadStream(targetFile).pipe(res);
      }
    } catch (err) {
      const status = err instanceof WorkspaceError ? err.statusCode : err.statusCode || 500;
      return sendJson(res, status, { error: err.message || '服务器内部错误' });
    }
  });

  server.cleanup = () => runner.cleanupAll();
  return server;
}

function listenWithFallback(server, startPort, maxTries = 20) {
  return new Promise((resolve, reject) => {
    let port = startPort;
    let tries = 0;

    const onError = (err) => {
      if (err.code === 'EADDRINUSE' && tries < maxTries) {
        tries++;
        port++;
        server.listen(port, '127.0.0.1');
      } else {
        reject(err);
      }
    };

    server.on('error', onError);
    server.once('listening', () => {
      server.removeListener('error', onError);
      resolve(server.address().port);
    });
    server.listen(port, '127.0.0.1');
  });
}

if (require.main === module) {
  const args = process.argv.slice(2);
  const shouldOpen = args.includes('--open');
  const preferredPort = parseInt(process.env.PORT || '3466', 10) || 3466;
  const server = createAppServer();

  const shutdown = () => {
    server.cleanup();
    server.close(() => process.exit(0));
    setTimeout(() => process.exit(0), 500).unref();
  };

  process.on('SIGINT', shutdown);
  process.on('SIGTERM', shutdown);

  listenWithFallback(server, preferredPort)
    .then((actualPort) => {
      const url = `http://127.0.0.1:${actualPort}`;
      console.log('');
      console.log('  =================================================');
      console.log('   Java Playground PPT 已启动');
      console.log(`   访问地址: ${url}`);
      console.log('   按 Ctrl + C 可停止服务');
      console.log('  =================================================');
      console.log('');
      if (shouldOpen) {
        openBrowser(url);
      }
    })
    .catch((err) => {
      console.error('启动服务失败:', err.message);
      process.exit(1);
    });
}

module.exports = {
  createAppServer,
  listenWithFallback,
};

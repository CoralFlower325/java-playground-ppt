'use strict';

const library = require('./library');
const fs = require('fs');
const path = require('path');
const { toPosixPath } = require('./env');

const IGNORED_NAMES = new Set(['.DS_Store', 'Thumbs.db', '.git', '.build', 'desktop.ini']);
const INVALID_SEGMENT_RE = /[<>:"|?*\x00-\x1f]/;

class WorkspaceError extends Error {
  constructor(message, statusCode = 400) {
    super(message);
    this.name = 'WorkspaceError';
    this.statusCode = statusCode;
  }
}

class WorkspaceManager {
  constructor(rootDir) {
    this.rootDir = path.resolve(rootDir);
    fs.mkdirSync(this.rootDir, { recursive: true });
  }

  normalizeRelativePath(relPath) {
    if (typeof relPath !== 'string') {
      throw new WorkspaceError('路径不能为空');
    }
    const cleaned = relPath
      .replace(/\\/g, '/')
      .trim()
      .replace(/^\/+|\/+$/g, '');
    if (!cleaned) {
      return '';
    }
    const segments = cleaned.split('/');
    for (const seg of segments) {
      if (!seg || seg === '.' || seg === '..') {
        throw new WorkspaceError('非法路径：不允许包含 . 或 ..');
      }
      if (seg.startsWith('.') || /[. ]$/.test(seg) || IGNORED_NAMES.has(seg)) {
        throw new WorkspaceError(`不允许访问受保护路径：${seg}`);
      }
      if (INVALID_SEGMENT_RE.test(seg)) {
        throw new WorkspaceError(`文件名包含非法字符：${seg}`);
      }
    }
    return segments.join('/');
  }

  resolveSafe(relPath, allowRoot = false) {
    const normalized = this.normalizeRelativePath(relPath);
    if (!normalized) {
      if (allowRoot) {
        return { relPath: '', absPath: this.rootDir };
      }
      throw new WorkspaceError('路径不能为空');
    }
    const absPath = path.resolve(this.rootDir, normalized);
    const relativeCheck = path.relative(this.rootDir, absPath);
    if (
      relativeCheck.startsWith('..') ||
      path.isAbsolute(relativeCheck) ||
      (!allowRoot && relativeCheck === '')
    ) {
      throw new WorkspaceError('禁止访问工作区以外的路径', 403);
    }
    let current = this.rootDir;
    for (const segment of normalized.split('/')) {
      current = path.join(current, segment);
      if (fs.existsSync(current) && fs.lstatSync(current).isSymbolicLink())
        throw new WorkspaceError('不支持符号链接', 403);
    }
    return { relPath: toPosixPath(relativeCheck), absPath };
  }

  listTree() {
    const walk = (absDir, relDir) => {
      const entries = fs.readdirSync(absDir, { withFileTypes: true });
      const dirs = [];
      const files = [];

      for (const entry of entries) {
        if (IGNORED_NAMES.has(entry.name) || entry.name.startsWith('.')) {
          continue;
        }
        const entryRel = relDir ? `${relDir}/${entry.name}` : entry.name;
        const entryAbs = path.join(absDir, entry.name);
        if (entry.isDirectory()) {
          dirs.push({
            name: entry.name,
            path: entryRel,
            type: 'dir',
            children: walk(entryAbs, entryRel),
          });
        } else if (entry.isFile()) {
          files.push({
            name: entry.name,
            path: entryRel,
            type: 'file',
          });
        }
      }

      const sortByName = (a, b) => a.name.localeCompare(b.name, 'zh-CN', { numeric: true });
      dirs.sort(sortByName);
      files.sort(sortByName);
      return [...dirs, ...files];
    };

    return walk(this.rootDir, '');
  }

  readFile(relPath) {
    const { relPath: cleanRel, absPath } = this.resolveSafe(relPath);
    if (!fs.existsSync(absPath)) {
      throw new WorkspaceError(`文件不存在：${cleanRel}`, 404);
    }
    const stat = fs.statSync(absPath);
    if (!stat.isFile()) {
      throw new WorkspaceError(`目标不是文件：${cleanRel}`, 400);
    }
    const content = fs.readFileSync(absPath, 'utf8');
    return {
      path: cleanRel,
      content,
      version: library.version(content),
      protected: library.library.test(cleanRel),
    };
  }

  writeFile(relPath, content, expected) {
    return library.write(this, relPath, content, expected);
  }

  detectSiblingPackage(absDir) {
    if (!fs.existsSync(absDir)) {
      return null;
    }
    const entries = fs.readdirSync(absDir, { withFileTypes: true });
    for (const entry of entries) {
      if (entry.isFile() && entry.name.endsWith('.java')) {
        try {
          const text = fs.readFileSync(path.join(absDir, entry.name), 'utf8');
          const m = text.match(/^\s*package\s+([\p{L}_$][\p{L}\p{N}_$.]*)\s*;/mu);
          if (m) return m[1];
        } catch (_) {
          // ignore
        }
      }
    }
    return null;
  }

  hasSiblingMain(absDir) {
    if (!fs.existsSync(absDir)) {
      return false;
    }
    const entries = fs.readdirSync(absDir, { withFileTypes: true });
    for (const entry of entries) {
      if (entry.isFile() && entry.name.endsWith('.java')) {
        try {
          const text = fs.readFileSync(path.join(absDir, entry.name), 'utf8');
          if (/\bvoid\s+main\s*\(/.test(text)) {
            return true;
          }
        } catch (_) {
          // ignore
        }
      }
    }
    return false;
  }

  generateJavaScaffold(relPath, absPath) {
    const baseName = path.basename(relPath, '.java');
    if (
      !/^[\p{ID_Start}_$][\p{ID_Continue}$]*$/u.test(baseName) ||
      /^(?:abstract|assert|boolean|break|byte|case|catch|char|class|const|continue|default|do|double|else|enum|extends|final|finally|float|for|goto|if|implements|import|instanceof|int|interface|long|native|new|package|private|protected|public|return|short|static|strictfp|super|switch|synchronized|this|throw|throws|transient|try|void|volatile|while|true|false|null)$/.test(
        baseName
      )
    )
      throw new WorkspaceError('请输入合法的 Java 类名，例如 成绩查询 或 ScoreReport');
    const className = baseName;
    const parentDir = path.dirname(absPath);
    const pkg = this.detectSiblingPackage(parentDir);
    const pkgLine = pkg ? `package ${pkg};\n\n` : '';
    const siblingHasMain = this.hasSiblingMain(parentDir);
    const includeMain = !siblingHasMain || /main|test|demo|app/i.test(className);

    if (includeMain) {
      return (
        `${pkgLine}public class ${className} {\n` +
        `    public static void main(String[] args) {\n` +
        `        System.out.println("Hello from ${className}!");\n` +
        `    }\n` +
        `}\n`
      );
    }

    return `${pkgLine}public class ${className} {\n` + `    \n` + `}\n`;
  }

  createEntry(relPath, type = 'file', content) {
    const { relPath: cleanRel, absPath } = this.resolveSafe(relPath);
    library.writable(cleanRel);
    if (fs.existsSync(absPath)) {
      throw new WorkspaceError(`目标已存在：${cleanRel}`, 409);
    }
    if (type === 'dir') {
      fs.mkdirSync(absPath, { recursive: true });
      return { path: cleanRel, type: 'dir' };
    }
    if (type !== 'file') {
      throw new WorkspaceError(`不支持的创建类型：${type}`);
    }
    fs.mkdirSync(path.dirname(absPath), { recursive: true });
    let finalContent = typeof content === 'string' ? content : '';
    if (content === undefined && cleanRel.endsWith('.java')) {
      finalContent = this.generateJavaScaffold(cleanRel, absPath);
    }
    fs.writeFileSync(absPath, finalContent, { flag: 'wx', encoding: 'utf8' });
    return { path: cleanRel, type: 'file', content: finalContent };
  }

  renameEntry(fromRel, toRel) {
    const from = this.resolveSafe(fromRel);
    const to = this.resolveSafe(toRel);
    library.writable(from.relPath);
    library.writable(to.relPath);
    if (!fs.existsSync(from.absPath)) {
      throw new WorkspaceError(`源路径不存在：${from.relPath}`, 404);
    }
    if (from.absPath === to.absPath) {
      return { from: from.relPath, to: to.relPath };
    }
    if (fs.existsSync(to.absPath)) {
      throw new WorkspaceError(`目标已存在：${to.relPath}`, 409);
    }
    const relIntoSelf = path.relative(from.absPath, to.absPath);
    if (relIntoSelf && !relIntoSelf.startsWith('..') && !path.isAbsolute(relIntoSelf)) {
      throw new WorkspaceError('不能将文件夹移动到自身内部', 400);
    }
    fs.mkdirSync(path.dirname(to.absPath), { recursive: true });
    fs.renameSync(from.absPath, to.absPath);
    return { from: from.relPath, to: to.relPath };
  }

  deleteEntry(relPath) {
    const { relPath: cleanRel, absPath } = this.resolveSafe(relPath);
    if (!fs.existsSync(absPath)) {
      throw new WorkspaceError(`目标不存在：${cleanRel}`, 404);
    }
    return library.recycle(this, cleanRel);
  }
}

module.exports = {
  WorkspaceManager,
  WorkspaceError,
};

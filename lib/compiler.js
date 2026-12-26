'use strict';

const fs = require('fs');
const path = require('path');
const { toPosixPath } = require('./env');

/**
 * Strip comments and string/char literals while preserving line count & braces
 * so static Java parsing for package/class/main won't be fooled by comments.
 */
function stripCommentsAndLiterals(source) {
  let out = '';
  let i = 0;
  const n = source.length;
  while (i < n) {
    const ch = source[i];
    const next = source[i + 1];
    if (ch === '/' && next === '/') {
      i += 2;
      while (i < n && source[i] !== '\n') i++;
      continue;
    }
    if (ch === '/' && next === '*') {
      i += 2;
      while (i < n && !(source[i] === '*' && source[i + 1] === '/')) {
        if (source[i] === '\n') out += '\n';
        i++;
      }
      i += 2;
      continue;
    }
    if (ch === '"') {
      out += ' ';
      i++;
      while (i < n && source[i] !== '"') {
        if (source[i] === '\\' && i + 1 < n) {
          i += 2;
        } else {
          if (source[i] === '\n') out += '\n';
          i++;
        }
      }
      i++;
      continue;
    }
    if (ch === "'") {
      out += ' ';
      i++;
      while (i < n && source[i] !== "'") {
        if (source[i] === '\\' && i + 1 < n) {
          i += 2;
        } else {
          i++;
        }
      }
      i++;
      continue;
    }
    out += ch;
    i++;
  }
  return out;
}

const MAIN_METHOD_RE =
  /((?:(?:public|static|final|synchronized|strictfp)\s+)+)void\s+main\s*\(\s*(?:final\s+)?(?:java\.lang\.)?String\s*(?:\[\s*\]\s*[\p{ID_Continue}$]+|[\p{ID_Continue}$]+\s*\[\s*\]|\.\.\.\s*[\p{ID_Continue}$]+)\s*\)/u;

// Walk declaration scopes so a nested class cannot lend its main to its parent.
function parseJavaSource(source, relPath) {
  const clean = stripCommentsAndLiterals(source);
  const packageName = clean.match(/\bpackage\s+([\p{ID_Continue}$.]+)\s*;/u)?.[1] || null;
  const classes = [],
    stack = [];
  let start = 0;
  for (const m of clean.matchAll(/[{};]/g)) {
    const head = clean.slice(start, m.index);
    start = m.index + 1;
    if (m[0] === '}') {
      stack.pop();
      continue;
    }
    const parent = stack[stack.length - 1];
    if (stack.length && !parent) {
      if (m[0] === '{') stack.push(null);
      continue;
    }
    const def = head.match(/\b(class|interface|enum)\s+([\p{ID_Start}_$][\p{ID_Continue}$]*)/u);
    if (def && m[0] === '{') {
      const simpleName = (parent ? parent.simpleName + '$' : '') + def[2];
      const cls = {
        simpleName,
        fqcn: (packageName ? packageName + '.' : '') + simpleName,
        hasMain: false,
        file: relPath,
        kind: def[1],
      };
      classes.push(cls);
      stack.push(cls);
    } else {
      const mods = head.match(MAIN_METHOD_RE)?.[1];
      if (
        parent &&
        mods &&
        /\bstatic\b/.test(mods) &&
        (/\bpublic\b/.test(mods) || parent.kind === 'interface')
      )
        parent.hasMain = true;
      if (m[0] === '{') stack.push(null);
    }
  }
  return { file: relPath, packageName, classes, mainClasses: classes.filter((c) => c.hasMain) };
}

function collectJavaFilesRecursive(absDir, workspaceRoot, results) {
  if (!fs.existsSync(absDir)) return;
  const entries = fs.readdirSync(absDir, { withFileTypes: true });
  for (const entry of entries) {
    if (entry.name.startsWith('.')) continue;
    const full = path.join(absDir, entry.name);
    if (entry.isDirectory()) {
      collectJavaFilesRecursive(full, workspaceRoot, results);
    } else if (entry.isFile() && entry.name.endsWith('.java')) {
      results.push(toPosixPath(path.relative(workspaceRoot, full)));
    }
  }
}

function collectJavaFilesFlat(absDir, workspaceRoot, results) {
  if (!fs.existsSync(absDir)) return;
  const entries = fs.readdirSync(absDir, { withFileTypes: true });
  for (const entry of entries) {
    if (entry.name.startsWith('.')) continue;
    if (entry.isFile() && entry.name.endsWith('.java')) {
      const full = path.join(absDir, entry.name);
      results.push(toPosixPath(path.relative(workspaceRoot, full)));
    }
  }
}

/**
 * Determine compilation unit, sourcepath (for cross-package imports), and runCwd
 * (so Eclipse-style `src/` + `data/student_score.txt` projects work out of the box).
 */
function resolveCompilationUnit(workspaceManager, targetRelPath, scope = 'folder') {
  const { relPath: cleanRel, absPath: targetAbs } = workspaceManager.resolveSafe(targetRelPath);
  if (!fs.existsSync(targetAbs) || !fs.statSync(targetAbs).isFile()) {
    throw new Error(`找不到源文件：${cleanRel}`);
  }
  if (!cleanRel.endsWith('.java')) {
    throw new Error(`当前文件不是 .java 源文件：${cleanRel}`);
  }

  const targetSource = fs.readFileSync(targetAbs, 'utf8');
  const targetParsed = parseJavaSource(targetSource, cleanRel);
  const fileDir = path.dirname(targetAbs);
  const relDirParts = toPosixPath(path.relative(workspaceManager.rootDir, fileDir))
    .split('/')
    .filter(Boolean);

  // Detect source root (for -sourcepath) and project root (for java runCwd)
  let sourceRootAbs = null;
  let runCwdAbs = fileDir;

  if (targetParsed.packageName) {
    const pkgParts = targetParsed.packageName.split('.');
    const matchesPackage =
      relDirParts.length >= pkgParts.length &&
      pkgParts.every((part, idx) => relDirParts[relDirParts.length - pkgParts.length + idx] === part);

    if (matchesPackage) {
      const rootParts = relDirParts.slice(0, relDirParts.length - pkgParts.length);
      sourceRootAbs =
        rootParts.length === 0 ? workspaceManager.rootDir : path.join(workspaceManager.rootDir, ...rootParts);

      // If sourceRoot ends with `src`, Eclipse/IDEA project root is its parent folder
      if (rootParts.length >= 1 && rootParts[rootParts.length - 1].toLowerCase() === 'src') {
        runCwdAbs = path.dirname(sourceRootAbs);
      } else {
        runCwdAbs = sourceRootAbs;
      }
    }
  } else {
    // Even without a package, if placed inside `<proj>/src/...`, resolve runCwd to `<proj>`
    const srcIdx = relDirParts.findIndex((p) => p.toLowerCase() === 'src');
    if (srcIdx > 0) {
      runCwdAbs = path.join(workspaceManager.rootDir, ...relDirParts.slice(0, srcIdx));
      sourceRootAbs = path.join(workspaceManager.rootDir, ...relDirParts.slice(0, srcIdx + 1));
    }
  }

  let files = [];
  if (scope === 'file') {
    files = [cleanRel];
  } else {
    // Compile all .java files in the current file's folder (and sub-packages).
    // Because `-sourcepath` is also passed to javac, imports from sibling packages
    // under the same `src/` root resolve automatically without failing on unrelated
    // unrelated examples in other packages.
    const isAtWorkspaceRoot = path.resolve(fileDir) === workspaceManager.rootDir;
    if (isAtWorkspaceRoot) {
      collectJavaFilesFlat(fileDir, workspaceManager.rootDir, files);
    } else {
      collectJavaFilesRecursive(fileDir, workspaceManager.rootDir, files);
    }

    if (!files.includes(cleanRel)) {
      files.push(cleanRel);
    }
    files.sort((a, b) => a.localeCompare(b));
  }

  const entrypoints = [];
  for (const relFile of files) {
    const parsed =
      relFile === cleanRel
        ? targetParsed
        : parseJavaSource(fs.readFileSync(path.join(workspaceManager.rootDir, relFile), 'utf8'), relFile);
    for (const mainCls of parsed.mainClasses) {
      entrypoints.push({
        fqcn: mainCls.fqcn,
        simpleName: mainCls.simpleName,
        file: relFile,
        isCurrentFile: relFile === cleanRel,
      });
    }
  }

  entrypoints.sort((a, b) => {
    if (a.isCurrentFile !== b.isCurrentFile) return a.isCurrentFile ? -1 : 1;
    return a.fqcn.localeCompare(b.fqcn);
  });

  const defaultMain = entrypoints.length > 0 ? entrypoints[0].fqcn : null;

  return {
    targetFile: cleanRel,
    scope,
    files,
    entrypoints,
    defaultMain,
    sourceRootAbs,
    runCwdAbs,
  };
}

/**
 * Parse javac stderr diagnostics (supports both English and Chinese locales, Windows & macOS paths).
 */
function parseJavacDiagnostics(stderrText, projectRoot, workspaceRoot) {
  const lines = String(stderrText || '').split(/\r?\n/);
  const diagnostics = [];
  const headerRe = /^(.+?\.java):(\d+):\s*(error|错误|warning|警告|note|注):\s*(.+)$/i;

  for (let i = 0; i < lines.length; i++) {
    const match = lines[i].match(headerRe);
    if (!match) continue;

    const rawFile = match[1].trim();
    const lineNum = parseInt(match[2], 10);
    const rawSeverity = match[3].toLowerCase();
    const message = match[4].trim();

    let severity = 'error';
    if (rawSeverity === 'warning' || rawSeverity === '警告') severity = 'warning';
    else if (rawSeverity === 'note' || rawSeverity === '注') severity = 'note';

    const resolvedAbs = path.isAbsolute(rawFile) ? path.resolve(rawFile) : path.resolve(projectRoot, rawFile);
    let workspaceRel = toPosixPath(path.relative(workspaceRoot, resolvedAbs));
    if (workspaceRel.startsWith('..') || path.isAbsolute(workspaceRel)) {
      workspaceRel = toPosixPath(rawFile);
    }

    let column = 1;
    let snippet = '';
    const extraLines = [lines[i]];
    if (i + 1 < lines.length && !headerRe.test(lines[i + 1])) {
      snippet = lines[i + 1];
      extraLines.push(lines[i + 1]);
      if (i + 2 < lines.length && /^\s*\^\s*$/.test(lines[i + 2])) {
        column = lines[i + 2].indexOf('^') + 1;
        extraLines.push(lines[i + 2]);
      }
    }

    diagnostics.push({
      file: workspaceRel,
      line: lineNum,
      column,
      severity,
      message,
      snippet,
      raw: extraLines.join('\n'),
    });
  }

  return diagnostics;
}

module.exports = {
  stripCommentsAndLiterals,
  parseJavaSource,
  resolveCompilationUnit,
  parseJavacDiagnostics,
};

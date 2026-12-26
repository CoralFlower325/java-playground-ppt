'use strict';
const fs = require('fs');
const path = require('path');
const { randomUUID, createHash } = require('crypto');

const library = /^PPT示例(?:\/|$)/i;
const fail = (message, statusCode = 400) => {
  throw Object.assign(new Error(message), { statusCode });
};
const version = (content) => createHash('sha256').update(content).digest('base64url');
function writable(name) {
  if (library.test(name)) fail('课程原件受保护，请先创建练习副本。', 403);
}
function atomic(file, text) {
  const tmp = path.join(path.dirname(file), `.${randomUUID()}.tmp`);
  try {
    fs.writeFileSync(tmp, text, { flag: 'wx', encoding: 'utf8' });
    fs.renameSync(tmp, file);
  } finally {
    fs.rmSync(tmp, { force: true });
  }
}
function checkVersion(file, expected) {
  if (!fs.existsSync(file) || expected !== version(fs.readFileSync(file))) {
    fail('磁盘文件已变化，已保留你的草稿。可对比磁盘版本或另存。', 409);
  }
}
function historyDir(ws, name) {
  return path.join(ws.rootDir, '.studio', 'history', version(name));
}
function history(ws, name) {
  const dir = historyDir(ws, name);
  return fs.existsSync(dir)
    ? fs
        .readdirSync(dir)
        .filter((x) => /^\d+-[\da-f-]+$/.test(x))
        .sort()
        .reverse()
    : [];
}
function write(ws, name, content, expected) {
  const { relPath, absPath } = ws.resolveSafe(name);
  writable(relPath);
  if (typeof content !== 'string') fail('内容必须是文本');
  checkVersion(absPath, expected);
  const bytes = fs.readFileSync(absPath);
  if (version(bytes) !== version(content)) {
    const dir = historyDir(ws, relPath);
    fs.mkdirSync(dir, { recursive: true });
    atomic(path.join(dir, `${Date.now()}-${randomUUID()}`), bytes);
    for (const item of history(ws, relPath).slice(15)) fs.unlinkSync(path.join(dir, item));
    checkVersion(absPath, expected);
    atomic(absPath, content);
  }
  return { path: relPath, saved: true, version: version(content) };
}
function recycle(ws, name) {
  const file = ws.resolveSafe(name);
  writable(file.relPath);
  const dir = path.join(ws.rootDir, '.studio', 'trash', `${Date.now()}-${randomUUID()}`);
  fs.mkdirSync(dir, { recursive: true });
  atomic(path.join(dir, 'source'), file.relPath);
  fs.renameSync(file.absPath, path.join(dir, 'data'));
  return { path: file.relPath, deleted: true };
}
function trash(ws, restore) {
  const dir = path.join(ws.rootDir, '.studio', 'trash');
  const items = fs.existsSync(dir)
    ? fs
        .readdirSync(dir)
        .filter((k) => fs.existsSync(path.join(dir, k, 'data')))
        .sort()
        .reverse()
        .map((id) => ({
          id,
          path: fs.readFileSync(path.join(dir, id, 'source'), 'utf8'),
        }))
    : [];
  if (!restore) return { items };
  const item = items.find((i) => i.id === restore);
  if (!item) fail('回收站中未找到该记录', 404);
  const file = ws.resolveSafe(item.path);
  writable(file.relPath);
  if (fs.existsSync(file.absPath)) fail('原位置已有同名文件，请先改名', 409);
  fs.mkdirSync(path.dirname(file.absPath), { recursive: true });
  fs.renameSync(path.join(dir, item.id, 'data'), file.absPath);
  return item;
}
function copyTree(from, to, replace) {
  fs.mkdirSync(to, { recursive: true });
  for (const entry of fs.readdirSync(from, { withFileTypes: true })) {
    if (entry.name.startsWith('.')) continue;
    const a = path.join(from, entry.name),
      b = path.join(to, entry.name);
    if (entry.isDirectory()) copyTree(a, b, replace);
    else if (entry.isFile()) {
      if (a === replace?.path) fs.writeFileSync(b, replace.text, { flag: 'wx', encoding: 'utf8' });
      else fs.copyFileSync(a, b, fs.constants.COPYFILE_EXCL);
    }
  }
}
// Relative file writes in a course demonstration must not change the next run.
function workingDirectory(unit, buildDir) {
  if (!library.test(unit.targetFile)) return unit.runCwdAbs;
  const scratch = path.join(buildDir, '.course');
  copyTree(unit.runCwdAbs, scratch);
  return scratch;
}
// Preserve the source root and course data alongside related classes.
function practice(ws, name, kind, challenge) {
  const src = ws.resolveSafe(name);
  if (!library.test(src.relPath) || !fs.statSync(src.absPath).isFile()) fail('请在课程文件中创建练习');
  const parts = src.relPath.split('/');
  const depth = parts[1] === '挑错练习' ? 3 : 2;
  const unit = parts.slice(0, depth).join('/');
  const sub = parts.slice(depth).join('/');
  const label = kind === 'challenge' ? '挑战' : '练习';
  if (kind === 'challenge' && (typeof challenge !== 'string' || !challenge.trim())) fail('缺少挑战题面');
  const base = `我的练习/${label}/${unit}`;
  let folder = base;
  for (let i = 2; fs.existsSync(ws.resolveSafe(folder).absPath); i++) folder = `${base} (${i})`;
  const dest = ws.resolveSafe(folder).absPath;
  copyTree(
    ws.resolveSafe(unit).absPath,
    dest,
    kind === 'challenge' ? { path: src.absPath, text: challenge } : null
  );
  return { path: `${folder}/${sub}`, folder, unit };
}
module.exports = {
  version,
  library,
  writable,
  write,
  checkVersion,
  recycle,
  trash,
  history,
  historyDir,
  practice,
  workingDirectory,
};

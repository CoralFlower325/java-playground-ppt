'use strict';
const assert = require('assert');
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const { WorkspaceManager } = require('../lib/workspace');
const { resolveCompilationUnit, stripCommentsAndLiterals } = require('../lib/compiler');
const workspace = new WorkspaceManager(path.resolve(__dirname, '../workspace'));
const root = path.resolve(__dirname, '../public');
const catalog = {};
vm.runInNewContext(fs.readFileSync(path.join(root, 'ppt-catalog.js'), 'utf8'), { window: catalog });
const chapters = [
  ...catalog.PPT_CHAPTERS,
  ...catalog.PPT_CHAPTER_FILES.map((file) => JSON.parse(fs.readFileSync(path.join(root, file), 'utf8'))),
];
const all = chapters.flatMap((ch) => ch.examples);
const ids = new Set(all.map((ex) => ex.id));
assert.strictEqual(ids.size, all.length, 'Duplicate exercise IDs');
assert.strictEqual(new Set(all.map((ex) => ex.path)).size, all.length, 'Duplicate source paths');
const lessons = {};
vm.runInNewContext(fs.readFileSync(path.join(root, 'lessons.js'), 'utf8'), lessons);
const { byPath, main } = lessons.courseIndex(chapters);
for (const ex of all) {
  const entry = byPath.get(ex.path);
  assert.strictEqual(entry.example, ex, `Lost file: ${ex.id}`);
  assert.ok(!ex.supplement && ex.sourceNote.includes('.pdf'), `No slide source: ${ex.id}`);
  for (const file of [ex.path, ...ex.relatedFiles]) {
    assert.ok(file.startsWith('PPT示例/') && !file.includes('..'), `Outside PPT library: ${file}`);
  }
  assert.ok(ex.original?.trim(), `No slide material: ${ex.id}`);
  assert.ok(entry.group?.parts.includes(ex), `Unreachable fragment: ${ex.id}`);
  assert.ok(main.includes(entry.group.lead), `Invalid lesson: ${ex.id}`);
  assert.strictEqual(entry.group.lead.section.split(' ')[0], ex.section.split(' ')[0], ex.id);
}
const runtime = main.filter((e) => e.section.startsWith('5.1 '));
assert.strictEqual(runtime.length, 2);
assert.strictEqual(byPath.get(runtime[1].path).group.parts.length, 6);
for (const ex of all.filter((e) => e.id.startsWith('ch06-') && /\bmain\s*\(|extends Applet/.test(e.original))) {
  assert.ok(main.includes(ex), `Missing GUI program: ${ex.id}`);
}
let notes = 0;
for (const ex of all) {
  const unit = resolveCompilationUnit(workspace, ex.path, 'folder');
  assert.ok(
    unit.entrypoints.some((ep) => ep.isCurrentFile),
    `Missing main: ${ex.id}`
  );
  for (const id of ex.relatedIds) assert.ok(ids.has(id), `${ex.id} links to ${id}`);
  for (const file of ex.relatedFiles) workspace.readFile(file);
  const text = workspace.readFile(ex.path).content.replace(/\r\n?/g, '\n').trimEnd();
  if (ex.modified) assert.ok(ex.modNote?.trim(), `Missing modification note: ${ex.id}`);
  else
    assert.strictEqual(ex.original.replace(/\r\n?/g, '\n').trimEnd(), text, `Unmarked adaptation: ${ex.id}`);
  if (ex.kind !== 'runnable')
    assert.ok(ex.solution?.trim() && ex.hints?.length, `Incomplete challenge: ${ex.id}`);
  assert.ok(ex.lineNotes.length && ex.output?.trim(), `Missing explanation: ${ex.id}`);
  for (const { from, to, text: note } of ex.lineNotes) {
    assert.ok(
      note.trim() && from >= 1 && from <= to && to <= text.split('\n').length,
      `Invalid line reference: ${ex.id} ${from}-${to}`
    );
    notes++;
  }
  for (const code of [text, ex.challenge, ex.solution].filter(Boolean)) {
    assert.ok(!stripCommentsAndLiterals(code).includes('->'), `Arrow syntax: ${ex.id}`);
  }
}
console.log(`Course checks: ${chapters.length} chapters, ${main.length} lessons, ${all.length} source entries, ${notes} line notes.`);

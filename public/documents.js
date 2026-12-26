'use strict';
const tabs = new Map();
let current = null,
  opening = 0,
  editing = 0;
const cleanText = (t) => t.replace(/\r\n?/g, '\n');
const isLibrary = (name) => /^PPT示例(\/|$)/i.test(name);
const disk = (name) => api('/api/file?path=' + encodeURIComponent(name));
const baseName = (name) => name?.split('/').pop() || '';
function sourcePath(name) {
  return (
    name?.replace(
      /^我的练习\/(?:挑战|练习)\/(PPT示例\/挑错练习\/[^/]+?|PPT示例\/(?!挑错练习\/)[^/]+?)(?: \(\d+\))?\//,
      '$1/'
    ) || ''
  );
}
// Do not infer the active practice from a folder name: a course copy can
// include unrelated examples. Only remember the file the student worked on.
const practiceFiles = new Set();
function indexPractices(tree) {
  practiceFiles.clear();
  for (const path of collectTreeFiles(tree)) {
    if (sourcePath(path) !== path) practiceFiles.add(path);
  }
}
function rememberPractice(path) {
  const src = sourcePath(path);
  if (src === path) return;
  practiceFiles.add(path);
  const kind = path.startsWith('我的练习/挑战/') ? 'challenge' : 'practice';
  remember(`${kind}:${src}`, path);
}
function practiceFor(src, challenge = false) {
  const kind = challenge ? 'challenge' : 'practice';
  const name = recall(`${kind}:${src}`, '');
  return practiceFiles.has(name) && sourcePath(name) === src ? name : null;
}
async function openCourse(src) {
  // A first save may create the target while this click is waiting.
  if (current?.protected && current.path === src && (current.dirty || current.saving)) {
    if (!(await saveCurrentFile('auto'))) return false;
  }
  const name = practiceFor(src);
  return openFile(name || src);
}
function drawTabs(reveal = true) {
  const bar = $('#tabs');
  const scroll = bar.scrollLeft;
  const previous = bar.querySelector('.active');
  const oldX = previous?.getBoundingClientRect().left;
  const previousPaths = new Set([...bar.querySelectorAll('.tab-label')].map((b) => b.title));
  bar.replaceChildren();
  const names = new Map();
  for (const path of tabs.keys()) {
    const name = baseName(path);
    names.set(name, (names.get(name) || 0) + 1);
  }
  for (const doc of tabs.values()) {
    const cell = node('div', '', doc === current ? 'file-tab active' : 'file-tab');
    const filename = baseName(doc.path);
    const tab = button((doc.dirty ? '●  ' : '') + filename, () => openFile(doc.path), 'tab-label');
    if (names.get(filename) > 1) {
      const version = doc.path.startsWith('我的练习/') ? '练习'
        : PPT_INDEX.get(doc.path)?.example.section;
      tab.append(node('small', version || doc.path.split('/').slice(-2, -1)[0] || '根目录'));
    }
    tab.setAttribute('role', 'tab');
    tab.setAttribute('aria-selected', String(doc === current));
    tab.title = doc.path;
    const close = button('×', () => closeTab(doc), 'tab-close');
    close.setAttribute('aria-label', '关闭 ' + doc.path);
    close.title = '关闭 ' + baseName(doc.path);
    cell.append(tab, close);
    if (doc === current) cell.append(node('span', '', 'tab-indicator'));
    bar.append(cell);
  }
  bar.scrollLeft = scroll;
  const active = bar.querySelector('.active');
  if (reveal) active?.scrollIntoView({ block: 'nearest', inline: 'nearest' });
  if (active && previous && !reducedMotion.matches) {
    const delta = oldX - active.getBoundingClientRect().left;
    if (delta) active.querySelector('.tab-indicator').animate(
      [{ transform: `translateX(${delta}px)` }, { transform: 'none' }],
      { duration: 255, easing: 'cubic-bezier(.2,.75,.22,1)' }
    );
    if (!previousPaths.has(current.path)) enterView(active, 1);
  }
  remember('tabs', [...tabs.keys()]);
}
function updateDirtyUi() {
  state.isDirty = !!current?.dirty;
  el.btnSave.disabled = !state.isDirty || !!current?.saving;
  const saved = current && !current.protected && !state.isDirty && !current.saving;
  el.btnSave.querySelector('span').textContent = current?.saving ? '保存中' : saved ? '已保存' : '保存';
  el.btnSave.title = !current ? '请先打开文件' : current.saving ? '正在写入文件' :
    state.isDirty ? (current.protected ? '保存到「我的练习」 · Ctrl+S' : '保存当前文件 · Ctrl+S') :
    saved ? `已保存到 ${current.path}` : '课程原件尚未修改，编辑后可保存到「我的练习」';
  const status = el.dirtyIndicator;
  status.classList.toggle('saved', !!saved);
  status.classList.toggle('hidden', !current);
  status.textContent =
    current?.error ||
    (current?.saving ? '保存中' : state.isDirty ? '未保存' : current?.protected ? '课程原件' :
      isChallenge() ? '挑战已保存' : current?.path.startsWith('我的练习/') ? '练习已保存' : '已保存');
  status.classList.toggle('pending', state.isDirty);
  status.title = current?.protected ? '编辑后将保存到我的练习' : current?.path || '';
  drawTabs();
}
function draft(doc) {
  const key = 'jp-ppt-draft:' + doc.path;
  try {
    if (doc.dirty) sessionStorage.setItem(key, JSON.stringify({ content: doc.value, version: doc.version }));
    else sessionStorage.removeItem(key);
  } catch {
    showToast('浏览器草稿空间不足，请及时保存');
  }
}
function changed(text) {
  if (!current) return;
  editing++;
  const dirty = current.dirty;
  const hadError = !!current.error;
  current.value = text;
  current.dirty = text !== current.saved;
  current.error = '';
  draft(current);
  if (hadError || dirty !== current.dirty) updateDirtyUi();
  ai.changed();
  state.liveCheckSeq++;
  state.liveCheckAbort?.abort();
  clearTimeout(state.liveCheckTimer);
  scheduleLiveCheck();
  queueMicrotask(() => {
    if (state.diagnostics.length) renderDiagnostics([]);
    else renderChecks();
  });
}
function docFrom(data) {
  const saved = cleanText(data.content);
  let restored;
  try {
    restored = JSON.parse(sessionStorage.getItem('jp-ppt-draft:' + data.path));
  } catch {}
  const recover = restored && restored.content !== saved;
  if (recover) showToast('已恢复未保存草稿');
  return {
    ...data,
    saved,
    value: recover ? restored.content : saved,
    version: recover ? restored.version : data.version,
    dirty: !!recover,
  };
}
async function openFile(name, options = {}) {
  if (!name) return false;
  const id = ++opening;
  if (current?.path !== name || options.force) {
    if ((current?.dirty || current?.saving) && !(await saveCurrentFile('auto'))) return false;
    if (id !== opening || current?.dirty) return false;
    let doc = tabs.get(name);
    try {
      const data = await disk(name);
      if (id !== opening || current?.dirty) return false;
      if (!doc || options.force || (!doc.dirty && data.version !== doc.version)) doc = docFrom(data);
    } catch (err) {
      if (id === opening) showToast(err.message);
      return false;
    }
    if (current) current.snapshot = editor.snapshot();
    tabs.set(name, doc);
    activate(doc);
  }
  if (options.gotoLine) editor.gotoLine(options.gotoLine, options.gotoCol);
  if (!options.keepDrawer) document.body.classList.remove('nav-open', 'dock-open');
  return true;
}
function activate(doc) {
  const switching = current && doc && current !== doc;
  current = doc;
  editing++;
  state.liveCheckSeq++;
  entrySeq++;
  state.liveCheckAbort?.abort();
  clearTimeout(state.liveCheckTimer);
  state.currentFile = doc?.path || null;
  const path = doc?.path || '';
  remember('last', path);
  if (doc && !doc.dirty) rememberPractice(path);
  const java = path.endsWith('.java');
  const config = recall('config:' + path, {});
  state.scope = config.scope || 'folder';
  el.scopeSelect.value = state.scope;
  state.selectedMain = config.main || '';
  state.entrypoints = [];
  renderMainSelect();
  el.currentFilePath.textContent = path
    ? (doc.protected ? '课程原件 · ' : '') + baseName(path)
    : '未打开文件';
  el.currentFilePath.title = path;
  el.fileTypePill.textContent = java ? 'JAVA' : 'TEXT';
  el.statusLang.textContent = java ? 'Java · UTF-8' : '文本 · UTF-8';
  el.editorEmpty.classList.toggle('hidden', !!doc);
  el.editorHost.classList.toggle('hidden', !doc);
  state.diagnostics = [];
  editor.load(doc?.value || '', java, doc?.snapshot);
  ai.switchFile();
  renderDiagnostics([]);
  updateDirtyUi();
  renderPptChapters(true);
  renderTree();
  renderLesson();
  if (switching) {
    enterView(el.editorHost);
    if (dock.dataset.view === 'lesson') enterView($('#lesson'), 1);
  }
  selectDock('lesson', false);
  if (java) {
    refreshEntrypoints();
    runLiveCheckNow();
  } else setLiveCheckStatus('idle', path ? '纯文本' : '就绪');
}
async function closeTab(doc) {
  if ((doc.dirty || doc.saving) && (doc !== current || !(await saveCurrentFile('auto')) || doc.dirty)) return;
  opening++;
  const order = [...tabs.values()];
  const index = order.indexOf(doc);
  if (index < 0) return;
  tabs.delete(doc.path);
  if (doc === current) activate(order[index + 1] || order[index - 1] || null);
  else drawTabs(false);
}
async function ensureCopy(doc, kind = 'practice', challenge) {
  const result = await post('/api/practice', { path: doc.path, kind, challenge });
  await refreshTree();
  return result.path;
}
const saveLabels = { manual: '手动保存', run: '运行前自动保存', auto: '自动保存' };
async function saveCurrentFile(reason = 'manual') {
  const doc = current;
  if (!doc) return true;
  if (doc.saving) {
    doc.saveAgain = reason;
    return doc.saving;
  }
  if (!doc.dirty) return true;
  doc.error = '';
  doc.saving = (async () => {
    try {
      if (doc.protected) {
        const original = doc.path;
        const name = await ensureCopy(doc);
        const copy = await disk(name);
        if (copy.version !== doc.version)
          throw Object.assign(new Error('课程文件已更新，请另存你的草稿'), { status: 409 });
        tabs.delete(original);
        tabs.set(name, doc);
        remember('config:' + name, { ...config(), scope: state.scope, main: state.selectedMain });
        doc.path = name;
        doc.protected = false;
        doc.createdPractice = true;
        state.currentFile = name;
        remember('last', name);
        draft(doc);
        sessionStorage.removeItem('jp-ppt-draft:' + original);
        el.currentFilePath.textContent = baseName(name);
        el.currentFilePath.title = name;
        ai.switchFile();
        renderLesson();
        renderTree();
      }
      do {
        reason = doc.saveAgain || reason;
        doc.saveAgain = null;
        const text = doc.value;
        const result = await api('/api/file', {
          method: 'PUT',
          body: JSON.stringify({ path: doc.path, content: text, version: doc.version }),
        });
        doc.saved = text;
        doc.version = result.version;
        // The receipt describes a successful write, never a draft or a run without edits.
        try {
          remember('save:' + doc.path, { version: result.version, reason, at: Date.now() });
        } catch { /* Disk content remains available without browser storage. */ }
        doc.error = '';
        doc.dirty = doc.value !== text;
        draft(doc);
      } while (doc.dirty && doc.saveAgain);
      rememberPractice(doc.path);
      if (doc.createdPractice) {
        showToast('已保存到「我的练习」，下次从目录打开会继续这份练习');
        doc.createdPractice = false;
      }
      if (doc === current) {
        refreshEntrypoints();
        scheduleLiveCheck();
      }
      if (doc.dirty) showToast('保存时有新输入，请再保存一次');
      return !doc.dirty;
    } catch (err) {
      doc.error = err.status === 409 ? '版本冲突' : '保存失败';
      showToast(err.message);
      if (err.status === 409) await fileHistory();
      return false;
    } finally {
      doc.saveAgain = null;
      doc.saving = null;
      updateDirtyUi();
    }
  })();
  updateDirtyUi();
  return doc.saving;
}
async function copyExercise(challenge = false, source = current?.path) {
  const doc = current;
  if (!source || !(await saveCurrentFile('auto')) || current !== doc) return;
  const original = sourcePath(source);
  if (!challenge && doc?.path !== source && sourcePath(doc?.path) === original) return;
  const previous = challenge && practiceFor(original, true);
  if (previous) return openFile(previous);
  const content = challenge ? await initialText(original, true) : undefined;
  const name = await ensureCopy({ path: original }, challenge ? 'challenge' : 'practice', content);
  if (await openFile(name)) showToast(challenge ? '已进入挑战，答案已隐藏' : '副本已创建在「我的练习」');
}
async function initialText(src, challenge) {
  if (challenge && PPT_INDEX.get(src)?.example.challenge) return PPT_INDEX.get(src).example.challenge;
  const data = await disk(src);
  return challenge ? withoutComments(data.content) : data.content;
}
function withoutComments(text) {
  return text.replace(/"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|\/\/[^\n]*|\/\*[\s\S]*?\*\//g, (part) =>
    part.startsWith('/') ? part.replace(/[^\n]/g, '') : part
  );
}
async function restoreExercise() {
  const doc = current,
    src = sourcePath(doc.path);
  const text = await initialText(src, isChallenge());
  if (
    doc !== current ||
    !(await openModal({
      title: '还原本题',
      descHtml: '用初始题面替换当前文件。保存前可用撤销恢复编辑。',
      confirmText: '还原',
    }))
  )
    return;
  editor.setValue(text);
}
async function fileHistory() {
  const doc = current;
  if (!doc) return;
  if (doc.saving && !doc.error && (!(await doc.saving) || current !== doc)) return;
  const panel = sheet('文件版本 · ' + baseName(doc.path));
  const file = encodeURIComponent(doc.path);
  const actions = node('div', '', 'actions');
  const records = node('div');
  panel.append(records, actions);
  actions.append(
    button('另存草稿', async () => {
      closeSheet();
      const name = await openModal({ title: '另存为', defaultValue: `我的练习/另存/${baseName(doc.path)}` });
      if (!name) return;
      const saved = doc.value;
      await post('/api/file', { path: name, content: saved });
      await refreshTree();
      if (doc === current && doc.value === saved) {
        const other = docFromDisk(await disk(name));
        doc.dirty = false;
        draft(doc);
        tabs.delete(doc.path);
        activate(other);
      }
      showToast('已另存到 ' + name);
    })
  );
  const data = await disk(doc.path).catch(() => null);
  if (!records.isConnected || !$('#sheet').open) return;
  if (data) {
    const receipt = recall('save:' + doc.path, null);
    const matches = receipt?.version === data.version;
    const label = data.protected ? '课程原件' : '最新磁盘版本';
    const saved = matches ? ` · ${saveLabels[receipt.reason]} · ${new Date(receipt.at).toLocaleString()}` : '';
    const latest = button(label + saved, () => compare(label, data.content), 'wide history-latest');
    latest.append(node('small', doc.path), node('small', cleanText(data.content) === doc.value ?
      '与编辑器一致 · 查看代码' : '与编辑器内容不同 · 对比代码'));
    records.append(latest);
    if (data.protected) {
      const practice = practiceFor(doc.path);
      const challenge = practiceFor(doc.path, true);
      records.append(node('p', '修改会保存在「我的练习」，原件没有个人保存记录。'));
      for (const [name, path] of [['练习', practice], ['挑战', challenge]]) {
        if (path) actions.prepend(button(`查看${name}历史`, async () => {
          closeSheet();
          if (await openFile(path)) await fileHistory();
        }));
      }
    }
    actions.append(
      button('重新载入磁盘版本', async () => {
        closeSheet();
        if (doc.dirty && !(await openModal({ title: '放弃当前草稿并重新载入？', confirmText: '放弃草稿' })))
          return;
        const latest = await disk(doc.path);
        doc.dirty = false;
        draft(doc);
        activate(docFromDisk(latest));
      })
    );
  } else {
    records.append(node('p', '无法读取当前磁盘版本，请先另存草稿。'));
  }
  if (data?.protected) return;
  const { items } = await api('/api/history?path=' + file);
  if (!records.isConnected || !$('#sheet').open) return;
  panel.append(node('p', items.length ? '旧版本 · 点击查看并恢复当次保存前的内容' : '暂无更早的版本。'));
  for (const id of items) {
    panel.append(
      button(
        new Date(+id.split('-')[0]).toLocaleString() + ' 保存前',
        async () => {
          const old = await api(`/api/history?path=${file}&id=${id}`);
          if (records.isConnected && $('#sheet').open) compare('保存前的版本', old.content, true);
        },
        'wide'
      )
    );
  }
}
function docFromDisk(data) {
  const doc = docFrom(data);
  tabs.set(doc.path, doc);
  return doc;
}
async function openTrash() {
  const { items } = await api('/api/trash');
  const panel = sheet('回收站');
  if (!items.length) panel.append(node('p', '回收站为空。'));
  for (const item of items)
    panel.append(
      button(
        '恢复 · ' + item.path,
        async () => {
          await post('/api/trash', { id: item.id });
          closeSheet();
          await refreshTree();
          showToast('已恢复到原位置');
        },
        'wide'
      )
    );
}
async function promptCreateEntry(type, dir) {
  const folder = dir ?? (current && !current.protected ? getSelectedDirPrefix() : '我的练习');
  let path = await openModal({
    title: type === 'file' ? '新建文件' : '新建文件夹',
    defaultValue: (folder ? folder + '/' : '') + (type === 'file' ? 'Main.java' : ''),
    confirmText: '创建',
  });
  if (!path) return;
  if (type === 'file' && !baseName(path).includes('.')) path += '.java';
  await post('/api/file', { path, type });
  await refreshTree();
  if (type === 'file') await openFile(path);
}
async function changeEntry(item, remove) {
  const path = await openModal(
    remove
      ? { title: '移入回收站？', descHtml: escapeText(item.path), confirmText: '移入回收站' }
      : { title: '重命名', defaultValue: item.path }
  );
  if (!path || !(await saveCurrentFile('auto'))) return;
  const from = item.path;
  if (remove) await api('/api/file?path=' + encodeURIComponent(from), { method: 'DELETE' });
  else await post('/api/file/rename', { from, to: path });
  for (const [key, doc] of [...tabs]) {
    if (key !== from && !key.startsWith(from + '/')) continue;
    tabs.delete(key);
    if (!remove) {
      doc.path = path + key.slice(from.length);
      doc.snapshot = null;
      tabs.set(doc.path, doc);
    }
  }
  await refreshTree();
  activate(tabs.has(current?.path) ? current : [...tabs.values()].pop() || null);
}
function promptRename(item) {
  return changeEntry(item, false);
}
function promptDelete(item) {
  return changeEntry(item, true);
}

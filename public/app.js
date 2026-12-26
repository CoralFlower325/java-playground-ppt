'use strict';

const IS_MAC = /Mac|iPhone|iPad|iPod/i.test(navigator.platform || navigator.userAgent || '');
const MOD_KEY = IS_MAC ? '⌘' : 'Ctrl';

// Crisp inline SVG Icons
const ICONS = {
  sun: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="5"></circle><line x1="12" y1="1" x2="12" y2="3"></line><line x1="12" y1="21" x2="12" y2="23"></line><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line><line x1="1" y1="12" x2="3" y2="12"></line><line x1="21" y1="12" x2="23" y2="12"></line><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line></svg>',
  moon: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path></svg>',
  chevDown:
    '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"></polyline></svg>',
  chevRight:
    '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"></polyline></svg>',
  folder:
    '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"></path></svg>',
  codeFile:
    '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><polyline points="10 13 8 15 10 17"></polyline><polyline points="14 13 16 15 14 17"></polyline></svg>',
  textFile:
    '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line></svg>',
  plus: '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>',
  edit: '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path></svg>',
  trash:
    '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"></path><path d="M10 11v6"></path><path d="M14 11v6"></path></svg>',
  maximize:
    '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 3 21 3 21 9"></polyline><polyline points="9 21 3 21 3 15"></polyline><line x1="21" y1="3" x2="14" y2="10"></line><line x1="3" y1="21" x2="10" y2="14"></line></svg>',
  minimize:
    '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="4 14 10 14 10 20"></polyline><polyline points="20 10 14 10 14 4"></polyline><line x1="14" y1="10" x2="21" y2="3"></line><line x1="3" y1="21" x2="10" y2="14"></line></svg>',
};

const state = {
  tree: [],
  collapsedDirs: new Set(),
  collapsedChapters: new Set(),
  pptSearch: '',
  pptKindFilter: 'all', // all | runnable | error
  sidebarTab: 'ppt',
  currentFile: null,
  isDirty: false,
  scope: 'folder',
  entrypoints: [],
  selectedMain: '',
  activeRunId: null,
  activePhase: 'idle',
  eventSource: null,
  diagnostics: [],
  liveCheckTimer: null,
  liveCheckAbort: null,
  liveCheckSeq: 0,

  maximizedPane: null, // null | 'editor' | 'console'
  theme: localStorage.getItem('java-playground-ppt-theme') || 'dark',
  fontSize: parseInt(localStorage.getItem('java-playground-ppt-fontsize') || '14', 10) || 14,
};

let PPT_INDEX = new Map(), MAIN_LESSONS = [];

const el = {
  jdkBadge: document.getElementById('jdk-badge'),
  jdkBadgeText: document.getElementById('jdk-badge-text'),
  scopeSelect: document.getElementById('scope-select'),
  mainSelect: document.getElementById('main-select'),
  btnRun: document.getElementById('btn-run'),
  kbdRun: document.getElementById('kbd-run'),
  btnStop: document.getElementById('btn-stop'),
  btnHelp: document.getElementById('btn-help'),
  btnFullscreen: document.getElementById('btn-fullscreen'),
  fullscreenIcon: document.getElementById('fullscreen-icon'),
  fullscreenLabel: document.getElementById('fullscreen-label'),
  btnTheme: document.getElementById('btn-theme'),
  themeIcon: document.getElementById('theme-icon'),
  themeLabel: document.getElementById('theme-label'),
  tabPpt: document.getElementById('tab-ppt'),
  tabFiles: document.getElementById('tab-files'),
  viewPpt: document.getElementById('view-ppt'),
  viewFiles: document.getElementById('view-files'),
  pptSearchInput: document.getElementById('ppt-search-input'),
  pptKindFilter: document.getElementById('ppt-kind-filter'),
  pptChapterList: document.getElementById('ppt-chapter-list'),
  btnNewFile: document.getElementById('btn-new-file'),
  btnNewFolder: document.getElementById('btn-new-folder'),
  btnRefresh: document.getElementById('btn-refresh'),
  fileTree: document.getElementById('file-tree'),
  fileTypePill: document.getElementById('file-type-pill'),
  currentFilePath: document.getElementById('current-file-path'),
  dirtyIndicator: document.getElementById('dirty-indicator'),
  btnSnippets: document.getElementById('btn-snippets'),
  btnFontDec: document.getElementById('btn-font-dec'),
  btnFontInc: document.getElementById('btn-font-inc'),
  btnSave: document.getElementById('btn-save'),
  btnMaximizeEditor: document.getElementById('btn-maximize-editor'),
  editorEmpty: document.getElementById('editor-empty'),
  editorHost: document.getElementById('editor-host'),
  liveErrorBar: document.getElementById('live-error-bar'),
  liveErrorText: document.getElementById('live-error-text'),
  liveErrorCount: document.getElementById('live-error-count'),
  statusLiveCheck: document.getElementById('status-live-check'),
  statusLiveText: document.getElementById('status-live-text'),
  statusCursor: document.getElementById('status-cursor'),
  statusLang: document.getElementById('status-lang'),
  statusShortcut: document.getElementById('status-shortcut'),
  runStatePill: document.getElementById('run-state-pill'),
  btnClearConsole: document.getElementById('btn-clear-console'),
  btnMaximizeConsole: document.getElementById('btn-maximize-console'),
  diagnosticsPanel: document.getElementById('diagnostics-panel'),
  diagnosticsList: document.getElementById('diagnostics-list'),
  consoleOutput: document.getElementById('console-output'),
  stdinBar: document.getElementById('stdin-bar'),
  stdinHint: document.getElementById('stdin-hint'),
  stdinInput: document.getElementById('stdin-input'),
  btnSendStdin: document.getElementById('btn-send-stdin'),
  btnSendEof: document.getElementById('btn-send-eof'),
  modalBackdrop: document.getElementById('modal-backdrop'),
  modalTitle: document.getElementById('modal-title'),
  modalDesc: document.getElementById('modal-desc'),
  modalInput: document.getElementById('modal-input'),
  modalError: document.getElementById('modal-error'),
  modalCancel: document.getElementById('modal-cancel'),
  modalConfirm: document.getElementById('modal-confirm'),
  toast: document.getElementById('toast'),
  sidebarPane: document.getElementById('pane-sidebar'),
  consolePane: document.getElementById('pane-console'),
};

el.kbdRun.textContent = `${MOD_KEY}+↵`;
el.statusShortcut.textContent = `${MOD_KEY}+S 保存 · ${MOD_KEY}+Enter 运行`;

let toastTimer = null;
function showToast(message) {
  el.toast.textContent = message;
  el.toast.classList.remove('hidden');
  if (toastTimer) clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.toast.classList.add('hidden'), 2200);
}

async function api(url, options = {}) {
  const res = await fetch(url, {
    headers: { 'Content-Type': 'application/json', ...(options.headers || {}) },
    ...options,
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw Object.assign(new Error(data.error || `请求失败 (${res.status})`), { status: res.status });
  }
  return data;
}

function escapeText(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

// Theme
function applyTheme(theme) {
  state.theme = theme === 'light' ? 'light' : 'dark';
  document.documentElement.setAttribute('data-theme', state.theme);
  localStorage.setItem('java-playground-ppt-theme', state.theme);
  el.themeIcon.innerHTML = state.theme === 'dark' ? ICONS.sun : ICONS.moon;
  el.themeLabel.textContent = state.theme === 'dark' ? '亮色' : '暗色';
}

// Sidebar Tab Switching
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
// Animate the native disclosure itself, including when a second click reverses it.
document.addEventListener('click', (event) => {
  const folder = event.target.closest('summary')?.parentElement;
  if (!folder?.matches('details') || event.defaultPrevented || reducedMotion.matches) return;
  event.preventDefault();
  const expand = !folder.open || folder.classList.contains('folding');
  const from = folder.getBoundingClientRect().height;
  folder.getAnimations().find((a) => a.id === 'fold')?.cancel();
  folder.classList.toggle('folding', !expand);
  folder.open = expand;
  const to = folder.getBoundingClientRect().height;
  folder.open = true;
  const anim = folder.animate([{ height: from + 'px' }, { height: to + 'px' }],
    { id: 'fold', duration: 290, easing: 'cubic-bezier(.22,.75,.16,1)' });
  anim.onfinish = () => {
    folder.open = expand;
    folder.classList.remove('folding');
  };
});
function enterView(view, direction = 0) {
  if (reducedMotion.matches || !view?.getClientRects().length) return;
  view.getAnimations().find((a) => a.id === 'switch-view')?.cancel();
  view.animate(
    [{ opacity: 0.38, transform: direction ? `translateX(${direction * 11}px)` : 'translateY(5px)' },
      { opacity: 1, transform: 'none' }],
    { id: 'switch-view', duration: 190, easing: 'cubic-bezier(.2,.75,.22,1)' }
  );
}
function setSidebarTab(tab) {
  const order = ['ppt', 'files'];
  const direction = Math.sign(order.indexOf(tab) - order.indexOf(state.sidebarTab));
  state.sidebarTab = tab;
  if (tab === 'ppt') revealLesson();
  const tabs = [
    { id: 'ppt', btn: el.tabPpt, view: el.viewPpt },
    { id: 'files', btn: el.tabFiles, view: el.viewFiles },
  ];
  for (const t of tabs) {
    const active = t.id === tab;
    t.btn.classList.toggle('active', active);
    t.btn.setAttribute('aria-selected', String(active));
    t.view.classList.toggle('hidden', !active);
    if (active && direction) enterView(t.view, direction);
  }
}

// Modal helper
function openModal({
  title,
  descHtml = '',
  defaultValue = null,
  placeholder = '',
  confirmText = '确定',
  hideCancel = false,
}) {
  return new Promise((resolve) => {
    el.modalTitle.textContent = title;
    el.modalDesc.innerHTML = descHtml;
    el.modalDesc.classList.toggle('hidden', !descHtml);
    el.modalError.classList.add('hidden');
    el.modalConfirm.textContent = confirmText;
    el.modalCancel.classList.toggle('hidden', hideCancel);

    const hasInput = defaultValue !== null;
    el.modalInput.classList.toggle('hidden', !hasInput);
    if (hasInput) {
      el.modalInput.value = defaultValue;
      el.modalInput.placeholder = placeholder;
    }

    el.modalBackdrop.classList.remove('hidden');
    if (hasInput) {
      el.modalInput.focus();
      el.modalInput.select();
    } else {
      el.modalConfirm.focus();
    }

    const cleanup = (result) => {
      el.modalBackdrop.classList.add('hidden');
      el.modalConfirm.onclick = null;
      el.modalCancel.onclick = null;
      el.modalInput.onkeydown = null;
      el.modalBackdrop.onclick = null;
      resolve(result);
    };

    el.modalConfirm.onclick = () => {
      if (hasInput) {
        const v = el.modalInput.value.trim();
        if (!v) {
          el.modalError.textContent = '请输入有效名称';
          el.modalError.classList.remove('hidden');
          return;
        }
        cleanup(v);
      } else {
        cleanup(true);
      }
    };

    el.modalCancel.onclick = () => cleanup(null);
    el.modalBackdrop.onclick = (e) => {
      if (e.target === el.modalBackdrop) cleanup(null);
    };
    el.modalInput.onkeydown = (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        el.modalConfirm.click();
      } else if (e.key === 'Escape') {
        cleanup(null);
      }
    };
  });
}

async function loadEnvInfo() {
  try {
    const info = await api('/api/info');
    if (info.javacAvailable && info.javaAvailable) {
      el.jdkBadgeText.textContent = info.jdkVersion || 'JDK 已就绪';
      el.jdkBadge.className = 'jdk-badge ok';
      el.jdkBadge.title = `Java: ${info.javaVersion || ''}\nJavac: ${info.javacVersion || ''}\n工作区: ${info.workspaceRoot}`;
    } else {
      el.jdkBadgeText.textContent = '未检测到 JDK';
      el.jdkBadge.className = 'jdk-badge error';
      el.jdkBadge.title = '请安装 JDK 并将 javac / java 加入系统 PATH';
    }
  } catch (_) {
    el.jdkBadgeText.textContent = '环境检测失败';
    el.jdkBadge.className = 'jdk-badge error';
  }
}

// File tree loading & rendering
async function refreshTree() {
  const data = await api('/api/files');
  state.tree = data.tree || [];
  indexPractices(state.tree);
  if (!state.treeInitialized) {
    state.treeInitialized = true;
    for (const item of state.tree)
      if (item.type === 'dir' && isLibrary(item.path)) state.collapsedDirs.add(item.path);
  }
  renderTree();
}

function renderTree() {
  el.fileTree.innerHTML = '';

  const buildNodes = (nodes, depth, parent) => {
    for (const node of nodes) {
      const row = document.createElement('div');
      row.className = 'tree-row';
      if (node.type === 'file' && node.path === state.currentFile) {
        row.classList.add('active');
      }
      row.style.paddingLeft = `${8 + depth * 14}px`;

      const label = document.createElement('div');
      label.className = 'tree-label';

      const chevron = document.createElement('span');
      chevron.className = 'tree-chevron';
      if (node.type === 'dir') {
        chevron.innerHTML = ICONS.chevRight;
      }

      const icon = document.createElement('span');
      const isJava = node.type === 'file' && node.name.endsWith('.java');
      const isTxt = node.type === 'file' && node.name.endsWith('.txt');
      icon.className = `tree-icon ${node.type === 'dir' ? 'dir' : isJava ? 'java' : isTxt ? 'txt' : ''}`;
      icon.innerHTML = node.type === 'dir' ? ICONS.folder : isJava ? ICONS.codeFile : ICONS.textFile;

      const name = document.createElement('span');
      name.className = 'tree-name';
      name.textContent = node.name;

      label.appendChild(chevron);
      label.appendChild(icon);
      label.appendChild(name);

      if (node.type === 'file' && node.path === state.currentFile && state.isDirty) {
        const dot = document.createElement('span');
        dot.className = 'tree-dirty';
        label.appendChild(dot);
      }

      const actions = document.createElement('div');
      actions.className = 'tree-row-actions';

      if (node.type === 'dir') {
        const addBtn = document.createElement('button');
        addBtn.className = 'tree-mini-btn';
        addBtn.innerHTML = ICONS.plus;
        addBtn.title = '在此文件夹下新建 .java 文件';
        addBtn.onclick = (e) => {
          e.preventDefault();
          e.stopPropagation();
          promptCreateEntry('file', node.path);
        };
        actions.appendChild(addBtn);
      }

      const renameBtn = document.createElement('button');
      renameBtn.className = 'tree-mini-btn';
      renameBtn.innerHTML = ICONS.edit;
      renameBtn.title = '重命名';
      renameBtn.onclick = (e) => {
        e.preventDefault();
        e.stopPropagation();
        promptRename(node);
      };
      actions.appendChild(renameBtn);

      const delBtn = document.createElement('button');
      delBtn.className = 'tree-mini-btn danger';
      delBtn.innerHTML = ICONS.trash;
      delBtn.title = '删除';
      delBtn.onclick = (e) => {
        e.preventDefault();
        e.stopPropagation();
        promptDelete(node);
      };
      actions.appendChild(delBtn);

      row.appendChild(label);
      if (!isLibrary(node.path)) row.appendChild(actions);

      if (node.type === 'dir') {
        const folder = document.createElement('details');
        folder.className = 'tree-folder';
        const summary = document.createElement('summary');
        summary.append(row);
        folder.append(summary);
        parent.append(folder);
        folder.open = !state.collapsedDirs.has(node.path);
        const populate = () => {
          if (folder.children.length === 1) buildNodes(node.children || [], depth + 1, folder);
        };
        if (folder.open) populate();
        summary.onclick = () => {
          if (!folder.open) populate();
        };
        folder.ontoggle = () => {
          if (!folder.isConnected) return;
          if (folder.open) state.collapsedDirs.delete(node.path);
          else state.collapsedDirs.add(node.path);
        };
      } else {
        row.onclick = () => openFile(node.path);
        parent.appendChild(row);
      }
    }
  };

  buildNodes(state.tree, 0, el.fileTree);
}

function getSelectedDirPrefix() {
  if (!state.currentFile) return '';
  const idx = state.currentFile.lastIndexOf('/');
  return idx === -1 ? '' : state.currentFile.slice(0, idx);
}
function initResizers() {
  document.querySelectorAll('.resizer').forEach((handle) => {
    handle.addEventListener('mousedown', (e) => {
      e.preventDefault();
      const target = handle.getAttribute('data-resize');
      const startX = e.clientX;
      const startWidth =
        target === 'sidebar'
          ? el.sidebarPane.getBoundingClientRect().width
          : $('#dock').getBoundingClientRect().width;

      handle.classList.add('dragging');
      const onMove = (ev) => {
        const dx = ev.clientX - startX;
        if (target === 'sidebar') {
          const w = Math.max(260, Math.min(440, startWidth + dx));
          localStorage.setItem('jp-ppt-sidebar', w);
          el.sidebarPane.style.setProperty('--nav-width', `${w}px`);
        } else {
          const w = Math.max(270, Math.min(720, startWidth - dx));
          localStorage.setItem('jp-ppt-console', w);
          $('#dock').style.setProperty('--console-width', `${w}px`);
        }
      };
      const onUp = () => {
        handle.classList.remove('dragging');
        window.removeEventListener('mousemove', onMove);
        window.removeEventListener('mouseup', onUp);
      };
      window.addEventListener('mousemove', onMove);
      window.addEventListener('mouseup', onUp);
    });
  });
}

// Fullscreen & Pane Maximize Controls
function isBrowserFullscreen() {
  return Boolean(document.fullscreenElement || document.webkitFullscreenElement);
}

function updateFullscreenUi() {
  const active = isBrowserFullscreen();
  if (el.fullscreenIcon) {
    el.fullscreenIcon.innerHTML = active ? ICONS.minimize : ICONS.maximize;
  }
  if (el.fullscreenLabel) {
    el.fullscreenLabel.textContent = active ? '退出全屏' : '全屏';
  }
  if (el.btnFullscreen) {
    el.btnFullscreen.classList.toggle('active', active);
    el.btnFullscreen.title = active ? '退出浏览器全屏 (Esc)' : '进入浏览器整页全屏';
  }
}

async function toggleBrowserFullscreen() {
  const root = document.documentElement;
  try {
    if (isBrowserFullscreen()) {
      if (document.exitFullscreen) {
        await document.exitFullscreen();
      } else if (document.webkitExitFullscreen) {
        document.webkitExitFullscreen();
      }
    } else {
      if (root.requestFullscreen) {
        await root.requestFullscreen();
      } else if (root.webkitRequestFullscreen) {
        root.webkitRequestFullscreen();
      } else {
        showToast('当前浏览器不支持整页全屏，可使用代码区全屏');
      }
    }
  } catch (_) {
    showToast('浏览器拦截了全屏请求，可按 F11 或使用代码区全屏');
  }
  updateFullscreenUi();
}

function updatePaneMaxButton(btn, active, paneName) {
  if (!btn) return;
  const iconEl = btn.querySelector('.pane-max-icon');
  const labelEl = btn.querySelector('.pane-max-label');
  if (iconEl) iconEl.innerHTML = active ? ICONS.minimize : ICONS.maximize;
  if (labelEl) labelEl.textContent = active ? '还原' : '全屏';
  btn.classList.toggle('active', active);
  if (paneName === 'editor') {
    btn.title = active ? '还原三栏布局 (Esc / Alt+Shift+F)' : '代码区专注全屏 (Alt+Shift+F)';
  } else {
    btn.title = active ? '还原三栏布局 (Esc)' : '控制台全屏显示';
  }
}

function setMaximizedPane(pane) {
  state.maximizedPane = pane === 'editor' || pane === 'console' ? pane : null;
  document.body.classList.toggle('pane-maximized-editor', state.maximizedPane === 'editor');
  document.body.classList.toggle('pane-maximized-console', state.maximizedPane === 'console');
  updatePaneMaxButton(el.btnMaximizeEditor, state.maximizedPane === 'editor', 'editor');
  updatePaneMaxButton(el.btnMaximizeConsole, state.maximizedPane === 'console', 'console');
  if (state.maximizedPane === 'editor' && state.currentFile) {
    editor.focus();
  }
}

function toggleMaximizedPane(pane) {
  setMaximizedPane(state.maximizedPane === pane ? null : pane);
}

// Wire events
el.btnTheme.onclick = () => {
  const change = () => applyTheme(state.theme === 'dark' ? 'light' : 'dark');
  if (!document.startViewTransition || reducedMotion.matches) return change();
  document.startViewTransition(change);
};
el.btnHelp.onclick = () => showHelpModal();
if (el.btnFullscreen) {
  el.btnFullscreen.onclick = () => toggleBrowserFullscreen();
}
if (el.btnMaximizeEditor) {
  el.btnMaximizeEditor.onclick = () => toggleMaximizedPane('editor');
}
if (el.btnMaximizeConsole) {
  el.btnMaximizeConsole.onclick = () => toggleMaximizedPane('console');
}
document.addEventListener('fullscreenchange', updateFullscreenUi);
document.addEventListener('webkitfullscreenchange', updateFullscreenUi);
el.tabPpt.onclick = () => setSidebarTab('ppt');
el.tabFiles.onclick = () => setSidebarTab('files');
document.getElementById('chapter-index').onclick = () => showCatalog(false);
document.getElementById('locate-current').onclick = () => showCatalog(true);
el.pptSearchInput.oninput = () => {
  state.pptSearch = el.pptSearchInput.value;
  renderPptChapters(false);
};
if (el.pptKindFilter) {
  el.pptKindFilter.querySelectorAll('.ppt-kind-btn').forEach((btn) => {
    btn.onclick = () => {
      state.pptKindFilter = btn.getAttribute('data-kind') || 'all';
      renderPptChapters(false);
      enterView(el.pptChapterList);
    };
  });
}
el.liveErrorBar.onclick = () => {
  const fileDiags = state.diagnostics.filter((d) => d.file === state.currentFile);
  if (fileDiags.length > 0) {
    editor.gotoLine(fileDiags[0].line, fileDiags[0].column || 1);
  }
};
el.statusLiveCheck.onclick = () => {
  if (state.diagnostics.length > 0) {
    const first = state.diagnostics[0];
    openFile(first.file, { gotoLine: first.line, gotoCol: first.column || 1 });
  } else {
    runLiveCheckNow();
  }
};
el.btnSave.onclick = () => saveCurrentFile();
el.btnRun.onclick = () => startRun();
el.btnStop.onclick = () => stopRun();
el.btnClearConsole.onclick = () => {
  clearConsole();
};
el.btnNewFile.onclick = () => promptCreateEntry('file');
el.btnNewFolder.onclick = () => promptCreateEntry('dir');
el.btnRefresh.onclick = async () => {
  await refreshTree();
  if (current && !current.dirty) await openFile(current.path, { force: true });
  showToast('已刷新');
};
el.btnFontDec.onclick = () => applyFontSize(state.fontSize - 1);
el.btnFontInc.onclick = () => applyFontSize(state.fontSize + 1);

el.btnSendStdin.onclick = () => sendStdin();
el.btnSendEof.onclick = () => sendEof();
el.stdinInput.addEventListener('keydown', (e) => {
  if (e.key === 'Enter' && !e.shiftKey && !e.isComposing) {
    e.preventDefault();
    sendStdin();
  }
});

window.addEventListener('keydown', (e) => {
  if (
    e.isComposing ||
    document.querySelector('dialog[open]') ||
    !el.modalBackdrop.classList.contains('hidden') ||
    e.defaultPrevented ||
    e.target.closest?.('#ai-panel, #ai-settings')
  )
    return;
  const mod = e.ctrlKey || e.metaKey;
  if (mod && e.key.toLowerCase() === 's') {
    e.preventDefault();
    saveCurrentFile();
  } else if (mod && e.key === 'Enter') {
    e.preventDefault();
    startRun();
  } else if (e.altKey && e.shiftKey && e.key.toLowerCase() === 'f') {
    e.preventDefault();
    toggleMaximizedPane('editor');
  } else if (
    e.key === 'Escape' &&
    !e.defaultPrevented &&
    state.maximizedPane &&
    el.modalBackdrop.classList.contains('hidden') &&
    !isBrowserFullscreen()
  ) {
    setMaximizedPane(null);
  }
});

const $ = (s) => document.querySelector(s),
  client = crypto.randomUUID();
function node(tag, text = '', cls = '') {
  const elem = document.createElement(tag);
  elem.className = cls;
  elem.textContent = text;
  return elem;
}
function button(text, fn, cls = 'tool-chip') {
  const b = node('button', text, cls);
  b.type = 'button';
  b.onclick = async (e) => {
    try {
      await fn(e);
    } catch (err) {
      showToast(err.message);
    }
  };
  return b;
}
const post = (url, obj) => api(url, { method: 'POST', body: JSON.stringify(obj) });
function remember(k, v) {
  localStorage.setItem('jp-ppt:' + k, JSON.stringify(v));
}
function recall(k, fallback) {
  try {
    return JSON.parse(localStorage.getItem('jp-ppt:' + k)) ?? fallback;
  } catch {
    return fallback;
  }
}
let mergeView;
function sheet(title) {
  const dialog = $('#sheet');
  dialog.classList.remove('compare');
  $('#sheet h3').textContent = title;
  const body = $('#sheet-body');
  body.replaceChildren();
  dialog.showModal();
  return body;
}
function closeSheet() {
  $('#sheet').close();
}
$('#sheet header button').onclick = closeSheet;
$('#sheet').onclose = () => {
  mergeView?.destroy();
  mergeView = null;
};
function compare(label, text, restore = false) {
  const unified = matchMedia('(max-width: 740px)').matches;
  const panel = sheet((unified ? '− 当前编辑 · ＋ ' : '左：当前编辑 · 右：') + label);
  $('#sheet').classList.add('compare');
  if (restore)
    panel.append(
      button('载入此版本（可撤销）', () => {
        closeSheet();
        editor.setValue(text);
      })
    );
  mergeView = editor.compare(panel, editor.getValue(), text, unified);
}
const dock = $('#dock');
function selectDock(view, show = true) {
  const views = ['lesson', 'console', 'issues', 'ai'];
  const direction = Math.sign(views.indexOf(view) - views.indexOf(dock.dataset.view));
  if (show) {
    setMaximizedPane(null);
    document.body.classList.remove('nav-open', 'dock-hidden');
    document.body.classList.toggle('dock-open', matchMedia('(max-width:820px)').matches);
    remember('hideDock', false);
  }
  dock.dataset.view = view;
  for (const b of dock.querySelectorAll('button[data-view]'))
    b.classList.toggle('active', b.dataset.view === view);
  $('#ai-panel').classList.toggle('hidden', view !== 'ai');
  if (direction) enterView($({ lesson: '#lesson', console: '#pane-console', issues: '#issues', ai: '#ai-panel' }[view]), direction);
}
function dismiss() {
  document.body.classList.remove('nav-open', 'dock-open');
  $('.topbar-right').classList.remove('open');
}
$('#shade').onclick = dismiss;
matchMedia('(max-width:1100px)').addEventListener('change', dismiss);
matchMedia('(max-width:820px)').addEventListener('change', () => {
  if (state.maximizedPane === 'console') setMaximizedPane(null);
  dismiss();
});
$('#nav-toggle').onclick = () => {
  setMaximizedPane(null);
  document.body.classList.remove('dock-open');
  if (matchMedia('(max-width:1100px)').matches) document.body.classList.toggle('nav-open');
  else remember('hideNav', document.body.classList.toggle('nav-hidden'));
  revealLesson();
};
$('#hide-dock').onclick = () => {
  dismiss();
  setMaximizedPane(null);
  if (!matchMedia('(max-width:820px)').matches) {
    document.body.classList.add('dock-hidden');
    remember('hideDock', true);
  }
};
$('#dock-toggle').onclick = () =>
  (matchMedia('(max-width:820px)').matches
    ? document.body.classList.contains('dock-open')
    : !document.body.matches('.dock-hidden, .pane-maximized-editor'))
    ? $('#hide-dock').click() : selectDock(dock.dataset.view);
$('#more').onclick = () => $('.topbar-right').classList.toggle('open');
document.addEventListener('click', (e) => {
  if (!e.target.closest('#more')) $('.topbar-right').classList.remove('open');
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && !$('dialog[open]')) dismiss();
});
dock.querySelectorAll('button[data-view]').forEach((b) => (b.onclick = () => selectDock(b.dataset.view)));
$('#history').onclick = fileHistory;
$('#trash').onclick = openTrash;
function showHelpModal() {
  const body = sheet('上手指南');
  body.append(
    node('p', '直接改写示例并保存，系统会创建一套独立的练习文件。切换文件前自动保存，历史中可以查看差异。'),
    node('p', '点讲解中的行号定位代码。选中代码后按 Alt+Enter 可向 AI 提问，发送前能检查选区。'),
    node(
      'p',
      `${MOD_KEY}+Enter 运行 · ${MOD_KEY}+S 保存 · ${MOD_KEY}+F 查找 · ${MOD_KEY}+H 替换 · ${MOD_KEY}+G 跳行 · Alt+↑↓ 移动行 · Alt+Shift+F 专注`
    )
  );
}
function applyFontSize(n) {
  state.fontSize = editor.setFontSize(n);
}
el.btnSnippets.onclick = () => {
  if (!current) return;
  const body = sheet('插入代码模板'),
    search = node('input', '', 'modal-input'),
    list = node('div');
  search.placeholder = '按名称或用途搜索';
  body.append(search, list);
  search.oninput = () => {
    list.replaceChildren();
    for (const item of SNIPPETS)
      if ((item.title + item.desc).toLowerCase().includes(search.value.toLowerCase())) {
        const row = button(
          item.title,
          () => {
            closeSheet();
            editor.insertSnippet(item.code);
          },
          'wide'
        );
        row.append(node('small', item.desc));
        list.append(row);
      }
  };
  search.oninput();
  search.focus();
};
const editor = new window.JavaEditor(el.editorHost, {
  onChange: changed,
  onCursorChange({ line, col }) {
    el.statusCursor.textContent = `行 ${line}, 列 ${col}`;
    updateLiveErrorBar(line);
  },
  onRun: startRun,
  onSave: saveCurrentFile,
});
const ai = window.initJavaAi({ editor, api, getCurrentFile: () => state.currentFile });
$('#args').onclick = showArgs;
el.scopeSelect.onchange = scopeChanged;
el.mainSelect.onchange = () => {
  state.selectedMain = el.mainSelect.value;
  storeConfig();
};
$('#input-toggle').onclick = () => inputVisible(el.stdinBar.classList.contains('hidden'));
inputVisible(false);
async function boot() {
  applyTheme(state.theme);
  applyFontSize(state.fontSize);
  initResizers();
  updateFullscreenUi();
  setMaximizedPane(null);
  el.sidebarPane.style.setProperty('--nav-width', Math.max(260, +localStorage.getItem('jp-ppt-sidebar') || 308) + 'px');
  dock.style.setProperty('--console-width', (+localStorage.getItem('jp-ppt-console') || 342) + 'px');
  document.body.classList.toggle('nav-hidden', recall('hideNav', false));
  document.body.classList.toggle('dock-hidden', recall('hideDock', false));
  loadEnvInfo();
  const chapters = await Promise.allSettled(PPT_CHAPTER_FILES.map((file) => api(file)));
  for (const result of chapters) {
    if (result.status === 'fulfilled') PPT_CHAPTERS.push(result.value);
    else showToast('部分课程目录未载入，请刷新重试');
  }
  const course = courseIndex(PPT_CHAPTERS);
  PPT_INDEX = course.byPath;
  MAIN_LESSONS = course.main;
  await refreshTree();
  const files = new Set(collectTreeFiles(state.tree));
  const stored = recall('tabs', []).filter((name) => files.has(name));
  for (const result of await Promise.allSettled(stored.map(disk)))
    if (result.status === 'fulfilled') docFromDisk(result.value);
  const last = recall('last', PPT_CHAPTERS[0].examples[0].path);
  activate(
    tabs.get(last) ||
      [...tabs.values()].pop() ||
      docFromDisk(await disk(files.has(last) ? last : PPT_CHAPTERS[0].examples[0].path))
  );
  const previous = sessionStorage.getItem('jp-ppt-run');
  if (previous) listenRun(JSON.parse(previous));
}
window.addEventListener('beforeunload', (e) => {
  if ([...tabs.values()].some((d) => d.dirty)) {
    e.preventDefault();
    e.returnValue = '';
  }
});
window.addEventListener('unhandledrejection', (e) => showToast(e.reason?.message || '操作未完成'));
boot();

function setLiveCheckStatus(mode, text) {
  el.statusLiveCheck.className = `live-check-pill ${mode}`;
  el.statusLiveText.textContent = text;
}

function updateLiveErrorBar(currentLine = 1) {
  const fileDiags = state.diagnostics.filter((d) => d.file === state.currentFile);
  if (fileDiags.length === 0) {
    el.liveErrorBar.classList.add('hidden');
    return;
  }
  const onCurLine = fileDiags.find((d) => d.line === currentLine) || fileDiags[0];
  el.liveErrorText.textContent = `第 ${onCurLine.line} 行：${onCurLine.message}`;
  el.liveErrorCount.textContent = fileDiags.length > 1 ? `共 ${fileDiags.length} 处` : '点击定位';
  el.liveErrorBar.classList.remove('hidden');
}

function scheduleLiveCheck() {
  if (!state.currentFile || !state.currentFile.endsWith('.java')) return;
  if (state.liveCheckTimer) clearTimeout(state.liveCheckTimer);
  setLiveCheckStatus('checking', '待检查...');
  state.liveCheckTimer = setTimeout(() => {
    runLiveCheckNow();
  }, 650);
}

async function runLiveCheckNow() {
  if (!state.currentFile || !state.currentFile.endsWith('.java')) return;
  if (state.liveCheckTimer) {
    clearTimeout(state.liveCheckTimer);
    state.liveCheckTimer = null;
  }
  if (state.liveCheckAbort) {
    state.liveCheckAbort.abort();
  }

  const seq = ++state.liveCheckSeq;
  const targetFile = state.currentFile;
  const content = editor.getValue();
  const controller = new AbortController();
  state.liveCheckAbort = controller;

  setLiveCheckStatus('checking', '实时检查中...');
  try {
    const res = await fetch('/api/check', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ client, path: targetFile, content, scope: state.scope }),
      signal: controller.signal,
    });
    if (!res.ok) throw new Error();
    const data = await res.json();
    if (seq !== state.liveCheckSeq || targetFile !== state.currentFile || data.cancelled) {
      return;
    }

    const diags = data.diagnostics || [];
    renderDiagnostics(diags);
    const errCount = diags.filter((d) => d.severity !== 'warning' && d.severity !== 'note').length;
    if (data.ok && errCount === 0) {
      setLiveCheckStatus('ok', `无语法错误 · ${data.durationMs || 0}ms`);
    } else {
      setLiveCheckStatus('error', ` ${errCount || diags.length || '未知'} 个错误`);
    }
  } catch (err) {
    if (seq !== state.liveCheckSeq || err?.name === 'AbortError') return;
    setLiveCheckStatus('idle', '检查暂不可用');
  }
}

// Entrypoint detection
async function refreshEntrypoints() {
  const seq = ++entrySeq;
  if (!state.currentFile || !state.currentFile.endsWith('.java')) {
    state.entrypoints = [];
    state.selectedMain = '';
    renderMainSelect();
    return;
  }

  try {
    const unit = await api('/api/entrypoints', {
      method: 'POST',
      body: JSON.stringify({ path: state.currentFile, scope: state.scope }),
    });
    if (seq !== entrySeq) return;
    state.entrypoints = unit.entrypoints || [];
    if (!state.entrypoints.some((ep) => ep.fqcn === state.selectedMain)) {
      state.selectedMain = unit.defaultMain || '';
    }
    renderMainSelect();
  } catch (_) {
    if (seq !== entrySeq) return;
    state.entrypoints = [];
    state.selectedMain = '';
    renderMainSelect();
  }
}

function renderMainSelect() {
  el.mainSelect.innerHTML = '';
  if (state.entrypoints.length === 0) {
    const opt = document.createElement('option');
    opt.value = '';
    opt.textContent = '仅语法检查（无 main）';
    el.mainSelect.appendChild(opt);
    return;
  }
  const nameCounts = new Map();
  for (const ep of state.entrypoints) {
    nameCounts.set(ep.simpleName, (nameCounts.get(ep.simpleName) || 0) + 1);
  }
  for (const ep of state.entrypoints) {
    const opt = document.createElement('option');
    opt.value = ep.fqcn;
    const baseLabel = nameCounts.get(ep.simpleName) > 1 ? ep.fqcn : ep.simpleName;
    opt.textContent = ep.isCurrentFile ? `${baseLabel} · 当前` : `${baseLabel} · 跨文件`;
    opt.title = `${ep.fqcn} — 源文件：${ep.file}`;
    if (ep.fqcn === state.selectedMain) opt.selected = true;
    el.mainSelect.appendChild(opt);
  }
}

// Diagnostics rendering & jump
function applyCurrentFileDiagnostics() {
  if (!state.currentFile) {
    editor.clearErrors();
    return;
  }
  const matching = state.diagnostics.filter((d) => d.file === state.currentFile);
  editor.setErrors(matching);
}

function renderDiagnostics(list) {
  state.diagnostics = list || [];
  $('#count').textContent = state.diagnostics.length || '';
  renderChecks();
  applyCurrentFileDiagnostics();
  updateLiveErrorBar(editor.activeLine || 1);

  if (state.diagnostics.length === 0) {
    el.diagnosticsPanel.classList.add('hidden');
    el.diagnosticsList.innerHTML = '';
    return;
  }

  el.diagnosticsPanel.classList.remove('hidden');
  el.diagnosticsList.innerHTML = '';
  for (const d of state.diagnostics) {
    const li = document.createElement('li');
    li.className = 'diag-item';
    li.innerHTML =
      `<span class="diag-loc">${escapeText(d.file)}:${d.line}:${d.column || 1}</span>` +
      `<span class="diag-msg">${escapeText(d.message)}</span>`;
    li.onclick = () => {
      openFile(d.file, { gotoLine: d.line, gotoCol: d.column || 1 });
    };
    const ask = button('问 AI', (e) => {
      e.stopPropagation();
      ai.diagnostic(d);
    });
    if (d.file === state.currentFile) li.append(ask);
    el.diagnosticsList.appendChild(li);
  }
}

function clearConsole() {
  el.consoleOutput.innerHTML = '';
}

function appendConsole(text, cls = 'out-stdout') {
  const span = document.createElement('span');
  span.className = cls;
  span.textContent = text;
  el.consoleOutput.appendChild(span);
  el.consoleOutput.scrollTop = el.consoleOutput.scrollHeight;
}

function setRunPhase(phase, label) {
  state.activePhase = phase;
  const busy = phase === 'compiling' || phase === 'running';
  el.btnRun.disabled = busy;
  el.btnStop.disabled = !busy;

  const canSendInput = phase === 'running';
  el.stdinInput.disabled = !canSendInput;
  el.btnSendStdin.disabled = !canSendInput;
  el.btnSendEof.disabled = !canSendInput;
  el.stdinBar.classList.toggle('active-input', canSendInput);
  el.stdinHint.textContent = canSendInput
    ? 'Enter 发送'
    : phase === 'compiling'
      ? '正在编译...'
      : '程序运行后可输入';

  el.runStatePill.className = `state-pill ${phase === 'failed' ? 'error' : phase}`;
  el.runStatePill.textContent =
    label ||
    (phase === 'compiling'
      ? '编译中'
      : phase === 'running'
        ? '运行中'
        : phase === 'failed'
          ? '出错'
          : '就绪');

  if (canSendInput && state.needsInput) {
    el.stdinInput.focus();
  }
}

async function stopRun() {
  if (!state.activeRunId) return;
  try {
    await api(`/api/run/${state.activeRunId}/stop`, { method: 'POST' });
  } catch (err) {
    showToast(`停止失败：${err.message}`);
  }
}

async function sendStdin() {
  if (!state.activeRunId || state.activePhase !== 'running') return;
  const raw = el.stdinInput.value;
  const payload = raw.endsWith('\n') ? raw : `${raw}\n`;
  el.stdinInput.value = '';
  try {
    appendConsole(`› ${payload}`, 'out-stdin');
    await api(`/api/run/${state.activeRunId}/stdin`, {
      method: 'POST',
      body: JSON.stringify({ data: payload }),
    });
    el.stdinInput.focus();
  } catch (err) {
    showToast(`发送输入失败：${err.message}`);
  }
}

async function sendEof() {
  if (!state.activeRunId || state.activePhase !== 'running') return;
  try {
    await api(`/api/run/${state.activeRunId}/eof`, { method: 'POST' });
    appendConsole('[已发送 EOF 输入结束信号]\n', 'out-sys');
    el.stdinInput.disabled = true;
    el.btnSendStdin.disabled = true;
    el.btnSendEof.disabled = true;
  } catch (err) {
    showToast(`发送 EOF 失败：${err.message}`);
  }
}

let entrySeq = 0,
  starting = false;
function renderChecks() {
  const box = $('#checks');
  box.replaceChildren();
  if (!current?.path.endsWith('.java')) {
    box.append(node('p', '请先选择 Java 文件。'));
    return;
  }
  const ex = PPT_INDEX.get(sourcePath(current.path))?.example;
  if (ex?.conceptCount)
    box.append(
      node(
        'p',
        `本轮诊断 ${state.diagnostics.length} 条 · 本题 ${ex.conceptCount} 个考点。修正后可能出现新的诊断。`
      )
    );
  box.append(node('h3', '课堂规范'));
  const code = withoutComments(current.value).replace(/"(?:\\.|[^"\\])*"/g, '');
  let found = false;
  code.split('\n').forEach((s, i) => {
    if (!s.includes('->')) return;
    found = true;
    box.append(button(`第 ${i + 1} 行 · 避免箭头语法，监听器请用传统实现。`, () => locate(i + 1), 'wide'));
  });
  if (!found) box.append(node('p', '没有发现箭头语法。'));
  if (state.diagnostics.length === 0) box.append(node('p', '暂无编译诊断。检查进度见编辑器底栏。'));
}
function config() {
  return recall('config:' + state.currentFile, {});
}
function storeConfig(extra = {}) {
  if (current)
    remember('config:' + current.path, {
      ...config(),
      scope: state.scope,
      main: state.selectedMain,
      ...extra,
    });
}
function scopeChanged() {
  state.scope = el.scopeSelect.value;
  state.selectedMain = '';
  storeConfig();
  renderDiagnostics([]);
  runLiveCheckNow();
  return refreshEntrypoints();
}
function showArgs() {
  if (!current) return;
  const body = sheet('运行配置 · ' + baseName(current.path));
  const scope = el.scopeSelect.cloneNode(true),
    main = el.mainSelect.cloneNode(true);
  scope.removeAttribute('id');
  main.removeAttribute('id');
  scope.value = state.scope;
  main.value = state.selectedMain;
  const args = node('textarea', '', 'modal-input');
  args.value = (config().args || []).join('\n');
  args.rows = 5;
  scope.onchange = async () => {
    const selected = scope.value;
    const unit = await post('/api/entrypoints', { path: current.path, scope: selected });
    if (selected !== scope.value) return;
    main.replaceChildren(...unit.entrypoints.map((e) => new Option(e.fqcn, e.fqcn)));
    main.value = unit.defaultMain || '';
  };
  body.append(
    node('p', '编译范围与入口类'),
    scope,
    main,
    node('p', '命令行参数 · 每行一个，空格保留'),
    args,
    button(
      '应用',
      async () => {
        el.scopeSelect.value = scope.value;
        await scopeChanged();
        state.selectedMain = main.value || state.selectedMain;
        renderMainSelect();
        storeConfig({ args: args.value ? args.value.split('\n') : [] });
        closeSheet();
      },
      'btn btn-primary-sm'
    )
  );
}
function inputVisible(on) {
  el.stdinBar.classList.toggle('hidden', !on);
  $('#input-toggle').textContent = on ? '收起标准输入' : '展开标准输入';
}
async function startRun() {
  if (starting || state.activeRunId) return;
  if (!current?.path.endsWith('.java')) return showToast('请选择 Java 文件');
  starting = true;
  const doc = current;
  const needsSave = doc.dirty || doc.saving;
  try {
    if (!(await saveCurrentFile('run'))) return;
    await refreshEntrypoints();
    if (doc !== current || doc.dirty) return showToast('代码有变化，请重新运行');
    const ex = PPT_INDEX.get(sourcePath(doc.path))?.example;
    const mode =
      ex?.gui || /\b(?:J?Frame|J?Dialog|JOptionPane)\b/.test(doc.value)
        ? 'gui'
        : ex?.loop || /while\s*\(\s*true\s*\)|for\s*\(\s*;\s*;\s*\)/.test(withoutComments(doc.value))
          ? 'loop'
          : 'normal';
    const request = {
      path: doc.path,
      client,
      scope: state.scope,
      mainClass: state.selectedMain,
      version: doc.version,
      args: config().args || [],
      mode,
    };
    selectDock('console');
    setRunPhase('compiling');
    clearConsole();
    if (needsSave) appendConsole(`✓ 运行前已自动保存到 ${doc.path}\n`, 'out-sys');
    const started = await post('/api/run', request);
    listenRun({
      path: request.path,
      version: request.version,
      runId: started.runId,
      main: started.mainClass,
      mode,
      needsInput: /System\s*\.\s*in\b|Scanner\b/.test(doc.value),
    });
  } catch (err) {
    setRunPhase('failed');
    appendConsole(err.message, 'out-stderr');
    if (err.status === 409) await fileHistory();
  } finally {
    starting = false;
  }
}
function listenRun(run) {
  state.needsInput = run.needsInput;
  inputVisible(run.needsInput);
  state.activeRunId = run.runId;
  sessionStorage.setItem('jp-ppt-run', JSON.stringify(run));
  selectDock('console');
  setRunPhase('compiling');
  appendConsole(`› ${baseName(run.path)}${run.main ? '  ·  ' + run.main : ''}\n\n`, 'out-sys');
  let output = '';
  const stream = (state.eventSource = new EventSource(`/api/run/${run.runId}/stream`));
  const on = (name, fn) => stream.addEventListener(name, (e) => fn(JSON.parse(e.data)));
  on('stdout', (d) => {
    output += d.text;
    appendConsole(d.text);
  });
  on('stderr', (d) => appendConsole(d.text, 'out-stderr'));
  on('status', (d) => {
    setRunPhase(d.phase);
    if (d.phase === 'running' && d.mode === 'loop')
      appendConsole(`循环演示 · 最长 ${d.limit / 1000} 秒，可随时停止。\n`, 'out-sys');
    if (d.phase === 'running' && run.mode === 'gui')
      appendConsole('请在桌面操作 Java 窗口，关闭窗口或点停止结束。\n', 'out-sys');
  });
  on('diagnostics', (d) => {
    if (run.path === current?.path && current.version === run.version && !current.dirty)
      renderDiagnostics(d.diagnostics);
  });
  function finish() {
    stream.close();
    state.activeRunId = null;
    state.eventSource = null;
    sessionStorage.removeItem('jp-ppt-run');
  }
  stream.onerror = () => {
    if (stream.readyState !== EventSource.CLOSED) {
      el.runStatePill.textContent = '重连中';
      return;
    }
    finish();
    setRunPhase('failed', '连接已断开');
  };
  on('exit', (d) => {
    finish();
    const ok = ['normal', 'compile_only'].includes(d.reason);
    const result =
      {
        stopped: '已停止',
        compile_only: '编译通过 · 无入口',
        normal: '运行完成',
        timeout: '超时',
        output_limit: '输出超限',
        compile_error: '编译失败',
        runtime_error: '运行异常',
      }[d.reason] || d.reason;
    setRunPhase(ok || d.reason === 'stopped' ? 'idle' : 'failed', result);
    appendConsole(
      `\n\n${result} · ${d.durationMs} ms${d.code != null ? ' · 退出码 ' + d.code : ''}\n`,
      'out-sys'
    );
    const ex = PPT_INDEX.get(sourcePath(run.path))?.example;
    if (!ex) return;
    const target = ex.kind === 'runnable' ? ex.output : ex.solutionOutput;
    const compareOutput = d.reason === 'normal' && typeof target === 'string' && ex.deterministic;
    const matches = compareOutput && cleanText(output).trimEnd() === cleanText(target).trimEnd();
    if (compareOutput)
      appendConsole(
        matches ? '✓ 与参考输出一致\n' : `与参考输出不同，参考值：\n${target}\n`,
        matches ? 'out-sys' : 'out-stderr'
      );
    if (d.reason === 'compile_error' && ex.kind === 'error')
      appendConsole('这是编译挑错题，可在「问题」中定位，或返回讲解查看提示。\n', 'out-sys');
    if (d.reason !== 'stopped' && !isLibrary(run.path)) {
      if (!ok) mark(ex, 'wrong', true);
    }
  });
}

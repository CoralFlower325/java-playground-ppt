(function () {
  'use strict';

  const DEFAULT_QUESTION = '解读一下所选代码';
  const markdown = window
    .markdownit({
      html: false,
      breaks: true,
      highlight: (code, language) =>
        (language || '').toLowerCase() === 'java' ? window.JavaEditor.highlightJava(code) : '',
    })
    .disable('image');
  const renderLink =
    markdown.renderer.rules.link_open ||
    ((tokens, index, options, env, renderer) => renderer.renderToken(tokens, index, options));
  markdown.validateLink = (url) => /^https?:\/\//i.test(url);
  markdown.renderer.rules.link_open = (tokens, index, options, env, renderer) => {
    tokens[index].attrSet('target', '_blank');
    tokens[index].attrSet('rel', 'noopener noreferrer');
    return renderLink(tokens, index, options, env, renderer);
  };

  window.initJavaAi = function ({ editor, api, getCurrentFile }) {
    const $ = (id) => document.getElementById(id);
    const panel = $('ai-panel');
    const dialog = $('ai-settings');
    const settingsForm = $('ai-settings-form');
    const baseUrl = $('ai-base-url');
    const model = $('ai-model');
    const key = $('ai-api-key');
    const remember = $('ai-remember-key');
    const clearKeyButton = $('btn-ai-clear-key');
    const testButton = $('btn-ai-test');
    const saveButton = $('btn-ai-settings-save');
    const settingsStatus = $('ai-settings-status');
    const settingsControls = [baseUrl, model, key, remember, clearKeyButton, testButton, saveButton];
    const restartHint = '当前运行的 Java Playground 后端没有 AI 接口。请退出旧服务，重新启动后刷新页面。';
    const panelContent = panel.querySelector('.ai-panel-content');
    const questionForm = $('ai-question-form');
    const question = $('ai-question');
    const send = $('btn-ai-send');
    const followupForm = $('ai-followup-form');
    const followup = $('ai-followup');
    const followupSend = $('btn-ai-followup');
    const status = $('ai-answer-status');
    const conversation = $('ai-conversation');
    const stop = button('停止回答', () => active?.request?.abort());
    stop.hidden = true;
    $('ai-tools').append(stop);
    const settingsNeeded = '请先配置 AI，再提交问题。';

    function setSettingsStatus(message = '', kind = '') {
      settingsStatus.textContent = message;
      settingsStatus.classList.toggle('error', kind === 'error');
      settingsStatus.classList.toggle('success', kind === 'success');
    }

    function setSettingsBusy(busy) {
      settingsControls.forEach((control) => {
        control.disabled = busy;
      });
    }

    function settingsFormData() {
      return JSON.stringify({
        baseUrl: baseUrl.value,
        model: model.value,
        key: key.value,
        rememberKey: remember.checked,
        clearKey,
      });
    }

    function settingsActive(session) {
      return dialog.open && settingsSession === session;
    }

    async function openSettings() {
      if (dialog.open) return;
      const session = new AbortController();
      settingsSession = session;
      clearKey = false;
      settingsForm.reset();
      setSettingsStatus('正在读取 AI 设置…');
      key.placeholder = '';
      clearKeyButton.classList.add('hidden');
      clearKeyButton.textContent = '移除 Key';
      setSettingsBusy(true);
      dialog.showModal();
      try {
        const data = await api('/api/ai/settings', { signal: session.signal });
        if (!settingsActive(session)) return;
        baseUrl.value = data.baseUrl;
        model.value = data.model;
        remember.checked = data.rememberKey;
        if (data.hasKey) {
          key.placeholder = '已配置；地址不变时留空可沿用';
          clearKeyButton.classList.remove('hidden');
        }
        setSettingsStatus();
        setSettingsBusy(false);
        baseUrl.focus();
      } catch (err) {
        if (settingsActive(session)) {
          setSettingsStatus(err.status === 404 ? restartHint : `无法读取 AI 设置：${err.message}`, 'error');
        }
      }
    }

    $('btn-ai-settings').onclick = openSettings;
    $('btn-ai-settings-cancel').onclick = () => dialog.close();
    settingsForm.oninput = () => setSettingsStatus();
    clearKeyButton.onclick = () => {
      setSettingsStatus();
      clearKey = !clearKey;
      if (clearKey) {
        key.value = '';
        remember.checked = false;
      }
      clearKeyButton.textContent = clearKey ? '撤销移除' : '移除 Key';
      key.placeholder = clearKey ? '保存后移除现有 Key' : '已配置；地址不变时留空可沿用';
    };
    dialog.addEventListener('close', () => {
      if (!dialog.open) {
        settingsSession.abort();
        key.value = '';
      }
    });

    testButton.onclick = async () => {
      if (!settingsForm.reportValidity()) return;
      const session = settingsSession;
      setSettingsStatus('正在测试模型连接…');
      setSettingsBusy(true);
      try {
        await api('/api/ai/test', { method: 'POST', body: settingsFormData(), signal: session.signal });
        if (settingsActive(session)) setSettingsStatus('连接成功，模型已返回回答。', 'success');
      } catch (err) {
        if (settingsActive(session)) {
          setSettingsStatus(err.status === 404 ? restartHint : `连接失败：${err.message}`, 'error');
        }
      } finally {
        if (settingsActive(session)) setSettingsBusy(false);
      }
    };

    settingsForm.onsubmit = async (e) => {
      e.preventDefault();
      if (saveButton.disabled) return;
      const session = settingsSession;
      setSettingsStatus();
      setSettingsBusy(true);
      try {
        await api('/api/ai/settings', {
          method: 'PUT',
          body: settingsFormData(),
          signal: session.signal,
        });
        if (!settingsActive(session)) return;
        dialog.close();
        if (status.textContent === settingsNeeded) status.textContent = '';
      } catch (err) {
        if (settingsActive(session))
          setSettingsStatus(err.status === 404 ? restartHint : err.message, 'error');
      } finally {
        if (settingsActive(session)) setSettingsBusy(false);
      }
    };

    let settingsSession,
      clearKey = false,
      active,
      displayedChat,
      frame;
    const chats = new Map();
    const float = button('问 AI', () => choose('selection'), 'float-ask');
    float.hidden = true;
    editor.host.append(float);
    float.onmousedown = (e) => e.preventDefault();
    editor.selectionChanged = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        float.hidden = true;
        const selection = editor.select('selection');
        if (!selection) return;
        const p = editor.view.coordsAtPos(selection.end),
          rect = editor.host.getBoundingClientRect();
        if (!p || p.bottom < rect.top || p.top > rect.bottom) return;
        float.style.left = Math.max(0, Math.min(p.right - rect.left + 4, rect.width - 72)) + 'px';
        float.style.top = Math.max(0, Math.min(p.bottom - rect.top, rect.height - 32)) + 'px';
        float.hidden = false;
      });
    };
    editor.view.scrollDOM.addEventListener('scroll', editor.selectionChanged);
    function fresh() {
      return { history: [], question: DEFAULT_QUESTION, follow: '', message: '', selection: null };
    }
    function render() {
      const c = active,
        s = c.selection,
        busy = !!c.request;
      const stale = s && c.source !== editor.getValue();
      $('ai-selection-label').textContent = s
        ? `${baseName(getCurrentFile())} · 第 ${s.first}–${s.last} 行`
        : '选中代码后按 Alt+Enter，或选择上方范围。';
      $('ai-selected-code').textContent = s?.code || '';
      question.value = c.question;
      followup.value = c.follow;
      questionForm.classList.toggle('hidden', busy || !!c.history.length);
      followupForm.classList.toggle('hidden', busy || !c.history.length);
      question.disabled = followup.disabled = busy;
      send.disabled = followupSend.disabled = busy || !s || !!stale;
      stop.hidden = !busy;
      $('clear-ai').hidden = busy;
      status.textContent = stale ? '代码已改动，请重新选择提问范围。' : c.message;
      // Preserve completed turns (including selections and scroll positions).
      if (displayedChat !== c) {
        conversation.replaceChildren();
        displayedChat = c;
        panelContent.scrollTop = 0;
      }
      let index = 0;
      for (const turn of [...c.history, ...(c.pending ? [c.pending] : [])]) {
        let item = conversation.children[index++];
        if (!item) {
          item = node('article', '', 'ai-turn');
          const answer = node('div', '', 'ai-answer');
          answer.innerHTML = turn.answer ? markdown.render(turn.answer) : '正在回答…';
          item.append(node('div', turn.question, 'ai-turn-question'), answer);
          conversation.append(item);
        }
        item.classList.toggle('pending', turn === c.pending);
      }
      while (conversation.childElementCount > index) conversation.lastElementChild.remove();
    }
    function switchFile() {
      float.hidden = true;
      const file = getCurrentFile();
      active = chats.get(file) || fresh();
      chats.set(file, active);
      render();
    }
    function choose(scope, prompt = DEFAULT_QUESTION) {
      const selection = editor.select(scope);
      if (!selection) return showToast(scope === 'method' ? '请把光标放在方法内' : '请先选择代码');
      active?.request?.abort();
      active = { ...fresh(), selection, source: editor.getValue(), question: prompt };
      chats.set(getCurrentFile(), active);
      selectDock('ai');
      render();
      question.focus();
      question.select();
      return true;
    }
    async function ask(event) {
      event.preventDefault();
      const c = active;
      if (c.request) {
        c.request.abort();
        return;
      }
      const q = (c.history.length ? c.follow : c.question).trim();
      if (!q || !c.selection || c.source !== editor.getValue()) return;
      const ctrl = (c.request = new AbortController());
      c.pending = { question: q, answer: '' };
      c.message = '';
      render();
      // Position once, before any chunks arrive. From here on the reader owns scrolling.
      const answer = conversation.lastElementChild.lastElementChild;
      panelContent.scrollTop += answer.getBoundingClientRect().top - panelContent.getBoundingClientRect().top - 10;
      try {
        const response = await fetch('/api/ai/ask', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          signal: ctrl.signal,
          body: JSON.stringify({
            stream: true,
            code: c.selection.code,
            question: q,
            history: c.history,
            mode: isChallenge() ? 'hint' : 'explain',
          }),
        });
        if (!response.ok) throw new Error((await response.json()).error || '提问失败');
        const reader = response.body.pipeThrough(new TextDecoderStream()).getReader();
        let buffer = '',
          complete = false;
        for (;;) {
          const { done, value } = await reader.read();
          if (done) break;
          const lines = (buffer + value).split('\n');
          buffer = lines.pop();
          for (const line of lines) {
            if (!line) continue;
            const data = JSON.parse(line);
            if (data.error) throw new Error(data.error);
            if (data.done) complete = true;
            c.pending.answer += data.text || '';
          }
          if (c === active && c.pending.answer) {
            conversation.lastElementChild.lastElementChild.innerHTML = markdown.render(c.pending.answer);
          }
        }
        if (!complete) throw new Error('连接中断，请重试。');
        if (!c.pending.answer.trim()) throw new Error('没有收到回答，请重试。');
        c.history.push(c.pending);
        c.follow = '';
        c.message = '';
      } catch (err) {
        c.message = ctrl.signal.aborted ? '已停止。' : err.message;
      } finally {
        c.pending = null;
        c.request = null;
        if (c === active) render();
      }
    }
    question.oninput = () => (active.question = question.value);
    const prompts = node('div', '', 'actions');
    for (const [title, text] of [
      ['逐行解释', '按行解释执行顺序和变量的变化。'],
      ['只给提示', '只给下一步提示，先不写答案。'],
      ['课堂纠错', '按课堂写法说明问题，并给出最小修改。'],
    ]) {
      prompts.append(
        button(title, () => {
          active.question = text;
          render();
          question.focus();
        })
      );
    }
    questionForm.prepend(prompts);
    followup.oninput = () => (active.follow = followup.value);
    questionForm.onsubmit = followupForm.onsubmit = ask;
    $('btn-ai-explain').onclick = () => {
      active.question = DEFAULT_QUESTION;
      render();
    };
    $('ask-method').onclick = () => choose('method');
    $('ask-file').onclick = () => choose('file');
    $('clear-ai').onclick = () => {
      active.request?.abort();
      chats.delete(getCurrentFile());
      switchFile();
    };
    $('btn-ai-close').onclick = () => selectDock('lesson');
    editor.askSelection = () => {
      choose('selection');
      return true;
    };
    return {
      switchFile,
      changed() {
        if (active?.selection) render();
      },
      diagnostic(d) {
        editor.gotoLine(d.line, 1, d.line);
        choose('selection', `请解释这个编译诊断，并提示修改方向：${d.message}`);
      },
    };
  };
})();

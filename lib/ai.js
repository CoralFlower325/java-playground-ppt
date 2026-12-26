'use strict';

const fs = require('fs');
const http = require('http');
const https = require('https');

function aiError(statusCode, message) {
  return Object.assign(new Error(message), { statusCode });
}

function completionUrl(value) {
  let url;
  try {
    url = new URL(value);
    if (!['https:', 'http:'].includes(url.protocol) || url.username || url.password || url.hash) {
      throw new Error();
    }
  } catch {
    throw aiError(400, '请输入有效的 HTTP 或 HTTPS API 地址，Key 请单独填写。');
  }
  const pathname = url.pathname.replace(/\/+$/, '');
  url.pathname = pathname.endsWith('/chat/completions') ? pathname : `${pathname}/chat/completions`;
  return url;
}

function requestCompletion(url, key, body, hooks = {}) {
  return new Promise((resolve, reject) => {
    const transport = url.protocol === 'https:' ? https : http;
    const req = transport.request(
      url,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Content-Length': Buffer.byteLength(body),
          ...(key ? { Authorization: `Bearer ${key}` } : {}),
        },
      },
      (res) => {
        const status = res.statusCode;
        if (status < 200 || status >= 300) {
          res.destroy();
          const hint =
            status === 401 || status === 403
              ? '，请检查 API Key 和模型权限'
              : status === 404
                ? '，请检查 Base URL 和模型名'
                : status === 429
                  ? '，请检查服务商额度或稍后重试'
                  : '';
          reject(aiError(502, `AI 服务返回 HTTP ${status}${hint}。`));
          return;
        }

        const chunks = [];
        const streaming = hooks.delta && /^text\/event-stream/i.test(res.headers['content-type'] || '');
        const decoder = new (require('string_decoder').StringDecoder)('utf8');
        let pending = '',
          received = '',
          done = false;
        function consume(text) {
          pending += text;
          const lines = pending.split(/\r?\n/);
          pending = lines.pop();
          for (const line of lines) {
            if (!line.startsWith('data:') || done) continue;
            const data = line.slice(5).trim();
            if (data === '[DONE]') {
              done = true;
              continue;
            }
            if (!data) continue;
            try {
              const json = JSON.parse(data);
              if (json.error) throw new Error();
              const token = json.choices?.[0]?.delta?.content;
              if (typeof token === 'string') {
                received += token;
                hooks.delta(token);
              }
            } catch {
              req.destroy(aiError(502, 'AI 服务返回了无效的流式内容。'));
              return;
            }
          }
        }
        let bytes = 0;
        res.on('data', (chunk) => {
          bytes += chunk.length;
          if (bytes > 2 * 1024 * 1024) {
            req.destroy(aiError(502, 'AI 回答过大，请尝试缩小代码选区。'));
            return;
          }
          if (streaming) consume(decoder.write(chunk));
          else chunks.push(chunk);
        });
        res.on('error', (err) => reject(err.statusCode ? err : aiError(502, '读取 AI 回答时连接断开。')));
        res.on('end', () => {
          let answer;
          try {
            if (streaming) {
              consume(decoder.end() + '\n');
              answer = received;
            } else answer = JSON.parse(Buffer.concat(chunks).toString('utf8')).choices?.[0]?.message?.content;
          } catch {
            reject(aiError(502, 'AI 服务没有返回有效的 JSON，请检查接口地址。'));
            return;
          }
          if (typeof answer !== 'string' || !answer.trim()) {
            reject(aiError(502, 'AI 服务没有返回文本回答。'));
            return;
          }
          if (!streaming) hooks.delta?.(answer);
          resolve(answer);
        });
      }
    );

    const timeout = setTimeout(() => req.destroy(aiError(504, '等待 AI 回答超时，请稍后重试。')), 60_000);
    const cancel = () => req.destroy(aiError(499, '已取消提问。'));
    hooks.signal?.addEventListener('abort', cancel, { once: true });
    req.on('close', () => {
      clearTimeout(timeout);
      hooks.signal?.removeEventListener('abort', cancel);
    });
    req.on('error', (err) =>
      reject(err.statusCode ? err : aiError(502, '无法连接 AI 服务，请检查 API 地址和网络。'))
    );
    req.end(body);
  });
}

function createAiService(settingsPath) {
  let settings = { baseUrl: '', model: '', key: '', rememberKey: false };
  try {
    const saved = JSON.parse(fs.readFileSync(settingsPath, 'utf8'));
    settings = { ...settings, ...saved, key: saved.rememberKey === true ? saved.key || '' : '' };
  } catch {
    // Missing or unreadable optional settings must not stop the offline workbench.
  }

  function getSettings() {
    const { baseUrl, model, key, rememberKey } = settings;
    return { baseUrl, model, hasKey: Boolean(key), rememberKey, configured: Boolean(baseUrl && model) };
  }

  function resolveSettings(body) {
    const baseUrl = typeof body.baseUrl === 'string' ? body.baseUrl.trim() : '';
    const model = typeof body.model === 'string' ? body.model.trim() : '';
    const newKey = typeof body.key === 'string' ? body.key.trim() : '';
    const url = completionUrl(baseUrl);
    if (!model) throw aiError(400, '请填写模型名。');
    if (/[^\x21-\x7e]/.test(newKey)) throw aiError(400, 'API Key 不能包含空格或换行。');

    const sameEndpoint = settings.baseUrl && completionUrl(settings.baseUrl).href === url.href;
    const key = newKey || (sameEndpoint && body.clearKey !== true ? settings.key : '');
    return { baseUrl, url, model, key };
  }

  function saveSettings(body) {
    const { baseUrl, model, key } = resolveSettings(body);
    const rememberKey = Boolean(key && body.rememberKey === true);
    const saved = { baseUrl, model, rememberKey };
    fs.writeFileSync(settingsPath, JSON.stringify(rememberKey ? { ...saved, key } : saved, null, 2) + '\n', {
      mode: 0o600,
    });
    settings = { ...saved, key };
    return getSettings();
  }

  async function testConnection(body) {
    const { url, model, key } = resolveSettings(body);
    await requestCompletion(
      url,
      key,
      JSON.stringify({
        model,
        messages: [{ role: 'user', content: 'Reply with OK only.' }],
      })
    );
    return { ok: true };
  }

  async function ask(body, hooks = {}) {
    if (!getSettings().configured) throw aiError(400, '请先在「AI 设置」中填写 API 地址和模型名。');
    const code = typeof body.code === 'string' ? body.code : '';
    const question = typeof body.question === 'string' ? body.question.trim() : '';
    if (!code.trim() || !question) throw aiError(400, '请选择代码并填写问题。');
    const history = body.history === undefined ? [] : body.history;
    if (
      !Array.isArray(history) ||
      history.some(
        (turn) =>
          typeof turn?.question !== 'string' ||
          !turn.question.trim() ||
          typeof turn.answer !== 'string' ||
          !turn.answer.trim()
      )
    )
      throw aiError(400, '问答历史格式不正确。');

    const selectedQuestion = (prompt) => `问题：${prompt}\n\n选中的代码：\n${code}`;
    const { baseUrl, model, key } = settings;
    const answer = await requestCompletion(
      completionUrl(baseUrl),
      key,
      JSON.stringify({
        model,
        ...(hooks.delta ? { stream: true } : {}),
        messages: [
          {
            role: 'system',
            content:
              '你是 Java 学习助手。用中文解答用户关于所选代码的问题；如果片段缺少必要上下文，直接指出。优先使用课堂 JDK 8 的传统写法，不使用 Lambda。监听器用 implements ActionListener 或适配器。' +
              (body.mode === 'hint' ? '挑错练习中，只给下一步提示，不直接写答案。' : ''),
          },
          ...history.flatMap((turn, index) => [
            { role: 'user', content: index === 0 ? selectedQuestion(turn.question) : turn.question },
            { role: 'assistant', content: turn.answer },
          ]),
          { role: 'user', content: history.length ? question : selectedQuestion(question) },
        ],
      }),
      hooks
    );
    return { answer };
  }

  return { getSettings, saveSettings, testConnection, ask };
}

module.exports = { createAiService };

'use strict';

const assert = require('assert');
const fs = require('fs');
const http = require('http');
const os = require('os');
const path = require('path');
const { createAppServer } = require('../server');
const { createAiService } = require('../lib/ai');

function httpRequest(baseUrl, method, urlPath, body) {
  return new Promise((resolve, reject) => {
    const u = new URL(urlPath, baseUrl);
    const payload = body !== undefined ? JSON.stringify(body) : null;
    const req = http.request(
      u,
      {
        method,
        headers: payload
          ? {
              'Content-Type': 'application/json',
              'Content-Length': Buffer.byteLength(payload),
            }
          : {},
      },
      (res) => {
        const chunks = [];
        res.on('data', (c) => chunks.push(c));
        res.on('end', () => {
          const raw = Buffer.concat(chunks).toString('utf8');
          let json = null;
          try {
            json = JSON.parse(raw);
          } catch (_) {
            // non-json response
          }
          resolve({ status: res.statusCode, body: json, raw });
        });
      }
    );
    req.on('error', reject);
    if (payload) req.write(payload);
    req.end();
  });
}

function collectSse(baseUrl, runId, onEvent) {
  return new Promise((resolve, reject) => {
    const u = new URL(`/api/run/${runId}/stream`, baseUrl);
    const events = [];
    const req = http.get(u, (res) => {
      if (res.statusCode !== 200) {
        reject(new Error(`SSE failed with status ${res.statusCode}`));
        return;
      }
      let buf = '';
      res.setEncoding('utf8');
      res.on('data', (chunk) => {
        buf += chunk;
        let sepIdx;
        while ((sepIdx = buf.indexOf('\n\n')) !== -1) {
          const frame = buf.slice(0, sepIdx);
          buf = buf.slice(sepIdx + 2);
          let eventName = 'message';
          let dataStr = '';
          for (const line of frame.split('\n')) {
            if (line.startsWith('event:')) eventName = line.slice(6).trim();
            else if (line.startsWith('data:')) dataStr += line.slice(5).trim();
          }
          if (dataStr) {
            const parsed = JSON.parse(dataStr);
            const ev = { event: eventName, data: parsed };
            events.push(ev);
            if (onEvent) onEvent(ev);
          }
        }
      });
      res.on('end', () => resolve(events));
      res.on('error', reject);
    });
    req.on('error', reject);
  });
}

async function runTests() {
  if (process.platform === 'win32') {
    const launcher = fs.readFileSync(path.join(__dirname, '..', 'start.bat'), 'utf8');
    assert(!/(^|[^\r])\n/.test(launcher), 'start.bat needs CRLF: cmd.exe can truncate commands after chcp');
  }
  const tmpBase = fs.mkdtempSync(path.join(os.tmpdir(), 'java-playground-test-'));
  const workspaceDir = path.join(tmpBase, 'workspace');
  const buildDir = path.join(tmpBase, '.build');

  const server = createAppServer({
    projectRoot: tmpBase,
    publicDir: path.join(__dirname, '..', 'public'),
    workspaceDir,
    buildBaseDir: buildDir,
    timeoutMs: 15000,
  });

  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
  const port = server.address().port;
  const baseUrl = `http://127.0.0.1:${port}`;

  const results = [];
  async function test(name, fn) {
    try {
      await fn();
      results.push({ name, ok: true });
      console.log(`  [PASS] ${name}`);
    } catch (err) {
      results.push({ name, ok: false, err });
      console.error(`  [FAIL] ${name}\n         ${err.stack || err.message}`);
    }
  }

  try {
    console.log(`Running Java Playground end-to-end tests against ${baseUrl}...\n`);

    await test('1. GET /api/info detects JDK and platform', async () => {
      const res = await httpRequest(baseUrl, 'GET', '/api/info');
      assert.strictEqual(res.status, 200);
      assert.strictEqual(res.body.javacAvailable, true, 'javac must be available');
      assert.strictEqual(res.body.javaAvailable, true, 'java must be available');
      assert.ok(res.body.jdkVersion, 'jdkVersion should be present');
    });

    await test('2. Workspace CRUD and path traversal protection', async () => {
      // Create dir & auto-scaffolded Java file
      const mkDir = await httpRequest(baseUrl, 'POST', '/api/file', {
        path: 'crud_lab',
        type: 'dir',
      });
      assert.strictEqual(mkDir.status, 201);

      const mkFile = await httpRequest(baseUrl, 'POST', '/api/file', {
        path: 'crud_lab/Sample.java',
        type: 'file',
      });
      assert.strictEqual(mkFile.status, 201);
      assert.ok(mkFile.body.content.includes('public class Sample'));

      // Rename
      const renamed = await httpRequest(baseUrl, 'POST', '/api/file/rename', {
        from: 'crud_lab/Sample.java',
        to: 'crud_lab/Renamed.java',
      });
      assert.strictEqual(renamed.status, 200);

      // Traversal blocked
      const escapeRes = await httpRequest(baseUrl, 'GET', '/api/file?path=../secret.txt');
      assert.ok(escapeRes.status === 400 || escapeRes.status === 403);

      // Delete
      const del = await httpRequest(baseUrl, 'DELETE', '/api/file?path=crud_lab');
      assert.strictEqual(del.status, 200);
    });

    await test('3. Single-file UTF-8 Chinese compile and run', async () => {
      await httpRequest(baseUrl, 'POST', '/api/file', {
        path: 'hello/Hello.java',
        type: 'file',
        content: [
          'public class Hello {',
          '    public static void main(String[] args) {',
          '        System.out.println("你好，世界！Java测试成功");',
          '    }',
          '}',
          '',
        ].join('\n'),
      });

      const run = await httpRequest(baseUrl, 'POST', '/api/run', {
        path: 'hello/Hello.java',
        scope: 'file',
      });
      assert.strictEqual(run.status, 200);
      assert.strictEqual(run.body.mainClass, 'Hello');

      const events = await collectSse(baseUrl, run.body.runId);
      const stdout = events
        .filter((e) => e.event === 'stdout')
        .map((e) => e.data.text)
        .join('');
      const exitEv = events.find((e) => e.event === 'exit');

      assert.strictEqual(exitEv.data.code, 0);
      assert.strictEqual(exitEv.data.reason, 'normal');
      assert.ok(stdout.includes('你好，世界！Java测试成功'), `Unexpected stdout: ${stdout}`);
    });

    await test('4. Multi-file OOP joint compilation (running from helper class)', async () => {
      await httpRequest(baseUrl, 'POST', '/api/file', {
        path: 'oop/Dog.java',
        type: 'file',
        content: [
          'public class Dog {',
          '    private String name;',
          '    public Dog(String name) { this.name = name; }',
          '    public String bark() { return name + ": 汪汪"; }',
          '}',
          '',
        ].join('\n'),
      });
      await httpRequest(baseUrl, 'POST', '/api/file', {
        path: 'oop/App.java',
        type: 'file',
        content: [
          'public class App {',
          '    public static void main(String[] args) {',
          '        Dog d = new Dog("小黑");',
          '        System.out.println(d.bark());',
          '    }',
          '}',
          '',
        ].join('\n'),
      });

      // Trigger run from Dog.java (no main) -> should auto-pick App in same folder
      const run = await httpRequest(baseUrl, 'POST', '/api/run', {
        path: 'oop/Dog.java',
        scope: 'folder',
      });
      assert.strictEqual(run.status, 200);
      assert.strictEqual(run.body.mainClass, 'App');

      const events = await collectSse(baseUrl, run.body.runId);
      const stdout = events
        .filter((e) => e.event === 'stdout')
        .map((e) => e.data.text)
        .join('');
      const exitEv = events.find((e) => e.event === 'exit');
      assert.strictEqual(exitEv.data.code, 0);
      assert.ok(stdout.includes('小黑: 汪汪'), `Unexpected stdout: ${stdout}`);
    });

    await test('5. Package-based multi-file compilation', async () => {
      await httpRequest(baseUrl, 'POST', '/api/file', {
        path: 'pkgdemo/com/edu/MathUtil.java',
        type: 'file',
        content: [
          'package com.edu;',
          'public class MathUtil {',
          '    public static int add(int a, int b) { return a + b; }',
          '}',
          '',
        ].join('\n'),
      });
      await httpRequest(baseUrl, 'POST', '/api/file', {
        path: 'pkgdemo/com/edu/Runner.java',
        type: 'file',
        content: [
          'package com.edu;',
          'public class Runner {',
          '    public static void main(String[] args) {',
          '        System.out.println("SUM=" + MathUtil.add(19, 23));',
          '    }',
          '}',
          '',
        ].join('\n'),
      });

      const run = await httpRequest(baseUrl, 'POST', '/api/run', {
        path: 'pkgdemo/com/edu/Runner.java',
        scope: 'folder',
      });
      assert.strictEqual(run.status, 200);
      assert.strictEqual(run.body.mainClass, 'com.edu.Runner');

      const events = await collectSse(baseUrl, run.body.runId);
      const stdout = events
        .filter((e) => e.event === 'stdout')
        .map((e) => e.data.text)
        .join('');
      const exitEv = events.find((e) => e.event === 'exit');
      assert.strictEqual(exitEv.data.code, 0);
      assert.ok(stdout.includes('SUM=42'), `Unexpected stdout: ${stdout}`);
    });

    await test('6. Real-time Scanner interactive stdin + Chinese + EOF', async () => {
      await httpRequest(baseUrl, 'POST', '/api/file', {
        path: 'scanner/EchoLines.java',
        type: 'file',
        content: [
          'import java.util.Scanner;',
          'public class EchoLines {',
          '    public static void main(String[] args) {',
          '        Scanner sc = new Scanner(System.in);',
          '        System.out.println("READY");',
          '        int idx = 1;',
          '        while (sc.hasNextLine()) {',
          '            String line = sc.nextLine();',
          '            System.out.println("LINE" + idx + ":" + line);',
          '            idx++;',
          '        }',
          '        System.out.println("DONE");',
          '    }',
          '}',
          '',
        ].join('\n'),
      });

      const run = await httpRequest(baseUrl, 'POST', '/api/run', {
        path: 'scanner/EchoLines.java',
        scope: 'file',
      });
      assert.strictEqual(run.status, 200);

      let sentStage = 0;
      const events = await collectSse(baseUrl, run.body.runId, (ev) => {
        if (ev.event === 'stdout') {
          if (sentStage === 0 && ev.data.text.includes('READY')) {
            sentStage = 1;
            httpRequest(baseUrl, 'POST', `/api/run/${run.body.runId}/stdin`, {
              data: '小明\n',
            });
          } else if (sentStage === 1 && ev.data.text.includes('LINE1:小明')) {
            sentStage = 2;
            httpRequest(baseUrl, 'POST', `/api/run/${run.body.runId}/stdin`, {
              data: 'Java真棒\n',
            }).then(() => httpRequest(baseUrl, 'POST', `/api/run/${run.body.runId}/eof`));
          }
        }
      });

      const stdout = events
        .filter((e) => e.event === 'stdout')
        .map((e) => e.data.text)
        .join('');
      const exitEv = events.find((e) => e.event === 'exit');

      assert.strictEqual(exitEv.data.code, 0);
      assert.ok(stdout.includes('LINE1:小明'), `Missing Chinese line 1 in: ${stdout}`);
      assert.ok(stdout.includes('LINE2:Java真棒'), `Missing Chinese line 2 in: ${stdout}`);
      assert.ok(stdout.includes('DONE'), `Missing DONE after EOF in: ${stdout}`);
    });

    await test('7. Compile error diagnostic parsing (file and line)', async () => {
      await httpRequest(baseUrl, 'POST', '/api/file', {
        path: 'broken/Bad.java',
        type: 'file',
        content: [
          'public class Bad {',
          '    public static void main(String[] args) {',
          '        int x = 10',
          '        System.out.println(x);',
          '    }',
          '}',
          '',
        ].join('\n'),
      });

      const run = await httpRequest(baseUrl, 'POST', '/api/run', {
        path: 'broken/Bad.java',
        scope: 'file',
      });
      const events = await collectSse(baseUrl, run.body.runId);
      const exitEv = events.find((e) => e.event === 'exit');
      const diagEv = events.find((e) => e.event === 'diagnostics');

      assert.strictEqual(exitEv.data.reason, 'compile_error');
      assert.ok(diagEv && diagEv.data.diagnostics.length > 0, 'Expected diagnostics event');
      const first = diagEv.data.diagnostics[0];
      assert.strictEqual(first.file, 'broken/Bad.java');
      assert.strictEqual(first.line, 3);
    });

    await test('8. Stop infinite loop cleanly', async () => {
      await httpRequest(baseUrl, 'POST', '/api/file', {
        path: 'loop/Spin.java',
        type: 'file',
        content: [
          'public class Spin {',
          '    public static void main(String[] args) throws Exception {',
          '        System.out.println("LOOP_START");',
          '        while (true) { Thread.sleep(200); }',
          '    }',
          '}',
          '',
        ].join('\n'),
      });

      const run = await httpRequest(baseUrl, 'POST', '/api/run', {
        path: 'loop/Spin.java',
        scope: 'file',
      });

      let stopped = false;
      const events = await collectSse(baseUrl, run.body.runId, (ev) => {
        if (!stopped && ev.event === 'stdout' && ev.data.text.includes('LOOP_START')) {
          stopped = true;
          httpRequest(baseUrl, 'POST', `/api/run/${run.body.runId}/stop`);
        }
      });

      const exitEv = events.find((e) => e.event === 'exit');
      assert.strictEqual(exitEv.data.reason, 'stopped');
    });

    await test('9. Eclipse-style src/ + data/ project reads relative data file cleanly', async () => {
      await httpRequest(baseUrl, 'POST', '/api/file', {
        path: 'Proj/data/scores.txt',
        type: 'file',
        content: '2019008001,计算机1班,张三,95\n2019008002,计算机2班,李四,88\n',
      });
      await httpRequest(baseUrl, 'POST', '/api/file', {
        path: 'Proj/src/cn/sdu/exp2/Reader.java',
        type: 'file',
        content: [
          'package cn.sdu.exp2;',
          'import java.io.File;',
          'import java.util.Scanner;',
          'public class Reader {',
          '    public static void main(String[] args) throws Exception {',
          '        Scanner sc = new Scanner(new File("data/scores.txt"));',
          '        sc.useDelimiter("\\\\r?\\\\n");',
          '        while (sc.hasNext()) System.out.println(sc.next());',
          '        sc.close();',
          '    }',
          '}',
          '',
        ].join('\n'),
      });
      // Put a broken file in a sibling package to ensure it does not break exp2 compilation
      await httpRequest(baseUrl, 'POST', '/api/file', {
        path: 'Proj/src/cn/sdu/exp3/Unfinished.java',
        type: 'file',
        content: 'package cn.sdu.exp3; public class Unfinished { BROKEN SYNTAX ',
      });

      const run = await httpRequest(baseUrl, 'POST', '/api/run', {
        path: 'Proj/src/cn/sdu/exp2/Reader.java',
        scope: 'folder',
      });
      assert.strictEqual(run.status, 200);
      assert.strictEqual(run.body.mainClass, 'cn.sdu.exp2.Reader');

      const events = await collectSse(baseUrl, run.body.runId);
      const stdout = events
        .filter((e) => e.event === 'stdout')
        .map((e) => e.data.text)
        .join('');
      const exitEv = events.find((e) => e.event === 'exit');
      assert.strictEqual(exitEv.data.code, 0);
      assert.ok(stdout.includes('2019008001,计算机1班,张三,95'), `Unexpected stdout: ${stdout}`);
    });

    await test('10. POST /api/check live diagnostics without modifying saved file', async () => {
      const validCode = [
        'public class LiveCheck {',
        '    public static void main(String[] args) {',
        '        int n = 10;',
        '        System.out.println(n);',
        '    }',
        '}',
        '',
      ].join('\n');

      await httpRequest(baseUrl, 'POST', '/api/file', {
        path: 'live/LiveCheck.java',
        type: 'file',
        content: validCode,
      });

      // Check unsaved broken buffer (missing semicolon on line 3)
      const brokenBuffer = validCode.replace('int n = 10;', 'int n = 10');
      const badRes = await httpRequest(baseUrl, 'POST', '/api/check', {
        path: 'live/LiveCheck.java',
        content: brokenBuffer,
        scope: 'file',
      });
      assert.strictEqual(badRes.status, 200);
      assert.strictEqual(badRes.body.ok, false);
      assert.ok(badRes.body.diagnostics.length > 0, 'Expected live diagnostics');
      assert.strictEqual(badRes.body.diagnostics[0].file, 'live/LiveCheck.java');
      assert.strictEqual(badRes.body.diagnostics[0].line, 3);

      // Confirm disk file was NOT modified by live check
      const diskRes = await httpRequest(baseUrl, 'GET', '/api/file?path=live/LiveCheck.java');
      assert.strictEqual(diskRes.body.content, validCode);

      // Check fixed unsaved buffer
      const okRes = await httpRequest(baseUrl, 'POST', '/api/check', {
        path: 'live/LiveCheck.java',
        content: validCode,
        scope: 'file',
      });
      assert.strictEqual(okRes.status, 200);
      assert.strictEqual(okRes.body.ok, true);
      assert.strictEqual(okRes.body.diagnostics.length, 0);
    });

    await test('11. Test the model, ask about the selection, and follow up in order', async () => {
      const calls = [];
      const upstream = http.createServer((req, res) => {
        const chunks = [];
        req.on('data', (chunk) => chunks.push(chunk));
        req.on('end', () => {
          calls.push({
            url: req.url,
            authorization: req.headers.authorization,
            body: JSON.parse(Buffer.concat(chunks)),
          });
          if (req.headers.authorization !== 'Bearer demo-test-key') {
            res.writeHead(401).end();
            return;
          }
          res.setHeader('Content-Type', 'application/json');
          res.end(JSON.stringify({ choices: [{ message: { content: '打印变量的当前值。' } }] }));
        });
      });
      await new Promise((resolve) => upstream.listen(0, '127.0.0.1', resolve));
      try {
        const config = {
          baseUrl: `http://127.0.0.1:${upstream.address().port}/v1/`,
          model: 'mock-java',
          key: 'demo-test-key',
        };
        const tested = await httpRequest(baseUrl, 'POST', '/api/ai/test', { ...config, rememberKey: true });
        assert.deepStrictEqual(tested.body, { ok: true });
        assert.deepStrictEqual(calls[0], {
          url: '/v1/chat/completions',
          authorization: 'Bearer demo-test-key',
          body: { model: 'mock-java', messages: [{ role: 'user', content: 'Reply with OK only.' }] },
        });
        const unconfigured = await httpRequest(baseUrl, 'GET', '/api/ai/settings');
        assert.strictEqual(unconfigured.body.configured, false);
        assert.strictEqual(fs.existsSync(path.join(tmpBase, '.ai-settings.json')), false);

        const rejected = await httpRequest(baseUrl, 'POST', '/api/ai/test', {
          ...config,
          key: 'wrong-test-key',
        });
        assert.strictEqual(rejected.status, 502);
        assert.match(rejected.body.error, /401.*API Key/);
        calls.length = 0;

        const configured = await httpRequest(baseUrl, 'PUT', '/api/ai/settings', config);
        assert.strictEqual(configured.status, 200);
        assert.strictEqual(calls.length, 0);

        const testedWithSavedKey = await httpRequest(baseUrl, 'POST', '/api/ai/test', { ...config, key: '' });
        assert.deepStrictEqual(testedWithSavedKey.body, { ok: true });
        calls.length = 0;

        const code = '    System.out.println(n);\n';
        const result = await httpRequest(baseUrl, 'POST', '/api/ai/ask', {
          code,
          question: '这一行做什么？',
          file: '本地文件名.java',
          entireFile: '不应发送的源码',
        });
        assert.deepStrictEqual(result.body, { answer: '打印变量的当前值。' });
        assert.strictEqual(calls.length, 1);
        const [call] = calls;
        assert.strictEqual(call.url, '/v1/chat/completions');
        assert.strictEqual(call.authorization, 'Bearer demo-test-key');
        assert.strictEqual(call.body.model, 'mock-java');
        const userMessages = call.body.messages.filter((message) => message.role === 'user');
        assert.deepStrictEqual(userMessages, [
          { role: 'user', content: `问题：这一行做什么？\n\n选中的代码：\n${code}` },
        ]);

        const history = [
          { question: '这一行做什么？', answer: result.body.answer },
          { question: '会换行吗？', answer: '会，`println` 在输出后换行。' },
        ];
        const followup = await httpRequest(baseUrl, 'POST', '/api/ai/ask', {
          code,
          question: '那怎么不换行？',
          history,
        });
        assert.strictEqual(followup.status, 200);
        assert.deepStrictEqual(calls[1].body.messages, [
          call.body.messages[0],
          userMessages[0],
          { role: 'assistant', content: history[0].answer },
          { role: 'user', content: history[1].question },
          { role: 'assistant', content: history[1].answer },
          { role: 'user', content: '那怎么不换行？' },
        ]);

        const invalid = await httpRequest(baseUrl, 'POST', '/api/ai/ask', {
          code,
          question: '?',
          history: [null],
        });
        assert.strictEqual(invalid.status, 400);
        assert.strictEqual(calls.length, 2);
      } finally {
        await new Promise((resolve) => upstream.close(resolve));
      }
    });

    await test('12. Remember Key is opt-in, reversible, and not exposed by settings responses', async () => {
      const settingsPath = path.join(tmpBase, '.ai-settings.json');
      const config = { baseUrl: 'http://127.0.0.1:9999/v1', model: 'mock-java' };
      const key = 'remember-me-test-key';
      await httpRequest(baseUrl, 'PUT', '/api/ai/settings', { ...config, key });
      assert.strictEqual(createAiService(settingsPath).getSettings().hasKey, false);

      const saved = await httpRequest(baseUrl, 'PUT', '/api/ai/settings', { ...config, rememberKey: true });
      assert.deepStrictEqual(saved.body, { ...config, configured: true, hasKey: true, rememberKey: true });
      assert.strictEqual(createAiService(settingsPath).getSettings().hasKey, true);
      const loaded = await httpRequest(baseUrl, 'GET', '/api/ai/settings');
      assert.deepStrictEqual(loaded.body, saved.body);

      await httpRequest(baseUrl, 'PUT', '/api/ai/settings', { ...config, rememberKey: false });
      const inMemory = await httpRequest(baseUrl, 'GET', '/api/ai/settings');
      assert.strictEqual(inMemory.body.hasKey, true);
      assert.strictEqual(createAiService(settingsPath).getSettings().hasKey, false);

      const moved = await httpRequest(baseUrl, 'PUT', '/api/ai/settings', {
        ...config,
        baseUrl: config.baseUrl + '/other',
      });
      assert.strictEqual(moved.body.hasKey, false, 'A different endpoint must not inherit the Key');
    });
    await test('13. Protected originals, independent challenges and linked data', async () => {
      const name = 'PPT示例/demo/Quiz.java';
      const dir = path.dirname(path.join(workspaceDir, name));
      fs.mkdirSync(dir, { recursive: true });
      fs.writeFileSync(path.join(dir, 'Quiz.java'), 'class Quiz {} // answer', 'utf8');
      fs.writeFileSync(path.join(dir, 'Input.txt'), 'abc', 'utf8');
      for (const [method, url, body] of [
        ['PUT', '/api/file', { path: name, content: 'changed' }],
        ['DELETE', '/api/file?path=' + encodeURIComponent(name)],
        ['POST', '/api/file/rename', { from: name, to: 'Moved.java' }],
        ['POST', '/api/file', { path: 'PPT示例/demo/B.java' }],
      ])
        assert.strictEqual((await httpRequest(baseUrl, method, url, body)).status, 403);
      const challenge = 'class Quiz {}';
      const create = () =>
        httpRequest(baseUrl, 'POST', '/api/practice', { path: name, kind: 'challenge', challenge });
      const a = (await create()).body,
        b = (await create()).body;
      assert.notStrictEqual(a.path, b.path);
      assert.strictEqual(fs.readFileSync(path.join(workspaceDir, a.path), 'utf8'), challenge);
      assert.strictEqual(fs.readFileSync(path.join(workspaceDir, b.folder, 'Input.txt'), 'utf8'), 'abc');
      assert.deepStrictEqual(
        (await httpRequest(baseUrl, 'GET', '/api/history?path=' + encodeURIComponent(a.path))).body.items,
        []
      );
    });
    await test('14. Stale saves and runs conflict; history and trash recover original bytes', async () => {
      const name = 'work/Notes.txt',
        file = '/api/file?path=' + name;
      await httpRequest(baseUrl, 'POST', '/api/file', { path: name, content: 'one' });
      const first = (await httpRequest(baseUrl, 'GET', file)).body;
      const save = (content) =>
        httpRequest(baseUrl, 'PUT', '/api/file', { path: name, content, version: first.version });
      assert.strictEqual((await save('two')).status, 200);
      assert.strictEqual((await save('three')).status, 409);
      const url = '/api/history?path=' + name;
      const id = (await httpRequest(baseUrl, 'GET', url)).body.items[0];
      assert.strictEqual((await httpRequest(baseUrl, 'GET', url + '&id=' + id)).body.content, 'one');
      await httpRequest(baseUrl, 'DELETE', file);
      assert.strictEqual((await save('three')).status, 409);
      const item = (await httpRequest(baseUrl, 'GET', '/api/trash')).body.items.find((x) => x.path === name);
      await httpRequest(baseUrl, 'POST', '/api/trash', { id: item.id });
      assert.strictEqual((await httpRequest(baseUrl, 'GET', file)).body.content, 'two');
      const java = 'work/A.java';
      await httpRequest(baseUrl, 'POST', '/api/file', { path: java });
      assert.strictEqual(
        (await httpRequest(baseUrl, 'POST', '/api/run', { path: java, version: first.version })).status,
        409
      );
    });
    await test('15. Nested main, arguments with spaces and overlapping run prevention', async () => {
      const name = 'nested/Outer.java';
      const content =
        'class Outer { static class Inner { public static void main(String... args) { System.out.print(args[0]); } } }';
      await httpRequest(baseUrl, 'POST', '/api/file', { path: name, content });
      const start = () =>
        httpRequest(baseUrl, 'POST', '/api/run', { path: name, client: 'same-page', args: ['two words'] });
      const run = (await start()).body;
      assert.strictEqual(run.mainClass, 'Outer$Inner');
      assert.strictEqual((await start()).status, 409);
      const events = await collectSse(baseUrl, run.runId);
      assert.strictEqual(
        events
          .filter((e) => e.event === 'stdout')
          .map((e) => e.data.text)
          .join(''),
        'two words'
      );
      assert.strictEqual(events[events.length - 1].data.reason, 'normal');
    });
    await test('16. Independent live checks and Chinese identifiers', async () => {
      const name = 'names/示例.java';
      await httpRequest(baseUrl, 'POST', '/api/file', { path: name });
      const entries = await httpRequest(baseUrl, 'POST', '/api/entrypoints', { path: name });
      assert.strictEqual(entries.body.defaultMain, '示例');
      const requests = ['class A {}', 'class A { int a = ; }'].map((content, i) =>
        httpRequest(baseUrl, 'POST', '/api/check', { path: name, content, client: `page-${i}` })
      );
      const [valid, invalid] = await Promise.all(requests);
      assert.ok(valid.body.ok && !valid.body.cancelled);
      assert.ok(!invalid.body.ok && invalid.body.diagnostics.length > 0);
    });
    await test('17. Course programs read data but cannot overwrite it via the working directory', async () => {
      const dir = path.join(workspaceDir, 'PPT示例/file-write');
      fs.mkdirSync(dir, { recursive: true });
      fs.writeFileSync(path.join(dir, 'demo.txt'), 'initial', 'utf8');
      fs.writeFileSync(
        path.join(dir, 'Main.java'),
        `import java.nio.file.*;
        class Main { public static void main(String[] args) throws Exception {
          Path data=Paths.get("demo.txt");
          System.out.print(new String(Files.readAllBytes(data)));
          Files.write(data,"modified".getBytes());
        } }`,
        'utf8'
      );
      const run = await httpRequest(baseUrl, 'POST', '/api/run', {
        path: 'PPT示例/file-write/Main.java',
      });
      const events = await collectSse(baseUrl, run.body.runId);
      assert.strictEqual(events[events.length - 1].data.reason, 'normal');
      assert.ok(events.some((e) => e.event === 'stdout' && e.data.text === 'initial'));
      assert.strictEqual(fs.readFileSync(path.join(dir, 'demo.txt'), 'utf8'), 'initial');
    });
    await test('18. Streaming model response survives split UTF-8 and SSE boundaries', async () => {
      const upstream = http.createServer((req, res) => {
        req.resume();
        res.writeHead(200, { 'Content-Type': 'text/event-stream; charset=utf-8' });
        const frame = Buffer.from('data: {"choices":[{"delta":{"content":"你好"}}]}\r\n\r\ndata: [DONE]\n\n');
        const split = frame.indexOf(Buffer.from('你')) + 1;
        res.write(frame.subarray(0, split));
        setImmediate(() => res.end(frame.subarray(split)));
      });
      await new Promise((resolve) => upstream.listen(0, '127.0.0.1', resolve));
      try {
        await httpRequest(baseUrl, 'PUT', '/api/ai/settings', {
          model: 'local',
          baseUrl: `http://127.0.0.1:${upstream.address().port}/v1`,
        });
        const result = await httpRequest(baseUrl, 'POST', '/api/ai/ask', {
          code: 'class A {}',
          question: '?',
          stream: true,
        });
        assert.deepStrictEqual(
          result.raw
            .trim()
            .split('\n')
            .map((s) => JSON.parse(s)),
          [{ text: '你好' }, { done: true }]
        );
      } finally {
        await new Promise((resolve) => upstream.close(resolve));
      }
    });
  } finally {
    server.cleanup();
    await new Promise((resolve) => server.close(resolve));
    fs.rmSync(tmpBase, { recursive: true, force: true });
  }

  const failed = results.filter((r) => !r.ok);
  console.log(`\nSummary: ${results.length - failed.length}/${results.length} passed.`);
  if (failed.length > 0) {
    process.exitCode = 1;
  }
}

runTests().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});

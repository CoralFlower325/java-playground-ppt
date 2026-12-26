(function () {
  'use strict';

  const PADDING_TOP = 14;

  const JAVA_KEYWORDS = new Set([
    'abstract', 'assert', 'break', 'case', 'catch', 'class', 'const', 'continue',
    'default', 'do', 'else', 'enum', 'extends', 'final', 'finally', 'for', 'goto',
    'if', 'implements', 'import', 'instanceof', 'interface', 'native', 'new',
    'package', 'private', 'protected', 'public', 'return', 'static', 'strictfp',
    'super', 'switch', 'synchronized', 'this', 'throw', 'throws', 'transient',
    'try', 'void', 'volatile', 'while', 'record', 'sealed', 'permits', 'var', 'yield',
  ]);

  const JAVA_TYPES = new Set([
    'boolean', 'byte', 'char', 'double', 'float', 'int', 'long', 'short',
  ]);

  const JAVA_LITERALS = new Set(['true', 'false', 'null']);

  const AUTO_PAIRS = {
    '(': ')',
    '[': ']',
    '{': '}',
    '"': '"',
    "'": "'",
  };
  const CLOSERS = new Set([')', ']', '}', '"', "'"]);

  function escapeHtml(str) {
    return str
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');
  }

  function highlightJava(code) {
    let html = '';
    let i = 0;
    const n = code.length;

    while (i < n) {
      const ch = code[i];
      const next = code[i + 1];

      if (ch === '/' && next === '/') {
        let j = i + 2;
        while (j < n && code[j] !== '\n') j++;
        html += `<span class="tok-com">${escapeHtml(code.slice(i, j))}</span>`;
        i = j;
        continue;
      }

      if (ch === '/' && next === '*') {
        let j = i + 2;
        while (j < n && !(code[j] === '*' && code[j + 1] === '/')) j++;
        j = Math.min(n, j + 2);
        html += `<span class="tok-com">${escapeHtml(code.slice(i, j))}</span>`;
        i = j;
        continue;
      }

      if (ch === '"' || ch === "'") {
        const quote = ch;
        let j = i + 1;
        while (j < n && code[j] !== quote && code[j] !== '\n') {
          if (code[j] === '\\' && j + 1 < n) j += 2;
          else j++;
        }
        if (j < n && code[j] === quote) j++;
        html += `<span class="tok-str">${escapeHtml(code.slice(i, j))}</span>`;
        i = j;
        continue;
      }

      if (ch === '@' && /[A-Za-z_$]/.test(next || '')) {
        let j = i + 1;
        while (j < n && /[\w$]/.test(code[j])) j++;
        html += `<span class="tok-ann">${escapeHtml(code.slice(i, j))}</span>`;
        i = j;
        continue;
      }

      if (/[0-9]/.test(ch)) {
        let j = i;
        while (j < n && /[0-9a-fA-FxXoObB._lLfFdD]/.test(code[j])) j++;
        html += `<span class="tok-num">${escapeHtml(code.slice(i, j))}</span>`;
        i = j;
        continue;
      }

      if (/[A-Za-z_$]/.test(ch)) {
        let j = i + 1;
        while (j < n && /[\w$]/.test(code[j])) j++;
        const word = code.slice(i, j);
        if (JAVA_KEYWORDS.has(word)) {
          html += `<span class="tok-kw">${word}</span>`;
        } else if (JAVA_TYPES.has(word)) {
          html += `<span class="tok-type">${word}</span>`;
        } else if (JAVA_LITERALS.has(word)) {
          html += `<span class="tok-lit">${word}</span>`;
        } else if (/^[A-Z][\w$]*$/.test(word)) {
          html += `<span class="tok-cls">${word}</span>`;
        } else {
          let k = j;
          while (k < n && code[k] === ' ') k++;
          if (code[k] === '(') {
            html += `<span class="tok-fn">${word}</span>`;
          } else {
            html += word;
          }
        }
        i = j;
        continue;
      }

      html += escapeHtml(ch);
      i++;
    }

    if (code.endsWith('\n') || code.length === 0) {
      html += ' ';
    }
    return html;
  }

  window.highlightJava=highlightJava;
})();

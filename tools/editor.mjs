import { basicSetup } from 'codemirror';
import { EditorState, Prec } from '@codemirror/state';
import { EditorView, keymap } from '@codemirror/view';
import { java } from '@codemirror/lang-java';
import { syntaxHighlighting, HighlightStyle, indentUnit, syntaxTree } from '@codemirror/language';
import { indentWithTab, moveLineDown, moveLineUp, copyLineDown, copyLineUp } from '@codemirror/commands';
import { openSearchPanel, gotoLine } from '@codemirror/search';
import { autocompletion, acceptCompletion } from '@codemirror/autocomplete';
import { setDiagnostics } from '@codemirror/lint';
import { tags } from '@lezer/highlight';
import { MergeView, unifiedMergeView } from '@codemirror/merge';

const colors = syntaxHighlighting(
  HighlightStyle.define([
    { tag: [tags.keyword, tags.modifier, tags.controlKeyword], color: 'var(--tok-keyword)' },
    { tag: [tags.className, tags.typeName], color: 'var(--tok-type)' },
    { tag: [tags.string, tags.character], color: 'var(--tok-string)' },
    { tag: [tags.number, tags.bool, tags.null], color: 'var(--tok-number)' },
    { tag: tags.comment, color: 'var(--tok-comment)' },
    { tag: tags.function(tags.variableName), color: 'var(--tok-method)' },
  ])
);
const labels = EditorState.phrases.of({
  Find: '查找',
  Replace: '替换',
  next: '下一个',
  previous: '上一个',
  all: '全部',
  replace: '替换',
  'replace all': '全部替换',
  'match case': '区分大小写',
  'by word': '全词',
  regexp: '正则',
  'Go to line': '跳转行号',
  go: '跳转',
  close: '关闭',
  'Fold line': '折叠',
  'Unfold line': '展开',
});
function insert(view, from, to, value) {
  const { text } = view.state.doc.lineAt(from);
  const indent = text.match(/^\s*/)[0];
  const raw = value.replace(/\n/g, '\n' + indent);
  const cursor = raw.indexOf('$0');
  view.dispatch({
    changes: { from, to, insert: raw.replace('$0', '') },
    selection: { anchor: from + (cursor < 0 ? raw.length : cursor) },
    scrollIntoView: true,
  });
  view.focus();
}
function complete(ctx) {
  if (/Comment|StringLiteral|CharacterLiteral/.test(syntaxTree(ctx.state).resolveInner(ctx.pos, -1).name))
    return null;
  const result = window.javaSuggestions(ctx.state.doc.toString(), ctx.pos, ctx.explicit);
  if (!result) return null;
  return {
    from: result.from,
    filter: false,
    options: result.items.map((item) => ({
      label: item.label,
      detail: item.detail,
      type: { FN: 'method', VAR: 'variable', SNIP: 'snippet', CLASS: 'class' }[item.kind] || 'keyword',
      apply(view, _, from, to) {
        insert(view, from, to, item.insertText);
      },
    })),
  };
}
const common = [colors, labels, indentUnit.of('    '), EditorState.tabSize.of(4)];
window.JavaEditor = class {
  static highlightJava = window.highlightJava;
  constructor(host, callbacks) {
    this.host = host;
    this.callbacks = callbacks;
    this.view = new EditorView({ parent: host, state: this.create('', false) });
    this.stageEl = host;
    this.activeLine = 1;
  }
  create(doc, isJava) {
    return EditorState.create({
      doc,
      extensions: [
        basicSetup,
        common,
        isJava
          ? [java(), autocompletion({ override: [complete], activateOnTypingDelay: 110, selectOnOpen: true })]
          : [],
        EditorView.contentAttributes.of({ 'aria-label': '代码编辑器', spellcheck: 'false' }),
        Prec.highest(
          keymap.of([
            {
              key: 'Mod-s',
              run: () => {
                this.callbacks.onSave();
                return true;
              },
            },
            {
              key: 'Mod-Enter',
              run: () => {
                this.callbacks.onRun();
                return true;
              },
            },
            { key: 'Alt-Enter', run: () => this.askSelection?.() || false },
            { key: 'Mod-h', run: openSearchPanel },
            { key: 'Mod-g', run: gotoLine },
            { key: 'Alt-ArrowUp', run: moveLineUp },
            { key: 'Alt-ArrowDown', run: moveLineDown },
            { key: 'Shift-Alt-ArrowUp', run: copyLineUp },
            { key: 'Shift-Alt-ArrowDown', run: copyLineDown },
            { key: 'Tab', run: acceptCompletion },
            indentWithTab,
          ])
        ),
        EditorView.updateListener.of((u) => {
          if (u.docChanged) this.callbacks.onChange(u.state.doc.toString());
          if (u.docChanged || u.selectionSet) this.position();
          if (u.docChanged || u.selectionSet || u.viewportChanged) this.selectionChanged?.();
        }),
      ],
    });
  }
  position() {
    const state = this.view.state,
      pos = state.selection.main.head,
      line = state.doc.lineAt(pos);
    this.activeLine = line.number;
    this.callbacks.onCursorChange({ line: line.number, col: pos - line.from + 1 });
  }
  load(doc, isJava, snapshot) {
    this.language = isJava ? 'java' : 'text';
    this.view.setState(snapshot?.state || this.create(doc, isJava));
    this.view.scrollDOM.scrollTop = snapshot?.top || 0;
    this.view.scrollDOM.scrollLeft = snapshot?.left || 0;
    this.position();
  }
  snapshot() {
    return {
      state: this.view.state,
      top: this.view.scrollDOM.scrollTop,
      left: this.view.scrollDOM.scrollLeft,
    };
  }
  getValue() {
    return this.view.state.doc.toString();
  }
  setValue(text) {
    this.view.dispatch({ changes: { from: 0, to: this.view.state.doc.length, insert: text } });
  }
  focus() {
    this.view.focus();
  }
  select(scope) {
    const state = this.view.state;
    let { from, to } = state.selection.main;
    if (scope === 'file') {
      from = 0;
      to = state.doc.length;
    }
    if (scope === 'method') {
      let node = syntaxTree(state).resolveInner(from, -1);
      while (node && !/^(MethodDeclaration|ConstructorDeclaration)$/.test(node.name)) node = node.parent;
      if (!node) return null;
      ({ from, to } = node);
    }
    if (from === to) return null;
    return {
      start: from,
      end: to,
      code: state.sliceDoc(from, to),
      first: state.doc.lineAt(from).number,
      last: state.doc.lineAt(to - 1).number,
    };
  }
  gotoLine(n, col = 1, to) {
    const { doc } = this.view.state;
    const line = doc.line(Math.min(doc.lines, Math.max(n || 1, 1)));
    const anchor = Math.min(line.to, line.from + Math.max(0, col - 1));
    this.view.dispatch({
      selection: { anchor, head: to ? doc.line(Math.min(doc.lines, to)).to : anchor },
      effects: EditorView.scrollIntoView(anchor, { y: 'center' }),
    });
    this.focus();
  }
  setErrors(list) {
    const { state } = this.view;
    const issues = list
      .filter((d) => d.line > 0 && d.line <= state.doc.lines)
      .map((d) => {
        const line = state.doc.line(d.line),
          from = Math.min(line.to, line.from + Math.max(0, (d.column || 1) - 1));
        return {
          from,
          to: line.to,
          severity: d.severity === 'warning' ? 'warning' : 'error',
          message: d.message,
        };
      });
    this.view.dispatch(setDiagnostics(state, issues));
  }
  clearErrors() {
    this.setErrors([]);
  }
  setFontSize(size) {
    size = Math.min(26, Math.max(11, +size || 14));
    document.documentElement.style.setProperty('--editor-font-size', size + 'px');
    localStorage.setItem('java-playground-fontsize', size);
    this.view.requestMeasure();
    return size;
  }
  insertSnippet(code) {
    const { from, to } = this.view.state.selection.main;
    insert(this.view, from, to, code);
  }
  compare(parent, a, b, unified) {
    const settings = (doc) => ({
      doc,
      extensions: [
        common,
        java(),
        EditorState.readOnly.of(true),
        EditorView.editable.of(false),
        EditorView.lineWrapping,
      ],
    });
    if (unified) {
      const config = settings(b);
      config.extensions.push(unifiedMergeView({ original: a, mergeControls: false }));
      return new EditorView({ parent, ...config });
    }
    return new MergeView({ parent, a: settings(a), b: settings(b), highlightChanges: true });
  }
};

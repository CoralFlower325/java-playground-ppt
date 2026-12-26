function collectTreeFiles(nodes, out = []) {
  for (const node of nodes || []) {
    if (node.type === 'file') out.push(node.path);
    else if (node.type === 'dir' && node.children) collectTreeFiles(node.children, out);
  }
  return out;
}

function isChallenge() {
  return current?.path.startsWith('我的练习/挑战/');
}
function locate(from, to) {
  dismiss();
  editor.gotoLine(from, 1, to);
}
function mark(ex, key, on) {
  const info = recall('progress', {});
  info[ex.id] = { ...info[ex.id], [key]: on };
  remember('progress', info);
  renderPptChapters(false);
  const selected = PPT_INDEX.get(sourcePath(current?.path));
  if (selected?.example !== ex && !(key === 'done' && selected?.group?.lead === ex)) return;
  const toggle = $(`#lesson [data-mark="${key}"]`);
  if (!toggle) return;
  toggle.setAttribute('aria-pressed', String(on));
  toggle.textContent = on ? toggle.dataset.on : toggle.dataset.off;
  if (on && !reducedMotion.matches) {
    toggle.animate([{ transform: 'scale(.92)' }, { transform: 'scale(1.06)' }, { transform: 'none' }],
      { duration: 280, easing: 'ease-out' });
    if (key === 'done') {
      const rect = toggle.getBoundingClientRect();
      for (let i = 0; i < 12; i++) {
        const spark = node('i', '', 'mastery-spark');
        spark.style.left = `${rect.left + rect.width / 2}px`;
        spark.style.top = `${rect.top + rect.height / 2}px`;
        document.body.append(spark);
        const angle = i * Math.PI / 6;
        const distance = 34 + (i % 3) * 10;
        spark.animate([{ opacity: 1 }, { opacity: 0, transform:
          `translate(${distance * Math.cos(angle)}px,${distance * Math.sin(angle)}px) rotate(135deg)` }],
          { duration: 540, easing: 'cubic-bezier(.15,.7,.4,1)' }).finished.finally(() => spark.remove());
      }
    }
  }
}
// One slide example can have several independently runnable pieces. Keep the
// original file IDs for saved work, but navigate and count the main lessons.
function courseIndex(chapters) {
  const byPath = new Map(), main = [];
  for (const chapter of chapters) {
    const groups = new Map();
    for (const e of chapter.examples) {
      if (e.partOf) continue;
      groups.set(e.id, { lead: e, parts: [] });
      main.push(e);
    }
    for (const example of chapter.examples) {
      const group = groups.get(example.partOf || example.id);
      group?.parts.push(example);
      byPath.set(example.path, { chapter, example, group });
    }
  }
  return { byPath, main };
}
function matchesQuery(e, q) {
  const page = q.match(/^p(\d+)$/i);
  if (page) {
    const sections = [...e.section.matchAll(/P(\d+)(?:\s*[-–—~至]\s*P?(\d+))?/gi)];
    return sections.some(([, a, b]) => +a <= +page[1] && +(b || a) >= +page[1]);
  }
  return [e.id, e.title, e.lessonTitle, e.section, e.path, e.summary, ...(e.tags || []), ...(e.relatedFiles || [])]
    .join(' ')
    .toLowerCase()
    .includes(q);
}
const sectionNames = {
  '1.1': 'Java 概述', '1.2': '程序结构与入口',
  '2.1': '数据类型与运算符', '2.2': '流程控制、数组与字符串',
  '3.1': '类与对象', '3.2': '封装、继承与多态', '3.3': '引用与对象比较', '3.4': '包与访问权限',
  '4.1': '抽象类', '4.2': '接口与多态',
  '5.1': '异常分类', '5.2': '捕获、抛出与传递', '5.3': '自定义异常',
  '6.1': 'JFC 体系', '6.2': 'Swing 外观', '6.3': '图形界面基础', '6.4': 'AWT 组件、布局与事件', '6.5': 'Swing 与表格',
  '7.2': 'Java 线程使用', '7.3': '线程同步', '7.4': '线程池',
  '8.4': '文件操作与缓冲流',
};
const openChapters = new Set();
function showCatalog(locate) {
  el.pptSearchInput.value = state.pptSearch = '';
  state.pptKindFilter = 'all';
  openChapters.clear();
  renderPptChapters(locate);
  if (!locate) el.pptChapterList.scrollTop = 0;
  enterView(el.pptChapterList, locate ? 1 : -1);
}
function renderPptChapters(scroll) {
  const list = el.pptChapterList,
    progress = recall('progress', {});
  const query = state.pptSearch.trim().toLowerCase(),
    filter = state.pptKindFilter;
  const selected = sourcePath(current?.path);
  const entry = PPT_INDEX.get(selected);
  const chapterId = entry?.chapter.id;
  const searching = !!query || filter !== 'all';
  const activePath = searching ? selected : entry?.group?.lead.path || selected;
  const key = JSON.stringify([query, filter]);
  const old = list.dataset.filter === key ? list.scrollTop : 0;
  list.dataset.filter = key;
  if (scroll && chapterId && !searching) openChapters.add(chapterId);
  $('#locate-current').disabled = !entry?.group;
  for (const b of el.pptKindFilter.querySelectorAll('button')) {
    b.classList.toggle('active', b.dataset.kind === filter);
    b.setAttribute('aria-pressed', String(b.dataset.kind === filter));
  }
  list.replaceChildren();
  for (const chapter of PPT_CHAPTERS) {
    const items = chapter.examples.filter(
      (e) =>
        (searching || !e.partOf) &&
        matchesQuery(e, query) &&
        (filter === 'all' ||
          (filter === 'error' ? e.kind !== 'runnable' : filter === e.kind || progress[e.id]?.[filter]))
    );
    if (!items.length) continue;
    const group = node('details', '', 'chapter');
    const active = items.some((e) => e.path === activePath);
    group.classList.toggle('current', active);
    group.open = searching || openChapters.has(chapter.id);
    group.ontoggle = () => {
      if (query || filter !== 'all' || !group.isConnected) return;
      if (group.open) openChapters.add(chapter.id);
      else openChapters.delete(chapter.id);
    };
    const heading = node('summary');
    const done = items.filter((e) => progress[e.partOf || e.id]?.done).length;
    const [number, name] = chapter.title.split(' · ');
    heading.title = chapter.subtitle;
    const count = node('small', done ? `${done}/${items.length}` : `${items.length} 题`);
    count.title = `已掌握 ${done} 题，共 ${items.length} 题`;
    heading.append(node('span', number, 'chapter-number'), node('strong', name || chapter.title), count,
      node('span', chapter.subtitle, 'chapter-topics'));
    const meter = node('span', '', 'chapter-meter');
    meter.style.setProperty('--completed', `${done / items.length * 100}%`);
    heading.append(meter);
    group.append(heading);
    list.append(group);
    let section;
    for (const e of items) {
      const sub = e.section.split(/[·\s]/)[0];
      if (sub !== section) {
        section = sub;
        group.append(node('div', [section, sectionNames[section]].filter(Boolean).join('  '), 'subheading'));
      }
      const bundled = searching ? null : PPT_INDEX.get(e.path)?.group;
      const name = (bundled && e.lessonTitle) || e.title;
      const status = progress[e.partOf || e.id] || {};
      const row = button('', () => openCourse(e.path), 'example' + (e.path === activePath ? ' active' : ''));
      row.title = name + ' · ' + baseName(e.path);
      const [title, exception] = name.replace(/^\[(挑错|陷阱)\]\s*/, '').split(/\s*·\s*(?=[A-Za-z]+Exception$)/);
      if (e.path === activePath) row.setAttribute('aria-current', 'page');
      const page = (bundled && e.lessonPages) || e.section.replace(/^[^·]+·\s*/, '');
      const topics = bundled?.parts.length > 1 ? `${bundled.parts.length} 段代码` : exception || (e.tags || []).slice(0, 3).join(' · ');
      row.append(node('span', (status.done ? '✓ ' : '') + (progress[e.id]?.star ? '★ ' : '') + title),
        node('span', page, 'page-number'));
      const meta = node('small');
      row.append(meta);
      if (e.kind !== 'runnable' || e.gui)
        meta.append(node('b', e.kind === 'error' ? '挑错' : e.kind === 'trap' ? '陷阱' : '窗口', e.kind));
      if (e.modified) {
        const badge = node('b', '改');
        badge.title = e.modNote;
        meta.append(badge);
      }
      const keywords = node('span', topics, 'keywords');
      keywords.title = (e.tags || []).join(' · ');
      meta.append(keywords);
      if (e.kind !== 'runnable') {
        const wrap = node('div', '', 'challenge-row');
        wrap.append(
          row,
          button(practiceFor(e.path, true) ? '继续' : '挑战', () => copyExercise(true, e.path))
        );
        group.append(wrap);
      } else group.append(row);
    }
  }
  if (!list.childElementCount)
    list.append(
      node('p', filter === 'wrong' ? '这里会收集个人练习中出错的题。' : '没有匹配的题目，试试类名或 P 页码。')
    );
  list.scrollTop = old;
  if (scroll) revealLesson();
}
function revealLesson() {
  requestAnimationFrame(() => {
    const list = el.pptChapterList;
    const active = list.querySelector('[open] .active');
    if (!active || !list.clientHeight) return;
    const top = active.getBoundingClientRect().top - list.getBoundingClientRect().top;
    if (top < 74 || top + active.offsetHeight > list.clientHeight - 12) {
      const chapter = active.closest('.chapter');
      const start = chapter.getBoundingClientRect().top - list.getBoundingClientRect().top;
      const offset = top - start + active.offsetHeight < list.clientHeight - 60
        ? start : top - Math.max(74, (list.clientHeight - active.offsetHeight) / 2);
      list.scrollTop += offset;
    }
  });
}
function renderLesson() {
  const pane = $('#lesson');
  pane.replaceChildren();
  pane.scrollTop = 0;
  if (!current) {
    pane.append(node('p', '从目录选择一道题开始练习。'));
    return;
  }
  const src = sourcePath(current.path),
    entry = PPT_INDEX.get(src);
  const actions = node('div', '', 'actions');
  if (current.protected) {
    const practice = practiceFor(src);
    if (practice) actions.append(button('继续练习', () => openCourse(src), 'btn btn-primary-sm'));
    actions.append(button(practice ? '新建练习' : '创建练习', () => copyExercise(),
      practice ? 'tool-chip' : 'btn btn-primary-sm'));
  } else if (isLibrary(src))
    actions.append(
      button('查看原件', () => openFile(src)),
      button('还原本题', restoreExercise),
      button('对比初始代码', async () => compare('初始代码', await initialText(src, isChallenge())))
    );
  if (!entry) {
    pane.append(
      node('small', '工作区'),
      node('h2', baseName(current.path)),
      node('p', current.path),
      actions
    );
    pane.append(node('p', '选中一段代码后按 Alt+Enter 提问，或在「问题」中查看编译诊断。'));
    return;
  }
  const { example: e, chapter, group } = entry,
    challenge = isChallenge(),
    saved = recall('progress', {});
  const nav = node('div', '', 'lesson-nav'),
    all = MAIN_LESSONS,
    i = all.indexOf(group?.lead);
  nav.append(node('small', e.section));
  for (const [label, target] of [
    ['上一题', all[i - 1]],
    ['下一题', i >= 0 ? all[i + 1] : null],
  ]) {
    const b = button(label, () => openCourse(target.path));
    b.disabled = !target;
    nav.append(b);
  }
  pane.append(nav);
  if (group?.parts.length > 1) {
    const picker = node('details', '', 'lesson-parts');
    const index = group.parts.indexOf(e);
    picker.append(node('summary', `同题代码 · ${index + 1} / ${group.parts.length}`));
    for (const part of group.parts) {
      const item = button('', () => openCourse(part.path), 'part-link');
      item.append(node('small', part.section.split('·').pop().trim()), node('span', part.title));
      if (part === e) item.setAttribute('aria-current', 'page');
      picker.append(item);
    }
    pane.append(picker);
  }
  pane.append(node('h2', challenge ? '挑错练习 · ' + e.section : e.title));
  if (!challenge) pane.append(node('p', e.summary));
  if (!challenge && e.kind !== 'runnable') {
    if (actions.firstChild) actions.firstChild.className = 'tool-chip';
    actions.prepend(button(practiceFor(src, true) ? '继续挑错' : '开始挑错', () => copyExercise(true), 'btn btn-primary-sm'));
  }
  const progress = node('div', '', 'progress-actions');
  for (const [key, a, b] of [
    ['star', '☆ 收藏', '★ 已收藏'],
    ['wrong', '加入错题', '移出错题'],
    ['done', '标为掌握', '✓ 已掌握'],
  ]) {
    const target = key === 'done' && group ? group.lead : e;
    const flags = saved[target.id] || {};
    const toggle = button(flags[key] ? b : a, () => mark(target, key, toggle.getAttribute('aria-pressed') !== 'true'));
    Object.assign(toggle.dataset, { mark: key, on: b, off: a });
    toggle.setAttribute('aria-pressed', String(!!flags[key]));
    progress.append(toggle);
  }
  pane.append(actions, progress);
  if (challenge) {
    pane.append(node('p', '先运行题目，定位问题并修改。需要帮助时逐步展开提示。'));
    for (const [n, hint] of (e.hints || []).entries()) {
      const detail = node('details');
      detail.append(node('summary', '提示 ' + (n + 1)), node('p', hint));
      pane.append(detail);
    }
    if (e.solution) pane.append(button('查看参考答案与差异', () => compare('参考答案', e.solution), 'wide'));
    if (e.solutionOutput) pane.append(node('h3', '目标输出'), node('pre', e.solutionOutput));
    return;
  }
  if (e.output)
    pane.append(
      node('h3', e.kind === 'error' ? '编译现象' : e.gui ? '窗口与操作' : '参考输出'),
      node('pre', e.output)
    );
  if (e.lineNotes?.length) {
    pane.append(node('h3', '逐行讲解'));
    for (const note of [...e.lineNotes].sort((a, b) => a.from - b.from)) {
      const row = button('', () => locate(note.from, note.to), 'note');
      row.append(
        node('b', note.from === note.to ? `L${note.from}` : `L${note.from}–${note.to}`),
        node('span', note.text)
      );
      pane.append(row);
    }
  }
  const detail = node('details');
  detail.append(node('summary', '知识点与易错处'));
  for (const point of e.points || []) detail.append(node('p', point));
  if (e.pitfall) detail.append(node('p', e.pitfall, 'caution'));
  pane.append(detail);
  pane.append(node('h3', chapter.title), node('p', [e.sourceNote, e.modNote].filter(Boolean).join(' · ')));
  if (e.original) pane.append(button('对比课件原文', () => compare('课件原文', e.original), 'wide'));
  for (const f of e.relatedFiles || []) {
    const path = f.path || f;
    pane.append(button('配套 · ' + baseName(path), () => openFile(sibling(path, src)), 'wide'));
  }
  const linked = new Set([group?.lead]);
  for (const id of e.relatedIds || []) {
    const part = chapter.examples.find((item) => item.id === id);
    const other = all.find((item) => item.id === (part?.partOf || id));
    if (!other || linked.has(other)) continue;
    linked.add(other);
    pane.append(button('关联 · ' + (other.lessonTitle || other.title), () => openCourse(other.path), 'wide'));
  }
}
function sibling(target, source) {
  const prefix = current.path.slice(0, current.path.length - source.length);
  const candidate = prefix + target;
  if (collectTreeFiles(state.tree).includes(candidate)) return candidate;
  const parts = current.path.split('/'),
    original = source.split('/'),
    dest = target.split('/');
  let n = 0;
  while (n < original.length && original[n] === dest[n]) n++;
  const relative = parts
    .slice(0, parts.length - original.length + n)
    .concat(dest.slice(n))
    .join('/');
  return collectTreeFiles(state.tree).includes(relative) ? relative : target;
}

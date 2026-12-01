/*
 * Ôn tập Full Stack Tester — study site
 *
 * Reads the lesson list from content/lessons.json, loads every lesson from
 * content/lessons/ and renders one page per lesson:
 *   - "##" headings become the mini table of contents, "###" are sub-sections
 *   - a "## Ghi nhớ nhanh" section is shown as a summary box
 *   - accent-insensitive search over every section, "Đã học" per lesson, dark mode
 */
(() => {
  'use strict';

  const MANIFEST_URL = 'content/lessons.json';
  const LESSON_DIR = 'content/lessons/';
  const WORDS_PER_MINUTE = 200;

  const KEYS = {
    done: 'tiv:lessons-done',
    theme: 'tiv:theme',
    last: 'tiv:last-lesson',
  };

  /* ------------------------------------------------------------------ */
  /* Helpers                                                             */
  /* ------------------------------------------------------------------ */

  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));

  function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined && text !== null) node.textContent = text;
    return node;
  }

  const store = {
    get(key, fallback) {
      try {
        const raw = localStorage.getItem(key);
        return raw === null ? fallback : JSON.parse(raw);
      } catch (e) {
        return fallback;
      }
    },
    set(key, value) {
      try {
        localStorage.setItem(key, JSON.stringify(value));
      } catch (e) {
        /* storage unavailable (private mode, quota) — keep working in memory */
      }
    },
  };

  /**
   * Lowercase and strip Vietnamese diacritics while keeping the string length,
   * so positions found in the folded text map back to the original text.
   */
  function fold(text) {
    let out = '';
    for (let i = 0; i < text.length; i++) {
      const ch = text[i];
      if (ch.charCodeAt(0) < 128) {
        out += ch.toLowerCase();
      } else if (ch === 'đ' || ch === 'Đ') {
        out += 'd';
      } else {
        const base = ch.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
        out += base.length === 1 ? base : (base[0] || ' ');
      }
    }
    return out;
  }

  function slugify(text) {
    return fold(text).replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '') || 'muc';
  }

  /** Append text to `target`, wrapping every occurrence of the tokens in <mark>. */
  function appendMarked(target, text, folded, tokens) {
    const ranges = [];
    tokens.forEach((token) => {
      if (!token) return;
      let from = 0;
      let index = folded.indexOf(token, from);
      while (index !== -1) {
        ranges.push([index, index + token.length]);
        from = index + token.length;
        index = folded.indexOf(token, from);
      }
    });
    ranges.sort((a, b) => a[0] - b[0]);
    let pos = 0;
    ranges.forEach(([start, end]) => {
      if (start < pos) {
        if (end > pos) {
          const last = target.lastChild;
          if (last) last.textContent += text.slice(pos, end);
          pos = end;
        }
        return;
      }
      if (start > pos) target.append(text.slice(pos, start));
      target.append(el('mark', '', text.slice(start, end)));
      pos = end;
    });
    if (pos < text.length) target.append(text.slice(pos));
  }

  /* ------------------------------------------------------------------ */
  /* State                                                               */
  /* ------------------------------------------------------------------ */

  const savedDone = store.get(KEYS.done, {});

  const state = {
    title: 'Ôn tập Full Stack Tester',
    lessons: [],
    bySlug: new Map(),
    index: [], // searchable entries: lessons and their "##"/"###" sections
    done: savedDone && typeof savedDone === 'object' && !Array.isArray(savedDone) ? savedDone : {},
    current: null, // slug of the rendered page ('' = home, null = nothing yet)
  };

  /* ------------------------------------------------------------------ */
  /* Parsing                                                             */
  /* ------------------------------------------------------------------ */

  const FENCE = /^\s{0,3}(```|~~~)/;
  const HEADING = /^(#{1,6})\s+(.+?)\s*#*\s*$/;
  const SUMMARY_TITLE = 'ghi nho nhanh';

  /** Markdown inline syntax → plain text (links, bold, code, html tags). */
  function inlinePlain(text) {
    return text
      .replace(/!?\[([^\]]*)\]\([^)]*\)/g, '$1')
      .replace(/<br\s*\/?>/gi, ' ')
      .replace(/<[^>]+>/g, '')
      .replace(/\*\*|__|`/g, '')
      .trim();
  }

  function plainLine(line) {
    return inlinePlain(
      line
        .replace(/^\s*>\s?/, '')
        .replace(/^\s*\|?[\s:|-]*-{3,}[\s:|-]*\|?\s*$/, '')
        .replace(/^\s*(?:[-*+]|\d+\.)\s+/, '')
        .replace(/\|/g, ' ')
    );
  }

  const isSummary = (title) => fold(title.trim()) === SUMMARY_TITLE;

  function parseLesson(entry, markdown, order) {
    const lines = markdown.replace(/\r\n?/g, '\n').split('\n');
    const body = [];
    const blocks = [];
    const usedIds = new Set();
    let h1 = '';
    let inCode = false;
    let block = null;
    let parent = null;
    let words = 0;

    lines.forEach((line) => {
      const fence = FENCE.test(line);
      const heading = inCode || fence ? null : HEADING.exec(line);
      if (heading && heading[1].length === 1 && !h1) {
        h1 = inlinePlain(heading[2]); // shown in the page header instead
        return;
      }
      body.push(line);
      if (fence) {
        inCode = !inCode;
        return;
      }
      if (heading && (heading[1].length === 2 || heading[1].length === 3)) {
        const level = heading[1].length;
        const title = inlinePlain(heading[2]);
        const base = `h-${slugify(title)}`;
        let id = base;
        for (let n = 2; usedIds.has(id); n++) id = `${base}-${n}`;
        usedIds.add(id);
        block = { level, title, id, parent: level === 3 && parent ? parent.title : '', lines: [] };
        if (level === 2) parent = block;
        blocks.push(block);
        return;
      }
      const text = inCode ? line : plainLine(heading ? heading[2] : line);
      if (!text.trim()) return;
      words += text.trim().split(/\s+/).length;
      if (block) block.lines.push(text);
    });

    // "Bài 2 — Software Testing Foundation" → eyebrow "Bài 2", title "Software Testing Foundation"
    const split = /^(.+?)\s+[—–-]\s+(.+)$/.exec(h1);
    const eyebrow = entry.eyebrow || (split ? split[1] : 'Bài học');
    const title = entry.title || (split ? split[2] : h1 || entry.file);
    const number = split ? /^Bài\s+(\d+)$/i.exec(split[1]) : null;

    const lesson = {
      slug: entry.slug || slugify(title),
      file: entry.file,
      badge: entry.badge || (number ? number[1] : '•'),
      eyebrow,
      title,
      md: body.join('\n'),
      html: null,
      blocks,
      sections: blocks.filter((b) => b.level === 2 && !isSummary(b.title)),
      minutes: Math.max(1, Math.round(words / WORDS_PER_MINUTE)),
      order,
    };

    blocks.forEach((b) => {
      b.text = b.lines.join(' ').replace(/\s+/g, ' ').trim();
      delete b.lines;
      b.lesson = lesson;
      b.titleFold = fold(b.title);
      b.textFold = fold(b.text);
    });
    return lesson;
  }

  function buildIndex() {
    const index = [];
    let order = 0;
    state.lessons.forEach((lesson) => {
      index.push({
        level: 1,
        title: lesson.title,
        id: '',
        parent: '',
        text: '',
        lesson,
        titleFold: fold(`${lesson.eyebrow} ${lesson.title}`),
        textFold: '',
        order: order++,
      });
      lesson.blocks.forEach((block) => {
        block.order = order++;
        index.push(block);
      });
    });
    state.index = index;
  }

  /* ------------------------------------------------------------------ */
  /* Navigation & progress                                               */
  /* ------------------------------------------------------------------ */

  const lessonLabel = (lesson) => (/^Bài\s+\d+$/i.test(lesson.eyebrow) ? lesson.eyebrow : lesson.badge);

  function buildNav() {
    const list = $('#navList');
    list.innerHTML = '';

    const homeItem = el('li');
    const home = el('a', 'nav-link');
    home.href = '#/';
    home.dataset.slug = '';
    home.append(el('span', 'nav-num', '⌂'), el('span', 'nav-label', 'Trang chủ'));
    homeItem.append(home);
    list.append(homeItem);

    state.lessons.forEach((lesson) => {
      const item = el('li');
      const link = el('a', 'nav-link');
      link.href = `#/${lesson.slug}`;
      link.dataset.slug = lesson.slug;
      const check = el('span', 'nav-check', '✓');
      check.title = 'Đã học';
      link.append(el('span', 'nav-num', lesson.badge), el('span', 'nav-label', lesson.title), check);
      item.append(link);
      list.append(item);
    });
  }

  function setActiveNav(slug) {
    $$('.nav-link').forEach((link) => {
      const active = link.dataset.slug === slug;
      link.classList.toggle('active', active);
      if (active) link.setAttribute('aria-current', 'page');
      else link.removeAttribute('aria-current');
    });
  }

  function progressBox() {
    const box = el('div', 'progress');
    box.dataset.progress = '*';
    const bar = el('div', 'progress-bar');
    bar.setAttribute('role', 'progressbar');
    bar.setAttribute('aria-valuemin', '0');
    bar.setAttribute('aria-valuemax', '100');
    bar.setAttribute('aria-label', 'Số bài đã học');
    bar.append(el('div', 'progress-fill'));
    box.append(bar, el('span', 'progress-text'));
    return box;
  }

  function doneButton(lesson, extraClass) {
    const button = el('button', `btn done-btn${extraClass ? ` ${extraClass}` : ''}`);
    button.type = 'button';
    button.dataset.done = lesson.slug;
    button.addEventListener('click', () => setDone(lesson.slug, !state.done[lesson.slug]));
    return button;
  }

  function updateDoneUI() {
    $$('[data-done]').forEach((button) => {
      const done = Boolean(state.done[button.dataset.done]);
      button.classList.toggle('is-done', done);
      button.setAttribute('aria-pressed', String(done));
      button.textContent = done ? '✓ Đã học' : 'Đánh dấu đã học';
    });

    $$('.nav-link').forEach((link) => {
      const check = $('.nav-check', link);
      if (check) check.hidden = !state.done[link.dataset.slug];
    });

    $$('.section-card[data-slug]').forEach((card) => {
      card.classList.toggle('done', Boolean(state.done[card.dataset.slug]));
    });

    const total = state.lessons.length;
    const done = state.lessons.filter((lesson) => state.done[lesson.slug]).length;
    const pct = total ? Math.round((done * 100) / total) : 0;
    $$('[data-progress]').forEach((box) => {
      $('.progress-fill', box).style.width = `${pct}%`;
      $('.progress-bar', box).setAttribute('aria-valuenow', String(pct));
      $('.progress-text', box).textContent = `Đã học ${done}/${total} bài (${pct}%)`;
    });
  }

  function setDone(slug, value) {
    if (value) state.done[slug] = true;
    else delete state.done[slug];
    store.set(KEYS.done, state.done);
    updateDoneUI();
  }

  /* ------------------------------------------------------------------ */
  /* Content enhancement                                                 */
  /* ------------------------------------------------------------------ */

  function wrapTables(root) {
    $$('table', root).forEach((table) => {
      const wrap = el('div', 'table-wrap');
      table.parentNode.insertBefore(wrap, table);
      wrap.append(table);
    });
  }

  /** Give the rendered "##"/"###" headings the ids computed while parsing (same order). */
  function assignHeadingIds(root, lesson) {
    const headings = $$('h2, h3', root);
    if (headings.length !== lesson.blocks.length && window.console) {
      console.warn(`${lesson.file}: ${headings.length} headings rendered, ${lesson.blocks.length} parsed`);
    }
    const used = new Set(lesson.blocks.map((b) => b.id));
    headings.forEach((heading, i) => {
      const block = lesson.blocks[i];
      if (block) {
        heading.id = block.id;
        return;
      }
      const base = `h-${slugify(heading.textContent)}`;
      let id = base;
      for (let n = 2; used.has(id); n++) id = `${base}-${n}`;
      used.add(id);
      heading.id = id;
    });
  }

  /** Put a "## Ghi nhớ nhanh" heading and everything up to the next "##" into a box. */
  function wrapSummary(root) {
    $$(':scope > h2', root).forEach((h2) => {
      if (!isSummary(h2.textContent)) return;
      const box = el('section', 'summary-box');
      root.insertBefore(box, h2);
      let node = h2;
      while (node && !(node !== h2 && node.nodeType === 1 && node.tagName === 'H2')) {
        const next = node.nextSibling;
        box.append(node);
        node = next;
      }
    });
  }

  async function copyText(text, button) {
    const done = (message) => {
      button.textContent = message;
      setTimeout(() => { button.textContent = 'Copy'; }, 1500);
    };
    try {
      await navigator.clipboard.writeText(text);
      done('Đã copy');
    } catch (e) {
      const area = el('textarea');
      area.value = text;
      area.setAttribute('readonly', '');
      area.style.position = 'fixed';
      area.style.opacity = '0';
      document.body.append(area);
      area.select();
      let ok = false;
      try { ok = document.execCommand('copy'); } catch (err) { ok = false; }
      area.remove();
      done(ok ? 'Đã copy' : 'Không copy được');
    }
  }

  function enhanceCode(root) {
    $$('pre > code', root).forEach((code) => {
      const match = /language-([\w-]+)/.exec(code.className);
      const lang = match ? match[1].toLowerCase() : '';
      if (lang && window.hljs && !['text', 'plaintext', 'txt'].includes(lang) && hljs.getLanguage(lang)) {
        try {
          hljs.highlightElement(code);
        } catch (e) {
          /* leave the block unhighlighted */
        }
      }
      const pre = code.parentElement;
      const wrap = el('div', 'code-block');
      pre.parentNode.insertBefore(wrap, pre);
      wrap.append(pre);
      const button = el('button', 'copy-btn', 'Copy');
      button.type = 'button';
      button.setAttribute('aria-label', 'Copy đoạn code');
      button.addEventListener('click', () => copyText(code.textContent, button));
      wrap.append(button);
    });
  }

  function enhanceContent(root, lesson) {
    // marked auto-links sample e-mail addresses (an@gmail.com…) — keep them as plain text
    $$('a[href^="mailto:"]', root).forEach((a) => a.replaceWith(document.createTextNode(a.textContent)));
    assignHeadingIds(root, lesson);
    wrapTables(root);
    enhanceCode(root);
    wrapSummary(root);
    $$('a[href^="http"]', root).forEach((a) => {
      a.target = '_blank';
      a.rel = 'noopener noreferrer';
    });
  }

  /* ------------------------------------------------------------------ */
  /* Page rendering                                                      */
  /* ------------------------------------------------------------------ */

  function pageHead(eyebrow, title) {
    const head = el('header', 'page-head');
    head.append(el('p', 'eyebrow', eyebrow));
    const h1 = el('h1', 'page-title', title);
    h1.tabIndex = -1;
    head.append(h1);
    return head;
  }

  function buildMiniToc(lesson) {
    const items = lesson.blocks.filter((b) => b.level === 2);
    if (items.length < 2) return null;
    const nav = el('nav', 'mini-toc');
    nav.setAttribute('aria-label', 'Các mục trong bài');
    items.forEach((block) => {
      const link = el('a', isSummary(block.title) ? 'toc-chip toc-chip-summary' : 'toc-chip', block.title);
      link.href = `#/${lesson.slug}/${block.id}`;
      nav.append(link);
    });
    return nav;
  }

  function pagerLink(lesson, direction) {
    const link = el('a', `pager-link ${direction}`);
    link.href = `#/${lesson.slug}`;
    link.append(
      el('span', 'pager-dir', direction === 'prev' ? '← Bài trước' : 'Bài sau →'),
      el('span', 'pager-title', `${lessonLabel(lesson)} · ${lesson.title}`)
    );
    return link;
  }

  function buildPager(lesson) {
    const index = state.lessons.indexOf(lesson);
    const nav = el('nav', 'pager');
    nav.setAttribute('aria-label', 'Chuyển bài');
    const prev = state.lessons[index - 1];
    const next = state.lessons[index + 1];
    nav.append(prev ? pagerLink(prev, 'prev') : el('span'), next ? pagerLink(next, 'next') : el('span'));
    return nav;
  }

  function buildFinish(lesson) {
    const box = el('div', 'lesson-finish');
    box.append(el('p', '', 'Đọc xong bài này? Đánh dấu để theo dõi tiến độ.'), doneButton(lesson, 'btn-primary-soft'));
    return box;
  }

  function renderLesson(lesson) {
    state.current = lesson.slug;
    store.set(KEYS.last, lesson.slug);
    document.title = `${lesson.title} — ${state.title}`;
    setActiveNav(lesson.slug);

    if (lesson.html === null) lesson.html = marked.parse(lesson.md);

    const main = $('#main');
    main.innerHTML = '';
    const head = pageHead(lesson.eyebrow, lesson.title);
    const meta = el('div', 'lesson-meta');
    meta.append(
      el('span', 'muted small', `${lesson.sections.length} mục · khoảng ${lesson.minutes} phút đọc`),
      doneButton(lesson, 'btn-small')
    );
    head.append(meta);
    const toc = buildMiniToc(lesson);
    if (toc) head.append(toc);

    const content = el('div', 'md');
    content.innerHTML = lesson.html;
    main.append(head, content);
    enhanceContent(content, lesson);

    main.append(buildFinish(lesson), buildPager(lesson));
    updateDoneUI();
  }

  function renderHome() {
    state.current = '';
    document.title = state.title;
    setActiveNav('');

    const main = $('#main');
    main.innerHTML = '';

    const head = pageHead('Ôn tập Audit / Interview', state.title);
    const sectionCount = state.lessons.reduce((n, lesson) => n + lesson.sections.length, 0);
    const minutes = state.lessons.reduce((n, lesson) => n + lesson.minutes, 0);
    head.append(el('p', 'lead', `${state.lessons.length} bài lý thuyết · ${sectionCount} mục · khoảng ${Math.round(minutes / 6) / 10} giờ đọc`));
    head.append(progressBox());

    const actions = el('div', 'home-actions');
    const last = state.bySlug.get(store.get(KEYS.last, ''));
    const target = last || state.lessons[0];
    if (target) {
      const start = el('a', 'btn btn-primary', last ? `Tiếp tục: ${target.title}` : 'Bắt đầu học');
      start.href = `#/${target.slug}`;
      actions.append(start);
    }
    head.append(actions);
    main.append(head);

    const grid = el('div', 'section-grid');
    state.lessons.forEach((lesson) => {
      const card = el('a', 'section-card');
      card.href = `#/${lesson.slug}`;
      card.dataset.slug = lesson.slug;
      const top = el('span', 'section-card-top');
      top.append(el('span', 'section-card-num', lesson.badge), el('span', 'section-card-done', '✓ Đã học'));
      card.append(
        top,
        el('span', 'section-card-title', lesson.title),
        el('span', 'section-card-meta', `${lesson.sections.length} mục · ${lesson.minutes} phút đọc`)
      );
      grid.append(card);
    });
    main.append(grid);

    const foot = el('div', 'home-foot');
    foot.append(el('p', 'muted small', 'Phím tắt: / để tìm kiếm · Esc để đóng.'));
    const reset = el('button', 'btn btn-ghost btn-small', 'Đặt lại tiến độ');
    reset.type = 'button';
    reset.addEventListener('click', () => {
      if (!window.confirm('Xóa toàn bộ đánh dấu "Đã học"?')) return;
      state.done = {};
      store.set(KEYS.done, state.done);
      updateDoneUI();
    });
    foot.append(reset);
    main.append(foot);

    updateDoneUI();
  }

  function renderNotFound() {
    state.current = null;
    setActiveNav(null);
    document.title = `Không tìm thấy — ${state.title}`;
    const main = $('#main');
    main.innerHTML = '';
    const box = el('div', 'error-box');
    box.append(el('h1', 'page-title', 'Không tìm thấy bài này'));
    box.append(el('p', 'muted', 'Web đã chuyển sang dạng bài lý thuyết, nên một số đường dẫn cũ không còn dùng được.'));
    const back = el('a', 'btn btn-primary', 'Về trang chủ');
    back.href = '#/';
    box.append(back);
    main.append(box);
  }

  function showError(error) {
    const main = $('#main');
    main.innerHTML = '';
    const box = el('div', 'error-box');
    box.append(el('h1', 'page-title', 'Không tải được nội dung'));
    box.append(el('p', '', `Chi tiết: ${error && error.message ? error.message : error}`));
    if (location.protocol === 'file:') {
      box.append(el('p', '', 'Bạn đang mở file trực tiếp. Hãy chạy "python -m http.server 8000" trong thư mục dự án rồi mở http://localhost:8000.'));
    }
    main.append(box);
  }

  /* ------------------------------------------------------------------ */
  /* Routing                                                             */
  /* ------------------------------------------------------------------ */

  function parseHash() {
    const raw = location.hash.replace(/^#\/?/, '');
    const [slug = '', anchor = ''] = raw.split('/').map((part) => {
      try {
        return decodeURIComponent(part);
      } catch (e) {
        return part;
      }
    });
    return { slug, anchor };
  }

  function scrollToAnchor(anchor) {
    const target = document.getElementById(anchor);
    if (!target || !$('#main').contains(target)) {
      window.scrollTo(0, 0);
      return;
    }
    target.scrollIntoView({ block: 'start' });
    target.classList.remove('flash');
    void target.offsetWidth; // restart the animation
    target.classList.add('flash');
  }

  function route() {
    const hash = location.hash;
    if (hash && hash !== '#' && !hash.startsWith('#/')) {
      // plain in-page anchors (e.g. the skip link) are not routes
      if (state.current === null && !$('.page-title')) renderHome();
      return;
    }

    closeSidebar();
    closeSearch();
    const { slug, anchor } = parseHash();

    if (!slug) {
      renderHome();
      window.scrollTo(0, 0);
      return;
    }

    const lesson = state.bySlug.get(slug);
    if (!lesson) {
      renderNotFound();
      return;
    }

    const changed = state.current !== slug;
    if (changed) renderLesson(lesson);

    if (anchor) {
      scrollToAnchor(anchor);
    } else {
      window.scrollTo(0, 0);
      if (changed) {
        const title = $('.page-title');
        if (title) title.focus({ preventScroll: true });
      }
    }
  }

  /** Go to a route; re-run routing when the hash is already the target. */
  function navigate(href) {
    if (location.hash === href) route();
    else location.hash = href;
  }

  /* ------------------------------------------------------------------ */
  /* Search                                                              */
  /* ------------------------------------------------------------------ */

  function search(query) {
    const q = fold(query.trim()).replace(/\s+/g, ' ');
    if (q.length < 2) return [];
    const tokens = q.split(' ').filter(Boolean);
    const results = [];
    state.index.forEach((item) => {
      let score = 0;
      if (tokens.every((t) => item.titleFold.includes(t))) score = item.level === 1 ? 20 : 10;
      else if (tokens.every((t) => item.titleFold.includes(t) || item.textFold.includes(t))) score = 1;
      if (score) results.push({ item, score, tokens });
    });
    results.sort((a, b) => b.score - a.score || a.item.order - b.item.order);
    return results;
  }

  function snippetFor(item, tokens) {
    const token = tokens.find((t) => item.textFold.includes(t));
    if (!token) return null;
    const index = item.textFold.indexOf(token);
    const start = Math.max(0, index - 50);
    const end = Math.min(item.text.length, index + token.length + 90);
    const prefix = start > 0 ? '…' : '';
    const suffix = end < item.text.length ? '…' : '';
    return {
      text: prefix + item.text.slice(start, end) + suffix,
      folded: prefix + item.textFold.slice(start, end) + suffix,
    };
  }

  function closeSearch() {
    const box = $('#searchResults');
    const input = $('#searchInput');
    if (!box || !input) return;
    box.hidden = true;
    input.setAttribute('aria-expanded', 'false');
    input.removeAttribute('aria-activedescendant');
  }

  function setupSearch() {
    const input = $('#searchInput');
    const box = $('#searchResults');
    let active = -1;
    let timer = null;

    function render() {
      const query = input.value;
      box.innerHTML = '';
      active = -1;
      input.removeAttribute('aria-activedescendant');
      if (!query.trim()) {
        closeSearch();
        return;
      }
      const results = search(query);
      let meta = `${results.length} kết quả`;
      if (!results.length) meta = fold(query.trim()).length < 2 ? 'Gõ ít nhất 2 ký tự' : 'Không tìm thấy mục phù hợp';
      box.append(el('div', 'search-meta', meta));
      results.slice(0, 40).forEach((result, index) => {
        const { item, tokens } = result;
        const lesson = item.lesson;
        const link = el('a', 'search-item');
        link.href = item.id ? `#/${lesson.slug}/${item.id}` : `#/${lesson.slug}`;
        link.id = `sr-${index}`;
        link.setAttribute('role', 'option');

        const top = el('div', 'search-item-top');
        const title = el('span', 'search-item-title');
        appendMarked(title, item.title, fold(item.title), tokens);
        top.append(el('span', 'qid', lesson.badge), title);
        const where = item.level === 1 ? `${lesson.eyebrow} · cả bài` : `${lessonLabel(lesson)} · ${lesson.title}${item.parent ? ` › ${item.parent}` : ''}`;
        link.append(top, el('div', 'search-item-meta', where));

        const snippet = snippetFor(item, tokens);
        if (snippet) {
          const text = el('div', 'search-item-snippet');
          appendMarked(text, snippet.text, snippet.folded, tokens);
          link.append(text);
        }
        box.append(link);
      });
      box.hidden = false;
      input.setAttribute('aria-expanded', 'true');
    }

    function move(delta) {
      const items = $$('.search-item', box);
      if (!items.length) return;
      active = (active + delta + items.length) % items.length;
      items.forEach((item, index) => {
        item.classList.toggle('active', index === active);
        item.setAttribute('aria-selected', String(index === active));
      });
      items[active].scrollIntoView({ block: 'nearest' });
      input.setAttribute('aria-activedescendant', items[active].id);
    }

    function go(index) {
      const items = $$('.search-item', box);
      const item = items[index >= 0 ? index : 0];
      if (!item) return;
      navigate(item.getAttribute('href'));
      input.blur();
    }

    input.addEventListener('input', () => {
      clearTimeout(timer);
      timer = setTimeout(render, 120);
    });
    input.addEventListener('focus', () => {
      if (input.value.trim()) render();
    });
    input.addEventListener('keydown', (event) => {
      if (event.key === 'ArrowDown') {
        event.preventDefault();
        move(1);
      } else if (event.key === 'ArrowUp') {
        event.preventDefault();
        move(-1);
      } else if (event.key === 'Enter') {
        event.preventDefault();
        clearTimeout(timer);
        if (box.hidden) render();
        go(active);
      } else if (event.key === 'Escape') {
        closeSearch();
        input.blur();
      }
    });
    document.addEventListener('click', (event) => {
      if (!event.target.closest('.search')) closeSearch();
    });
  }

  /* ------------------------------------------------------------------ */
  /* Page chrome                                                         */
  /* ------------------------------------------------------------------ */

  function openSidebar() {
    document.body.classList.add('nav-open');
    $('#menuBtn').setAttribute('aria-expanded', 'true');
    $('#overlay').hidden = false;
    const active = $('.nav-link.active') || $('.nav-link');
    if (active) active.focus({ preventScroll: true });
  }

  function closeSidebar() {
    if (!document.body.classList.contains('nav-open')) return;
    document.body.classList.remove('nav-open');
    $('#menuBtn').setAttribute('aria-expanded', 'false');
    $('#overlay').hidden = true;
  }

  function updateThemeButton() {
    const dark = document.documentElement.getAttribute('data-theme') === 'dark';
    const label = dark ? 'Chuyển sang giao diện sáng' : 'Chuyển sang giao diện tối';
    const button = $('#themeBtn');
    button.setAttribute('aria-label', label);
    button.title = label;
  }

  function setupChrome() {
    $('#menuBtn').addEventListener('click', () => {
      if (document.body.classList.contains('nav-open')) closeSidebar();
      else openSidebar();
    });
    $('#overlay').addEventListener('click', closeSidebar);

    $('#themeBtn').addEventListener('click', () => {
      const next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', next);
      store.set(KEYS.theme, next);
      updateThemeButton();
    });
    updateThemeButton();

    const toTop = $('#toTop');
    window.addEventListener('scroll', () => { toTop.hidden = window.scrollY < 600; }, { passive: true });
    toTop.addEventListener('click', () => {
      window.scrollTo(0, 0);
      const title = $('.page-title');
      if (title) title.focus({ preventScroll: true });
    });

    // Links to the route that is already shown would not fire "hashchange".
    document.addEventListener('click', (event) => {
      const link = event.target.closest('a[href^="#/"]');
      if (!link || event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey) return;
      if (link.getAttribute('href') === location.hash) {
        event.preventDefault();
        route();
      }
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === '/' && !event.ctrlKey && !event.metaKey && !event.altKey) {
        const target = event.target;
        const typing = 'textarea, select, [contenteditable="true"], input:not([type="checkbox"]):not([type="radio"])';
        if (target instanceof Element && target.closest(typing)) return;
        event.preventDefault();
        $('#searchInput').focus();
      } else if (event.key === 'Escape') {
        closeSidebar();
        closeSearch();
      }
    });

    setupSearch();
  }

  /* ------------------------------------------------------------------ */
  /* Start                                                               */
  /* ------------------------------------------------------------------ */

  async function fetchText(url) {
    const response = await fetch(url, { cache: 'no-cache' });
    if (!response.ok) throw new Error(`Không tải được ${url} (HTTP ${response.status}).`);
    return response.text();
  }

  async function init() {
    setupChrome();
    try {
      if (!window.marked || typeof window.marked.parse !== 'function') {
        throw new Error('Thiếu thư viện marked.js (assets/vendor/marked.umd.js).');
      }
      const manifest = JSON.parse(await fetchText(MANIFEST_URL));
      if (!manifest || !Array.isArray(manifest.lessons) || !manifest.lessons.length) {
        throw new Error(`${MANIFEST_URL} chưa có bài học nào.`);
      }
      if (manifest.title) state.title = manifest.title;

      const texts = await Promise.all(manifest.lessons.map((entry) => fetchText(LESSON_DIR + entry.file)));
      state.lessons = manifest.lessons.map((entry, i) => parseLesson(entry, texts[i], i));
      state.lessons.forEach((lesson) => state.bySlug.set(lesson.slug, lesson));
      buildIndex();

      buildNav();
      window.addEventListener('hashchange', route);
      route();
    } catch (error) {
      showError(error);
    }
  }

  init();
})();

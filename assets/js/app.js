/*
 * Audit Full Stack Tester — study site
 *
 * Loads content/audit.md, splits it into pages at every "## N. Title" heading
 * and renders each page with study tools:
 *   - question cards for "#### ID. Question" headings
 *   - self-test mode (hide answers), "Đã thuộc" checkboxes and progress
 *   - accent-insensitive search, dark mode
 *   - hidden-by-default answer key, speaking tools for the self introduction
 */
(() => {
  'use strict';

  const CONTENT_URL = 'content/audit.md';

  const KEYS = {
    learned: 'tiv:learned',
    selfTest: 'tiv:selftest',
    hideLearned: 'tiv:hidelearned',
    theme: 'tiv:theme',
    last: 'tiv:last',
  };

  // Question IDs used in the document, e.g. T01, J01, OOP01, TNG01, SQL01, AI01, AT01, SE01, API01, GIT01, SI01, EX01, SK01, EN01, PW01
  const ID_PATTERN = '\\b(?:T|J|OOP|TNG|SQL|AI|AT|SE|API|GIT|SI|EX|SK|EN|PW)\\d{2}\\b';
  const QUESTION_HEADING = /^([A-Z]{1,3}\d{2})\.\s+(.+)$/;
  const IDS_ONLY = new RegExp(
    `^[\\s(]*${ID_PATTERN}(?:\\s*[–—-]\\s*${ID_PATTERN})?` +
    `(?:\\s*[,;]\\s*${ID_PATTERN}(?:\\s*[–—-]\\s*${ID_PATTERN})?)*[\\s).,;:]*$`
  );
  const SEE_IDS = `xem\\s+${ID_PATTERN}(?:\\s*[–—-]\\s*${ID_PATTERN})?`;

  const LABELS = [
    { prefix: 'Trả lời mẫu', kind: 'answer' },
    { prefix: 'Giải thích', kind: 'explain' },
    { prefix: 'Ví dụ', kind: 'example' },
    { prefix: 'Điểm cần nhớ', kind: 'key' },
  ];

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

  function firstTextNode(root) {
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    let node = walker.nextNode();
    while (node && !node.textContent.trim()) node = walker.nextNode();
    return node;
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

  const savedLearned = store.get(KEYS.learned, {});

  const state = {
    title: 'Audit Full Stack Tester',
    sections: [],
    bySlug: new Map(),
    questions: new Map(), // id -> { id, title, text, titleFold, textFold, section, order }
    learned: savedLearned && typeof savedLearned === 'object' && !Array.isArray(savedLearned) ? savedLearned : {},
    selfTest: store.get(KEYS.selfTest, false) === true,
    hideLearned: store.get(KEYS.hideLearned, false) === true,
    current: null, // slug of the rendered page ('' = home, null = nothing yet)
  };

  const activeTimers = new Set();
  let speakingButton = null;

  /* ------------------------------------------------------------------ */
  /* Parsing                                                             */
  /* ------------------------------------------------------------------ */

  const FENCE = /^\s{0,3}(```|~~~)/;

  function plainText(line) {
    return line
      .replace(/^\s*>\s?/, '')
      .replace(/^\s*\|?[\s:|-]*-{3,}[\s:|-]*\|?\s*$/, '')
      .replace(/^\s*[-*+]\s+/, '')
      .replace(/<br\s*\/?>/gi, ' ')
      .replace(/\|/g, ' ')
      .replace(/\*\*|`/g, '');
  }

  function parseDocument(markdown) {
    const lines = markdown.replace(/\r\n?/g, '\n').split('\n');
    const raw = [];
    let current = null;
    let inCode = false;
    let title = '';

    lines.forEach((line) => {
      const fence = FENCE.test(line);
      if (!inCode && !fence) {
        const h1 = /^#\s+(.+?)\s*#*\s*$/.exec(line);
        if (h1 && !title && !current) {
          title = h1[1];
          return;
        }
        const h2 = /^##\s+(.+?)\s*#*\s*$/.exec(line);
        if (h2) {
          current = { heading: h2[1], lines: [] };
          raw.push(current);
          return;
        }
      }
      if (fence) inCode = !inCode;
      if (current) current.lines.push(line);
    });

    const sections = [];
    raw.forEach((item) => {
      if (fold(item.heading.trim()) === 'muc luc') return; // the sidebar replaces the TOC
      const match = /^(\d+)\.\s+(.+)$/.exec(item.heading);
      const body = item.lines.slice();
      while (body.length && /^\s*(-{3,}|\*{3,})?\s*$/.test(body[body.length - 1])) body.pop();
      while (body.length && !body[0].trim()) body.shift();

      const sectionTitle = match ? match[2] : item.heading;
      const base = slugify(sectionTitle);
      let slug = base;
      for (let n = 2; sections.some((s) => s.slug === slug); n++) slug = `${base}-${n}`;

      sections.push({
        num: match ? match[1] : '',
        title: sectionTitle,
        slug,
        md: body.join('\n'),
        html: null,
        questions: [],
      });
    });

    let order = 0;
    sections.forEach((section) => {
      let inFence = false;
      let question = null;
      const flush = () => {
        if (!question) return;
        question.text = question.body.join(' ').replace(/\s+/g, ' ').trim();
        delete question.body;
        question.titleFold = fold(question.title);
        question.textFold = fold(question.text);
        if (!state.questions.has(question.id)) {
          state.questions.set(question.id, question);
          section.questions.push(question);
        }
        question = null;
      };

      section.md.split('\n').forEach((line) => {
        const fence = FENCE.test(line);
        if (!inFence && !fence && /^#{1,4}\s/.test(line)) {
          flush();
          const m = /^####\s+([A-Z]{1,3}\d{2})\.\s+(.+?)\s*$/.exec(line);
          if (m) {
            question = {
              id: m[1],
              title: m[2].replace(/\*\*|`/g, ''),
              body: [],
              section,
              order: order++,
            };
          }
          return;
        }
        if (fence) {
          inFence = !inFence;
          return;
        }
        if (question) question.body.push(plainText(line));
      });
      flush();
    });

    return { title, sections };
  }

  /* ------------------------------------------------------------------ */
  /* Section helpers                                                     */
  /* ------------------------------------------------------------------ */

  const isAnswerKey = (s) => /answer-key|dap-an/.test(s.slug);
  const isSelfIntro = (s) => /^self-intro|gioi-thieu/.test(s.slug);
  const isMockAudit = (s) => /mock-audit/.test(s.slug) && !isAnswerKey(s);

  function learnedCount(section) {
    return section.questions.reduce((n, q) => n + (state.learned[q.id] ? 1 : 0), 0);
  }

  function totals() {
    let total = 0;
    let done = 0;
    state.sections.forEach((s) => {
      total += s.questions.length;
      done += learnedCount(s);
    });
    return { total, done };
  }

  function sectionKind(section) {
    if (isSelfIntro(section)) return 'Bài nói mẫu';
    if (isAnswerKey(section)) return 'Đáp án Mock Audit';
    if (isMockAudit(section)) {
      const count = section.md.split('\n').filter((l) => /^\d+\.\s/.test(l)).length;
      return count ? `${count} câu luyện tập` : 'Luyện tập';
    }
    return 'Tóm tắt';
  }

  /* ------------------------------------------------------------------ */
  /* Navigation & progress                                               */
  /* ------------------------------------------------------------------ */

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

    state.sections.forEach((section) => {
      const item = el('li');
      const link = el('a', 'nav-link');
      link.href = `#/${section.slug}`;
      link.dataset.slug = section.slug;
      link.append(el('span', 'nav-num', section.num || '•'), el('span', 'nav-label', section.title));
      if (section.questions.length) link.append(el('span', 'nav-count'));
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

  function progressBox(slug, compact) {
    const box = el('div', compact ? 'progress compact' : 'progress');
    box.dataset.progress = slug;
    const bar = el('div', 'progress-bar');
    bar.setAttribute('role', 'progressbar');
    bar.setAttribute('aria-valuemin', '0');
    bar.setAttribute('aria-valuemax', '100');
    bar.setAttribute('aria-label', 'Tiến độ đã thuộc');
    bar.append(el('div', 'progress-fill'));
    box.append(bar, el('span', 'progress-text'));
    return box;
  }

  function updateProgressUI() {
    $$('.nav-link').forEach((link) => {
      const section = state.bySlug.get(link.dataset.slug);
      const counter = $('.nav-count', link);
      if (!section || !counter) return;
      const done = learnedCount(section);
      counter.textContent = `${done}/${section.questions.length}`;
      counter.classList.toggle('done', done > 0 && done === section.questions.length);
    });

    $$('[data-progress]').forEach((box) => {
      let done;
      let total;
      if (box.dataset.progress === '*') {
        ({ done, total } = totals());
      } else {
        const section = state.bySlug.get(box.dataset.progress);
        if (!section) return;
        done = learnedCount(section);
        total = section.questions.length;
      }
      const pct = total ? Math.round((done * 100) / total) : 0;
      $('.progress-fill', box).style.width = `${pct}%`;
      $('.progress-bar', box).setAttribute('aria-valuenow', String(pct));
      $('.progress-text', box).textContent = box.classList.contains('compact')
        ? `${done}/${total}`
        : `Đã thuộc ${done}/${total} (${pct}%)`;
    });

    updateHiddenNotice();
  }

  function updateHiddenNotice() {
    const notice = $('.hidden-notice');
    if (!notice) return;
    const count = state.hideLearned ? $$('.qcard.learned:not(.force-show)', $('#main')).length : 0;
    notice.hidden = count === 0;
    notice.textContent = count ? `Đang ẩn ${count} câu đã thuộc.` : '';
  }

  function applyModes() {
    document.body.classList.toggle('selftest', state.selfTest);
    document.body.classList.toggle('hide-learned', state.hideLearned);
    $('#selfTestToggle').checked = state.selfTest;
    $$('.hide-learned-toggle').forEach((input) => { input.checked = state.hideLearned; });
    updateHiddenNotice();
  }

  function setLearned(id, value) {
    if (value) state.learned[id] = true;
    else delete state.learned[id];
    store.set(KEYS.learned, state.learned);
    const card = document.getElementById(id);
    if (card && card.classList.contains('qcard')) {
      card.classList.toggle('learned', value);
      if (!value) card.classList.remove('force-show');
    }
    updateProgressUI();
  }

  function toggleReveal(card, force) {
    const open = force === undefined ? !card.classList.contains('revealed') : force;
    card.classList.toggle('revealed', open);
    const button = $(':scope > .reveal-btn', card);
    if (button) button.setAttribute('aria-expanded', String(open));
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

  function styleLabels(root) {
    $$('p > strong:first-child', root).forEach((strong) => {
      const p = strong.parentElement;
      const before = p.firstChild;
      if (before !== strong && !(before.nodeType === 3 && !before.textContent.trim() && before.nextSibling === strong)) return;

      const label = LABELS.find((l) => strong.textContent.trim().startsWith(l.prefix));
      if (!label) return;
      strong.classList.add('lbl', `lbl-${label.kind}`);

      const onlyLabel = p.textContent.trim() === strong.textContent.trim();
      if (!onlyLabel) return;
      p.classList.add('lbl-line');

      const next = p.nextElementSibling;
      if (label.kind === 'answer' && next && next.tagName === 'BLOCKQUOTE') {
        next.classList.add('answer');
      }
      if (label.kind === 'key') {
        const box = el('div', 'keypoints');
        p.parentNode.insertBefore(box, p);
        box.append(p);
        if (next && (next.tagName === 'UL' || next.tagName === 'OL')) box.append(next);
      }
    });
  }

  function assignHeadingIds(root) {
    const used = new Set();
    $$('h2, h3, h4', root).forEach((heading) => {
      if (QUESTION_HEADING.test(heading.textContent.trim())) return;
      const base = `h-${slugify(heading.textContent)}`;
      let id = base;
      for (let n = 2; used.has(id); n++) id = `${base}-${n}`;
      used.add(id);
      heading.id = id;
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

  function createQuestionCard(id, heading) {
    const card = el('article', 'qcard');
    card.id = id;
    card.classList.toggle('learned', Boolean(state.learned[id]));

    const head = el('div', 'qcard-head');
    const title = el('h4', 'qtitle');
    while (heading.firstChild) title.append(heading.firstChild);
    const first = firstTextNode(title);
    if (first) first.textContent = first.textContent.replace(/^\s*[A-Z]{1,3}\d{2}\.\s*/, '');

    const learned = el('label', 'learned-toggle');
    const box = el('input');
    box.type = 'checkbox';
    box.checked = Boolean(state.learned[id]);
    box.setAttribute('aria-label', `Đánh dấu ${id} đã thuộc`);
    box.addEventListener('change', () => setLearned(id, box.checked));
    learned.append(box, el('span', '', 'Đã thuộc'));

    head.append(el('span', 'qid', id), title, learned);

    const reveal = el('button', 'reveal-btn');
    reveal.type = 'button';
    reveal.setAttribute('aria-expanded', 'false');
    reveal.setAttribute('aria-controls', `${id}-body`);
    reveal.append(el('span', 'when-hidden', 'Hiện câu trả lời'), el('span', 'when-shown', 'Ẩn câu trả lời'));
    reveal.addEventListener('click', () => toggleReveal(card));

    const body = el('div', 'qcard-body');
    body.id = `${id}-body`;

    card.append(head, reveal, body);
    return card;
  }

  function buildQuestionCards(root) {
    let body = null;
    Array.from(root.childNodes).forEach((node) => {
      if (node.nodeType === 1 && /^H[1-4]$/.test(node.tagName)) {
        body = null;
        if (node.tagName === 'H4') {
          const m = QUESTION_HEADING.exec(node.textContent.trim());
          if (m && state.questions.has(m[1]) && !document.getElementById(m[1])) {
            const card = createQuestionCard(m[1], node);
            root.replaceChild(card, node);
            body = $('.qcard-body', card);
          }
        }
        return;
      }
      if (node.nodeType === 1 && node.tagName === 'HR') {
        body = null;
        return;
      }
      if (body) body.append(node);
    });
  }

  function answerItemNumber(p) {
    const first = Array.from(p.childNodes).find((n) => n.nodeType === 1 || n.textContent.trim());
    if (!first || first.nodeType !== 1 || first.tagName !== 'STRONG') return null;
    const m = /^(\d+)\.\s/.exec(first.textContent.trim());
    return m ? m[1] : null;
  }

  /**
   * An item can be written as "**N. Title** *(refs)*" with the answer on the next line,
   * which Markdown merges into the same paragraph. Keep only the title (and refs) in
   * the head and move the rest into a new paragraph for the hidden body.
   */
  function splitAnswerHead(p) {
    const tail = [];
    let seenStrong = false;
    let seenRefs = false;
    Array.from(p.childNodes).forEach((node) => {
      if (!seenStrong) {
        if (node.nodeType === 1 && node.tagName === 'STRONG') seenStrong = true;
        return;
      }
      if (!seenRefs && !tail.length) {
        if (node.nodeType === 3 && !node.textContent.trim()) return;
        if (node.nodeType === 1 && node.tagName === 'EM') {
          seenRefs = true;
          return;
        }
      }
      tail.push(node);
    });
    if (!tail.length) return null;
    const rest = el('p');
    tail.forEach((node) => rest.append(node));
    const first = rest.firstChild;
    if (first && first.nodeType === 3) first.textContent = first.textContent.replace(/^\s+/, '');
    if (first && first.nodeType === 1 && first.tagName === 'BR') first.remove();
    return rest.textContent.trim() || rest.querySelector('img, code') ? rest : null;
  }

  function buildAnswerCards(root) {
    let body = null;
    Array.from(root.childNodes).forEach((node) => {
      if (node.nodeType === 1 && (/^H[1-4]$/.test(node.tagName) || node.tagName === 'HR')) {
        body = null;
        return;
      }
      const num = node.nodeType === 1 && node.tagName === 'P' ? answerItemNumber(node) : null;
      if (num) {
        const card = el('article', 'akcard');
        card.id = `AK${num}`;
        const head = el('div', 'ak-head');
        root.replaceChild(card, node);
        head.append(node);

        const reveal = el('button', 'reveal-btn');
        reveal.type = 'button';
        reveal.setAttribute('aria-expanded', 'false');
        reveal.setAttribute('aria-controls', `AK${num}-body`);
        reveal.append(el('span', 'when-hidden', 'Hiện đáp án'), el('span', 'when-shown', 'Ẩn đáp án'));
        reveal.addEventListener('click', () => toggleReveal(card));

        body = el('div', 'ak-body');
        body.id = `AK${num}-body`;
        const rest = splitAnswerHead(node);
        if (rest) body.append(rest);
        card.append(head, reveal, body);
        return;
      }
      if (body) body.append(node);
    });
  }

  function formatTime(ms) {
    const seconds = Math.floor(ms / 1000);
    return `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`;
  }

  function createStopwatch() {
    const wrap = el('div', 'stopwatch');
    const button = el('button', 'btn btn-small', 'Bấm giờ');
    button.type = 'button';
    const output = el('span', 'stopwatch-time', '0:00');
    let timer = null;
    let start = 0;
    button.addEventListener('click', () => {
      if (timer) {
        clearInterval(timer);
        activeTimers.delete(timer);
        timer = null;
        output.textContent = formatTime(Date.now() - start);
        button.textContent = 'Bấm giờ lại';
        return;
      }
      start = Date.now();
      output.textContent = '0:00';
      timer = setInterval(() => { output.textContent = formatTime(Date.now() - start); }, 250);
      activeTimers.add(timer);
      button.textContent = '■ Dừng';
    });
    wrap.append(button, output);
    return wrap;
  }

  function pickVoice() {
    const voices = window.speechSynthesis.getVoices();
    const english = voices.filter((v) => /^en([-_]|$)/i.test(v.lang));
    return (
      english.find((v) => v.localService && /en[-_]US/i.test(v.lang)) ||
      english.find((v) => v.localService) ||
      english.find((v) => /en[-_]US/i.test(v.lang)) ||
      english[0] ||
      null
    );
  }

  function resetSpeakButton(button) {
    button.textContent = '▶ Nghe mẫu';
    if (speakingButton === button) speakingButton = null;
  }

  function speak(quote, button) {
    const synth = window.speechSynthesis;
    if (speakingButton) {
      const previous = speakingButton;
      synth.cancel();
      resetSpeakButton(previous);
      if (previous === button) return;
    }
    const text = quote.textContent.replace(/\[Your Name\]/gi, 'your name').replace(/\s+/g, ' ').trim();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'en-US';
    utterance.rate = 0.9;
    const voice = pickVoice();
    if (voice) utterance.voice = voice;
    utterance.onend = () => resetSpeakButton(button);
    utterance.onerror = () => resetSpeakButton(button);
    speakingButton = button;
    button.textContent = '■ Dừng';
    synth.speak(utterance);
  }

  function addSpeakingTools(root) {
    const canSpeak = 'speechSynthesis' in window && typeof window.SpeechSynthesisUtterance === 'function';
    $$('blockquote', root).forEach((quote) => {
      const tools = el('div', 'speak-tools');
      if (canSpeak) {
        const play = el('button', 'btn btn-small', '▶ Nghe mẫu');
        play.type = 'button';
        play.addEventListener('click', () => speak(quote, play));
        tools.append(play);
      }
      tools.append(createStopwatch());
      quote.insertAdjacentElement('afterend', tools);
    });
  }

  function linkTextNode(node) {
    const text = node.textContent;
    const spans = [];
    const overlaps = (start, end) => spans.some((s) => start < s.end && end > s.start);

    const addIds = (from, to) => {
      const re = new RegExp(ID_PATTERN, 'g');
      const chunk = text.slice(from, to);
      let m = re.exec(chunk);
      while (m) {
        const question = state.questions.get(m[0]);
        const start = from + m.index;
        const end = start + m[0].length;
        if (question && !overlaps(start, end)) {
          spans.push({ start, end, href: `#/${question.section.slug}/${question.id}`, title: question.title });
        }
        m = re.exec(chunk);
      }
    };

    if (IDS_ONLY.test(text)) {
      addIds(0, text.length);
    } else {
      const see = new RegExp(SEE_IDS, 'gi');
      let m = see.exec(text);
      while (m) {
        addIds(m.index, m.index + m[0].length);
        m = see.exec(text);
      }
    }

    const sectionRef = /Mục (\d+)/g;
    let m = sectionRef.exec(text);
    while (m) {
      const num = m[1];
      const section = state.sections.find((s) => s.num === num);
      const start = m.index;
      const end = start + m[0].length;
      if (section && !overlaps(start, end)) {
        spans.push({ start, end, href: `#/${section.slug}`, title: section.title, kind: 'section' });
      }
      m = sectionRef.exec(text);
    }

    if (!spans.length) return;
    spans.sort((a, b) => a.start - b.start);
    const fragment = document.createDocumentFragment();
    let pos = 0;
    spans.forEach((span) => {
      if (span.start > pos) fragment.append(text.slice(pos, span.start));
      const link = el('a', span.kind === 'section' ? 'ref ref-section' : 'ref', text.slice(span.start, span.end));
      link.href = span.href;
      link.title = span.title;
      fragment.append(link);
      pos = span.end;
    });
    if (pos < text.length) fragment.append(text.slice(pos));
    node.replaceWith(fragment);
  }

  function linkReferences(root) {
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
      acceptNode(node) {
        if (!node.textContent.trim()) return NodeFilter.FILTER_REJECT;
        const parent = node.parentElement;
        if (!parent || parent.closest('pre, code, a, h1, h2, h3, h4, button, label, .qid')) {
          return NodeFilter.FILTER_REJECT;
        }
        return NodeFilter.FILTER_ACCEPT;
      },
    });
    const nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);
    nodes.forEach(linkTextNode);
  }

  function enhanceContent(root, section) {
    // marked auto-links sample e-mail addresses (an@gmail.com…) — keep them as plain text
    $$('a[href^="mailto:"]', root).forEach((a) => a.replaceWith(document.createTextNode(a.textContent)));
    wrapTables(root);
    styleLabels(root);
    assignHeadingIds(root);
    enhanceCode(root);
    if (section.questions.length) buildQuestionCards(root);
    if (isAnswerKey(section)) buildAnswerCards(root);
    if (isSelfIntro(section)) addSpeakingTools(root);
    linkReferences(root);
    $$('a[href^="http"]', root).forEach((a) => {
      a.target = '_blank';
      a.rel = 'noopener noreferrer';
    });
  }

  /* ------------------------------------------------------------------ */
  /* Page rendering                                                      */
  /* ------------------------------------------------------------------ */

  function stopMedia() {
    activeTimers.forEach((timer) => clearInterval(timer));
    activeTimers.clear();
    if (window.speechSynthesis) window.speechSynthesis.cancel();
    speakingButton = null;
  }

  function pageHead(eyebrow, title) {
    const head = el('header', 'page-head');
    head.append(el('p', 'eyebrow', eyebrow));
    const h1 = el('h1', 'page-title', title);
    h1.tabIndex = -1;
    head.append(h1);
    return head;
  }

  function buildQuestionToolbar(section) {
    const bar = el('div', 'toolbar');
    bar.append(progressBox(section.slug));

    const controls = el('div', 'toolbar-controls');

    const hide = el('label', 'chip-toggle');
    const hideInput = el('input', 'hide-learned-toggle');
    hideInput.type = 'checkbox';
    hideInput.checked = state.hideLearned;
    hideInput.addEventListener('change', () => {
      state.hideLearned = hideInput.checked;
      store.set(KEYS.hideLearned, state.hideLearned);
      $$('.qcard.force-show').forEach((card) => card.classList.remove('force-show'));
      applyModes();
    });
    hide.append(hideInput, el('span', '', 'Ẩn câu đã thuộc'));

    const revealAll = el('button', 'btn btn-small selftest-only reveal-all', 'Hiện tất cả câu trả lời');
    revealAll.type = 'button';
    revealAll.addEventListener('click', () => {
      const cards = $$('.qcard', $('#main'));
      const open = !cards.every((card) => card.classList.contains('revealed'));
      cards.forEach((card) => toggleReveal(card, open));
      revealAll.textContent = open ? 'Ẩn tất cả câu trả lời' : 'Hiện tất cả câu trả lời';
    });

    controls.append(hide, revealAll);
    bar.append(controls);

    const notice = el('p', 'toolbar-note hidden-notice');
    notice.hidden = true;
    bar.append(notice);
    return bar;
  }

  function buildAnswerKeyToolbar(content) {
    const bar = el('div', 'toolbar');
    const controls = el('div', 'toolbar-controls');
    const button = el('button', 'btn btn-small', 'Hiện tất cả đáp án');
    button.type = 'button';
    button.addEventListener('click', () => {
      const cards = $$('.akcard', content);
      const open = !cards.every((card) => card.classList.contains('revealed'));
      cards.forEach((card) => toggleReveal(card, open));
      button.textContent = open ? 'Ẩn tất cả đáp án' : 'Hiện tất cả đáp án';
    });
    controls.append(button);
    bar.append(controls, el('p', 'toolbar-note', 'Đáp án đang được ẩn — tự trả lời Mock Audit trước rồi mở từng câu để đối chiếu.'));
    return bar;
  }

  function buildMiniToc(content, section) {
    const headings = $$('h3', content);
    if (headings.length < 2) return null;
    const nav = el('nav', 'mini-toc');
    nav.setAttribute('aria-label', 'Trong mục này');
    headings.forEach((heading) => {
      const link = el('a', 'toc-chip', heading.textContent);
      link.href = `#/${section.slug}/${heading.id}`;
      nav.append(link);
    });
    return nav;
  }

  function pagerLink(section, direction) {
    const link = el('a', `pager-link ${direction}`);
    link.href = `#/${section.slug}`;
    link.append(
      el('span', 'pager-dir', direction === 'prev' ? '← Mục trước' : 'Mục sau →'),
      el('span', 'pager-title', `${section.num ? `${section.num}. ` : ''}${section.title}`)
    );
    return link;
  }

  function buildPager(section) {
    const index = state.sections.indexOf(section);
    const nav = el('nav', 'pager');
    nav.setAttribute('aria-label', 'Chuyển mục');
    const prev = state.sections[index - 1];
    const next = state.sections[index + 1];
    nav.append(prev ? pagerLink(prev, 'prev') : el('span'), next ? pagerLink(next, 'next') : el('span'));
    return nav;
  }

  function renderSection(section) {
    stopMedia();
    state.current = section.slug;
    store.set(KEYS.last, section.slug);
    document.title = `${section.title} — ${state.title}`;
    setActiveNav(section.slug);

    if (section.html === null) section.html = marked.parse(section.md);

    const main = $('#main');
    main.innerHTML = '';
    const head = pageHead(section.num ? `Mục ${section.num}` : 'Mục', section.title);
    const content = el('div', 'md');
    content.innerHTML = section.html;
    main.append(head, content);

    enhanceContent(content, section);

    if (section.questions.length) head.append(buildQuestionToolbar(section));
    else if (isAnswerKey(section)) head.append(buildAnswerKeyToolbar(content));

    const toc = buildMiniToc(content, section);
    if (toc) head.append(toc);

    main.append(buildPager(section));
    applyModes();
    updateProgressUI();
  }

  function renderHome() {
    stopMedia();
    state.current = '';
    document.title = `${state.title} — Ôn tập`;
    setActiveNav('');

    const main = $('#main');
    main.innerHTML = '';

    const head = pageHead('Ôn tập Audit / Interview', state.title);
    const { total } = totals();
    head.append(el('p', 'lead', `${state.sections.length} mục · ${total} câu hỏi có câu trả lời mẫu`));
    head.append(progressBox('*'));

    const actions = el('div', 'home-actions');
    const last = state.bySlug.get(store.get(KEYS.last, ''));
    const target = last || state.sections[0];
    if (target) {
      const start = el('a', 'btn btn-primary', last ? `Tiếp tục: ${target.num}. ${target.title}` : 'Bắt đầu ôn tập');
      start.href = `#/${target.slug}`;
      actions.append(start);
    }
    head.append(actions);
    main.append(head);

    const grid = el('div', 'section-grid');
    state.sections.forEach((section) => {
      const card = el('a', 'section-card');
      card.href = `#/${section.slug}`;
      card.append(
        el('span', 'section-card-num', section.num || '•'),
        el('span', 'section-card-title', section.title),
        el('span', 'section-card-meta', section.questions.length ? `${section.questions.length} câu hỏi` : sectionKind(section))
      );
      if (section.questions.length) card.append(progressBox(section.slug, true));
      grid.append(card);
    });
    main.append(grid);

    const foot = el('div', 'home-foot');
    foot.append(el('p', 'muted small', 'Phím tắt: / để tìm kiếm · Esc để đóng.'));
    const reset = el('button', 'btn btn-ghost btn-small', 'Đặt lại tiến độ');
    reset.type = 'button';
    reset.addEventListener('click', () => {
      if (!window.confirm('Xóa toàn bộ đánh dấu "Đã thuộc"?')) return;
      state.learned = {};
      store.set(KEYS.learned, state.learned);
      updateProgressUI();
    });
    foot.append(reset);
    main.append(foot);

    applyModes();
    updateProgressUI();
  }

  function renderNotFound() {
    stopMedia();
    state.current = null;
    setActiveNav(null);
    document.title = `Không tìm thấy — ${state.title}`;
    const main = $('#main');
    main.innerHTML = '';
    const box = el('div', 'error-box');
    box.append(el('h1', 'page-title', 'Không tìm thấy mục này'));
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
    if (target.classList.contains('akcard')) toggleReveal(target, true);
    if (target.classList.contains('qcard') && target.classList.contains('learned')) {
      target.classList.add('force-show');
      updateHiddenNotice();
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

    const section = state.bySlug.get(slug);
    if (!section) {
      renderNotFound();
      return;
    }

    const changed = state.current !== slug;
    if (changed) renderSection(section);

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

  /* ------------------------------------------------------------------ */
  /* Search                                                              */
  /* ------------------------------------------------------------------ */

  function search(query) {
    const q = fold(query.trim()).replace(/\s+/g, ' ');
    if (!q) return [];
    const tokens = q.split(' ').filter(Boolean);
    const results = [];
    state.questions.forEach((item) => {
      const id = item.id.toLowerCase();
      let score = 0;
      if (id === q) score = 100;
      else if (tokens.length === 1 && /\d/.test(q) && id.startsWith(q)) score = 50;
      else if (q.length < 2) score = 0;
      else if (tokens.every((t) => item.titleFold.includes(t))) score = 10;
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
    let results = [];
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
      results = search(query);
      box.append(el('div', 'search-meta', results.length ? `${results.length} kết quả` : 'Không tìm thấy câu hỏi phù hợp'));
      results.slice(0, 40).forEach((result, index) => {
        const { item, tokens } = result;
        const link = el('a', 'search-item');
        link.href = `#/${item.section.slug}/${item.id}`;
        link.id = `sr-${index}`;
        link.setAttribute('role', 'option');

        const top = el('div', 'search-item-top');
        const title = el('span', 'search-item-title');
        appendMarked(title, item.title, item.titleFold, tokens);
        top.append(el('span', 'qid', item.id), title);
        link.append(top, el('div', 'search-item-meta', `Mục ${item.section.num} · ${item.section.title}`));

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

  /** Go to a route; re-run routing when the hash is already the target. */
  function navigate(href) {
    if (location.hash === href) route();
    else location.hash = href;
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

    $('#selfTestToggle').addEventListener('change', (event) => {
      state.selfTest = event.target.checked;
      store.set(KEYS.selfTest, state.selfTest);
      $$('.qcard').forEach((card) => toggleReveal(card, false));
      $$('.reveal-all').forEach((button) => { button.textContent = 'Hiện tất cả câu trả lời'; });
      applyModes();
    });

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
    applyModes();
  }

  /* ------------------------------------------------------------------ */
  /* Start                                                               */
  /* ------------------------------------------------------------------ */

  async function init() {
    setupChrome();
    try {
      if (!window.marked || typeof window.marked.parse !== 'function') {
        throw new Error('Thiếu thư viện marked.js (assets/vendor/marked.umd.js).');
      }
      const response = await fetch(CONTENT_URL, { cache: 'no-cache' });
      if (!response.ok) throw new Error(`Không tải được ${CONTENT_URL} (HTTP ${response.status}).`);
      const markdown = await response.text();

      const doc = parseDocument(markdown);
      if (!doc.sections.length) throw new Error('Không tìm thấy mục nào (tiêu đề dạng "## 1. Tên mục").');
      state.sections = doc.sections;
      state.sections.forEach((section) => state.bySlug.set(section.slug, section));

      buildNav();
      window.addEventListener('hashchange', route);
      route();
    } catch (error) {
      showError(error);
    }
  }

  init();
})();

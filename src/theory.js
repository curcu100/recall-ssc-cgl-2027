// Unified Ultimate Theory textbook engine (Polity first, extensible to every subject).
let theoryCheckState = {};
let theoryFilterText = '';

function theoryBook(slug) {
  return (typeof theoryBooks === 'object' && theoryBooks) ? theoryBooks[slug] : null;
}

function theoryBooksForSubject(subjectIdx) {
  if (typeof theoryBooks !== 'object' || !theoryBooks) return [];
  return Object.values(theoryBooks).filter(b => b.subjectIndex === subjectIdx);
}

function theoryInline(s) {
  // Escape HTML first, then safely render ***bold italic***, **bold**, and *italic* spans only.
  return esc(String(s ?? ''))
    .replace(/\*\*\*(.+?)\*\*\*/g, '<strong><em>$1</em></strong>')
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/(^|[\s([{"'“‘—–·])\*([^\s*](?:[^*]*?[^\s*])?)\*(?=[\s)\]}.,;:!?"'”’—–·/]|$)/g, '$1<em>$2</em>');
}

function theoryInlineHighlight(s, q) {
  const plain = String(s ?? '').replace(/\*\*\*/g, '').replace(/\*\*/g, '').replace(/(^|[\s([{"'“‘—–·])\*([^\s*](?:[^*]*?[^\s*])?)\*(?=[\s)\]}.,;:!?"'”’—–·/]|$)/g, '$1$2');
  if (!q || q.length < 2) return theoryInline(s);
  return highlight(plain, q);
}

function theoryPromoCard(book, compact = false) {
  if (!book) return '';
  const total = book.chapters.length;
  const doneCount = book.chapters.filter(ch => st.theoryRead?.[book.id + ':' + ch.id]).length;
  const pct = total ? Math.round((doneCount / total) * 100) : 0;
  const sIdx = Number.isInteger(book.subjectIndex) ? book.subjectIndex : 0;
  const tblCount = book.chapters.reduce((n, ch) => n + ch.sections.reduce((m, s) => m + s.blocks.filter(b => b.type === 'table').length, 0), 0);
  const dgCount = new Set(book.chapters.flatMap(ch => ch.sections.flatMap(s => s.blocks.filter(b => b.type === 'diagram').map(b => b.id)))).size;
  const sub = total + ' chapters · ' + tblCount + ' tables · ' + dgCount + ' diagrams · 4 sources combined';
  return '<button class="theory-banner' + (compact ? ' compact' : '') + ' t' + sIdx + '" data-sub="' + sIdx + '" type="button" data-do="go:theory/' + esc(book.id) + '">' +
    '<span class="tb-body">' +
      '<span class="tb-meta">' + I('book', 13) + ' Ultimate Theory' + (doneCount ? ' · ' + doneCount + '/' + total + ' read' : ' · Dec 2026') + '</span>' +
      '<h3>' + esc(book.title) + '</h3>' +
      '<p>' + esc(sub) + '</p>' +
      '<span class="nb-bar" aria-hidden="true"><i style="width:' + pct + '%"></i></span>' +
    '</span>' +
    '<span class="tb-go" aria-hidden="true">' + I('arrowne', 16) + '</span>' +
  '</button>';
}

function theoryView(slug) {
  const book = theoryBook(slug) || theoryBook('polity');
  if (!book) return before('Subjects', 'go:subjects') + title('Ultimate Theory', 'No theory books loaded yet.');
  const sIdx = Number.isInteger(book.subjectIndex) ? book.subjectIndex : 0;
  const total = book.chapters.length;
  const doneCount = book.chapters.filter(ch => st.theoryRead?.[book.id + ':' + ch.id]).length;
  const totalTables = book.chapters.reduce((n, ch) => n + ch.sections.reduce((m, s) => m + s.blocks.filter(b => b.type === 'table').length, 0), 0);
  const totalDg = new Set(book.chapters.flatMap(ch => ch.sections.flatMap(s => s.blocks.filter(b => b.type === 'diagram').map(b => b.id)))).size;
  const totalMcq = book.chapters.reduce((n, ch) => n + (ch.checks?.length || 0), 0);
  const totalMin = book.chapters.reduce((n, ch) => n + (ch.readMin || 8), 0);

  return before(subjects[sIdx] || 'Subjects', 'go:subject/' + sIdx) +
    '<div class="notes-header theory-header" data-sub="' + sIdx + '">' +
      '<div class="between wrap gap" style="align-items:flex-end">' +
        '<div><div class="eyebrow" style="color:var(--pack-fg,var(--green))">' + I('book', 14) + 'All-in-One Exam Textbook</div>' +
        '<h1 style="margin-top:6px">' + esc(book.title) + '</h1></div>' +
        '<span class="pill tnum" style="color:var(--pack-fg,var(--green));background:var(--pack-icon,var(--soft))">' + doneCount + ' / ' + total + ' read</span>' +
      '</div>' +
      '<p class="muted space" style="line-height:1.58">' + esc(book.subtitle) + '</p>' +
      '<div class="bar"><i style="width:' + (total ? Math.round((doneCount / total) * 100) : 0) + '%;background:var(--pack-fg,var(--green))"></i></div>' +
    '</div>' +
    '<div class="tip pack-callout space" data-sub="' + sIdx + '">' +
      '<div class="eyebrow">' + I('tick', 14) + esc(book.badge) + '</div>' +
      '<p class="fine" style="color:var(--ink-2);margin-top:6px">' + esc(book.note) + '</p>' +
      '<div class="theory-src-grid space">' +
        (book.sources || []).map(sr => '<div class="theory-src-item"><b>' + esc(sr.label) + '</b><span>' + esc(sr.detail) + '</span></div>').join('') +
      '</div>' +
    '</div>' +
    '<div class="row wrap space">' +
      '<span class="pill">' + total + ' chapters</span>' +
      '<span class="pill">' + totalTables + ' tables</span>' +
      '<span class="pill warm">' + totalDg + ' diagrams</span>' +
      '<span class="pill cyan">' + totalMcq + ' MCQs</span>' +
      '<span class="pill">' + Math.round(totalMin / 60 * 10) / 10 + ' hrs</span>' +
    '</div>' +
    '<div class="searchbar space">' + I('search', 18) +
      '<input id="theoryFilter" type="text" maxlength="80" autocomplete="off" placeholder="Filter chapters by topic, Article, amendment, case…" value="' + esc(theoryFilterText) + '">' +
      (theoryFilterText ? icon('close', 'cleartheoryfilter', 'Clear filter') : '') +
    '</div>' +
    '<div id="theoryList" class="stack space">' + theoryChapterListHtml(book, theoryFilterText) + '</div>' +
    '<div class="box stack space"><h3>Lock it into memory</h3><p class="fine muted">Pair each theory chapter with ' + esc(subjects[sIdx]) + ' drills, flashcards, Master Notes, and Revision Sheets.</p>' +
      '<div class="row wrap">' + btn('Practice ' + esc(subjects[sIdx]), 'drill:' + sIdx, 'practice', 'primary') + btn('Flashcards', 'startcards:sub:' + sIdx, 'rev', 'secondary') + (deepNoteForSubject(sIdx) ? btn('Master Notes', 'go:notes/' + deepNoteForSubject(sIdx).id, 'layers', 'secondary') : '') + '</div>' +
    '</div>';
}

function theoryChapterListHtml(book, qRaw) {
  const q = (qRaw || '').trim().toLowerCase();
  const list = q ? book.chapters.filter(ch => JSON.stringify(ch).toLowerCase().includes(q)) : book.chapters;
  if (!list.length) return '<div class="box"><p class="muted">No theory chapters match “' + esc(qRaw) + '”.</p></div>';
  return list.map((ch, idx) => {
    const read = !!st.theoryRead?.[book.id + ':' + ch.id];
    const tbls = ch.sections.reduce((m, s) => m + s.blocks.filter(b => b.type === 'table').length, 0);
    const dgs = ch.sections.reduce((m, s) => m + s.blocks.filter(b => b.type === 'diagram').length, 0);
    return '<button class="action theory-ch-row' + (read ? '' : idx === 0 && !q ? ' current' : '') + '" type="button" data-do="go:theory/' + esc(book.id) + '/' + esc(ch.id) + '">' +
      '<span class="badge ' + (read ? 'done' : '') + '">' + (read ? I('tick', 17) : esc(ch.num)) + '</span>' +
      '<span class="grow">' +
        '<b>' + esc(ch.title) + '</b>' +
        '<small>' + esc(ch.weightage || '') + ' · ' + (ch.readMin || 10) + ' min · ' + tbls + ' tbl' + (dgs ? ' · ' + dgs + ' dg' : '') + (ch.checks?.length ? ' · ' + ch.checks.length + ' MCQ' : '') + (read ? ' · Read' : '') + '</small>' +
      '</span>' + I('right', 17) + '</button>';
  }).join('');
}

function updateTheoryFilter() {
  const book = theoryBook(slugArg || 'polity');
  const box = $('theoryList');
  if (book && box) box.innerHTML = theoryChapterListHtml(book, theoryFilterText);
  const inp = $('theoryFilter');
  const bar = inp?.parentNode;
  if (bar) {
    const existing = bar.querySelector("[data-do='cleartheoryfilter']");
    if (theoryFilterText && !existing) {
      bar.insertAdjacentHTML('beforeend', icon('close', 'cleartheoryfilter', 'Clear filter'));
    } else if (!theoryFilterText && existing) {
      existing.remove();
    }
  }
}

function renderTheoryBlock(b, q) {
  const fmt = s => q ? theoryInlineHighlight(s, q) : theoryInline(s);
  switch (b.type) {
    case 'p':
      return '<p class="th-p">' + fmt(b.text) + '</p>';
    case 'ul':
      return '<ul class="th-ul">' + (b.items || []).map(it => '<li>' + fmt(it) + '</li>').join('') + '</ul>';
    case 'table':
      return renderNoteTable({ caption: b.caption, headers: b.headers, rows: b.rows }, q || '', fmt);
    case 'diagram':
      return (typeof renderDiagram === 'function') ? renderDiagram(b.id) : '';
    case 'callout': {
      const k = b.kind || 'trap';
      const iconName = k === 'update' ? 'bolt' : k === 'trick' ? 'bulb' : k === 'case' ? 'book' : k === 'compare' ? 'layers' : 'alert';
      return '<div class="th-callout th-' + esc(k) + '">' +
        '<div class="th-callout-head">' + I(iconName, 14) + '<span>' + fmt(b.title) + '</span></div>' +
        '<p>' + fmt(b.text) + '</p>' +
      '</div>';
    }
    default:
      return '';
  }
}

function renderTheorySourceChips(book, ch) {
  const chips = [];
  const s = ch.sources || {};
  if (s.b0?.length) {
    const first = s.b0[0];
    chips.push('<button type="button" class="th-src-chip" data-do="go:reader/0/' + first + '">' + I('book', 12) + 'GS Book p.' + s.b0[0] + (s.b0.length > 1 ? '–' + s.b0[s.b0.length - 1] : '') + '</button>');
  }
  if (s.b4?.length) {
    const first = s.b4[0];
    chips.push('<button type="button" class="th-src-chip" data-do="go:reader/4/' + first + '">' + I('note', 12) + 'Polity Note p.' + s.b4[0] + (s.b4.length > 1 ? '–' + s.b4[s.b4.length - 1] : '') + '</button>');
  }
  if (s.parmar?.length) {
    s.parmar.forEach(lid => {
      const label = lid.replace(/^([a-z]\d+).*/, (_, m) => m.toUpperCase());
      chips.push('<button type="button" class="th-src-chip" data-do="go:note/' + esc(book.id) + '/' + esc(lid) + '">' + I('layers', 12) + 'Master Notes ' + esc(label) + '</button>');
    });
  }
  if (s.sheets?.length && typeof revisionSheets === 'object') {
    chips.push('<button type="button" class="th-src-chip" data-do="go:maps/' + book.subjectIndex + '/sheets">' + I('mind', 12) + 'Sheets #' + s.sheets.join(', #') + '</button>');
  }
  return chips.length ? '<div class="th-src-bar" aria-label="Sources merged into this chapter"><span class="th-src-lbl">Sources merged:</span>' + chips.join('') + '</div>' : '';
}

function renderTheoryChecks(bookId, ch) {
  if (!ch.checks?.length) return '';
  return '<section class="box stack space th-checks"><h3>' + I('practice', 16) + ' Self-Check MCQs (' + ch.checks.length + ')</h3>' +
    ch.checks.map((q, qi) => {
      const key = bookId + ':' + ch.id + ':' + qi;
      const chosen = theoryCheckState[key];
      const revealed = chosen !== undefined;
      return '<div class="th-q">' +
        '<p class="th-q-text"><b>Q' + (qi + 1) + '.</b> ' + theoryInline(q.q) + '</p>' +
        '<div class="opts">' +
        q.opts.map((opt, oi) => {
          const cls = revealed ? (oi === q.ans ? 'yes' : oi === chosen ? 'no' : '') : '';
          return '<button type="button" class="opt ' + cls + '" ' + (revealed ? 'disabled' : 'data-do="th-ans:' + esc(bookId) + ':' + esc(ch.id) + ':' + qi + ':' + oi + '"') + '>' +
            '<span>' + String.fromCharCode(65 + oi) + '</span><span class="grow">' + esc(opt) + '</span>' +
            (revealed && oi === q.ans ? I('tick', 17) : revealed && oi === chosen ? I('close', 17) : '') +
          '</button>';
        }).join('') +
        '</div>' +
        (revealed ? '<p class="th-why ' + (chosen === q.ans ? 'ok' : 'err') + '"><b>' + (chosen === q.ans ? 'Correct · ' : 'Answer: ' + String.fromCharCode(65 + q.ans) + ' · ') + '</b>' + theoryInline(q.why) + '</p>' : '') +
      '</div>';
    }).join('') + '</section>';
}

function theoryChapterView(slug, chId) {
  const book = theoryBook(slug) || theoryBook('polity');
  if (!book) return theoryView('polity');
  const idx = book.chapters.findIndex(c => c.id === chId);
  const ch = idx >= 0 ? book.chapters[idx] : book.chapters[0];
  const prev = idx > 0 ? book.chapters[idx - 1] : null;
  const next = idx < book.chapters.length - 1 ? book.chapters[idx + 1] : null;
  const key = book.id + ':' + ch.id;
  const read = !!st.theoryRead?.[key];
  const sIdx = Number.isInteger(book.subjectIndex) ? book.subjectIndex : 0;

  return '<article class="lesson theory-article" data-sub="' + sIdx + '">' +
    '<div class="between">' + before('All ' + book.chapters.length + ' chapters', 'go:theory/' + book.id) +
      '<div class="row" style="margin-top:-10px">' + btn('Aa', 'size', '', 'link') +
        '<button type="button" class="pill ' + (read ? 'th-read-on' : '') + '" data-do="th-read:' + esc(book.id) + ':' + esc(ch.id) + '">' + (read ? I('tick', 13) + ' Read' : 'Mark read') + '</button>' +
      '</div>' +
    '</div>' +
    '<div class="eyebrow" style="color:var(--pack-fg,var(--green))">Chapter ' + esc(ch.num) + ' · ' + esc(ch.weightage || 'SSC CGL Core') + ' · ' + (ch.readMin || 10) + ' min read</div>' +
    '<h1>' + esc(ch.title) + '</h1>' +
    '<p class="muted" style="margin-top:4px;line-height:1.5">' + esc(ch.tagline) + '</p>' +
    renderTheorySourceChips(book, ch) +
    '<div class="tip pack-callout space" data-sub="' + sIdx + '">' +
      '<div class="eyebrow">' + I('bulb', 14) + 'The Big Idea</div>' +
      '<p class="lead" style="margin-top:6px;color:var(--ink)">' + theoryInline(ch.bigIdea) + '</p>' +
      (ch.anchors?.length ? '<div class="th-anchors">' + ch.anchors.map(a => '<span class="pill">' + esc(a) + '</span>').join('') + '</div>' : '') +
    '</div>' +
    '<details class="th-toc space"><summary>Jump to section (' + ch.sections.length + ')</summary><div class="th-toc-links">' +
      ch.sections.map(s => '<button type="button" class="th-toc-btn" data-do="th-jump:' + esc(s.id) + '">' + esc(s.heading) + '</button>').join('') +
      (ch.traps?.length ? '<button type="button" class="th-toc-btn" data-do="th-jump:th-traps">Exam Traps &amp; Confusions</button>' : '') +
      (ch.factsChecklist?.length ? '<button type="button" class="th-toc-btn" data-do="th-jump:th-checklist">Fact-Retention Checklist</button>' : '') +
      (ch.checks?.length ? '<button type="button" class="th-toc-btn" data-do="th-jump:th-checks">Self-Check MCQs</button>' : '') +
    '</div></details>' +
    '<div class="th-body">' +
      ch.sections.map(s =>
        '<section class="th-sec" id="th-sec-' + esc(s.id) + '">' +
          '<h2 class="th-h2">' + esc(s.heading) + '</h2>' +
          s.blocks.map(b => renderTheoryBlock(b, '')).join('') +
        '</section>'
      ).join('') +
    '</div>' +
    (ch.traps?.length ? '<section class="th-callout th-trap space" id="th-sec-th-traps"><div class="th-callout-head">' + I('alert', 15) + '<span>Exam Traps &amp; Common Confusions</span></div><ul class="th-ul" style="margin-top:8px">' + ch.traps.map(t => '<li>' + theoryInline(t) + '</li>').join('') + '</ul></section>' : '') +
    (ch.factsChecklist?.length ? '<details class="th-check-card space" id="th-sec-th-checklist" open><summary>Fact-Retention Checklist (' + ch.factsChecklist.length + ' anchors)</summary><ul class="th-check-ul">' + ch.factsChecklist.map(f => '<li>' + theoryInline(f) + '</li>').join('') + '</ul></details>' : '') +
    '<div id="th-sec-th-checks">' + renderTheoryChecks(book.id, ch) + '</div>' +
    '<div class="box stack space"><div class="between wrap gap"><button type="button" class="primary" data-do="th-read:' + esc(book.id) + ':' + esc(ch.id) + '">' + (read ? I('tick', 15) + ' Marked Read' : 'Mark Chapter Read') + '</button>' +
      btn('Practice ' + esc(subjects[sIdx]), 'drill:' + sIdx, 'practice', 'secondary') + '</div></div>' +
    '<div class="th-pager space">' +
      (prev ? '<button type="button" class="secondary th-prev" data-do="go:theory/' + esc(book.id) + '/' + esc(prev.id) + '">' + I('left', 15) + '<span><small>Previous</small><b>' + esc(prev.num + '. ' + prev.title) + '</b></span></button>' : '<span></span>') +
      (next ? '<button type="button" class="secondary th-next" data-do="go:theory/' + esc(book.id) + '/' + esc(next.id) + '"><span><small>Next Chapter</small><b>' + esc(next.num + '. ' + next.title) + '</b></span>' + I('right', 15) + '</button>' : '') +
    '</div>' +
  '</article>';
}

function theoryAction(el, a, parts) {
  if (a === 'th-read') {
    const bookId = parts[1], chId = parts[2];
    const key = bookId + ':' + chId;
    st.theoryRead ||= {};
    if (st.theoryRead[key]) delete st.theoryRead[key]; else st.theoryRead[key] = day();
    save(); haptic(12);
    toast(st.theoryRead[key] ? 'Chapter marked read' : 'Marked unread');
    render(true);
    return true;
  }
  if (a === 'th-ans') {
    const bookId = parts[1], chId = parts[2], qi = Number(parts[3]), oi = Number(parts[4]);
    const key = bookId + ':' + chId + ':' + qi;
    theoryCheckState[key] = oi;
    haptic(8);
    const box = $('th-sec-th-checks');
    const book = theoryBook(bookId);
    const ch = book?.chapters.find(c => c.id === chId);
    if (box && ch) box.innerHTML = renderTheoryChecks(bookId, ch);
    return true;
  }
  if (a === 'th-jump') {
    const secId = parts[1];
    const target = $('th-sec-' + secId);
    if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    return true;
  }
  if (a === 'cleartheoryfilter') {
    theoryFilterText = '';
    const inp = $('theoryFilter');
    if (inp) { inp.value = ''; updateTheoryFilter(); inp.focus(); }
    return true;
  }
  return false;
}

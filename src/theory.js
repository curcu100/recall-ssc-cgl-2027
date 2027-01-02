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

function theoryPromoCard(book) {
  if (!book) return '';
  const done = book.chapters.filter(ch => st.theoryRead?.[book.id + ':' + ch.id]).length;
  const sub = book.subjectIndex;
  return row(esc(subjects[sub]), book.chapters.length + ' chapters' + (done ? ' · ' + done + ' read' : ''),
    'go:theory/' + book.id, pic(sub), 't' + sub);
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

  return before('Study library', 'go:subject/' + sIdx + '/library') +
    '<div class="eyebrow">Ultimate Theory</div>' + title(esc(subjects[sIdx]), doneCount + ' of ' + total + ' chapters read') +
    bar(doneCount, total) +
    vaultEntry(sIdx) +
    '<details class="fold space"><summary>About this textbook</summary><p>' + esc(book.subtitle) + '</p><p>' + esc(book.note) + '</p>' +
    '<p class="muted">' + totalTables + ' tables · ' + totalDg + ' diagrams · ' + totalMcq + ' MCQs · ' + Math.round(totalMin / 60) + ' hrs</p>' +
    '<div class="theory-src-grid space">' +
      (book.sources || []).map(sr => '<div class="theory-src-item"><b>' + esc(sr.label) + '</b><span>' + esc(sr.detail) + '</span></div>').join('') +
    '</div></details>' +
    '<div class="searchbar space">' + I('search', 18) +
      '<input id="theoryFilter" type="text" maxlength="80" autocomplete="off" aria-label="Filter chapters" placeholder="Find a chapter or topic" value="' + esc(theoryFilterText) + '">' +
      (theoryFilterText ? icon('close', 'cleartheoryfilter', 'Clear filter') : '') +
    '</div>' +
    '<div id="theoryList" class="box flat-list space">' + theoryChapterListHtml(book, theoryFilterText) + '</div>' +
    subjectActions(sIdx) +
    (deepNoteForSubject(sIdx) ? btn('Master Notes', 'go:notes/' + deepNoteForSubject(sIdx).id, 'layers', 'secondary wide') : '');
}

function theoryChapterListHtml(book, qRaw) {
  const q = (qRaw || '').trim().toLowerCase();
  const list = q ? book.chapters.filter(ch => JSON.stringify(ch).toLowerCase().includes(q)) : book.chapters;
  if (!list.length) return '<div class="box"><p class="muted">No theory chapters match “' + esc(qRaw) + '”.</p></div>';
  return list.map((ch, idx) => {
    const read = !!st.theoryRead?.[book.id + ':' + ch.id];
    return row(esc(ch.title), (ch.readMin || 10) + ' min' + (read ? ' · Read' : ''),
      'go:theory/' + book.id + '/' + ch.id, pictureGuides[book.subjectIndex] ?
        pictureGuides[book.subjectIndex].thumbnail(+ch.num, read ? I('tick', 14) : esc(ch.num)) : '<span class="badge ' + (read ? 'done' : '') + '">' +
      (read ? I('tick', 17) : esc(ch.num)) + '</span>', 'theory-ch-row');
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
  const fmtRange = arr => {
    const a = [...new Set(arr)].sort((x, y) => x - y);
    const out = [];
    for (let i = 0; i < a.length; ) {
      let j = i;
      while (j + 1 < a.length && a[j + 1] === a[j] + 1) j++;
      out.push(j > i ? a[i] + '–' + a[j] : String(a[i]));
      i = j + 1;
    }
    return out.join(', ');
  };
  if (s.b0?.length) {
    chips.push('<button type="button" class="th-src-chip" data-do="go:reader/0/' + s.b0[0] + '">' + I('book', 12) + 'GS Book p.' + fmtRange(s.b0) + '</button>');
  }
  const noteBooks = [['b4', 4, 'Polity Note'], ['b6', 6, 'Econ Note']];
  noteBooks.forEach(([key, idx, label]) => {
    if (s[key]?.length) {
      chips.push('<button type="button" class="th-src-chip" data-do="go:reader/' + idx + '/' + s[key][0] + '">' + I('note', 12) + label + ' p.' + fmtRange(s[key]) + '</button>');
    }
  });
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
      '<div class="row" style="margin-top:-10px">' + icon('vault','go:vault/theory/'+book.id+'/'+ch.id,'Open in Theory vault') + btn('Aa', 'size', '', 'link') +
        '<button type="button" class="pill ' + (read ? 'th-read-on' : '') + '" data-do="th-read:' + esc(book.id) + ':' + esc(ch.id) + '">' + (read ? I('tick', 13) + ' Read' : 'Mark read') + '</button>' +
      '</div>' +
    '</div>' +
    '<div class="eyebrow" style="color:var(--pack-fg,var(--green))">Chapter ' + esc(ch.num) + ' · ' + esc(ch.weightage || 'SSC CGL Core') + ' · ' + (ch.readMin || 10) + ' min read</div>' +
    '<h1>' + esc(ch.title) + '</h1>' +
    '<p class="muted" style="margin-top:4px;line-height:1.5">' + esc(ch.tagline) + '</p>' +
    (pictureGuides[book.subjectIndex]?.card(+ch.num) || '') +
    '<p class="lead space">' + theoryInline(ch.bigIdea) + '</p>' +
    '<details class="fold space"><summary>Key terms and sources</summary>' +
      (ch.anchors?.length ? '<div class="th-anchors">' + ch.anchors.map(a => '<span class="pill">' + esc(a) + '</span>').join('') + '</div>' : '') +
      renderTheorySourceChips(book, ch) + '</details>' +
    '<details class="th-toc space"><summary>Jump to section (' + ch.sections.length + ')</summary><div class="th-toc-links">' +
      ch.sections.map(s => '<button type="button" class="th-toc-btn" data-do="th-jump:' + esc(s.id) + '">' + esc(s.heading) + '</button>').join('') +
      (ch.traps?.length ? '<button type="button" class="th-toc-btn" data-do="th-jump:th-traps">Exam Traps &amp; Confusions</button>' : '') +
      (ch.factsChecklist?.length ? '<button type="button" class="th-toc-btn" data-do="th-jump:th-checklist">Fact-Retention Checklist</button>' : '') +
      (ch.checks?.length ? '<button type="button" class="th-toc-btn" data-do="th-jump:th-checks">Self-Check MCQs</button>' : '') +
    '</div></details>' +
    theoryContent(book,ch) +
    '<div class="box stack space"><div class="between wrap gap"><button type="button" class="primary" data-do="th-read:' + esc(book.id) + ':' + esc(ch.id) + '">' + (read ? I('tick', 15) + ' Marked Read' : 'Mark Chapter Read') + '</button>' +
      btn('Practice ' + esc(subjects[sIdx]), 'drill:' + sIdx, 'practice', 'secondary') + '</div></div>' +
    '<div class="th-pager space">' +
      (prev ? '<button type="button" class="secondary th-prev" data-do="go:theory/' + esc(book.id) + '/' + esc(prev.id) + '">' + I('left', 15) + '<span><small>Previous</small><b>' + esc(prev.num + '. ' + prev.title) + '</b></span></button>' : '<span></span>') +
      (next ? '<button type="button" class="secondary th-next" data-do="go:theory/' + esc(book.id) + '/' + esc(next.id) + '"><span><small>Next Chapter</small><b>' + esc(next.num + '. ' + next.title) + '</b></span>' + I('right', 15) + '</button>' : '') +
    '</div>' +
  '</article>';
}

function theoryContent(book,ch) {
  return '<div class="th-body">' +
      ch.sections.map(s =>
        '<section class="th-sec" id="th-sec-' + esc(s.id) + '">' +
          '<h2 class="th-h2">' + esc(s.heading) + '</h2>' +
          s.blocks.map(b => renderTheoryBlock(b, '')).join('') +
        '</section>'
      ).join('') +
    '</div>' +
    (ch.traps?.length ? '<section class="th-callout th-trap space" id="th-sec-th-traps"><div class="th-callout-head">' + I('alert', 15) + '<span>Exam Traps &amp; Common Confusions</span></div><ul class="th-ul" style="margin-top:8px">' + ch.traps.map(t => '<li>' + theoryInline(t) + '</li>').join('') + '</ul></section>' : '') +
    (ch.factsChecklist?.length ? '<details class="th-check-card space" id="th-sec-th-checklist" open><summary>Fact-Retention Checklist (' + ch.factsChecklist.length + ' anchors)</summary><ul class="th-check-ul">' + ch.factsChecklist.map(f => '<li>' + theoryInline(f) + '</li>').join('') + '</ul></details>' : '') +
    '<div id="th-sec-th-checks">' + renderTheoryChecks(book.id, ch) + '</div>' ;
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

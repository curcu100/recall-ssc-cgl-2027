// Modular Deep Notes Handbook engine (Polity 216-page PDF + every future subject PDF).
let noteCheckState = {};
let noteFilterText = '';
let noteExpandAll = true;

function deepNotePack(slug) {
  return (typeof deepNotes === 'object' && deepNotes) ? deepNotes[slug] : null;
}

function deepNotesForSubject(subjectIdx) {
  if (typeof deepNotes !== 'object' || !deepNotes) return [];
  return Object.values(deepNotes).filter(p => p.subjectIndex === subjectIdx);
}

function deepNoteForSubject(subjectIdx) {
  return deepNotesForSubject(subjectIdx)[0] || null;
}

function noteName(pack) {
  return pack.title.replace(/\s*·\s*Complete Master Notes$/i, '');
}

function notePromoCard(pack) {
  if (!pack) return '';
  const done = pack.chapters.filter(ch => st.noteRead?.[pack.id + ':' + ch.id]).length;
  const sub = pack.subjectIndex;
  return row(esc(noteName(pack)), pack.chapters.length + ' lectures' + (done ? ' · ' + done + ' read' : ''),
    'go:notes/' + pack.id, pic(sub), 't' + sub);
}

function notesView(slug) {
  const pack = deepNotePack(slug) || deepNotePack('polity');
  if (!pack) return before('Subjects', 'go:subjects') + title('Master Notes', 'No handbook packs loaded yet.');
  const sIdx = Number.isInteger(pack.subjectIndex) ? pack.subjectIndex : 0;
  const doneCount = pack.chapters.filter(ch => st.noteRead?.[pack.id + ':' + ch.id]).length;
  const totalPages = pack.chapters.reduce((n, ch) => n + (ch.fullPages?.length || 0), 0);
  const totalTables = pack.chapters.reduce((n, ch) => n + (ch.tables?.length || 0) + (ch.fullPages || []).reduce((m, pg) => m + (pg.tables?.length || 0), 0), 0);
  const totalDiagrams = new Set(pack.chapters.flatMap(ch => [...(ch.diagrams || []), ...(ch.fullPages || []).flatMap(pg => pg.diagrams || [])])).size;
  const totalFigs = pack.chapters.reduce((n, ch) => n + (ch.fullPages || []).reduce((m, pg) => m + (pg.figures?.length || 0), 0), 0);
  if (totalFigs > 0) ensureSciFigs();
  const visCount = totalDiagrams + totalFigs;
  return before('Study library', 'go:subject/' + sIdx + '/library') +
    '<div class="eyebrow">Master Notes</div>' + title(esc(noteName(pack)), doneCount + ' of ' + pack.chapters.length + ' lectures read') +
    bar(doneCount, pack.chapters.length) +
    '<details class="fold space"><summary>About these notes</summary><p>' + esc(pack.subtitle) + '</p><p>' + esc(pack.note) + '</p>' +
    '<p class="muted">' + totalPages + ' pages · ' + totalTables + ' tables · ' + visCount + ' diagrams</p></details>' +
    '<div class="box flat-list section">' +
    pack.chapters.map((ch, idx) => {
      const read = !!st.noteRead?.[pack.id + ':' + ch.id];
      return row(esc(ch.title), esc(ch.pdfRange || ch.tag) + (read ? ' · Read' : ''),
        'go:note/' + pack.id + '/' + ch.id, pack.id === 'polity' ?
          polityVisuals.thumbnail(polityData.links.lectures[ch.id], read ? I('tick', 14) : esc(ch.num)) : '<span class="badge ' + (read ? 'done' : '') + '">' +
        (read ? I('tick', 17) : esc(ch.num || pad(idx + 1))) + '</span>');
    }).join('') +
    '</div>' +
    subjectActions(sIdx);
}

function renderNoteTable(tbl, q = '', customFmt = null) {
  const rowCount = tbl.rows ? tbl.rows.length : 0;
  const colCount = tbl.headers ? tbl.headers.length : 0;
  const isTwo = colCount === 2;
  const isThree = colCount === 3;
  const isIdx = /^(#|no\.?|s\.?\s?no\.?)$/i.test(String(tbl.headers?.[0] || '').trim());
  const cardCls = 'tbl-card' + (isTwo ? ' cols-2' : '');
  const tblCls = 'note-table' + (isTwo ? ' cols-2' : isThree ? ' cols-3' : '') + (isIdx ? ' has-idx' : '');
  const qStr = (typeof q === 'string') ? q : '';
  const fmt = customFmt ? customFmt : (s => qStr ? highlight(s, qStr) : esc(s));
  const head = tbl.caption
    ? '<div class="tbl-head between"><span class="tbl-title">' + fmt(tbl.caption) + '</span><span class="tbl-rows tnum">' + rowCount + ' rows</span></div>'
    : '';
  return '<div class="' + cardCls + '">' + head +
    '<div class="table-wrap" role="region" tabindex="0" aria-label="' + esc(tbl.caption || 'Comparison table') + '">' +
    '<table class="' + tblCls + '">' +
    '<thead><tr>' + tbl.headers.map(h => '<th>' + fmt(h) + '</th>').join('') + '</tr></thead>' +
    '<tbody>' + tbl.rows.map(r => '<tr>' + r.map(cell => '<td>' + fmt(cell) + '</td>').join('') + '</tr>').join('') + '</tbody>' +
    '</table></div>' +
    (isTwo ? '' : '<div class="table-hint">Swipe table ↔ (first column pinned)</div>') + '</div>';
}

function parseKvLine(line) {
  const clean = line.replace(/^[•▸◦◆\-–*]\s*/, '').trim();
  if (!clean || clean.length < 5 || /^https?:/i.test(clean)) return null;
  let depth = 0;
  let splitIdx = -1, sepLen = 0;
  for (let i = 0; i < Math.min(clean.length, 64); i++) {
    const ch = clean[i];
    if (ch === '(') depth++;
    else if (ch === ')') depth = Math.max(0, depth - 1);
    else if (depth === 0 && i >= 2) {
      const rest = clean.slice(i);
      const sm = rest.match(/^\s*(?::-|:|—|–)\s+/);
      if (sm) { splitIdx = i; sepLen = sm[0].length; break; }
    }
  }
  if (splitIdx < 2) return null;
  const key = clean.slice(0, splitIdx).trim();
  const val = clean.slice(splitIdx + sepLen).trim();
  if (!key || val.length < 2 || key.length > 60 || /^https?$/i.test(key) || key.split(/\s+/).length > 8 || !/[A-Za-z0-9]/.test(key)) return null;
  if (!/^[A-Za-z0-9()\/.,&'’\-\s°₹%—–:]+$/.test(key)) return null;
  return [key, val];
}

function formatPdfLine(line, q) {
  const isBullet = /^[•▸◦◆\-–*]\s*/.test(line);
  const clean = isBullet ? line.replace(/^[•▸◦◆\-–*]\s*/, '') : line;
  const isHead = !isBullet && clean.length < 78 && (
    /^Article[\s-]*\d+/i.test(clean) ||
    /^Part\s+[IVX]+/i.test(clean) ||
    /^Schedule\s+\d+/i.test(clean) ||
    /^[A-Z0-9\s\-&(),\/:]{4,64}$/.test(clean) ||
    clean.endsWith(':')
  );
  const html = q ? highlight(clean, q) : esc(clean);
  if (isHead) return '<h4 class="pdf-head">' + html + '</h4>';
  if (isBullet) return '<li class="pdf-li">' + html + '</li>';
  return '<p class="pdf-p">' + html + '</p>';
}

function formatPdfLinesStructured(lines, q) {
  const out = [];
  let i = 0;
  let inList = false;
  const closeList = () => { if (inList) { out.push('</ul>'); inList = false; } };
  while (i < lines.length) {
    const kvRun = [];
    let j = i;
    while (j < lines.length) {
      const kv = parseKvLine(lines[j]);
      if (!kv) break;
      kvRun.push(kv);
      j++;
    }
    if (kvRun.length >= 2) {
      closeList();
      const fmt = s => q ? highlight(s, q) : esc(s);
      out.push('<div class="tbl-card pdf-kv-card"><table class="note-table kv-table"><tbody>' +
        kvRun.map(([k, v]) => '<tr><td>' + fmt(k) + '</td><td>' + fmt(v) + '</td></tr>').join('') +
        '</tbody></table></div>');
      i = j;
      continue;
    }
    const l = lines[i];
    const isB = /^[•▸◦◆\-–*]\s*/.test(l);
    if (isB && !inList) { out.push('<ul class="pdf-ul">'); inList = true; }
    if (!isB && inList) { closeList(); }
    out.push(formatPdfLine(l, q));
    i++;
  }
  closeList();
  return out.join('');
}

let sciFigsPromise = null;
function ensureSciFigs() {
  if (typeof inlineFigures !== 'undefined' && Object.keys(inlineFigures).some(k => k.startsWith('sci-'))) return Promise.resolve();
  if (window.RECALL_SCI_FIGS) return Promise.resolve();
  if (sciFigsPromise) return sciFigsPromise;
  sciFigsPromise = new Promise(resolve => {
    const sc = document.createElement('script');
    sc.src = './data/sci-figs.js';
    sc.onload = () => {
      document.querySelectorAll('img[data-scifig]').forEach(img => {
        const uri = window.RECALL_SCI_FIGS?.[img.dataset.scifig];
        if (uri) { img.src = uri; img.removeAttribute('data-scifig'); }
      });
      resolve();
    };
    sc.onerror = () => { sciFigsPromise = null; resolve(); };
    document.head.appendChild(sc);
  });
  return sciFigsPromise;
}

function noteFigSrc(name) {
  if (typeof inlineFigures !== 'undefined' && inlineFigures[name]) return inlineFigures[name];
  if (window.RECALL_SCI_FIGS && window.RECALL_SCI_FIGS[name]) return window.RECALL_SCI_FIGS[name];
  return '';
}

function filterPageItems(pages, q) {
  const ql = q.toLowerCase();
  if (!ql) return pages;
  return pages.map(pg => {
    const lines = (pg.lines || []).filter(l => l.toLowerCase().includes(ql));
    const tables = (pg.tables || []).filter(t =>
      (t.caption || '').toLowerCase().includes(ql) ||
      (t.headers || []).some(h => String(h).toLowerCase().includes(ql)) ||
      (t.rows || []).some(r => r.some(c => String(c).toLowerCase().includes(ql)))
    );
    const figures = (pg.figures || []).filter(f =>
      (f.caption || '').toLowerCase().includes(ql) ||
      (f.alt || '').toLowerCase().includes(ql)
    );
    return (lines.length || tables.length || figures.length) ? { p: pg.p, lines, tables, diagrams: [], figures } : null;
  }).filter(Boolean);
}

function renderPageCardsHtml(filtered, q) {
  if (!filtered.length) return '<div class="box"><p class="muted fine">No lines, tables or diagrams match “' + esc(q) + '” in this lecture.</p></div>';
  if (filtered.some(pg => pg.figures?.length)) ensureSciFigs();
  return filtered.map((pg, idx) => {
    const tCount = pg.tables?.length || 0;
    const dCount = (pg.diagrams?.length || 0) + (pg.figures?.length || 0);
    const isOpen = noteExpandAll || !!q || idx === 0 || tCount > 0 || dCount > 0;
    const autoKv = !tCount && (pg.lines || []).filter(l => !!parseKvLine(l)).length >= 2;
    const tblBadge = tCount
      ? ' · <span class="pg-tbl-pill">' + tCount + ' table' + (tCount > 1 ? 's' : '') + '</span>'
      : (autoKv ? ' · <span class="pg-tbl-pill subtle">table</span>' : '');
    const dgBadge = dCount ? ' · <span class="pg-tbl-pill">' + (dCount > 1 ? dCount + ' diagrams' : 'diagram') + '</span>' : '';
    const dgsHtml = (pg.diagrams || []).length && typeof renderDiagram === 'function'
      ? pg.diagrams.map(renderDiagram).join('')
      : '';
    const figsHtml = (pg.figures || []).map(f => {
      const src = noteFigSrc(f.file);
      const srcAttr = src ? 'src="' + src + '"' : 'data-scifig="' + esc(f.file) + '" src="data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7"';
      const capHtml = f.caption ? '<figcaption>' + (q ? highlight(f.caption, q) : esc(f.caption)) + '</figcaption>' : '';
      return '<figure class="sci-fig"><button type="button" class="sci-fig-btn" data-do="scifig:' + esc(f.file) + '" aria-label="Enlarge diagram' + (f.caption ? ': ' + esc(f.caption) : '') + '"><img ' + srcAttr + ' alt="' + esc(f.alt || f.caption || 'Science diagram') + '" loading="lazy"></button>' + capHtml + '</figure>';
    }).join('');
    const tablesHtml = (pg.tables || []).map(t => renderNoteTable(t, q)).join('');
    const linesHtml = (pg.lines || []).length ? formatPdfLinesStructured(pg.lines, q) : '';
    const lnLen = pg.lines?.length || 0;
    const lnLabel = lnLen ? ' <small>· ' + lnLen + ' line' + (lnLen === 1 ? '' : 's') + '</small>' : '';
    return '<details class="pdf-page-card" ' + (isOpen ? 'open' : '') + '>' +
      '<summary><span>PDF Page ' + pg.p + lnLabel + tblBadge + dgBadge + '</span>' + I('right', 15) + '</summary>' +
      '<div class="pdf-body">' + dgsHtml + figsHtml + tablesHtml + linesHtml + '</div></details>';
  }).join('');
}

function renderPdfPages(ch) {
  const pages = ch.fullPages || [];
  if (!pages.length) return '';
  const q = noteFilterText.trim();
  const filtered = filterPageItems(pages, q);
  const totalPgTbls = pages.reduce((n, pg) => n + (pg.tables?.length || 0), 0);
  return '<section class="section" id="pdfPagesSection">' +
    '<div class="between wrap gap"><h3 class="subhead" style="margin:0">Page-by-Page Notes (' + pages.length + ' pages' + (totalPgTbls ? ' · ' + totalPgTbls + ' tables' : '') + ')</h3>' +
    btn(noteExpandAll ? 'Collapse all' : 'Expand all', 'toggleexpandpdf', '', 'link') + '</div>' +
    '<p class="muted fine" style="margin:4px 0 10px">Watermark-free PDF pages with reconstructed tables &amp; structured Key–Value grids on every page.</p>' +
    '<div class="searchbar" style="margin-bottom:12px">' + I('search', 18) +
      '<input id="pdfFilter" type="search" maxlength="60" placeholder="Search inside this lecture…" value="' + esc(noteFilterText) + '" aria-label="Filter lines in lecture">' +
      (q ? icon('close', 'clearpdffilter', 'Clear filter') : '') + '</div>' +
    '<div class="stack" id="pdfPagesList">' + renderPageCardsHtml(filtered, q) + '</div></section>';
}

function updatePdfFilter() {
  const ch = view==='vault' ? theoryVault.active().ch : deepNotePack(slugArg)?.chapters.find(c => c.id === chapterSlug);
  const el = $('pdfPagesList');
  if (!ch || !el) return;
  const q = noteFilterText.trim();
  const filtered = filterPageItems(ch.fullPages || [], q);
  el.innerHTML = renderPageCardsHtml(filtered, q);
}

function noteChapterView(slug, chId, inVault = false) {
  const pack = deepNotePack(slug);
  if (!pack) return notesView('polity');
  const idx = pack.chapters.findIndex(c => c.id === chId);
  if (idx < 0) return notesView(slug);
  const ch = pack.chapters[idx];
  const readKey = pack.id + ':' + ch.id;
  const isRead = !!st.noteRead?.[readKey];
  const prev = pack.chapters[idx - 1], next = pack.chapters[idx + 1];

  const diagramsHtml = (ch.diagrams || []).length && typeof renderDiagram === 'function'
    ? '<section class="section" id="secVisual"><h3 class="subhead" style="margin-top:0">Visual diagram' + (ch.diagrams.length > 1 ? 's' : '') + '</h3><div class="stack">' +
      ch.diagrams.map(renderDiagram).join('') + '</div></section>'
    : '';

  const tablesHtml = (ch.tables || []).length
    ? '<section class="section" id="secTables"><h3 class="subhead" style="margin-top:0">Quick-recall table' + (ch.tables.length > 1 ? 's' : '') + ' (' + ch.tables.length + ')</h3>' +
      ch.tables.map(t => renderNoteTable(t)).join('') + '</section>'
    : '';

  const checksHtml = (ch.checks || []).length ? (
    '<section class="section" id="secChecks"><h3 class="subhead" style="margin-top:0">Quick self-check</h3><div class="stack">' +
    ch.checks.map((ck, ci) => {
      const ckKey = readKey + ':' + ci;
      const picked = noteCheckState[ckKey];
      const revealed = picked !== undefined;
      return '<div class="inline-check"><h4>' + esc((ci + 1) + '. ' + ck.q) + '</h4>' +
        '<div class="opts">' + ck.opts.map((optText, oi) => {
          const cls = revealed ? (oi === ck.ans ? 'yes' : oi === picked ? 'no' : '') : '';
          return '<button type="button" class="opt ' + cls + '" ' + (revealed ? 'disabled' : 'data-do="notecheck:' + esc(ckKey) + ':' + oi + '"') + '>' +
            '<span>' + String.fromCharCode(65 + oi) + '</span><span class="grow">' + esc(optText) + '</span>' +
            (revealed && oi === ck.ans ? I('tick', 17) : revealed && oi === picked ? I('close', 17) : '') + '</button>';
        }).join('') + '</div>' +
        (revealed ? '<div class="feedback ' + (picked === ck.ans ? '' : 'err') + '"><strong>' + (picked === ck.ans ? 'Correct' : 'Watch this detail') + '</strong><p>' + esc(ck.why) + '</p></div>' : '') +
        '</div>';
    }).join('') + '</div></section>'
  ) : '';

  const jumps = [
    diagramsHtml ? ['Visual (' + ch.diagrams.length + ')', 'secVisual'] : null,
    tablesHtml ? ['Tables (' + ch.tables.length + ')', 'secTables'] : null,
    checksHtml ? ['MCQs (' + ch.checks.length + ')', 'secChecks'] : null,
    (ch.fullPages || []).length ? ['PDF (' + ch.fullPages.length + 'p)', 'pdfPagesSection'] : null
  ].filter(Boolean);
  const jumpBar = jumps.length
    ? '<nav class="jump-bar" aria-label="Jump to section">' + jumps.map(([lbl, sid]) => '<button type="button" data-do="jumpsec:' + sid + '">' + esc(lbl) + '</button>').join('') + '</nav>'
    : '';

  const content = (ch.mnemonic ? '<div class="memo"><span class="eyebrow">' + I('bolt', 15) + 'Memory cue</span><p>' + esc(ch.mnemonic) + '</p></div>' : '') +
    (ch.traps?.length ? '<div class="trap"><span class="eyebrow">' + I('alert', 15) + 'SSC CGL 2027 exam traps & updates</span><ul>' + ch.traps.map(t => '<li>' + esc(t) + '</li>').join('') + '</ul></div>' : '') +
    diagramsHtml +
    tablesHtml +
    checksHtml +
    renderPdfPages(ch) ;
  if (inVault) return content;

  return '<article class="lesson">' +
    '<div class="between">' + before(noteName(pack), 'go:notes/' + esc(pack.id)) + '<div class="row">' + icon('vault','go:vault/note/'+pack.id+'/'+ch.id,'Open in Theory vault') + btn('Aa', 'size', '', 'link') + '</div></div>' +
    '<div class="eyebrow">Lecture ' + esc(ch.num || pad(idx + 1)) + (ch.pdfRange ? ' · ' + esc(ch.pdfRange) : '') + '</div>' +
    '<h1>' + esc(ch.title) + '</h1>' +
    (pack.id === 'polity' ? polityVisuals.card(polityData.links.lectures[ch.id]) : '') +
    '<p class="lead">' + esc(ch.summary) + '</p>' +
    btn('Mind map', 'go:map/note/' + esc(pack.id) + '/' + esc(ch.id), 'mind', 'link') +
    jumpBar +
    content +
    '<div class="box stack section">' +
      btn(isRead ? 'Lecture marked as read' : 'Mark lecture as read', 'togglenote:' + esc(readKey), 'tick', isRead ? 'secondary wide' : 'primary wide') +
      '<div class="between wrap gap">' +
        (prev ? btn('Previous', 'go:note/' + esc(pack.id) + '/' + esc(prev.id), '', 'secondary') : '<span></span>') +
        (next ? btn('Next lecture', 'go:note/' + esc(pack.id) + '/' + esc(next.id), 'arrow', 'secondary') : btn('Back to handbook', 'go:notes/' + esc(pack.id), 'arrow', 'secondary')) +
      '</div>' +
    '</div>' +
  '</article>';
}

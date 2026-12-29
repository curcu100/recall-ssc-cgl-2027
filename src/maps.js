// Maps share the study data and permanent card IDs. Browsing never starts a lesson.
const mindMaps = (() => {
  let index, current, sheetIndex = 0, mode = 'study';
  let query = '', filter = '', scope = -1;
  const types = {chapter: 'Chapters', sheets: 'Sheets', note: 'Master Notes', lesson: 'Lessons'};

  function catalogue() {
    if (index) return index;
    index = [];
    guide.forEach(([book, part, chapters], p) => {
      const {subject, items} = chapterMaps[p];
      chapters.forEach(([title], j) => index.push({
        title, subject, group: (book ? 'Notes' : 'Theory') + ' · ' + part,
        kind: 'chapter', path: 'chapter/' + p + '-' + j, ...items[j], source: 'chapters/' + p
      }));
    });
    for (const pack of Object.values(deepNotes)) {
      for (const ch of pack.chapters) {
        const path = 'note/' + pack.id + '/' + ch.id;
        index.push({title: ch.title, subject: pack.subjectIndex, group: pack.title.split(' · ')[0],
          kind: 'note', path, source: path, ch});
      }
    }
    subjectIds.forEach((items, subject) => items.forEach(i => {
      const path = 'lesson/' + i;
      index.push({title: L[i].t, subject, group: L[i].g, kind: 'lesson', path, source: path,
        refs: [...packs[i], ...(lessonConcepts[i] || [])], lesson: L[i], lessonId: i});
    }));
    return index;
  }

  function comparison(table, page) {
    // A mnemonic letter can occur several times. Quiz the actual article,
    // state or schedule, and keep the letter beside its explanation.
    const h = table.headers;
    const mnemonic = ['Cue', 'Letter', 'Trick'].includes(h[0]);
    const original = h.map((_, i) => i);
    const order = [...original];
    if (mnemonic) [order[0], order[1]] = [1, 0];
    const grouped = h.length > 2 && (h[0] === 'Index' || h[1] === 'Rank');
    return {
      title: table.caption, page,
      context: h.length === 2 ? order.map(i => h[i]).join(' → ') : '',
      facts: table.rows.map(row => {
        const cols = mnemonic && row[1] === '—' ? original : order;
        const fields = grouped ? 2 : 1;
        const keys = cols.slice(0, fields);
        return {
          term: keys.map(i => row[i]).join(' · '),
          prompt: keys.map(i => h[i]).join(' · '),
          lines: cols.slice(fields).map(i => [h.length > 2 ? h[i] : '', row[i]])
        };
      })
    };
  }

  function branch(ref) {
    if (Array.isArray(ref)) return {term: ref[0], lines: [['', ref[1]]]};
    const {a, c, e, i} = all[ref];
    // Keep the reference year with a dated answer outside the original prompt.
    const qualifier = ({384: '2024–25', 552: '2022'})[i] || '';
    return {term: a, lines: [[qualifier, c]], extra: e, key: ref, lessonId: i};
  }

  function lessonSheet(id, refs, title) {
    const lesson = L[id];
    return {title, facts: refs.map(branch), intro: lesson.intro, hint: lesson.hint,
      example: examples[id], context: [lesson.given, lesson.q].filter(Boolean).join(' ')};
  }

  function resolve(entry) {
    if (entry.ch) {
      // The original lecture tables stay first so saved topic links keep working.
      const {tables, fullPages, summary, traps, mnemonic} = entry.ch;
      const sheets = tables.map(t => comparison(t));
      for (const page of fullPages)
        for (const table of page.tables || []) sheets.push(comparison(table, page.p));
      Object.assign(sheets[0], {intro: summary, traps, hint: mnemonic});
      return {...entry, sheets};
    }
    if (entry.lesson) return {...entry, sheets: [lessonSheet(entry.lessonId, entry.refs)]};
    const sheets = [{facts: entry.refs.map(branch)}];
    for (const {title, refs} of entry.topics) {
      if (title) {
        sheets.push({title, facts: refs.map(branch)});
        continue;
      }
      const id = all[refs[0]].i;
      sheets.push(lessonSheet(id, refs, L[id].t));
    }
    return {...entry, sheets};
  }

  function topicName(sheet) {
    return sheet.title || 'Overview';
  }

  function banner(subject) {
    const local = Number.isInteger(subject);
    const count = local ? catalogue().filter(e => e.subject === subject).length : countEntries();
    const description = local ? count + ' maps · Study or test yourself' :
      subjects.length + ' subjects · ' + count + ' chapters';
    return '<button type="button" class="mm-banner" data-do="go:maps' + (local ? '/' + subject : '') + '">' +
      '<svg viewBox="0 0 104 64" width="96" height="60" fill="none" aria-hidden="true">' +
      '<g stroke-width="2.4"><path stroke="#86dcb6" d="M53 32C32 32 43 10 19 10M53 32H12"/>' +
      '<path stroke="#ffad82" d="M53 32C32 32 43 54 19 54M53 32H92"/>' +
      '<path stroke="#99c6fa" d="M53 32C74 32 61 10 85 10M53 32C74 32 61 54 85 54"/></g>' +
      '<rect x="5" y="6" width="24" height="8" rx="4" fill="#86dcb6"/><circle cx="12" cy="32" r="5" fill="#86dcb6"/>' +
      '<rect x="75" y="6" width="24" height="8" rx="4" fill="#99c6fa"/><circle cx="92" cy="32" r="5" fill="#ffad82"/>' +
      '<rect x="5" y="50" width="24" height="8" rx="4" fill="#ffad82"/><rect x="75" y="50" width="24" height="8" rx="4" fill="#99c6fa"/>' +
      '<circle cx="52" cy="32" r="15" fill="#ffcf66" stroke="#0d382f" stroke-width="3"/>' +
      '<path d="m52 22 2.5 7.5L62 32l-7.5 2.5L52 42l-2.5-7.5L42 32l7.5-2.5Z" fill="#124438"/></svg>' +
      '<span class="grow"><b>Mind maps</b><small>' + description + '</small></span>' + I('right') + '</button>';
  }

  function library(subject = -1, kind = '') {
    if (scope !== subject || filter !== kind) query = '';
    scope = subject;
    filter = kind;
    const local = subject >= 0;
    const entries = catalogue().filter(e => !local || e.subject === subject);
    const tabs = Object.keys(types).filter(k => k === 'sheets' ? revisionSheets.has(subject) : entries.some(e => e.kind === k));
    return before(local ? 'All mind maps' : 'Subjects', local ? 'go:maps' : 'go:subjects') +
      title(local ? subjects[scope] : 'Mind maps', local ? entries.length + ' mind maps' :
        'Explore chapters, Master Notes and lessons across all ' + subjects.length + ' subjects.') +
      '<input type="search" id="mm-search" value="' + esc(query) + '" aria-label="Search mind maps" ' +
      'placeholder="Search maps by topic or fact" maxlength="85">' +
      (local && tabs.length > 1 ? '<nav class="mm-tabs" aria-label="Map collections"' + (query.trim() ? ' hidden' : '') + '>' +
        tabs.map(k => '<button type="button" data-do="go:maps/' + scope + '/' + k + '"' +
          (k === (filter || tabs[0]) ? ' aria-current="page"' : '') + '>' + types[k] + '</button>').join('') +
        '</nav>' : '') + '<div id="mm-results">' + results() + '</div>';
  }

  function results() {
    const q = query.trim().toLowerCase();
    const entries = catalogue().filter(e => scope < 0 || e.subject === scope);
    if (!q && scope < 0) {
      return revisionSheets.shelf() + '<div class="mm-subjects section">' + subjects.map((name, s) => {
        const items = entries.filter(e => e.subject === s);
        const counts = Object.keys(types).map(k => {
          const n = items.filter(e => e.kind === k).length;
          return n ? n + ' ' + types[k].toLowerCase() : '';
        }).filter(Boolean);
        return row(name, counts.join(' · '), 'go:maps/' + s, pic(s), 't' + s);
      }).join('') + '</div>';
    }
    if (!q && filter === 'sheets') return revisionSheets.list(scope, '');
    const selected = filter || entries[0].kind;
    const groups = new Map();
    let count = 0;
    for (const e of entries) {
      if (!q && e.kind !== selected) continue;
      let detail = '', suffix = '';
      if (q && ![e.title, e.group, subjects[e.subject]].some(s => s.toLowerCase().includes(q))) {
        const sheets = resolve(e).sheets;
        const matches = f => [f.term, ...f.lines.flat(), f.extra].join(' ').toLowerCase().includes(q);
        const n = sheets.findIndex(s => [s.title, s.context, s.intro, s.hint, ...(s.traps || []),
          ...(s.example || [])].join(' ').toLowerCase().includes(q) || s.facts.some(matches));
        if (n < 0) continue;
        if (n) suffix = '/' + n;
        detail = sheets[n].facts.find(matches)?.term || sheets[n].title || 'Study notes';
      } else if (e.topics?.length) {
        const total = e.refs.length + e.topics.reduce((n, topic) => n + topic.refs.length, 0);
        detail = 'Overview + ' + e.topics.length + (e.topics.length === 1 ? ' topic' : ' topics') +
          ' · ' + total + ' branches';
      }
      count++;
      const key = (q ? types[e.kind] + ' · ' : '') + e.group;
      if (!groups.has(key)) groups.set(key, []);
      groups.get(key).push(row(highlight(e.title, q), detail ? highlight(detail, q) : '',
        'go:map/' + e.path + suffix, 'mind'));
    }
    const sheetResults = q ? revisionSheets.list(scope, q) : '';
    const report = !q ? '' : '<p class="space muted fine" role="status">' +
      (count || sheetResults ? 'Matches across all collections' : 'No maps found. Try another topic or fact.') + '</p>';
    return report + sheetResults + [...groups].map(([label, rows]) =>
      '<h3 class="subhead">' + esc(label) + '</h3><div class="stack mm-list">' + rows.join('') + '</div>').join('');
  }

  function lines(f) {
    return f.lines.map(([label, value]) => '<span class="mm-line">' +
      (label ? '<strong>' + esc(label) + '</strong> ' : '') + esc(value) + '</span>').join('');
  }

  function reader(path) {
    if (path.startsWith('sheet/')) return revisionSheets.reader(path, query.trim()) || library();
    const parts = path.split('/');
    const tab = parts.length === (parts[0] === 'note' ? 4 : 3) ? Number(parts.pop()) : 0;
    const base = parts.join('/');
    const entry = catalogue().find(e => e.path === base);
    if (!entry) return library();
    current = resolve(entry);
    mode = 'study';
    sheetIndex = Number.isInteger(tab) && current.sheets[tab] ? tab : 0;
    const {subject, kind, sheets, group, source} = current;
    const peers = catalogue().filter(e => e.kind === kind && e.subject === subject);
    const at = peers.indexOf(entry);
    const jump = (where, label, glyph) => peers[where] ? icon(glyph, 'go:map/' + peers[where].path, label) : '';
    const sourceLabel = {lesson:'Open lesson', note:'Open lecture', chapter:'Chapter finder'}[kind];
    return '<article class="mm-reader">' +
      '<div class="between wrap mm-head">' + before(subjects[subject] + ' maps', 'go:maps/' + subject + '/' + kind) +
      '<div class="row">' + jump(at-1, 'Previous map', 'back') + '<small class="tnum">' +
      (at + 1) + ' / ' + peers.length + '</small>' + jump(at+1, 'Next map', 'arrow') + '</div></div>' +
      '<div class="between wrap mm-tools"><div class="mm-tabs" role="group" aria-label="Map display">' +
        ['topics', 'study', 'recall'].map(k => '<button type="button" data-do="mm-mode:' + k +
          '" aria-pressed="' + (mode === k) + '">' + k[0].toUpperCase() + k.slice(1) + '</button>').join('') +
      '</div>' + btn('.vmind', 'mm-save', 'download', 'link') + '</div>' +
      (sheets.length > 1 ? '<div class="mm-sheet">' + icon('back', 'mm-step:-1', 'Previous topic') +
        '<select id="mm-sheet" aria-label="Choose a topic">' + sheets.map((s,i) =>
        '<option value="' + i + '"' + (sheetIndex === i ? ' selected' : '') + '>' + (i+1) + ' / ' + sheets.length + ' · ' +
          esc(topicName(s)) + '</option>').join('') + '</select>' + icon('arrow', 'mm-step:1', 'Next topic') + '</div>' : '') +
      '<div id="mm-board">' + board() + '</div>' +
      '<div class="between wrap space">' + btn(sourceLabel, 'go:' + source, 'book', 'secondary') +
      '<div id="mm-practice">' + practise() + '</div></div>' +
      '<div id="mm-related">' + relatedTopics() + '</div>' +
      '<p class="fine muted space">' + esc(group) + ' · ' + esc(subjects[subject]) +
      (subject === 7 ? ' · Dated course material, not live updates.' : '') + '</p>' +
      '</article>';
  }

  function practise() {
    const sheet = current.sheets[sheetIndex];
    if (sheet.facts.some(f => f.key)) return btn('Practise facts', 'mm-quiz', 'practice');
    return mode === 'recall' ? '' : btn('Recall topic', 'mm-recall', 'practice');
  }

  function studyNotes(sheet) {
    if (mode !== 'study') return '';
    const info = sheet.intro ? '<details class="mm-info"><summary>Key idea' +
      (sheet.traps?.length ? ' and exam traps' : '') + '</summary><p>' + esc(sheet.intro) + '</p>' +
      (sheet.traps?.length ? '<ul>' + sheet.traps.map(t => '<li>' + esc(t) + '</li>').join('') + '</ul>' : '') +
      '</details>' : '';
    const worked = sheet.example ? '<div class="mm-info"><span class="eyebrow">Worked example</span><p>' +
      esc(sheet.example[0]) + '</p><details><summary>Show solution</summary><p>' + esc(sheet.example[1]) +
      '</p></details></div>' : '';
    return info + worked + (sheet.hint ? '<div class="memo"><span class="eyebrow">Memory cue</span><p>' +
      esc(sheet.hint) + '</p></div>' : '');
  }

  function relatedTopics() {
    if (mode === 'recall') return '';
    const links = current.kind === 'chapter' ? revisionSheets.related(current.path.slice(8)) : '';
    if (current.sheets.length < 2) return links;
    return links + '<h3 class="subhead">Explore this map</h3><div class="stack mm-list">' +
      current.sheets.map((s,i) => i === sheetIndex ? '' :
        row(esc(topicName(s)), s.facts.length + (s.facts.length === 1 ? ' branch' : ' branches') +
          (s.page ? ' · p. ' + s.page : ''), 'mm-jump:' + i, 'mind')).join('') + '</div>';
  }

  function board() {
    const sheet = current.sheets[sheetIndex];
    const recall = mode === 'recall';
    return '<div class="mm-help" role="status">' +
      (recall ? 'Name each branch, then tap to reveal. <b id="mm-count">0 / ' + sheet.facts.length + '</b>' :
       mode === 'topics' ? 'Tap a topic to unfold its facts.' : 'Tap a branch to see its source and details.') +
      '</div>' +
      '<section class="mm-canvas ' + mode + '" aria-label="Mind map" style="--rows:' + Math.ceil(sheet.facts.length / 2) + '">' +
        '<svg class="mm-edges" aria-hidden="true"></svg>' +
        '<div class="mm-root"><span>' + I('mind', 17) + ' ' + esc(current.kind === 'chapter' ? current.group : subjects[current.subject]) + '</span>' +
        '<h1>' + esc(current.title) + '</h1>' +
        (sheet.title || sheet.context ? '<p>' + esc([sheet.title, sheet.context].filter(Boolean).join(' · ')) + '</p>' : '') + '</div>' +
        sheet.facts.map((f, i) => '<button type="button" class="mm-node tone-' + (i % 6) +
          '" data-do="mm-node:' + i + '"' + (mode === 'study' ? '' : ' aria-expanded="false"') + '>' +
          '<span class="mm-term"' + (recall ? ' hidden' : '') + '>' + esc(f.term) + '</span>' +
          (recall ? '<span class="mm-mask">' + I('plus', 14) + esc(f.prompt || 'Reveal') + '</span>' : '') +
          '<span class="mm-meaning"' + (mode === 'topics' ? ' hidden' : '') + '>' + lines(f) + '</span></button>').join('') +
      '</section>' + studyNotes(sheet);
  }

  function openNode(el, i) {
    if (mode !== 'study') {
      const open = el.getAttribute('aria-expanded') !== 'true';
      el.setAttribute('aria-expanded', String(open));
      if (mode === 'topics') el.querySelector('.mm-meaning').hidden = !open;
      else {
        el.querySelector('.mm-mask').hidden = open;
        el.querySelector('.mm-term').hidden = !open;
        $('mm-count').textContent = main.querySelectorAll('.mm-node[aria-expanded=true]').length +
          ' / ' + current.sheets[sheetIndex].facts.length;
      }
      return;
    }
    const f = current.sheets[sheetIndex].facts[i];
    const lesson = L[f.lessonId];
    const from = lesson ? row(esc(lesson.t), 'Source lesson', 'go:lesson/' + f.lessonId, 'book') :
      current.ch ? row(esc(current.title), 'Master Notes · ' + esc(current.sheets[sheetIndex].page ?
        'p. ' + current.sheets[sheetIndex].page : current.ch.pdfRange), 'go:' + current.source, 'layers') :
      '<p class="muted fine">Supplementary fact · ' + esc(current.title) + '</p>';
    modal(esc(f.term), '<div class="stack">' +
      (lesson ? '<div class="between">' + esc(lesson.q) + bookmark(f.key) + '</div>' : '') +
      '<div class="lead">' + lines(f) + '</div>' + (f.extra ? '<p>' + esc(f.extra) + '</p>' : '') + from + '</div>');
  }

  // Measure HTML after wrapping. Connect real node centres in both orientations.
  function draw() {
    const canvas = main.querySelector('.mm-canvas');
    if (!canvas) return;
    const root = canvas.querySelector('.mm-root');
    const cx = root.offsetLeft + root.offsetWidth / 2;
    const bottom = root.offsetTop + root.offsetHeight;
    const cy = root.offsetTop + root.offsetHeight / 2;
    const vertical = root.offsetWidth > canvas.clientWidth / 2;
    const nodes = [...canvas.querySelectorAll('.mm-node')];
    const paths = nodes.map((button, i) => {
      const sign = i % 2 ? 1 : -1;
      const x = button.offsetLeft + (sign === 1 ? 0 : button.offsetWidth);
      const y = button.offsetTop + button.offsetHeight / 2;
      const start = cx + sign * root.offsetWidth / 2;
      const d = vertical
        ? 'M' + cx + ' ' + (y - 28) + ' Q' + cx + ' ' + y + ' ' + x + ' ' + y
        : 'M' + start + ' ' + cy + ' C' + (start + sign * 46) + ' ' + cy + ' ' + (x - sign * 46) + ' ' + y + ' ' + x + ' ' + y;
      return '<g class="tone-' + (i % 6) + '"><path d="' + d + '"/><circle cx="' + x + '" cy="' + y + '" r="4"/></g>';
    });
    if (vertical) {
      const last = nodes.at(-1);
      const end = last.offsetTop + last.offsetHeight / 2 - 28;
      paths.unshift('<path class="mm-trunk" d="M' + cx + ' ' + bottom + ' V' + end + '"/>');
    }
    canvas.querySelector('.mm-edges').innerHTML = paths.join('');
  }

  const observer = new ResizeObserver(draw);
  function connect() {
    observer.disconnect();
    if (view !== 'map') return;
    main.querySelectorAll('.mm-canvas,.mm-root,.mm-node').forEach(el => observer.observe(el));
  }

  function refresh() {
    $('mm-board').innerHTML = board();
    $('mm-practice').innerHTML = practise();
    $('mm-related').innerHTML = relatedTopics();
    connect();
  }

  function chooseTopic(i) {
    if (!current.sheets[i]) return;
    sheetIndex = i;
    $('mm-sheet').selectedIndex = i;
    const suffix = i ? '/' + i : '';
    history.replaceState(null, '', '#map/' + current.path + suffix);
    refresh();
  }

  function action(el, command, value) {
    const n = current.sheets.length;
    if (command === 'mm-step') chooseTopic((sheetIndex + Number(value) + n) % n);
    if (command === 'mm-jump') {
      chooseTopic(+value);
      $('mm-sheet').focus({preventScroll: true});
      main.querySelector('.mm-reader').scrollIntoView({block:'start'});
    }
    if (command === 'mm-mode') {
      mode = value;
      el.parentNode.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', String(b === el)));
      refresh();
    }
    if (command === 'mm-recall') {
      main.querySelector('[data-do="mm-mode:recall"]').click();
      main.querySelector('.mm-reader').scrollIntoView({block:'start'});
    }
    if (command === 'mm-node') openNode(el, +value);
    if (command === 'mm-quiz') {
      const sheet = current.sheets[sheetIndex];
      run(shuffle(sheet.facts.map(f => f.key).filter(Boolean)), sheet.title || current.title);
    }
    if (command === 'mm-save') {
      const link = document.createElement('a');
      link.href = URL.createObjectURL(exportVMind(current));
      const name = current.kind === 'chapter' ? current.group + ' - ' + current.title : current.title;
      link.download = name.replace(/[\\/:*?"<>|]/g, '-') + '.vmind';
      link.click();
      setTimeout(() => URL.revokeObjectURL(link.href), 30000);
    }
  }

  document.addEventListener('change', ev => {
    if (ev.target.id === 'mm-sheet') chooseTopic(ev.target.selectedIndex);
  });
  document.addEventListener('input', ev => {
    if (ev.target.id !== 'mm-search') return;
    query = ev.target.value;
    $('mm-results').innerHTML = results();
    main.querySelector('.mm-tabs')?.toggleAttribute('hidden', !!query.trim());
  });
  return {banner, reader, connect, action, catalogue, resolve,
    library: () => {
      const s = /^\d+$/.test(slugArg) && subjects[arg] ? arg : -1;
      if (chapterSlug === 'sheets' && revisionSheets.has(s)) return library(s, 'sheets');
      const kind = catalogue().some(e => e.subject === s && e.kind === chapterSlug) ? chapterSlug : '';
      return library(s, kind);
    }};
})();

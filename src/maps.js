// Maps share the study data and permanent card IDs. Browsing never starts a lesson.
const mindMaps = (() => {
  let index, current, sheetIndex = 0, mode = 'study';
  let activeGroup, tour;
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
    const sheets = [{facts: entry.refs.map(branch), intro: entry.intro, groups: entry.groups}];
    for (const {title, refs, history, grid} of entry.topics) {
      if (grid !== undefined) {
        // Derive both the clues and the answers from the same table the
        // student reads. The first cell in two comparison headers is blank.
        const block = sheetBooks.history.pages[history - 1].blocks[grid];
        const [headers, ...rows] = block.rows.map(row => row.map(cell =>
          cell.map(i => block.lines[i][3]).join(' ').replace(/([–-]) /g, '$1').replace(/ +/g, ' ')));
        if (!headers[0]) headers[0] = 'Aspect';
        sheets.push({...comparison({caption:title, headers, rows}, history), history});
        continue;
      }
      if (title) {
        sheets.push({title, facts: refs.map(branch), history, page:history});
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

  function library(subject = -1, kind = '') {
    if (scope !== subject || filter !== kind) query = '';
    scope = subject;
    filter = kind;
    const local = subject >= 0;
    const entries = catalogue().filter(e => !local || e.subject === subject);
    const tabs = Object.keys(types).filter(k => k === 'sheets' ? revisionSheets.has(subject) : entries.some(e => e.kind === k));
    return (local ? before('All mind maps', 'go:maps') + title(subjects[scope], 'Mind maps') :
      title('Mind maps') + collectionSwitch(null, 'maps')) +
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
      const start = '<button type="button" class="mm-start" data-do="go:map/chapter/6-5">' +
        economicsVisuals.image(6) + '<span><small>' + I('mind', 17) + ' Guided map · Economics</small>' +
        '<b>Can inflation slow while prices rise?</b><em>Explore inflation ' + I('arrow', 17) + '</em></span></button>';
      return start + revisionSheets.shelf() + '<h3 class="subhead">By subject</h3><div class="box flat-list mm-subjects">' + subjects.map((name, s) => {
        const items = entries.filter(e => e.subject === s);
        return row(name, items.length + ' maps', 'go:maps/' + s, pic(s), 't' + s);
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
        const n = sheets.findIndex(s => [s.title, s.context, s.intro, s.hint, ...(s.groups || []).map(g => g[0]), ...(s.traps || []),
          ...(s.example || [])].join(' ').toLowerCase().includes(q) || s.facts.some(matches));
        if (n < 0) continue;
        if (n) suffix = '/' + n;
        const hit = sheets[n];
        detail = hit.facts.find(matches)?.term || hit.groups?.find(g => g[0].toLowerCase().includes(q))?.[0]
          || hit.title || 'Study notes';
      } else if (e.topics?.length) {
        const total = e.refs.length + e.topics.reduce((n, topic) => n + (topic.count ?? topic.refs.length), 0);
        detail = 'Overview + ' + e.topics.length + (e.topics.length === 1 ? ' topic' : ' topics') +
          ' · ' + total + ' facts';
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
      '<h3 class="subhead">' + esc(label) + '</h3><div class="box flat-list mm-list">' + rows.join('') + '</div>').join('');
  }

  function lines(f) {
    return f.lines.map(([label, value]) => '<span class="mm-line">' +
      (label ? '<strong>' + esc(label) + '</strong> ' : '') + esc(value) + '</span>').join('');
  }

  function initialGroup(sheet) {
    if (!sheet.groups) return -1;
    const q = query.trim().toLowerCase();
    if (q) {
      const match = sheet.groups.findIndex(([name, ...ids]) => name.toLowerCase().includes(q) || ids.some(i => {
        const f = sheet.facts[i];
        return [f.term, ...f.lines.flat(), f.extra].join(' ').toLowerCase().includes(q);
      }));
      if (match >= 0) return match;
    }
    return matchMedia('(min-width: 880px)').matches ? -1 : 0;
  }

  function reader(path) {
    if (path.startsWith('sheet/')) return revisionSheets.reader(path, query.trim()) || library();
    const parts = path.split('/');
    const tab = parts.length === (parts[0] === 'note' ? 4 : 3) ? Number(parts.pop()) : 0;
    const base = parts.join('/');
    const entry = catalogue().find(e => e.path === base);
    if (!entry) return library();
    tour = null;
    current = resolve(entry);
    mode = 'study';
    sheetIndex = Number.isInteger(tab) && current.sheets[tab] ? tab : 0;
    const {subject, kind, sheets, group, source} = current;
    activeGroup = initialGroup(sheets[sheetIndex]);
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
    const info = sheet.traps?.length ? '<details class="mm-info"><summary>Check exam traps</summary><ul>' +
      sheet.traps.map(t => '<li>' + esc(t) + '</li>').join('') + '</ul></details>' : '';
    const worked = sheet.example ? '<div class="mm-info"><span class="eyebrow">Worked example</span><p>' +
      esc(sheet.example[0]) + '</p><details><summary>Show solution</summary><p>' + esc(sheet.example[1]) +
      '</p></details></div>' : '';
    return info + worked + (sheet.hint ? '<div class="memo"><span class="eyebrow">Memory cue</span><p>' +
      esc(sheet.hint) + '</p></div>' : '');
  }

  function relatedTopics() {
    if (mode === 'recall') return '';
    const links = current.kind === 'chapter' ? revisionSheets.related(current.path.slice(8), current.sheets[sheetIndex].history) : '';
    if (current.sheets.length < 2) return links;
    return links + '<h3 class="subhead">Explore this map</h3><div class="box flat-list mm-list">' +
      current.sheets.map((s,i) => i === sheetIndex ? '' :
        row(esc(topicName(s)), s.facts.length + (s.facts.length === 1 ? ' fact' : ' facts') +
          (s.page ? ' · p. ' + s.page : ''), 'mm-jump:' + i, 'mind')).join('') + '</div>';
  }

  function factNode(i, tone = i % 6) {
    const f = current.sheets[sheetIndex].facts[i];
    const recall = mode === 'recall';
    return '<button type="button" class="mm-node tone-' + tone + '" data-do="mm-node:' + i + '"' +
      (mode === 'study' ? '' : ' aria-expanded="false"') + '>' +
      '<span class="mm-term"' + (recall ? ' hidden' : '') + '>' + esc(f.term) + '</span>' +
      (recall ? '<span class="mm-mask">' + I('plus', 14) + esc(f.prompt || 'Reveal') + '</span>' : '') +
      '<span class="mm-meaning"' + (mode === 'topics' ? ' hidden' : '') + '>' + lines(f) + '</span>' +
      (mode === 'study' ? I('right', 15) : '') + '</button>';
  }

  function groupTree(groups) {
    return groups.map(([title, ...ids], i) => {
      const selected = activeGroup === i;
      const show = selected || activeGroup < 0;
      return '<button class="mm-group tone-' + i + '" type="button" data-do="mm-group:' + i +
        '" aria-pressed="' + selected + '" aria-controls="mm-cluster-' + i + '" style="--col:' + (i+1) + '">' +
        '<span>' + pad(i+1) + '</span>' + esc(title) + '</button>' +
        '<div class="mm-cluster tone-' + i + '" id="mm-cluster-' + i + '" style="--col:' + (i+1) + '"' +
        (show ? '' : ' hidden') + '>' + ids.map(id => factNode(id, i)).join('') + '</div>';
    }).join('');
  }

  function board() {
    const sheet = current.sheets[sheetIndex];
    const study = mode === 'study';
    const groups = study && sheet.groups;
    const label = current.kind === 'chapter' ? current.group : subjects[current.subject];
    const topic = [sheet.title, sheet.context].filter(Boolean).join(' · ');
    const full = activeGroup < 0;
    const next = groups && groups[activeGroup + 1];
    return (study ? '' : '<div class="mm-help" role="status">' +
      (mode === 'recall' ? 'Name each term, then tap to reveal. <b id="mm-count">0 / ' + sheet.facts.length + '</b>' :
       'Tap a topic to unfold its facts.') + '</div>') +
      '<section class="mm-canvas ' + mode + (groups ? ' grouped' + (full ? ' full' : '') : '') +
      '" aria-label="Mind map" style="--groups:' + (groups?.length || 0) +
      ';--rows:' + Math.ceil(sheet.facts.length / 2) + '">' +
        '<svg class="mm-edges" aria-hidden="true"></svg>' +
        '<div class="mm-root"><div class="mm-title">' + (study ? (pictureGuides[current.subject]?.mapArt(current) || vaultArt(current.subject)) : '') +
        '<span>' + I('mind', 17) + esc(label) + '</span><h1>' + esc(current.title) + '</h1></div>' +
        (topic ? '<p class="mm-topic">' + esc(topic) + '</p>' : '') +
        (study && sheet.intro ? '<p class="mm-intro">' + esc(sheet.intro) + '</p>' : '') +
        (study ? '<div class="mm-options">' + btn(tour && tour.at < tour.steps.length ? 'Resume guide' : 'Guide me', 'mm-start', 'arrow') +
          (mapLabs.forSheet(sheet) ? btn('Try it', 'mm-lab', 'bolt', 'link') : '') +
          (groups ? btn(full ? 'One branch' : 'Show all', 'mm-group:' + (full ? 0 : -1),
            full ? 'focus' : 'network', 'link') : '') + '</div>' : '') +
        '</div>' + (groups ? groupTree(groups) : sheet.facts.map((_, i) => factNode(i)).join('')) +
        (groups && !full ? '<div class="mm-end tone-' + activeGroup + '">' +
          btn(next ? 'Next · ' + esc(next[0]) : 'Try recall', next ? 'mm-next' : 'mm-recall', 'arrow', 'link') +
        '</div>' : '') +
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
    const source = current.sheets[sheetIndex].history;
    const from = source ? row('History · Sheet ' + source, esc(sheetBooks.history.pages[source-1].title),
      'go:map/sheet/history/' + source, 'layers') : lesson ? row(esc(lesson.t), 'Source lesson', 'go:lesson/' + f.lessonId, 'book') :
      current.ch ? row(esc(current.title), 'Master Notes · ' + esc(current.sheets[sheetIndex].page ?
        'p. ' + current.sheets[sheetIndex].page : current.ch.pdfRange), 'go:' + current.source, 'layers') :
      '<p class="muted fine">Supplementary fact · ' + esc(current.title) + '</p>';
    modal(esc(f.term), '<div class="stack mm-detail">' +
      (lesson ? '<div class="between">' + esc(lesson.q) + bookmark(f.key) + '</div>' : '') +
      '<div class="lead">' + lines(f) + '</div>' + (f.extra ? '<p>' + esc(f.extra) + '</p>' : '') +
      comparePicker(i) + from + '</div>');
  }

  // Keep both meanings in view while comparing dates, lookalike terms or table rows.
  function comparePicker(i) {
    const {facts, groups} = current.sheets[sheetIndex];
    if (facts.length < 2) return '';
    const options = ids => ids.filter(k => k !== i).map(k =>
      '<option value="' + k + '">' + esc(facts[k].term) + '</option>').join('');
    return '<div class="mm-compare"><select id="mm-pair" aria-label="Compare with another fact">' +
      '<option value="">Compare with…</option>' + (groups ? groups.map(([name, ...ids]) =>
        '<optgroup label="' + esc(name) + '">' + options(ids) + '</optgroup>').join('') :
        options(facts.map((_, k) => k))) + '</select><div id="mm-paired" aria-live="polite"></div></div>';
  }

  function factBox(f) {
    return '<div class="mm-box"><b>' + esc(f.term) + '</b>' + lines(f) +
      (f.extra ? '<p>' + esc(f.extra) + '</p>' : '') + '</div>';
  }

  // Only ask for a match if both the answer and clue are unique on this sheet.
  // No grades, streaks or scheduling data are touched by a walkthrough.
  function newTour() {
    const {facts, groups, title} = current.sheets[sheetIndex];
    const steps = [];
    const terms = facts.map(f => f.term.trim().toLowerCase());
    const clues = facts.map(f => f.lines.flat().join(' ').trim().toLowerCase());
    const unique = (list, i) => list[i] && list[i] !== '—' && list.indexOf(list[i]) === list.lastIndexOf(list[i]);
    function add(group, tone, ids) {
      ids.forEach(i => steps.push({group, tone, i}));
      const pool = shuffle(ids.filter(i => unique(terms, i) && unique(clues, i) &&
        !clues[i].includes(terms[i])));
      if (pool.length < 2) return;
      const choices = pool.slice(0, 3);
      steps.push({group, tone, i: choices[0], choices: shuffle(choices)});
    }
    if (groups) {
      for (let n = 0; n < groups.length; n++) {
        const tone = (Math.max(0, activeGroup) + n) % groups.length;
        const [name, ...ids] = groups[tone];
        add(name, tone, ids);
      }
    } else {
      const ids = facts.map((_, i) => i);
      // Spread long lecture tables evenly so the last round is never a lone row.
      const batches = Math.ceil(ids.length / 5);
      for (let n = 0; n < batches; n++) {
        const round = ids.splice(0, Math.ceil(ids.length / (batches - n)));
        add(title || current.title, n % 6, round);
      }
    }
    return {at: 0, steps};
  }

  function matchCheck(step, facts) {
    const {choices, i, picked} = step;
    const answered = picked !== undefined;
    const f = facts[i];
    const prompt = L[f.lessonId]?.q || (f.prompt ? 'Which entry matches this clue?' : 'Which term matches this clue?');
    return '<p class="mm-question">' + esc(prompt) + '</p><div class="mm-clue">' + lines(f) + '</div>' +
      '<div class="opts">' + choices.map((id, n) => {
        const verdict = !answered ? '' : id === i ? 'yes' : id === picked ? 'no' : '';
        return '<button class="opt ' + verdict + '" type="button" ' +
          (answered ? 'disabled' : 'data-do="mm-answer:' + id + '"') + '><span>' + 'ABC'[n] + '</span>' +
          '<span class="grow">' + esc(facts[id].term) + '</span>' +
          (verdict ? I(verdict === 'yes' ? 'tick' : 'close', 16) : '') + '</button>';
      }).join('') + '</div>' +
      (!answered ? '' : '<div class="mm-feedback" role="status"><b>' +
        (picked === i ? 'Correct' : 'The match is ' + esc(f.term)) + '</b>' +
        (f.extra ? '<p>' + esc(f.extra) + '</p>' : '') +
        (picked === i ? '' : factBox(facts[picked])) + '</div>');
  }

  function showTour() {
    const {steps, at} = tour;
    const sheet = current.sheets[sheetIndex];
    const step = steps[at];
    const start = main.querySelector('[data-do="mm-start"]');
    start.innerHTML = (step ? 'Resume guide' : 'Guide me') + I('arrow', 18);
    let body;
    if (!step) {
      const checks = steps.filter(s => s.choices);
      const missed = checks.filter(s => s.picked !== s.i);
      body = '<div class="mm-finish"><span>' + I('tick', 26) + '</span><h3>' + esc(sheet.title || current.title) +
        '</h3><p>' + sheet.facts.length + (sheet.facts.length === 1 ? ' fact explored' : ' facts explored') +
        (checks.length ? ' · ' + (checks.length - missed.length) + ' of ' + checks.length + ' matches correct' : '') +
        '</p></div>' + (sheet.hint ? '<p class="mm-cue">' + esc(sheet.hint) + '</p>' : '') +
        (missed.length ? btn('Retry missed matches', 'mm-retry', 'again', 'primary wide') :
          btn('Try recall', 'mm-recall', 'practice', 'primary wide')) +
        '<div class="between wrap">' + btn('Back to map', 'dismiss', 'mind', 'link') +
        btn('Start again', 'mm-restart', 'again', 'link') + '</div>';
    } else {
      const {i, choices, group, tone, picked} = step;
      const f = sheet.facts[i];
      const question = L[f.lessonId]?.q || sheet.context;
      const intro = L[f.lessonId]?.intro;
      body = '<div class="mm-tour tone-' + tone + '" tabindex="-1">' +
        '<div class="between"><b>' + esc(group) + '</b><small>' + (at+1) + ' / ' + steps.length + '</small></div>' +
        bar(at+1, steps.length, 'var(--tone)') +
        (L[f.lessonId]?.given ? '<p class="mm-cue">' + esc(L[f.lessonId].given) + '</p>' : '') +
        (choices ? matchCheck(step, sheet.facts) :
          (question ? '<p class="mm-question">' + esc(question) + '</p>' : '') +
          factBox(f) + (intro && intro !== sheet.intro && !f.extra ? '<p class="mm-cue">' + esc(intro) + '</p>' : '') +
          comparePicker(i)) +
        '<div class="between mm-controls">' + (at ? btn('Back', 'mm-back', '', 'secondary') : '<span></span>') +
        (choices && picked === undefined ? '<small>Choose a match</small>' :
          btn(at+1 === steps.length ? 'Finish' : steps[at+1].choices ? 'Quick check' :
          steps[at+1].group !== group ? 'Next branch' : 'Next', 'mm-forward', 'arrow')) +
        '</div></div>';
    }
    modal(step ? step.choices ? 'Quick check' : 'Guided map' : 'Guide complete',
      '<div class="mm-detail">' + body + '</div>');
    (dlg.querySelector('.mm-tour') || dlg.querySelector('button')).focus({preventScroll:true});
  }

  function drawTree(canvas, cx, bottom) {
    const buttons = [...canvas.querySelectorAll('.mm-group')];
    const stacked = canvas.classList.contains('full') && buttons[0].offsetWidth > canvas.clientWidth / 2;
    const paths = buttons.map((button, i) => {
      const left = button.offsetLeft;
      const top = button.offsetTop;
      const x = stacked ? left : left + button.offsetWidth/2;
      const y = stacked ? top + button.offsetHeight/2 : top;
      // On narrow screens the second row connects through the middle gap.
      const d = stacked
        ? 'M' + (left-15) + ' ' + (y-18) + ' Q' + (left-15) + ' ' + y + ' ' + x + ' ' + y
        : 'M' + cx + ' ' + bottom + ' V' + (y-29) + ' C' + cx + ' ' + (y-10) + ' ' + x + ' ' + (y-24) + ' ' + x + ' ' + y;
      return '<g class="tone-' + i + (activeGroup === i || activeGroup < 0 ? ' lit' : '') +
        '"><path pathLength="1" d="' + d + '"/><circle cx="' + x + '" cy="' + y + '" r="3.5"/></g>';
    });
    if (stacked) {
      const x = buttons[0].offsetLeft - 15;
      const last = buttons.at(-1);
      const end = last.offsetTop + last.offsetHeight / 2 - 18;
      paths.unshift('<path class="mm-trunk" d="M' + cx + ' ' + bottom + ' q0 15 -18 15 H' + (x+17) +
        ' q-17 0 -17 17 V' + end + '"/>');
    } else {
      buttons.forEach((button, i) => {
        const cluster = button.nextElementSibling;
        if (cluster.hidden) return;
        const sx = button.offsetLeft + button.offsetWidth/2;
        const sy = button.offsetTop + button.offsetHeight;
        const x = cluster.offsetLeft + 10;
        const y = cluster.offsetTop;
        const via = sy < buttons.at(-1).offsetTop
          ? ' Q' + sx + ' ' + (sy+15) + ' ' + cx + ' ' + (sy+15) + ' V' + (y-31) : '';
        const start = via ? cx : sx;
        paths.push('<g class="lit tone-' + i + '"><path pathLength="1" d="M' + sx + ' ' + sy + via +
          ' C' + start + ' ' + (y-9) + ' ' + x + ' ' + (y-26) + ' ' + x + ' ' + y + '"/></g>');
      });
    }
    canvas.querySelector('.mm-edges').innerHTML = paths.join('');
  }

  // Measure HTML after wrapping. Connect real node centres in both orientations.
  function draw() {
    const canvas = main.querySelector('.mm-canvas');
    if (!canvas) return;
    const root = canvas.querySelector('.mm-root');
    const cx = root.offsetLeft + root.offsetWidth / 2;
    const bottom = root.offsetTop + root.offsetHeight;
    if (canvas.classList.contains('grouped')) return drawTree(canvas, cx, bottom);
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
    main.querySelectorAll('.mm-canvas,.mm-root,.mm-group,.mm-cluster,.mm-node').forEach(el => observer.observe(el));
  }

  function refresh() {
    $('mm-board').innerHTML = board();
    $('mm-practice').innerHTML = practise();
    $('mm-related').innerHTML = relatedTopics();
    connect();
  }

  function chooseTopic(i) {
    if (!current.sheets[i]) return;
    tour = null;
    sheetIndex = i;
    activeGroup = initialGroup(current.sheets[i]);
    $('mm-sheet').selectedIndex = i;
    const suffix = i ? '/' + i : '';
    history.replaceState(null, '', '#map/' + current.path + suffix);
    refresh();
  }

  function action(el, command, value) {
    const n = current.sheets.length;
    if (command === 'mm-lab') mapLabs.open(current.sheets[sheetIndex]);
    if (command === 'mm-start' || command === 'mm-restart') {
      if (!tour || tour.at === tour.steps.length || command === 'mm-restart') tour = newTour();
      showTour();
    }
    if (command === 'mm-forward' || command === 'mm-back') {
      tour.at += command === 'mm-forward' ? 1 : -1;
      showTour();
    }
    if (command === 'mm-answer') {
      tour.steps[tour.at].picked = +value;
      showTour();
    }
    if (command === 'mm-retry') {
      const retry = tour.steps.filter(s => s.choices && s.picked !== s.i);
      // Revisit only these pairs. Keep the full fact count for the final summary.
      tour.steps = tour.steps.filter(s => !retry.includes(s));
      tour.at = tour.steps.length;
      for (const s of retry) tour.steps.push({...s, picked: undefined, choices: shuffle(s.choices)});
      showTour();
    }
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
      if (dlg.open) dlg.close();
      main.querySelector('[data-do="mm-mode:recall"]').click();
      main.querySelector('.mm-reader').scrollIntoView({block:'start'});
    }
    if (command === 'mm-group' || command === 'mm-next') {
      const next = command === 'mm-next';
      activeGroup = next ? activeGroup + 1 : +value;
      refresh();
      const target = main.querySelector(activeGroup < 0 ? '.mm-options [data-do^="mm-group:"]' : '.mm-group[aria-pressed=true]');
      target.focus({preventScroll:true});
      if (next || target.getBoundingClientRect().top < 70)
        target.scrollIntoView({block:'start'});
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
    if (ev.target.id === 'mm-pair') {
      const id = ev.target.value;
      $('mm-paired').innerHTML = id === '' ? '' : factBox(current.sheets[sheetIndex].facts[id]);
    }
    if (ev.target.id === 'mm-sheet') chooseTopic(ev.target.selectedIndex);
  });
  document.addEventListener('keydown', ev => {
    if (!dlg.open || !dlg.querySelector('.mm-tour') || ev.target.tagName === 'SELECT' ||
      ev.altKey || ev.metaKey || ev.ctrlKey) return;
    const selector = {ArrowRight:'[data-do="mm-forward"]', ArrowLeft:'[data-do="mm-back"]'}[ev.key];
    if (selector) {
      ev.preventDefault();
      dlg.querySelector(selector)?.click();
    }
  });
  document.addEventListener('input', ev => {
    if (ev.target.id !== 'mm-search') return;
    query = ev.target.value;
    $('mm-results').innerHTML = results();
    main.querySelector('.mm-tabs')?.toggleAttribute('hidden', !!query.trim());
  });
  return {reader, connect, action, catalogue, resolve,
    library: () => {
      const s = /^\d+$/.test(slugArg) && subjects[arg] ? arg : -1;
      if (chapterSlug === 'sheets' && revisionSheets.has(s)) return library(s, 'sheets');
      const kind = catalogue().some(e => e.subject === s && e.kind === chapterSlug) ? chapterSlug : '';
      return library(s, kind);
    }};
})();

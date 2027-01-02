"""Build script for Recall · SSC CGL 2027 — AMOLED Dark PWA (OnePlus Nord 5)."""
import base64
import hashlib
import json
import re
import shutil
import sys
import zipfile
from pathlib import Path

ROOT = Path(__file__).resolve().parent
SRC_ORIG = ROOT / 'base_data'
SRC = ROOT / 'src'
CACHE = ROOT / 'cache'
DIST = ROOT / 'dist'
DEEP = ROOT / 'deep_notes'

sys.path.insert(0, str(SRC_ORIG))
from expand_lists import extend  # noqa: E402
from assess import audit  # noqa: E402

def read(path: Path) -> str:
    return path.read_text(encoding='utf-8-sig')

def pack(data) -> str:
    return json.dumps(data, ensure_ascii=False, separators=(',', ':')).replace('<', '\\u003c')

def patch_books_idempotent(books, links):
    # Apply the two unpatched 61st Amendment corrections found in before-verification.zip
    repls = [
        (4, '18', '61st Amendment, 1989)', '61st Amendment Act, 1988, in force from 28 March 1989)'),
        (4, '33', '61st Constitutional Amendment, 1989: Multi-member system, voting age 18 years',
         'The 61st Amendment Act, 1988 reduced the voting age to 18 from 28 March 1989. It did not create a multi-member Election Commission.'),
    ]
    patched = 0
    for b, p, old, new in repls:
        s = books[b]['pages'][p]
        if old in s:
            books[b]['pages'][p] = s.replace(old, new, 1)
            patched += 1
    print(f'Patched unapplied book errata: {patched}')
    return books

def build_course_data():
    books = json.loads((CACHE / 'books.json').read_text(encoding='utf-8'))
    gnames = json.loads((CACHE / 'guide_names.json').read_text(encoding='utf-8'))

    links = dict(l.split('|', 1) for l in read(SRC_ORIG / 'links.txt').splitlines() if l)
    for file in sorted((SRC_ORIG / 'audit').glob('*links.txt')):
        for s in read(file).splitlines():
            if not s.strip():
                continue
            k, t, u = s.split('|')
            assert k not in links and u.startswith('http') and t, s
            links[k] = t + '|' + u

    patch_books_idempotent(books, links)

    lessons = []
    subjects = []
    for i, (file, name) in enumerate(zip(
        'polity history geo econ science static env current'.split(),
        ['Indian Polity', 'History', 'Geography', 'Economics', 'General Science', 'Static GK', 'Environment', 'Current Affairs']
    )):
        subjects.append(name)
        group = ''
        for chunk in re.split(r'\n\s*\n', read(SRC_ORIG / f'{file}.txt').strip()):
            lines = chunk.strip().splitlines()
            if lines[0].startswith('@'):
                group = lines.pop(0)[1:]
            title, intro, refs, ask = lines.pop(0).split('|')
            assert group and len(lines) >= 4, title
            facts = []
            for line in lines:
                a, clue = line.split('=', 1)
                q, _, why = clue.partition('~')
                assert q and a and a not in [r[0] for r in facts] and q not in [r[1] for r in facts], line
                facts.append([a, q, why])
            lessons.append(dict(s=i, g=group, t=title, intro=intro, r=refs, q=ask, f=facts))

    # Expand units/*.txt
    assert len(lessons) == 166
    keys = {str(i): i for i in range(166)}
    for i, l in enumerate(lessons):
        l['after'] = i
    for path in sorted((SRC_ORIG / 'units').glob('*.txt')):
        lines = [s.strip() for s in read(path).splitlines() if s.strip()]
        assert len(lines) % 2 == 0, path
        for h, r in zip(lines[::2], lines[1::2]):
            meta, title, intro, ask = h.split('|')
            a, key, refs = meta.split(' ', 2)
            given, _, ask = ask.rpartition('~')
            assert ask.strip() and ask.endswith('?'), key
            anchor = int(a)
            f = []
            for row in r.split('|'):
                ans, descr = row.split('=', 1)
                clue, _, why = descr.partition('~')
                f.append([ans, clue, why])
            assert len(f) >= 4, key
            keys[key] = len(lessons)
            lessons.append(dict(s=lessons[anchor]['s'], g=lessons[anchor]['g'], t=title, intro=intro, r=refs, q=ask, f=f, given=given, after=anchor))

    # Rebuild guide from chapters.txt + guide_names.json
    clines = [s.strip() for s in read(SRC_ORIG / 'chapters.txt').splitlines() if s.strip() and not s.startswith('#')]
    guide = []
    for line, (b, part, titles) in zip(clines, gnames):
        assigns = line.split()
        assert len(assigns) == len(titles), (part, len(assigns), len(titles))
        guide.append([b, part, [[t, [keys[k] for k in ref.split(',')]] for t, ref in zip(titles, assigns)]])

    extend(lessons, guide, books, links)

    # Apply 107th Amendment edits to frozen lessons 12, 215, 227, 430 (matches assess.py exactly)
    def edit(i, old, new, key):
        raw = json.dumps(lessons[i], ensure_ascii=False)
        assert old in raw, (i, old)
        lessons[i] = json.loads(raw.replace(old, new, 1))
        lessons[i]['r'] += ' @' + key
    for i in (12, 215):
        edit(i, 'Delhi and Puducherry', 'Delhi, Puducherry and Jammu and Kashmir', 'act107')
    edit(227,
         'The women’s reservation amendment provides for implementation after the specified census and delimitation steps.',
         'The 106th Amendment introduced women’s reservation. Under the 107th it takes effect after the first delimitation following that amendment.',
         'act107')
    assert lessons[430]['f'][2][0] == '550'
    lessons[430]['f'][2] = [
        '850',
        'Maximum elected strength of Lok Sabha under Article 81 after the 107th Amendment',
        '815 for states plus 35 for Union territories. The ceiling was 550 before 12 December 2026. Read the exam date carefully.'
    ]
    lessons[430]['r'] += ' @act107 @start107'

    # Corrected page links mapping (matches assess.py return dict)
    corrected = {
        '0/28': ['darp22'], '0/33': ['kej22'], '0/91': ['bwf22'], '0/302': ['zcball'],
        '0/335': ['constitution26'], '0/340': ['pAccession'], '0/347': ['act107'],
        '0/352': ['act107'], '0/358': ['act107'], '0/383': ['act107', 'start107'],
        '0/385': ['pRTI'], '0/393': ['constitution26'], '0/593': ['vr291'], '0/668': ['vr20'],
        '4/18': ['act107', 'zdates'], '4/26': ['act107'], '4/33': ['zdates'], '4/38': ['act107', 'start107']
    }

    checks = audit(lessons, links)
    glossary = [s.split('|') for s in read(SRC_ORIG / 'glossary.txt').splitlines() if s.strip()]
    examples = {}
    for s in read(SRC_ORIG / 'examples.txt').splitlines():
        if not s:
            continue
        i, q, a = s.split('|')
        examples[i] = [q, a]

    # Verify exact SHA-256 snapshots BEFORE appending new subject-PDF lessons!
    for n, expected in json.loads((SRC_ORIG / 'audit' / 'snapshots.json').read_text()):
        items = [lessons[:n], {k: v for k, v in examples.items() if int(k) < n}]
        raw = json.dumps(items, sort_keys=True, ensure_ascii=False, separators=(',', ':')).encode()
        got = hashlib.sha256(raw).hexdigest()
        assert got == expected, f'Snapshot {n} mismatch!'
        print(f'Verified snapshot {n}: OK')

    # Verify fresh shift counts
    for i, expected in enumerate([6, 5, 4, 13, 6, 12], 19):
        assert sum(bool(q[1]) for q in checks[i]['rows']) == expected
    print('Verified all 6 unseen shift scores: OK')

    # Append subject-PDF active-recall lessons cleanly in stable ID order (661+)
    pack_order = ['polity', 'economics', 'ancient_history', 'biology', 'physics', 'chemistry', 'static_gk']
    order_key = lambda p: (
        pack_order.index(p.name.replace('_extra_lessons.json', '').replace('.json', ''))
        if p.name.replace('_extra_lessons.json', '').replace('.json', '') in pack_order
        else len(pack_order),
        p.name
    )
    for ep in sorted(DEEP.glob('*_extra_lessons.json'), key=order_key):
        extras = json.loads(ep.read_text(encoding='utf-8'))
        for ex in extras:
            assert len(ex['f']) >= 4 and ex['q'].endswith('?'), ex['t']
            lessons.append(ex)
        print(f'Appended {len(extras)} extra lessons from {ep.name}')

    # Load all modular Deep Notes JSON packs in stable order
    deep_notes = {}
    for p in sorted(DEEP.glob('*.json'), key=order_key):
        if p.name.endswith('_extra_lessons.json'):
            continue
        d = json.loads(p.read_text(encoding='utf-8'))
        deep_notes[d['id']] = d
        print(f'Loaded Deep Notes pack: {d["id"]} ({len(d["chapters"])} chapters)')

    # Load all Ultimate Theory textbooks (theory/*.json)
    theory_dir = ROOT / 'theory'
    theory_books = {}
    if theory_dir.exists():
        for p in sorted(theory_dir.glob('*.json'), key=order_key):
            tb = json.loads(p.read_text(encoding='utf-8'))
            theory_books[tb['id']] = tb
            print(f'Loaded Ultimate Theory book: {tb["id"]} ({len(tb["chapters"])} chapters)')

    return subjects, lessons, links, guide, glossary, corrected, checks, examples, books, deep_notes, theory_books

def concept_pair(text):
    # Keep equations such as P = F/A inside the explanation.
    term, _, clue = text.partition(' = ')
    if not term.strip() or not clue.strip():
        raise ValueError(f'Incomplete map branch: {text}')
    return [term, clue]


def lesson_concepts(lessons):
    additions = {}
    for line in read(ROOT / 'map_lesson_topics.txt').splitlines():
        if not line.strip() or line.startswith('#'):
            continue
        key, *entries = line.split(' | ')
        i = int(key)
        if i in additions or not 0 <= i < len(lessons) or not entries:
            raise ValueError(f'Invalid lesson map: {line}')
        additions[i] = [concept_pair(entry) for entry in entries]
        labels = [fact[0].casefold() for fact in lessons[i]['f'] + additions[i]]
        if len(labels) != len(set(labels)):
            raise ValueError(f'Repeated term in lesson map {i}')
    return additions


def map_selection(title, selection, lessons, *, overview):
    if not re.fullmatch(r'[0-9]+(?::[0-9]+(?:,[0-9]+)*)?', selection):
        raise ValueError(f'{title}: invalid selection {selection}')
    key, _, indices = selection.partition(':')
    i = int(key)
    # Only a whole lesson sheet carries the givens for a numerical problem.
    if i >= len(lessons) or (lessons[i].get('given') and (overview or indices)):
        raise ValueError(f'{title}: unsuitable lesson {i}')
    facts = lessons[i]['f']
    for j in (map(int, indices.split(',')) if indices else range(len(facts))):
        if j >= len(facts) or not all(facts[j][:2]):
            raise ValueError(f'{title}: invalid fact {i}_{j}')
        yield f'{i}_{j}', facts[j][0]


def chapter_maps(guide, lessons, subjects):
    """Bind the chapter selections to existing card IDs without copying their text."""
    by_part = {'Polity': 0, 'Ancient History': 1, 'Medieval History': 1, 'Modern History': 1,
               'Physics': 4, 'Chemistry': 4, 'Biology': 4, 'Environment and Ecology': 6}
    rows = iter(line for line in read(ROOT / 'map_topics.txt').splitlines()
                if line.strip() and not line.startswith('#'))
    result = []
    for _, part, chapters in guide:
        subject = subjects.index(part) if part in subjects else by_part[part]
        items = []
        for title, _ in chapters:
            line = next(rows, '')
            if ' | ' not in line:
                raise ValueError(f'Missing map for {part} / {title}')
            core, _, deeper = line.partition(' | + ')
            name, selections, *extras = core.split(' | ')
            if title != name:
                raise ValueError(f'Expected map for {part} / {title}, found {name}')
            branches, labels = [], []
            for selection in selections.split():
                for ref, term in map_selection(title, selection, lessons, overview=True):
                    branches.append(ref)
                    labels.append(term.casefold())
            seen = set(branches)
            for extra in extras:
                pair = concept_pair(extra)
                branches.append(pair)
                labels.append(pair[0].casefold())
            if len(labels) < 8 or len(labels) != len(set(labels)):
                raise ValueError(f'{title}: missing or duplicate branches')
            topics = []
            # A chapter can add a dedicated comparison or worked example in
            # addition to related lessons. Only a lesson has graded card IDs.
            for group in deeper.split(' | + '):
                if ' | ' in group:
                    heading, *entries = group.split(' | ')
                    pairs = [concept_pair(item) for item in entries]
                    terms = [term.casefold() for term, _ in pairs]
                    if not heading or len(pairs) < 2 or len(set(terms)) != len(terms) or set(terms) & set(labels):
                        raise ValueError(f'{title}: missing or repeated topic terms {heading}')
                    topics.append({'title': heading, 'refs': pairs})
                    labels.extend(terms)
                    continue
                for selection in group.split():
                    refs = [ref for ref, _ in map_selection(title, selection, lessons, overview=False)
                            if ref not in seen]
                    if len(refs) < 2 or len(set(refs)) != len(refs):
                        raise ValueError(f'{title}: incomplete or repeated topic {selection}')
                    topics.append({'refs': refs})
                    seen.update(refs)
            if not topics:
                raise ValueError(f'{title}: expected at least one additional topic')
            items.append({'refs': branches, 'topics': topics})
        result.append({'subject': subject, 'items': items})
    if next(rows, None) is not None:
        raise ValueError('Extra chapters in map_topics.txt')
    return result


def add_map_guides(maps):
    # Resolve stable card IDs / supplementary terms to compact per-map indices.
    # Reordering the overview in map_topics.txt must never move a fact between groups.
    guides = {}

    def unique_entries(pairs):
        for key, value in pairs:
            if key in guides:
                raise ValueError(f'Duplicate map guide {key}')
            guides[key] = value

    for path in sorted((ROOT / 'map_guides').glob('*.json')):
        json.loads(read(path), object_pairs_hook=unique_entries)
    count = 0
    for p, part in enumerate(maps):
        for j, item in enumerate(part['items']):
            key = f'{p}-{j}'
            if key not in guides:
                raise ValueError(f'Missing map guide {key}')
            lead, groups = guides.pop(key)
            if not lead.strip() or not 2 <= len(groups) <= 4:
                raise ValueError(f'Invalid map guide {key}')
            refs = [r if isinstance(r, str) else r[0] for r in item['refs']]
            used = [ref for _, *members in groups for ref in members]
            labels = [group[0].strip().casefold() for group in groups if len(group) > 1]
            if (sorted(refs) != sorted(used) or len(set(used)) != len(refs)
                    or len(set(labels)) != len(groups) or '' in labels):
                raise ValueError(f'Check group labels and fact coverage in map guide {key}')
            item['intro'] = lead
            item['groups'] = [[label, *[refs.index(ref) for ref in members]] for label, *members in groups]
            count += len(groups)
    if guides:
        raise ValueError(f'Unknown map guides {list(guides)}')
    print(f'Verified {count} named branches in {sum(len(p["items"]) for p in maps)} chapter maps')


def history_topics(pages, index, maps):
    """Append guided topics without changing existing chapter or topic URLs.

    Each index entry names the source sheet, related chapters, then one
    [chapter, title] per table in reading order. The two prose-only sheets
    supply their own recall pairs in the third field instead.
    """
    tables = facts = 0
    for n, (page, (source, _, *topics)) in enumerate(zip(pages, index), 1):
        assert page['title'] == source and topics, source
        assert sum(b['kind'] == 'heading' for b in page['blocks']) == 3, source
        grids = [(i, b) for i, b in enumerate(page['blocks']) if b['kind'] == 'grid']
        assert len(grids) == (0 if n in (43, 46) else len(topics)), source
        page['practice'] = []
        for j, (chapter, title, *pairs) in enumerate(topics):
            assert chapter in page['chapters'] and title.strip(), source
            part, ch = map(int, chapter.split('-'))
            target = maps[part]['items'][ch]['topics']
            link = f'map/chapter/{chapter}/{len(target)+1}'
            topic = dict(title=title, history=n)
            if grids:
                i, block = grids[j]
                assert not pairs and len(block['rows']) > 1
                assert all(all(row) for row in block['rows'][1:]), source
                block['topic'] = link
                topic.update(grid=i, count=len(block['rows']) - 1)
                tables += 1
                facts += topic['count']
            else:
                refs, = pairs
                assert len(refs) > 1 and all(term and clue for term, clue in refs)
                topic['refs'] = refs
                page['topic'] = link
                facts += len(refs)
            page['practice'].append([title, link])
            target.append(topic)
    assert len(pages) == 49 and tables == 105
    print(f'History: {tables} interactive tables and 2 timelines, {facts} recall facts')


def revision_sheets(guide, maps):
    """Stable PDF page order. A sheet can be associated with several chapters."""
    books = {}
    images = []
    history_index = json.loads(read(ROOT / 'sheet_maps' / 'history_topics.json'))
    for slug, name, subject, links in [
        ('polity', 'Polity', 0, [
            '4-0', '4-0', '4-0', '4-1 14-0', '4-1 14-0', '4-3 14-14', '4-29 4-31',
            '4-2 14-1', '4-4 14-3', '4-5', '4-6 14-4', '4-6 14-4', '4-6 14-4', '4-6 14-4',
            '4-7 14-5', '4-8', '4-9 14-7', '4-9 14-7', '4-10 4-14 4-15 14-8',
            '4-12 14-6', '4-12 14-6', '4-12 14-6', '4-12 14-6', '4-12 14-6',
            '4-17 14-16', '4-17 14-16', '4-18 14-17', '4-11 14-9', '4-13 14-9',
            '14-9', '4-20 14-10', '4-20 14-10', '4-22', '4-25 4-28 14-11', '4-24 4-26',
            '4-16 14-12', '4-30 14-13', '4-30 14-13', '4-30 14-13', '14-2 4-0']),
        ('history', 'History', 1, [entry[1] for entry in history_index]),
        ('economics', 'Economics', 3, [
            '6-0 16-0', '6-0', '6-3', '6-5 16-3', '6-14', '6-14 16-7', '6-14 16-9',
            '6-18 16-7', '6-18 16-7', '16-1', '6-2', '6-2', '6-2', '6-4 16-2',
            '6-4 16-2', '6-1', '6-8 6-9 16-5', '6-12', '6-8 16-6', '6-6 16-4',
            '6-3', '6-13 16-10', '6-7', '6-20 16-11', '6-19 6-24', '16-11', '16-1', '6-23']),
        ('geography', 'Indian Geography', 2, [
            '15-6 5-4', '5-26', '15-6', '5-21 15-7', '15-7 5-28', '15-9', '15-8', '15-9 5-27',
            '5-9', '5-10 15-10', '5-11 15-10', '5-12 15-10', '5-13 15-10', '15-11',
            '5-25 15-5', '5-25 15-5', '5-22 15-12', '5-20', '5-16 15-13', '15-17', '5-15',
            '5-15', '5-17 15-14', '5-17 15-14', '5-19', '5-19', '15-18', '5-29 15-19',
            '15-20', '15-15'])
    ]:
        pages = json.loads(read(ROOT / 'sheet_maps' / (slug + '.json')))
        assert len(pages) == len(links), slug
        for page, ids in zip(pages, links):
            page['chapters'] = ids.split()
            assert page['chapters'] and len(page['chapters']) == len(set(page['chapters']))
            for link in page['chapters']:
                p, j = map(int, link.split('-'))
                assert guide[p][2][j][0] and maps[p]['subject'] == subject, link
            assert page['title'] and page['blocks']
            assert len(page['images']) == sum(b['kind'] == 'diagram' for b in page['blocks'])
            for block in page['blocks']:
                if 'lines' in block:
                    assert all(s[3].strip() for s in block['lines'])
                if 'rows' in block:
                    start = int(block['kind'] == 'panel')
                    indices = [i for row in block['rows'] for cell in row for i in cell]
                    assert sorted(indices) == list(range(start, len(block['lines']))), page['title']
            for filename in page['images']:
                assert re.fullmatch(r'geography-\d+-\d+\.webp', filename)
                images.append(filename)
        books[slug] = dict(name=name, subject=subject, pages=pages)
    history_topics(books['history']['pages'], history_index, maps)
    print('Revision sheets:', sum(len(b['pages']) for b in books.values()), '| Figures:', len(images))
    return books, images


def article_deck(theory_books):
    """Keep constitutional article numbers stable across reviews and backups."""
    chapters = theory_books['polity']['chapters']
    deck, clues, seen = [], set(), set()
    for path in sorted((ROOT / 'flashcards').glob('*.json')):
        for number, topic, tip, chapter in json.loads(read(path)):
            if (not re.fullmatch(r'[1-9]\d{0,2}[A-Z]{0,2}', number) or number in seen
                    or not topic.strip() or topic.casefold() in clues or not tip.strip()
                    or not 1 <= chapter <= len(chapters)):
                raise ValueError(f'Check Article {number} in {path.name}')
            seen.add(number)
            clues.add(topic.casefold())
            deck.append([number, topic, tip, chapters[chapter - 1]['id']])
    if not {'1', '14', '21A', '32', '51A', '110', '226', '243G', '280', '324', '368', '395'} <= seen:
        raise ValueError('Incomplete Polity article deck')
    print(f'Validated {len(deck)} unique Polity article flashcards')
    return deck


def picture_guides(slug, lessons, deep_notes, theory_books, maps):
    """Bind the illustrations to the existing course without changing progress IDs."""
    folder = ROOT / slug
    subject = theory_books[slug]['subjectIndex']
    visuals = json.loads(read(folder / 'visuals.json'))
    links = json.loads(read(folder / 'links.json'))
    chapters = theory_books[slug]['chapters']
    if [v['chapter'] for v in visuals] != [ch['id'] for ch in chapters]:
        raise ValueError(f'{slug} visuals must follow Ultimate Theory chapter order')
    expected = {
        'lessons': {str(i) for i, lesson in enumerate(lessons) if lesson['s'] == subject},
        'lectures': {ch['id'] for ch in deep_notes[slug]['chapters']},
        'maps': {f'{p}-{i}' for p, part in enumerate(maps) if part['subject'] == subject
                 for i in range(len(part['items']))},
    }
    for group, keys in expected.items():
        if keys != links[group].keys() or any(type(n) is not int or not 1 <= n <= len(visuals)
                                             for n in links[group].values()):
            raise ValueError(f'Check {slug} illustration links for {group}')
    supplements = json.loads(read(folder / 'lesson_guides.json'))
    if not supplements.keys() <= expected['lessons']:
        raise ValueError(f'Each supplemental visual guide needs a {slug} lesson')
    for key, v in [*enumerate(visuals, 1), *supplements.items()]:
        if (len(v['points']) != 3 or not all(len(point) == 2 and all(s.strip() for s in point)
                                            for point in v['points'])
                or not all(v[k].strip() for k in ['title', 'lead', 'question', 'answer'])
                or not v['question'].endswith('?')):
            raise ValueError(f'Incomplete {slug} guide {key}')
    files, seen = [], set()
    for n, v in enumerate(visuals, 1):
        if not v['alt'].strip():
            raise ValueError(f'Missing {slug} image description {n}')
        name = f'{slug}-{n:02}.webp'
        data = (folder / name).read_bytes()
        if data[:4] != b'RIFF' or data[8:12] != b'WEBP' or data in seen:
            raise ValueError(f'Invalid or duplicate illustration {name}')
        seen.add(data)
        files.append(folder / name)
        v['file'] = name
    print(f'Validated {len(visuals)} {slug} illustrations, {len(supplements)} lesson guides '
          f'and {sum(map(len, expected.values()))} links')
    return dict(visuals=visuals, links=links, supplements=supplements), files


def build_pwa():
    subjects, lessons, links, guide, glossary, corrected, checks, examples, books, deep_notes, theory_books = build_course_data()

    article_cards = article_deck(theory_books)
    maps = chapter_maps(guide, lessons, subjects)
    add_map_guides(maps)
    sheets, figures = revision_sheets(guide, maps)
    assets = [ROOT / 'sheet_maps' / f for f in figures]
    guides = {}
    for slug in ('polity', 'economics'):
        guides[slug], files = picture_guides(slug, lessons, deep_notes, theory_books, maps)
        assets.extend(files)
    additions = lesson_concepts(lessons)
    for pack_data in deep_notes.values():
        for chapter in pack_data['chapters']:
            assert chapter['tables'], chapter['id']
            page_tables = [t for page in chapter['fullPages'] for t in page.get('tables', [])]
            for table in chapter['tables'] + page_tables:
                assert table['caption'] and len(table['headers']) > 1 and table['rows'], chapter['id']
                assert all(len(row) == len(table['headers']) and all(row)
                           for row in table['rows']), chapter['id']
    print(f"Mind maps: {sum(len(p['items']) for p in maps)} chapters, "
          f"{sum(len(p['chapters']) for p in deep_notes.values())} lectures, {len(lessons)} lessons")

    if DIST.exists():
        shutil.rmtree(DIST)

    (DIST / 'data').mkdir(parents=True, exist_ok=True)
    (DIST / 'icons').mkdir(parents=True, exist_ok=True)

    shutil.copytree(SRC / 'fonts', DIST / 'fonts')
    # Copy PWA shell & scripts
    for name in ['index.html', 'styles.css', 'vault.css', 'vault-art.js', 'vault-graph.js', 'vault-data.js', 'vault.js', 'pictures.js', 'polity.js', 'economics.js', 'flashcards.js', 'art.js', 'diagrams.js', 'guide.js', 'path.js', 'roadmap.js', 'papers.js', 'notes.js', 'theory.js', 'vmind.js', 'sheets.js', 'map-labs.js', 'maps.js', 'app.js', 'manifest.webmanifest', 'sw.js']:
        shutil.copy2(SRC / name, DIST / name)
    for ic in (SRC / 'icons').iterdir():
        if ic.is_file():
            shutil.copy2(ic, DIST / 'icons' / ic.name)
    (DIST / '.nojekyll').write_text('', encoding='utf-8')

    inline_figures = {}
    for image in assets:
        filename = image.name
        shutil.copy2(image, DIST / 'data' / filename)
        inline_figures[filename] = 'data:image/webp;base64,' + base64.b64encode(image.read_bytes()).decode()
    sci_fig_dir = DEEP / 'science_figs'
    sci_figs = sorted(p.name for p in sci_fig_dir.glob('*.webp')) if sci_fig_dir.exists() else []
    sci_figs_map = {}
    for filename in sci_figs:
        image = sci_fig_dir / filename
        uri = 'data:image/webp;base64,' + base64.b64encode(image.read_bytes()).decode()
        sci_figs_map[filename] = uri
        inline_figures[filename] = uri
    (DIST / 'data' / 'sci-figs.js').write_text(f'window.RECALL_SCI_FIGS={pack(sci_figs_map)};\n', encoding='utf-8')
    if sci_figs:
        print(f'Bundled Science figures: {len(sci_figs)} -> data/sci-figs.js ({(DIST/"data"/"sci-figs.js").stat().st_size/1024:.1f} KB)')
    sw = read(SRC / 'sw.js').replace('/* sheet figures */',
                                     ','.join(pack('./data/' + image.name) for image in assets))
    (DIST / 'sw.js').write_text(sw, encoding='utf-8')

    # Write split JS data bundles
    # The vault indexes reference pages without loading the full texts until needed.
    book_index = [dict(name=b['name'], idx=b['idx'], pages=list(map(int, b['pages']))) for b in books]
    core_js = (
        f'const polityData={pack(guides["polity"])},economicsData={pack(guides["economics"])};\n'
        f'const articleCards={pack(article_cards)};\n'
        f'const bookIndex={pack(book_index)};\n'
        f'const sheetBooks={pack(sheets)},subjects={pack(subjects)},lessons={pack(lessons)},links={pack(links)},'
        f'guide={pack(guide)},chapterMaps={pack(maps)},lessonConcepts={pack(additions)},glossary={pack(glossary)},corrected={pack(corrected)},'
        f'checks={pack(checks)},examples={pack(examples)},deepNotes={pack(deep_notes)},theoryBooks={pack(theory_books)};\n'
    )
    books_js = f'window.RECALL_BOOKS={pack(books)};\n'
    (DIST / 'data' / 'core.js').write_text(core_js, encoding='utf-8')
    (DIST / 'data' / 'books.js').write_text(books_js, encoding='utf-8')

    print(f'PWA data/core.js: {len(core_js)/1024:.1f} KB')
    print(f'PWA data/books.js: {len(books_js)/1024:.1f} KB')
    print(f'Lessons: {len(lessons)} | Recall facts: {sum(len(l["f"]) for l in lessons)} | Books pages: {sum(len(b["pages"]) for b in books)}')

    # Also build standalone single-file HTML fallback!
    html = read(SRC / 'index.html')
    inline_css = f'<style>\n{read(SRC / "styles.css")}\n{read(SRC / "vault.css")}\n</style>'
    # Keep both the type and its licences with the offline single-file build.
    for font in sorted((SRC / 'fonts').glob('*.woff2')):
        data = base64.b64encode(font.read_bytes()).decode('ascii')
        inline_css = inline_css.replace(f'./fonts/{font.name}', f'data:font/woff2;base64,{data}')
        inline_css += '\n<!-- ' + read(font.with_name(font.stem + '-OFL.txt')) + ' -->'
    html = html.replace('<link rel="stylesheet" href="./styles.css">', inline_css)
    html = html.replace('<link rel="stylesheet" href="./vault.css">', '')
    # Remove manifest/external links that would 404 from file://
    html = re.sub(r'<link rel="(?:manifest|icon|apple-touch-icon)"[^>]*>\n?', '', html)
    icon = base64.b64encode((SRC / 'icons/icon.svg').read_bytes()).decode('ascii')
    html = html.replace('</head>', f'<link rel="icon" href="data:image/svg+xml;base64,{icon}">\n</head>')
    inline_scripts = (
        '<script>\n"use strict";\n'
        + core_js
        + books_js
        + read(SRC / 'art.js') + '\n'
        + read(SRC / 'diagrams.js') + '\n'
        + read(SRC / 'guide.js') + '\n'
        + read(SRC / 'path.js') + '\n'
        + read(SRC / 'roadmap.js') + '\n'
        + read(SRC / 'papers.js') + '\n'
        + read(SRC / 'notes.js') + '\n'
        + read(SRC / 'theory.js') + '\n'
        + read(SRC / 'vmind.js') + '\n'
        + f'const inlineFigures={pack(inline_figures)};\n'
        + read(SRC / 'sheets.js') + '\n'
        + read(SRC / 'map-labs.js') + '\n'
        + read(SRC / 'maps.js') + '\n'
        + read(SRC / 'vault-art.js') + '\n'
        + read(SRC / 'vault-graph.js') + '\n'
        + read(SRC / 'vault-data.js') + '\n'
        + read(SRC / 'vault.js') + '\n'
        + read(SRC / 'pictures.js') + '\n'
        + read(SRC / 'polity.js') + '\n'
        + read(SRC / 'economics.js') + '\n'
        + read(SRC / 'flashcards.js') + '\n'
        + read(SRC / 'app.js') + '\n</script>'
    )
    script_block_re = re.compile(r'<script src="\./data/core\.js"></script>.*?<script src="\./app\.js"></script>', re.S)
    html = script_block_re.sub(lambda _: inline_scripts, html)
    standalone = ROOT / 'Recall-SSC-CGL-2027-AMOLED.html'
    standalone.write_text(html, encoding='utf-8')
    print(f'Standalone HTML: {standalone.stat().st_size/1024:.1f} KB')

def pack_zip():
    zpath = ROOT / 'Recall-PWA-Nord5.zip'
    with zipfile.ZipFile(zpath, 'w', compression=zipfile.ZIP_DEFLATED, compresslevel=6) as z:
        for f in sorted(DIST.rglob('*')):
            if f.is_file():
                z.write(f, f.relative_to(DIST))
    print(f'Zipped PWA: {zpath} ({zpath.stat().st_size/1024:.1f} KB)')

if __name__ == '__main__':
    build_pwa()
    if '--zip' in sys.argv:
        pack_zip()

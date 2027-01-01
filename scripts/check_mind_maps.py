"""Optional browser regression check after python3 build_pwa.py. Requires Playwright and Chromium."""
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
import json
from pathlib import Path
import shutil
from threading import Thread
from zipfile import ZipFile

from playwright.sync_api import sync_playwright


class QuietHandler(SimpleHTTPRequestHandler):
    def log_message(self, *args):
        pass


# Exercise every sheet, including comparisons that have multiple tables per lecture.
SWEEP = """() => {
  const entries = mindMaps.catalogue();
  const notes = Object.values(deepNotes).flatMap(pack => pack.chapters);
  const expected = countEntries() + L.length + notes.length;
  if (entries.length !== expected || new Set(entries.map(e => e.path)).size !== expected)
    throw Error('Missing or duplicate map routes');
  // Only exercise the real History API in the interactive checks below.
  // Chromium throttles hundreds of consecutive same-document navigations.
  const replace = history.replaceState;
  history.replaceState = () => {};
  let sheets = 0, branches = 0;
  for (const e of entries) {
    main.innerHTML = mindMaps.reader(e.path);
    const map = mindMaps.resolve(e);
    if (e.kind === 'chapter') {
      const keys = map.sheets.flatMap(s => s.facts.map(f => f.key).filter(Boolean));
      if (map.sheets.length < 2 || map.sheets[0].facts.length < 8 || new Set(keys).size !== keys.length)
        throw Error('Missing topics or repeated cards ' + e.path);
    }
    if (e.kind === 'note' && map.sheets.length !== e.ch.tables.length +
        e.ch.fullPages.reduce((n,p) => n + (p.tables || []).length, 0))
      throw Error('Missing lecture table ' + e.path);
    for (const [i, sheet] of map.sheets.entries()) {
      if (i) {
        $('mm-sheet').selectedIndex = i;
        $('mm-sheet').dispatchEvent(new Event('change', {bubbles:true}));
      }
      if (sheet.facts.some(f => f.key && L[f.lessonId].given && !sheet.context?.includes(L[f.lessonId].given)))
        throw Error('Problem missing givens ' + e.path);
      if (!!main.querySelector('[data-do="mm-quiz"]') !== sheet.facts.some(f => f.key))
        throw Error('Mismatched practice ' + e.path);
      if (sheet.example && !main.querySelector('.mm-info details')?.textContent.includes(sheet.example[1]))
        throw Error('Missing solution ' + e.path);
      if (sheet.groups) {
        const heads = [...main.querySelectorAll('.mm-group')];
        if (!main.querySelector('.mm-intro')?.textContent.includes(sheet.intro) || heads.length !== sheet.groups.length)
          throw Error('Missing overview guide ' + e.path);
        if (!main.querySelector('.mm-canvas.full')) main.querySelector('[data-do="mm-group:-1"]').click();
        sheet.groups.forEach(([label, ...ids], j) => {
          const cluster = $('mm-cluster-' + j);
          const head = main.querySelectorAll('.mm-group')[j];
          if (cluster.hidden || !head.textContent.includes(label) || head.scrollWidth > head.clientWidth + 1 ||
              [...cluster.children].map(c=>+c.dataset.do.split(':')[1]).join() !== ids.join())
            throw Error('Incorrect grouping ' + e.path + ' / ' + label);
        });
      }
      const nodes = [...main.querySelectorAll('.mm-node')];
      if (new Set(nodes.map(el => el.dataset.do)).size !== nodes.length)
        throw Error('Duplicate fact ' + e.path);
      if (!main.querySelector('[data-do=mm-start]')) throw Error('Missing guide ' + e.path);
      const root = main.querySelector('.mm-root');
      if (!nodes.length || nodes.length !== sheet.facts.length || root.querySelector('h1').textContent !== e.title)
        throw Error('Incomplete map ' + e.path);
      if (document.documentElement.scrollWidth > innerWidth + 1) throw Error('Overflow ' + e.path);
      const b = root.getBoundingClientRect();
      nodes.forEach((el, j) => {
        const a = el.getBoundingClientRect();
        if (Math.min(a.right,b.right) > Math.max(a.left,b.left) && Math.min(a.bottom,b.bottom) > Math.max(a.top,b.top))
          throw Error('Overlap ' + e.path);
        if (!a.width || !a.height) throw Error('Invisible fact ' + e.path);
        const f = sheet.facts[+el.dataset.do.split(':')[1]];
        if (!f.term || !f.lines.length || el.querySelector('.mm-term').textContent !== f.term ||
            f.lines.some(([,v]) => !v || !el.textContent.includes(v)) || el.scrollWidth > el.clientWidth + 1)
          throw Error('Bad branch ' + e.path + ' / ' + i + ' / ' + j);
      });
      sheets++;
      branches += nodes.length;
    }
  }
  history.replaceState = replace;
  return {maps:expected, sheets, branches};
}"""


def check_labs(page):
    # Exercise the actual slider listeners offline, including both endpoints.
    for path, initial, key, changed in [
        ('4-1', '9 December 1946', 'End', '26 January 1950'),
        ('6-5', '₹111.28', 'Home', '₹100.58'),
        ('7-1', 'Displacement is zero', 'Home', '100 m east'),
        ('7-4', '3 cycles', 'End', '6 cycles'),
        ('7-6', '3 A', 'Home', '0 A'),
        ('5-4', '17:30', 'Home', '01:00'),
        ('10-2', '10 kJ', 'End', '20 kJ'),
    ]:
        page.evaluate("path=>go('map/chapter/'+path)", path)
        page.wait_for_function("path=>chapterSlug===path", arg=path)
        page.locator('[data-do="mm-lab"]').click()
        assert initial in page.locator('#mm-output').inner_text(), path
        page.locator('dialog input[type=range]').first.press(key)
        assert changed in page.locator('#mm-output').inner_text(), path
        assert page.evaluate('dlg.scrollWidth <= dlg.clientWidth + 1')
        page.locator('.mm-lab button').click()


def check_guide(page):
    def click(action):
        page.locator(f'[data-do="{action}"]:visible').click()

    assert page.locator('.mm-group').count() == 3
    assert page.locator('.mm-node:visible').count() == 4
    assert 'fully into force' in page.locator('.mm-intro').inner_text()
    click('mm-group:1')
    assert 'Rajendra Prasad' in page.locator('.mm-canvas').inner_text()
    assert not page.locator('.mm-term:visible:text("9 December")').count()
    click('mm-next')
    assert page.locator('.mm-group[aria-pressed=true]').inner_text().endswith('Membership')
    click('mm-group:-1')
    assert page.locator('.mm-node:visible').count() == 12
    with page.expect_download() as download:
        click('mm-save')
    with ZipFile(download.value.path()) as archive:
        branches = json.loads(archive.read('content.json'))['sheets'][0]['root']['children']
        assert 'Key dates' in branches[0]['data']['text']
        assert '9 December 1946' in branches[0]['children'][0]['data']['text']
        assert 'Key idea' in branches[-1]['data']['text']
        assert sum(len(b['children']) for b in branches[:-1]) == 12
    click('mm-start')
    page.select_option('#mm-pair', '3')
    assert '26 January 1950' in page.locator('#mm-paired').inner_text()
    page.keyboard.press('ArrowRight')
    assert '29 August 1947' in page.locator('dialog').inner_text()
    click('dismiss')
    assert 'Resume guide' in page.locator('[data-do=mm-start]').inner_text()
    click('mm-start')
    assert '29 August 1947' in page.locator('dialog').inner_text()
    page.keyboard.press('ArrowLeft')
    assert '9 December 1946' in page.locator('dialog').inner_text()

    def match(correct):
        index = page.evaluate("""() => {
          const clue = document.querySelector('.mm-clue').textContent;
          return [...main.querySelectorAll('.mm-node')].find(x =>
            x.querySelector('.mm-meaning').textContent === clue).dataset.do.split(':')[1];
        }""")
        if correct:
            click('mm-answer:' + index)
            assert 'Correct' in page.locator('.mm-feedback').inner_text()
        else:
            page.locator(f'[data-do^="mm-answer:"]:not([data-do="mm-answer:{index}"])').first.click()
            assert page.locator('.opt.no').count() == 1 and page.locator('.mm-feedback .mm-box').count() == 1
        assert page.locator('.opt.yes').count() == 1

    for n in range(3):
        for _ in range(4):
            click('mm-forward')
        match(n != 0)
        click('mm-forward')
    assert '2 of 3' in page.locator('.mm-finish').inner_text()
    click('mm-retry')
    match(True)
    click('mm-forward')
    assert '3 of 3' in page.locator('.mm-finish').inner_text()
    assert page.evaluate('!st.marks[0] && !st.finished[0] && !st.tries && !st.sessions.quiz')
    click('mm-recall')
    assert not page.locator('dialog[open], .mm-group, .mm-intro, .mm-term:visible').count()


def check(page, url):
    errors = []
    page.on('pageerror', lambda error: errors.append(str(error)))
    page.on('console', lambda msg: errors.append(msg.text) if msg.type == 'error' else None)
    page.set_default_timeout(10000)
    page.goto(url)
    page.wait_for_function('!!navigator.serviceWorker.controller')
    page.locator('.mm-banner').click()
    page.locator('[data-do="go:maps/0"]').click()
    page.locator('[data-do="go:map/chapter/4-1"]').click()
    page.wait_for_selector('.mm-edges g path', state='attached')
    check_guide(page)
    page.locator('[data-do="mm-mode:recall"]').click()
    assert page.locator('.mm-term:visible').count() == 0
    page.locator('.mm-node').first.click()
    assert page.locator('.mm-term:visible').all_text_contents() == ['9 December 1946']
    assert page.evaluate('!st.marks[0] && !st.finished[0]')

    page.context.set_offline(True)
    page.reload()
    page.wait_for_selector('.mm-node')
    page.locator('[data-do="mm-step:1"]').click()
    assert page.url.endswith('#map/chapter/4-1/1')
    assert '13 December 1946' in page.locator('.mm-canvas').inner_text()
    page.locator('.mm-info details summary').click()
    assert 'Adoption means' in page.locator('.mm-info details').inner_text()
    page.locator('[data-do="mm-mode:recall"]').click()
    assert not page.locator('.mm-info, .mm-reader .memo, .mm-term:visible').count()
    page.locator('[data-do="mm-mode:study"]').click()
    page.locator('[data-do="mm-jump:4"]').click()
    assert 'Union Powers' in page.locator('.mm-canvas').inner_text()
    page.locator('[data-do="mm-quiz"]').click()
    page.wait_for_selector('.quiz-sheet')
    assert page.evaluate("st.sessions.quiz.items.map(x => x.k).sort().join() === packs[426].slice().sort().join()")

    page.evaluate("go('maps')")
    page.fill('#mm-search', '4.4-point increase')
    page.locator('[data-do="go:map/chapter/6-5/1"]').click()
    page.reload()
    assert '14.4%' in page.locator('.mm-canvas').inner_text()
    page.locator('[data-do="mm-recall"]').click()
    assert not page.locator('.mm-term:visible').count()
    assert not page.locator('[data-do="mm-quiz"]').count()
    with page.expect_download() as download:
        page.locator('[data-do="mm-save"]').click()
    with ZipFile(download.value.path()) as archive:
        topic = json.loads(archive.read('content.json'))['sheets'][1]
        assert topic['title'] == 'Work through a price index' and len(topic['root']['children']) == 4

    page.evaluate("go('map/note/polity/l01-making-constitution')")
    page.wait_for_selector('.mm-info summary:text("exam traps")')
    page.select_option('#mm-sheet', '1')
    page.reload()
    assert 'Committees' in page.locator('.mm-root').inner_text()
    with page.expect_download() as download:
        page.locator('[data-do="mm-save"]').click()
    with ZipFile(download.value.path()) as archive:
        assert archive.testzip() is None
        assert json.loads(archive.read('v_metadata.json'))['fileType'] == 'MindMap'
        data = json.loads(archive.read('content.json'))
        assert data['docVersion'] == 3 and len(data['sheets']) == 11
        assert 'Seat Allocation' in data['sheets'][4]['title']
        assert 'Exam traps' in data['sheets'][0]['root']['children'][-2]['data']['text']
        assert '9 Dec 1946' in data['sheets'][0]['root']['children'][1]['data']['text']

    check_labs(page)
    page.evaluate("go('maps')")
    page.fill('#mm-search', 'Sources of inflation')
    page.locator('[data-do="go:map/chapter/6-5"]').click()
    assert 'Sources of inflation' in page.locator('.mm-group[aria-pressed=true]').inner_text()
    assert 'Cost-push' in page.locator('.mm-canvas').inner_text()
    page.add_style_tag(content='*{animation:none!important;transition:none!important}')
    for width in (424, 1100, 320):
        page.set_viewport_size({'width': width, 'height': 933})
        if width != 424:
            page.evaluate("st.size=21;st.theme='light';applyPrefs()")
        print(width, page.evaluate(SWEEP), flush=True)
    assert not errors, errors


if __name__ == '__main__':
    dist = Path(__file__).resolve().parents[1] / 'dist'
    handler = partial(QuietHandler, directory=str(dist))
    with ThreadingHTTPServer(('127.0.0.1', 0), handler) as server, sync_playwright() as pw:
        Thread(target=server.serve_forever, daemon=True).start()
        browser = pw.chromium.launch(executable_path=shutil.which('chromium'))
        try:
            tab = browser.new_page(viewport={'width': 424, 'height': 933}, device_scale_factor=2, color_scheme='dark')
            check(tab, f'http://127.0.0.1:{server.server_port}/')
        finally:
            browser.close()
            server.shutdown()

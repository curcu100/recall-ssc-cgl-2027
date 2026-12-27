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
  let sheets = 0, branches = 0;
  for (const e of entries) {
    main.innerHTML = mindMaps.reader(e.path);
    const map = mindMaps.resolve(e);
    for (const [i, sheet] of map.sheets.entries()) {
      if (i) {
        $('mm-sheet').selectedIndex = i;
        $('mm-sheet').dispatchEvent(new Event('change', {bubbles:true}));
      }
      const nodes = [...main.querySelectorAll('.mm-node')];
      const root = main.querySelector('.mm-root');
      if (!nodes.length || nodes.length !== sheet.facts.length || root.querySelector('h1').textContent !== e.title)
        throw Error('Incomplete map ' + e.path);
      if (document.documentElement.scrollWidth > innerWidth + 1) throw Error('Overflow ' + e.path);
      const b = root.getBoundingClientRect();
      nodes.forEach((el, j) => {
        const a = el.getBoundingClientRect();
        if (Math.min(a.right,b.right) > Math.max(a.left,b.left) && Math.min(a.bottom,b.bottom) > Math.max(a.top,b.top))
          throw Error('Overlap ' + e.path);
        const f = sheet.facts[j];
        if (!f.term || !f.lines.length || el.querySelector('.mm-term').textContent !== f.term ||
            f.lines.some(([,v]) => !v || !el.textContent.includes(v)) || el.scrollWidth > el.clientWidth + 1)
          throw Error('Bad branch ' + e.path + ' / ' + i + ' / ' + j);
      });
      sheets++;
      branches += nodes.length;
    }
  }
  return {maps:expected, sheets, branches};
}"""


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
    page.locator('[data-do="mm-mode:recall"]').click()
    assert page.locator('.mm-term:visible').count() == 0
    page.locator('.mm-node').first.click()
    assert page.locator('.mm-term:visible').all_text_contents() == ['9 December 1946']
    assert page.evaluate('!st.marks[0] && !st.finished[0]')

    page.context.set_offline(True)
    page.reload()
    page.wait_for_selector('.mm-node')
    page.evaluate("go('map/note/polity/l01-making-constitution')")
    page.select_option('#mm-sheet', '1')
    page.reload()
    assert 'Committees' in page.locator('.mm-root').inner_text()
    with page.expect_download() as download:
        page.locator('[data-do="mm-save"]').click()
    with ZipFile(download.value.path()) as archive:
        assert archive.testzip() is None
        assert json.loads(archive.read('v_metadata.json'))['fileType'] == 'MindMap'
        data = json.loads(archive.read('content.json'))
        assert data['docVersion'] == 3 and len(data['sheets']) == 2
        assert '9 Dec 1946' in data['sheets'][0]['root']['children'][1]['data']['text']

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

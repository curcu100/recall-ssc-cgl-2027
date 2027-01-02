"""Browser coverage for the four PDF-style sheet collections after building."""
from functools import partial
from http.server import ThreadingHTTPServer
from pathlib import Path
import shutil
from threading import Thread

from playwright.sync_api import sync_playwright

from check_mind_maps import QuietHandler


SWEEP = """async () => {
  let sheets = 0, blocks = 0, figures = 0, tables = 0, historyFacts = 0;
  const historyTopics = new Set();
  for (const [slug, book] of Object.entries(sheetBooks)) {
    for (const [i, page] of book.pages.entries()) {
      const path = 'sheet/'+slug+'/'+(i+1);
      main.innerHTML = mindMaps.reader(path);
      const svg = main.querySelector('.rs-frame svg');
      const cards = [...main.querySelectorAll('.rs-block')];
      const parts = [...svg.querySelectorAll('.rs-part')];
      if (cards.length !== page.blocks.length || cards.length !== parts.length ||
          main.querySelector('h1').textContent !== page.title) throw Error('Missing block '+path);
      for (const image of main.querySelectorAll('.rs-image img')) {
        await image.decode();
        if (image.naturalWidth < 500) throw Error('Missing image '+path);
        figures++;
      }
      if (document.documentElement.scrollWidth > innerWidth + 1)
        throw Error('Overflow '+path);
      page.blocks.forEach((b,j) => {
        const card = cards[j], part = parts[j];
        if (part.dataset.do !== 'rs-jump:'+j || card.id !== 'rs-'+j)
          throw Error('Broken jump '+path);
        if (b.kind==='diagram') return;
        const strings = [...part.querySelectorAll('text')].map(t => t.textContent);
        if (strings.length !== b.lines.length ||
            b.lines.some((s,k) => s[3]!==strings[k] || !card.textContent.includes(s[3])))
          throw Error('Missing text '+path+' '+j);
        if (b.kind==='grid') {
          tables++;
          if (card.querySelectorAll('tr').length!==b.rows.length) throw Error('Bad table '+path);
        }
      });
      if (slug === 'history') {
        const era = i < 17 ? 'Ancient' : i < 30 ? 'Medieval' : 'Modern';
        if (page.era !== era || cards.filter(c=>c.classList.contains('rs-heading')).length !== 3)
          throw Error('Bad period or missing column '+path);
        const targets = page.topic ? [page] : page.blocks.filter(b=>b.kind==='grid');
        if (!targets.length) throw Error('Missing map practice '+path);
        for (const block of targets) {
          const link = block.topic;
          if (!main.querySelector('[data-do="go:'+link+'"]') || historyTopics.has(link))
            throw Error('Bad practice link '+path);
          historyTopics.add(link);
          const [, , chapter, n] = link.split('/');
          const entry = mindMaps.catalogue().find(e=>e.path==='chapter/'+chapter);
          const sheet = mindMaps.resolve(entry).sheets[n];
          if (!page.chapters.includes(chapter) || sheet.history !== i+1)
            throw Error('Broken source link '+path);
          if (block.rows) {
            const data = block.rows.slice(1);
            if (data.length !== sheet.facts.length) throw Error('Missing terms '+link);
            data.forEach((row,j) => {
              const norm = cell => cell.map(k=>block.lines[k][3]).join('').replaceAll(' ', '');
              const fact = sheet.facts[j];
              const answers = [fact.term, ...fact.lines.map(line=>line[1])];
              if (row.length!==answers.length || row.some((cell,k)=>norm(cell)!==answers[k].replaceAll(' ', '')))
                throw Error('Wrong cell '+link+' '+j);
            });
          }
          historyFacts += sheet.facts.length;
        }
      }
      for (const link of page.chapters) {
        if (!mindMaps.catalogue().some(e=>e.path==='chapter/'+link && e.subject===book.subject))
          throw Error('Missing chapter '+path+' '+link);
      }
      sheets++;
      blocks += cards.length;
    }
  }
  return {sheets, blocks, figures, tables, historyTopics:historyTopics.size, historyFacts};
}"""


def check(page, url):
    errors = []
    page.on('pageerror', lambda e: errors.append(str(e)))
    page.on('console', lambda m: errors.append(m.text) if m.type == 'error' else None)
    page.set_default_timeout(12000)
    page.goto(url + '#maps')
    page.wait_for_function('!!navigator.serviceWorker.controller')
    page.locator('.rs-shelf [data-do="go:maps/0/sheets"]').click()
    assert page.locator('[data-do^="go:map/sheet/polity/"]').count() == 40
    page.locator('[data-do="go:map/sheet/polity/4"]').click()
    page.locator('.rs-part').filter(has_text='Objectives Resolution').first.click()
    page.wait_for_function("document.activeElement.classList.contains('rs-branch')")
    assert 'Objectives Resolution' in page.evaluate('document.activeElement.textContent')
    page.locator('[data-do="rs-top"]').click()
    page.get_by_label('Zoom in', exact=True).click()
    assert page.evaluate("document.querySelector('.rs-frame').scrollWidth > innerWidth")
    page.get_by_label('Fit sheet').click()
    page.locator('[data-do^="rs-guide:"]').click()
    assert 'fully into force' in page.locator('dialog').inner_text()
    page.locator('dialog [data-do="go:map/chapter/4-1"]').click()
    page.locator('#mm-related [data-do="go:map/sheet/polity/4"]').click()
    page.wait_for_selector('.rs-frame')
    page.evaluate("go('maps')")
    page.fill('#mm-search', 'Cost-push (supply side)')
    page.locator('[data-do="go:map/sheet/economics/4"]').click()
    page.wait_for_selector('.rs-reading mark')
    assert 'WPI' in page.locator('.rs-grid').first.inner_text()
    page.context.set_offline(True)
    page.goto(url + '#map/sheet/geography/4')
    page.reload()
    page.locator('.rs-diagram button').click()
    assert page.locator('.rs-diagram.enlarged img').evaluate('img=>img.complete && img.naturalWidth>0')
    page.get_by_label('Next sheet').click()
    page.wait_for_function("location.hash.endsWith('/geography/5')")
    # Use a real sheet, including its guided chapter topic, entirely offline.
    page.goto(url + '#maps')
    page.locator('.rs-shelf [data-do="go:maps/1/sheets"]').click()
    page.wait_for_selector('.rs-eras')
    assert page.locator('[data-do^="go:map/sheet/history/"]').count() == 49
    page.locator('[data-do="rs-era:Medieval"]').click()
    assert page.evaluate("document.activeElement.id === 'rs-era-Medieval'")
    page.locator('[data-do="go:map/sheet/history/25"]').click()
    page.wait_for_selector('.rs-reader')
    assert 'Medieval' in page.locator('.rs-period').text_content()
    page.locator('.rs-grid').first.locator('tr').last.get_by_text('10. Gobind Singh').wait_for()
    assert 'Khalsa' in page.locator('.rs-grid').first.locator('td').last.inner_text()
    page.locator('[data-do^="rs-guide:"]').click()
    assert 'The ten Sikh Gurus' in page.locator('dialog').inner_text()
    page.locator('dialog [data-do="dismiss"]').click()
    page.locator('.rs-practise').first.click()
    page.wait_for_selector('.mm-node')
    assert page.locator('.mm-node').count() == 10
    page.locator('[data-do="mm-mode:recall"]').click()
    assert not page.locator('.mm-term:visible').count()
    page.locator('.mm-node').last.click()
    assert 'Gobind Singh' in page.locator('.mm-term:visible').inner_text()
    page.locator('[data-do="mm-mode:study"]').click()
    page.locator('.mm-node').last.click()
    page.locator('dialog [data-do="go:map/sheet/history/25"]').click()
    page.wait_for_selector('.rs-frame')
    page.reload()
    page.wait_for_selector('.rs-period')
    page.goto(url + '#maps/1/sheets')
    page.fill('#mm-search', 'Gowalia Tank')
    page.locator('[data-do="go:map/sheet/history/46"]').click()
    page.wait_for_selector('.rs-reading mark')
    page.locator('.rs-reading [data-do^="go:map/chapter/"]').first.click()
    page.wait_for_selector('.mm-node')
    assert 'Cripps Mission' in page.locator('#mm-board').inner_text()
    page.add_style_tag(content='*{animation:none!important;transition:none!important}')
    for width in (424, 1120, 320):
        page.set_viewport_size(dict(width=width, height=933))
        if width != 424:
            page.evaluate("st.theme='light';st.size=21;applyPrefs()")
        report = page.evaluate(SWEEP)
        print(width, report, flush=True)
        assert report['sheets'] == 147 and report['figures'] == 26 and report['tables'] == 261
        assert report['historyTopics'] == 107 and report['historyFacts'] == 642
    assert not errors, errors


if __name__ == '__main__':
    dist = Path(__file__).resolve().parents[1] / 'dist'
    handler = partial(QuietHandler, directory=str(dist))
    with ThreadingHTTPServer(('127.0.0.1', 0), handler) as server, sync_playwright() as pw:
        Thread(target=server.serve_forever, daemon=True).start()
        browser = pw.chromium.launch(executable_path=shutil.which('chromium'))
        try:
            tab = browser.new_page(viewport=dict(width=424, height=933), device_scale_factor=2, color_scheme='dark')
            check(tab, f'http://127.0.0.1:{server.server_port}/')
        finally:
            browser.close()
            server.shutdown()

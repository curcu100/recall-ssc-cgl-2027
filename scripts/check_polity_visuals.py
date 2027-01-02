"""Offline and browser checks for Polity and Economics in pictures. Build dist first."""
from functools import partial
from http.server import ThreadingHTTPServer
from pathlib import Path
import shutil
from threading import Thread

from playwright.sync_api import sync_playwright

from check_mind_maps import QuietHandler


# Follow every course link without navigating Chromium hundreds of times.
SWEEP = """async slug => {
  const {visuals, links, supplements} = slug === 'polity' ? polityData : economicsData;
  const guide = pictureGuides[theoryBooks[slug].subjectIndex];
  const check = (ok, label) => { if (!ok) throw Error(label); };
  const width = document.documentElement;
  const gallery = [...main.querySelectorAll('.pv-grid button')];
  const pictures = gallery.map(b => b.querySelector('img'));
  check(gallery.length === visuals.length && new Set(pictures.map(i=>i.src)).size === theoryBooks[slug].chapters.length, 'Gallery');
  await Promise.all(pictures.map(i => { i.loading = 'eager'; return i.decode(); }));
  check(pictures.every(i => i.naturalWidth >= 600), 'Image resolution');
  const before = localStorage.getItem(key);
  function detail(n, v) {
    check(dlg.open && $('dialogTitle').textContent === v.title, v.title);
    if (v === supplements[388]) {
      check(dlg.querySelectorAll('.pv-flag g path').length === 24, 'Ashoka Chakra');
      const band = dlg.querySelector('.pv-flag rect');
      check(+band.getAttribute('width') === 4.5 * band.getAttribute('height'), 'Flag proportions');
    } else check(dlg.querySelector('img').alt === visuals[n-1].alt, 'Missing description');
    check(dlg.querySelectorAll('li').length === 3, 'Incomplete guide');
    const d = dlg.querySelector('details');
    check(!d.open && d.querySelector('summary').textContent.includes(v.question), 'Question');
    d.querySelector('summary').click();
    check(d.open && d.querySelector('p').innerText === v.answer, 'Answer');
    check(dlg.scrollWidth <= dlg.clientWidth + 1, 'Dialog overflow ' + v.title);
    dlg.close();
  }
  gallery.forEach((b,i) => { b.click(); detail(i + 1, visuals[i]); });
  for (const [id,v] of Object.entries(supplements)) {
    const box = document.createElement('div');
    box.innerHTML = guide.lessonCard(+id);
    main.append(box);
    box.querySelector('button').click();
    detail(links.lessons[id], v);
    box.remove();
  }
  check(before === localStorage.getItem(key), 'Gallery changed progress');
  check(width.scrollWidth <= innerWidth + 1, 'Gallery overflow');
  return [visuals.length, Object.keys(supplements).length];
}"""

READERS = """slug => {
  const {links, visuals} = slug === 'polity' ? polityData : economicsData;
  const subject = theoryBooks[slug].subjectIndex;
  let readers = 0, maps = 0;
  const check = (html,n,id) => {
    main.innerHTML = html;
    const images = main.querySelectorAll('.pv-card img');
    if (images.length !== 1 || !images[0].src.endsWith(visuals[n-1].file) ||
        document.documentElement.scrollWidth > innerWidth + 1) throw Error('Reader ' + id);
    readers++;
  };
  theoryBooks[slug].chapters.forEach((ch,i) => check(theoryChapterView(slug,ch.id),i+1,ch.id));
  for (const ch of deepNotes[slug].chapters)
    check(noteChapterView(slug,ch.id),links.lectures[ch.id],ch.id);
  for (const i of subjectIds[subject]) {
    arg = i;
    check(lesson(),links.lessons[i],i);
  }
  for (const entry of mindMaps.catalogue().filter(e => e.subject === subject)) {
    const n = entry.kind === 'chapter' ? links.maps[entry.path.slice(8)] :
      entry.kind === 'lesson' ? links.lessons[entry.lessonId] : links.lectures[entry.ch.id];
    if (!pictureGuides[subject].mapArt(entry).includes(visuals[n-1].file)) throw Error(entry.path);
    maps++;
  }
  return [readers, maps];
}"""


def check(page, base):
    errors = []
    page.on('pageerror', lambda exc: errors.append(str(exc)))
    page.on('console', lambda msg: errors.append(msg.text) if msg.type == 'error' else None)
    page.set_default_timeout(20000)
    page.goto(base + '#subject/0')
    page.wait_for_function("!!navigator.serviceWorker.controller")
    page.context.set_offline(True)
    page.reload()
    page.locator('.pv-entry').click()
    page.wait_for_selector('.pv-grid')
    page.reload()
    page.wait_for_selector('.pv-grid')
    page.locator('[data-do="pv-open:12"]').click()
    page.locator('.pv-detail summary').click()
    assert 'Short by 11' in page.locator('#pv-result').inner_text()
    slider = page.locator('#pv-yes')
    slider.press('ArrowLeft')
    assert 'Short by 1 · 40 votes required' in page.locator('#pv-result').inner_text()
    slider.fill('50')
    assert 'Short by 1 · 51 votes required' in page.locator('#pv-result').inner_text()
    slider.press('ArrowRight')
    assert 'Both thresholds met' in page.locator('#pv-result').inner_text()
    page.keyboard.press('Escape')
    page.locator('[data-do="pv-open:7"]').focus()
    page.keyboard.press('Enter')
    page.locator('dialog summary').click()
    assert 'Article 14' in page.locator('.pv-detail details p').inner_text()
    page.keyboard.press('Escape')
    assert page.evaluate("document.activeElement.dataset.do === 'pv-open:7'")
    for width, theme in [(424, 'dark'), (320, 'light'), (1120, 'light')]:
        page.set_viewport_size({'width': width, 'height': 933})
        page.evaluate('t=>{st.theme=t;applyPrefs()}', theme)
        print(width, 'offline gallery and lesson guides', page.evaluate(SWEEP, 'polity'), flush=True)
    page.set_viewport_size({'width': 424, 'height': 933})
    page.locator('[data-do="pv-open:7"]').click()
    page.locator('dialog [data-do^="go:theory/"]').click()
    page.wait_for_selector('.theory-article .pv-card')
    assert page.url.endswith('#theory/polity/t07-fr-equality')
    page.locator('.pv-card').click()
    page.locator('.pv-detail [data-do="dismiss"]').click()
    page.locator('[data-do^="go:vault/theory/"]').click()
    page.locator('.vt-article .pv-card').click()
    assert page.locator('#dialogTitle').inner_text() == 'Who can claim equality?'
    page.keyboard.press('Escape')
    page.evaluate("go('map/lesson/0')")
    page.wait_for_selector('.mm-title .pv-img')
    page.locator('[data-do="mm-mode:recall"]').click()
    assert not page.locator('main .pv-img').count()
    page.evaluate("go('subject/1')")
    page.wait_for_selector('.subject-heading')
    assert not page.locator('main .pv-entry,main .pv-img').count()
    page.evaluate("go('lesson/20')")
    page.wait_for_selector('.lesson .pv-card')
    print('Polity readers and maps', page.evaluate(READERS, 'polity'), flush=True)
    page.goto(base + '#subject/3/library')
    page.locator('[data-do="go:economics"]').click()
    page.wait_for_selector('[data-do="ev-open:2"]')
    page.reload()
    page.wait_for_selector('[data-do="ev-open:2"]')
    for width, theme in [(424, 'dark'), (320, 'light'), (1120, 'light')]:
        page.set_viewport_size({'width': width, 'height': 933})
        page.evaluate('t=>{st.theme=t;applyPrefs()}', theme)
        print(width, 'offline Economics gallery and lesson guides', page.evaluate(SWEEP, 'economics'), flush=True)
    page.set_viewport_size({'width': 424, 'height': 933})
    progress = page.evaluate('localStorage.getItem(key)')
    assert page.locator('.pv-try').count() == 7
    for n, examples in {
        2: [(20, '80 baskets'), (60, '40 baskets'), (80, '20 baskets')],
        3: [(25, '₹17 per cup'), (100, '₹8 per cup'), (200, '₹6.5 per cup')],
        5: [(20, '₹20 + ₹0 + ₹30 = ₹50'), (50, '₹20 + ₹30 + ₹0 = ₹50')],
        6: [(800, '−20%'), (1000, '0%'), (1100, '10%'), (1300, '30%')],
        7: [(95, 'primary deficit of 0'), (150, 'primary deficit of 55')],
        15: [(70, '₹1,000 less'), (80, 'unchanged'), (100, '₹2,000 more')],
        18: [(20, 'receive 5%'), (40, 'receive 15%'), (100, 'receive 100%')]
    }.items():
        page.locator(f'[data-do="ev-open:{n}"]').click()
        for value, expected in examples:
            page.locator('#ev-slider').fill(str(value))
            result = page.locator('#ev-result p').inner_text().replace('-', '−')
            assert expected in result, (n, value, result)
            assert page.evaluate("dlg.scrollWidth <= dlg.clientWidth + 1")
        page.keyboard.press('Escape')
    assert progress == page.evaluate('localStorage.getItem(key)')
    page.locator('[data-do="ev-open:2"]').click()
    page.locator('dialog [data-do^="go:theory/"]').click()
    page.wait_for_selector('.theory-article .pv-card')
    assert page.url.endswith('#theory/economics/e02-micro-demand-supply-elasticity')
    page.locator('[data-do^="go:vault/theory/"]').click()
    page.locator('.vt-article .pv-card').click()
    page.locator('#ev-slider').press('End')
    assert '20 baskets' in page.locator('#ev-result').inner_text()
    page.keyboard.press('Escape')
    page.evaluate("go('map/chapter/6-5')")
    page.wait_for_selector('.mm-title img[src$="economics-06.webp"]')
    page.locator('[data-do="mm-mode:recall"]').click()
    assert not page.locator('main .pv-img').count()
    page.evaluate("go('lesson/79')")
    page.wait_for_selector('.lesson .pv-card')
    print('Economics readers and maps', page.evaluate(READERS, 'economics'), flush=True)
    assert not errors, errors


if __name__ == '__main__':
    dist = Path(__file__).resolve().parents[1] / 'dist'
    handler = partial(QuietHandler, directory=str(dist))
    with ThreadingHTTPServer(('127.0.0.1', 0), handler) as server, sync_playwright() as pw:
        Thread(target=server.serve_forever, daemon=True).start()
        browser = pw.chromium.launch(executable_path=shutil.which('chromium'))
        try:
            tab = browser.new_page(viewport={'width': 424, 'height': 933},
                                   device_scale_factor=2, color_scheme='dark', reduced_motion='reduce')
            check(tab, f'http://127.0.0.1:{server.server_port}/')
        finally:
            browser.close()
            server.shutdown()

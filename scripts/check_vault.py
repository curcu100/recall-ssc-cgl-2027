"""Exercise the offline Theory Vault after running python3 build_pwa.py."""
from functools import partial
from http.server import ThreadingHTTPServer
from pathlib import Path
import shutil
from threading import Thread

from playwright.sync_api import sync_playwright

from check_mind_maps import QuietHandler


# Render whole documents in place to avoid Chromium's navigation rate limit.
SWEEP = """async () => {
  await ensureBooks();
  const {files,folders,references}=compileVault();
  const expected=new Set(ids.map(i=>'lesson/'+i));
  for(const [kind,packs] of [['theory',theoryBooks],['note',deepNotes]]){
    for(const pack of Object.values(packs))for(const ch of pack.chapters)
      expected.add(kind+'/'+pack.id+'/'+ch.id);
  }
  books.forEach((b,i)=>Object.keys(b.pages).forEach(n=>expected.add('reader/'+i+'/'+n)));
  const listed=folders.flatMap(f=>f.groups.flatMap(g=>g.list))
    .concat(references.flatMap(b=>b.sections.flatMap(s=>s.list)));
  if(expected.size!==files.size || listed.length!==files.size)throw Error('Wrong file count');
  for(const file of listed){
    if(!expected.delete(file.path) || files.get(file.path)!==file)throw Error('Bad entry '+file.path);
    for(const p of file.links)if(!files.get(p)?.links.has(file.path))throw Error('Bad backlink '+p);
  }
  const count={files:files.size, theory:0, note:0, lessons:0, books:0};
  const article=(path,title)=>{
    main.innerHTML=theoryVault.page(path);
    const doc=main.querySelector('.vt-article');
    if(!doc || !doc.textContent.includes(title))throw Error('Missing content '+path);
    if(document.documentElement.scrollWidth>innerWidth+1)throw Error('Overflow '+path);
    return doc;
  };
  for(const [kind,packs] of [['theory',theoryBooks],['note',deepNotes]]){
    for(const pack of Object.values(packs))for(const ch of pack.chapters){
      const path=kind+'/'+pack.id+'/'+ch.id;
      const doc=article(path,ch.title);
      const expectCount=(selector,n)=>{
        if(doc.querySelectorAll(selector).length!==n)throw Error('Incomplete '+selector+' '+path);
      };
      if(kind==='theory'){
        const blocks=ch.sections.flatMap(s=>s.blocks);
        expectCount('.th-sec',ch.sections.length);
        expectCount('.th-q',ch.checks.length);
        expectCount('.dg-card',blocks.filter(b=>b.type==='diagram').length);
        expectCount('.note-table',blocks.filter(b=>b.type==='table').length);
      }else{
        expectCount('.inline-check',ch.checks.length);
        expectCount('.pdf-page-card',ch.fullPages.length);
        expectCount('.dg-card',ch.diagrams.length+ch.fullPages.flatMap(p=>p.diagrams||[]).length);
      }
      count[kind]++;
    }
  }
  for(const list of subjectIds){
    const id=list[0];
    const doc=article('lesson/'+id,L[id].t);
    for(const [term] of L[id].f)if(!doc.textContent.includes(term))throw Error('Missing fact '+id);
    count.lessons++;
  }
  books.forEach((b,i)=>{
    const [n,title]=b.idx[0];
    article('reader/'+i+'/'+n,title);
    count.books++;
  });
  return count;
}"""


def check(page, base):
    errors = []
    page.on('pageerror', lambda e: errors.append(str(e)))
    page.on('console', lambda m: errors.append(m.text) if m.type == 'error' else None)
    page.set_default_timeout(15000)
    page.goto(base)
    page.wait_for_function('!!navigator.serviceWorker.controller')

    def click(action):
        page.locator(f'[data-do="{action}"]:visible').first.click()

    def visit(path):
        page.evaluate('path=>go("vault/"+path)', path)
        page.wait_for_function("""path=>view==='vault' && location.hash==='#vault/'+path &&
            theoryVault.active()?.path===path""", arg=path)
        page.wait_for_selector('.vt-article')

    def follow(link):
        href = link.get_attribute('href') or link.get_attribute('data-do').replace('go:', '#')
        assert href.startswith('#vault/')
        target = link.locator('circle').last if link.locator('.vg-halo').count() else link
        target.click()
        page.wait_for_function("""h=>location.hash===h && view==='vault' &&
            '#vault/'+theoryVault.active()?.path===h && !dlg.open""", arg=href)
        page.wait_for_selector('.vt-article')

    def progress():
        return page.evaluate("""() => [st.marks,st.finished,st.activity,st.last,st.position,
                                       st.noteRead,st.theoryRead,st.ratings,st.checkpoints]""")

    initial = progress()
    click('go:vault')
    page.wait_for_selector('.vt-article')
    click('vt-files')
    page.wait_for_selector('#dialog .vt-tree')
    follow(page.locator('#dialog .vt-tree [data-do^="go:vault/"]:visible').nth(1))
    click('vt-graph')
    page.wait_for_selector('#dialog .vault-graph a[href^="#vault/"]')
    page.keyboard.press('Escape')

    theory = 'theory/polity/t01-historical-background'
    click('vt-search')
    page.fill('#vt-query', 'Historical Background')
    follow(page.locator(f'#dialog [data-do="go:vault/{theory}"]'))
    page.wait_for_selector('.vt-article h1 mark')
    page.wait_for_selector('.vt-article .th-sec')
    page.locator('button.vt-inline').first.click()
    page.wait_for_function('scrollY>100')
    click('vt-outline')
    page.locator('#dialog [data-do^="vt-jump:th-sec-"]').nth(1).click()
    page.wait_for_function('!dlg.open && scrollY>100')
    assert progress() == initial

    click('vt-star')
    page.wait_for_selector('[data-do="vt-star"][aria-pressed="true"]')
    memo = 'Review the 1919 & 1935 Acts <again> [[lesson/94]]'
    click('vt-write')
    page.fill('#vt-memo', memo)
    click('vt-save')
    assert '<again>' in page.locator('.vt-personal p').text_content()
    follow(page.locator('.vt-personal a[href="#vault/lesson/94"]'))
    assert page.locator(f'#vt-related [data-do="go:vault/{theory}"]').count()
    assert page.locator('.vt-read').first.get_attribute('data-do') == 'go:lesson/94'
    assert progress() == initial
    visit(theory)
    page.locator('[data-do^="th-ans:"]').first.click()
    page.wait_for_selector('.th-checks .opt.yes')
    click('th-read:polity:t01-historical-background')
    assert page.evaluate("!!st.theoryRead['polity:t01-historical-background']")

    visit('note/ancient-history/a02-indus-valley')
    page.locator('[data-do^="notecheck:"]').first.click()
    page.wait_for_selector('#secChecks .feedback')
    page.fill('#pdfFilter', 'Dholavira')
    page.wait_for_selector('#pdfPagesList mark')
    page.fill('#pdfFilter', '')
    click('togglenote:ancient-history:a02-indus-valley')
    assert page.evaluate("!!st.noteRead['ancient-history:a02-indus-valley']")
    print('Mobile navigation, search, theory and lecture questions, read flags and PDF filter passed', flush=True)

    page.set_viewport_size({'width': 1440, 'height': 933})
    visit(theory)
    page.wait_for_selector('.vt-tree')
    click('vt-focus')
    page.wait_for_selector('.vt-context', state='hidden')
    click('vt-focus')
    page.wait_for_selector('.vt-context')
    follow(page.locator('.vt-context .vault-graph a[href^="#vault/"]').first)
    assert page.evaluate('document.documentElement.scrollWidth<=innerWidth+1')
    page.set_viewport_size({'width': 424, 'height': 933})
    # A subject with no separate Ultimate Theory textbook still has its
    # relevant GS Theory pages available under the subject folder.
    visit(theory)
    click('vt-files')
    for folder in ('folder-4', 'shelf-4-0'):
        page.locator(f'#dialog [data-folder="{folder}"]>summary').click()
    page.locator('#dialog [data-folder="shelf-4-0"] details>summary').first.click()
    follow(page.locator('#dialog [data-do="go:vault/reader/0/522"]'))
    page.wait_for_selector('#vt-ref')
    page.keyboard.press('Control+k')
    page.fill('#vt-query', 'Historical Background')
    page.keyboard.press('Enter')
    page.wait_for_selector('.vt-article h1 mark')
    page.evaluate('scrollTo(0,2500)')
    page.wait_for_function('scrollY>2000')
    click('vt-tabs')
    page.locator('#dialog [data-do="go:vault/reader/0/522"]').click()
    page.wait_for_selector('#vt-ref')
    click('vt-tabs')
    page.locator(f'#dialog [data-do="go:vault/{theory}"]').click()
    page.wait_for_function('scrollY>2000 && !!document.querySelector(".th-sec")')
    click('vt-tabs')
    click('vt-close:reader/0/522')
    assert 'reader/0/522' not in page.evaluate('st.vault.tabs')
    click('settings')
    page.locator('dialog .fold summary').click()
    with page.expect_download() as downloaded:
        click('export')
    page.locator('#importfile').set_input_files(downloaded.value.path())
    click('confirm')
    page.wait_for_selector('.hero')
    click('go:vault')
    page.wait_for_function('scrollY>2000 && !!document.querySelector(".th-sec")')
    print('Subject tree, tabs, reading positions and workspace backup passed', flush=True)
    visit('reader/4/3')
    page.context.set_offline(True)
    page.reload()
    page.wait_for_selector('.vt-article')
    assert 'DEMAND FOR A CONSTITUENT ASSEMBLY' in page.locator('.vt-article').text_content()
    assert page.locator('.vt-read').first.get_attribute('data-do') == 'go:reader/4/3'
    visit(theory)
    page.wait_for_selector('[data-do="vt-star"][aria-pressed="true"]')
    click('vt-write')
    assert page.locator('#vt-memo').input_value() == memo
    page.keyboard.press('Escape')
    assert page.evaluate('Object.keys(st.noteRead).length===1 && Object.keys(st.theoryRead).length===1')
    print('Desktop graph links, saved notes, stars and offline source reload passed', flush=True)

    before = progress()
    print(page.evaluate(SWEEP), flush=True)
    assert progress() == before, 'Browsing changed study progress'
    assert not errors, errors


if __name__ == '__main__':
    dist = Path(__file__).resolve().parents[1] / 'dist'
    handler = partial(QuietHandler, directory=str(dist))
    with ThreadingHTTPServer(('127.0.0.1', 0), handler) as server, sync_playwright() as pw:
        Thread(target=server.serve_forever, daemon=True).start()
        browser = pw.chromium.launch(executable_path=shutil.which('chromium'))
        try:
            tab = browser.new_page(viewport={'width': 424, 'height': 933},
                                   device_scale_factor=2, color_scheme='dark')
            check(tab, f'http://127.0.0.1:{server.server_port}/')
        finally:
            browser.close()
            server.shutdown()

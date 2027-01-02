"""Browser checks for the study flow. Build dist first, then run with Playwright."""
from functools import partial
from http.server import ThreadingHTTPServer
from pathlib import Path
import shutil
from threading import Thread

from playwright.sync_api import sync_playwright

from check_mind_maps import QuietHandler


def check(page, base):
    errors = []
    page.on('pageerror', lambda error: errors.append(str(error)))
    page.on('console', lambda msg: errors.append(msg.text) if msg.type == 'error' else None)
    page.set_default_timeout(16000)
    page.goto(base)
    page.wait_for_function("!!navigator.serviceWorker.controller")

    def click(action):
        page.locator(f'[data-do="{action}"]:visible').first.click()

    def visit(route):
        page.evaluate('r=>go(r)', route)
        page.wait_for_function("""r => location.hash==='#'+r && view===r.split('/')[0] &&
            slugArg===(r.split('/')[1]||'') && chapterSlug===(r.split('/')[2]||'')""", arg=route)

    assert page.locator('.hero button').count() == 1
    assert page.locator('.daily-goal').count() == 3
    assert page.locator('.launch-grid').bounding_box()['y'] < 850
    click('goals')
    page.locator('#goalsform input').first.fill('3')
    page.locator('#goalsform button').click()
    assert '0 / 3' in page.locator('.daily-goal').first.inner_text()
    click('go:daily')
    click('daily:' + str(page.evaluate('dailyData().o.indexOf(dailyData().k)')))
    page.wait_for_selector('#qd .feedback')
    visit('today')
    assert page.locator('[data-do="go:daily"]').inner_text() == 'Daily answer'

    click('go:subjects')
    page.wait_for_selector('.course-grid .tile')
    tiles = page.locator('.course-grid .tile')
    assert tiles.count() == 8
    last = tiles.last.bounding_box()
    assert last['y'] + last['height'] < page.locator('#mobile').bounding_box()['y']
    click('go:subjects/library')
    click('go:theory/polity')
    page.wait_for_selector('#theoryList button')
    assert page.locator('#theoryList button').count() == 25
    page.locator('#theoryList button').first.click()
    page.locator('.th-checks .opt').first.click()
    page.wait_for_selector('.th-checks .opt.yes')
    page.locator('[data-do^="th-read:"]').first.click()
    visit('subject/0/library')
    click('go:notes/polity')
    page.locator('[data-do^="go:note/polity/"]').first.click()
    page.locator('#secChecks .opt').first.click()
    page.wait_for_selector('#secChecks .opt.yes')
    page.locator('[data-do^="togglenote:"]').click()

    visit('subject/0')
    assert page.locator('.topic-group[open]').count() == 1
    page.locator('.topic-group[open] .action').nth(1).click()
    page.wait_for_selector('.lesson-tools')
    lesson = page.evaluate('arg')
    assert lesson != 0
    click('aids:' + str(lesson))
    click('explain:' + str(lesson))
    page.wait_for_selector('#wordFind')
    click('dismiss')
    click('line:1')
    start = page.evaluate('currentLine(arg)')
    click('step:1')
    assert page.evaluate('currentLine(arg)') == start + 1
    bookmark = page.locator('#focus [data-do^="mark:"]').get_attribute('data-do')
    page.locator('#focus [data-do^="mark:"]').click()
    visit('today')
    assert page.locator('.hero button').get_attribute('data-do') == f'go:lesson/{lesson}'
    page.locator('.hero button').click()
    assert page.locator('#focus [data-do^="mark:"]').get_attribute('data-do') == bookmark
    assert page.evaluate('currentLine(arg)') == start + 1
    click(f'finish:{lesson}')
    page.wait_for_selector('.hero')
    assert page.evaluate('Object.keys(st.finished).length===1')

    visit('practice')
    page.select_option('#ps', '2')
    page.select_option('#pc', '5')
    click('quick')
    click('answer:' + str(page.evaluate('st.sessions.quiz.items[0].o.indexOf(st.sessions.quiz.items[0].k)')))
    page.wait_for_selector('.quiz-sheet .feedback')
    page.locator('.quiz-sheet [data-do="go:practice"]').click()
    page.wait_for_selector('[data-view=practice]')
    assert page.locator('.activity [data-do="go:quiz"]').is_visible()
    visit('today')
    assert page.locator('.hero button').get_attribute('data-do') == 'go:quiz'
    page.locator('.hero button').click()
    click('submit')
    click('confirm')
    page.wait_for_selector('[data-view=report]')
    visit('revision')
    click('startcards:random')
    click('flip')
    click('rate:1')
    visit('revision')
    click('go:cards')
    page.wait_for_selector('#swipeCard')
    visit('progress')
    click('progperiod:7')
    assert page.locator('[data-do="progperiod:7"]').get_attribute('aria-pressed') == 'true'
    click('settings')
    page.locator('dialog .fold summary').click()
    with page.expect_download() as downloaded:
        click('export')
    page.locator('#importfile').set_input_files(downloaded.value.path())
    click('confirm')
    page.wait_for_selector('dialog', state='hidden')
    click('fliptheme')
    visit('today')
    assert page.evaluate("""st.goals[0]===3 && Object.keys(st.saved).length===1 &&
        Object.keys(st.noteRead).length===1 && Object.keys(st.theoryRead).length===1 &&
        st.sessions.cards.at===1 && st.logs.length===1 && st.theme==='light'""")
    stored = page.evaluate('localStorage.getItem(key)')
    page.context.set_offline(True)
    page.reload()
    page.wait_for_selector('.hero')
    assert page.evaluate('localStorage.getItem(key)') == stored
    assert page.evaluate("""async () => {
      await document.fonts.ready;
      return ['Lora','Manrope'].every(name=>[...document.fonts].some(f=>f.family===name && f.status==='loaded'));
    }""")
    assert page.locator('.hero button').get_attribute('data-do') == 'go:cards'
    print('Study flow, resume, bookmarks, settings, offline restart and fonts passed', flush=True)

    # Reset the offline course after a real study session, with a second tab open.
    visit('progress')
    click('resetprogress')
    assert page.evaluate('document.activeElement.textContent === "Cancel"')
    page.get_by_role('button', name='Cancel', exact=True).click()
    assert page.evaluate('localStorage.getItem(key)') == stored

    click('resetprogress')
    page.evaluate("() => {Storage.prototype.setItem = () => {throw new Error('Storage unavailable')}}")
    click('confirmreset')
    assert 'unchanged' in page.locator('dialog').inner_text()
    assert page.evaluate('localStorage.getItem(key) === JSON.stringify(st)')
    page.reload()
    page.wait_for_selector('.prog-grid')

    page.evaluate("""() => {
        st.notes[0]='My note';
        st.sourceMarks['0/522']=1;
        st.personal=[{k:'u123456789',a:'Answer',c:'Question',date:day(),e:'Source'}];
        st.ratings.u123456789=[3,dayIndex()];
        st.vault={tabs:['lesson/0'],recent:['lesson/0'],positions:{'lesson/0':0.5},
                  stars:['lesson/0'],memos:{'reader/0/522':'My annotation'}};
        st.checkpoints[0]=[10,15];
        st.sessions.quiz=st.logs[0];
        noteCheckState.example=1;
        theoryCheckState.example=1;
        save();
    }""")
    visit('lesson/0')
    other = page.context.new_page()
    other.goto(base + '#vault/lesson/0')
    other.wait_for_selector('.vt-article')
    other.evaluate("st.notes[1]='Another tab';save()")
    click('settings')
    click('resetprogress')
    with page.expect_download() as before_reset:
        click('export')
    click('confirmreset')
    page.wait_for_selector('.hero')
    other.wait_for_selector('.hero')
    assert other.evaluate('!st.tries && !courseStatus().count')
    other.close()
    assert page.evaluate('!Object.keys(noteCheckState).length && !Object.keys(theoryCheckState).length')
    page.reload()
    page.wait_for_selector('.hero')
    assert page.evaluate("""() => {
        const blank=initial();
        const progress=['finished','activity','marks','position','last','ratings','errors','logs','daily',
            'noteRead','theoryRead','sessions','checkpoints','subStats','correct','tries'];
        return progress.every(k=>JSON.stringify(st[k])===JSON.stringify(blank[k])) &&
            pathAction()[0]==='Start lesson' && !streak() && !due().length &&
            st.goals[0]===3 && st.theme==='light' && st.notes[0]==='My note' && st.notes[1]==='Another tab' &&
            st.sourceMarks['0/522'] && Object.keys(st.saved).length===1 && all.u123456789.a==='Answer' &&
            !st.vault.recent.length && !Object.keys(st.vault.positions).length &&
            st.vault.stars[0]==='lesson/0' && st.vault.memos['reader/0/522']==='My annotation';
    }""")
    click('settings')
    page.locator('dialog .fold summary').click()
    page.locator('#importfile').set_input_files(before_reset.value.path())
    click('confirm')
    page.wait_for_selector('dialog', state='hidden')
    assert page.evaluate("st.notes[1]==='Another tab' && st.tries>0 && st.checkpoints[0][0]===10 && st.logs.length===1 && st.sessions.cards.at===1")
    print('Offline reset, cancellation, other tabs, preserved materials and backup restore passed', flush=True)

    for width in [320, 424, 861, 1280]:
        page.set_viewport_size({'width': width, 'height': 933})
        click('fliptheme')
        for route in ['today', 'subjects', 'subjects/library', 'subject/0', 'subject/7',
                      'practice', 'revision', 'progress', 'maps', 'maps/0', 'lesson/0',
                      'notes/polity', 'theory/polity', 'search', 'roadmap', 'daily']:
            visit(route)
            overflow = page.evaluate('document.documentElement.scrollWidth-innerWidth')
            assert overflow <= 1, (width, route, overflow)
        print(width, 'px passed', flush=True)
    assert not errors, errors


if __name__ == '__main__':
    dist = Path(__file__).resolve().parents[1] / 'dist'
    handler = partial(QuietHandler, directory=str(dist))
    with ThreadingHTTPServer(('127.0.0.1', 0), handler) as server, sync_playwright() as pw:
        Thread(target=server.serve_forever, daemon=True).start()
        browser = pw.chromium.launch(executable_path=shutil.which('chromium'))
        try:
            context = browser.new_context(viewport={'width': 424, 'height': 933}, device_scale_factor=2, color_scheme='dark')
            tab = context.new_page()
            check(tab, f'http://127.0.0.1:{server.server_port}/')
        finally:
            browser.close()
            server.shutdown()

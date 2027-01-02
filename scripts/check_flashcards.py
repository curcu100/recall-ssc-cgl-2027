"""Build dist first, then run these flashcard checks with Playwright and Chromium."""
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
    page.set_default_timeout(15000)
    page.goto(base + '#revision')
    page.wait_for_function("!!navigator.serviceWorker.controller")

    def click(action):
        page.locator(f'[data-do="{action}"]:visible').first.click()

    def visit(route):
        page.evaluate('r=>go(r)', route)
        page.wait_for_function("""r => view===r.split('/')[0] && slugArg===(r.split('/')[1]||'')""", arg=route)

    def swipe(dx):
        box = page.locator('#swipeCard').bounding_box()
        x, y = box['x'] + box['width'] / 2, box['y'] + box['height'] / 2
        page.mouse.move(x, y)
        page.mouse.down()
        page.mouse.move(x + dx, y, steps=5)
        page.mouse.up()

    # An ordinary subject round can be paused while studying the separate deck.
    click('fc-subjects')
    assert page.locator('dialog [data-do^="startcards:sub:"]').count() == 8
    click('startcards:sub:0')
    page.wait_for_selector('#swipeCard')
    assert page.evaluate('st.sessions.cards.keys.length===20 && st.sessions.cards.keys.every(k=>all[k].s===0)')
    page.keyboard.press('Space')
    page.wait_for_selector('.fc-answer')
    swipe(115)
    assert page.evaluate('st.sessions.cards.at===1 && st.activity[day()][2]===1')
    click('fc-undo')
    assert page.evaluate('st.sessions.cards.open && !st.activity[day()] && !Object.keys(st.ratings).length')
    page.keyboard.press('3')
    assert page.evaluate('Object.values(st.ratings)[0][1]===dayIndex()+3')
    original = page.evaluate('st.sessions.cards')
    click('go:revision')
    click('go:articles')
    assert '50' in page.locator('#fc-topic option:checked').inner_text()
    click('fc-more')
    assert page.locator('.fc-index').count() == 30
    page.fill('#fc-search', 'equality')
    assert page.locator('.fc-index mark').count()
    page.fill('#fc-search', 'Article 21A')
    assert page.locator('.fc-index').count() == 1
    page.locator('.fc-index summary').click()
    click('fc-save:21A')
    assert page.locator('.fc-index details[open]').count() == 1
    click('fc-one:21A')
    page.wait_for_selector('#fc-guess')
    assert '21A' not in page.locator('#swipeCard').inner_text()
    page.fill('#fc-guess input', 'no')
    page.keyboard.press('Enter')
    assert not page.evaluate('st.sessions.articles.open')
    page.fill('#fc-guess input', '14')
    page.keyboard.press('Enter')
    assert 'Equality' in page.locator('.fc-contrast').inner_text()
    assert 'Article 21A' in page.locator('.fc-answer h2').inner_text()
    swipe(-112)
    page.wait_for_selector('.fc-finish')
    assert page.evaluate("flashcards.articleDue().join()==='21A' && st.activity[day()][2]===2")
    click('fc-undo')
    assert page.evaluate("!st.articleRatings['21A'] && st.activity[day()][2]===1 && st.sessions.articles.typed==='14'")
    click('rate:0')
    click('fc-retry')
    page.fill('#fc-guess input', 'Art. 21a')
    page.locator('#fc-guess button').click()
    assert 'Correct' in page.locator('.fc-correct').inner_text()
    click('rate:1')
    assert page.evaluate("!flashcards.articleDue().length && st.articleRatings['21A'][1]===dayIndex()+1")
    assert original == page.evaluate('st.sessions.cards')
    print('Subject round, article search, answer checks, swipe, undo and retry passed', flush=True)

    visit('subject/0')
    click('go:articles')
    click('fc-filter:saved')
    assert 'Start 1 card' in page.locator('[data-do="fc-start"]').inner_text()
    page.select_option('#fc-topic', '35')
    click('fc-mode:both')
    click('fc-size:5')
    click('fc-start')
    page.wait_for_selector('#fc-guess')
    assert page.evaluate("""st.sessions.articles.keys.length===5 &&
        st.sessions.articles.keys.every(k=>parseInt(k)>=12 && parseInt(k)<=35 && k!=='21A')""")
    # Tap the centre of the card rather than the reveal control.
    page.locator('#swipeCard').click()
    click('rate:0')
    assert page.locator('.fc-front').inner_text().startswith('Article ')
    assert page.locator('#fc-guess').count() == 0
    click('flip')
    article = page.evaluate('st.sessions.articles')
    page.context.set_offline(True)
    page.reload()
    page.wait_for_selector('.fc-answer')
    assert article == page.evaluate('st.sessions.articles')
    page.locator('.fc-source').click()
    page.wait_for_selector('.th-sec')
    visit('articles')
    click('go:cards/articles')
    page.wait_for_selector('.fc-answer')
    click('settings')
    page.locator('dialog .fold summary').click()
    with page.expect_download() as downloaded:
        click('export')
    click('dismiss')
    click('settings')
    click('resetprogress')
    click('confirmreset')
    page.wait_for_selector('.hero')
    assert page.evaluate("""st.articleSaved['21A'] && !Object.keys(st.articleRatings).length &&
        !Object.keys(st.sessions).length && !flashcards.articleDue().length""")
    click('settings')
    page.locator('dialog .fold summary').click()
    page.locator('#importfile').set_input_files(downloaded.value.path())
    click('confirm')
    page.wait_for_selector('dialog', state='hidden')
    assert article == page.evaluate('st.sessions.articles')
    assert original == page.evaluate('st.sessions.cards')
    assert page.evaluate("st.articleSaved['21A'] && flashcards.articleDue().length===1")
    print('Topic filters, alternating prompts, related theory, offline reload, reset and restore passed', flush=True)


    # Check every answer in both directions at a compact width and large text.
    page.set_viewport_size({'width': 320, 'height': 800})
    click('fliptheme')
    visit('articles')
    assert page.evaluate('document.documentElement.scrollWidth<=innerWidth+1')
    click('go:cards/articles')
    page.wait_for_selector('.fc-reader')
    count = page.evaluate("""() => {
      st.size=23;
      applyPrefs();
      const saved=st.sessions.articles;
      let n=0;
      for(const [id,clue,tip,chapter] of articleCards){
        for(const mode of ['meaning','number']){
          const number=mode==='number';
          const c={keys:[id],at:0,title:'Test',mode,open:false,again:0};
          st.sessions.articles=c;
          main.innerHTML=flashcards.reader();
          const front=main.querySelector('.fc-front');
          if(front.textContent!==(number?clue:'Article '+id) ||
             !!main.querySelector('#fc-guess')!==number || main.querySelector('.fc-answer') ||
             document.documentElement.scrollWidth>innerWidth+1) throw Error('Prompt '+id);
          c.open=true;
          main.innerHTML=flashcards.reader();
          if(main.querySelector('.fc-answer h2').textContent!==(number?'Article '+id:clue) ||
             !main.querySelector('.fc-answer').textContent.includes(tip) ||
             main.querySelector('.fc-source').dataset.do!=='go:theory/polity/'+chapter ||
             document.documentElement.scrollWidth>innerWidth+1) throw Error('Answer '+id);
          n++;
        }
      }
      st.sessions.articles=saved;
      render();
      return n;
    }""")
    assert count == 2 * 449
    assert not errors, errors
    print(count, 'article prompts and answers passed at 320px with large text', flush=True)


if __name__ == '__main__':
    dist = Path(__file__).resolve().parents[1] / 'dist'
    handler = partial(QuietHandler, directory=str(dist))
    with ThreadingHTTPServer(('127.0.0.1', 0), handler) as server, sync_playwright() as pw:
        Thread(target=server.serve_forever, daemon=True).start()
        browser = pw.chromium.launch(executable_path=shutil.which('chromium'))
        try:
            page = browser.new_page(viewport={'width': 424, 'height': 933}, device_scale_factor=2,
                                    color_scheme='dark', reduced_motion='reduce')
            check(page, f'http://127.0.0.1:{server.server_port}/')
        finally:
            browser.close()
            server.shutdown()

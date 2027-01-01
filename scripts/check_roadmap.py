"""Check the complete course and a student journey after building dist/."""
from functools import partial
from http.server import ThreadingHTTPServer
from pathlib import Path
import shutil
from threading import Thread

from playwright.sync_api import sync_playwright

from check_mind_maps import QuietHandler


def check(page, base):
    errors = []
    page.on('pageerror', lambda e: errors.append(str(e)))
    page.on('console', lambda m: errors.append(m.text) if m.type == 'error' else None)
    page.set_default_timeout(12000)
    page.goto(base)
    page.wait_for_function('!!navigator.serviceWorker.controller')

    def click(action):
        page.locator(f'[data-do="{action}"]:visible').first.click()

    def visit(route):
        page.evaluate('r=>go(r)', route)
        page.wait_for_function("""r => location.hash==='#'+r && view===r.split('/')[0] &&
            slugArg===(r.split('/')[1]||'') && chapterSlug===(r.split('/')[2]||'')""", arg=route)

    print(page.evaluate("""() => {
      const check=(ok,msg)=>{ if(!ok) throw Error(msg) };
      const {units,byLesson}=course;
      check(units.length===Object.keys(unitGuide).length,'Unused unit anchors');
      check(stages.length===12 && planOrder.length===L.length && ids.every(i=>byLesson.has(i)),
            'Some lessons are missing or repeated');
      for(const stage of stages){
        check(stage.units.flatMap(u=>u.lessons).join()===stage.a.join(),stage.name);
      }
      const links=new Set();
      for(const u of units){
        check(unitGuide[u.id] && u.task && u.chapters.length,u.name);
        const keys=unitKeys(u), lessons=new Set(keys.map(k=>all[k].i));
        check(new Set(keys).size===keys.length && lessons.size===u.lessons.length &&
              u.lessons.every(i=>lessons.has(i) && byLesson.get(i)===u),'Quiz '+u.name);
        const element=document.createElement('div');
        element.innerHTML=unitPage(u);
        element.querySelectorAll('[data-do^="go:"]').forEach(b=>links.add(b.dataset.do.slice(3)));
      }
      const expected=new Set(mindMaps.catalogue().map(e=>'map/'+e.path));
      for(const [slug,book] of Object.entries(sheetBooks)){
        book.pages.forEach((p,i)=>expected.add('map/sheet/'+slug+'/'+(i+1)));
      }
      for(const [route,books] of [['theory',theoryBooks],['note',deepNotes]]){
        for(const b of Object.values(books))for(const ch of b.chapters)expected.add(route+'/'+b.id+'/'+ch.id);
      }
      for(const path of expected)check(links.has(path),'Missing '+path);
      for(const path of links){
        if(!path.startsWith('roadmap/')&&!path.startsWith('lesson/'))check(expected.has(path),'Broken '+path);
      }
      check(ids.every(i=>links.has('lesson/'+i)),'Missing lesson link');
      return {stages:stages.length, units:units.length, lessons:L.length, resources:expected.size};
    }"""), flush=True)

    page.evaluate("""() => {
      const check=(ok,msg)=>{ if(!ok) throw Error(msg) };
      const week=()=>studyWeek(courseStatus());
      const action=()=>pathAction()[3];
      const original=st;
      try {
        st=initial();
        check(week().length===7 && week()[0].lessons.join()==='0,1,2,4','First week');
        check(week()[5].groups.at(-1).checkpoint,'Checkpoint reminder');
        st.finished[0]=day();
        st.activity[day()]=[1,0,0];
        st.goals=[3,5,5];
        check(week()[0].lessons.join()==='1,2' && week()[1].lessons.length===3,'Partial day');
        st.activity[day()]=[3,5,5];
        check(!week()[0].today && week()[0].lessons.length===3,'Next day');
        st.activity={};
        st.marks[78]=1;
        st.last=78;
        const list=week().flatMap(d=>d.lessons);
        check(list[0]===78 && new Set(list).size===21 && !list.includes(0),'Resume unfinished work');
        st.ratings['0_0']=[1,dayIndex()];
        check(action()==='pathcards','Prioritise due cards');
        st=initial();
        for(const i of stages[0].a)st.finished[i]=day();
        check(action()==='checkpoint:0','First checkpoint');
        st.checkpoints[0]=[9,15];
        check(action()==='go:lesson/'+stages[1].a[0] && examPage().includes('Best 9/15'),'Review and continue');
        recordStage({checkpoint:0,items:Array(15)},8);
        check(resultOf(0)[0]===9,'Best score retained');
        for(const i of ids)st.finished[i]=day();
        check(!week().length && action()==='checkpoint:1','Pending checkpoints');
        for(const stage of stages)st.checkpoints[stage.p]=[12,15];
        check(action()==='timed:1' && weekPage(courseStatus()).includes('Final review'),'First mock');
        st.logs=[{tier:1,date:dayOffsetKey(-1),title:'Mock',right:15}];
        check(action()==='timed:2' && examPage().includes('go:report/0'),'Alternate mocks');
      } finally { st=original }
    }""")

    click('go:roadmap')
    page.wait_for_selector('.study-day')
    click('goals')
    page.locator('#goalsform input').first.fill('2')
    page.locator('#goalsform button').click()
    page.locator('#study-day-0 summary').click()
    assert page.locator('#study-day-0 .upnext button').count() == 2
    page.locator('.next-task button').click()
    page.wait_for_selector('.unit-lessons .action')
    assert page.locator('.unit-lessons .action').count() == 4
    page.locator('.materials summary').first.click()
    page.locator('.materials [data-do^="go:theory/"]').first.click()
    page.locator('[data-do^="th-read:"]').first.click()
    visit('roadmap/stages')
    assert '1 / ' in page.locator('.reading-progress summary').inner_text()
    click('go:roadmap/unit/0')
    page.locator('.materials summary').first.click()
    assert 'Read' in page.locator('.materials .action').first.inner_text()
    click('go:lesson/0')
    click('finish:0:test')
    page.wait_for_selector('.quiz-sheet')
    page.evaluate("submit()")
    click('go:roadmap/unit/0')
    click('unitquiz:0')
    page.wait_for_selector('.quiz-sheet')
    assert page.evaluate('st.sessions.quiz.unitId===0 && st.sessions.quiz.items.length===10')
    visit('roadmap')
    assert page.locator('.next-task button').inner_text() == 'Resume quiz'
    click('go:quiz')
    page.wait_for_selector('.quiz-sheet')
    page.evaluate("submit()")
    click('go:roadmap/unit/0')
    click('startcards:unit:0')
    page.wait_for_selector('#swipeCard')
    assert page.evaluate('st.sessions.cards.keys.every(k=>course.byLesson.get(all[k].i).id===0)')
    visit('roadmap/stages/3')
    assert page.locator('#stage-3[open]').count() == 1
    click('go:roadmap/unit/249')
    page.locator('.materials summary').first.click()
    page.locator('.materials [data-do^="go:theory/economics/"]').first.click()
    page.wait_for_selector('[data-do^="th-read:economics:"]')
    visit('roadmap/unit/249')
    page.context.set_offline(True)
    page.reload()
    page.wait_for_selector('.unit-lessons')
    assert page.evaluate('!!st.finished[0] && st.goals[0]===2 && !!st.sessions.cards')
    print('Study flow, pace, reading progress, quiz, flashcards and offline resume passed', flush=True)

    page.evaluate('''() => {
      st.sessions={};
      for(const i of stages[0].a)st.finished[i]=day();
      save();
    }''')
    visit('roadmap')
    click('checkpoint:0')
    page.wait_for_selector('.quiz-sheet')
    assert page.evaluate('st.sessions.quiz.items.length===15')
    page.evaluate('''() => {
        const q=st.sessions.quiz;
        q.items.slice(0,9).forEach((item,i)=>q.answers[i]=item.k);
        submit();
    }''')
    click('go:roadmap/stages/0')
    assert 'Best 9/15' in page.locator('#stage-0 summary').inner_text()
    click('go:roadmap/exam')
    assert 'Best 9/15' in page.locator('[data-do="go:roadmap/stages/0"]').inner_text()
    click('timed:1')
    click('confirm')
    page.wait_for_selector('#timer')
    assert page.evaluate('st.sessions.quiz.tier===1 && st.sessions.quiz.items.length===25')
    page.evaluate('submit()')
    visit('roadmap/exam')
    assert page.locator('.final-cycle [data-do^="timed:"]').first.get_attribute('data-do') == 'timed:2'
    click('go:report/0')
    page.wait_for_selector('.reviewitem')
    visit('roadmap')
    print('Offline checkpoint, review and mock cycle passed', flush=True)

    for width in (320, 424, 1100):
        page.set_viewport_size({'width': width, 'height': 933})
        overflow = page.evaluate("""() => {
          const bad=[];
          const check=(name,html)=>{
            main.innerHTML=html;
            main.querySelectorAll('details').forEach(el=>el.open=true);
            if(document.documentElement.scrollWidth>innerWidth+1)bad.push(name);
          };
          for(const tab of ['','stages','exam']){
            slugArg=tab;
            check(tab,roadmap());
          }
          slugArg='unit';
          for(const unit of course.units)check(unit.name,unitPage(unit));
          return bad;
        }""")
        assert not overflow, (width, overflow)
        print(width, 'px passed for all expanded units and tabs', flush=True)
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

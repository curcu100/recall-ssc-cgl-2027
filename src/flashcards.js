// The Polity deck has a separate queue and schedule. Article numbers are stable
// IDs, never indices into lessons or the graded question bank.
const flashcards = (() => {
  const articles = new Map(articleCards.map(([id, clue, tip, chapter]) => [id, {clue, tip, chapter}]));
  const numbers = [...articles.keys()];
  const core = '1 3 12 14 15 16 17 18 19 20 21 21A 22 23 24 25 29 30 32 36 39A 40 44 48A 51A 54 61 72 74 76 79 108 110 112 123 124 143 148 161 226 243K 280 300A 324 326 343 352 356 360 368'.split(' ');
  const sections = [
    [11,'Union & citizenship'], [35,'Fundamental Rights'], [51,'Directive Principles & duties'],
    [78,'Union executive'], [123,'Parliament & ordinances'], [151,'Supreme Court & audit'],
    [213,'State executive & legislatures'], [242,'State courts & Union territories'],
    [244,'Local government & tribal areas'], [263,'Union–state relations'],
    [307,'Finance, property & trade'], [323,'Services & tribunals'],
    [342,'Elections & special provisions'], [351,'Languages'], [360,'Emergencies'],
    [395,'Amendments & other provisions']
  ];
  const section = id => sections.find(([end]) => parseInt(id,10) <= end)[1];
  const modes = {number:'Find number', meaning:'Explain', both:'Both'};
  const intervals = [0,1,3,7,14,30];
  let topic = '', direction = 'number', size = 10, search = '', limit = 10;
  let undo, result;

  const isArticle = () => slugArg === 'articles';
  const slot = () => isArticle() ? 'articles' : 'cards';
  const session = () => st.sessions[slot()];
  const ratings = () => isArticle() ? st.articleRatings : st.ratings;
  function recent() {
    if(result?.owner!==st || result.slot!==slot())return null;
    // A completed personal round can outlive a card deleted from the notebook.
    if(!isArticle() && result.round.keys.some(id=>!all[id]))return null;
    return result.round;
  }
  function remaining(c) {
    const n=c.keys.length-c.at;
    return n+(n===1?' card left':' cards left');
  }
  const available = () => !!(session() || recent());
  function articleDue() {
    const today=dayIndex();
    return numbers.filter(id => st.articleRatings[id]?.[1] <= today)
      .sort((a,b) => st.articleRatings[a][1]-st.articleRatings[b][1]);
  }
  const saved = () => numbers.filter(id => st.articleSaved[id]);
  const mark = id => icon('save','fc-save:'+id,st.articleSaved[id]?'Unsave article':'Save article',!!st.articleSaved[id]);

  function entry() {
    const c = st.sessions.articles, due = articleDue().length;
    const note = c ? 'Resume · '+remaining(c) :
      numbers.length+' cards · '+(due ? due+' due today' : 'Learn both ways');
    return `<button class="fc-entry" data-do="go:articles">${polityVisuals.image(15)}
      <span><small>Indian Polity</small><b>Constitution articles</b><em>${note} ${I('arrow',17)}</em></span></button>`;
  }

  function options() {
    const due = articleDue(), stars = saved();
    const choices = [
      ['core','Core articles',core], ['all','All articles',numbers],
      ['due','Due today',due], ['saved','Saved articles',stars],
      ...sections.map(([end,name]) => [String(end), name, numbers.filter(id=>section(id)===name)])
    ];
    if (!choices.some(([id,,keys])=>id===topic && keys.length)) topic = due.length?'due':'core';
    return choices;
  }

  function controls() {
    const choices = options();
    const keys = choices.find(([id])=>id===topic)[2];
    const count = Math.min(size,keys.length);
    return `<label>Study set<select id="fc-topic">${choices.map(([id,name,list])=>
      `<option value="${id}"${topic===id?' selected':''}${list.length?'':' disabled'}>${esc(name)} · ${list.length}</option>`
    ).join('')}</select></label>
    <div><div class="fc-label">Recall direction</div>
      <div class="fc-switch" role="group" aria-label="Recall direction">${Object.entries(modes).map(([id,name])=>
        `<button data-do="fc-mode:${id}" aria-pressed="${id===direction}">${name}</button>`).join('')}</div>
      <p class="fine muted">${({number:'Read a clue and recall the article number.',meaning:'See the number and explain the provision.',both:'Alternate between numbers and meanings.'})[direction]}</p>
    </div>
    <div class="between wrap"><span class="fc-label">Round size</span>
      <div class="fc-switch" role="group" aria-label="Round size">${[5,10,20,50].map(n=>
        `<button data-do="fc-size:${n}" aria-pressed="${n===size}">${n}</button>`).join('')}</div>
    </div>
    ${btn('Start '+count+(count===1?' card':' cards'),'fc-start','arrow','primary wide')}`;
  }

  function counts() {
    const done=Object.keys(st.articleRatings).length, due=articleDue().length, stars=saved().length;
    return `<span><b>${done} / ${numbers.length}</b>Reviewed</span>
      <button data-do="fc-filter:due"${due?'':' disabled'}><b>${due}</b>Due today</button>
      <button data-do="fc-filter:saved"${stars?'':' disabled'}><b>${stars}</b>Saved</button>`;
  }

  function library() {
    const c = st.sessions.articles;
    if (!c && articleDue().length) topic='due';
    return `<article class="fc-library">
      ${before('Revise','go:revision')}
      <header class="fc-cover">${polityVisuals.image(15)}<small>Indian Polity</small><h1>Constitution articles</h1></header>
      <div class="fc-numbers">${counts()}</div>
      ${c?`<section class="box fc-resume"><div class="between"><b>${esc(c.title)}</b><small>${c.at} / ${c.keys.length}</small></div>
        ${bar(c.at,c.keys.length)}${btn('Resume articles','go:cards/articles','arrow','primary wide')}</section>`:''}
      <${c?'details':'section'} class="box fc-setup${c?' fold':''}">${c?'<summary>Set up another round</summary>':''}
        <div id="fc-controls">${controls()}</div>
      </${c?'details':'section'}>
      <h2>Article index</h2>
      <input type="search" id="fc-search" maxlength="80" aria-label="Find an article" placeholder="Search 21A, equality, emergency…" value="${esc(search)}">
      <div id="fc-results">${results()}</div>
      <p class="muted fine">This set covers selected provisions. Consult the Constitution for the full text.</p>
      ${ext('constitution')}
    </article>`;
  }

  function results(offset=0) {
    const q = search.trim().toLowerCase().replace(/^art(?:icle)?\.?\s*(?=\d)/,'');
    const matches = numbers.filter(id=>{
      const a = articles.get(id);
      return /^\d/.test(q) ? id.toLowerCase().startsWith(q) :
        (a.clue+' '+a.tip+' '+section(id)).toLowerCase().includes(q);
    });
    return (offset?'':`<p class="muted fine" role="status">${matches.length} ${matches.length===1?'article':'articles'}</p>`)+
      matches.slice(offset,limit).map(id=>{
        const a=articles.get(id);
        return `<div class="fc-index">
          <details><summary><strong>${id}</strong><span>${highlight(a.clue,q)}</span></summary>
          <p>${highlight(a.tip,q)}</p>
          <div class="row wrap">${btn('Practise','fc-one:'+id,'rev','link')}
            ${btn('Related theory','go:theory/polity/'+a.chapter,'book','link')}</div></details>
          ${mark(id)}</div>`;
      }).join('')+(matches.length>limit?btn('Show more','fc-more','','secondary wide'):'');
  }

  function startArticles(one) {
    const [, label, list] = options().find(([id])=>id===topic);
    // Prefer due cards, then new ones, before revisiting future reviews.
    const today=dayIndex();
    const priority = id => !st.articleRatings[id] ? 1 : st.articleRatings[id][1]<=today?0:2;
    const keys = one ? [one] : shuffle(list).sort((a,b)=>priority(a)-priority(b)).slice(0,size);
    if (!keys.length) return;
    const begin = () => {
      st.sessions.articles = {keys, at:0, title:one?'Single article':label, mode:direction, open:false, again:0};
      save(); go('cards/articles');
    };
    if (st.sessions.articles) confirmBox('Start another article round?',
      'Your ratings stay saved. This closes the unfinished article round.', begin, 'Start round');
    else begin();
  }

  function refreshControls() {
    $('fc-controls').innerHTML=controls();
  }
  function action(el, command, value) {
    switch(command) {
      case 'fc-reveal':flip();break;
      case 'fc-subjects':
        modal('Subject flashcards','<div class="stack">'+subjects.map((name,i)=>
          row(name,'20 cards','startcards:sub:'+i,pic(i))).join('')+'</div>');break;
      case 'fc-save':
        if(st.articleSaved[value]) delete st.articleSaved[value];
        else st.articleSaved[value]=1;
        save(); haptic(8);
        el.outerHTML=mark(value);
        if(view==='articles'){
          main.querySelector('.fc-numbers').innerHTML=counts();
          refreshControls();
        }
        toast(st.articleSaved[value]?'Article saved':'Article removed from saved');break;
      case 'fc-filter':
        topic=value;
        main.querySelector('.fc-setup').open=true;
        refreshControls();
        $('fc-topic').focus({preventScroll:true});
        $('fc-controls').scrollIntoView({block:'center'});break;
      case 'fc-mode':
      case 'fc-size':
        if(command==='fc-mode')direction=value;else size=Number(value);
        refreshControls();
        main.querySelector('[data-do="'+el.dataset.do+'"]').focus({preventScroll:true});break;
      case 'fc-more':{
        const offset=limit;
        limit+=20;
        el.outerHTML=results(offset);
        break;
      }
      case 'fc-one':startArticles(value);break;
      case 'fc-start':startArticles();break;
      case 'fc-retry':retry();break;
      case 'fc-undo':undoLast();break;
    }
  }
  document.addEventListener('input',e=>{
    if(e.target.id!=='fc-search')return;
    search=e.target.value;limit=10;$('fc-results').innerHTML=results();
  });
  document.addEventListener('change',e=>{
    if(e.target.id!=='fc-topic')return;
    topic=e.target.value;refreshControls();$('fc-topic').focus({preventScroll:true});
  });

  function face(c,id) {
    if(!isArticle()){
      const f=all[id], lesson=L[f.i];
      return {subject:subjects[f.s], s:f.s, prompt:f.q, front:f.c, answer:f.a, help:f.e,
        context:questionContext(id), detail:lesson?.hint||lesson?.intro||f.date,
        link:lesson?'lesson/'+f.i:'', source:lesson?.t};
    }
    const a=articles.get(id);
    const number=c.mode==='number'||(c.mode==='both'&&c.at%2===0);
    return {subject:section(id), s:0, number,
      prompt:number?'Which article covers this?':'What does this article cover?',
      front:number?a.clue:'Article '+id, answer:number?'Article '+id:a.clue, help:a.tip,
      detail:/^243Z[H-T]$/.test(id)?'Part IXB applies to multi-state co-operatives and those in Union territories. The Supreme Court struck down its application to co-operatives confined to one state.':'',
      link:'theory/polity/'+a.chapter, source:'Related Polity theory'};
  }

  function feedback(id, typed) {
    if(!typed)return '';
    if(id===typed)return `<p class="fc-correct">${I('tick',17)} Correct match</p>`;
    const other=articles.get(typed);
    return `<p class="fc-contrast">You entered ${esc(typed)}.${other?' '+esc('Article '+typed+' — '+other.clue)+'.':''} Choose Again to retry.</p>`;
  }

  function nextStage(id, score) {
    return score ? Math.min(5,(ratings()[id]?.[0]||0)+score) : 0;
  }
  function controlsForCard(c,id,card) {
    if(!c.open){
      const type=card.number?`<form id="fc-guess" class="row">
        <input aria-label="Your article number" placeholder="Type the number (optional)" autocomplete="off"
          autocapitalize="characters" spellcheck="false" required maxlength="16">
        <button type="submit" class="secondary">Check</button></form>`:'';
      return type+btn('Show answer','flip','rev','primary wide');
    }
    return `<div class="fc-rate">${['Again','Good','Easy'].map((text,i)=>{
      const days=intervals[nextStage(id,i)];
      return `<button data-do="rate:${i}" class="rate-btn"><b>${text}</b>
        <small>${days?'In '+days+(days===1?' day':' days'):'Today'}</small></button>`;
    }).join('')}</div><p class="swipe-hint">Swipe left for Again · Right for Good</p>`;
  }
  function canUndo(c) {
    return undo?.owner===st && undo.round===c && undo.at+1===c.at && ratings()[c.keys[undo.at]]===undo.rating;
  }
  function reader() {
    const c=session();
    if(!c)return summary(recent());
    const id=c.keys[c.at], card=face(c,id), n=c.keys.length;
    const front=`<div class="fc-prompt">${esc(card.prompt)}</div>
      ${card.context||''}<h2 class="fc-front">${esc(card.front)}</h2>`;
    return `<article class="fc-reader t${card.s}">
      <div class="between fc-head">${isArticle()?before('Polity articles','go:articles'):before('Revise','go:revision')}
        ${canUndo(c)?btn('Undo','fc-undo','again','link'):''}</div>
      <div class="between fc-count"><h1>${esc(c.title)}</h1><b class="tnum">${c.at+1} / ${n}</b></div>
      ${bar(c.at,n)}
      <div id="swipeCard" class="fc-card${c.open?' revealed':''}">
        <div class="between"><span class="fc-stamp">${I(isArticle()?'book':'layers',17)}${esc(card.subject)}</span>
          ${isArticle()?mark(id):bookmark(id)}</div>
        <div class="fc-question">${front}</div>
        ${c.open?`<div class="fc-answer" aria-live="polite">
          <div class="eyebrow">Answer</div><h2>${esc(card.answer)}</h2>
          ${feedback(id,c.typed)}${card.help?'<p>'+esc(card.help)+'</p>':''}
          ${card.detail?'<div class="fc-cue">'+I('bulb',17)+'<p>'+esc(card.detail)+'</p></div>':''}</div>`:
          `<button class="fc-tap" data-do="fc-reveal" aria-label="Reveal answer by tapping the card">${I('rev',16)} Tap card to reveal</button>`}
      </div>
      ${controlsForCard(c,id,card)}
      ${c.open&&card.link?btn(esc(card.source),'go:'+card.link,'arrowne','link fc-source'):''}
    </article>`;
  }

  function flip(typed) {
    const c=session();
    if(!c || c.open)return;
    if(typed)c.typed=typed;
    c.open=true;save();haptic(8);render(true);
  }
  function guess(form) {
    const el=form.querySelector('input');
    const value=el.value.trim().toUpperCase().replace(/^ART(?:ICLE)?\.?\s*/,'').replace(/[\s-]/g,'');
    if(!/^[1-9]\d{0,2}[A-Z]{0,2}$/.test(value)){
      el.setCustomValidity('Use an article number, for example 14 or 21A.');
      el.reportValidity();
      el.oninput=()=>el.setCustomValidity('');
      return;
    }
    flip(value);
  }
  function rate(score) {
    const c=session();
    if(!c?.open || ![0,1,2].includes(score))return;
    const id=c.keys[c.at], prev=ratings()[id], stage=nextStage(id,score);
    const rating=[stage,dayIndex()+intervals[stage]];
    undo={owner:st,round:c,at:c.at,date:day(),score,prev,rating,typed:c.typed};
    ratings()[id]=rating;
    track(2);haptic(12);
    if(!score){c.again++;(c.missed??=[]).push(id)}
    delete c.typed;
    c.open=false;
    if(++c.at===c.keys.length){
      result={owner:st,slot:slot(),round:c};
      delete st.sessions[slot()];
    }
    save();render();
  }
  function undoLast() {
    const c=session()||recent();
    if(!c || !canUndo(c))return;
    const id=c.keys[undo.at];
    if(undo.prev)ratings()[id]=undo.prev;
    else delete ratings()[id];
    if(!undo.score){c.missed.pop();c.again--}
    const count=st.activity[undo.date];
    if(count?.[2]){
      count[2]--;
      if(!count.some(Boolean))delete st.activity[undo.date];
    }
    c.at=undo.at;c.open=true;
    if(undo.typed)c.typed=undo.typed;
    else delete c.typed;
    st.sessions[slot()]=c;
    result=undo=null;save();render();
  }

  function summary(c) {
    const count=c.keys.length;
    const target=isArticle()?'articles':c.path?'today':'revision';
    return `<section class="fc-finish box"><div class="fc-check">${I('tick',27)}</div>
      <div class="eyebrow">${esc(c.title)}</div><h1>Round complete</h1>
      <p>${count} reviewed · ${count-c.again} remembered · ${c.again} again</p>
      ${bar(count-c.again,count,'var(--sq-sage-fg)')}
      <p class="muted">${c.again?'Cards marked Again are due today.':'Your next reviews are scheduled.'}</p>
      ${c.missed?.length?btn('Retry '+c.missed.length+' missed','fc-retry','again','primary wide'):''}
      ${btn('Back to '+(isArticle()?'articles':c.path?'Today':'Revise'),'go:'+target,'arrow',c.missed?.length?'secondary wide':'primary wide')}
      ${canUndo(c)?btn('Undo last rating','fc-undo','again','link'):''}</section>`;
  }
  function retry() {
    const c=recent();
    if(!c?.missed?.length || session())return;
    const keys=shuffle(c.missed.filter(id=>isArticle()?articles.has(id):all[id]));
    if(!keys.length){go('revision');return}
    st.sessions[slot()]={keys,at:0,open:false,again:0,title:'Missed cards',mode:c.mode,path:c.path};
    result=undo=null;save();render();
  }

  function connect() {
    const card=$('swipeCard');
    if(!card || !session()?.open)return;
    let start;
    function clear(){
      start=null;card.classList.remove('swiping');card.style.transform='';
      card.style.opacity='';delete card.dataset.swipe;
    }
    card.addEventListener('pointerdown',e=>{
      if(!e.isPrimary || e.button!==0 || e.target.closest('button'))return;
      start={x:e.clientX,y:e.clientY,id:e.pointerId};
      card.setPointerCapture(e.pointerId);
    });
    card.addEventListener('pointermove',e=>{
      if(start?.id!==e.pointerId)return;
      const x=e.clientX-start.x, y=e.clientY-start.y;
      if(Math.abs(y)>Math.max(10,Math.abs(x)))return clear();
      if(Math.abs(x)<6)return;
      card.classList.add('swiping');
      card.style.transform='translateX('+x*.55+'px) rotate('+(x*.025)+'deg)';
      card.style.opacity=String(Math.max(.65,1-Math.abs(x)/470));
      card.dataset.swipe=x>0?'good':'again';
    });
    card.addEventListener('pointerup',e=>{
      if(start?.id!==e.pointerId)return;
      const x=e.clientX-start.x, y=e.clientY-start.y;
      clear();
      if(Math.abs(x)>=75 && Math.abs(x)>Math.abs(y)*1.3)rate(x>0?1:0);
    });
    card.addEventListener('pointercancel',clear);
    card.addEventListener('lostpointercapture',clear);
  }
  document.addEventListener('keydown',e=>{
    if(view!=='cards'||!session()||dlg.open||e.repeat||e.ctrlKey||e.metaKey||e.altKey||
      e.target.closest('input,textarea,select,button,a,summary'))return;
    if(e.key===' '&&!session().open){e.preventDefault();flip()}
    else if(['1','2','3'].includes(e.key))rate(Number(e.key)-1);
  });

  function checkBackup(data, valid, check) {
    for(const [id,value] of Object.entries(data.articleRatings||{})){
      check(articles.has(id)&&Array.isArray(value)&&value.length===2&&Number.isInteger(value[0])&&
        value[0]>=0&&value[0]<=5&&Number.isSafeInteger(value[1]));
    }
    for(const [id,value] of Object.entries(data.articleSaved||{}))check(articles.has(id)&&value===1);
    for(const name of ['articleRatings','articleSaved']){
      if(name in data)check(data[name] && typeof data[name]==='object' && !Array.isArray(data[name]));
    }
    for(const [kind,ids] of [['cards',valid],['articles',articles]]){
      const c=data.sessions?.[kind];
      if(!c)continue;
      check(Array.isArray(c.keys)&&c.keys.every(k=>ids.has(k))&&Number.isInteger(c.at)&&c.at>=0&&c.at<c.keys.length&&
        Number.isInteger(c.again)&&c.again>=0&&c.again<=c.at&&typeof c.title==='string'&&typeof c.open==='boolean');
      if(c.missed)check(Array.isArray(c.missed)&&c.missed.every(k=>c.keys.slice(0,c.at).includes(k))&&c.missed.length<=c.again);
      if(kind==='articles')check(Object.hasOwn(modes,c.mode)&&new Set(c.keys).size===c.keys.length);
      if(c.typed!=null)check(kind==='articles'&&typeof c.typed==='string'&&/^[1-9]\d{0,2}[A-Z]{0,2}$/.test(c.typed));
    }
  }
  return {entry,reader,library,available,connect,articleDue,remaining,action,flip,guess,rate,checkBackup};
})();

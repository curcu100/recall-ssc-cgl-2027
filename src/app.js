const $=id=>document.getElementById(id),main=$('main'),dlg=$('dialog');
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const pad=n=>String(n).padStart(2,'0');
const day=(d=new Date())=>[d.getFullYear(),pad(d.getMonth()+1),pad(d.getDate())].join('-');
const dayIndex=()=>Math.round(Date.parse(day())/86400000);
const shuffle=a=>{let r=a.slice();for(let i=r.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[r[i],r[j]]=[r[j],r[i]]}return r};
const key='Recall.CGL.27.v1';
const initial=()=>({version:1,one:false,goals:[4,15,10],theme:'dark',haptics:true,size:17,last:0,finished:{},activity:{},marks:{},saved:{},ratings:{},errors:{},logs:[],personal:[],daily:{},notes:{},noteRead:{},theoryRead:{},sessions:{},sourceMarks:{},position:{},checkpoints:{},subStats:{},correct:0,tries:0});
let st=initial(),toastid,view,arg,subarg,slugArg='',chapterSlug='',active,visibleDay=day(),lastQuery='',showSource=false,searchLimit=30;
let books=window.RECALL_BOOKS||null,booksLoading=null,booksLower=null,deferredInstall=null,installDismissed=false;
const L=lessons,ids=L.map((_,i)=>i).sort((a,b)=>L[a].after-L[b].after||a-b),subjectIds=subjects.map((_,s)=>ids.filter(i=>L[i].s===s));
const all={},pool=[],packs=L.map((l,i)=>l.f.map(([a,c,e],j)=>{let k=i+'_'+j;all[k]={k,i,j,a,c,e,q:l.q,s:l.s};pool.push(k);return k}));
const choices=k=>packs[all[k].i].filter(x=>x!==k);

function hydrate(){
  for(let k of Object.keys(all))if(k.startsWith('u'))delete all[k];
  for(let p of st.personal)all[p.k]={...p,q:'Your recall card',s:7,i:-1};
}
try{
  let old=JSON.parse(localStorage.getItem(key));
  if(old?.version===1){
    const base=initial();
    st={...base,...old};
    if(!st.noteRead||typeof st.noteRead!=='object'||Array.isArray(st.noteRead))st.noteRead={};
    if(!st.theoryRead||typeof st.theoryRead!=='object'||Array.isArray(st.theoryRead))st.theoryRead={};
    if(!st.checkpoints||typeof st.checkpoints!=='object'||Array.isArray(st.checkpoints))st.checkpoints={};
    if(!st.subStats||typeof st.subStats!=='object'||Array.isArray(st.subStats))st.subStats={};
    if(typeof st.haptics!=='boolean')st.haptics=true;
    if(!['dark','light','system','amoled'].includes(st.theme))st.theme='dark';
    if(st.theme==='amoled')st.theme='dark';
  }
  localStorage.setItem(key,JSON.stringify(st));
}catch{$('storage').hidden=false}
hydrate();preparePath();

function save(next=st){
  try{
    // A suspended tab can wake up and save an old quiz before its storage event.
    const disk=JSON.parse(localStorage.getItem(key));
    if(disk && disk.replacedAt!==st.replacedAt)return false;
    localStorage.setItem(key,JSON.stringify(next));
    return true;
  }catch{$('storage').hidden=false;return false}
}
function haptic(ms=10){if(st.haptics&&typeof navigator.vibrate==='function'){try{navigator.vibrate(ms)}catch{}}}
function toast(t){clearTimeout(toastid);$('toast').textContent=t;toastid=setTimeout(()=>$('toast').textContent='',2400)}

// Lazy-load 4 MB reference library so Android cold start stays instant
function ensureBooks(){
  if(books)return Promise.resolve(books);
  if(booksLoading)return booksLoading;
  booksLoading=new Promise((resolve,reject)=>{
    const sc=document.createElement('script');
    sc.src='./data/books.js';
    sc.async=true;
    sc.onload=()=>{
      books=window.RECALL_BOOKS||[];
      booksLower=null;
      resolve(books);
    };
    sc.onerror=()=>{booksLoading=null;reject(new Error('Could not load reference library'))};
    document.head.appendChild(sc);
  });
  return booksLoading;
}
function ensureBooksLower(){
  if(!books)return null;
  if(!booksLower){
    booksLower=books.map(b=>Object.entries(b.pages).map(([p,s])=>[p,s,s.toLowerCase()]));
  }
  return booksLower;
}

const icon=(id,action,label,on=false)=>'<button type="button" data-do="'+action+'" class="icon'+(on?' on':'')+'" title="'+esc(label)+'" aria-label="'+esc(label)+'">'+I(id,20,on&&['save','flag'].includes(id))+'</button>';
const btn=(text,act,id='',cls='primary')=>'<button type="button" data-do="'+act+'" class="'+cls+'">'+text+(id?I(id,18):'')+'</button>';
const row=(t,d,a,sym='book',cls='')=>'<button type="button" class="action '+cls+'" data-do="'+a+'">'+(sym?typeof sym==='number'?pic(sym):sym.startsWith('<')?sym:'<span class="badge">'+I(sym,20)+'</span>':'')+'<span class="grow"><b>'+t+'</b>'+(d?'<small>'+d+'</small>':'')+'</span>'+I('right',17)+'</button>';
const ext=id=>{let [t,u]=links[id].split('|');return '<a href="'+esc(u)+'" target="_blank" rel="noopener noreferrer" class="action"><span class="grow"><b>'+t+'</b></span>'+I('link',16)+'</a>'};
const before=(text,act)=>'<button type="button" class="link crumb" data-do="'+act+'">'+I('back',17)+esc(text)+'</button>';
const bar=(n,m,color='')=>'<div class="bar"><i style="width:'+Math.min(100,100*n/(m||1))+'%;'+(color?'background:'+color:'')+'"></i></div>';
const title=(t,d='')=>'<div class="paneltitle"><h1>'+t+'</h1>'+(d?'<p class="muted">'+d+'</p>':'')+'</div>';
const heading=(t,more='',act='')=>'<div class="between sectionTitle"><h2>'+t+'</h2>'+(more?btn(more,act,'arrow','link'):'')+'</div>';

function resolvedTheme(){
  if(st.theme==='system')return window.matchMedia?.('(prefers-color-scheme: light)').matches?'light':'dark';
  return st.theme==='light'?'light':'dark';
}
function applyPrefs(){
  const eff=resolvedTheme();
  document.documentElement.dataset.theme=eff;
  document.documentElement.style.setProperty('--read',st.size+'px');
  const cm=document.querySelector('meta[name="color-scheme"]');
  if(cm)cm.content=st.theme==='system'?'light dark':eff;
  const tc=document.querySelector('meta[name="theme-color"]');
  if(tc)tc.content=eff==='dark'?'#000000':'#faf8f1';
  const bl=$('brandLogo');
  if(bl&&!bl.innerHTML)bl.innerHTML=logo;
}
window.matchMedia?.('(prefers-color-scheme: dark)').addEventListener?.('change',()=>{if(st.theme==='system')frame()});
window.addEventListener('storage',ev=>{
  if(ev.key===key&&ev.newValue){
    try{
      const d=JSON.parse(localStorage.getItem(key));
      if(d?.version===1&&d.replacedAt!==st.replacedAt){
        loadStudyState(d,'Progress updated in another tab');
      }else if(d?.theme){st.theme=d.theme==='amoled'?'dark':d.theme;frame()}
    }catch{}
  }
});

// PWA install prompt (standard cross-browser Chromium flow)
window.addEventListener('beforeinstallprompt',ev=>{
  ev.preventDefault();
  deferredInstall=ev;
  if(view==='today')render(true);
});
window.addEventListener('appinstalled',()=>{
  deferredInstall=null;
  toast('Recall installed on your home screen');
  if(view==='today')render(true);
});
function installBanner(){
  if(!deferredInstall||installDismissed||window.matchMedia?.('(display-mode: standalone)').matches)return '';
  return '<div class="install-banner"><span class="badge">'+I('download',20)+'</span><div class="grow"><b>Install Recall on your phone</b><small>Full-screen AMOLED offline app with shortcuts</small></div>'+btn('Install','installpwa','','primary')+icon('close','dismissinstall','Dismiss')+'</div>';
}

// Register offline Service Worker (when served over HTTP/HTTPS)
if('serviceWorker' in navigator&&location.protocol.startsWith('http')){
  const hadController=!!navigator.serviceWorker.controller;
  let reloadedForSw=false;
  navigator.serviceWorker.addEventListener('controllerchange',()=>{
    if(!hadController||reloadedForSw)return;
    reloadedForSw=true;
    location.reload();
  });
  window.addEventListener('load',()=>{
    navigator.serviceWorker.register('./sw.js',{updateViaCache:'none'})
      .then(reg=>reg.update().catch(()=>{}))
      .catch(()=>{});
  });
}

// Fallback light-dismiss for <dialog closedby="any"> on older browsers (e.g. Safari)
if(dlg&&!('closedBy' in HTMLDialogElement.prototype)){
  dlg.addEventListener('click',ev=>{
    if(ev.target!==dlg)return;
    const r=dlg.getBoundingClientRect();
    if(r.top<=ev.clientY&&ev.clientY<=r.top+r.height&&r.left<=ev.clientX&&ev.clientX<=r.left+r.width)return;
    dlg.close();
  });
}

const cleanKeys=o=>Object.keys(o).filter(x=>all[x]);
const due=()=>cleanKeys(st.ratings).filter(k=>st.ratings[k][1]<=dayIndex()).sort((a,b)=>st.ratings[a][1]-st.ratings[b][1]);
function track(kind){let a=st.activity[day()]??=[0,0,0];a[kind]++}
function streak(){let d=dayIndex(),v=0;if(!st.activity[day()])d--;while(st.activity[new Date(d*864e5).toISOString().slice(0,10)]){v++;d--}return v}
function go(s){if(location.hash==='#'+s){render();return}location.hash=s}

function updateReadProgress(){
  const fill=$(view==='vault'?'vt-progress':'readProgress')?.firstElementChild;
  if(!fill)return;
  if(!(['lesson','note','reader','vault'].includes(view)||view==='theory'&&chapterSlug)){fill.style.width='0%';return}
  const h=document.documentElement;
  const max=h.scrollHeight-h.clientHeight;
  fill.style.width=(max>40?Math.min(100,Math.max(0,(window.scrollY/max)*100)):0)+'%';
}

function frame(){
  document.body.classList.toggle('in-vault',view==='vault');
  let cur=({vault:'subjects',theory:'subjects',daily:'today',maps:'subjects',map:'subjects',subject:'subjects',lesson:'subjects',reader:'subjects',chapters:'subjects',library:'subjects',notes:'subjects',note:'subjects',quiz:'practice',cards:'revision',report:'practice',papers:'practice',paper:'practice',review72:'practice',notebook:'revision',roadmap:'today'})[view]||view;
  let tabs=[['today','Today','home'],['subjects','Subjects','subjects'],['practice','Practice','practice'],['revision','Revise','rev'],['progress','Progress','progress']];
  let nav=tabs.map(([id,lbl,ic])=>'<button type="button" data-do="go:'+id+'" '+(cur===id?'aria-current="page" class="on"':'')+'>'+I(ic,20)+lbl+'</button>').join('');
  if($('desktopNav'))$('desktopNav').innerHTML=nav+
    '<button type="button" data-do="go:vault">'+I('vault',20)+'Vault</button>';
  const eff=resolvedTheme();
  if($('headerTools'))$('headerTools').innerHTML=icon('search','go:search','Search')+icon(eff==='dark'?'sun':'moon','fliptheme',eff==='dark'?'Switch to warm paper light mode':'Switch to AMOLED dark mode')+icon('settings','settings','Settings and backups');
  $('mobile').className='nav';$('mobile').innerHTML=nav;
  applyPrefs();
  document.body.classList.toggle('testing-mode',view==='quiz');
}

function render(keep=false){
  if(dlg.open)dlg.close();
  const y=window.scrollY;
  if(view==='vault')theoryVault.leave(keep);
  const expanded=keep?[...main.querySelectorAll('details.fold[open][id]')].map(el=>el.id):[];
  const rawParts=location.hash.slice(1).split('/');
  view=rawParts[0]||'today';
  slugArg=rawParts[1]||'';
  chapterSlug=rawParts[2]||'';
  arg=/^\d{1,4}$/.test(slugArg)?+slugArg:0;
  subarg=/^\d{1,4}$/.test(chapterSlug)?+chapterSlug:0;

  if(view==='lesson'&&!L[arg]||view==='subject'&&!subjects[arg])view='today';
  if(view==='reader'&&books&&!books[arg]?.pages[subarg])view='library';
  if(view==='quiz'&&!st.sessions.quiz)view='practice';
  if(view==='cards'&&!st.sessions.cards)view='revision';
  if(view==='report'&&!st.logs[arg])view='practice';

  const routes={
    today,daily:()=>before('Today','go:today')+'<article id="qd" class="box quizbox">'+dailyBox()+'</article>',roadmap,chapters,subjects:directory,subject,lesson,library,reader,search,
    practice,papers,paper,review72,revision,progress:progressView,quiz,cards,report,notebook,
    maps:mindMaps.library,
    vault:()=>theoryVault.page(rawParts.slice(1).join('/')),
    map:()=>mindMaps.reader(rawParts.slice(1).join('/')),
    notes:()=>notesView(slugArg||'polity'),
    note:()=>noteChapterView(slugArg||'polity',chapterSlug),
    theory:()=>chapterSlug?theoryChapterView(slugArg||'polity',chapterSlug):theoryView(slugArg||'polity')
  };
  if(!Object.hasOwn(routes,view))view='today';
  frame();
  main.dataset.view=view;
  main.className=view==='vault'?'vt-shell':(['today','subjects','progress','map'].includes(view)&&!(view==='subjects'&&slugArg==='library'))?'':view==='quiz'?'test-shell':'narrow';
  main.innerHTML=routes[view]();
  for(const id of expanded){const d=$(id);if(d)d.open=true}
  mindMaps.connect();
  if(!keep){window.scrollTo(0,0);main.focus({preventScroll:true})}else window.scrollTo(0,y);
  if(view==='vault')theoryVault.connect(keep);
  if(view==='lesson'&&active?.i===arg){
    let elem=active.j<0?main.querySelector('.reason'):st.one?$('focus'):$('f'+active.j);
    if(active.j<0&&elem&&elem.querySelector('details'))elem.querySelector('details').open=true;
    if(elem){elem.scrollIntoView({block:'center'});elem.animate?.([{backgroundColor:'rgba(251,191,36,0.28)'},{backgroundColor:'transparent'}],{duration:2000})}
    active=null;
  }
  if(view==='roadmap'&&slugArg==='stages'&&chapterSlug&&!keep){
    main.querySelector('.stop>details[open]')?.scrollIntoView({block:'start'});
  }
  if(view==='chapters'&&!keep)main.querySelector('.topic[open]')?.scrollIntoView({block:'center'});
  if(view==='search'){
    updateSearch();
    if(!keep){$('find')?.focus({preventScroll:true});$('find')?.setSelectionRange(lastQuery.length,lastQuery.length)}
  }
  if(view==='reader'&&books&&lastQuery&&main.querySelector('mark'))main.querySelector('mark').scrollIntoView({block:'center'});
  if(view==='lesson'&&!keep&&!main.querySelector('.reason details[open]')&&st.position[arg]&&!st.finished[arg]&&!st.one){
    let e=$('f'+st.position[arg]);if(e)e.scrollIntoView({block:'center'});
  }
  if(view==='cards')bindCardSwipe();
  updateReadProgress();
}

function tile(s){
  let a=subjectIds[s],n=a.filter(i=>st.finished[i]).length;
  return '<button type="button" class="tile atlas-tile t'+s+'" data-do="go:subject/'+s+'">'+
    '<span class="tile-name">'+esc(subjects[s])+'</span>'+
    '<small>'+(n?n+'/'+a.length+' done':a.length+' lessons')+'</small>'+
    tileArt(s)+
    (n?'<span class="tile-prog" aria-hidden="true"><i style="width:'+Math.min(100,Math.round(n*100/(a.length||1)))+'%"></i></span>':'')+
  '</button>';
}
function minutes(i){return Math.max(2,Math.round((L[i].f.length*18+50)/60))}
function dailyData(){
  let d=dayIndex(),k=pool[(d*109+41)%pool.length],r=choices(k);r.push(k);
  let z=(d*3511)%99991;r.sort((a,b)=>((all[a].j+4)*z%997)-((all[b].j+4)*z%997));
  if(r.indexOf(k)>3)r[r.indexOf(k)]=r[d%4],r[d%4]=k;
  return {k,o:r.slice(0,4)};
}
function dailyBox(){
  let {k,o}=dailyData(),f=all[k],a=o.includes(st.daily[day()])?st.daily[day()]:null;
  return '<h1>Daily question</h1><div class="eyebrow">'+subjects[f.s]+'</div>'+questionContext(k)+'<h4>'+esc(f.q)+'<br>'+esc(f.c)+'</h4>'+options(k,o,a,'daily',!!a)+(a?feedback(k,a)+btn('More practice','go:practice','arrow','link space'):'');
}
// Keep each collection addressable, including a subject's own library.
function collectionSwitch(s,selected){
  const local=Number.isInteger(s),base=local?'subject/'+s:'subjects';
  return '<nav class="collections" aria-label="Study materials">'+
    [[local?'Lessons':'Subjects',base],['Mind maps','maps'+(local?'/'+s:'')],['Library',base+'/library']]
    .map(([label,target])=>'<button type="button" data-do="go:'+target+'" '+(target===selected?'aria-current="page"':'')+'>'+label+'</button>').join('')+'</nav>';
}
function shelf(s){
  const local=Number.isInteger(s);
  const books=local?theoryBooksForSubject(s):Object.values(theoryBooks);
  const notes=local?deepNotesForSubject(s):Object.values(deepNotes);
  const section=(label,rows)=>rows.length?'<section class="shelf"><h2>'+label+'</h2><div class="box flat-list">'+rows.join('')+'</div></section>':'';
  return vaultEntry(s)+section('Ultimate Theory',books.map(b=>theoryPromoCard(b)))+
    section('Master Notes',notes.map(p=>notePromoCard(p)))+
    section('Reference',[chapterLink(),wordLink(),row('Source books','Read the original books offline','go:library','subjects')]);
}
function directory(){
  const library=slugArg==='library',n=Object.keys(st.finished).length;
  return title(library?'Study library':'Subjects',library?'Books, notes and reference tools':n+' of '+L.length+' lessons complete')+
    collectionSwitch(null,library?'subjects/library':'subjects')+
    (library?shelf():'<div class="grid course-grid">'+subjects.map((_,s)=>tile(s)).join('')+'</div>');
}
function lrow(i,t=L[i].t,desc='',number=subjectIds[L[i].s].indexOf(i)+1){
  let done=st.finished[i],l=L[i];
  return row(t,desc||minutes(i)+' min · '+l.f.length+' facts'+(done?' · Completed':st.marks[i]?' · In progress':''),'go:lesson/'+i,'<span class="badge '+(done?'done':'')+'">'+(done?I('tick',16):pad(number))+'</span>',st.marks[i]&&!done?'current':'');
}
function subject(){
  let a=subjectIds[arg],n=a.filter(i=>st.finished[i]).length;
  const library=chapterSlug==='library';
  return before('All subjects','go:subjects')+
    '<div class="row subject-heading">'+pic(arg)+'<div class="grow"><h1>'+subjects[arg]+'</h1><p class="muted">'+n+' of '+a.length+' lessons complete</p></div></div>'+
    bar(n,a.length)+collectionSwitch(arg,'subject/'+arg+(library?'/library':''))+
    (arg===7?row('Current affairs notebook','Course through Dec 2026 · Add newer events','go:notebook','note'):'')+
    (library?shelf(arg):
      subjectActions(arg)+subjectList(arg));
}
function subjectActions(s){
  return '<div class="row subject-actions">'+btn('Practice','drill:'+s,'practice','secondary wide')+btn('Flashcards','startcards:sub:'+s,'rev','secondary wide')+'</div>';
}
function references(l){
  const names=['GS Theory 2026–27','Ancient History','Medieval History','Modern History','Indian Polity','Geography','Economics','Static GK'];
  return '<details><summary>Sources and further reading</summary><p class="small">Page numbers refer to the PDF viewer. Linked official sources open online.</p><div class="stack space">'+l.r.split(' ').map(v=>{
    if(v[0]==='@')return ext(v.slice(1));
    let [b,p]=v.split(':'),n=p.split('-')[0];
    return row(books?books[b].name:names[b]||'Source book','PDF pages '+p.replace('-','–'),'go:reader/'+b+'/'+n,'book');
  }).join('')+'</div></details>';
}
function lesson(){
  let i=arg,l=L[i],finished=st.finished[i];
  st.last=i;st.marks[i]=1;save();
  return '<article class="lesson"><div class="between">'+before(subjects[l.s],'go:subject/'+l.s)+'<div class="row" style="margin-top:-10px">'+icon('note','note:'+i,'Lesson notes',!!st.notes[i])+btn('Aa','size','','link')+'</div></div>'+
    '<div class="eyebrow">'+esc(l.g)+' · '+minutes(i)+' min</div><h1>'+esc(l.t)+'</h1>'+
    '<p class="lead">'+esc(l.intro)+'</p>'+
    '<div class="lesson-tools row">'+btn('Mind map','go:map/lesson/'+i,'mind','link')+btn('Study aids','aids:'+i,'bulb','link')+btn('Study unit','go:roadmap/unit/'+course.byLesson.get(i).id,'layers','link')+'</div>'+
    '<div class="between subhead"><h3>'+l.f.length+' key facts</h3>'+btn('Test recall','startcards:lesson:'+i,'rev','link')+'</div>'+
    lineControls(i)+
    '<div class="box facts" '+(st.one?'hidden':'')+'>'+packs[i].map((k,j)=>{let f=all[k];return '<div class="fact" data-line="'+j+'" id="f'+j+'"><span class="badge">'+(j+1)+'</span><div class="grow"><h3>'+esc(f.a)+'</h3><p>'+esc(f.c)+'</p>'+(f.e?'<p class="aside">'+esc(f.e)+'</p>':'')+'</div>'+bookmark(k)+'</div>'}).join('')+'</div>'+
    '<div class="space stack">'+(st.notes[i]?row('My notes',esc(st.notes[i]).replace(/\n/g,'<br>'),'note:'+i,'note','clip'):'')+applyExample(i)+relatedLessons(i)+references(l)+
    '<div class="box stack"><h3>'+(finished?'Lesson completed':'Can you recall the facts?')+'</h3><p class="muted fine">Completing schedules its cards for tomorrow. Take the quiz to lock them in now.</p>'+
    btn(finished?'Take lesson quiz':'Complete & take quiz','finish:'+i+':test','arrow','primary wide')+(finished?planLink('Continue my plan'):btn('Mark complete without quiz','finish:'+i,'tick','secondary wide'))+'</div></div></article>';
}
function finish(i){
  if(!st.finished[i]){st.finished[i]=day();delete st.position[i];track(0);for(let k of packs[i])st.ratings[k]??=[0,dayIndex()+1];save();haptic(18)}
}
const bookmark=k=>icon('save','mark:'+k,st.saved[k]?'Remove saved fact':'Save fact',!!st.saved[k]);

function options(k,o,a,act,reveal,reverse=false){
  return '<div class="opts">'+o.map((x,j)=>'<button type="button" class="opt '+(reveal?(x===k?'yes':x===a?'no':''):x===a?'chosen':'')+'" '+(reveal?'disabled':'data-do="'+act+':'+j+'"')+'><span>'+String.fromCharCode(65+j)+'</span><span class="grow">'+esc(reverse?all[x].c:all[x].a)+'</span>'+(reveal&&x===k?I('tick',17):reveal&&x===a?I('close',17):'')+'</button>').join('')+'</div>';
}
function pair(k){let f=all[k];return '<b>'+esc(f.a)+'</b> — '+esc(f.c)+(f.e?' '+esc(f.e):'')}
function feedback(k,a){
  let f=all[k];return '<section class="feedback '+(a===k?'':'err')+'"><strong>'+(a===k?'Correct':a?'Check the difference':'Skipped')+'</strong><p>'+pair(k)+'</p>'+(a&&a!==k?'<p>'+pair(a)+'</p>':'')+'<p class="fine" style="color:var(--ink-2)">'+esc(L[f.i].intro)+'</p>'+(a!==k?memoryCue(f.i):'')+'</section>';
}
function record(k,a){
  if(!a)return;
  track(1);st.tries++;
  const sub=all[k]?.s;
  if(Number.isInteger(sub)){
    if(!st.subStats||typeof st.subStats!=='object')st.subStats={};
    const ss=st.subStats[sub]??=[0,0];
    ss[1]++;
    if(k===a)ss[0]++;
  }
  if(k===a){st.correct++;delete st.errors[k];if(!st.ratings[k]||st.ratings[k][1]<=dayIndex())st.ratings[k]=[0,dayIndex()+1];haptic(10)}
  else{st.errors[k]=(st.errors[k]||0)+1;st.ratings[k]=[0,dayIndex()];haptic([18,40,18])}
}

let drillCount=10,drillSubject=-1,drillMode='both';
function practice(){
  const q=st.sessions.quiz;
  const quick='<section class="box activity"><div class="between"><div><h2>Quick practice</h2><p>Get feedback after each answer.</p></div>'+studyArt('practice')+'</div>'+
    '<div class="practice-fields"><label>Subject<select id="ps"><option value="-1">All subjects</option>'+(Object.keys(st.finished).length?'<option value="-2" '+(drillSubject===-2?'selected':'')+'>Completed lessons only</option>':'')+subjects.map((t,s)=>'<option value="'+s+'" '+(s===drillSubject?'selected':'')+'>'+t+'</option>').join('')+'</select></label><div class="twocol"><label>Questions<select id="pc">'+[5,10,15,25].map(n=>'<option '+(drillCount===n?'selected':'')+'>'+n+'</option>').join('')+'</select></label><label>Format<select id="pm">'+[['both','Mixed recall'],['direct','Find the answer'],['reverse','Find the clue'],['pairs','Match two lists']].map(([v,t])=>'<option value="'+v+'" '+(drillMode===v?'selected':'')+'>'+t+'</option>').join('')+'</select></label></div></div>'+
    btn('Start practice','quick','arrow','primary wide')+'</section>';
  const recent=st.logs.slice(0,12).map((r,i)=>row(esc(r.title),esc(r.date)+' · '+r.right+'/'+r.items.length+' correct'+(r.tier?' · '+r.score+' marks':''),'go:report/'+i,'chart')).join('');
  return title('Practice')+
    (q?'<section class="box activity"><div class="between"><div><h2>'+esc(q.title)+'</h2><p>'+Object.keys(q.answers).length+' of '+q.items.length+' answered</p></div>'+studyArt('practice')+'</div>'+
      btn('Resume quiz','go:quiz','arrow','primary wide')+'</section>'+
      '<details class="fold space"><summary>Start a different quiz</summary>'+quick+'</details>':quick)+
    '<section class="section">'+heading('Exam practice')+'<div class="box flat-list">'+
      row('Tier I mock','25 questions · 15 min · 50 marks','timed:1','clock')+
      row('Tier II mock','25 questions · 20 min · 75 marks','timed:2','clock')+
      paperEntry()+'</div></section>'+
    '<details class="fold space"><summary>Timing and marking</summary><p>These are suggested times for General Awareness. Tier I shares 60 minutes across sections. In Tier II, English and General Awareness share 60 minutes.</p>'+
      '<p>Tier I awards 2 marks for a correct answer and deducts 0.5 for a mistake. Tier II awards 3 and deducts 1. Skips score zero. Check the official 2027 notice when it’s available.</p>'+ext('ssc')+'</details>'+
    (recent?'<details class="fold space"><summary>Recent results</summary><div class="box flat-list">'+recent+'</div></details>':'');
}
function mixed(n,s){
  let keys=shuffle(pool.filter(k=>s===-2?st.finished[all[k].i]:s<0||all[k].s===s)),out=[],taken=new Set();
  n=Math.min(n,keys.length);
  function use(k){if(k){out.push(k);taken.add(all[k].i)}}
  if(s===-1&&n>=8)subjects.forEach((_,x)=>use(keys.find(k=>all[k].s===x)));
  for(let k of keys){if(out.length>=n)break;if(!taken.has(all[k].i))use(k)}
  return shuffle(out.concat(keys.filter(k=>!out.includes(k)).slice(0,n-out.length)));
}
function run(keys,t,tier=0,mode='both',force=false,unitId){
  if(!keys.length){toast('No questions available yet');return}
  if(st.sessions.quiz&&!force){confirmBox('Replace active practice?','The unfinished set will close. Checked answers stay in your daily progress.',()=>run(keys,t,tier,mode,true,unitId));return}
  let items=keys.map((k,i)=>({k,o:shuffle([k,...shuffle(choices(k)).slice(0,3)]),rev:mode==='reverse'||(mode==='both'&&i%5===2),match:mode==='pairs'||(mode==='both'&&i%5===3),order:shuffle([0,1,2,3,4,5])}));
  st.sessions.quiz={title:t,lesson:keys.length&&keys.every(k=>all[k].i===all[keys[0]].i)&&t===L[all[keys[0]].i].t?all[keys[0]].i:null,items,at:0,tier,answers:{},flags:{},end:tier?Date.now()+(tier===1?15:20)*60000:0};
  if(unitId!=null)st.sessions.quiz.unitId=unitId;
  save();go('quiz');
}
function qtime(q){let n=Math.max(0,Math.ceil((q.end-Date.now())/1000));return {txt:pad(Math.floor(n/60))+':'+pad(n%60),low:n<=120}}
function quiz(){
  let z=st.sessions.quiz,i=z.at,it=z.items[i],{k,o,rev}=it,f=all[k],a=z.answers[i],reveal=!!a&&!z.tier,n=z.items.length;
  const tm=z.tier?qtime(z):null;
  const rightSoFar=Object.entries(z.answers).filter(([idx,val])=>z.items[idx]?.k===val).length;
  return '<div class="quiz-sheet">'+
    '<div class="between quizbar">'+icon('close','go:practice','Pause quiz and return to Practice')+'<strong class="grow" style="text-align:center">'+esc(z.title)+'</strong><div class="row" style="gap:2px">'+(z.tier?'<b id="timer" class="timer pill warm'+(tm.low?' low':'')+'">'+I('clock',15)+tm.txt+'</b>':bookmark(k))+'</div></div>'+
    '<div class="questiontop"><div class="between"><span class="tnum">Question '+(i+1)+' of '+n+'</span><small class="tnum">'+(z.tier?Object.keys(z.answers).length+' answered':rightSoFar+' correct')+'</small></div>'+bar(i+(a?1:0),n)+'</div>'+
    '<div class="between space" style="align-items:center"><span class="topic-tag">'+esc(subjects[f.s])+'</span><div class="row" style="gap:2px">'+(z.tier?icon('flag','flag','Flag question',z.flags[i]):'')+btn('All '+n,'jump','more','link')+'</div></div>'+
    (it.match?matchHtml(it,a,reveal):questionContext(k)+'<p class="muted space fine">'+(rev?'Which clue correctly matches this?':esc(f.q))+'</p><h1 class="question">'+esc(rev?f.a:f.c)+'</h1>'+options(k,o,a,'answer',reveal,rev)+(reveal?feedback(k,a):''))+
    '<div class="qbuttons stack">'+btn(i===n-1?'Finish &amp; see results':a?'Next question':'Skip',i===n-1?'submit':'move:1','arrow',(a||i===n-1)?'primary wide':'secondary wide')+
      '<div class="between">'+(i?btn('Previous','move:-1','','link'):'<span></span>')+(z.tier&&a?btn('Clear','clear','','link'):'')+btn('End set','submit','','link')+'</div></div>'+
  '</div>';
}
function submit(auto=false){
  let z=st.sessions.quiz;if(!z)return;
  let right=0,bad=0;
  z.items.forEach(({k},i)=>{let a=z.answers[i];if(z.tier)record(k,a);if(a===k)right++;else if(a)bad++});
  let score=z.tier===1?right*2-bad*.5:z.tier===2?right*3-bad:right;
  recordStage(z,right);st.logs.unshift({...z,right,bad,score,date:day(),auto});st.logs=st.logs.slice(0,30);delete st.sessions.quiz;save();
  if(dlg.open)dlg.close();
  if(view==='quiz')go('report/0');else{render(true);toast('Time is up. Test saved to Recent results.')}
}
function tick(){
  let q=st.sessions.quiz;
  if(q?.tier){
    if(q.end<=Date.now())submit(true);
    else if($('timer')){const tm=qtime(q);$('timer').className='timer pill warm'+(tm.low?' low':'');$('timer').innerHTML=I('clock',16)+tm.txt}
  }
  if(visibleDay!==day()){visibleDay=day();if(view==='today'||view==='daily'||view==='roadmap'&&!slugArg)render(true)}
}
function stat(items){return '<div class="stats">'+items.map(([v,l])=>'<div><b>'+v+'</b><small>'+l+'</small></div>').join('')+'</div>'}
function report(){
  let z=st.logs[arg],n=z.items.length,skip=n-z.right-z.bad;
  return before('Practice','go:practice')+title(esc(z.title),esc(z.date)+(z.auto?' · Time expired':''))+
    '<div class="box stack"><h2 style="text-align:center" class="tnum">'+z.score+' / '+(z.tier===1?2:z.tier===2?3:1)*n+(z.tier?' marks':' correct')+'</h2>'+stat([[z.right,'Correct'],[z.bad,'Wrong'],[skip,'Skipped']])+
    '<div class="row wrap space">'+(z.right<n?btn('Retry missed','retry:'+arg,'again'):'')+btn('Continue my plan','go:today','arrow',z.right===n?'primary':'secondary')+'</div>'+pathResult(z)+'</div>'+
    '<div class="section">'+heading('Solutions')+'<div class="box">'+z.items.map(({k,rev},i)=>{
      let f=all[k],a=z.answers[i];
      return '<section class="reviewitem"><div class="between"><b style="color:var(--'+(a===k?'sq-sage-fg':a?'bad':'low')+')">'+(i+1)+'. '+(a===k?'Correct':a?'Incorrect':'Skipped')+(z.flags[i]?' · Flagged':'')+'</b>'+bookmark(k)+'</div>'+
        (z.items[i].match?matchHtml(z.items[i],a,true,true):'<p>'+pair(k)+'</p>'+(a&&a!==k?'<p class="muted fine">You chose '+esc(rev?all[a].c:all[a].a)+'.</p>':''))+
        (f.i>=0?'<div class="fine muted">'+esc(L[f.i].intro)+'</div>'+(a!==k?memoryCue(f.i):'')+btn('Read '+esc(L[f.i].t),'go:lesson/'+f.i,'arrow','link'):'')+'</section>';
    }).join('')+'</div></div>';
}

function revision(){
  let d=due(),e=cleanKeys(st.errors),s=cleanKeys(st.saved),notes=Object.keys(st.notes),refs=Object.keys(st.sourceMarks);
  const c=st.sessions.cards;
  const label=c?'Resume flashcards':d.length?'Review due cards':'Start 10 flashcards';
  const action=c?'go:cards':d.length?'startcards:due':'startcards:random';
  const saved=s.map(k=>'<div class="fact clip"><div class="grow"><p>'+pair(k)+'</p>'+(all[k].i>=0?btn('Open lesson','go:lesson/'+all[k].i,'arrow','link'):'')+'</div>'+bookmark(k)+'</div>').join('');
  const fold=(id,name,body)=>body?'<details class="fold space" id="'+id+'"><summary>'+name+'</summary><div class="box flat-list">'+body+'</div></details>':'';
  return title('Revise')+
    '<section class="box activity review"><div class="between"><div><h2>'+(c?esc(c.title):d.length?d.length+' due today':'Flashcards')+'</h2>'+
    '<p>'+(c?c.keys.length-c.at+' cards left':d.length?'Recall each answer before you flip.':'Nothing due. Try a mixed set.')+'</p></div>'+studyArt('rev')+'</div>'+
    btn(label,action,'arrow','primary wide')+'</section>'+
    '<section class="section">'+heading('Your collection')+'<div class="box flat-list">'+
      (c?row(d.length?'Review due cards':'New mixed set',d.length?d.length+' due':'10 flashcards',d.length?'startcards:due':'startcards:random','rev'):'')+
      row('Mistake practice',e.length?e.length+' missed questions':'Missed questions will appear here','mistakes','again')+
      row('Saved facts',s.length?s.length+' cards to review':'Bookmark a fact in any lesson','startcards:saved','save')+
      row('Current affairs notebook',st.personal.length?st.personal.length+' personal cards':'Save events and sources','go:notebook','note')+
      row('By subject','Choose a subject for flashcards','go:subjects','subjects')+'</div></section>'+
    fold('savedFacts','Browse saved facts',saved)+
    fold('lessonNotes','Lesson notes',notes.map(i=>row(esc(L[i].t),esc(st.notes[i]),'go:lesson/'+i,'note','clip')).join(''))+
    fold('savedPages','Saved pages',refs.map(k=>{let [b,p]=k.split('/');return row(books?esc(books[b].name):'Book '+(+b+1),'PDF page '+p,'go:reader/'+k)}).join(''))+
    '<details class="fold space"><summary>How flashcards work</summary><p>Say the answer, then flip the card. Swipe left for “Again” or right for “I knew it”. Correct answers return after 1, 3, 7, 14 and 30 days.</p></details>';
}
function startCards(type,n,force=false){
  const unit=type==='unit'&&course.byLesson.get(n);
  let [keys,t]=unit?[unitKeys(unit),unit.name]:({due:[due().slice(0,30),'Due today'],saved:[cleanKeys(st.saved),'Saved facts'],random:[mixed(10,-1),'Mixed recall'],lesson:[packs[n]||[],L[n]?.t],sub:[shuffle(pool.filter(k=>all[k].s===n)).slice(0,20),subjects[n]],user:[st.personal.map(p=>p.k),'My current affairs']})[type];
  if(!keys.length){toast('No cards here yet');return}
  if(st.sessions.cards&&!force){confirmBox('Start a fresh set?','Your previous ratings are saved. The open flashcard set will close.',()=>startCards(type,n,true));return}
  st.sessions.cards={keys:shuffle(keys),at:0,title:t,open:false,again:0};save();go('cards');
}
function nextIntervalDays(k){
  const stage=Math.min(5,(st.ratings[k]?.[0]||0)+1);
  return [0,1,3,7,14,30][stage];
}
function cards(){
  let c=st.sessions.cards,k=c.keys[c.at],f=all[k];
  if(!f)return title('All cards reviewed')+btn('Revision','endcards');
  let i=c.at,n=c.keys.length,nxt=nextIntervalDays(k);
  return before('Revision','go:revision')+
    '<div class="box"><div class="between"><h3>'+esc(c.title)+'</h3><small class="tnum">'+(i+1)+' / '+n+'</small></div>'+bar(i,n)+
    '<div class="between space"><div class="eyebrow">'+subjects[f.s]+'</div>'+bookmark(k)+'</div>'+
    '<div class="cardq clip" id="swipeCard">'+questionContext(k)+'<div class="muted fine">'+esc(f.q)+'</div><h3 class="question" style="margin:0">'+esc(f.c)+'</h3>'+
    (c.open?'<div class="tip wide"><h2>'+esc(f.a)+'</h2>'+(f.e?'<p class="space" style="color:var(--ink)">'+esc(f.e)+'</p>':'')+'</div><p class="muted fine">'+(f.i>=0?esc(L[f.i].hint||L[f.i].intro):esc(f.date))+'</p>':'')+'</div>'+
    (c.open?'<div class="row"><button type="button" class="secondary wide rate-btn" data-do="rate:0"><span>Again</span><small>Today</small></button><button type="button" class="primary wide rate-btn" data-do="rate:1"><span>I knew it</span><small>In '+nxt+' day'+(nxt===1?'':'s')+'</small></button></div><p class="swipe-hint">Swipe left for Again · Swipe right for I knew it</p>':btn('Show answer','flip','rev','primary wide'))+'</div>';
}
function bindCardSwipe(){
  const card=$('swipeCard');
  if(!card||!st.sessions.cards?.open)return;
  let sx=0,sy=0,dx=0,dragging=false;
  card.addEventListener('pointerdown',e=>{
    if(e.pointerType==='mouse'&&e.button!==0)return;
    sx=e.clientX;sy=e.clientY;dx=0;dragging=true;card.classList.add('swiping');
  });
  card.addEventListener('pointermove',e=>{
    if(!dragging)return;
    dx=e.clientX-sx;const dy=e.clientY-sy;
    if(Math.abs(dy)>Math.abs(dx)&&Math.abs(dx)<12){dragging=false;card.classList.remove('swiping');card.style.transform='';return}
    card.style.transform='translateX('+dx+'px) rotate('+(dx*0.04)+'deg)';
    card.style.opacity=String(Math.max(0.55,1-Math.abs(dx)/320));
  });
  const end=()=>{
    if(!dragging)return;
    dragging=false;card.classList.remove('swiping');
    if(dx>85){haptic(14);rate(1)}
    else if(dx<-85){haptic(18);rate(0)}
    else{card.style.transform='';card.style.opacity='1'}
  };
  card.addEventListener('pointerup',end);
  card.addEventListener('pointercancel',end);
}
function rate(ok){
  let c=st.sessions.cards;if(!c?.open)return;
  let k=c.keys[c.at],stage=Math.min(5,(st.ratings[k]?.[0]||0)+1);
  st.ratings[k]=ok?[stage,dayIndex()+[0,1,3,7,14,30][stage]]:[0,dayIndex()];
  track(2);if(!ok)c.again++;c.open=false;c.at++;
  if(c.at===c.keys.length){delete st.sessions.cards;save();go(c.path?'today':'revision');toast(c.at+' reviewed · '+c.again+' to retry today')}else{save();render()}
}
function notebook(){
  return before('Current affairs','go:subject/7')+title('Current affairs notebook','Write a question in your own words with its source and date.')+
    '<div class="row wrap">'+btn('Add event','new','plus')+(st.personal.length?btn('Review my cards','startcards:user','rev','secondary'):'')+'</div>'+
    '<div class="section stack">'+ext('pib')+ext('notice')+st.personal.map((p,i)=>'<div class="box clip"><div class="between"><small>'+esc(p.date)+'</small><div class="row">'+icon('practice','edit:'+i,'Edit card')+icon('close','delete:'+i,'Delete card')+'</div></div><h3>'+esc(p.c)+'</h3><p class="lead accent space">'+esc(p.a)+'</p><p class="muted fine">'+esc(p.e)+'</p></div>').join('')+'</div>';
}

const subjectWarning='Source extracts are for extra reading. Tables can lose alignment in text form, and some original PDF claims are dated or incorrect. Prefer guided lessons and Master Notes.';
function library(){
  if(!books){
    ensureBooks().then(()=>{if(view==='library')render(true)}).catch(()=>toast('Could not load source library'));
    return before('Study library','go:subjects/library')+title('Reference library','Loading offline book index…')+'<div class="box"><p class="muted">Preparing the eight books for offline reading…</p></div>';
  }
  return before('Study library','go:subjects/library')+title('Reference library','Text from all eight original PDFs, grouped by topic. Page numbers match each PDF.')+
    btn('Search all pages','refsearch','search','secondary wide')+
    '<div class="notice warm fine space">'+subjectWarning+'</div>'+
    '<div class="stack section">'+books.map((b,i)=>'<details><summary><span>'+b.name+' <small> · '+Object.keys(b.pages).length+' pages</small></span>'+I('right',16)+'</summary><p class="fine muted clip">'+esc(b.file)+'</p><div class="stack space">'+b.idx.map(([n,t])=>row(t,'PDF page '+n,'go:reader/'+i+'/'+n,'')).join('')+'</div></details>').join('')+'</div>';
}
function highlight(s,q){
  if(!q)return esc(s);
  let index=s.toLowerCase().indexOf(q.toLowerCase());
  return index<0?esc(s):esc(s.slice(0,index))+'<mark>'+esc(s.slice(index,index+q.length))+'</mark>'+esc(s.slice(index+q.length));
}
function reader(){
  if(!books){
    ensureBooks().then(()=>{if(view==='reader')render(true)}).catch(()=>toast('Could not load source book'));
    return before('Library','go:library')+title('Loading page…','Fetching offline book archive…');
  }
  let b=books[arg],p=subarg;
  if(!b?.pages[p])return library();
  let k=arg+'/'+p,t=b.idx.filter(([n])=>n<=p).at(-1)[1],lo=b.idx[0][0],hi=Number(Object.keys(b.pages).at(-1));
  let ctrl='<div class="between"><div>'+(p>lo?btn('Previous','go:reader/'+arg+'/'+(p-1),'','secondary'):'')+'</div><span class="small tnum">Page '+p+' / '+hi+'</span><div>'+(p<hi?btn('Next','go:reader/'+arg+'/'+(p+1),'arrow','secondary'):'')+'</div></div>';
  const upgradedPack=({1:'ancient-history',4:'polity',6:'economics'})[arg];
  const upgradeBanner=upgradedPack&&deepNotePack(upgradedPack)
    ? '<div class="space">'+notePromoCard(deepNotePack(upgradedPack))+'</div>'
    : '';
  return '<div class="between">'+before('Library','go:library')+'<div class="row" style="margin-top:-10px">'+icon('save','refmark','Save reference page',!!st.sourceMarks[k])+icon('search','refsearch','Search all pages')+btn('Aa','size','','link')+'</div></div>'+
    '<div class="eyebrow">'+b.name+'</div><h1 style="margin:6px 0 14px">'+t+'</h1><div class="stickytools">'+ctrl+'</div>'+
    upgradeBanner+
    referenceContent(arg,p,lastQuery)+
    '<div class="space">'+ctrl+'</div><form id="pageform" class="row space"><input type="number" aria-label="PDF page" inputmode="numeric" min="'+lo+'" max="'+hi+'" placeholder="Page '+lo+'–'+hi+'" required><button class="secondary">Go</button></form>';
}

function referenceContent(arg,p,query='',inVault=false){
  const k=arg+'/'+p,s=books[arg].pages[p];
  let updates=[];
  if((arg===0&&p===472)||(arg===6&&p===17))updates.push({text:'The GDP series released in February 2026 uses 2022–23 as its base year (replacing 2011–12).',refs:['gdp']});
  if((arg===0&&(p===188||p===512))||(arg===6&&(p===85||p===86))||(arg===7&&p===169))updates.push({text:'Under VB–G RAM G (effective 1 July 2026, replacing MGNREGA), guaranteed work rose from 100 to 125 days.',refs:['rural']});
  if(arg===0&&p===475)updates.push({text:'For 2026 revisions, use 2024 for CPI and 2022–23 for WPI.',refs:['cpi','wpi']});
  if(arg===0&&(p===476||p===520))updates.push({text:'The June 2026 release changed the IIP base year from 2011–12 to 2022–23.',refs:['iip']});
  if((arg===0&&(p===199||p===201))||(arg===5&&p===107))updates.push({text:'Census 2011 literacy (age 7+) was 74.04% provisional and 72.98% in the final table.',refs:['early','literacy']});
  if((arg===0&&p>=390&&p<=391)||(arg===7&&p>=78&&p<=88))updates.push({text:'General commencement of BNS, BNSS and BSA was 1 July 2024 (excluding BNS 106(2) initially).',refs:['laws']});
  if(arg===0&&p===335)updates.push({text:'Article 155 covers Governor appointment; Article 156(1) covers President’s pleasure; Article 310 concerns specified services.',refs:['constitution26']});
  if(arg===0&&p===393)updates.push({text:'Article 341 specifies Scheduled Castes; Article 342 specifies Scheduled Tribes.',refs:['constitution']});
  if(arg===0&&p===204)updates.push({text:'Rakhigarhi is inland in Hisar; remember Lothal for the dockyard and Dholavira for water storage.',refs:['dholavira']});
  const rawLines=s.split('\n').map(x=>x.replace(/^[▸◦◆] /,'• '));
  const bodyHtml=(typeof formatPdfLinesStructured==='function')
    ? formatPdfLinesStructured(rawLines,query)
    : rawLines.map(x=>{const h=x.length<75&&x===x.toUpperCase()&&/[A-Z]{3}/.test(x);return '<'+(h?'h3':'p')+'>'+highlight(x,query)+'</'+(h?'h3':'p')+'>'}).join('');
  return (corrected[k]?'<details class="space"><summary>Corrected study text · Official refs</summary>'+corrected[k].map(ext).join('')+'</details>':'')+
    updates.map(u=>'<div class="tip stack space"><b>Study correction</b><p style="color:var(--ink)">'+u.text+'</p>'+u.refs.map(ext).join('')+'</div>').join('')+
    '<div class="notice warm fine space">'+subjectWarning+'</div>'+(inVault?'':linkedPage(arg,p))+
    '<article class="box reading space">'+bodyHtml+'</article>';
}

let findTimer;
function search(){
  return title('Search')+
    '<div class="searchbar">'+I('search',20)+'<input id="find" type="text" maxlength="120" autocomplete="off" aria-label="Search all study materials" placeholder="Try Article 32, Harappa or GDP" value="'+esc(lastQuery)+'">'+icon('close','clearsearch','Clear search')+'</div><div id="matches"></div>';
}
const searchCache=L.map((l,i)=>[l.t,l.g,subjects[l.s],l.intro,l.hint,...(examples[i]||[]),...l.f.flat()].join(' ').toLowerCase());
const noteSearchItems=(typeof deepNotes==='object'&&deepNotes)?Object.values(deepNotes).flatMap(pack=>pack.chapters.map(ch=>({
  packId:pack.id,packTitle:pack.title,id:ch.id,title:ch.title,tag:ch.tag,summary:ch.summary,
  blob:JSON.stringify(ch).toLowerCase()
}))):[];
const theorySearchItems=(typeof theoryBooks==='object'&&theoryBooks)?Object.values(theoryBooks).flatMap(book=>book.chapters.map(ch=>({
  bookId:book.id,bookTitle:book.title,id:ch.id,num:ch.num,title:ch.title,tagline:ch.tagline,
  blob:JSON.stringify(ch).toLowerCase()
}))):[];

function updateSearch(){
  if(!$('matches'))return;
  let q=lastQuery.trim(),v=q.toLowerCase(),out='';
  if(!q){
    $('matches').innerHTML='<h3 class="subhead">Try a topic</h3><div class="tabs">'+['Article 32','Repo Rate','Harappa','Vitamin'].map(t=>btn(t,'find:'+t,'','')).join('')+'</div>'+
      '<div class="box flat-list section">'+row('Mind maps','Search maps and revision sheets','go:maps','mind')+
      row('Study library','Books, notes and reference tools','go:subjects/library','subjects')+wordLink()+'</div>';
    return;
  }
  let theoryHits=theorySearchItems.filter(it=>it.blob.includes(v));
  let noteHits=noteSearchItems.filter(it=>it.blob.includes(v));
  let hits=ids.filter(i=>searchCache[i].includes(v)||(st.notes[i]||'').toLowerCase().includes(v)).sort((a,b)=>Number(L[b].t.toLowerCase().includes(v))-Number(L[a].t.toLowerCase().includes(v)));
  let refs=[];
  if(showSource&&v.length>=2&&!books){
    ensureBooks().then(()=>{if(view==='search')updateSearch()}).catch(()=>toast('Could not load source pages'));
  }
  if(books&&v.length>=2){
    const idx=ensureBooksLower();
    idx.forEach((pages,j)=>{
      for(let [p,s,low] of pages){
        let i=low.indexOf(v);
        if(i>=0)refs.push([j,p,s.slice(Math.max(0,i-45),i+v.length+75)]);
      }
    });
  }
  if(!hits.length&&!noteHits.length&&!theoryHits.length&&refs.length)showSource=true;
  if((hits.length||noteHits.length||theoryHits.length)&&!refs.length&&books)showSource=false;
  const bookLabel=books?'Book pages ('+refs.length+')':'Search book pages';
  out='<div class="tabs"><button type="button" data-do="filter:0" class="'+(!showSource?'on':'')+'">Theory, Notes &amp; Lessons ('+(theoryHits.length+hits.length+noteHits.length)+')</button><button type="button" data-do="filter:1" class="'+(!showSource?'':'on')+'">'+bookLabel+'</button></div>';
  if(showSource){
    if(!books){out+='<div class="box"><p class="muted">Loading offline book pages…</p></div>';$('matches').innerHTML=out;return}
    out+='<p class="muted fine" style="margin:0 0 12px">'+(v.length<2?'Type at least two characters for book search.':subjectWarning)+'</p>';
    out+='<div class="stack result">'+refs.slice(0,searchLimit).map(x=>row(books[x[0]].name+' · p. '+x[1],'…'+highlight(x[2],q)+'…','go:reader/'+x[0]+'/'+x[1],'')).join('')+(refs.length>searchLimit?btn('Show more','loadmore','','secondary wide'):'')+'</div>';
    if(!refs.length)out+='<div class="box"><p>No matching book pages. Try a shorter keyword.</p></div>';
  }else{
    let w=words.find(w=>w.terms.includes(plain(v)));
    if(w)out+='<div class="tip" style="margin-bottom:12px"><b>'+esc(w.label)+'</b><p class="lead" style="color:var(--ink)">'+esc(w.meaning)+'</p></div>';
    if(theoryHits.length){
      out+='<h3 class="subhead" style="margin-top:8px">Ultimate Theory</h3><div class="stack">'+theoryHits.map(it=>row(highlight('Ch '+it.num+' · '+it.title,q),'Ultimate Theory · '+highlight(it.tagline||it.bookTitle,q),'go:theory/'+esc(it.bookId)+'/'+esc(it.id),'book')).join('')+'</div>';
    }
    if(noteHits.length){
      out+='<h3 class="subhead" style="margin-top:12px">Master Notes</h3><div class="stack">'+noteHits.map(it=>row(highlight(it.title,q),'Master Note · '+esc(it.tag||it.packTitle),'go:note/'+esc(it.packId)+'/'+esc(it.id),'layers')).join('')+'</div>';
    }
    if(hits.length){
      out+='<h3 class="subhead" style="margin-top:16px">Lessons</h3><div class="stack result">'+hits.slice(0,searchLimit).map(x=>{
        let l=L[x],r=l.f.find(f=>f.join(' ').toLowerCase().includes(v));
        return row(highlight(l.t,q),subjects[l.s]+' · '+highlight(r?r.filter(Boolean).join(' — '):l.hint.toLowerCase().includes(v)?l.hint:l.g,q),'go:lesson/'+x,l.s);
      }).join('')+(hits.length>searchLimit?btn('Show more','loadmore','','secondary wide'):'')+'</div>';
    }
    if(!hits.length&&!noteHits.length&&!theoryHits.length&&!w)out+='<div class="box"><p>No matches in Theory, Lessons or Master Notes. Try the Book pages tab or a shorter keyword.</p></div>';
  }
  $('matches').innerHTML=out;
}

function modal(t,body){
  if(!body.includes('dg-zoom-wrap'))dlg.classList.remove('dg-dialog');
  dlg.innerHTML='<div class="between" style="margin-bottom:14px"><h2 id="dialogTitle">'+t+'</h2>'+icon('close','dismiss','Close')+'</div>'+body;
  if(!dlg.open)dlg.showModal();dlg.scrollTop=0;
}
let confirmFn;
function confirmBox(t,d,fn,ok='Continue'){
  confirmFn=fn;modal(t,'<p class="muted">'+d+'</p><div class="row section">'+btn('Cancel','dismiss','','secondary wide')+btn(ok,'confirm','','primary wide')+'</div>');
}
function settings(){
  const eff=st.theme==='system'?'System ('+resolvedTheme()+')':st.theme==='light'?'Light':'AMOLED Dark';
  modal('Settings','<div class="stack">'+
    '<label style="margin-bottom:-4px">Appearance <small class="muted">('+eff+')</small></label>'+
    '<div class="theme-grid">'+
      [['dark','moon','AMOLED Dark'],['light','sun','Light'],['system','monitor','System']].map(([id,ic,lbl])=>'<button type="button" class="theme-opt'+(st.theme===id?' on':'')+'" data-do="settheme:'+id+'">'+I(ic,20)+'<span>'+lbl+'</span></button>').join('')+
    '</div>'+
    row('Reading size',st.size+' px','size','book')+
    row('Daily goals',st.goals[0]+' lessons · '+st.goals[1]+' questions · '+st.goals[2]+' cards','goals','goal')+
    row('Touch haptics',st.haptics?'On · Subtle vibration feedback':'Off','togglehaptics','bolt',st.haptics?'current':'')+
    (deferredInstall?row('Install app','Add Recall to your Android home screen','installpwa','download','current'):'')+
    '<details class="fold"><summary>Progress backup</summary><p class="fine muted">Progress stays offline on this device. Export a JSON backup before clearing site data or moving phones.</p><div class="row">'+btn('Export','export','export','primary wide')+btn('Import','import','','secondary wide')+'</div><input id="importfile" type="file" accept=".json,application/json" style="display:none"></details>'+
    row('Reset progress','Start over and keep your notes','resetprogress','again','reset-entry')+
    row('About & sources','Recall · SSC CGL 2027 · v7.4.1','about','info')+'</div>');
}
function sizeDialog(){modal('Reading size','<div class="tip lead">The Assembly adopted the Constitution on 26 November 1949.</div><div class="tabs">'+[15,16,17,19,21,23].map(n=>btn(n+' px','text:'+n,'',st.size===n?'on':'')).join('')+'</div>'+btn('Done','dismiss','tick','primary wide'))}
function goalDialog(){modal('Daily goals','<form id="goalsform" class="stack"><p class="fine muted">2 lessons for a light day, 4 standard, 6 intensive. Keep room for flashcard revision.</p>'+['Lessons','Questions','Flashcards'].map((t,j)=>'<label>'+t+'<input type="number" inputmode="numeric" value="'+st.goals[j]+'" min="1" max="'+[L.length,500,500][j]+'" required></label>').join('')+'<button class="primary wide">Save goals</button></form>')}
function editNote(i){modal('Lesson note','<form id="noteform" data-i="'+i+'" class="stack"><label>'+esc(L[i].t)+'<textarea rows="6" maxlength="4000" placeholder="Add a memory trick or a point to check…">'+esc(st.notes[i])+'</textarea></label><button class="primary wide">Save note</button></form>')}
function personalForm(i=-1){
  let p=st.personal[i]||{};modal('Current affairs card','<form class="stack" id="userform" data-i="'+i+'"><label>Event date<input required type="date" value="'+esc(p.date||day())+'"></label><label>Question<textarea rows="2" maxlength="400" required>'+esc(p.c)+'</textarea></label><label>Answer<textarea rows="2" maxlength="450" required>'+esc(p.a)+'</textarea></label><label>Source or link<input maxlength="700" required value="'+esc(p.e)+'"></label><button class="primary wide">Save card</button></form>');
}
function resetDialog(){
  modal('Reset progress?', '<div class="stack reset-panel">'+
    '<p>This clears your study history on this device, including lesson and reading progress, quiz scores, streaks, review schedules and active sessions.</p>'+
    '<p><b>You keep</b> your notes, bookmarks, personal cards, daily goals and settings.</p>'+
    '<div class="reset-backup"><p>To undo a reset, you’ll need a backup.</p>'+
      btn('Export backup','export','export','link')+'</div>'+
    '<div class="row">'+btn('Cancel','dismiss','','secondary')+
      btn('Reset progress','confirmreset','','primary')+'</div></div>');
  dlg.querySelector('[data-do="dismiss"].secondary').focus({preventScroll:true});
}
// Use the same saved data for the backup and the reset, including notes from
// other tabs. A temporary viewer can have changes only in memory.
function latestStudyState(){
  if(!$('storage').hidden)return st;
  try{return JSON.parse(localStorage.getItem(key))||st}
  catch{return st}
}
function resetProgress(){
  const source=latestStudyState(),fresh=initial();
  for(const name of ['theme','size','one','haptics','goals','saved','sourceMarks','personal','notes']){
    if(source[name]!==undefined)fresh[name]=source[name];
  }
  if(source.vault)fresh.vault={...source.vault,recent:[],positions:{}};
  replaceStudyState(fresh,'Progress reset');
}
function replaceStudyState(next,message){
  next.replacedAt=Date.now();
  if(!save(next)){
    modal('Couldn’t save changes','<p>Your progress was left unchanged. Check browser storage and try again.</p>');
    return;
  }
  loadStudyState(next,message);
}
function loadStudyState(next,message){
  clearTimeout(scrollId);
  active=null;
  noteCheckState={};
  theoryCheckState={};
  st=next;
  hydrate();
  // Rendering the previous lesson again would immediately mark it as started.
  history.replaceState(null,'','#today');
  render();
  toast(message);
}
function backup(){
  let url=URL.createObjectURL(new Blob([JSON.stringify(latestStudyState())],{type:'application/json'})),link=document.createElement('a');
  link.href=url;link.download='Recall-backup-'+day()+'.json';document.body.append(link);link.click();link.remove();setTimeout(()=>URL.revokeObjectURL(url),10000);
}
async function restore(file){
  if(!file)return;
  try{
    if(file.size>8000000)throw Error();
    let raw=await file.text(),d=JSON.parse(raw),check=b=>{if(!b)throw Error()};
    check(!/["](?:__proto__|constructor|prototype)["]\s*:/.test(raw));
    d.one=d.one===true;
    check(d.version===1&&['light','dark','amoled','system'].includes(d.theme)&&[15,16,17,19,21,23].includes(d.size)&&L[d.last]&&Number.isInteger(d.last));
    check(Array.isArray(d.goals)&&d.goals.length===3&&d.goals.every((n,i)=>Number.isInteger(n)&&n>0&&n<=(i?500:L.length)));
    check(Number.isSafeInteger(d.tries)&&Number.isSafeInteger(d.correct));
    for(let x of ['notes','finished','marks','position'])check(d[x]&&Object.keys(d[x]).every(k=>/^\d+$/.test(k)&&L[k]));
    check(Object.values(d.position).every(Number.isInteger)&&Object.values(d.notes).every(v=>typeof v==='string'));
    check(d.activity&&Object.values(d.activity).every(a=>Array.isArray(a)&&a.length===3&&a.every(Number.isSafeInteger)));
    check(Array.isArray(d.personal)&&d.personal.every(p=>/^u\d{8,20}$/.test(p.k)&&[p.c,p.a,p.e,p.date].every(x=>typeof x==='string')));
    let valid=new Set([...pool,...d.personal.map(p=>p.k)]);
    for(let x of ['saved','ratings','errors'])check(d[x]&&Object.keys(d[x]).every(k=>valid.has(k)));
    check(Object.values(d.ratings).every(r=>Array.isArray(r)&&r.length===2&&r.every(Number.isSafeInteger)));
    if(d.sessions?.cards){let c=d.sessions.cards;check(c.keys.every(k=>valid.has(k))&&Number.isInteger(c.at)&&c.keys[c.at]&&Number.isInteger(c.again))}
    if(d.checkpoints!=null)check(typeof d.checkpoints==='object'&&!Array.isArray(d.checkpoints)&&Object.entries(d.checkpoints).every(([p,r])=>/^\d+$/.test(p)&&stages[p]&&Array.isArray(r)&&r.length===2&&Number.isInteger(r[0])&&r[0]>=0&&r[0]<=15&&r[1]===15));
    check(Array.isArray(d.logs)&&d.logs.length<=30);
    for(let z of [...d.logs,d.sessions?.quiz].filter(Boolean)){
      check(z.checkpoint==null||Number.isInteger(z.checkpoint)&&stages[z.checkpoint]&&z.items.length===15);
      check(z.lesson==null||Number.isInteger(z.lesson)&&L[z.lesson]);check([0,1,2].includes(z.tier)&&Number.isInteger(z.at)&&z.items[z.at]&&Number.isSafeInteger(z.end)&&z.items.length<=50);
      check(z.items.every(({k,o})=>pool.includes(k)&&o.length===4&&o.includes(k)&&o.every(x=>packs[all[k].i].includes(x))));
      check(z.items.every(it=>!it.match||Array.isArray(it.order)&&[0,1,2,3,4,5].every(n=>it.order.includes(n))&&it.order.length===6));
      check(Object.entries(z.answers).every(([j,x])=>z.items[j]?.o.includes(x))&&z.flags&&typeof z.title==='string');
      if(z!==d.sessions?.quiz)check([z.right,z.bad,z.score].every(Number.isFinite));
    }
    check(d.daily&&Object.values(d.daily).every(k=>pool.includes(k)));
    if(d.theme==='amoled')d.theme='dark';
    const merged={...initial(),...d};
    confirmBox('Restore backup?','This replaces progress, cards and notes on this device with the selected backup.',()=>replaceStudyState(merged,'Progress restored'),'Restore');
  }catch{modal('Import failed','<p>Choose a valid Recall JSON backup. Your existing progress is unchanged.</p>')}
}
function about(){
  modal('About Recall','<div class="stack"><p class="fine">SSC CGL 2027 · General Awareness</p>'+
    '<p>'+L.length+' lessons, '+pool.length.toLocaleString('en-IN')+' recall questions and '+countEntries()+' indexed chapters. Lessons, books, notes and mind maps work offline.</p>'+
    '<div class="notice warm fine">'+subjectWarning+'</div>'+
    chapterLink()+row('Eight source PDFs','Browse the offline reference library','go:library','subjects')+
    '<details class="fold"><summary>December 2026 updates</summary><p>Includes the <b>Indian Polity Ultimate Theory</b> (all 4 Polity sources combined with zero orphans — Book 0 61p, Book 4 42p, Parmar 23 lectures &amp; Repeaters 40 sheets → 25 chapters, ~97K words, 285 tables, 32 visuals, 146 MCQs), the <b>Indian Economics Ultimate Theory</b> (all 4 Economics sources combined with zero orphans — Book 0 pp. 462–521, Book 6 pp. 3–90, Parmar 14 lectures / 119 pure pages &amp; Repeaters 28 sheets → 18 chapters, ~47K words, 155 tables, 55 unique visuals, 108 MCQs), the 216-page Polity PDF (23 lectures, 114 tables, 32 visuals), 147-page Economics PDF (14 lectures, 119 pure pages, 128 tables, 56 unique visuals, zero table↔prose duplication), and 122-page Ancient History PDF (12 lectures, 95 pure pages, 73 tables, 26 unique visuals — incl. 14 inline page diagrams, 6 Mudras, PCS TWO C trick table, Chola Variyams &amp; Nagara/Kalinga/Pancha Ratha schematics; duplicate p.113 removed) — watermark-free &amp; offline searchable. Verified updates: 107th Constitutional Amendment Act (effective 12 Dec 2026: Lok Sabha cap 850, State Assembly cap 650, J&amp;K in Article 54, 1971 freeze to 2051, Women’s Reservation post-delimitation), 106th CA (in force 16 Apr 2026), Kerala → Keralam Act 2026, Harish Rana v. UoI (2026 INSC 222), Dr. Balram Singh v. UoI (2024 INSC 893), Supreme Court 38 judges (22 Dec 2026), 53rd CJI Justice Surya Kant, 15th VP C. P. Radhakrishnan, 16th FC (2026–31: 41% &amp; 10% GDP, Arvind Panagariya, T. Rabi Sankar appt. Jun 2025), 26th CEC Gyanesh Kumar, 15th CAG K. Sanjay Murthy, 16th AG R. Venkataramani, NHRC J. V. Ramasubramanian, Lokpal J. A. M. Khanwilkar, CIC Raj Kumar Goyal, 23rd Law Comm. J. Dinesh Maheshwari, Manipur 11× President’s Rule, 11 Classical Languages, DPDP Act 2023 (Rules 2025), Art 246A(2) inter-state GST (Parliament exclusive), 1909 vs 1919 Acts, 105th Amendment, RBI MPC 64th Meeting (4 Dec 2026: Repo 6.00%, SDF 5.75%, MSF 6.25%; Gov. Sanjay Malhotra), RBI FI-Index 70.0 (Mar 2026, launched Aug 2021), SFB PSL 60% (FY 2025–26), IMF WEO Oct 2026 (India 6th nominal $4.06T, proj. 4th in 2027, 3rd PPP), Sabka Bima Act 2025 (100% insurance FDI, Feb 2026), SEBI Chair Tuhin Kanta Pandey, SIDBI CMD Manoj Mittal, SAT Justice P. S. Dinesh Kumar, GST 2.0 (0/5/18/40%), Angel Tax abolished (AY 2025–26), VB–G RAM G (125 days from 1 Jul 2026), GDP/WPI/IIP 2022–23 (FY26 PE 7.7%; Iron Ore 9th Core Industry Jul 2026) &amp; CPI 2024 (HCES 2023–24, Food &amp; Beverages 36.75%) + PPI (Jun 2026), Budget 2026–27 (4.3% FD), 15th Maharatna IRFC (10 Dec 2026) &amp; 28 Navratnas, NITI Aayog VC Dr. Ashok Kumar Lahiri &amp; CEO Anurag Jain, UNDP HDR 2026 (Rank 127/193, HDI 0.700 High), GHI 2026 (100/122, 24.1), WHR 2026 (116/147, 4.536), World Bank Oct 2026 ($3/day 2.6%, Gini 23.0), India–EU FTA (signed 16 Dec 2026), BRICS 2026 (11 members, India Chair), Economics Nobel 2026 (Hall &amp; Woodford), Dholavira UN Tourism Best Tourism Village 2026, Barabar Caves (Ajivika monks), Kharavela capital (Kalinganagara), Parantaka I “Maduraikonda”, Great Living Chola Temples (1987/2004), Padma Awards 2026, Men’s T20 WC 2026, and BNS/BNSS (Sec. 530)/BSA (1 Jul 2024).</p></details>'+
    '<details class="fold"><summary>Official sources</summary><div class="stack">'+Object.keys(links).slice(0,8).map(ext).join('')+'</div></details></div>');
}

document.addEventListener('submit',ev=>{
  ev.preventDefault();let f=ev.target,i=+f.dataset.i;
  if(f.id==='pageform'){go('reader/'+arg+'/'+f.querySelector('input').value);return}
  if(f.id==='goalsform'){
    const vals=Array.from(f.querySelectorAll('input'),el=>Math.max(1,Math.round(Number(el.value)||1)));
    st.goals=[Math.min(L.length,vals[0]),Math.min(500,vals[1]),Math.min(500,vals[2])];
  }
  if(f.id==='noteform'){let t=f.querySelector('textarea').value.trim();if(t)st.notes[i]=t;else delete st.notes[i]}
  if(f.id==='userform'){
    let [date,c,a,e]=Array.from(f.querySelectorAll('input,textarea'),el=>el.value.trim());
    if(!c||!a||!e){for(let el of f.querySelectorAll('input,textarea'))if(!el.value.trim()){el.value='';el.reportValidity();break}return}
    let k=st.personal[i]?.k||'u'+Date.now(),p={date,c,a,e,k};if(i<0)st.personal.unshift(p);else st.personal[i]=p;
    st.ratings[k]=[0,dayIndex()];hydrate();
  }
  save();dlg.close();render(true);toast('Saved');haptic(10);
});
document.addEventListener('change',ev=>{if(ev.target.id==='importfile')restore(ev.target.files[0])});
document.addEventListener('input',ev=>{
  if(ev.target.id==='find'){lastQuery=ev.target.value.trim();clearTimeout(findTimer);searchLimit=30;findTimer=setTimeout(updateSearch,140)}
  if(ev.target.id==='pdfFilter'){noteFilterText=ev.target.value;updatePdfFilter()}
  if(ev.target.id==='theoryFilter'){theoryFilterText=ev.target.value;updateTheoryFilter()}
});
document.addEventListener('click',ev=>{
  const el=ev.target.closest('[data-do]');if(!el)return;
  const parts=el.dataset.do.split(':'),a=parts[0],x=parts[1],v=parts[2],n=Number(x),z=st.sessions.quiz;
  if(z?.tier&&z.end<=Date.now()){tick();return}
  if(a.startsWith('vt-'))return theoryVault.action(el,a,x);
  if(a.startsWith('rs-'))return revisionSheets.action(el,a,x);
  if(a.startsWith('mm-'))return mindMaps.action(el,a,x);
  if(a.startsWith('th-')||a==='cleartheoryfilter')return theoryAction(el,a,parts);
  switch(a){
    case 'go':{
      if(dlg.open)dlg.close();
      const target=parts.slice(1).join(':');
      if(view==='map'&&target.startsWith('chapters/')){
        chapterQuery='';guideOpen=chapterSlug;
      }
      if(target.startsWith('note/')){
        const [,sl,cid]=target.split('/');
        const qlow=(view==='search'&&lastQuery.trim().length>=2)?lastQuery.trim().toLowerCase():'';
        const targetCh=qlow&&deepNotePack(sl)?.chapters.find(c=>c.id===cid);
        const inPages=targetCh&&targetCh.fullPages?.some(pg=>
          (pg.lines||[]).some(l=>l.toLowerCase().includes(qlow)) ||
          (pg.tables||[]).some(t=>
            (t.caption||'').toLowerCase().includes(qlow) ||
            (t.headers||[]).some(h=>String(h).toLowerCase().includes(qlow)) ||
            (t.rows||[]).some(r=>r.some(cell=>String(cell).toLowerCase().includes(qlow)))
          )
        );
        noteFilterText=inPages?lastQuery.trim():'';
        noteExpandAll=true;
      }
      if(target==='search')showSource=false;
      if(view==='search'&&target.startsWith('lesson/')){
        let i=+target.split('/')[1],j=L[i].f.findIndex(f=>f.join(' ').toLowerCase().includes(lastQuery.toLowerCase()));
        if(j>=0){st.position[i]=j;active={i,j}}
        else if(examples[i]?.join(' ').toLowerCase().includes(lastQuery.toLowerCase()))active={i,j};
      }
      go(target);return;
    }
    case 'explain':explain(n);return;
    case 'term':explain(n,+v);return;
    case 'searchchapter':lastQuery=chapterQuery;showSource=false;go('search');return;
    case 'dismiss':dlg.close();return;
    case 'confirm':dlg.close();confirmFn?.();return;
    case 'settings':settings();return;
    case 'resetprogress':resetDialog();return;
    case 'confirmreset':resetProgress();return;
    case 'about':about();return;
    case 'goals':goalDialog();return;
    case 'aids':modal('Study aids','<p class="muted">Stage '+pad(stageOf(n).p+1)+' · '+esc(L[n].g)+'</p>'+memoryCue(n)+lessonHelp(n));return;
    case 'size':sizeDialog();return;
    case 'text':st.size=n;save();applyPrefs();sizeDialog();return;
    case 'settheme':st.theme=x;save();frame();settings();haptic(8);return;
    case 'fliptheme':st.theme=resolvedTheme()==='dark'?'light':'dark';save();frame();haptic(8);toast(st.theme==='light'?'Warm Paper':'AMOLED Dark');return;
    case 'progperiod':progPeriod=n;render(true);return;
    case 'togglehaptics':st.haptics=!st.haptics;save();settings();if(st.haptics)haptic(14);return;
    case 'installpwa':if(deferredInstall){deferredInstall.prompt();deferredInstall.userChoice.finally(()=>{deferredInstall=null;if(view==='today')render(true)})}else toast('Use Chrome menu → Add to Home screen');return;
    case 'dismissinstall':installDismissed=true;render(true);return;
    case 'notecheck':{
      const ckKey=parts[1]+':'+parts[2]+':'+parts[3],choice=Number(parts[4]);
      noteCheckState[ckKey]=choice;haptic(10);render(true);return;
    }
    case 'togglenote':{
      const rk=parts[1]+':'+parts[2];
      if(st.noteRead[rk])delete st.noteRead[rk];else st.noteRead[rk]=day();
      save();haptic(14);render(true);toast(st.noteRead[rk]?'Lecture marked as read':'Unmarked');return;
    }
    case 'toggleexpandpdf':noteExpandAll=!noteExpandAll;render(true);return;
    case 'clearpdffilter':noteFilterText='';if($('pdfFilter')){$('pdfFilter').value='';updatePdfFilter();$('pdfFilter').focus()}return;
    case 'jumpsec':{const targetEl=$(x);if(targetEl)targetEl.scrollIntoView({behavior:'smooth',block:'start'});return}
    case 'viewdiagram':{
      const dg=(typeof STUDY_DIAGRAMS==='object'&&STUDY_DIAGRAMS)?STUDY_DIAGRAMS[x]:null;
      if(!dg)return;
      dlg.classList.add('dg-dialog');
      modal(esc(dg.title),'<div class="dg-zoom-wrap">'+dg.svg+'</div><p class="fine muted space">'+esc(dg.caption)+'</p><p class="dg-hint">Swipe sideways or pinch to zoom on phone.</p>');
      return;
    }
    case 'export':backup();return;
    case 'import':$('importfile').click();return;
    case 'mark':
      if(st.saved[x])delete st.saved[x];else st.saved[x]=1;
      save();haptic(10);
      if(view==='revision')render(true);else el.outerHTML=bookmark(x);
      toast(st.saved[x]?'Saved to Revision':'Bookmark removed');return;
    case 'refmark':{
      let k=arg+'/'+subarg;if(st.sourceMarks[k])delete st.sourceMarks[k];else st.sourceMarks[k]=1;
      save();haptic(10);el.outerHTML=icon('save','refmark','Save reference page',!!st.sourceMarks[k]);
      toast(st.sourceMarks[k]?'Page saved':'Page removed');return;
    }
    case 'refsearch':showSource=true;go('search');return;
    case 'find':lastQuery=parts.slice(1).join(':');$('find').value=lastQuery;showSource=false;updateSearch();return;
    case 'clearsearch':lastQuery='';$('find').value='';updateSearch();$('find').focus();return;
    case 'filter':showSource=!!n;searchLimit=30;updateSearch();return;
    case 'loadmore':searchLimit+=30;updateSearch();return;
    case 'line':st.one=!!n;save();render(true);return;
    case 'step':step(n);return;
    case 'note':editNote(n);return;
    case 'new':personalForm();return;
    case 'edit':personalForm(n);return;
    case 'delete':confirmBox('Remove this card?','It will also leave your review schedule.',()=>{let p=st.personal.splice(n,1)[0];delete st.ratings[p.k];delete st.saved[p.k];if(st.sessions.cards?.keys.includes(p.k))delete st.sessions.cards;hydrate();save();render(true)},'Remove');return;
    case 'finish':finish(n);if(v)run(shuffle(packs[n]),L[n].t);else{go('today');toast('Lesson complete')};return;
    case 'daily':{if(visibleDay!==day()){tick();return}let {k,o}=dailyData();if(o.includes(st.daily[day()]))return;st.daily[day()]=o[n];record(k,o[n]);save();render(true);return}
    case 'quick':drillSubject=+$('ps').value;drillCount=+$('pc').value;drillMode=$('pm').value;run(mixed(drillCount,drillSubject),drillSubject===-2?'Completed lessons':subjects[drillSubject]||'Mixed practice',0,drillMode);return;
    case 'drill':run(mixed(10,n),subjects[n]);return;
    case 'timed':confirmBox('Start Tier '+(n===1?'I':'II')+' mock?',(n===1?'15 minutes · +2 correct · −0.5 wrong':'20 minutes · +3 correct · −1 wrong')+'. Submits automatically when time expires.',()=>run(mixed(25,-1),'Tier '+(n===1?'I':'II')+' · General Awareness',n),'Start test');return;
    case 'mistakes':if(cleanKeys(st.errors).length)run(shuffle(cleanKeys(st.errors)).slice(0,25),'Mistake practice');else toast('No missed questions yet');return;
    case 'retry':{let l=st.logs[n];run(shuffle(l.items.filter((it,i)=>it.k!==l.answers[i]).map(it=>it.k)),'Retry missed');return}
    case 'answer':{if(!z||(!z.tier&&z.answers[z.at]))return;let {k,o}=z.items[z.at];z.answers[z.at]=o[n];if(!z.tier)record(k,o[n]);else haptic(8);save();render(true);return}
    case 'flag':z.flags[z.at]=!z.flags[z.at];haptic(8);save();render(true);return;
    case 'clear':delete z.answers[z.at];save();render(true);return;
    case 'move':z.at=Math.max(0,Math.min(z.items.length-1,z.at+n));save();render();return;
    case 'jump':modal('Questions','<p class="small">Filled numbers are answered. Amber marks a flag.</p><div class="numbers space">'+z.items.map((it,i)=>btn(i+1,'at:'+i,'',(z.answers[i]?'on ':'')+(z.at===i?'here ':'')+(z.flags[i]?'flagged':''))).join('')+'</div>');return;
    case 'at':z.at=n;save();render();return;
    case 'submit':{let count=z.items.length-Object.keys(z.answers).length;if(count||z.tier)confirmBox('Submit this set?',count+' unanswered. Skipped questions score zero.',()=>submit(),'Submit');else submit();return}
    case 'checkpoint':testStage(n);return;
    case 'unitquiz':{
      const unit=course.byLesson.get(n);
      if(unit)run(unitKeys(unit),unit.name,0,'both',false,unit.id);
      return;
    }
    case 'filtergaps':paperFilter(el);return;
    case 'reviewtype':filterReview(el);return;
    case 'pathquiz':pathQuiz();return;
    case 'pathcards':pathCards();return;
    case 'startcards':startCards(x,Number(v));return;
    case 'flip':if(st.sessions.cards){st.sessions.cards.open=true;haptic(8);save();render(true)}return;
    case 'rate':rate(n);return;
    case 'endcards':delete st.sessions.cards;save();go('revision');return;
  }
});

let scrollId;
window.addEventListener('scroll',()=>{
  updateReadProgress();
  if(view==='vault')theoryVault.scroll();
  if(view!=='lesson'||st.finished[arg]||st.one)return;
  clearTimeout(scrollId);let i=arg;
  scrollId=setTimeout(()=>{
    if(view!=='lesson'||arg!==i||st.one||st.finished[i])return;
    let top=0;
    for(let el of main.querySelectorAll('[data-line]'))if(el.getBoundingClientRect().top<innerHeight*.43)top=Number(el.dataset.line);
    if(st.position[i]!==top){st.position[i]=top;save()}
  },180);
},{passive:true});

window.addEventListener('hashchange',()=>render());
if('scrollRestoration' in history)history.scrollRestoration='manual';
document.addEventListener('visibilitychange',()=>{if(!document.hidden)tick()});
document.addEventListener('keydown',ev=>{
  if(dlg.open||/INPUT|SELECT|TEXTAREA/.test(ev.target.tagName)||ev.ctrlKey||ev.altKey||ev.metaKey)return;
  if(view==='vault')return;
  if(ev.key==='/'){ev.preventDefault();go('search')}
  if(view==='quiz'&&'1234'.includes(ev.key))main.querySelectorAll('.opt')[+ev.key-1]?.click();
});

render();tick();setInterval(tick,1000);

function lineControls(i){
  return '<div class="studyline" style="margin-bottom:14px">'+btn('All facts','line:0','',st.one?'':'on')+btn('Line by line','line:1','',st.one?'on':'')+'</div>'+(st.one?'<div class="focusmode" id="focus">'+oneFact(i)+'</div>':'');
}
function currentLine(i){return Math.max(0,Math.min(st.position[i]||0,packs[i].length-1))}
function oneFact(i){
  let j=currentLine(i),k=packs[i][j],f=all[k],len=packs[i].length;
  return '<div class="between"><span class="eyebrow">Fact '+(j+1)+' of '+len+'</span>'+bookmark(k)+'</div>'+bar(j+1,len)+'<h2>'+esc(f.a)+'</h2><p class="lead">'+esc(f.c)+'</p>'+(f.e?'<p class="tip space" style="color:var(--ink)">'+esc(f.e)+'</p>':'')+'<div class="between section">'+(j>0?btn('Previous','step:-1','','secondary'):'<span></span>')+(j===len-1?btn('Take quiz','finish:'+i+':test','arrow'):btn('Next fact','step:1','arrow'))+'</div>';
}
function step(n){
  st.position[arg]=currentLine(arg)+n;haptic(8);save();
  let e=$('focus');e.innerHTML=oneFact(arg);
  if(e.getBoundingClientRect().top<80||e.getBoundingClientRect().bottom>innerHeight-80)e.scrollIntoView({block:'center'});
}
function matchParts(it){
  const codes=['123','132','213','231','312','321'],{o,order,k}=it,answer=o.indexOf(k),trueCode=codes[order[answer]];
  let own=[k,...o.filter(x=>x!==k).slice(0,2)].sort((a,b)=>all[a].j-all[b].j);
  const clues=[1,2,3].map(n=>own[trueCode.indexOf(String(n))]);
  let labels=order.slice(0,4).map(j=>'A–'+codes[j][0]+'   B–'+codes[j][1]+'   C–'+codes[j][2]);
  return {own,clues,labels,answer};
}
function matchHtml(it,a,reveal,summary=false){
  const {own,clues,labels,answer}=matchParts(it);
  let out=questionContext(it.k)+'<div class="combo"><h3 class="space" style="margin-bottom:12px">Match each item to its clue</h3><div class="matchgrid">'+own.map((x,j)=>'<div><b>'+('ABC'[j])+'.</b> '+esc(all[x].a)+'</div><div><b>'+(j+1)+'.</b> '+esc(all[clues[j]].c)+'</div>').join('')+'</div>';
  if(!summary)out+='<div class="opts">'+it.o.map((x,j)=>'<button type="button" class="opt '+(reveal?(j===answer?'yes':a===x?'no':''):a===x?'chosen':'')+'" '+(reveal?'disabled':'data-do="answer:'+j+'"')+'><span>'+(j+1)+'</span><span style="white-space:pre-wrap">'+labels[j]+'</span></button>').join('')+'</div>';
  if(reveal)out+='<div class="feedback '+(a===it.k?'':'err')+'"><b>'+(a===it.k?'Correct':a?'Correct order':'Skipped')+' · '+labels[answer]+'</b>'+(summary&&a&&a!==it.k?'<p>You chose '+labels[it.o.indexOf(a)]+'</p>':'')+own.map(x=>'<p>'+pair(x)+'</p>').join('')+'</div>';
  return out+'</div>';
}

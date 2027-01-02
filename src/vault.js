// Reading in the vault never starts a lesson. Progress changes use the
// existing reader actions, and the workspace is part of the normal backup.
function vaultEntry(s){
  const file=Number.isInteger(s)?theoryVault.first(s):null;
  return '<button class="vt-entry row" data-do="go:vault'+(file?'/'+file.path:'')+'">'+studyArt('vault')+
    '<span class="grow"><b>Theory vault</b><small>Explore linked chapters, notes and lessons</small></span>'+I('right',17)+'</button>';
}

const theoryVault=(()=>{
  let catalogue,doc,state,owner,focus=false,hidden=false,loadingError=false;
  let scrollTimer,treeTop=0,contextTop=0,query='',match='',limit=40,targets=[];
  let keepOffset=false;
  const expanded=new Set();
  const names={theory:'Ultimate Theory',note:'Master Notes',lesson:'Lessons',source:'Source books'};
  const icons={theory:'book',note:'layers',lesson:'file',source:'vault'};
  const types={theory:'Chapter',note:'Lecture',lesson:'Lesson',source:'Page'};
  const data=()=>catalogue??=compileVault();
  const lookup=path=>data().files.get(path);
  const first=s=>data().folders[s]?.groups[0].list[0];
  const open=d=>'go:vault/'+d.path;
  const fromPaths=list=>list.map(lookup).filter(Boolean);
  const active=()=>doc;
  const memo=d=>(d.kind==='lesson'?st.notes[d.i]:state.memos[d.path])||'';
  const read=d=>!!({theory:st.theoryRead?.[d.key],note:st.noteRead?.[d.key],lesson:st.finished[d.i]})[d.kind];
  function workspace(){
    if(owner===st)return;
    owner=st;
    const raw=st.vault||{};
    const paths=a=>[...new Set(Array.isArray(a)?a.filter(lookup):[])];
    const valid=(map,check)=>Object.fromEntries(Object.entries(map||{}).filter(([k,v])=>lookup(k)&&check(v)));
    st.vault=state={
      tabs:paths(raw.tabs).slice(-8),recent:paths(raw.recent).slice(0,30),
      stars:paths(raw.stars),memos:valid(raw.memos,v=>typeof v==='string'),
      positions:valid(raw.positions,v=>Number.isFinite(v)&&v>=0&&v<=1)
    };
  }
  function visit(d){
    state.recent=[d.path,...state.recent.filter(p=>p!==d.path)].slice(0,30);
    save();
  }
  function tools(id,act,label,on,cls=''){
    return '<button type="button" class="vt-icon '+cls+'" data-do="'+act+'" title="'+esc(label)+'" aria-label="'+esc(label)+'"'+
      (on==null?'':' aria-pressed="'+on+'"')+'>'+(id==='Aa'?'<b>Aa</b>':I(id,18,on&&id==='star'))+'</button>';
  }
  function item(d,detail='',title='',cls=''){
    return '<button type="button" data-do="'+open(d)+'" title="'+esc(d.title)+'" class="vt-item '+cls+'"'+
      (d===doc?' aria-current="page"':'')+'>'+I(read(d)?'tick':icons[d.kind],16)+
      '<span class="grow">'+(title||esc(d.title))+(detail?'<small>'+esc(detail)+'</small>':'')+'</span></button>';
  }
  function listed(d){
    const num=d.kind==='source'?'p. '+d.num:d.num;
    return item(d,'','<span class="vt-num">'+num+'</span>'+esc(d.kind==='source'?d.section.title:d.kind==='theory'?d.short||d.title:d.title));
  }
  function folder(title,key,inside,isOpen=false,symbol='folder',count=''){
    return '<details data-folder="'+key+'" class="vt-dir"'+(isOpen?' open':'')+'><summary>'+I('right',13)+I(symbol,16)+
      '<span class="grow">'+esc(title)+'</span>'+(count?'<small>'+count+'</small>':'')+'</summary>'+inside+'</details>';
  }
  // Only build long lists on demand. A short window of nearby files keeps
  // the other subjects within reach on a phone.
  function children(key){
    const [group,s,g]=key.split('-');
    if(group==='folder'){
      const f=data().folders[s];
      return f.groups.map(({name,list,kind},j)=>{
        const current=list===doc.list;
        const id='group-'+s+'-'+j;
        return folder(name,id,current?children(id):'',current,icons[kind],list.length);
      }).join('')+data().references.map(({name,sections},b)=>{
        const parts=sections.filter(part=>part.list[0]?.s===f.s);
        return parts.length?folder(b===0?'GS Theory':name+' · Source','shelf-'+s+'-'+b,'',false,'vault',parts.length):'';
      }).join('');
    }
    if(group==='shelf'){
      return data().references[g].sections.map((part,j)=>part.list[0]?.s===Number(s)?
        folder(part.title,'section-'+g+'-'+j,'',false,'folder',part.list.length):'').join('');
    }
    if(group==='group'){
      const {list,kind}=data().folders[s].groups[g];
      if(kind==='lesson'){
        const ids=[...new Set(list.map(d=>d.group))];
        return ids.map((name,j)=>{
          const id='lessons-'+s+'-'+j,selected=doc.list===list&&doc.group===name;
          return folder(name,id,selected?children(id):'',selected);
        }).join('');
      }
      if(expanded.has(key))return list.map(listed).join('');
      const start=list===doc.list?Math.min(Math.max(0,doc.index-2),Math.max(list.length-5,0)):0;
      return '<div class="vt-leaves">'+list.slice(start,start+5).map(listed).join('')+
        (list.length>5?'<button class="vt-all" data-do="vt-all:'+key+'">Show all '+list.length+' '+(kind==='theory'?'chapters':'lectures')+'</button>':'')+'</div>';
    }
    if(group==='lessons'){
      const list=data().folders[s].groups.find(x=>x.kind==='lesson').list;
      const name=[...new Set(list.map(d=>d.group))][g];
      return list.filter(d=>d.group===name).map(listed).join('');
    }
    if(group==='sources'){
      return data().references.map(({name},b)=>folder(name,'book-'+b,doc.b===b?children('book-'+b):'',doc.b===b,'book')).join('');
    }
    if(group==='book'){
      return data().references[s].sections.map((section,j)=>{
        const id='section-'+s+'-'+j;
        return folder(section.title,id,doc.section===section?children(id):'',doc.section===section);
      }).join('');
    }
    if(group==='section')return data().references[s].sections[g].list.map(listed).join('');
    return '';
  }
  function explorer(){
    const source=doc.kind==='source';
    return '<div class="vt-explorer"><div class="vt-nav-tools">'+
      '<button data-do="vt-search" class="vt-find">'+I('search',16)+'Search vault<kbd>Ctrl K</kbd></button>'+
      '<div class="vt-nav-row">'+[['star','Starred','stars'],['clock','Recent','recent'],['edit','My notes','memos']].map(([id,text,x])=>
        '<button data-do="vt-list:'+x+'">'+I(id,15)+text+'</button>').join('')+'</div></div>'+
      '<div class="vt-label">Explorer'+tools('collapse','vt-collapse','Collapse folders')+'</div>'+
      '<div class="vt-tree">'+data().folders.map(({name,s})=>{
        const current=!source&&doc.s===s;
        return '<div data-sub="'+s+'">'+folder(name,'folder-'+s,current?children('folder-'+s):'',current)+'</div>';
      }).join('')+folder('Source books','sources',source?children('sources'):'',source,'vault',bookIndex.length)+'</div></div>';
  }
  document.addEventListener('toggle',e=>{
    const d=e.target;
    if(d.open&&d.classList?.contains('vt-dir')&&d.childElementCount===1&&d.isConnected){
      d.insertAdjacentHTML('beforeend',children(d.dataset.folder));
    }
  },true);
  function tabs(){
    return '<div class="vt-top"><button class="vt-home" data-do="go:today" title="Back to Today" aria-label="Back to Today">'+
      I('back',19)+logo+'<b>Recall</b><span>Theory vault</span></button>'+
      '<nav class="vt-tabs" aria-label="Open files">'+fromPaths(state.tabs).map(d=>
        '<div class="vt-tab'+(doc===d?' vt-current':'')+'">'+
          '<button data-do="'+open(d)+'" title="'+esc(d.title)+'"'+(doc===d?' aria-current="page"':'')+'>'+I('file',15)+'<span>'+
            esc(d.short||d.title)+'</span></button>'+
          (state.tabs.length>1?tools('close','vt-close:'+d.path,'Close '+d.title):'')+'</div>').join('')+
        tools('plus','vt-search','Open another file')+'</nav>'+
      (state.tabs.length>1?'<button class="vt-tab-count" aria-label="Open tabs, '+state.tabs.length+' files" data-do="vt-tabs"><span>'+state.tabs.length+'</span></button>':'')+
      '<div class="vt-options">'+tools('sun','fliptheme','Switch to light mode',null,'vt-sun')+
      tools('moon','fliptheme','Switch to dark mode',null,'vt-moon')+
      tools('settings','settings','Settings')+'<button data-do="go:today">'+I('back',15)+'Today</button></div></div>';
  }
  function toolbar(){
    const star=state.stars.includes(doc.path);
    return '<div class="vt-bar">'+tools('panel','vt-panel','Toggle explorer',!hidden,'vt-toggle')+
      '<div class="vt-path">'+esc(doc.kind==='source'?doc.group:subjects[doc.s])+I('right',13)+
      '<span>'+esc(doc.kind==='source'?'Page '+doc.num:names[doc.kind])+'</span></div>'+
      tools('star','vt-star',star?'Remove from starred':'Star this file',star)+tools('edit','vt-write','Write a note',!!memo(doc),'vt-desktop')+
      tools('Aa','size','Reading size')+tools('network','vt-graph','Local graph',null,'vt-open-graph')+tools('outline','vt-outline','Outline and related files',null,'vt-open-outline')+
      tools(focus?'shrink':'focus','vt-focus',focus?'Exit focus mode':'Focus mode',focus)+
      '<div class="read-progress" id="vt-progress" aria-hidden="true"><i></i></div></div>';
  }
  function dock(){
    const items=[['folder','files','Files'],['search','search','Search'],['network','graph','Graph'],['outline','outline','Outline'],['edit','write','Note']];
    return '<nav class="vt-dock" aria-label="Vault tools">'+items.map(([icon,id,label])=>
      '<button data-do="vt-'+id+'">'+I(icon,20)+label+'</button>').join('')+'</nav>';
  }

  function outline(){
    const ch=doc.ch;
    let entries=[['vt-start','Overview']];
    if(doc.kind==='theory'){
      entries.push(...ch.sections.map(x=>['th-sec-'+x.id,x.heading.replace(/^\d+[\s.)]+/,'')]));
      if(ch.traps?.length)entries.push(['th-sec-th-traps','Exam traps']);
      if(ch.factsChecklist?.length)entries.push(['th-sec-th-checklist','Fact checklist']);
      if(ch.checks?.length)entries.push(['th-sec-th-checks','Self-check questions']);
    }else if(doc.kind==='note'){
      if(ch.diagrams?.length)entries.push(['secVisual','Visual diagrams']);
      if(ch.tables?.length)entries.push(['secTables','Quick-recall tables']);
      if(ch.checks?.length)entries.push(['secChecks','Self-check questions']);
      if(ch.fullPages?.length)entries.push(['pdfPagesSection','Page-by-page notes']);
    }else if(doc.kind==='lesson'){
      entries.push(...packs[doc.i].map((k,j)=>['vt-fact-'+j,all[k].a]));
    }else entries.push(['vt-ref','Reference text']);
    entries.push(['vt-related','Related study material']);
    return '<div class="vt-outline">'+entries.map(([id,label],i)=>
      '<button data-do="vt-jump:'+id+'" title="'+esc(label)+'"'+(!i?' aria-current="location"':'')+'>'+esc(label)+'</button>').join('')+'</div>';
  }
  const wiki=/\[\[([^\]\n]{1,180})\]\]/g;
  function linked(){
    const set=new Set();
    const noteFiles=Object.keys(state.memos).map(lookup).concat(Object.keys(st.notes).map(i=>lookup('lesson/'+i)));
    for(const d of noteFiles){
      if(!d)continue;
      for(const [,label] of memo(d).matchAll(wiki)){
        const other=data().resolve(label.trim());
        if(d===doc&&other)set.add(other);
        if(other===doc)set.add(d);
      }
    }
    fromPaths([...doc.links]).forEach(d=>set.add(d));
    set.delete(doc);
    return [...set];
  }
  function graph(links,large=false){
    // Use one of each kind first, even if a lecture shares its chapter title.
    const ordered=[...new Set(['theory','lesson','note','source'].map(kind=>links.find(d=>d.kind===kind)).filter(Boolean).concat(links))];
    return links.length?vaultGraph.draw(doc,ordered,large):'<p class="muted">No connections yet. Add a link in your note.</p>';
  }
  function context(links){
    return '<aside class="vt-context" aria-label="Reading tools">'+
      '<div class="vt-label">'+I('network',16)+'Local graph'+tools('focus','vt-graph','Expand local graph')+'</div>'+
      graph(links)+'<div class="vt-label">'+I('outline',16)+'Outline</div>'+outline()+
      '<div class="vt-label">'+I('chain',16)+'Linked files <small>'+links.length+'</small></div>'+
      links.slice(0,5).map(d=>item(d)).join('')+(links.length>5?btn('All connections','vt-graph','right','link'):'')+'</aside>';
  }

  function personal(){
    const text=memo(doc);
    if(!text)return '';
    let html='',i=0;
    for(const found of text.matchAll(wiki)){
      const dest=data().resolve(found[1].trim());
      html+=esc(text.slice(i,found.index))+(dest?'<a href="#vault/'+dest.path+'">'+esc(dest.title)+'</a>':esc(found[0]));
      i=found.index+found[0].length;
    }
    return '<div class="vt-personal"><button class="row" data-do="vt-write">'+I('edit',15)+'My note</button><p>'+html+esc(text.slice(i))+'</p></div>';
  }
  // Keep the author's emphasis intact and give longer lead paragraphs a pause.
  function summary(text,formatted=false){
    const html=formatted?theoryInline(text):esc(text);
    let split=-1;
    if(text.length>420){
      const mid=html.length/2;
      for(const found of html.matchAll(/[.!?] (?=[A-Z])/g)){
        const i=found.index+1;
        if(i>140&&html.length-i>110&&Math.abs(mid-i)<Math.abs(mid-split)&&
          !/<(?:strong|em)>[^<]*$/.test(html.slice(0,i)))split=i;
      }
    }
    return '<div class="vt-summary"><p>'+(split===-1?html:html.slice(0,split)+'</p><p>'+html.slice(split))+'</p></div>';
  }
  function content(){
    const {kind,slug,ch,i}=doc;
    if(kind==='theory')return summary(ch.bigIdea,true)+
      '<details class="vt-terms"><summary>'+I('layers',16)+'Key terms and sources'+I('right',14)+'</summary>'+
      '<div class="th-anchors">'+(ch.anchors||[]).map(x=>'<span class="pill">'+esc(x)+'</span>').join('')+'</div>'+
      renderTheorySourceChips(theoryBook(slug),ch)+'</details>'+theoryContent(theoryBook(slug),ch);
    if(kind==='note')return summary(ch.summary)+noteChapterView(slug,ch.id,true);
    if(kind==='lesson'){
      const l=L[i];
      return summary(l.intro)+questionContext(packs[i][0])+
        '<div class="vt-facts">'+packs[i].map((k,j)=>{
          const f=all[k];
          return '<section id="vt-fact-'+j+'"><div class="between"><h2>'+esc(f.a)+'</h2>'+bookmark(k)+'</div>'+
            '<p>'+esc(f.c)+'</p>'+(f.e?'<p class="aside">'+esc(f.e)+'</p>':'')+'</section>';
        }).join('')+'</div>'+memoryCue(i)+applyExample(i)+references(l);
    }
    return '<div id="vt-ref">'+referenceContent(doc.b,doc.p,'',true)+'</div>';
  }
  function readAction(){
    const {kind,key}=doc;
    if(kind==='lesson')return btn(read(doc)?'Review lesson':'Study lesson','go:'+doc.path,'arrow','vt-read');
    if(kind==='source')return btn('Open in library','go:'+doc.path,'book','vt-read');
    const checked=read(doc);
    return '<button class="vt-read" data-do="'+(kind==='theory'?'th-read:':'togglenote:')+key+'" aria-pressed="'+checked+'">'+
      I(checked?'tick':'book',15)+(checked?'Read':'Mark read')+'</button>';
  }
  function related(links){
    const resources=new Map();
    const add=(path,title,id)=>resources.set(path,row(esc(title),'','go:'+path,id));
    if(doc.kind==='note'||doc.kind==='lesson')add('map/'+doc.path,'Mind map','mind');
    for(const unit of doc.units){
      add('roadmap/unit/'+unit.id,unit.name+' · Study unit','goal');
      const {sheets}=unitResources(unit);
      for(const r of sheets)if(doc.kind!=='theory'||doc.ch.sources.sheets?.includes(r.n)){
        add(r.path,'Sheet '+r.n+' · '+r.page.title,'layers');
      }
      for(const ref of unit.chapters){
        const [p,j]=ref.split('-');
        add('map/chapter/'+ref,guide[p][2][j][0]+' · Chapter map','mind');
      }
    }
    return '<section id="vt-related"><h2>Related study material</h2>'+
      (links.length?'<details class="fold"><summary>Linked files · '+links.length+'</summary>'+links.map(d=>item(d,names[d.kind])).join('')+'</details>':'')+
      (resources.size?'<details class="fold space"><summary>Study guides and maps · '+resources.size+'</summary><div class="box flat-list">'+[...resources.values()].join('')+'</div></details>':'')+
      '<div class="between vt-end">'+btn('My note','vt-write','edit','link')+readAction()+'</div></section>';
  }
  function article(links){
    const {kind,list,index,title,num,ch}=doc;
    const minutesRead=kind==='lesson'?minutes(doc.i):ch?.readMin;
    const meta=minutesRead?I('clock',14)+minutesRead+' min':kind==='source'?list.length+' pages':ch?.pdfRange;
    const pager=(d,label)=>d?'<button data-do="'+open(d)+'"><small>'+label+'</small><span>'+esc(d.short||d.title)+'</span></button>':'<span></span>';
    return '<article class="vt-article" id="vt-start" data-sub="'+doc.s+'">'+
      (pictureGuides[doc.s]?.cover(doc) || '<div class="vt-cover">'+vaultArt(doc.s)+'</div>')+
      '<div class="vt-meta"><span>'+types[kind]+' '+num+'</span>'+(meta?'<small>'+meta+'</small>':'')+readAction()+'</div>'+
      '<h1>'+esc(title)+'</h1>'+
      (kind==='theory'?'<p class="vt-sub">'+esc(ch.tagline)+'</p>':'')+
      personal()+content()+related(links)+
      '<div class="vt-pager">'+pager(list[index-1],'← Previous')+pager(list[index+1],'Next →')+'</div></article>';
  }
  function loadPage(d){
    if(!loadingError)ensureBooks().then(()=>{
      if(view==='vault'&&doc===d&&!main.querySelector('.vt-article'))render();
    }).catch(()=>{
      loadingError=true;
      if(view==='vault'&&doc===d)render();
    });
    return '<div class="vt-loading">'+(loadingError?'Could not load the reference library.'+
      btn('Retry','vt-retry','','secondary'):'Loading page…')+'</div>';
  }
  function page(path){
    workspace();
    const next=lookup(path)||(path?null:lookup(state.recent[0]))||first(0);
    if((doc!==next||!document.querySelector('.vt-article'))&&next.kind==='note'){noteFilterText='';noteExpandAll=true}
    doc=next;
    const links=linked();
    if(!state.tabs.includes(doc.path))state.tabs=[...state.tabs,doc.path].slice(-8);
    const body=doc.kind==='source'&&!books?loadPage(doc):article(links);
    return tabs()+'<aside class="vt-sidebar" aria-label="File explorer">'+explorer()+'</aside>'+
      '<div class="vt-center">'+toolbar()+body+'</div>'+context(links)+dock();
  }
  function position(){
    return Math.min(1,Math.max(0,window.scrollY/Math.max(1,document.documentElement.scrollHeight-innerHeight)));
  }
  function remember(){
    if(!doc||!main.querySelector('.vt-article'))return;
    const value=position();
    if(value)state.positions[doc.path]=value;
    else delete state.positions[doc.path];
  }
  function leave(keep){
    clearTimeout(scrollTimer);
    remember();
    if(owner===st)save();
    treeTop=keep?main.querySelector('.vt-sidebar')?.scrollTop:0;
    contextTop=keep?main.querySelector('.vt-context')?.scrollTop:0;
  }
  function setLayout(){
    main.classList.toggle('vt-focus',focus);
    main.classList.toggle('vt-hidden',hidden);
  }
  function centerIn(panel,selected){
    if(!panel||!selected)return;
    const y=selected.getBoundingClientRect().top-panel.getBoundingClientRect().top;
    if(y<0||y+selected.offsetHeight>panel.clientHeight)panel.scrollTop+=y-panel.clientHeight/2;
  }
  function updateOutline(){
    if(!targets.length)return;
    let target=targets[0];
    for(const node of targets){
      if(node.element.getBoundingClientRect().top>150)break;
      target=node;
    }
    if(target.button.hasAttribute('aria-current'))return;
    for(const {button} of targets)button.removeAttribute('aria-current');
    target.button.setAttribute('aria-current','location');
    centerIn(target.button.parentNode,target.button);
  }
  function scroll(){
    updateOutline();
    clearTimeout(scrollTimer);
    scrollTimer=setTimeout(()=>{if(view==='vault'){remember();save()}},350);
  }
  function findMatch(){
    const text=match.toLowerCase();
    match='';
    const tree=document.createTreeWalker(main.querySelector('.vt-article'),NodeFilter.SHOW_TEXT);
    let node;
    while((node=tree.nextNode())){
      if(node.parentElement.closest('svg,style,.vt-pager,#vt-related,button:not(.vt-inline)'))continue;
      const ix=node.data.toLowerCase().indexOf(text);
      if(ix<0)continue;
      const range=document.createRange();
      range.setStart(node,ix);
      range.setEnd(node,Math.min(node.length,ix+text.length));
      const mark=document.createElement('mark');
      range.surroundContents(mark);
      let p=mark;
      while((p=p.parentElement))if(p.tagName==='DETAILS')p.open=true;
      mark.scrollIntoView({block:'center'});
      return;
    }
  }
  function addTextLinks(){
    // Only explicit references are linked. A section title can be jumped to
    // from an emphasised phrase without changing any of the original text.
    for(const term of main.querySelectorAll('.vt-summary strong')){
      const name=term.textContent.replace(/\s*\(.*$/, '').toLowerCase();
      if(name.length<6||/^chapter /.test(name))continue;
      const section=doc.ch.sections.find(s=>s.heading.toLowerCase().includes(name));
      if(section){
        const jump=document.createElement('button');
        jump.dataset.do='vt-jump:th-sec-'+section.id;
        jump.className='vt-inline';
        jump.title=section.heading;
        jump.textContent=term.textContent;
        term.replaceChildren(jump);
      }
    }
    for(const p of main.querySelectorAll('.vt-summary p,.th-p,.th-ul li')){
      if(!/\bchapter\s+\d/i.test(p.textContent))continue;
      const walker=document.createTreeWalker(p,NodeFilter.SHOW_TEXT);
      const parts=[];
      while(walker.nextNode())parts.push(walker.currentNode);
      for(const text of parts){
        if(text.parentElement.closest('button,a'))continue;
        for(const found of [...text.data.matchAll(/\bChapter\s+(\d{1,2})\b/gi)].reverse()){
          const target=doc.list[+found[1]-1];
          if(!target||doc===target)continue;
          const a=document.createElement('a');
          a.href='#vault/'+target.path;
          a.className='vt-inline';
          a.title=target.title;
          a.textContent=found[0];
          const ref=text.splitText(found.index);
          ref.splitText(found[0].length);
          ref.replaceWith(a);
        }
      }
    }
  }
  function connect(keep){
    setLayout();
    visit(doc);
    if(location.hash!=='#vault/'+doc.path)history.replaceState(null,'','#vault/'+doc.path);
    const tab=main.querySelector('.vt-current');
    if(tab)tab.parentNode.scrollLeft=Math.max(0,tab.offsetLeft-8);
    const panel=main.querySelector('.vt-sidebar');
    if(keep){panel.scrollTop=treeTop||0;main.querySelector('.vt-context').scrollTop=contextTop||0}
    else centerIn(panel,panel.querySelector('[aria-current]'));
    for(const el of main.querySelectorAll('.vt-article [data-do^="go:"]')){
      const path=el.dataset.do.slice(3);
      if(!el.classList.contains('vt-read')&&lookup(path))el.dataset.do='go:vault/'+path;
    }
    targets=[...main.querySelectorAll('.vt-context [data-do^="vt-jump:"]')].map(button=>({
      button,element:$(button.dataset.do.split(':')[1])
    })).filter(t=>t.element);
    if(!main.querySelector('.vt-article'))return;
    if(doc.kind==='theory')addTextLinks();
    if(match)findMatch();
    else if((!keep||keepOffset)&&state.positions[doc.path])window.scrollTo(0,Math.round(state.positions[doc.path]*(document.documentElement.scrollHeight-innerHeight)));
    keepOffset=false;
    updateOutline();
  }
  function dialog(title,html,kind=''){
    modal(title,'<div class="vt-dialog '+kind+'">'+html+'</div>');
  }
  function results(){
    const box=$('vt-results');
    if(!box)return;
    const q=query.trim();
    const found=q?data().search(q,memo):fromPaths(state.recent);
    const label=q?found.length+' matches':'Recently opened';
    box.innerHTML='<div class="vt-label">'+label+'</div>'+
      found.slice(0,limit).map(d=>item(d,subjects[d.s]+' · '+(d.kind==='source'?d.group:names[d.kind]),highlight(d.title,q),'vt-match')).join('')+
      (found.length>limit?btn('Show more','vt-more','','link'):'')+
      (!found.length?'<p class="muted">Try a shorter term or a subject name.</p>':'');
  }
  function search(){
    query='';limit=40;
    dialog('Search vault','<div class="searchbar">'+I('search',18)+
      '<input id="vt-query" type="search" maxlength="100" autocomplete="off" aria-label="Search vault" placeholder="Find a title, phrase or note"></div>'+
      '<div id="vt-results"></div>','vt-quick');
    results();
    $('vt-query').focus();
    if(!books)ensureBooks().then(results).catch(()=>toast('Reference text is unavailable'));
  }
  function write(){
    dialog('My note','<p class="muted">'+esc(doc.title)+'</p>'+
      '<textarea id="vt-memo" rows="7" maxlength="6000" aria-label="My note" placeholder="Write a summary or a question to revisit…">'+esc(memo(doc))+'</textarea>'+
      '<p class="fine muted">Link a file with [[its title]] or choose one below.</p>'+
      '<input type="search" id="vt-insert" placeholder="Find a file to link" aria-label="Find a file to link" maxlength="80">'+
      '<div id="vt-suggest"></div>'+btn('Save note','vt-save','tick','primary wide space'));
    $('vt-memo').focus();
  }
  function list(mode){
    const records=mode==='memos'?[...data().files.values()].filter(d=>memo(d)):fromPaths(state[mode]);
    const title={stars:'Starred',memos:'My notes',recent:'Recently opened'}[mode];
    const hint=mode==='memos'?'Use the pencil to add a note to any file.':'Use the star to keep a file here.';
    dialog(title,records.map(d=>item(d,mode==='memos'?memo(d).slice(0,130):subjects[d.s]+' · '+names[d.kind])).join('')||
      '<p class="muted">'+hint+'</p>');
  }
  function action(el,a,x){
    switch(a){
      case 'vt-search':search();break;
      case 'vt-more':limit+=40;results();break;
      case 'vt-list':list(x);break;
      case 'vt-panel':hidden=!hidden;keepOffset=true;render(true);break;
      case 'vt-focus':focus=!focus;keepOffset=true;render(true);break;
      case 'vt-files':
        dialog('Files',explorer(),'vt-browser');
        centerIn(dlg,dlg.querySelector('[aria-current]'));
        break;
      case 'vt-collapse':
        el.closest('.vt-explorer').querySelectorAll('details').forEach(d=>d.open=false);break;
      case 'vt-all':{
        const [,s,g]=x.split('-');
        expanded.add(x);
        const panel=el.closest('dialog')||el.closest('.vt-sidebar');
        const group=el.parentNode;
        group.innerHTML=data().folders[s].groups[g].list.map(listed).join('');
        centerIn(panel,group.querySelector('[aria-current]'));
        break;
      }
      case 'vt-outline':dialog('Outline',outline()+btn('Linked files','vt-graph','chain','link'));break;
      case 'vt-jump':{
        if(dlg.open)dlg.close();
        const target=$(x);
        if(x==='vt-start')window.scrollTo(0,0);
        else if(target){
          if(target.tagName==='DETAILS')target.open=true;
          target.scrollIntoView({block:'start'});
        }
        break;
      }
      case 'vt-graph':{
        const links=linked();
        dialog('Local graph',graph(links,true)+
          '<div class="vt-label">Linked files · '+links.length+'</div>'+
          links.map(d=>item(d,names[d.kind]+' · '+subjects[d.s])).join(''),'vt-large');
        break;
      }
      case 'vt-tabs':
        dialog('Open tabs',fromPaths(state.tabs).map(d=>'<div class="row">'+
          item(d,names[d.kind]+' · '+subjects[d.s])+
          tools('close','vt-close:'+d.path,'Close '+d.title)+'</div>').join(''));
        break;
      case 'vt-close':{
        const i=state.tabs.indexOf(x);
        if(i<0||state.tabs.length<2)break;
        state.tabs.splice(i,1);save();
        if(doc.path===x)go('vault/'+(state.tabs[i]||state.tabs[i-1]));
        else render(true);
        break;
      }
      case 'vt-star':{
        const index=state.stars.indexOf(doc.path);
        if(index>=0)state.stars.splice(index,1);else state.stars.unshift(doc.path);
        save();
        el.setAttribute('aria-pressed',String(index<0));
        el.title=el.ariaLabel=index<0?'Remove from starred':'Star this file';
        el.innerHTML=I('star',18,index<0);
        toast(index<0?'Added to starred':'Removed from starred');break;
      }
      case 'vt-write':write();break;
      case 'vt-insert':{
        const d=lookup(x),field=$('vt-memo');
        const text=data().resolve(d.title)===d?d.title:d.path;
        field.setRangeText('[['+text+']]',field.selectionStart,field.selectionEnd,'end');
        $('vt-suggest').innerHTML='';
        $('vt-insert').value='';
        field.focus();break;
      }
      case 'vt-save':{
        const v=$('vt-memo').value.trim(),lesson=doc.kind==='lesson';
        const notes=lesson?st.notes:state.memos,k=lesson?doc.i:doc.path;
        if(v)notes[k]=v;
        else delete notes[k];
        save();render(true);toast(v?'Note saved':'Note cleared');break;
      }
      case 'vt-retry':loadingError=false;render();break;
    }
  }
  document.addEventListener('input',e=>{
    if(view!=='vault')return;
    if(e.target.id==='vt-query'){query=e.target.value;limit=40;results()}
    if(e.target.id==='vt-insert'){
      const q=e.target.value.trim().toLowerCase();
      const choices=q?[...data().files.values()].filter(d=>d!==doc&&d.title.toLowerCase().includes(q)).slice(0,6):[];
      $('vt-suggest').innerHTML=choices.map(d=>'<button class="vt-item" data-do="vt-insert:'+d.path+'">'+
        I(icons[d.kind],15)+'<span>'+highlight(d.title,q)+'<small>'+esc(names[d.kind]+' · '+subjects[d.s])+'</small></span></button>').join('');
    }
  });
  document.addEventListener('click',e=>{
    if(view!=='vault')return;
    if(e.target.closest('.vt-match'))match=query.trim();
    const link=e.target.closest('a[href^="#vault/"]');
    if(link&&dlg.open)dlg.close();
  });
  document.addEventListener('keydown',e=>{
    if(view!=='vault')return;
    if(dlg.open){
      if(e.key==='Enter'&&e.target.id==='vt-query'){e.preventDefault();dlg.querySelector('.vt-match')?.click()}
      if(e.key==='ArrowDown'||e.key==='ArrowUp'){
        const matches=[$('vt-query'),...dlg.querySelectorAll('.vt-match')];
        const i=matches.indexOf(e.target);
        if(i>=0){e.preventDefault();matches[Math.max(0,Math.min(matches.length-1,i+(e.key==='ArrowDown'?1:-1)))].focus()}
      }
      return;
    }
    if(/INPUT|TEXTAREA|SELECT/.test(e.target.tagName))return;
    if(((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k')||e.key==='/'){e.preventDefault();search()}
    if(e.key==='Escape'&&focus){focus=false;keepOffset=true;render(true)}
  });
  window.addEventListener('pagehide',()=>{if(view==='vault')leave(false)});
  return {page,connect,leave,scroll,action,active,first};
})();

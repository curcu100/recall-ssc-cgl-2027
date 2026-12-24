// Each round is scored against its own snapshot. Later study links never earn credit.
const earlier=checks.filter(p=>!p.fresh);
const paperWarning=r=>r[2].startsWith('Key caution.');
const support=r=>paperWarning(r)?0:r[1].length?1:r[3].length?(r[3][0]>=616?3:2):0;
const testTotals=ps=>{
 const a=ps.flatMap(p=>p.rows),old=a.filter(r=>support(r)===1).length,now=a.filter(support).length;
 return {old,now,n:a.length,cautions:a.filter(paperWarning).length,near:a.filter(r=>r[4]?.near?.length).length}
};
const reviewed=earlier.flatMap((p,i)=>p.rows.flatMap((r,j)=>r[4]?[{p,i,r,j}]:[]));
const keyName={fact:'Fact',resolved:'Confirmed',maths:'Calculation',error:'Key issue',wording:'Wording',open:'Uncertain'};
const keyIssue=x=>['error','wording','open'].includes(x.kind);
const held=reviewed.filter(x=>keyIssue(x.r[4])).length;
const lessonButtons=ids=>[...new Set(ids)].map(i=>btn(esc(L[i].t),'go:lesson/'+i,'arrow','link')).join('');
function paperEntry(){
 return '<div class="space">'+row('Past paper coverage','Review the 72 questions and see the fresh shift results','go:papers','chart')+'</div>'
}
function newGroup(round){
 const ps=checks.filter(p=>p.fresh===round);
 if(!ps.length)return '';
 const {n,now,near}=testTotals(ps);
 const desc=round===1?'The 648 lessons were saved before opening these four shifts. Later lesson links show what changed after the test.':'These two shifts were opened after the follow-up lessons were saved. Only the lessons and worked examples available then count. Tap a shift to review missed facts.';
 return '<section class="section stack"><div class="box stack coverage"><div class="eyebrow">Round '+round+' · '+ps.length+' unseen shifts</div><div class="between wrap"><h2>'+now+' / '+n+' supported</h2><b class="pill">'+Math.round(100*now/n)+'%</b></div>'+bar(now,n)+'<b class="fine">'+near+' partial · '+(n-now-near)+' gaps</b><p class="fine muted">'+desc+'</p></div>'+
 ps.map(p=>row(esc(p.name),testTotals([p]).now+' of 25 supported','go:paper/'+checks.indexOf(p),'' )).join('')+'</section>'
}
function oldGroup(separate){
 const ps=earlier.filter(p=>!!p.separate===separate),{old,now,n}=testTotals(ps);
 return '<div class="section stack"><h3>'+(separate?'First five follow-up shifts':'Original 14 papers')+'</h3><p class="fine muted">'+old+' of '+n+' with 532 lessons. '+(separate?'43 / 125 before revising those shifts. ':'')+now+' of '+n+' after the first revisions, before the 72-question review.</p>'+
 ps.map(p=>{const s=testTotals([p]);return row(esc(p.name),s.old+' → '+s.now+' of 25 at that stage','go:paper/'+checks.indexOf(p),'')}).join('')+'</div>'
}
function papers(){
 const prev=testTotals(earlier);
 return before('Practice','go:practice')+title('Past paper coverage','SSC CGL · General Awareness · 25 questions per shift')+
 row('Review the 72 questions',(72-held)+' supported · '+held+' kept out of the score','go:review72','book')+
 newGroup(2)+newGroup(1)+
 '<details class="space"><summary>How the fresh checks work</summary><p class="fine">Each question was compared by hand with the saved lesson text, cues and examples. A lesson counts if it identifies one answer, including by eliminating the other options. A related fact alone earns zero. The glossary, reference library, web links and notes added after testing were excluded. All questions stay in the total.</p><p class="fine space">These are selected September 2025 Tier I papers. The marked options come from public copies and may be provisional. These counts describe lesson coverage on those shifts. They cannot predict your marks in 2027.</p></details>'+
 '<details class="space"><summary>Earlier results · 475 questions</summary><p class="fine space">The first 19 papers span the 2022–26 cycles. '+prev.now+' were supported before the latest review. Revisiting the same papers brought that to '+(prev.n-held)+' of '+prev.n+', including two calculations. This measures targeted revision on familiar questions. The fresh checks above are separate.</p>'+oldGroup(true)+oldGroup(false)+'</details>'
}
function reviewBody(x){
 return '<p class="fine">'+esc(x.text)+'</p>'+lessonButtons(x.ids)+(x.sources.length?'<div class="keyrefs"><small>Check online</small>'+x.sources.map(ext).join('')+'</div>':'')
}
function review72(){
 const kinds=k=>reviewed.filter(o=>o.r[4].kind===k).length;
 return before('Past paper coverage','go:papers')+title('The 72-question review','Open a question for the explanation, a lesson with a memory cue and sources.')+
 '<div class="box stack coverage"><h3>'+(72-held)+' supported after review</h3><p class="fine">'+kinds('fact')+' factual answers, '+kinds('resolved')+' resolved doubts and '+kinds('maths')+' worked calculations.</p><p class="fine">'+held+' excluded. '+kinds('error')+' have a faulty premise or key, '+kinds('wording')+' depend on wording and '+kinds('open')+' remain uncertain. Learn the reliable facts in the linked lessons.</p></div>'+
 '<div class="row wrap space reviewtabs">'+[['all','All 72'],['hold','Warnings · '+held],['resolved','Confirmed · '+kinds('resolved')],['open','Uncertain · '+kinds('open')]].map(([k,t])=>'<button data-do="reviewtype:'+k+'" class="secondary" aria-pressed="'+(k==='all')+'">'+t+'</button>').join('')+'</div>'+
 '<div class="stack space examlist">'+reviewed.map(({p,i,r,j},n)=>{
  const x=r[4];
  return '<details data-kind="'+x.kind+'" data-hold="'+keyIssue(x)+'"><summary><span>'+pad(n+1)+' · '+esc(r[0])+'</span><small class="pill '+(keyIssue(x)?'warm':'')+'">'+keyName[x.kind]+'</small></summary><p class="fine muted">'+esc(p.name)+' · GS '+(j+1)+'</p>'+reviewBody(x)+btn('See this paper','go:paper/'+i,'arrow','link')+'</details>'
 }).join('')+'</div>'
}
function filterReview(el){
 const k=el.dataset.do.split(':')[1];
 main.querySelectorAll('.reviewtabs button').forEach(b=>b.setAttribute('aria-pressed',String(b===el)));
 main.querySelectorAll('.examlist details').forEach(d=>d.hidden=!(k==='all'||k===d.dataset.kind||k==='hold'&&d.dataset.hold==='true'))
}
function paper(){
 const p=checks[arg];if(!p)return papers();
 const {old,now,n,near}=testTotals([p]);
 const subtitle=p.fresh?now+' supported · '+near+' partial · '+(n-now-near)+' gaps':'Earlier check · '+old+' → '+now+' of '+n+' before the 72-question review';
 return before('Past paper coverage','go:papers')+title(esc(p.name),subtitle)+
 '<div class="box stack"><p class="fine">'+esc(p.note)+'</p><a class="link" target="_blank" rel="noopener noreferrer" href="'+esc(p.url)+'">Open archived paper online '+I('link',15)+'</a></div>'+
 '<div class="row wrap space"><button class="secondary" data-do="filtergaps" aria-pressed="false">Show gaps only</button><small>GS order · Tap to expand</small></div><div class="stack space examlist">'+
 p.rows.map((r,j)=>{
  const v=support(r),x=r[4],study=x?.kind;
  const label=study?keyName[study]:p.fresh?(v?'Supported':x.near.length?'Partial':'Gap'):(v===1?'Original':v===2?'Added':v===3?'Follow-up':'Gap');
  let body=study?'<p class="fine muted">Earlier gap · reviewed</p>'+reviewBody(x):'<p class="fine">'+esc(r[2])+'</p>'+lessonButtons([...r[1],...r[3]]);
  if(p.fresh&&x.later.length)body+='<p class="fine"><b>Added after this test</b></p>'+lessonButtons(x.later);
  if(p.fresh&&x.tip)body+='<div class="keyrefs"><small>After the test · study note</small><p class="fine">'+esc(x.tip)+'</p>'+x.refs.map(ext).join('')+'</div>';
  if(p.fresh&&x.near.length)body+='<p class="fine muted">Partial match at test time</p>'+lessonButtons(x.near);
  return '<details data-pass="'+v+'"><summary><span>'+pad(j+1)+' · '+esc(r[0])+'</span><small class="pill '+(v||study&&!keyIssue(x)?'':'warm')+'">'+label+'</small></summary>'+body+'</details>'
 }).join('')+'</div><p class="fine muted space" id="noGaps" hidden>All questions here have lesson support.</p>'
}
function paperFilter(el){
 const on=el.getAttribute('aria-pressed')!=='true';el.setAttribute('aria-pressed',String(on));
 el.textContent=on?'Show all questions':'Show gaps only';
 main.querySelectorAll('.examlist details').forEach(d=>d.hidden=on&&d.dataset.pass!=='0');
 $('noGaps').hidden=!!main.querySelector('.examlist details:not([hidden])')
}

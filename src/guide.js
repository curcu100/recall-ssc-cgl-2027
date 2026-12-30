// Course navigation is independent of lesson IDs used in exported progress.
let chapterQuery='',guideOpen='',groupPick={},lastPart=0;
const countEntries=()=>guide.reduce((n,b)=>n+b[2].length,0);
const chapterLink=()=>row('Chapter finder',countEntries()+' entries from 8 books · Go to lessons','go:chapters/'+lastPart,'book');
const wordLink=()=>row('Explain a term',glossary.length+' definitions and all lesson facts','explain','bulb');
function afterLesson(i){
 const arr=subjectIds[L[i].s];return arr[arr.indexOf(i)+1]
}
function subjectList(s){
 const a=subjectIds[s],groups=[...new Set(a.map(i=>L[i].g))];
 const next=a.find(i=>!st.finished[i]);
 const current=groupPick[s]??L[next]?.g??groups[0];
 return '<div class="stack">'+groups.map(g=>{
   const members=a.filter(i=>L[i].g===g),done=members.filter(i=>st.finished[i]).length;
   return '<details class="fold topic-group" '+(g===current?'open':'')+'>'+
     '<summary><span class="grow">'+esc(g)+'</span><small>'+done+' / '+members.length+'</small></summary>'+
     '<div class="box flat-list">'+members.map((i,j)=>lrow(i,L[i].t,'',j+1)).join('')+'</div></details>';
 }).join('')+'</div>';
}
function plain(s){return s.normalize('NFKD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/['’]/g,'').replace(/[^a-z0-9]+/g,' ').trim()}
function chapters(){
 lastPart=guide[arg]?arg:0;
 const picker=guide.map(([b,t,items],p)=>'<option value="'+p+'" '+(p===lastPart&&!plain(chapterQuery)?'selected':'')+'>'+(b?'Notes · ':'Theory · ')+esc(t)+' ('+items.length+')</option>');
 let n=guide.filter(p=>!p[0]).length;
 return before('Study library','go:subjects/library')+title('Chapter finder','Browse a book or search across all '+countEntries()+' entries. Tap a heading to see the lessons that teach it.')+
 '<div class="stack"><input type="search" id="chapterFind" maxlength="85" value="'+esc(chapterQuery)+'" placeholder="Search chapters and lessons" aria-label="Search all chapters"><select id="chapterPart" aria-label="Choose a book or section"><option disabled value="-1" '+(plain(chapterQuery)?'selected':'')+'>All books · Search results</option><optgroup label="GS Theory 2026–27">'+picker.slice(0,n).join('')+'</optgroup><optgroup label="Subject notes">'+picker.slice(n).join('')+'</optgroup></select></div><div id="chapterResults" class="section">'+chapterList()+'</div>'
}
function chapterList(){
 const q=plain(chapterQuery),parts=q.split(' ');let total=0;
 let out=guide.map(([b,t,items],p)=>{
  if(!q&&p!==lastPart)return '';
  let content=items.map(([name,nums],j)=>{
   let blob=plain([t,name,...nums.map(i=>L[i].t)].join(' '));
   if(q&&!parts.every(v=>blob.includes(v)))return '';
   total++;
   let done=nums.filter(i=>st.finished[i]).length,ref=p+'-'+j;
   return '<details class="topic" data-topic="'+ref+'" '+(guideOpen===ref?'open':'')+'><summary><span class="accent">'+pad(j+1)+' &nbsp;</span>'+esc(name)+'<small>'+(done===nums.length?'Completed':(done?done+' of ':'')+nums.length+' lesson'+(nums.length>1?'s':'')+(done?' completed':''))+'</small></summary><div class="stack">'+btn('Chapter mind map','go:map/chapter/'+ref,'mind','secondary wide')+nums.map(i=>lrow(i,L[i].t,subjects[L[i].s]+' · '+L[i].f.length+' facts'+(st.finished[i]?' · Completed':''))).join('')+'</div></details>'
  }).join('');
  return content?'<h3 class="subhead">'+(b?'Notes':'Theory')+' · '+esc(t)+'</h3><div class="stack topics">'+content+'</div>':''
 }).join('');
 return (q?'<p class="muted fine">'+total+' matching entries · Choose a book to reset.</p>':'')+(out||'<div class="space">'+row('Search lesson facts','Try the full lesson text','searchchapter','search')+'</div>')
}
function linkedPage(book,page){
 let matches=[];
 for(let i of ids){
  let span=Infinity;
  for(let ref of L[i].r.split(' ')){
   if(!ref.startsWith(book+':'))continue;
   let [a,b=a]=ref.split(':')[1].split('-').map(Number);
   if(a<=page&&page<=b)span=Math.min(span,b-a)
  }
  if(Number.isFinite(span))matches.push([i,span]);
 }
 if(!matches.length)return '';
 matches.sort((x,y)=>x[1]-y[1]);
 return '<details class="space"><summary>Lessons citing this page ('+matches.length+')</summary><div class="stack">'+matches.map(([i])=>lrow(i)).join('')+'</div></details>'
}
function relatedLessons(i){
 let scores=new Map();
 for(let [b,t,items] of guide)for(let [n,nums] of items)if(nums.includes(i))for(let id of nums)if(id!==i)scores.set(id,(scores.get(id)||0)+1/nums.length);
 let picks=[...scores.keys()].sort((a,b)=>scores.get(b)-scores.get(a)).slice(0,5);
 return picks.length?'<details><summary>Related lessons</summary><div class="stack">'+picks.map(id=>lrow(id)).join('')+'</div></details>':''
}
const words=glossary.map(([title,meaning],idx)=>{
 const terms=title.split('~');return {idx,label:terms[0],terms:terms.map(plain),meaning}
});
const lookupFacts=lessons.flatMap((l,i)=>l.f.map(([a,c,e])=>({i,a,c,e,A:plain(a),C:plain(c)})));
const commonWords=new Set(['current','power','work','cell','cells','density','interest','resistance','bond','bonds','credit','bills','bill','assembly','draft','drafted','succession','deposition','deposits','pressure','ad','bc','gi','ce','vector','provision','provisions','reduction','appeal','orbit','articles','article']);
function termsIn(s){
 let line=' '+plain(s)+' ';
 return words.filter(w=>w.terms.some(t=>!commonWords.has(t)&&line.includes(' '+t+' ')))
}
function questionContext(k){
 const given=L[all[k].i]?.given;
 return given?'<p class="scenario">'+esc(given)+'</p>':''
}
function applyExample(i){
 if(!examples[i])return '';
 const [q,a]=examples[i];
 return '<section class="reason"><div class="eyebrow">'+I('bulb',17)+'Think it through</div><p>'+esc(q)+'</p><details><summary>Show explanation</summary><p>'+esc(a)+'</p></details></section>'
}
function lessonHelp(i){
 let picks=termsIn(L[i].intro).slice(0,3);
 return '<div class="helpRow row wrap">'+btn('Explain a term','explain:'+i,'bulb','link')+picks.map(w=>'<button class="definition" data-do="term:'+i+':'+w.idx+'">'+esc(w.label)+'</button>').join('')+'</div>'
}
function explain(i,idx){
 let inLesson=Number.isInteger(i)&&!!L[i],q=words[idx]?.label||'';
 modal('Explain a term','<input type="search" aria-label="Find a term or fact" id="wordFind" placeholder="Try quorum, GVA, Article 32…" maxlength="90" value="'+esc(q)+'"><div id="wordResults" class="words" data-from="'+(inLesson?i:'')+'"></div>');
 wordResults(q,inLesson?i:-1);
}
function wordResults(query,i){
 let v=plain(query),scope=L[i],a=[],f=[];
 if(!v){
  a=scope?termsIn([scope.intro,scope.t,...scope.f.flat()].join(' ')):words.slice().sort((x,y)=>x.label.localeCompare(y.label));
  if(scope)f=lookupFacts.filter(y=>y.i===i);
 }else{
  const rank=s=>s===v?0:s.startsWith(v)?1:(' '+s+' ').includes(' '+v+' ')?2:s.includes(v)?3:9;
  a=words.map(w=>[Math.min(...w.terms.map(rank)),w]).filter(([n])=>n<9).sort((x,y)=>x[0]-y[0]).map(p=>p[1]);
  f=lookupFacts.map(y=>[Math.min(rank(y.A),rank(y.C)+1),y]).filter(([n])=>n<9).sort((x,y)=>x[0]-y[0]||Number(y[1].i===i)-Number(x[1].i===i)).map(p=>p[1]);
 }
 function card(head,body,from=''){return '<div class="word"><b>'+esc(head)+'</b><p>'+esc(body)+'</p>'+from+'</div>'}
 $('wordResults').innerHTML='<p class="fine muted">'+(v?(a.length+f.length?'Matching terms and facts':'Try a shorter phrase or an alternate spelling.'):scope?'From this lesson · Search across all subjects above.':'Offline glossary · Search also includes all lesson facts.')+'</p>'+
 a.slice(0,v?6:a.length).map(w=>card(w.label,w.meaning)).join('')+
 f.slice(0,20).map(y=>card(y.a,y.c+(y.e?' — '+y.e:''),i===y.i?'': '<small>'+esc(L[y.i].t)+'</small>')).join('')+
 (v&&(a.length>6||f.length>20)?'<p class="muted fine">Showing closest matches. Add a word to narrow the list.</p>':'');
}
document.addEventListener('change',ev=>{
 if(ev.target.id==='chapterPart'){chapterQuery='';guideOpen='';lastPart=+ev.target.value;go('chapters/'+lastPart)}
});
document.addEventListener('input',ev=>{
 if(ev.target.id==='chapterFind'){chapterQuery=ev.target.value;guideOpen='';$('chapterPart').value=plain(chapterQuery)?'-1':String(lastPart);$('chapterResults').innerHTML=chapterList()}
 if(ev.target.id==='wordFind')wordResults(ev.target.value,Number($('wordResults').dataset.from||-1))
});
document.addEventListener('toggle',ev=>{
 if(ev.target.matches?.('details.topic-group')&&ev.target.open&&view==='subject'){
  groupPick[arg]=ev.target.querySelector('summary .grow').textContent;
 }
 if(ev.target.matches?.('details.topic')){
  if(ev.target.open)guideOpen=ev.target.dataset.topic;
  else if(guideOpen===ev.target.dataset.topic)guideOpen='';
 }
},true);

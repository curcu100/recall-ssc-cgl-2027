// The order below is independent of permanent lesson and card IDs.
const starts=[0,1,2,4,7,8,9,10,56,57,63,70,79,80,81,83,94,95,112,115,21,23,125,129];
const pathParts=[
 ['Start with the basics','Build a base in the Constitution, the Earth, the economy, science and culture. In each lesson, read the opening idea, say the memory cue aloud and try the quiz.',()=>false],
 ['Rights & government','Learn who decides, which article applies and what happens next. Practise the difference between the two Houses.',l=>l.s===0],
 ['India & the world','Sketch the mountains, rivers and coasts from memory. Place a crop, port or dam on the same sketch as you learn it.',l=>l.s===2],
 ['Money & the economy','Follow a rupee from a household to a firm, a bank and the government. Work out the numerical examples before revealing the answer.',l=>l.s===3],
 ['Ancient India','Build a timeline from stone tools to regional kingdoms. Recall one site, text or inscription for each period.',l=>l.g.startsWith('Ancient India')],
 ['Medieval India','Put dynasties in order. Pair a ruler with a policy, building or battle, then recall it in reverse.',l=>l.g.startsWith('Medieval India')],
 ['Modern India','Trace the shift from trade to Company rule and freedom. For each movement ask what triggered it, who led it and what changed.',l=>l.g.startsWith('Modern India')],
 ['Physics & chemistry','Picture the process first. Then recall the law, its unit and one use. Work through each calculation without a calculator.',l=>l.s===4&&!l.g.startsWith('Biology')],
 ['Life & the environment','Trace one process at a time, from digestion to a food chain. Pair protected areas with their states and species.',l=>l.s===6||l.g.startsWith('Biology')],
 ['Arts & culture','Locate each art form on an Indian map. Add the artist, the instrument or one visual clue.',l=>l.g.startsWith('Arts and culture')],
 ['Sports, books & general knowledge','Recall each pair both ways. Separate a player from a trophy, a writer from a translator and a scheme from its ministry.',l=>l.s===5],
 ['Current affairs & final review','Study dated events. Add new events to your notebook each week, then take a timed mixed test and review your mistakes.',l=>l.s===7]
];
let stages,planOrder;
function preparePath(){
 let used=new Set(starts);
 stages=pathParts.map(([name,why,take],p)=>{
  const a=p?ids.filter(i=>!used.has(i)&&take(L[i])):starts;
  a.forEach(i=>used.add(i));
  return {name,why,a,p}
 });
 planOrder=stages.flatMap(t=>t.a);
}
function resultOf(p){
 const r=st.checkpoints?.[p];
 return Array.isArray(r)&&r.length===2&&Number.isInteger(r[0])&&r[0]>=0&&r[0]<=r[1]&&r[1]===15?r:null
}
function courseStatus(){
 const pending=planOrder.filter(i=>!st.finished[i]),next=pending[0];
 const stage=stages.find(x=>x.a.includes(next))||stages[stages.length-1];
 const checkpoint=stages.find(x=>!resultOf(x.p)&&x.a.every(i=>st.finished[i]));
 const count=planOrder.length-pending.length;
 const now=st.activity[day()]||[0,0,0],todo=st.goals.map((n,j)=>Math.max(0,n-now[j]));
 return {pending,next,stage,checkpoint,count,now,todo}
}
function pathAction(c=courseStatus()){
 const {next:i,todo,stage,checkpoint}=c,q=st.sessions.quiz,f=st.sessions.cards;
 if(q)return ['Resume quiz',q.title,(q.items.length-Object.keys(q.answers).length)+' left · '+q.items.length+' questions','go:quiz','Practice'];
 if(f)return ['Resume review',f.title,(f.keys.length-f.at)+' cards left','go:cards','Revision'];
 if(todo[2]&&due().length)return ['Review cards','Recall before reading',Math.min(30,todo[2],due().length)+' due · Flip, then rate','pathcards','Revision'];
 if(checkpoint)return ['Take checkpoint',checkpoint.name,'15 questions · Stage '+(checkpoint.p+1),'checkpoint:'+checkpoint.p,'Stage review'];
 if(i!=null&&todo[0])return [st.marks[i]?'Continue lesson':'Start lesson',L[i].t,minutes(i)+' min · '+L[i].f.length+' key facts','go:lesson/'+i,subjects[L[i].s]];
 if(i==null&&!st.logs.some(z=>z.tier&&z.date===day())){
  const tier=st.logs.find(z=>z.tier)?.tier===1?2:1;
  return ['Start timed test','Tier '+(tier===1?'I':'II')+' · Mixed GS','25 questions · '+(tier===1?15:20)+' minutes','timed:'+tier,'Exam practice']
 }
 if(todo[1]&&c.count)return ['Start quiz','Check today’s learning',Math.min(todo[1],20,studiedKeys().length)+' questions · Covered topics','pathquiz','Practice'];
 if(todo[2]&&c.count)return ['Start recall','Recall without looking',Math.min(todo[2],30,studiedKeys().length)+' cards · Covered topics','pathcards','Flashcards'];
 return [i==null?'Review progress':'Preview next day','Daily goals met',i==null?'All stages complete':'Next up · '+stage.name,i==null?'go:revision':'go:roadmap','Well done']
}
function studiedKeys(){return pool.filter(k=>st.finished[all[k].i])}
function studySelection(keys,n){
 let fresh=[],old=[],wrong=[];
 for(let k of keys){if(st.errors[k])wrong.push(k);else if(st.finished[all[k].i]===day())fresh.push(k);else old.push(k)}
 return [...shuffle(wrong),...shuffle(fresh),...shuffle(old)].slice(0,n)
}
function pathCards(){
 if(st.sessions.cards){go('cards');return}
 let n=Math.min(30,courseStatus().todo[2]||st.goals[2]),d=due();
 let keys=d.length?d.sort((a,b)=>Number(!!st.errors[b])-Number(!!st.errors[a])).slice(0,n):studySelection(studiedKeys(),n);
 if(!keys.length){go('today');return}
 st.sessions.cards={title:d.length?'Review due cards':'Recall from your lessons',keys,at:0,open:false,again:0,path:true};save();go('cards')
}
function pathQuiz(){
 if(st.sessions.quiz){go('quiz');return}
 let a=studySelection(studiedKeys(),Math.min(20,courseStatus().todo[1]||st.goals[1]));
 if(!a.length){go('today');return}
 run(shuffle(a),'Daily practice')
}
function testStage(p,force=false){
 let x=stages[p];if(!x)return;
 if(st.sessions.quiz&&!force){confirmBox('Start the checkpoint?','This closes the quiz still in progress. Already marked answers stay in your activity.',()=>testStage(p,true));return}
 let groups=shuffle(x.a).map(i=>shuffle(packs[i])),keys=[];
 while(keys.length<15&&groups.length){
  let g=groups.shift();keys.push(g.pop());if(g.length)groups.push(g);
 }
 run(keys,'Stage '+(p+1)+' · '+x.name,0,'both',true);
 st.sessions.quiz.checkpoint=p;save()
}
function recordStage(z,right){
 if(!Number.isInteger(z.checkpoint)||!stages[z.checkpoint]||z.items.length!==15)return;
 const p=z.checkpoint;
 if(!st.checkpoints||typeof st.checkpoints!=='object'||Array.isArray(st.checkpoints))st.checkpoints={};
 const old=resultOf(p);
 if(!old||old[0]<right)st.checkpoints[p]=[right,15]
}
function pathResult(z){
 if(!Number.isInteger(z.checkpoint))return '';
 return '<div class="tip fine">'+(z.right>=12?'At least 80%. Review any misses and continue.':'Read each missed explanation. Retry the missed questions, then retake this stage from Roadmap when ready.')+'</div>';
}
function planLink(label='What’s next?'){return btn(label,'go:today','arrow','secondary')}
function stageOf(i){return stages.find(x=>x.a.includes(i))}
function planRun(c){
 let [label,name,d,act,eyebrow]=pathAction(c);
 return '<section class="hero">'+getArt()+'<div><div class="eyebrow">'+I('book',16)+esc(eyebrow)+'</div><h2 class="'+(name.length>30?'long':'')+'">'+esc(name)+'</h2><div class="row meta">'+I('clock',16)+esc(d)+'</div>'+btn(label,act,'arrow')+'</div></section>'
}
function dayChecklist(c){
 let [l,q,f]=c.todo,ds=due().length;
 const steps=[
  ['Learn',l&&c.pending.length?Math.min(l,c.pending.length)+' lesson'+(Math.min(l,c.pending.length)===1?'':'s')+' left':'Done',l&&c.pending.length?'go:lesson/'+c.next:'go:roadmap',l===0||!c.pending.length],
  ['Practise',q?q+' questions left':'Done',c.count||st.sessions.quiz?'pathquiz':'needlesson',!q],
  ['Recall',f?Math.min(f,ds||f)+(ds?' due cards':' flashcards'):'Done',ds||c.count||st.sessions.cards?'pathcards':'needlesson',!f]
 ];
 if(ds&&f)steps.unshift(steps.pop());
 const doneCount=steps.filter(s=>s[3]).length;
 const pct=Math.round((doneCount/3)*100);
 const ring='<span class="progress-ring-wrapper" title="'+doneCount+' of 3 goals done"><progress value="'+pct+'" max="100" aria-label="Daily checklist progress" aria-valuetext="'+doneCount+' of 3 done" class="progress-ring" style="--value:'+pct+'"></progress><span class="progress-ring-content tnum" aria-hidden="true">'+doneCount+'/3</span></span>';
 return '<section class="box steps"><div class="between"><div class="row" style="gap:10px">'+ring+'<div><h3>Daily checklist</h3><small>'+doneCount+' of 3 complete</small></div></div>'+icon('settings','goals','Change study pace')+'</div><div class="steps-list">'+steps.map(([t,d,a,done],i)=>'<button class="row step" data-do="'+a+'"><span class="stepnum '+(done?'yes':'')+'">'+(done?I('tick',15):i+1)+'</span><span class="grow">'+t+'</span><small>'+d+'</small>'+I('right',14)+'</button>').join('')+'</div></section>'
}
function mapPreview(c){
 let x=c.checkpoint||c.stage,a=x.a.filter(i=>st.finished[i]).length,done=!c.pending.length&&!c.checkpoint;
 let upcoming=c.pending.slice(0,Math.min(4,c.todo[0]||st.goals[0]));
 return '<section class="box preview"><div class="between"><div class="eyebrow">Stage '+pad(x.p+1)+' of '+stages.length+'</div>'+btn('Roadmap','go:roadmap','arrow','link')+'</div><h2>'+x.name+'</h2><p class="muted fine">'+a+' of '+x.a.length+' lessons complete</p>'+bar(a,x.a.length)+
 '<p class="pathwhy">'+(done?'Keep revising missed questions and use the timed tests. Update your current affairs notebook every week.':x.why)+'</p>'+
 (c.checkpoint?btn('Stage checkpoint','checkpoint:'+x.p,'practice','secondary wide'):upcoming.length?'<div class="upnext"><div class="eyebrow">'+(c.todo[0]?'Next lessons':'Next study day')+'</div>'+upcoming.map(i=>'<button class="between" data-do="go:lesson/'+i+'"><span class="grow">'+esc(L[i].t)+'</span><small>'+minutes(i)+' min</small>'+I('right',15)+'</button>').join('')+'</div>':btn('Practise mistakes','mistakes','again','secondary wide'))+'</section>'
}
function today(){
 const c=courseStatus(),todayName=new Date().toLocaleDateString('en-IN',{weekday:'short',day:'numeric',month:'short'});
 const packs=(typeof deepNotes==='object'&&deepNotes)?Object.values(deepNotes):[];return installBanner()+'<div class="between topline"><h1>Today’s plan</h1><div class="row date">'+(streak()?'<span class="pill warm">'+I('fire',14)+streak()+'d</span>':'')+I('cal',15)+todayName+'</div></div><div class="dash">'+planRun(c)+dayChecklist(c)+mapPreview(c)+'<section class="stack" style="align-self:start"><div class="box quizbox" id="qd">'+dailyBox()+'</div>'+noteShelf(packs)+'</section></div>'
}
function describePace(c){
 const days=Math.ceil(c.pending.length/st.goals[0]);
 return days?'At '+st.goals[0]+' new lesson'+(st.goals[0]===1?'':'s')+' a day, allow about '+days+' more study day'+(days===1?'':'s')+', plus revision. Miss a day? Continue where you stopped.':'You have covered all the lessons. Revisit hard topics, take timed tests and practise official past papers.';
}
function nextWeek(c){
 let offset=0,days=[],first=Math.min(c.todo[0],c.pending.length);
 for(let j=0;j<7&&offset<c.pending.length;j++){
  const a=c.pending.slice(offset,offset+(j===0&&first?first:st.goals[0]));
  offset+=a.length;
  const label=first&&!j?'Today':j===(first?1:0)?'Next study day':'Study day '+(j+1);
  const topics=[...new Set(a.map(i=>L[i].g))].join(' · ');
  const checkpoints=stages.filter(x=>!resultOf(x.p)&&a.includes(x.a.filter(i=>!st.finished[i]).at(-1)));
  days.push('<details class="studyDay" '+(j?'':'open')+'><summary>'+label+' · '+a.length+' lesson'+(a.length===1?'':'s')+'<small>'+esc(topics)+'</small></summary><div class="upnext">'+a.map(i=>'<button class="between" data-do="go:lesson/'+i+'"><span class="grow">'+esc(L[i].t)+'</span><small>'+minutes(i)+' min</small>'+I('right',15)+'</button>').join('')+'</div>'+checkpoints.map(x=>'<p class="fine muted">After '+esc(L[x.a.filter(i=>!st.finished[i]).at(-1)].t)+', take the Stage '+(x.p+1)+' checkpoint.</p>').join('')+'</details>')
 }
 if(!days.length)return '';
 const n=days.length;
 return '<details class="space schedule" '+(!first&&!c.checkpoint?'open':'')+'><summary>'+(n===1?(first?'Today’s lessons':'Next study day'):'Your next '+n+' study days')+'</summary><p class="fine muted">This list updates as you finish lessons. Use Today for quizzes and reviews too.</p>'+days.join('')+'<p class="fine">Once this week, redo wrong answers and add new current affairs. Keep the date and source with each fact.</p><div class="row wrap">'+btn('Review mistakes','mistakes','again','link')+btn('Add news','go:notebook','note','link')+'</div></details>'
}
function roadmap(){
 let c=courseStatus(),[label,name,,act]=pathAction(c),active=(c.checkpoint||c.stage).p;
 return title('Study roadmap','Start on Today and follow the main action button. Lessons you finish anywhere count here.')+
 '<section class="box overview"><div class="between"><h3>'+c.count+' of '+L.length+' lessons</h3>'+btn('Edit pace','goals','settings','link')+'</div>'+bar(c.count,L.length)+'<p class="muted fine">'+describePace(c)+'</p><div class="row wrap"><button class="primary" data-do="'+(act==='go:roadmap'?'go:today':act)+'">'+(act==='go:roadmap'?'Today':label)+I('arrow',17)+'</button><b class="grow">'+esc(name)+'</b></div></section>'+
 '<details class="space routine"><summary>How to study each day</summary><ol><li>All 12 stages work without the reference library. Begin on Today. Finish any open quiz or flashcards, then review cards that are due.</li><li>Read the suggested lesson line by line. Cover the answer, say it aloud and check the memory cue.</li><li>Tap Complete &amp; take quiz. Read the explanations and retry the misses. Quiz answers count towards your daily goal.</li><li>Return to Today after each task. Stop at Daily goals met. Extra study is optional.</li><li>After every stage, take its 15-question checkpoint. Aim for 12 correct. If you fall short, practise mistakes and try again.</li><li>Once a week, revise your errors, solve past SSC questions and add dated news to your notebook. During the final month, prioritise timed practice and weak topics.</li></ol>'+btn('Current affairs notebook','go:notebook','note','secondary wide')+'</details>'+
 nextWeek(c)+'<div class="pathway">'+stages.map(x=>{
  const n=x.a.filter(i=>st.finished[i]).length,p=x.p,r=resultOf(p),first=x.a.find(i=>!st.finished[i]),complete=n===x.a.length&&r;
  return '<div class="stop '+(complete?'passed':p===active?'currentstop':'')+'"><div class="pin">'+(complete?I('tick',18):pad(p+1))+'</div><details '+(p===active&&!complete?'open':'')+'><summary><span class="grow">'+(p===active&&!complete?'<span class="eyebrow">Current stage</span>':'')+'<b>'+x.name+'</b><small>'+n+' / '+x.a.length+' lessons'+(r?' · Best '+r[0]+'/15':'')+'</small></span>'+I('right',17)+'</summary>'+bar(n,x.a.length)+'<p class="pathwhy">'+x.why+'</p>'+
  (first!=null?btn((st.marks[first]?'Continue':'Start')+' · '+esc(L[first].t),'go:lesson/'+first,'arrow','secondary wide'):btn(r?'Retake checkpoint':'Take checkpoint','checkpoint:'+p,'practice','primary wide'))+
  '<details class="stageList"><summary>See all '+x.a.length+' lessons</summary><div class="stack">'+x.a.map(i=>lrow(i,L[i].t,subjects[L[i].s]+' · '+minutes(i)+' min'+(st.finished[i]?' · Done':''))).join('')+'</div></details></details></div>'
 }).join('')+'<div class="stop"><div class="pin">'+I('goal',18)+'</div><section class="box"><h3>Timed practice</h3><p class="pathwhy">Alternate Tier I and Tier II practice. Review every error before the next test. Check the official 2027 notice when available.</p>'+btn('Open practice','go:practice','arrow','secondary wide')+'</section></div></div>'
}
function memoryCue(i){
 const h=L[i].hint;
 return h?'<div class="memo"><span class="eyebrow">'+I('bolt',16)+'Memory cue</span><p>'+esc(h)+'</p></div>':''
}

// The order below is independent of permanent lesson and card IDs.
const starts=[0,1,2,4,7,8,9,10,56,57,63,70,79,80,81,83,94,95,112,115,21,23,125,129];
const pathParts=[
 ['Foundations','Start with short lessons across subjects. Explain the opening idea in your own words, use Study aids for a hint, then test yourself.',()=>false],
 ['Indian Polity','Learn who decides, which article applies and what happens next. Practise the difference between the two Houses.',l=>l.s===0],
 ['Indian and world geography','Sketch the mountains, rivers and coasts from memory. Place a crop, port or dam on the same sketch as you learn it.',l=>l.s===2],
 ['Economics','Follow a rupee from a household to a firm, a bank and the government. Work out the numerical examples before revealing the answer.',l=>l.s===3],
 ['Ancient India','Build a timeline from stone tools to regional kingdoms. Recall one site, text or inscription for each period.',l=>l.g.startsWith('Ancient India')],
 ['Medieval India','Put dynasties in order. Pair a ruler with a policy, building or battle, then recall it in reverse.',l=>l.g.startsWith('Medieval India')],
 ['Modern India','Trace the shift from trade to Company rule and freedom. For each movement ask what triggered it, who led it and what changed.',l=>l.g.startsWith('Modern India')],
 ['Physics & chemistry','Picture the process first. Then recall the law, its unit and one use. Work through each calculation without a calculator.',l=>l.s===4&&!l.g.startsWith('Biology')],
 ['Life & the environment','Trace one process at a time, from digestion to a food chain. Pair protected areas with their states and species.',l=>l.s===6||l.g.startsWith('Biology')],
 ['Arts & culture','Locate each art form on an Indian map. Add the artist, the instrument or one visual clue.',l=>l.g.startsWith('Arts and culture')],
 ['Sports, books & static GK','Recall each pair both ways. Separate a player from a trophy, a writer from a translator and a scheme from its ministry.',l=>l.s===5],
 ['Current affairs & final review','Study dated events. Add new events to your notebook each week, then take a timed mixed test and review your mistakes.',l=>l.s===7]
];
let stages,planOrder,course;
function preparePath(){
 let used=new Set(starts);
 stages=pathParts.map(([name,why,take],p)=>{
  const a=p?ids.filter(i=>!used.has(i)&&take(L[i])):starts;
  a.forEach(i=>used.add(i));
  return {name,why,a,p}
 });
 planOrder=stages.flatMap(t=>t.a);
 course=prepareUnits();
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
function suggestedLesson(c){
 return st.marks[st.last]&&c.pending.includes(st.last)?st.last:c.next;
}
function pathAction(c=courseStatus()){
 const i=suggestedLesson(c),{todo,stage,checkpoint}=c,q=st.sessions.quiz,f=st.sessions.cards;
 if(q)return ['Resume quiz',q.title,(q.items.length-Object.keys(q.answers).length)+' left · '+q.items.length+' questions','go:quiz','Practice'];
 if(f)return ['Resume review',f.title,flashcards.remaining(f),'go:cards','Revision'];
 if(st.sessions.articles){
  const a=st.sessions.articles;
  return ['Resume articles','Constitution articles',flashcards.remaining(a),'go:cards/articles','Indian Polity']
 }
 if(todo[2]&&due().length)return ['Review cards','Review due cards',Math.min(30,todo[2],due().length)+' due · Flip, then rate','pathcards','Revision'];
 const dueArticles=todo[2]&&flashcards.articleDue().length;
 if(dueArticles)return ['Review articles','Constitution articles',dueArticles+' due today','go:articles','Indian Polity'];
 if(checkpoint)return ['Take checkpoint',checkpoint.name,'15 questions · Stage '+(checkpoint.p+1),'checkpoint:'+checkpoint.p,'Stage review'];
 if(i!=null&&todo[0])return [st.marks[i]?'Continue lesson':'Start lesson',L[i].t,minutes(i)+' min · '+L[i].f.length+' key facts','go:lesson/'+i,subjects[L[i].s]];
 if(i==null&&!st.logs.some(z=>z.tier&&z.date===day())){
  const tier=st.logs.find(z=>z.tier)?.tier===1?2:1;
  return ['Start timed test','Tier '+(tier===1?'I':'II')+' · Mixed GS','25 questions · '+(tier===1?15:20)+' minutes','timed:'+tier,'Exam practice']
 }
 if(todo[1]&&c.count)return ['Start quiz','Check today’s learning',Math.min(todo[1],20,studiedKeys().length)+' questions · Covered topics','pathquiz','Practice'];
 if(todo[2]&&c.count)return ['Start recall','Recall without looking',Math.min(todo[2],30,studiedKeys().length)+' cards · Covered topics','pathcards','Flashcards'];
 return [i==null?'Review progress':'Preview next day','Daily goals met',i==null?'All stages complete':'Next up · '+stage.name,i==null?'go:progress':'go:roadmap','Well done']
}
function studiedKeys(){return pool.filter(k=>st.finished[all[k].i])}
function studySelection(keys,n){
 let fresh=[],old=[],wrong=[];
 for(let k of keys){if(st.errors[k])wrong.push(k);else if(st.finished[all[k].i]===day())fresh.push(k);else old.push(k)}
 return [...shuffle(wrong),...shuffle(fresh),...shuffle(old)].slice(0,n)
}
function pathCards(){
 if(st.sessions.cards){go('cards');return}
 if(st.sessions.articles){go('cards/articles');return}
 if(!due().length&&flashcards.articleDue().length){go('articles');return}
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
 const unit=course.byLesson.get(z.unitId??z.lesson);
 if(unit){
  const complete=unit.lessons.every(i=>st.finished[i]);
  return '<div class="tip fine">'+(complete&&z.lesson!=null?'All lessons in this unit are complete. Try the unit quiz and flashcards.':'Review this unit’s maps and readings to check your answers.')+
    btn('Back to study unit','go:roadmap/unit/'+unit.id,'arrow','link')+'</div>';
 }
 if(!Number.isInteger(z.checkpoint))return '';
 return '<div class="tip fine">'+(z.right>=12?'Target reached. Review any misses and continue.':'Read the explanations and retry missed questions. Retake the checkpoint when you can explain the mistakes.')+
   btn('Back to stage '+(z.checkpoint+1),'go:roadmap/stages/'+z.checkpoint,'arrow','link')+'</div>';
}
function planLink(label='What’s next?'){return btn(label,'go:today','arrow','secondary')}
function stageOf(i){return stages.find(x=>x.a.includes(i))}
function planRun(c){
 const [label,name,meta,act,topic]=pathAction(c);
 return '<section class="hero">'+summitArt+
   '<div class="hero-copy"><div class="stamp">'+I('book',16)+esc(topic)+'</div>'+
   '<h2 class="'+(name.length>30?'long':'')+'">'+esc(name)+'</h2>'+
   '<div class="row meta">'+I('clock',15)+esc(meta)+'</div>'+
   btn(label,act,'arrow','primary')+'</div></section>';
}
function dayOffsetKey(off){
 const d=new Date();d.setHours(12,0,0,0);d.setDate(d.getDate()+off);
 return [d.getFullYear(),pad(d.getMonth()+1),pad(d.getDate())].join('-');
}
function dayChecklist(c){
 const ds=due().length;
 const goals=[
  ['Lessons','book',c.next==null?'go:roadmap':'go:lesson/'+suggestedLesson(c)],
  ['Questions','practice',c.count||st.sessions.quiz?'pathquiz':'go:practice'],
  ['Flashcards','rev',ds||c.count||st.sessions.cards||st.sessions.articles||flashcards.articleDue().length?'pathcards':'go:revision']
 ];
 return '<section class="goals"><div class="between"><h2>Daily goals</h2>'+icon('edit','goals','Edit daily goals')+'</div>'+
   '<div class="goal-list">'+goals.map(([label,ic,act],j)=>{
     const value=c.now[j],target=st.goals[j],met=value>=target;
     return '<button type="button" class="daily-goal" data-do="'+act+'"><span class="sq">'+I(met?'tick':ic,19)+'</span>'+
       '<span>'+label+'</span>'+bar(value,target)+
       '<span class="tnum"><b>'+value+'</b> / '+target+'</span>'+I('right',15)+'</button>';
   }).join('')+'</div></section>';
}
let progPeriod=0;
function progressView(){
 const week=Array.from({length:7},(_,i)=>{
   const k=dayOffsetKey(i-6),tasks=st.activity[k]||[0,0,0];
   return {day:new Date(k+'T12:00:00').toLocaleDateString('en',{weekday:'short'}),questions:tasks[1],studied:tasks.some(Boolean)};
 });
 const max=Math.max(1,...week.map(d=>d.questions));
 const total=week.reduce((n,d)=>n+d.questions,0);
 const reports=st.logs.filter(r=>r.date>=dayOffsetKey(-6));
 const correct=progPeriod?reports.reduce((n,r)=>n+r.right,0):st.correct;
 const tries=progPeriod?reports.reduce((n,r)=>n+r.right+r.bad,0):st.tries;
 const range=[[0,'All time'],[7,'7 days']].map(([value,label])=>'<button type="button" data-do="progperiod:'+value+'" aria-pressed="'+(progPeriod===value)+'" class="'+(progPeriod===value?'chosen':'')+'">'+label+'</button>').join('');
 const complete=courseStatus().count;
 return title('Progress')+'<div class="prog-grid"><div class="stack">'+
   '<section class="box accuracy"><div class="between wrap"><h2>Accuracy</h2><div class="switches" role="group" aria-label="Accuracy range">'+range+'</div></div>'+
   '<strong>'+(tries?Math.round(100*correct/tries)+'%':'—')+'</strong>'+
   '<p>'+(tries?correct+' correct out of '+tries+(progPeriod?' in recent submitted quizzes':' answers'):progPeriod?'No submitted quizzes in the last week.':'Answer a question to see your accuracy.')+'</p>'+
   (tries?'':btn('Start practice','go:practice','arrow','link'))+'</section>'+
   '<section class="box chart-card"><h2>Last 7 days</h2><p class="muted fine">'+total+' questions · '+week.filter(d=>d.studied).length+' active days · '+streak()+' day streak</p>'+
   '<div class="bars" aria-label="Questions answered per day">'+week.map((d,j)=>'<div class="'+(j===6?'is-today':'')+'"><b>'+d.questions+'</b><i style="height:'+Math.max(3,Math.round(d.questions/max*82))+'px"></i><span>'+d.day+'</span></div>').join('')+'</div></section>'+
   row('Study roadmap',complete+' of '+L.length+' lessons complete','go:roadmap','goal')+
  '</div><section class="box breakdown"><h2>By subject</h2><p class="muted fine">Lessons completed and quiz accuracy</p>'+
    subjects.map((t,i)=>{
     const [right,attempts]=st.subStats?.[i]||[0,0],a=subjectIds[i],done=a.filter(j=>st.finished[j]).length;
     return '<button type="button" class="part" data-do="go:subject/'+i+'"><div class="between"><b>'+esc(t)+'</b><small class="tnum">'+done+' / '+a.length+(attempts?' · '+Math.round(right*100/attempts)+'% correct':'')+'</small>'+I('right',14)+'</div>'+bar(done,a.length)+'</button>';
    }).join('')+
  '</section></div>'+btn('Reset progress','resetprogress','again','link reset-entry section');
}
function today(){
 const c=courseStatus(),streakDays=streak();
 const date=new Date().toLocaleDateString('en-GB',{weekday:'long',day:'numeric',month:'long'});
 const answered=dailyData().o.includes(st.daily[day()]);
 return '<div class="between topline"><div><p class="date">'+date+'</p><h1>Today</h1></div>'+
   '<button type="button" class="streak-pill tnum" data-do="go:progress" aria-label="Study streak, '+streakDays+' days. View progress">'+
   I('fire',17,true)+streakDays+' day streak</button></div>'+
   '<div class="plan">'+planRun(c)+dayChecklist(c)+'</div>'+
   '<section class="launch"><h2>Quick access</h2><div class="launch-grid">'+
   [['Theory vault','vault','vault'],['Mind maps','maps','mind'],[answered?'Daily answer':'Daily question','daily','bolt'],['Roadmap','roadmap','route']]
    .map(([label,target,ic])=>'<button type="button" class="launch-tile '+(target==='maps'?'mm-banner':'')+'" data-do="go:'+target+'">'+
      studyArt(ic)+'<span>'+label+'</span>'+I('right',17)+'</button>').join('')+
   '</div></section>'+installBanner();
}
function memoryCue(i){
 const h=L[i].hint;
 return h?'<div class="memo"><span class="eyebrow">'+I('bolt',16)+'Memory cue</span><p>'+esc(h)+'</p></div>':''
}

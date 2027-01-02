// A virtual file tree. Paths point at the same records as the regular readers.
// Only small display labels and links are stored here, never a second textbook.
function compileVault(){
  const files=new Map(), folders=subjects.map((name,s)=>({name,s,groups:[]}));
  const references=[],byTitle=new Map();
  let indexed=false;
  const labels={
    polity:['Historical background','Constituent Assembly','Features & schedules','The Preamble','Union & territory',
      'Citizenship','Right to equality','Freedom & life','Other fundamental rights','Directive principles','Fundamental duties',
      'Amendments','President & Vice-President','Prime Minister','Parliament','Parliamentary procedure','Bills & budget',
      'State government','Supreme Court','High Courts','Local government','Federal relations','Constitutional bodies',
      'Emergency provisions','Judgments & acts'],
    economics:['Economic systems','Demand & supply','Production & markets','National income','Measuring GDP','Inflation',
      'Union budget','Taxation','Money','Banking','Monetary policy','Capital markets','Economic planning',
      'Industrial policy','External sector','Development & poverty','Agriculture','Economic curves']
  };
  function register(doc,list){
    doc.links=new Set();
    doc.units=[];
    doc.list=list;
    doc.index=list.length;
    list.push(doc);
    files.set(doc.path,doc);
    const title=doc.title.toLowerCase();
    if(!byTitle.has(title))byTitle.set(title,doc);
    return doc;
  }
  function link(a,b){
    if(!a||!b||a===b)return;
    a.links.add(b.path);
    b.links.add(a.path);
  }
  for(const [kind,packs,name] of [['theory',theoryBooks,'Ultimate Theory'],['note',deepNotes,'Master Notes']]){
    const bySub={};
    for(const pack of Object.values(packs))bySub[pack.subjectIndex]=(bySub[pack.subjectIndex]||0)+1;
    for(const pack of Object.values(packs)){
      const s=pack.subjectIndex,list=[];
      const groupName=(kind==='note'&&bySub[s]>1)?noteName(pack):name;
      folders[s].groups.push({name:groupName,list,kind});
      for(const ch of pack.chapters){
        const path=kind+'/'+pack.id+'/'+ch.id;
        const short=kind==='theory'?labels[pack.id]?.[list.length]:null;
        register({path,kind,s,ch,slug:pack.id,title:ch.title,short,group:groupName,num:ch.num,key:pack.id+':'+ch.id},list);
      }
    }
  }
  for(const [s,items] of subjectIds.entries()){
    const list=[];
    folders[s].groups.push({name:'Lessons',kind:'lesson',list});
    items.forEach((i,j)=>register({path:'lesson/'+i,kind:'lesson',s,i,title:L[i].t,num:pad(j+1),group:L[i].g},list));
  }
  // GS Theory contains multiple subjects. Its section boundaries follow the book index.
  const bookSubjects=[5,1,1,1,0,2,3,5];
  const gsSubjects=[5,5,5,5,5,5,5,5,5,2,2,5,2,1,1,1,0,2,3,4,4,4,4,4,6];
  bookIndex.forEach(({name,idx,pages},b)=>{
    const list=[],sections=idx.map(([start,title])=>({title,start,list:[]}));
    references.push({name,list,sections});
    let j=0;
    for(const p of pages){
      while(j+1<idx.length&&p>=idx[j+1][0])j++;
      const section=sections[j],s=b===0?gsSubjects[j]??5:bookSubjects[b]??5;
      section.list.push(register({path:'reader/'+b+'/'+p,kind:'source',b,p,s,section,
        title:section.title+' · p. '+p,short:name+' p. '+p,num:p,group:name},list));
    }
  });
  // The roadmap supplies precise unit membership, including chapters shared across units.
  for(const unit of course.units){
    const {theory,notes}=unitResources(unit);
    const group=[...theory,...notes].map(x=>files.get(x.path)).concat(unit.lessons.map(i=>files.get('lesson/'+i)));
    for(const a of group){
      a.units.push(unit);
      for(const b of group)link(a,b);
    }
  }
  // Keep citations bidirectional and adjacent pages within their source section.
  for(const doc of files.values()){
    const cite=(b,p)=>link(doc,files.get('reader/'+b+'/'+p));
    if(doc.kind==='theory'){
      const src=doc.ch.sources||{};
      for(const [id,nums] of Object.entries(src)){
        if(/^b\d+$/.test(id))for(const p of nums)cite(id.slice(1),p);
      }
      for(const id of src.parmar||[]){
        const note=files.get('note/'+doc.slug+'/'+id);
        if(note&&doc.short&&!note.short)note.short=doc.short+' · Notes';
        link(doc,note);
      }
      // Resolve explicit chapter references inside the same textbook.
      for(const [,n] of JSON.stringify(doc.ch.sections.map(x=>x.blocks).concat(doc.ch.bigIdea))
        .matchAll(/\bChapter\s+(\d{1,2})\b/gi))link(doc,doc.list[+n-1]);
    }
    if(doc.kind==='lesson'){
      for(const ref of L[doc.i].r.matchAll(/(\d+):(\d+)(?:-(\d+))?/g)){
        for(let p=+ref[2];p<=+(ref[3]||ref[2]);p++)cite(ref[1],p);
      }
    }
  }
  for(const {sections} of references)for(const {list} of sections){
    for(let j=1;j<list.length;j++)link(list[j-1],list[j]);
  }
  for(const item of theorySearchItems)files.get('theory/'+item.bookId+'/'+item.id).blob=item.blob;
  for(const item of noteSearchItems)files.get('note/'+item.packId+'/'+item.id).blob=item.blob;
  // Reuse the existing case-folded search indices, including the lazily loaded books.
  function indexPages(){
    if(!books||indexed)return;
    indexed=true;
    ensureBooksLower().forEach((pages,b)=>{
      for(const [p,,text] of pages){
        const file=files.get('reader/'+b+'/'+p);
        if(file)file.blob=text;
      }
    });
  }
  function search(query,memo){
    indexPages();
    const q=query.toLowerCase(),buckets=[[],[],[],[]];
    for(const file of files.values()){
      const label=(file.title+' '+(file.short||'')).toLowerCase();
      const rank=label.startsWith(q)?0:label.includes(q)?1:
        (memo(file).toLowerCase().includes(q)||file.group.toLowerCase().includes(q)||subjects[file.s].toLowerCase().includes(q))?2:
        (file.blob??searchCache[file.i]??'').includes(q)?3:-1;
      if(rank>=0)buckets[rank].push(file);
    }
    return buckets.flat();
  }
  function resolve(ref){
    return files.get(ref)||byTitle.get(ref.toLowerCase());
  }
  return {files,folders,references,search,resolve};
}

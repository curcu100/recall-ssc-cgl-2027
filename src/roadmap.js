// Units start at permanent lesson IDs in the existing 12 stages. Map addresses
// are Chapter finder part and entry indices. Book and sheet numbers start at 1.
const unitGuide = {
  // Foundations. Revisit the introductory maps later in their subject stages.
  0: ['Making the Constitution', 'Explain who drafted the Constitution, what the Preamble promises and how citizenship works.', {4:[1,2,4,5]}, {polity:[2,4,5,6]}],
  7: ['Rights and duties', 'Choose a writ for an unlawful detention. Explain how a right differs from a directive principle.', {4:[6,7]}, {polity:[7,8,9,10]}],
  56: ['Earth, time and seasons', 'Sketch Earth’s tilt and use it to explain the seasons. Trace the monsoon on a blank map.', {5:[0,4,22]}, {geography:[1,17]}],
  79: ['Markets and GDP', 'Follow a loaf of bread from farm to shop. Explain what each producer adds to GDP.', {6:[0,3,4]}, {economics:[1,2,4]}],
  94: ['Measurement and motion', 'Calculate the speed of a short journey. Give the unit and explain what changes if you turn back.', {7:[0,1]}],
  112: ['Cells and nutrition', 'Draw a cell from memory. Match three vitamins with a food source and a deficiency.', {9:[0,5]}],
  21: ['Early settlements', 'Compare the evidence for a stone tool site and a planned Harappan city.', {1:[0,1]}, {ancient:[1,2],history:[1,2,3]}],
  125: ['Dance and festivals', 'Place three dances and three festivals on a map. Recall their states in reverse.', {0:[0,3]}],

  // Polity
  661: ['Constitutional history and drafting', 'Build a timeline from Company rule to the Assembly. Pair each key committee with its chair.', {4:[1,2],14:[0,1]}, {polity:[1,2,4]}],
  3: ['Features, territory and schedules', 'Match a feature to its source. Explain how states, citizenship and languages appear in the Constitution.', {4:[0,3,4,5,29,31],14:[2,3,14]}, {polity:[3,5,6]}],
  427: ['Fundamental rights and remedies', 'For a given restriction, identify the right, its exception and a possible remedy.', {4:[6,33],14:[4,15]}, {polity:[7,8,9]}],
  429: ['Principles and duties', 'Sort examples into rights, duties and directive principles. Say which can be enforced in court.', {4:[7,8],14:[5]}, {polity:[10,11]}],
  12: ['Union executive', 'Compare appointments, tenure and removal for the President, Vice-President and ministers.', {4:[9,10,14,15,24],14:[7,8]}, {polity:[13,14]}],
  13: ['Parliament and public money', 'Trace an ordinary Bill and a Money Bill through both Houses. Name the committee that checks spending.', {4:[12,21],14:[6]}, {polity:[15,16,17]}],
  665: ['Amendment rules and limits', 'Separate a simple majority from a special majority and identify when states must ratify.', {4:[30],14:[13]}, {polity:[12]}],
  15: ['States, local bodies and federalism', 'Draw the three levels of government. Give a power and a funding source for each.', {4:[11,13,20],14:[9,10]}, {polity:[18,21,22]}],
  16: ['Courts and judgments', 'Choose the correct court for a dispute. Match each landmark case to the rule it established.', {4:[17,18],14:[16,17]}, {polity:[19,20]}],
  17: ['Offices and commissions', 'Classify each body by its legal basis, appointment process and main function.', {4:[19,22,23,25,26,27,28],14:[11]}, {polity:[23]}],
  18: ['Emergencies and constitutional change', 'Compare the grounds, approval periods and effects of the three emergencies. Rebuild your amendment timeline.', {4:[16,35],14:[12]}, {polity:[24,12]}],
  20: ['Criminal law and procedure', 'Distinguish an offence, the procedure for investigating it and the evidence needed in court.', {4:[32,34],17:[4]}, {polity:[25]}],

  // Geography. The sheet numbers refer to Indian Geography.
  230: ['Space and satellites', 'Draw the Sun, Earth and Moon for each eclipse. Name one use of an artificial satellite.', {5:[0],15:[0]}],
  58: ['Earth, rocks and landforms', 'Sketch a plate boundary and the rock cycle. Identify the agent that shaped a valley.', {5:[1,3,18,28],15:[1,2,3]}],
  61: ['Weather, winds and oceans', 'Connect temperature to pressure, winds and rain. Explain the difference between a tide and a current.', {5:[5,6,7,8,20,23,24,25],15:[4,5]}, {geography:[15,16,18]}],
  236: ['India’s physical divisions', 'Draw India’s outline. Place ranges, passes, plains and plateaus before checking the map.', {5:[4,21],15:[6,7,8,9],0:[55,56,57]}, {geography:[1,3,4,5,6,7,8]}],
  66: ['Indian river systems', 'Trace each major river from source to mouth and add two tributaries on the correct banks.', {5:[9,10,11,12,13],15:[10]}, {geography:[9,10,11,12,13]}],
  68: ['Dams, lakes and islands', 'Match a dam to its river and state. Locate a coastal lake, an inland lake and an island group.', {5:[26],15:[11],0:[53,54,59]}, {geography:[2,14]}],
  242: ['Monsoon, soils and farming', 'Build a crop calendar. Justify each crop using rainfall, temperature and soil.', {5:[15,16,17,22],15:[12,13,14,17]}, {geography:[17,19,20,21,22,23,24]}],
  73: ['Minerals, power and industry', 'Explain why a steel plant developed in one location using its raw materials and transport links.', {5:[19],15:[15,20]}, {geography:[25,26,29,30]}],
  74: ['Transport and places', 'Trace a shipment from an inland town to a port. Add two major routes and their endpoints.', {15:[18],0:[40,41,42,43,47,48,49]}, {geography:[27]}],
  75: ['Census and population', 'Compare two states using population, density and literacy. State the census year before each comparison.', {5:[29],15:[19],0:[70]}, {geography:[28]}],
  76: ['World geography', 'Trace a sea route between two continents. Mark its straits, nearby deserts and major rivers.', {5:[2,14,27,30],15:[16],0:[33,39,58]}],
  78: ['Borders, states and neighbours', 'List India’s neighbours clockwise. Add the bordering states and each neighbouring capital.', {0:[32,38,61,62]}],

  // Economics
  249: ['Economic systems and production', 'Use a small shop to distinguish inputs, costs, output and satisfaction.', {6:[0,1,2],16:[0]}, {economics:[1,3]}],
  253: ['Demand, supply and markets', 'Draw a demand curve and explain a movement along it versus a shift of the whole curve.', {6:[3,24],16:[1]}, {economics:[2,3]}],
  254: ['National income', 'Measure the same output by income and expenditure. Explain each adjustment from gross to net.', {6:[4],16:[2]}, {economics:[4,5]}],
  84: ['Inflation and business cycles', 'Choose a price index for a household and one for wholesale trade. Explain why they can diverge.', {6:[5,19],16:[3]}, {economics:[6]}],
  85: ['Budget, deficits and tax', 'Prepare a small budget, calculate its deficit and trace GST through a supply chain.', {6:[6,7,17],16:[4]}, {economics:[7,8]}],
  87: ['Money, banks and monetary policy', 'Trace a change in a policy rate from the central bank to a borrower. Sort forms of money by liquidity.', {6:[8,9,11,25],16:[5,6]}, {economics:[9,10,11]}],
  88: ['Financial markets and institutions', 'Match each institution to its role. Contrast a share with a loan and a foreign investment with a trade payment.', {6:[10,12,16],16:[5]}, {economics:[12,18]}],
  90: ['Planning and policy', 'Place the main plans, interruptions and planning institutions on a timeline.', {6:[14,18],16:[7]}, {economics:[13]}],
  91: ['Industry, reform and foreign trade', 'Explain the reason for the 1991 reforms and classify an international transaction in the balance of payments.', {6:[13,15,22,26],16:[8,9,10]}, {economics:[14,15]}],
  92: ['Development and poverty', 'Identify what an index measures, its publisher and the year behind its ranking.', {6:[20,23],16:[11]}, {economics:[16]}],
  93: ['Agriculture and rural livelihoods', 'Relate farm inputs, prices and credit to food security. Match a rural scheme to its beneficiaries.', {6:[21],16:[12]}, {economics:[17]}],

  // History
  166: ['Stone Age and Harappa', 'Compare tools, settlements and food production. Mark key Harappan sites on their rivers.', {1:[0,1],11:[0,1]}, {ancient:[1,2],history:[1,2,3]}],
  24: ['Vedic society', 'Compare early and later Vedic political life using evidence from the texts.', {1:[2],11:[2]}, {ancient:[3],history:[4,5]}],
  26: ['Mahajanapadas and Magadha', 'Place the kingdoms and capitals on a map. Explain two advantages of Magadha.', {1:[3,4,26],11:[4]}, {ancient:[5],history:[6,7]}],
  27: ['Buddhism and Jainism', 'Compare founders, teachings, councils and sacred places without mixing the two traditions.', {1:[5,6],11:[3]}, {ancient:[4],history:[7,8]}],
  29: ['The Mauryas', 'Use an edict to identify its ruler, location and message. Reconstruct the chain of administration.', {1:[7],11:[5]}, {ancient:[6],history:[9,10]}],
  30: ['Post-Mauryan kingdoms', 'Use coins, inscriptions and art styles to distinguish the successor dynasties.', {1:[8,9,10,11,12],11:[6]}, {ancient:[7],history:[11,12]}],
  31: ['The Guptas and Harsha', 'Pair rulers with scholars, travellers and centres of learning. Distinguish contemporary accounts from later ones.', {1:[13,14,15,23],11:[7]}, {ancient:[9,10],history:[13,14]}],
  32: ['Sangam life, texts and ideas', 'Match an ancient text to its language, author or school of thought. Locate its region.', {1:[16,24,27,28,29,30],11:[8,9]}, {ancient:[8],history:[15]}],
  687: ['Temples and regional powers', 'Compare temple plans and match each style with a dynasty and a surviving example.', {1:[17,18,19,20,21,22,25]}, {ancient:[11,12],history:[15,16,17]}],
  34: ['Regional kingdoms and the Cholas', 'Explain why Kannauj mattered and compare northern political control with Chola village government.', {2:[1,2,27,28,29],12:[0,1]}, {history:[15,16,17,18]}],
  35: ['Delhi Sultanate', 'Order the dynasties and match each ruler to one policy, city or expedition.', {2:[0,3,4,5,6,7,8],12:[2]}, {history:[18,19,20,21,22]}],
  37: ['Deccan kingdoms', 'Locate the rival capitals and use the major battles to explain changes in power.', {2:[11,12],12:[3]}, {history:[23]}],
  39: ['Mughals and regional states', 'Build a ruler and policy timeline. Connect each succession crisis to a regional power.', {2:[13,14,15,16,17,18,19,20,23,24,25,26,30,31,32,33,34,35],12:[4,5]}, {history:[25,26,27,28,29,30]}],
  41: ['Devotion, Sikh history and texts', 'Pair teachers with traditions, texts and languages. Put the Sikh Gurus in order.', {2:[9,10,21,22,36,37,38,39],12:[6]}, {history:[24,25]}],
  43: ['Trade and Company rule', 'Plot the trading posts and explain how the Company gained political control.', {3:[0,10],13:[0,1,2]}, {history:[31,32,33]}],
  45: ['Colonial administration', 'Pair each Act with its period and effect on revenue, administration, education or the press.', {3:[12,13,15,16,18],13:[3,4,5,6]}, {history:[34,35,36]}],
  48: ['Revolt, reform and resistance', 'For each movement, recall its cause, place, leader and outcome.', {3:[1,2,11,14],13:[7,8,9]}, {history:[37,38,39]}],
  51: ['Congress and revolutionary politics', 'Pair a session with a resolution, a newspaper with its editor and a movement with its slogan.', {3:[3,4,5,8,17,19,20],13:[10,11,12,16]}, {history:[40,41,42,45,48,49]}],
  53: ['Mass movements and independence', 'Order the major campaigns, negotiations and events leading to independence and integration.', {3:[6,7,9,21],13:[13,14,15,17]}, {history:[42,43,44,46,47,49]}],

  // Science and environment
  269: ['Measurement and mechanics', 'Choose a unit and instrument, then solve a force or motion problem and check its dimensions.', {7:[0,1,2,5,9]}, {physics:[1,2,3,4,6,7,8,9]}],
  97: ['Energy, heat and waves', 'Trace energy conversions, predict heat flow and distinguish frequency from amplitude.', {7:[3,4,8,10]}, {physics:[5,10,11,12,13,14]}],
  99: ['Light and optics', 'Draw a ray diagram. Predict the position and nature of the image before checking.', {7:[11]}, {physics:[15,16,17,18,19]}],
  101: ['Electricity and magnetism', 'Sketch a circuit and explain how the current changes when a second bulb is added.', {7:[6,7]}, {physics:[20,21,22,23,24]}],
  102: ['The atom and the periodic table', 'Use atomic notation to find particles. Predict an element’s position and bonding.', {7:[12,13],8:[0,9,16]}, {physics:[25,26,27,28],chemistry:[3,4,5,6]}],
  105: ['Acids, bases and compounds', 'Connect a household name to its formula, properties and indicator colour.', {8:[1,3,4,20]}, {chemistry:[8,13,14]}],
  107: ['Reactions and solutions', 'Balance an equation, predict the visible change and distinguish a solution from a colloid.', {8:[2,5,6,7,8,13,15]}, {chemistry:[1,2,7,9,15]}],
  109: ['Metals, carbon and materials', 'Connect an ore to a metal and an organic compound to its structure and use.', {8:[10,11,12,14,17,18,19]}, {chemistry:[10,11,12]}],
  292: ['Cells and inheritance', 'Draw the steps from DNA to protein. Work out a simple inheritance example.', {9:[0,1,25]}, {biology:[4,5,6,30,31,32,37,38]}],
  114: ['Plant structure and nutrition', 'Trace how water reaches a leaf and sugars travel to the rest of the plant.', {9:[2,9]}, {biology:[18,19,20,22,23,24,25,27]}],
  296: ['Nutrition, infection and immunity', 'Distinguish a deficiency from an infection. Pair a disease with its cause and prevention.', {9:[3,4,5,6,11,23]}, {biology:[7,15,16,17,35,36]}],
  117: ['Classification and digestion', 'Classify an animal from its features and trace the digestion of a meal.', {9:[8,10,12]}, {biology:[1,2,3,8,21]}],
  119: ['Breathing, circulation and excretion', 'Trace oxygen through the body and explain how the kidney filters blood.', {9:[13,15,17]}, {biology:[9,10,11]}],
  121: ['Nerves, senses and hormones', 'Trace a reflex and compare it with a hormonal feedback loop.', {9:[14,16,19,20]}, {biology:[13,14]}],
  123: ['Reproduction and the skeleton', 'Compare reproduction in flowering plants and animals. Identify a joint from its movement.', {9:[7,18,21,22,24,26,27]}, {biology:[12,26,28,29]}],
  148: ['Ecology and energy flow', 'Draw a food web and explain the effect of removing a predator.', {10:[0,2]}, {biology:[33]}],
  151: ['Forests and conservation', 'Match each protected area to a state, habitat and characteristic species.', {0:[44,46,50,51,52]}, {biology:[34],geography:[19,20]}],
  154: ['Pollution, energy and treaties', 'Match a pollutant to its source and a treaty to the issue it addresses.', {10:[1,3,4]}],

  // Static GK and current affairs
  309: ['Classical dance', 'Identify each form from a gesture or costume, then recall a performer and region.', {0:[0,1,2],17:[3]}, {static:[1]}],
  126: ['Folk dance, theatre and puppets', 'Match a performance to its community, state and occasion.', {0:[0,8]}, {static:[2]}],
  127: ['Instruments and musicians', 'Group instruments by what vibrates, then name a performer for each.', {0:[5],17:[1]}, {static:[3]}],
  128: ['Songs and musical traditions', 'Distinguish schools of music using a composer, a style and a regional song.', {0:[6]}, {static:[4,5,6]}],
  316: ['Festivals and fairs', 'Place a festival on a calendar and a map. Recall its community and main ritual.', {0:[3,4,37],17:[0]}, {static:[7,8]}],
  132: ['Painting, languages and crafts', 'Match paintings, textiles and dishes with regions. Give a visual clue for each.', {0:[7,8,9,10,11,60]}, {static:[9,24,31]}],
  133: ['Temples, forts and monuments', 'Recognise a monument from its plan, patron and location.', {0:[12,13,15,16,18],17:[2]}, {static:[10]}],
  135: ['Buddhist art and heritage', 'Distinguish a stupa from a monastery and a physical site from a living tradition.', {0:[14,17,19,45]}, {static:[10]}],
  136: ['Trophies and grounds', 'Name the sport from its trophy or ground, then reverse the pair.', {0:[25,26],17:[6]}, {static:[20]}],
  137: ['Sports rules and players', 'Recognise a sport from its court, score, equipment or technical term.', {0:[20,21,22,23,24]}, {static:[19,22,23]}],
  139: ['Games and sporting milestones', 'Pair the edition and host with the event and athlete. Check which record the question asks for.', {0:[28]}, {static:[21]}],
  140: ['Awards and honours', 'Connect the award, field, recipient and year. Separate civilian and sporting honours.', {0:[27,36],17:[7]}, {static:[12]}],
  141: ['Books, authors and firsts', 'Match titles with authors, languages and translators. Check the category behind each first.', {0:[29,30,35,64],17:[8]}, {static:[11,13,14]}],
  143: ['Organisations and headquarters', 'Give the location, purpose and membership of each organisation.', {0:[34],17:[5]}, {static:[17,25]}],
  144: ['Important days', 'Distinguish a recurring date from the theme chosen for a particular year.', {0:[31]}, {static:[15,16]}],
  145: ['Space, research and defence', 'Match missions to launch vehicles, discoveries to researchers and exercises to participating countries.', {0:[63,66,67,68,69],17:[9]}, {static:[27,28,29]}],
  147: ['Schemes and beneficiaries', 'For each scheme recall the launch year, ministry, target group and benefit.', {0:[65],17:[10,11]}, {static:[18]}],
  157: ['Dated data and public policy', 'Build a dated list of economic and census updates. Distinguish a reference year from a release date.', {5:[29],6:[6]}, {static:[26,30]}],
  162: ['Recent events and final review', 'Date each event and record its source. Recheck changing facts before your exam.', {0:[28,36,45,68]}, {static:[32]}]
};

function prepareUnits(){
  // Keep new lessons in their stage even if a future pack adds them between units.
  const byLesson=new Map(),units=[];
  for(const stage of stages){
    stage.units=[];
    let unit;
    for(const i of stage.a){
      if(!unit||unitGuide[i]){
        const [name,task,maps,reading={}]=unitGuide[i]||[stage.name,stage.why,{}];
        const chapters=Object.entries(maps).flatMap(([part,rows])=>rows.map(j=>part+'-'+j));
        unit={id:i,p:stage.p,number:stage.units.length+1,name,task,chapters,reading,lessons:[]};
        stage.units.push(unit);
        units.push(unit);
      }
      unit.lessons.push(i);
      byLesson.set(i,unit);
    }
  }
  return {byLesson,units};
}

// A textbook chapter already identifies its source lectures and sheets.
// Reuse those exact links and read flags, including shared material.
function unitResources(unit){
  const theory=[],notes=new Map(),sheets=new Map();
  function addNote(slug,ch){
    const key=slug+':'+ch.id;
    notes.set(key,{ch,key,path:'note/'+slug+'/'+ch.id,read:!!st.noteRead[key]});
  }
  function addSheet(slug,n){
    const page=sheetBooks[slug].pages[n-1],path='map/sheet/'+slug+'/'+n;
    sheets.set(path,{page,path,n});
  }
  for(const [slug,numbers] of Object.entries(unit.reading)){
    for(const n of numbers){
      if(slug==='geography'||slug==='history')addSheet(slug,n);
      else if(slug==='ancient')addNote('ancient-history',deepNotes['ancient-history'].chapters[n-1]);
      else if(slug==='static')addNote('static-gk',deepNotes['static-gk'].chapters[n-1]);
      else if(slug==='biology'||slug==='physics'||slug==='chemistry')addNote(slug,deepNotes[slug].chapters[n-1]);
      else{
        const ch=theoryBooks[slug].chapters[n-1],key=slug+':'+ch.id;
        theory.push({ch,key,path:'theory/'+slug+'/'+ch.id,read:!!st.theoryRead[key]});
        for(const id of ch.sources.parmar||[])addNote(slug,deepNotes[slug].chapters.find(c=>c.id===id));
        for(const sheet of ch.sources.sheets||[])addSheet(slug,sheet);
      }
    }
  }
  return {theory,notes:[...notes.values()],sheets:[...sheets.values()]};
}

function unitKeys(unit){
  // Cover every lesson once, then fill the short sets with missed or recent facts.
  const primary=unit.lessons.map(i=>studySelection(packs[i],1)[0]);
  const extra=unit.lessons.flatMap(i=>packs[i]).filter(k=>!primary.includes(k));
  return shuffle(primary.concat(studySelection(extra,Math.max(0,10-primary.length))));
}

function chapterLinkFor(ref){
  const [part,index]=ref.split('-').map(Number);
  const [book,group,items]=guide[part];
  return row(esc(items[index][0]),(book?'Notes':'Theory')+' · '+esc(group),'go:map/chapter/'+ref,'mind');
}

function readingLink(item){
  const text=item.path.startsWith('theory/')?'Chapter':'Lecture';
  return row(esc(item.ch.title),text+' '+esc(item.ch.num)+(item.ch.readMin?' · '+item.ch.readMin+' min':'')+(item.read?' · Read':''),
    'go:'+item.path,item.read?'tick':'book');
}

function materialList(name,items,format){
  if(!items.length)return '';
  return '<details class="fold materials"><summary>'+name+' · '+items.length+'</summary>'+
    '<div class="box flat-list">'+items.map(format).join('')+'</div></details>';
}

function unitPage(unit){
  const {theory,notes,sheets}=unitResources(unit),stage=stages[unit.p];
  const readHint=theory.length?
    'Start with the relevant section of Ultimate Theory. Use Master Notes for extra examples.':
    'Read the summary in Master Notes. Compare the tables and try the self-checks.';
  const done=unit.lessons.filter(i=>st.finished[i]).length;
  const first=unit.lessons.find(i=>!st.finished[i]);
  const next=stage.units[unit.number],atEnd=stage.a.every(i=>st.finished[i]);
  const firstMap=unit.chapters[0];
  const rows=unit.lessons.map((i,j)=>'<div class="between">'+lrow(i,L[i].t,'',j+1)+
    icon('mind','go:map/lesson/'+i,'Mind map for '+L[i].t)+'</div>').join('');
  return before('Stage '+pad(unit.p+1)+' · '+stage.name,'go:roadmap/stages/'+unit.p)+
    '<div class="eyebrow">Unit '+unit.number+' of '+stage.units.length+'</div>'+
    title(esc(unit.name),done+' of '+unit.lessons.length+' lessons complete')+bar(done,unit.lessons.length)+
    '<section class="unit-step"><h2>1. Understand the topic</h2><p>'+esc(unit.task)+'</p>'+
    (theory.length||notes.length?'<p>'+readHint+' Mark each chapter as read when you finish it. Short on time? Start with the lessons.</p>'+
      materialList('Ultimate Theory',theory,readingLink)+materialList('Master Notes',notes,readingLink):
      '<p>Preview the chapter map. Read the central idea and predict two branches before you study.</p>'+
      btn('Preview map',firstMap?'go:map/chapter/'+firstMap:'go:map/lesson/'+unit.id,'mind','link'))+'</section>'+
    '<section class="unit-step"><h2>2. Learn and test</h2><p>Read one fact at a time. Say it back, then use Complete &amp; take quiz. The map beside each lesson opens its visual summary.</p>'+
    '<div class="box unit-lessons">'+rows+'</div></section>'+
    '<section class="unit-step"><h2>3. Recall without looking</h2><p>Use Recall mode to hide the branches. Reveal one at a time and bookmark facts you missed.'+
      (sheets.length?' Trace the matching revision sheets from memory.':'')+'</p>'+
    materialList('Chapter maps',unit.chapters,chapterLinkFor)+
    materialList('Revision sheets',sheets,s=>row(esc(s.page.title),'Sheet '+s.n,'go:'+s.path,'layers'))+
    materialList('Lecture maps',notes,r=>row(esc(r.ch.title),'Master Notes','go:map/'+r.path,'mind'))+'</section>'+
    '<section class="unit-step"><h2>4. Check the whole unit</h2><p>Try the quiz after all the lessons. It includes a question from each lesson in this unit. Explain every miss before doing the flashcards.</p>'+
    '<div class="row unit-test">'+btn('Unit quiz','unitquiz:'+unit.id,'practice','secondary wide')+
    btn('Flashcards','startcards:unit:'+unit.id,'rev','secondary wide')+'</div></section>'+
    '<div class="section">'+(first!=null?btn('Continue lessons','go:lesson/'+first,'arrow','primary wide'):
      next&&next.lessons.some(i=>!st.finished[i])?btn('Next unit','go:roadmap/unit/'+next.id,'arrow','primary wide'):
      atEnd&&!resultOf(stage.p)?btn('Take stage checkpoint','checkpoint:'+stage.p,'practice','primary wide'):
      btn('Back to my plan','go:roadmap','arrow','primary wide'))+'</div>';
}

// Use the very same resume choice as Today. Bucket unfinished lessons by
// remaining capacity, without inventing calendar dates or counting rest days.
function studyWeek(c){
  const first=suggestedLesson(c);
  const queue=first==null?[]:[first,...c.pending.filter(i=>i!==first)];
  const last=new Map();
  for(const i of queue)last.set(course.byLesson.get(i).p,i);
  const days=[];
  let offset=0;
  while(offset<queue.length&&days.length<7){
    const today=days.length===0&&c.todo[0]>0;
    const lessons=queue.slice(offset,offset+(today?c.todo[0]:st.goals[0]));
    offset+=lessons.length;
    const groups=[];
    for(const i of lessons){
      const unit=course.byLesson.get(i);
      if(groups.at(-1)?.unit!==unit)groups.push({unit,lessons:[]});
      const group=groups.at(-1);
      group.lessons.push(i);
      if(last.get(unit.p)===i&&!resultOf(unit.p))group.checkpoint=true;
    }
    days.push({today,lessons,groups,minutes:lessons.reduce((n,i)=>n+minutes(i),0)});
  }
  return days;
}

function studyDay(d,index){
  const label=d.today?'Today':index===0?'Next study day':'Study day '+(index+1);
  const names=d.groups.map(g=>g.unit.name);
  const topic=names.slice(0,2).join(' · ')+(names.length>2?' + '+(names.length-2)+' more':'');
  return '<details class="fold study-day" id="study-day-'+index+'"><summary><span class="grow"><b>'+label+
    '</b><small>'+esc(topic)+'</small></span><span class="day-load">'+d.lessons.length+' lesson'+(d.lessons.length===1?'':'s')+
    '<small>~'+d.minutes+' min</small></span></summary>'+
    d.groups.map(({unit,lessons,checkpoint})=>
      '<button type="button" class="between day-unit" data-do="go:roadmap/unit/'+unit.id+'"><span class="grow">'+esc(unit.name)+' · Study guide</span>'+I('right',16)+'</button>'+
      '<div class="upnext">'+lessons.map(i=>'<button type="button" class="between" data-do="go:lesson/'+i+'"><span class="grow">'+esc(L[i].t)+'</span><small>'+minutes(i)+' min</small>'+I('right',15)+'</button>').join('')+'</div>'+
      (checkpoint?'<p class="checkpoint-hint">Then take the Stage '+(unit.p+1)+' checkpoint before moving on.</p>':'')
    ).join('')+'</details>';
}

function nextTask(c){
  const [label,name,description,action,topic]=pathAction(c);
  if(!c.count&&action==='go:lesson/'+course.units[0].id&&!st.marks[course.units[0].id]){
    const unit=course.units[0];
    return '<section class="box next-task"><div class="between"><div class="grow">'+
      '<div class="eyebrow">General Awareness · Stage 1</div><h2>'+esc(unit.name)+'</h2>'+
      '<p>Start with '+unit.lessons.length+' short lessons, then test yourself.</p></div>'+studyArt('route')+'</div>'+
      btn('Open first unit','go:roadmap/unit/'+unit.id,'arrow','primary')+'</section>';
  }
  const preview=action==='go:roadmap';
  return '<section class="box next-task"><div class="between"><div class="grow">'+
    '<div class="eyebrow">'+(preview?'Today':esc(topic))+'</div><h2>'+esc(name)+'</h2>'+
    '<p>'+esc(description)+'</p></div>'+studyArt('route')+'</div>'+
    btn(preview?'Explore stages':label,preview?'go:roadmap/stages':action,'arrow','primary')+'</section>';
}

function dailyRoutine(c){
  const dueNow=due().length+flashcards.articleDue().length,unit=course.byLesson.get(suggestedLesson(c));
  const canTest=c.count||st.sessions.quiz,canRecall=c.count||dueNow||st.sessions.cards||st.sessions.articles;
  return '<section class="section"><h2>Daily routine</h2><div class="box flat-list space routine">'+
    (dueNow||st.sessions.cards||st.sessions.articles?row('Review first',st.sessions.cards||st.sessions.articles?'Finish your open flashcards.':dueNow+' due. Try to recall each answer before flipping.','pathcards','again'):'')+
    (unit?row('Learn · '+c.now[0]+' / '+st.goals[0]+' lessons','Open the guide for '+esc(unit.name)+'. Take the quiz after each lesson.','go:roadmap/unit/'+unit.id,'book'):'')+
    row('Practise · '+c.now[1]+' / '+st.goals[1]+' questions',canTest?'Read the solutions and retry missed questions.':'Finish a lesson to practise its questions here, or try a mixed set now.',canTest?'pathquiz':'go:practice','practice')+
    row('Recall · '+c.now[2]+' / '+st.goals[2]+' cards',canRecall?'Say the answer first. Rate the card to schedule its next review.':'Start with cards from your first lesson, or try a mixed set now.',canRecall?'pathcards':'go:revision','rev')+
    '</div></section>';
}

function weekPage(c){
  const days=studyWeek(c);
  const remaining=c.pending.length;
  const totalDays=(c.todo[0]&&remaining?1:0)+Math.ceil(Math.max(0,remaining-c.todo[0])/st.goals[0]);
  const pace=totalDays?'About '+totalDays+' study day'+(totalDays===1?'':'s')+' left at '+st.goals[0]+' new lesson'+(st.goals[0]===1?'':'s')+' per day. Allow extra time for reading, quizzes and revision.':
    c.checkpoint?'Finish the remaining checkpoints, then switch to exam practice.':'All stages covered. Review weak areas and alternate the two timed mocks.';
  return nextTask(c)+dailyRoutine(c)+
    '<details class="fold space" id="plan-help"><summary>How to follow this plan</summary>'+
    '<p><b>Set your pace.</b> Choose 2, 4 or 6 lessons a day with Edit pace. Use Today to resume. Start with any cards due for review.</p>'+
    '<p><b>Follow one unit at a time.</b> Read its goal. Study the lessons in order, using Line by line to test yourself. Open Study aids for a hint or add a note in your own words.</p>'+
    '<p><b>Finish the unit.</b> Redraw the map from memory, check the branches and take the unit quiz. Use the linked readings to clear up mistakes. A reading shared by two units only needs marking once.</p>'+
    '<p><b>After each stage</b>, take the 15-question checkpoint. Review your errors and try again if you score below 12.</p>'+
    '<p><b>Every week</b>, open Exam prep for past papers and current affairs. Save the seven-day mock cycle for your final weeks.</p></details>'+
    '<section class="section"><div class="between"><h2>'+(remaining?'Lesson schedule':'Final review')+'</h2>'+btn('Edit pace','goals','settings','link')+'</div>'+
    '<p class="road-note">'+pace+'</p>'+
    (days.length?'<div class="schedule">'+days.map(studyDay).join('')+'</div>'+
      '<p class="road-note">Times cover lessons only. Missed a day? Your next session starts with unfinished work.</p>':'')+'</section>'+
    '<div class="section">'+row(remaining?'End-of-week review':'Exam practice','Revisit errors, update current affairs and plan your mocks.','go:roadmap/exam','goal')+'</div>';
}

function readingProgress(){
  let total=0,done=0;
  const rows=[];
  for(const [kind,books,flags,label] of [['theory',theoryBooks,st.theoryRead,'Ultimate Theory'],['note',deepNotes,st.noteRead,'Master Notes']]){
    for(const book of Object.values(books)){
      const unread=book.chapters.filter(ch=>!flags[book.id+':'+ch.id]);
      const count=book.chapters.length-unread.length;
      const name=kind==='note'?noteName(book):subjects[book.subjectIndex];
      total+=book.chapters.length;
      done+=count;
      rows.push(row(esc(name)+' · '+label,count+' / '+book.chapters.length+' read'+(unread.length?' · Next unread':' · Review'),
        'go:'+kind+'/'+book.id+(unread.length?'/'+unread[0].id:''),unread.length?'book':'tick'));
    }
  }
  return '<details class="fold reading-progress"><summary>Reading list · '+done+' / '+total+'</summary>'+
    '<p>Use these books alongside each unit. Tap a book to open the next unread chapter. Reading progress is separate from lesson completion.</p>'+
    '<div class="box flat-list">'+rows.join('')+
    row('Chapter finder','Look up a topic in the source books','go:chapters','search')+
    row('Reference library','Check original passages by page','go:library','subjects')+'</div></details>';
}

function stagePanel(stage,active,open){
  const {p,a,units}=stage,score=resultOf(p),count=a.filter(i=>st.finished[i]).length;
  const studied=count===a.length,passed=studied&&score&&score[0]>=12;
  const status=score?'Best '+score[0]+'/15'+(score[0]<12?' · Review':''):studied?'Checkpoint due':'';
  return '<div class="stop '+(passed?'passed':active?'currentstop':'')+'">'+
    '<div class="pin">'+(passed?I('tick',17):pad(p+1))+'</div>'+
    '<details id="stage-'+p+'" '+(open?'open':'')+'><summary><span class="grow">'+
    (active?'<span class="eyebrow">Current stage</span>':'')+esc(stage.name)+
    '<small>'+count+' / '+a.length+' lessons'+(status?' · '+status:'')+'</small></span>'+I('right',16)+'</summary>'+
    bar(count,a.length)+'<p class="pathwhy">'+esc(stage.why)+'</p>'+
    '<div class="unit-list">'+units.map(u=>{
      const finished=u.lessons.filter(i=>st.finished[i]).length;
      const complete=finished===u.lessons.length;
      return '<button type="button" class="row" data-do="go:roadmap/unit/'+u.id+'">'+
        '<span class="unit-no">'+(complete?I('tick',16):pad(u.number))+'</span>'+
        '<span class="grow">'+esc(u.name)+'</span><small>'+finished+'/'+u.lessons.length+'</small>'+I('right',14)+'</button>';
    }).join('')+'</div>'+
    (studied?btn(score?'Retake checkpoint':'Take checkpoint','checkpoint:'+p,'practice','primary wide space')+
       (score&&score[0]<12?'<p class="road-note">Review the missed topics and aim for 12 out of 15 on your next attempt.</p>':''):
       '<p class="road-note">Finish these lessons to reach the 15-question checkpoint. Aim for 12 correct.</p>')+
    '</details></div>';
}

function stagesPage(c){
  const active=(c.checkpoint||stageOf(suggestedLesson(c))||c.stage).p;
  const selected=chapterSlug!==''&&stages[Number(chapterSlug)]?Number(chapterSlug):active;
  return readingProgress()+
    '<p class="road-note">Open a stage and choose a unit. Follow its readings, lessons and recall tasks in order. Each stage ends with a checkpoint.</p>'+
    '<div class="pathway">'+stages.map(stage=>stagePanel(stage,(c.pending.length||c.checkpoint)&&stage.p===active,stage.p===selected)).join('')+'</div>'+
    row('Exam preparation','Weekly review and the final revision cycle','go:roadmap/exam','goal');
}

function examPage(){
  const errors=cleanKeys(st.errors),saved=cleanKeys(st.saved);
  const weak=stages.filter(x=>resultOf(x.p)?.[0]<12);
  const latest=st.logs.findIndex(z=>z.tier);
  const next=latest>=0&&st.logs[latest].tier===1?2:1;
  const mocks=[next,3-next].map(n=>row('Tier '+(n===1?'I':'II')+' mock','25 questions · '+(n===1?'15':'20')+' min · General Awareness','timed:'+n,'clock')).join('');
  const mistakes=errors.length?row('Repair mistakes',errors.length+' missed. Explain each correction, then try again.','mistakes','again'):
    row('Test your recall','Answer the daily question before looking at your notes.','go:daily','bolt');
  return '<section><h2>Once every week</h2><p class="road-note">Start in week one. Replace one study session with review if errors are building up.</p>'+
    '<div class="box flat-list space">'+mistakes+
    (saved.length?row('Revisit bookmarks',saved.length+' saved facts. Recall the answer and one related fact.','startcards:saved','save'):'')+
    row('Learn from past papers','Try a question with the explanation closed. Check the source if the key is flagged.','go:review72','practice')+
    row('Update current affairs','Add dated events with a source. Review older cards and check for changes.','go:notebook','note')+
    row('Check your progress','Compare accuracy and lesson completion. Pick one weak subject for next week.','go:progress','progress')+
    '</div></section>'+
    '<section class="section"><h2>Stage checkpoints</h2><p class="road-note">Aim for 12 / 15. A lower score stays here for review while you continue learning.</p>'+
    '<div class="box flat-list space">'+(weak.length?weak.map(x=>row(esc(x.name),'Stage '+(x.p+1)+' · Best '+resultOf(x.p)[0]+'/15 · Review and retry','go:roadmap/stages/'+x.p,'again')).join(''):
      row('View stages',stages.filter(x=>resultOf(x.p)).length+' / '+stages.length+' checkpoints attempted','go:roadmap/stages','goal'))+'</div></section>'+
    '<section class="section"><h2>Final revision cycle</h2><p class="road-note">Repeat this seven-day cycle in your final weeks. Alternate mock tiers and check the latest SSC notice for exam timings.</p>'+
    '<div class="box final-cycle">'+
    '<h3>Days 1–2 · Rebuild weak topics</h3><p>Choose two weak units. Draw their maps from memory and check them against the revision sheets or chapter maps.</p>'+
    btn('Open mind maps','go:maps','mind','link')+
    '<h3>Days 3–4 · Test and correct</h3><p>Take the first mock below without notes. The next day, explain every wrong or skipped answer. Revisit the linked lessons.</p>'+
    '<h3>Days 5–6 · Switch tiers</h3><p>Take the other mock. Check whether the same mistakes return and retry the missed set.</p>'+
    '<div class="box flat-list">'+mocks+
    (latest>=0?row('Review last mock',esc(st.logs[latest].title)+' · '+st.logs[latest].right+' correct','go:report/'+latest,'chart'):'')+'</div>'+
    '<h3>Day 7 · Light recall</h3><p>Finish due cards. Check your dated notes and use your mistakes to choose next week’s topics.</p>'+
    btn('Open revision','go:revision','rev','link')+'</div></section>';
}

function roadmap(){
  if(slugArg==='unit'&&/^\d{1,4}$/.test(chapterSlug)){
    const unit=course.byLesson.get(subarg);
    if(unit)return unitPage(unit);
  }
  const c=courseStatus(),tab=['stages','exam'].includes(slugArg)?slugArg:'';
  const tabs=[['','My week'],['stages',stages.length+' stages'],['exam','Exam prep']];
  return before('Today','go:today')+'<h1>Study roadmap</h1>'+
    '<div class="between road-status"><span>'+c.count+' / '+L.length+' lessons</span><span>'+
    stages.filter(x=>resultOf(x.p)).length+' / '+stages.length+' checkpoints</span></div>'+bar(c.count,L.length)+
    '<nav class="collections" aria-label="Roadmap sections">'+tabs.map(([id,name])=>
      '<button type="button" data-do="go:roadmap'+(id?'/'+id:'')+'" '+(id===tab?'aria-current="page"':'')+'>'+name+'</button>').join('')+'</nav>'+
    (tab==='stages'?stagesPage(c):tab==='exam'?examPage():weekPage(c));
}

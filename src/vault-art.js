// Twilight bookplates for the eight subjects. All scenery is local SVG.
function vaultArt(s) {
  const skies = [
    ['#28245e','#8871c9','#ffba9a',534,41], // Parliament
    ['#421e52','#ba5c86','#ffbd76',236,49], // Red Fort
    ['#112e68','#587fbd','#fec8a4',285,39], // Himalayas
    ['#252957','#7867aa','#ffac86',474,51], // bank and skyline
    ['#11163e','#504895','#dc9cd5',279,38], // observatory
    ['#2c2453','#a16faa','#ffcbac',488,42], // Taj Mahal
    ['#15294b','#447f86','#ffc891',433,55], // wildlife
    ['#161847','#3b4d9d','#d18fcf',544,31]  // space flight
  ];
  if (!Number.isInteger(s) || !skies[s]) s = 0;
  const [night, violet, dawn, mx, my] = skies[s];
  const ink = '#100f2c', navy = '#221d45', dusk = '#453665', light = '#ffe2b0';
  const id = 'vArt' + s;
  const url = name => `url(#${id}${name})`;
  const path = (d, fill, opacity=1) => `<path fill="${fill}" opacity="${opacity}" d="${d}"/>`;
  const line = (d, stroke, width=1, opacity=1) =>
    `<path fill="none" stroke="${stroke}" stroke-width="${width}" opacity="${opacity}" d="${d}"/>`;
  const times = (n, f) => Array.from({length:n}, (_, i) => f(i)).join('');
  const use = (name, x, y, k=1, color=navy) =>
    `<use href="#${id}${name}" transform="translate(${x} ${y}) scale(${k})" fill="${color}"/>`;
  const stops = colors => colors.map((c,i) =>
    `<stop offset="${i/(colors.length-1)}" stop-color="${c}"/>`).join('');
  const gradient = (name, colors, across=false) =>
    `<linearGradient id="${id}${name}" x2="${+across}" y2="${+!across}">${stops(colors)}</linearGradient>`;
  // Fixed scatter keeps stars and windows still when the chapter rerenders.
  let seed = 368 + s;
  function rand(n) {
    seed = seed * 16807 % 2147483647;
    return Math.floor(n * seed / 2147483647);
  }
  const defs = `<defs>
    ${gradient('sky',[night,violet,dawn,dawn])}
    ${gradient('stone',[dusk,'#a5748a','#ffdda8','#ef9a71','#824e64'],true)}
    ${gradient('sand',[navy,'#6c3d5d','#c86e5d','#7c405a',navy],true)}
    ${gradient('water',[dawn,violet,navy])}
    <radialGradient id="${id}halo">
      <stop stop-color="#ffdfa8" stop-opacity=".85"/><stop offset="1" stop-color="${dawn}" stop-opacity="0"/>
    </radialGradient>
    <path id="${id}tree" d="M-3 0l1-26-11-11-2 1-4-2-4 1-3-3-4 1-3-6 3-1-1-2 3-5 5 1-1-4 4-5 4-1v-4l8-3 4 1 3-5 5 2 2-1 4 4 7 1-1 3 6 1 3 5-2 4 3 2 4-1 2 3 5 2-2 5-3 1 1 4-8 5-5-2-2 3h-4L2-25 4 0Zm-6-38 7 8-1-7ZM2-29l7-7H3Z" fill-rule="evenodd"/>
    <path id="${id}pine" d="M-2 0v-11l-16 4 7-10-5 2 8-14-6 3 8-14-5 3 7-13-4 3 8-25 8 25-4-2 6 12-5-3 8 14-5-2 8 13-5-2 7 10-16-4V0Z"/>
    <path id="${id}cloud" d="M0 0l38-3q8-6 18-3 8-7 22-3 23-12 47 0l28 1 19 4 44 3-108 .4-3 2-57 .5Z"/>
    <g id="${id}dome">
      <path d="M-19 0v-13h38V0ZM-24-14h48v-2h-48ZM-18-17q-5-14 9-20l8-5 1-11 1 11 8 5q14 6 9 20Z"/>
      ${path('M-14-17q-3-14 10-20-9 8-6 20ZM-16 0v-12h4V0Zm9 0v-12h3V0Z',light,.55)}
    </g>
    <pattern id="${id}lights" width="6" height="8" patternUnits="userSpaceOnUse">
      ${path('M0 0h2v2H0ZM3 4h2v2H3Z',light,.76)}
    </pattern>
    <filter id="${id}grain"><feTurbulence type="fractalNoise" baseFrequency=".73" numOctaves="2" stitchTiles="stitch"/></filter>
  </defs>`;
  const sky = path('M0 0H760V138H0Z',url('sky')) +
    `<circle cx="${mx}" cy="${my}" r="113" fill="${url('halo')}"/>` +
    times(68, i => `<circle cx="${rand(760)}" cy="${rand(66)}" r="${i%6 ? '.52' : '.89'}" fill="#fff2db" opacity=".${4+rand(6)}"/>`) +
    path(times(7, () => `M${rand(760)} ${5+rand(36)}l.7 2.6 2 .5-2 .5-.7 2.6-.7-2.6-2-.5 2-.5Z`),light,.88) +
    `<circle cx="${mx}" cy="${my}" r="${s===7 ? 12 : 21}" fill="#fff1c7"/>` +
    (s===4 ? line('M232 51q-4 9 49-6t45-20q-3-3-30 2','#ffbd91',3) : '') +
    `<g opacity=".25">${use('cloud',-14,38,.91,light)}${use('cloud',554,31,1.3,dawn)}
      ${use('cloud',120,59,.87,light)}${use('cloud',415,54,.74,light)}${use('cloud',603,66,.64,light)}</g>` +
    line('M0 43H101m8 0h44m-92-9h80m55 18h73m224-1h70m6 0h27m55-14h109m-87-6h28', light,.65,.47);

  function trees(pine=false) {
    const tree = pine ? 'pine' : 'tree';
    const side = [1.6,1.18,.86,1.12,.61,.82,.45,.55,.3];
    const edge = times(9,i=>use(tree,i*31,140,side[i],ink)+use(tree,760-i*31,140,side[i===0?0:9-i],ink));
    return times(12,i=>use(tree,i*22,124,.34+rand(65)/100,navy)+use(tree,760-i*22,124,.31+rand(63)/100,navy))+
      edge+path('M0 111Q209 124 323 138H0ZM760 107Q579 122 436 138H760Z',ink);
  }

  function garden(){
    return path('M0 120H760V138H0Z',navy) +
      path('M350 120h60l74 18H276Z',dusk) +
      line('M350 121l-63 17m124-17 63 17M347 123h65m-82 4h99m-115 5h130', light,.7,.37) +
      path('M157 119h196l-35 8H157ZM603 119H407l35 8h161Z',ink)+
      times(16, i => use('tree', 192+i*10,122,.2+rand(12)/100)+use('tree',568-i*10,122,.2+rand(12)/100)) +
      times(8, i=>`<circle fill="${light}" cx="${[269,292,311,330,430,449,468,491][i]}" cy="117" r="1.3"/>`);
  }

  function flag(){
    return line('M380 12V43',navy,1.6)+
      ['#ff983d','#fff','#198754'].map((c,i)=>path(`M381 ${13+i*4}c9-4 14 4 23 0v4c-9 4-14-4-23 0Z`,c)).join('')+
      '<circle cx="392" cy="19" r="1.7" fill="#182272"/>';
  }

  function parliament() {
    const arch = 'M209 57Q380 32 551 57';
    const xAt = i => Math.round(380 + 169 * Math.sin(i*.067));
    return path('M0 108V79q98-21 201 5t288 4q151-11 271-26v46Z',dusk,.36)+
      use('dome',165,90,.67,dusk)+use('dome',601,89,.61,dusk)+
      path('M0 119V88H118V77h21v10h47V74h20v24h330V84h32v-9h12v13h83V71h41v20h56v28Z',dusk,.78)+
      // Roof parapet, flag and colonnade on the curved sandstone plinth.
      flag()+
      path('M290 52V42h41v-5h22v-4h54v4h22v5h41v10Z',url('sand'))+
      line('M290 42h41v-5h22v-4h54v4h22v5h41',light,1.2)+
      path(arch+'V112Q380 129 209 112Z',navy)+
      path('M209 88Q380 76 551 88V116Q380 127 209 116Z',url('sand'))+
      path(arch+'L548 50Q380 23 212 50Z',url('stone'))+
      line('M212 50Q380 23 548 50',light,1.3)+
      line(arch,dusk,3)+line('M206 60Q380 35 554 60',light,1.1)+
      line('M209 90Q380 78 551 90',light,2)+
      line('M209 94Q380 84 551 94 M209 109Q380 114 551 109',navy,2)+
      times(43,i=>{
        const dx=i-21, x=xAt(dx), y=48+Math.round(12*((x-380)/169)**2);
        const w=Math.max(2,Math.round(4*Math.cos(dx*.067)));
        return path(`M${x-w/2} ${y}h${w}v${36-(y-48)/2}h-${w}Z`,i%5===1?'#ffd492':'#f9b989')+
          line(`M${x} ${y}v${36-(y-48)/2}`,'#ae6977',1.45) +
          path(`M${x-w/2} ${96-Math.floor((y-48)/4)}v10h${w}v-10Z`,navy);
      })+
      line('M213 66Q380 42 547 66 M212 84Q380 71 548 84',light,.68,.75)+
      path('M348 119V85h64v34Z',url('sand'))+
      path('M345 85v-3h70v3ZM352 117h56v3h-56Z',light)+
      path(times(3,i=>`M${358+i*17} 117V99a5 6 0 0 1 10 0v18Z`),ink)+
      line('M355 89v26M372 89v26M389 89v26M406 89v26',light,2)+
      garden()+trees();
  }

  function fort() {
    // Battlements, chhatris, flanking bastions and the central pointed gateway.
    const crenels = (x,y,n) => path(`M${x} ${y}`+'v-4l3-2 3 2v4h2'.repeat(n)+'v3h-'+8*n+'Z','#b05351');
    function bastion(x) {
      return use('dome',x,63,.74,'#aa534f')+
        path(`M${x-17} 61h34v50h-34ZM${x-23} 77h46v40h-46Z`,url('sand'))+
        crenels(x-24,76,6)+
        line(`M${x-21} 62h42M${x-24} 80h48m-47 22h46`,light,1.8)+
        path(times(5,i=>`M${x-17+i*8} 86h3v7h-3Z`),navy);
    }
    return path('M0 81H760v42H0Z','#9c5059')+crenels(0,81,95)+
      line('M0 86H760M0 103H760',light,1.4,.7)+
      path('M293 54H467v65H293Z',url('sand'))+
      line('M293 53H467M293 71H467M293 74H467',light,2)+
      path('M322 45h116v10H322Z','#9c5059')+
      times(7,i=>use('dome',332+16*i,46,.34,light))+
      flag()+
      path('M335 116V58h90v58Z','#ae5454')+
      path('M343 116V64h74v52Z','#823c4b')+
      path('M356 119V90q0-9 24-21 24 12 24 21v29Z',ink)+
      path('M365 119v-22q0-7 15-15 15 8 15 15v22Z','#5c3446')+
      path('M370 119v-19q0-6 10-11 10 5 10 11v19Z',ink)+
      line('M351 114V89q0-12 29-24 29 12 29 24v25 M342 114V62h76v52',light,1.3)+
      [228,299,461,532].map(bastion).join('')+garden()+trees();
  }

  function ranges() {
    const summits = 'M0 76l70-24 42 12 49-31 45 18 26-9 63 27 31-9 65-42 15 8 8-3 34 31 24-8 49 23 32-27 18 2 26-13 38 25 48-9L760 65V112H0Z';
    return path('M0 43l108 12 76-32 71 30 47-14 48 17 58-17 62-7 60 22 91-31 139 18v61H0Z','#827dab')+
      path(summits,'#575988')+
      path('M112 64l49-31-16 24 23-8 25 15-29-10-24 13 4-9ZM206 51l26-9-5 12 27 5-24 2-22-6ZM302 79l89-61-19 29-13-3-11 20 8-13-23 14 11-5-24 17ZM391 18l15 8 8-3 34 31-10-3-18-16-4 9-13-9 6 18-14-20-8 4 6-11ZM445 55l27-9-10 16 14-9 19 16-27-7-17 9ZM521 69l32-27 18 2 26-13-17 26-5-9-32 13 8-11Z','#ffe1c7')+
      path('M0 80l80-20 54 20 65-6 39 8 86-15 43 5 24-54-13 45 28-7 18 13 53 11 75-20 45 15 37-12 126-4v46H0Z','#394175')+
      path('M0 48q96-6 168 17t163 18q45-7 98 1 85 9 132-14t199-19v52H0Z','#2b325a');
  }

  function lake() {
    return path('M0 95H760V138H0Z',url('water'))+
      line(times(40, ()=>`M${mx-6+rand(52)} ${95+rand(43)}h${rand(58)}`),light,1,.42)+
      line(times(40, ()=>`M${111+rand(526)} ${96+rand(43)}h${rand(112)}`),dusk,.86,.54)+
      path('M0 92Q196 84 294 98l41 6-72 5L0 121ZM760 84Q567 87 477 99l-25 7 129 8 179 7Z',navy)+
      path('M0 87Q108 112 210 115t146 23H0ZM760 104Q507 114 436 138H760Z',ink);
  }

  function bank() {
    const skyline = times(41,i=>{
      const x=i*19,y=39+rand(46);
      const d=`M${x} ${y}h17v85h-17Z`;
      return path(d,dusk)+path(d,url('lights'),.72)+path(`M${x} ${y}h4v85h-4Z`,navy)+line(`M${x+8} ${y}v-${rand(11)}`,navy,1);
    });
    return skyline + path('M0 108l150-20 24 3 33-10 340-5 128 10 85-12v46H0Z',navy)+
      path('M208 120V71h344v49Z',url('sand'))+
      path(times(32,i=>`M${219+i*10} 78h4v9h-4Zm0 15h4v14h-4Z`),light,.74)+
      line('M204 71H556M204 89H556',light,1.5)+
      path('M298 115V60H462V115Z',navy)+
      path('M286 60l94-36 94 36v5H286Z',url('stone'))+
      path('M309 57l71-27 71 27Z',dusk)+
      line('M284 60l96-37 96 37 M292 66H468 M298 113H462',light,1.8)+
      times(10,i=>path(`M${299+i*17} 66h13v3h-2v40h2v3h-13v-3h2V69h-2Z`,url('stone')))+
      path('M298 113h164v8H298Z',url('stone'))+
      line('M298 117h164M298 120h164',navy)+garden()+trees();
  }

  function observatory() {
    return path('M0 85l54-26 70 13 39-20 66 26 46-9 80 14 84-39 44 9 73-12 23 9 57-3 38 10 86-9v73H0Z',dusk)+
      path('M0 82q122-25 228 2t213-3 319 5v52H0Z',navy)+
      line('M28 8l88 22 47-10 25 16m313 1 52-22 23 2 26 30',light,.8,.54)+
      [[28,8],[116,30],[163,20],[188,36],[501,37],[553,15],[576,17],[602,47]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="2" fill="${light}"/>`).join('')+
      path('M325 114V77a55 55 0 0 1 110 0v37Z','#28204b')+
      path('M325 78a55 55 0 0 1 57-56q-36 14-34 56ZM380 27q-21 19-20 50h6q-1-32 14-50Z','#a99acb')+
      line('M325 78a55 55 0 0 1 110 0M313 78h134',light,2)+
      path('M392 22l16 6 21 43-23 5Z',ink)+
      path('M400 44l34-34 15 15-39 30Z',ink)+
      line('M400 44l34-34 15 15M430 14l14 15',light,2)+
      path('M325 82h110v32H325Z',url('sand'))+
      path(times(8,i=>`M${333+13*i} 87h5v11h-5Z`),light)+
      path('M0 99Q120 117 265 109t226 1q93 9 269-12v40H0Z',ink)+trees(true);
  }

  function taj() {
    const towers=[218,284,476,542].map((x,i)=>{
      const y=i===1||i===2 ? 60 : 43;
      return use('dome',x,y,.32,light)+path(`M${x-5} ${y}h10l2 79h-14Z`,url('stone'))+
        line(`M${x-8} ${y}h16m-16 14h16m-16 14h16m-16 14h16`,light,2);
    });
    const arch = (x,y,h,w,color=navy) => path(`M${x} ${y}v-${h}q0-4 ${w/2}-9 ${w/2} 5 ${w/2} 9v${h}Z`,color);
    return path('M0 97q58-17 168-11t228 8q170-19 364-2v46H0Z',dusk)+towers+
      use('dome',380,79,1.42,light)+
      use('dome',332,80,.6,light)+use('dome',428,80,.6,light)+
      path('M311 118V76h42v-9h54v9h42v42Z','#ffcfaa')+
      path('M311 118V76l11-5v47Zm127 0V71l11 5v42Z',dusk,.46)+
      line('M351 65V117m58-52v52 M355 117V69h50v48',light,2)+
      arch(362,118,34,36,dusk)+arch(370,118,19,20,ink)+
      times(4,i=>arch([323,338,413,428][i],96,7,9)+arch([323,338,413,428][i],116,8,9))+
      path('M192 114h376v9H192Z',url('stone'))+
      line('M192 114h376M192 119h376',light,1.4)+garden()+
      path('M365 122h30l31 16h-92Z',url('water'))+
      times(6,i=>use('pine',344-i*18,126,.32+i*.04,ink)+use('pine',416+i*18,126,.32+i*.04,ink))+
      trees();
  }

  function forest() {
    return path('M0 85q109-36 278-27 57 3 93 21 41 7 98-22 114-54 291-25v75H0Z','#356073')+
      path('M0 56Q200 43 401 91q157-30 359-32v42H0Z','#274156')+
      times(52,i=>use('pine',i*15,97,.12+rand(32)/100,'#203a49'))+
      lake()+
      path('M0 119q295-26 381-4l34 6-71 17H0Z',ink)+
      // Stag at the water's edge.
      path('M310 116l10-18-4-13-5-7 10 5q20 1 30-4l7-18 8-1 7 6-3 3-7-1-5 19-9 11 2 19-3 1-5-19-16-2-14 20ZM321 116l3-23 3 2-3 21ZM350 92l12 23h-3l-14-22Z',ink)+
      line('M361 62l-1-8-9-6-3-7m8 10-2-10 2-6m4 19 2-8-2-7m4 23 5-11 1-11m-1 12 7-6 2-6m-12 16 10-4',ink,1.9)+
      path('M357 64l-8-9 12 4 9-4-6 9Z',ink)+trees(true);
  }

  function launch() {
    return path('M0 86q121-42 311-4 154 19 247-4t202-12v72H0Z',night)+
      line('M40 54l233-42M520 39l130-26',light,1,.64)+
      path('M366 85l-26 53h79l-25-53Z','#ff9d71',.6)+
      path('M372 78l-12 60h38l-10-60Z',light)+
      path('M376 84l-2 52h11l-1-52Z','#fffbe9')+
      path('M370 81V37q0-17 10-26 10 9 10 26v44ZM359 88V54l6-10 5 10v34ZM390 88V54l5-10 6 10v34Z','#eee6e5')+
      path('M380 11q10 9 10 26v44h-8V36ZM359 88V55h4v33ZM397 88V55h4v33Z','#9793ba')+
      line('M370 39h20m-20 27h20m-31 21h11m20 0h11',navy,4)+
      line('M370 52h20',dawn,4)+
      times(38,i=>`<circle cx="${109+i*15}" cy="${124+rand(20)}" r="${19+rand(15)}" fill="${violet}"/>`)+
      `<circle cx="380" cy="127" r="86" fill="${url('halo')}"/>`+
      path('M0 93q322 50 760 0v45H0Z',ink)+trees();
  }

  function scene() {
    return [parliament,fort,()=>ranges()+lake()+trees(true),bank,observatory,taj,forest,launch][s]();
  }
  const birds = s===4 || s===7 ? '' : line('M251 31q5 0 7 4 2-6 7-6m11-8q3 0 5 3 2-4 6-5m-45 21q3 0 5 3 2-4 5-4',ink,1.3);
  return `<svg width="100%" viewBox="0 0 760 138" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    ${defs}${sky}${scene()}${birds}
    <rect width="760" height="138" opacity=".16" filter="${url('grain')}"/>
  </svg>`;
}

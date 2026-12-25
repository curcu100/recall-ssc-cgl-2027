const glyphs={
home:'M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5.2v-6.6H9.2V21H4a1 1 0 0 1-1-1Z',
book:'M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14',
subjects:'M3 4.5v15M7.5 4.5v15M12 7v12.5M16 4.5l4.5 15',
practice:'M15 5l4 4M4 16 17 3a1.4 1.4 0 0 1 2 0l2 2a1.4 1.4 0 0 1 0 2L8 20l-5 1Z',
rev:'m12 3 10 5-10 5L2 8zM2 12l10 5 10-5M2 16l10 5 10-5',
search:'M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 1 1 15 0Zm-2 5.5 5 5',
settings:'M9.5 3 10 1.9h4l.8 2.6 2.2 1.2 2.6-.6 2 3.6-1.9 2v2.6l1.9 2-2 3.5-2.6-.5-2.2 1.2-.8 2.6h-4l-.8-2.6L7 18.3l-2.6.5-2-3.5 1.9-2v-2.6l-1.9-2 2-3.6 2.6.6 2.2-1.2Z M15.5 12a3.5 3.5 0 1 1-7 0 3.5 3.5 0 0 1 7 0',
arrow:'M4.5 12h15m-6.5-6.5L19.5 12 13 18.5',
back:'M19.5 12h-15m6.5-6.5L4.5 12l6.5 6.5',
right:'m9 6 6 6-6 6',
close:'m6 6 12 12M6 18 18 6',
clock:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M12 7v5l3 2',
cal:'M3 6h18v15H3zM7 3v5m10-5v5M3 11h18',
goal:'M21 12a9 9 0 1 1-9-9M17 12a5 5 0 1 1-5-5M12 12l6-6M17 7V4l3-3v3h3l-3 3z',
bolt:'M13.5 2 4 13.5h6.8L10 22l10-11.5h-6.8Z',
save:'M5 4q0-1 1-1h12q1 0 1 1v17l-7-5-7 5Z',
tick:'m4.5 12.5 5 5 10-10.5',
again:'M4 12a8 8 0 1 1 2.4 5.7M4 5v7h7',
plus:'M12 4v16M4 12h16',
minus:'M4 12h16',
export:'M12 3v12m-5-5 5 5 5-5M4 15v6h16v-6',
link:'M10 5H4v15h15v-6M13 4h7v7M20 4 10 14',
bulb:'M9 17h6c0-4 4-4 4-9a7 7 0 1 0-14 0c0 5 4 5 4 9zm0 4h6',
star:'m12 2 3.1 6.4 7 1-5 5 1.1 7-6.2-3.3-6.2 3.3 1.1-7-5-5 7-1Z',
chart:'M4 20V9m6 11V4m6 16v-7m5 7H2',
note:'M4 3h16v18H4zM8 8h8m-8 4h8m-8 4h4',
fire:'M12 22c-8 0-11-9-5-15 0 4 2 4 2 4s4-3 3-10c9 6 12 21 0 21Z',
more:'M4 6h16M4 12h16M4 18h16',
info:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M12 11v5M12 7v.5',
flag:'M5 21V3m0 1c6-4 9 4 15 0v10c-6 4-9-4-15 0',
shield:'M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6l-8-3Z',
moon:'M20 14.5A8.5 8.5 0 0 1 9.5 4a7 7 0 1 0 10.5 10.5Z',
sun:'M12 4V2m0 20v-2M4 12H2m20 0h-2M5.6 5.6 4.2 4.2m15.6 15.6-1.4-1.4M18.4 5.6l1.4-1.4M4.2 19.8l1.4-1.4M16 12a4 4 0 1 1-8 0 4 4 0 0 1 8 0Z',
monitor:'M3 5h18v12H3zM8 21h8m-4-4v4',
download:'M12 3v12m-4-4 4 4 4-4M4 19h16',
layers:'m12 3 9 4.5-9 4.5L3 7.5 12 3Zm-9 9 9 4.5 9-4.5M3 16.5l9 4.5 9-4.5',
alert:'M12 9v4m0 4h.01M10.3 3.9 2.6 17.5A2 2 0 0 0 4.3 20h15.4a2 2 0 0 0 1.7-2.5L13.7 3.9a2 2 0 0 0-3.4 0Z'
};
function I(id,size=19,fill=false){
  return '<svg aria-hidden="true" width="'+size+'" height="'+size+'" viewBox="0 0 24 24" fill="'+(fill?'currentColor':'none')+'" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="'+(glyphs[id]||glyphs.book)+'"/></svg>';
}
const logo='<svg viewBox="0 0 40 40" width="34" height="34" aria-hidden="true"><defs><linearGradient id="lgBg" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#133326"/><stop offset="100%" stop-color="#071510"/></linearGradient><linearGradient id="lgPg" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#6ee7b7"/><stop offset="100%" stop-color="#10b981"/></linearGradient></defs><rect x=".5" y=".5" width="39" height="39" rx="11.5" fill="url(#lgBg)" stroke="#34d399" stroke-opacity=".38"/><path d="M9.5 12.2q5.8-2.2 10.5 3.6v14.8q-4.7-4.8-10.5-3.8Z" fill="url(#lgPg)"/><path d="M30.5 12.2q-5.8-2.2-10.5 3.6v14.8q4.7-4.8 10.5-3.8Z" fill="#059669" opacity=".9"/><path d="M19.4 15.8h1.2v14.6h-1.2z" fill="#022c22" opacity=".45"/><path d="M15.8 6.4q5.4.8 7.5 6.3l-2.6 2.5q-4.2-3.4-4.9-8.8" fill="#fbbf24"/></svg>';
const pictos=[
'<path d="M3 12 18 4l15 8v2H3zM6 28h24M3 32h30M7 17v8m5-8v8m6-8v8m6-8v8m5-8v8"/><circle cx="18" cy="10" r="1"/>',
'<path d="M3 32h30M6 32V16h24v16M4 16h28M9 13a9 9 0 0 1 18 0M18 2v3M4 13V7m28 6V7M9 20v5m18-5v5M14 32v-8q4-9 8 0v8"/>',
'<circle cx="18" cy="18" r="14"/><ellipse cx="18" cy="18" rx="6" ry="14"/><path d="M4 18h28M7 10q11 4 22 0M7 26q11-4 22 0"/>',
'<path d="M5 31V20h5v11m5 0V15h5v16m5 0V11h5v20M3 31h30M4 15l8-7 6 2 11-7m-7 0h7v6"/>',
'<ellipse cx="18" cy="18" rx="16" ry="6"/><ellipse cx="18" cy="18" rx="16" ry="6" transform="rotate(60 18 18)"/><ellipse cx="18" cy="18" rx="16" ry="6" transform="rotate(-60 18 18)"/><circle cx="18" cy="18" r="1.8" fill="currentColor"/>',
'<path d="M10 5h16v8q0 10-8 10t-8-10ZM10 8H4q0 11 7 10M26 8h6q0 11-7 10M18 23v5m-7 4h14m-11-4h8l2 4H12Z"/>',
'<path d="M7 27C-2 6 22 12 30 3c2 29-16 30-23 24Zm-3 6 19-18M12 25l1-7m4 2 6-1"/>',
'<path d="M8 5h24v24q0 3-3 3H7q-4 0-4-4V12h5v16q0 4-2 4M13 11h7v7h-7zm11 0h4m-4 6h4m-15 6h15m-15 4h10"/>'
];
function pic(n){return '<span class="pic p'+n+'"><svg aria-hidden="true" viewBox="0 0 36 36" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">'+pictos[n]+'</svg></span>';}

function nightScene(){
  const stars=[
    [138,34,1.1,.45],[188,20,1.4,.75],[222,52,.9,.5],[260,26,1.6,.85],
    [296,64,1,.45],[328,22,1.2,.65],[382,36,.85,.4],[414,28,1.5,.8],
    [438,76,1,.55],[396,84,.9,.45],[208,88,.85,.38],[446,48,1.1,.6]
  ].map(([x,y,r,o])=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="#ecfdf5" opacity="'+o+'"/>').join('');
  const cols=Array.from({length:21},(_,i)=>{
    const x=188+i*11.5;
    const arch=i%3===1?'<circle cx="'+(x+2.2)+'" cy="196" r="1.4" fill="#fbbf24" opacity=".28"/>':'';
    return '<rect x="'+x+'" y="176" width="4.2" height="46" rx=".9" fill="#173a2d"/>'+arch;
  }).join('');
  const arches=Array.from({length:7},(_,i)=>{
    const x=202+i*32;
    return '<path d="M'+x+' 222v-14a7 7 0 0 1 14 0v14z" fill="#fbbf24" opacity=".1"/>';
  }).join('');
  return '<svg class="scene" viewBox="0 0 460 280" aria-hidden="true" preserveAspectRatio="xMaxYMax meet">'+
    '<defs>'+
      '<linearGradient id="amSky" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#050b09"/><stop offset="52%" stop-color="#081712"/><stop offset="100%" stop-color="#0b2219"/></linearGradient>'+
      '<radialGradient id="amAura" cx="80%" cy="32%" r="52%"><stop offset="0%" stop-color="#34d399" stop-opacity=".2"/><stop offset="45%" stop-color="#10b981" stop-opacity=".07"/><stop offset="100%" stop-color="#050b09" stop-opacity="0"/></radialGradient>'+
      '<radialGradient id="moonHalo" cx="50%" cy="50%" r="50%"><stop offset="0%" stop-color="#fde68a" stop-opacity=".35"/><stop offset="55%" stop-color="#f59e0b" stop-opacity=".08"/><stop offset="100%" stop-color="#f59e0b" stop-opacity="0"/></radialGradient>'+
      '<linearGradient id="moonDisc" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#fef3c7"/><stop offset="100%" stop-color="#f59e0b"/></linearGradient>'+
      '<mask id="moonMask"><rect width="460" height="280" fill="#fff"/><circle cx="378" cy="86" r="24" fill="#000"/></mask>'+
      '<linearGradient id="edgeFade" x1="0" x2="1"><stop offset="0%" stop-color="#000" stop-opacity="0"/><stop offset="32%" stop-color="#fff" stop-opacity=".82"/><stop offset="58%" stop-color="#fff"/></linearGradient>'+
      '<mask id="amMask"><rect width="460" height="280" fill="url(#edgeFade)"/></mask>'+
    '</defs>'+
    '<g mask="url(#amMask)">'+
      '<rect width="460" height="280" fill="url(#amSky)"/>'+
      '<rect width="460" height="280" fill="url(#amAura)"/>'+
      stars+
      '<circle cx="364" cy="96" r="90" fill="url(#moonHalo)"/>'+
      '<circle cx="364" cy="96" r="27" fill="url(#moonDisc)" mask="url(#moonMask)" opacity=".92"/>'+
      '<path fill="#0a2018" d="M0 220 Q110 174 205 200 T370 182 Q420 166 460 178 V280 H0Z"/>'+
      '<path fill="#0f2d22" opacity=".55" d="M120 228 Q225 190 330 212 T460 198 V280 H120Z"/>'+
      '<g transform="translate(298 86)">'+
        '<line x1="0" y1="0" x2="0" y2="82" stroke="#94a3b8" stroke-width="1.6"/>'+
        '<circle cx="0" cy="-2" r="2" fill="#fbbf24"/>'+
        '<path d="M1 2 Q16 -4 34 2 V20 Q16 14 1 20Z" fill="#f8fafc" opacity=".94"/>'+
        '<path d="M1 2 Q16 -4 34 2 V8.2 Q16 2.2 1 8.2Z" fill="#fb923c"/>'+
        '<path d="M1 13.8 Q16 7.8 34 13.8 V20 Q16 14 1 20Z" fill="#10b981"/>'+
        '<circle cx="17" cy="11" r="2.2" fill="none" stroke="#1d4ed8" stroke-width=".95"/>'+
      '</g>'+
      '<path fill="#113126" d="M240 164 Q306 118 372 164 Z"/>'+
      '<path fill="#20523f" opacity=".65" d="M240 164 Q306 118 372 164 L366 164 Q306 123 246 164 Z"/>'+
      '<rect x="303" y="128" width="6" height="10" rx="1.5" fill="#173d2f"/>'+
      '<path fill="#0d261d" d="M174 164 Q308 148 446 166 V242 H174Z"/>'+
      '<path fill="#2c7056" opacity=".65" d="M174 164 Q308 148 446 166 V169.5 Q308 151.5 174 167.5Z"/>'+
      '<rect x="180" y="173" width="258" height="3" fill="#34d399" opacity=".3"/>'+
      arches+
      cols+
      '<rect x="164" y="220" width="296" height="8" rx="2" fill="#091a14"/>'+
      '<path fill="#07140f" d="M242 228 L266 204 H348 L372 228Z"/>'+
      '<path fill="#34d399" opacity=".14" d="M266 204 H348 L356 211 H258Z"/>'+
      '<path fill="#030806" d="M0 242 Q125 224 258 242 T460 232 V280 H0Z"/>'+
      '<path stroke="#34d399" stroke-opacity=".22" stroke-width="1" fill="none" d="M168 246 Q290 232 456 244"/>'+
    '</g></svg>';
}

function dayScene(){
  const cols=Array.from({length:21},(_,i)=>{
    const x=188+i*11.5;
    return '<rect x="'+x+'" y="176" width="4.2" height="46" rx=".9" fill="#b77746" opacity=".7"/>';
  }).join('');
  return '<svg class="scene" viewBox="0 0 460 280" aria-hidden="true" preserveAspectRatio="xMaxYMax meet">'+
    '<defs>'+
      '<linearGradient id="dSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#c9e9dc"/><stop offset="65%" stop-color="#eaf5e3"/><stop offset="100%" stop-color="#faf0d2"/></linearGradient>'+
      '<linearGradient id="dEdge" x1="0" x2="1"><stop offset="0%" stop-color="#000" stop-opacity="0"/><stop offset="30%" stop-color="#fff" stop-opacity=".85"/><stop offset="56%" stop-color="#fff"/></linearGradient>'+
      '<mask id="dMask"><rect width="460" height="280" fill="url(#dEdge)"/></mask>'+
    '</defs>'+
    '<g mask="url(#dMask)">'+
      '<rect width="460" height="280" fill="url(#dSky)"/>'+
      '<circle cx="364" cy="96" r="46" fill="#fcd38d" opacity=".9"/>'+
      '<path fill="#9bc7b1" d="M0 220 Q110 174 205 200 T370 182 Q420 166 460 178 V280 H0Z"/>'+
      '<g transform="translate(298 86)">'+
        '<line x1="0" y1="0" x2="0" y2="82" stroke="#5b543f" stroke-width="1.6"/>'+
        '<circle cx="0" cy="-2" r="2" fill="#b7791f"/>'+
        '<path d="M1 2 Q16 -4 34 2 V20 Q16 14 1 20Z" fill="#ffffff"/>'+
        '<path d="M1 2 Q16 -4 34 2 V8.2 Q16 2.2 1 8.2Z" fill="#ed8936"/>'+
        '<path d="M1 13.8 Q16 7.8 34 13.8 V20 Q16 14 1 20Z" fill="#16a34a"/>'+
        '<circle cx="17" cy="11" r="2.2" fill="none" stroke="#1d4ed8" stroke-width=".95"/>'+
      '</g>'+
      '<path fill="#d49363" d="M240 164 Q306 118 372 164 Z"/>'+
      '<path fill="#d18d58" d="M174 164 Q308 148 446 166 V242 H174Z"/>'+
      '<path fill="#f7d59c" d="M174 164 Q308 148 446 166 V170 Q308 152 174 168Z"/>'+
      cols+
      '<path fill="#0f5a44" opacity=".88" d="M0 242 Q125 224 258 242 T460 232 V280 H0Z"/>'+
    '</g></svg>';
}
const artDark=nightScene(), artLight=dayScene();
function getArt(){return document.documentElement.dataset.theme==='light'?artLight:artDark;}

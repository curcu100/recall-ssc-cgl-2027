const glyphs={
home:'M3 10 12 3l9 7v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1Z',
book:'M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14',
subjects:'M3 4v16M7 4v16M11 7v13M15 4l5 16',
practice:'M15 5l4 4M4 16 17 3a1.4 1.4 0 0 1 2 0l2 2a1.4 1.4 0 0 1 0 2L8 20l-5 1Z',
rev:'m12 3 10 5-10 5L2 8zM2 12l10 5 10-5M2 16l10 5 10-5',
search:'M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 1 1 15 0Zm-2 5.5 5 5',
settings:'M9.5 3 10 1.9h4l.8 2.6 2.2 1.2 2.6-.6 2 3.6-1.9 2v2.6l1.9 2-2 3.5-2.6-.5-2.2 1.2-.8 2.6h-4l-.8-2.6L7 18.3l-2.6.5-2-3.5 1.9-2v-2.6l-1.9-2 2-3.6 2.6.6 2.2-1.2Z M15.5 12a3.5 3.5 0 1 1-7 0 3.5 3.5 0 0 1 7 0',
arrow:'M4 12h16m-7-7 7 7-7 7',
back:'M20 12H4m7-7-7 7 7 7',
right:'m9 6 6 6-6 6',
close:'m6 6 12 12M6 18 18 6',
clock:'M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0M12 7v5l3 2',
cal:'M3 6h18v15H3zM7 3v5m10-5v5M3 11h18',
goal:'M21 12a9 9 0 1 1-9-9M17 12a5 5 0 1 1-5-5M12 12l6-6M17 7V4l3-3v3h3l-3 3z',
bolt:'M14 2 4 14h7l-1 8 10-12h-7Z',
save:'M5 4q0-1 1-1h12q1 0 1 1v17l-7-5-7 5Z',
tick:'m4 12 5 5 11-11',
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
info:'M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0M12 11v5M12 7v.5',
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
  return '<svg aria-hidden="true" width="'+size+'" height="'+size+'" viewBox="0 0 24 24" fill="'+(fill?'currentColor':'none')+'" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"><path d="'+(glyphs[id]||glyphs.book)+'"/></svg>';
}
const logo='<svg viewBox="0 0 40 40" width="34" height="34" aria-hidden="true"><rect width="40" height="40" rx="11" fill="#0d231b" stroke="#34d399" stroke-opacity=".35"/><path d="M9 11q6-2 11 4v15q-5-5-11-4Z" fill="#34d399"/><path d="M31 11q-6-2-11 4v15q5-5 11-4Z" fill="#10b981" opacity=".82"/><path d="M16 5q6 1 8 7l-3 3q-5-4-5-10" fill="#fbbf24"/></svg>';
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
function pic(n){return '<span class="pic p'+n+'"><svg aria-hidden="true" viewBox="0 0 36 36" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round">'+pictos[n]+'</svg></span>';}

function nightScene(){
  const stars=[[92,38,1.2],[148,26,1.5],[195,58,1],[238,22,1.6],[275,72,1.1],[312,30,1.4],[410,44,1.3],[432,88,1],[380,68,0.9],[170,84,0.9]].map(([x,y,r])=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="#ecfdf5" opacity=".75"/>').join('');
  const cols=Array.from({length:22},(_,i)=>{
    const x=165+i*11.5;
    return '<rect x="'+x+'" y="178" width="4.5" height="44" rx="1" fill="#17382b"/>';
  }).join('');
  return '<svg class="scene" viewBox="0 0 460 280" aria-hidden="true" preserveAspectRatio="xMaxYMax meet">'+
    '<defs>'+
      '<radialGradient id="amGlow" cx="76%" cy="38%" r="48%"><stop offset="0%" stop-color="#34d399" stop-opacity=".28"/><stop offset="48%" stop-color="#10b981" stop-opacity=".09"/><stop offset="100%" stop-color="#07140f" stop-opacity="0"/></radialGradient>'+
      '<radialGradient id="moonGlow" cx="50%" cy="50%" r="50%"><stop offset="0%" stop-color="#fbbf24" stop-opacity=".95"/><stop offset="65%" stop-color="#f59e0b" stop-opacity=".85"/><stop offset="100%" stop-color="#fbbf24" stop-opacity="0"/></radialGradient>'+
      '<linearGradient id="edgeFade" x1="0" x2="1"><stop offset="0%" stop-color="#000" stop-opacity="0"/><stop offset="28%" stop-color="#fff" stop-opacity=".85"/><stop offset="55%" stop-color="#fff"/></linearGradient>'+
      '<mask id="amMask"><rect width="460" height="280" fill="url(#edgeFade)"/></mask>'+
    '</defs>'+
    '<g mask="url(#amMask)">'+
      '<rect width="460" height="280" fill="#07140f"/>'+
      '<rect width="460" height="280" fill="url(#amGlow)"/>'+
      stars+
      '<circle cx="348" cy="108" r="78" fill="url(#moonGlow)" opacity=".2"/>'+
      '<circle cx="348" cy="108" r="36" fill="#fde68a" opacity=".92"/>'+
      '<path fill="#0b241c" d="M0 218 Q95 168 175 196 T335 178 Q405 152 460 174 V280 H0Z"/>'+
      '<g transform="translate(284 72)">'+
        '<line x1="0" y1="0" x2="0" y2="86" stroke="#94a3b8" stroke-width="1.8"/>'+
        '<circle cx="0" cy="-2" r="2.2" fill="#fbbf24"/>'+
        '<path d="M1 2 Q17 -5 36 2 V22 Q17 15 1 22Z" fill="#f8fafc" opacity=".92"/>'+
        '<path d="M1 2 Q17 -5 36 2 V9 Q17 2 1 9Z" fill="#fb923c"/>'+
        '<path d="M1 15 Q17 8 36 15 V22 Q17 15 1 22Z" fill="#10b981"/>'+
        '<circle cx="18" cy="12" r="2.4" fill="none" stroke="#1e3a8a" stroke-width="1"/>'+
      '</g>'+
      '<path fill="#0f2b21" d="M148 164 Q290 144 438 168 V246 H148Z"/>'+
      '<path fill="#1e4d3a" d="M148 164 Q290 144 438 168 V173 Q290 149 148 169Z"/>'+
      '<rect x="155" y="176" width="270" height="4" fill="#2c6f53" opacity=".65"/>'+
      cols+
      '<rect x="140" y="220" width="320" height="8" rx="2" fill="#0d231b"/>'+
      '<path fill="#091a14" d="M225 228 L250 202 H334 L360 228Z"/>'+
      '<path fill="#34d399" opacity=".16" d="M250 202 H334 L344 210 H240Z"/>'+
      '<path fill="#040c09" d="M0 242 Q120 226 245 244 T460 232 V280 H0Z"/>'+
      '<path stroke="#34d399" stroke-opacity=".22" stroke-width="1.2" fill="none" d="M140 248 Q260 234 450 246"/>'+
    '</g></svg>';
}

function dayScene(){
  return '<svg class="scene" viewBox="0 0 460 280" aria-hidden="true" preserveAspectRatio="xMaxYMax meet">'+
    '<defs>'+
      '<linearGradient id="dSky" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#c6e8da"/><stop offset="1" stop-color="#f9efd0"/></linearGradient>'+
      '<linearGradient id="dEdge" x1="0" x2="1"><stop offset="0%" stop-color="#000" stop-opacity="0"/><stop offset="30%" stop-color="#fff" stop-opacity=".85"/><stop offset="55%" stop-color="#fff"/></linearGradient>'+
      '<mask id="dMask"><rect width="460" height="280" fill="url(#dEdge)"/></mask>'+
    '</defs>'+
    '<g mask="url(#dMask)">'+
      '<rect width="460" height="280" fill="url(#dSky)"/>'+
      '<circle cx="348" cy="108" r="52" fill="#fbd38d" opacity=".88"/>'+
      '<path fill="#95c2aa" d="M0 218 Q95 168 175 196 T335 178 Q405 152 460 174 V280 H0Z"/>'+
      '<g transform="translate(284 72)">'+
        '<line x1="0" y1="0" x2="0" y2="86" stroke="#5b543f" stroke-width="1.8"/>'+
        '<circle cx="0" cy="-2" r="2.2" fill="#b7791f"/>'+
        '<path d="M1 2 Q17 -5 36 2 V22 Q17 15 1 22Z" fill="#ffffff"/>'+
        '<path d="M1 2 Q17 -5 36 2 V9 Q17 2 1 9Z" fill="#ed8936"/>'+
        '<path d="M1 15 Q17 8 36 15 V22 Q17 15 1 22Z" fill="#16a34a"/>'+
        '<circle cx="18" cy="12" r="2.4" fill="none" stroke="#1e3a8a" stroke-width="1"/>'+
      '</g>'+
      '<path fill="#cd8b59" d="M148 164 Q290 144 438 168 V246 H148Z"/>'+
      '<path fill="#f7d59c" d="M148 164 Q290 144 438 168 V173 Q290 149 148 169Z"/>'+
      '<path fill="#0f5a44" opacity=".85" d="M0 242 Q120 226 245 244 T460 232 V280 H0Z"/>'+
    '</g></svg>';
}
const artDark=nightScene(), artLight=dayScene();
function getArt(){return document.documentElement.dataset.theme==='light'?artLight:artDark;}

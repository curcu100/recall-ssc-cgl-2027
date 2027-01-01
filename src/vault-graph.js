// A stable local graph keeps the strongest neighbours at labelled positions.
// Each slot is [node x, node y, optional label x, label y, label width].
const vaultGraph = (() => {
  const compact = {
    width:260, height:200, type:10.5, radius:4, center:[130,85,130,120,108],
    slots:[
      [63,47,62,18,112], [189,151,198,182,112],
      [202,50,198,18,112], [67,154,62,182,112],
      [98,61], [221,101], [38,109], [153,145],
      [133,25], [24,70], [170,72], [99,139],
      [168,40], [77,86], [130,172], [215,133]
    ]
  };
  const large = {
    width:640, height:460, type:17, radius:7, center:[320,208,320,258,245],
    slots:[
      [154,101,106,38,192], [476,352,534,420,192],
      [498,96,534,38,192], [134,336,106,420,192],
      [62,171,90,218,162], [568,248,550,201,162],
      [314,83,320,38,202], [299,358,320,420,202],
      [230,170], [570,305], [476,265], [379,151],
      [81,101], [252,315], [406,349], [171,268],
      [509,143], [96,278], [251,78], [407,93],
      [202,123], [142,183], [592,361], [46,286],
      [568,92], [190,354], [322,145], [419,199]
    ]
  };
  const tones={theory:'--green',note:'--sq-sage-fg',lesson:'--sq-terra-fg',source:'--sq-slate-fg'};
  let context;
  function caption(record, slot, size, active) {
    const [,,x,y,width]=slot;
    if(!width)return '';
    // Wrap by rendered width, including wide glyphs, with the full title on hover.
    context ||= document.createElement('canvas').getContext('2d');
    const weight=active?750:600;
    context.font=weight+' '+size+'px Manrope, sans-serif';
    const fits=s=>context.measureText(s).width<=width-4;
    const label=String(record.short||record.title)
      .replace(/^Making of (the )?/i,'').replace(/\s+\([^)]*\)\s*$/,'').trim();
    const lines=[''];
    for(const word of label.split(/\s+/)){
      const line=lines.length-1, candidate=(lines[line]+' '+word).trim();
      if(fits(candidate))lines[line]=candidate;
      else if(line===0&&lines[0]&&fits(word))lines.push(word);
      else {
        let end=lines[line]||word;
        while(end&&!fits(end+'…'))end=end.slice(0,-1);
        lines[line]=end.replace(/[,.:;&\s]+$/,'')+'…';
        break;
      }
    }
    return '<text text-anchor="middle" font-size="'+size+'" font-weight="'+weight+
      '" fill="var('+(active?'--green-strong':'--ink-2')+')" stroke="var(--surface)" stroke-width="4" stroke-linejoin="round" paint-order="stroke">'+
      lines.map((line,i)=>'<tspan x="'+x+'" y="'+(y+size*(.34+1.18*(i-(lines.length-1)/2)))+'">'+esc(line)+'</tspan>').join('')+'</text>';
  }

  function draw(center,links,expanded=false){
    const {width,height,type,radius:r,center:origin,slots}=expanded?large:compact;
    const docs=links.slice(0,slots.length);
    const line=(a,b)=>'M'+a[0]+' '+a[1]+'L'+b[0]+' '+b[1];
    const radial=docs.map((_,i)=>line(origin,slots[i])).join('');
    // A large unit can have hundreds of edges. Show each neighbour's two
    // closest genuine cross-links to keep the local topology readable.
    const edges=new Set();
    docs.forEach((doc,i)=>{
      const [x,y]=slots[i];
      const related=[];
      docs.forEach((other,j)=>{
        if(i!==j&&(doc.links?.has(other.path)||other.links?.has(doc.path))){
          related.push({j,d:Math.hypot(x-slots[j][0],y-slots[j][1])});
        }
      });
      for(const {j} of related.sort((a,b)=>a.d-b.d).slice(0,2)){
        edges.add(line(slots[Math.min(i,j)],slots[Math.max(i,j)]));
      }
    });
    const cross=[...edges].join('');
    const nodes=docs.map((doc,i)=>{
      const slot=slots[i], radius=slot[2]?r*1.25:r*.81;
      const color=tones[doc.kind]||'--green';
      return '<a href="#vault/'+esc(doc.path)+'" aria-label="'+esc(doc.title)+'" color="var('+color+')">'+
        '<title>'+esc(doc.title)+'</title><g transform="translate('+slot[0]+' '+slot[1]+')" fill="var('+color+')">'+
          '<circle r="'+r*3+'" fill="transparent"/>'+
          '<circle class="vg-halo" r="'+radius*2.3+'" opacity=".08"/>'+
          '<circle r="'+radius+'" stroke="var(--surface)" stroke-width="1.2"/>'+
        '</g>'+caption(doc,slot,type,false)+'</a>';
    }).join('');
    return '<svg class="vault-graph" xmlns="http://www.w3.org/2000/svg" width="100%" viewBox="0 0 '+width+' '+height+
      '" role="group" aria-label="Local graph for '+esc(center.title)+'" font-family="var(--sans)">'+
      '<style>.vault-graph a:is(:hover,:focus-visible) .vg-halo{opacity:.34}.vault-graph a:is(:hover,:focus-visible) text{fill:var(--ink);text-decoration:underline}</style>'+
      '<g stroke="var(--green)" stroke-width="'+(expanded?1.45:1)+'" fill="none">'+
        '<path opacity=".24" d="'+cross+'"/><path opacity=".45" d="'+radial+'"/></g>'+
      nodes+'<g transform="translate('+origin[0]+' '+origin[1]+')" fill="var(--green)">'+
        '<title>'+esc(center.title)+'</title>'+
        '<circle r="'+r*5.5+'" opacity=".06"/><circle r="'+r*4+'" opacity=".14"/>'+
        '<circle r="'+r*2.7+'" fill="var(--surface)" stroke="var(--green)" stroke-width="1.35"/>'+
        '<circle r="'+r*1.75+'" fill="var(--green-strong)"/>'+
      '</g>'+caption(center,origin,type+.5,true)+'</svg>';
  }
  return {draw};
})();

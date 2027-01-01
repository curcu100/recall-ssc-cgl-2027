// Small, offline experiments tied to the course cards that teach each concept.
const mapLabs = (() => {
  const svg = body => '<svg viewBox="0 0 300 105" aria-hidden="true">' + body + '</svg>';
  const plot = d => '<path d="' + d + '" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>';
  const dot = (x,y) => '<circle cx="' + x + '" cy="' + y + '" r="6" fill="var(--sq-gold-fg)" stroke="var(--surface)" stroke-width="2"/>';
  const label = (x,y,text) => '<text x="' + x + '" y="' + y + '" text-anchor="middle" fill="var(--ink)" font-size="13">' + esc(text) + '</text>';
  const result = (title, text) => '<b>' + esc(title) + '</b><p>' + esc(text) + '</p>';
  const demos = [
    {
      keys: ['84_0','84_1','84_2'], title: 'When inflation slows',
      prompt: 'A ₹100 basket rises by 7% in year one. Change the inflation rate for year two.',
      controls: [['Year two', -6, 12, 1, 4, '%']],
      draw(rate) {
        const price = 107 * (1 + rate / 100);
        const y = p => 78 - (p - 100) * 2.7;
        const heading = rate < 0 ? 'The price level falls' : !rate ? 'Prices stay flat' :
          rate < 7 ? 'Disinflation' : rate === 7 ? 'Steady inflation' : 'Inflation accelerates';
        return svg(plot('M40 78 L150 ' + y(107) + ' L260 ' + y(price)) +
          [100, 107, price].map((p,i) => {
            const x = 40 + i*110;
            return dot(x,y(p)) + label(x,y(p)-11,'₹' + (i === 2 ? p.toFixed(2) : p)) +
              label(x,100,['Start','Year 1','Year 2'][i]);
          }).join('')) + result(heading, '₹107 × ' + (1 + rate/100).toFixed(2) + ' = ₹' + price.toFixed(2) + '. ' +
            (rate < 0 ? 'A sustained fall in the general price level is deflation.' :
             rate === 0 ? 'The first year’s increase still counts.' :
             rate < 7 ? 'The rate fell, but the basket still costs more than last year.' :
             'The basket now costs ₹' + (price-107).toFixed(2) + ' more than last year.'));
      }
    },
    {
      keys: ['95_0','95_1'], title: 'An out-and-back run',
      prompt: 'A runner goes 100 m east and turns around. Move the runner back towards the start.',
      controls: [['Return distance', 0, 100, 5, 100, ' m']],
      draw(back) {
        const x = 270 - back*2.4;
        return svg(label(30,17,'Start') + label(251,17,'100 m east') +
          plot('M30 35 H270 M263 28 L270 35 L263 42') +
          '<g style="color:var(--sq-gold-fg)">' + plot('M270 69 H' + x) + '</g>' + dot(x,69) +
          label(150,99,'Final position · ' + (100-back) + ' m from start')) +
          result('Distance ' + (100+back) + ' m', 'Displacement is ' + (back === 100 ?
            'zero because the runner finishes at the start.' :
            (100-back) + ' m east. The return leg adds to distance and reduces displacement.'));
      }
    },
    {
      keys: ['98_0','98_1'], title: 'Pitch and amplitude',
      prompt: 'Change a sound wave over the same 10 milliseconds. Count the cycles and watch their height.',
      controls: [['Frequency',100,600,100,300,' Hz'], ['Relative amplitude',1,5,1,3,'']],
      draw(hz,a) {
        const points = Array.from({length:281},(_,i) => (10+i) + ' ' + (43 - a*7*Math.sin(2*Math.PI*hz*i/28000)));
        return svg('<g opacity=".25">' + plot('M10 43 H290') + '</g>' + plot('M'+points.join(' L')) +
          label(25,100,'0 ms') + label(270,100,'10 ms')) +
          result(hz/100 + (hz === 100 ? ' cycle' : ' cycles') + ' in 10 ms',
            'More cycles in the same time mean higher pitch. Greater amplitude generally makes the same tone louder.');
      }
    },
    {
      keys: ['101_2','464_7'], title: 'Ohm’s law',
      prompt: 'Change the voltage or resistance of an ideal resistor. Try doubling the resistance at a fixed voltage.',
      controls: [['Voltage',0,12,1,12,' V'], ['Resistance',1,12,1,4,' Ω']],
      draw(v,r) {
        const amps = v/r;
        return svg(label(150,18,'Current') + '<rect x="15" y="36" width="270" height="16" rx="8" fill="var(--line)"/>' +
          '<rect x="15" y="36" width="' + (270*amps/12) + '" height="16" rx="8" fill="currentColor"/>' +
          [0,3,6,9,12].map(n=>label(15+n*22.5,78,n+' A')).join('')) +
          result('Current = voltage ÷ resistance', v + ' V ÷ ' + r + ' Ω ≈ ' + Number(amps.toFixed(2)) +
            ' A. Doubling resistance halves the current at a fixed voltage.');
      }
    },
    {
      keys: ['63_4','236_2'], title: 'Longitude and time',
      prompt: 'It is noon at Greenwich. Move east or west to see local mean solar time, independent of official time zones.',
      controls: [['Longitude',-165,165,7.5,82.5,'°']],
      draw(lon) {
        const t = 720 + lon*4;
        const hand = (value, length) => [150 + length*Math.sin(value),52 - length*Math.cos(value)].join(' ');
        return svg('<circle cx="150" cy="52" r="47" stroke="currentColor" fill="none" stroke-width="2"/>' +
          Array.from({length:12},(_,i) => plot('M' + hand(i*Math.PI/6,41) + ' L' + hand(i*Math.PI/6,44))).join('') +
          plot('M150 52 L'+hand(t*Math.PI/360,24)+' M150 52 L'+hand(t*Math.PI/30,35)) + dot(150,52)) +
          result(pad(Math.floor(t/60)) + ':' + pad(t%60) + ' at ' + Math.abs(lon) + '°' + (lon < 0 ? ' W' : lon ? ' E' : ''),
            'Each degree shifts solar time by 4 minutes. ' + (lon ? Math.abs(lon) + ' × 4 = ' +
            Math.abs(lon)*4 + ' minutes ' + (lon < 0 ? 'behind' : 'ahead of') + ' Greenwich.' : 'The prime meridian passes through Greenwich.'));
      }
    },
    {
      keys: ['149_0','149_1','366_3'], title: 'Energy along a food chain',
      prompt: 'Use the approximate 10% rule for a grazing food chain. Change the energy stored by the producers.',
      controls: [['Grass',1000,20000,1000,10000,' kJ']],
      draw(energy) {
        return '<ol>' + ['Grass','Grasshopper','Frog','Snake'].map((name,i) =>
          '<li>' + name + '<b>' + (energy/10**i) + ' kJ</b></li>').join('') + '</ol>' +
          result('Three transfers', 'The snake receives about 0.1% of the original energy. Energy transfer varies in real ecosystems.');
      }
    }
  ];

  // These lessons already put the dates in chronological order. Use their original
  // wording and explanations, including events omitted from a shorter overview.
  const timelines = [0,38,44,156,196,207,212,268,351,438];
  function forSheet(sheet) {
    const keys = new Set(sheet.facts.map(f => f.key));
    const demo = demos.find(d => d.keys.some(k => keys.has(k)));
    if (demo) return demo;
    const id = timelines.find(i => packs[i].filter(k => keys.has(k)).length >= 2);
    if (id === undefined) return;
    const events = L[id].f;
    return {
      title: L[id].t, prompt: 'Move through the events in order. See what changed between each pair of dates.',
      controls: [['Event',1,events.length,1,1,' of ' + events.length]],
      draw(n) {
        const pair = events.slice(Math.max(0,n-2),n);
        return '<div class="mm-events">' + pair.map(([date,event,why],i) =>
          '<div><b>' + esc(date) + '</b><p>' + esc(event) + '</p>' +
          (why && i === pair.length-1 ? '<p class="mm-cue">' + esc(why) + '</p>' : '') + '</div>').join('') + '</div>';
      }
    };
  }

  function open(sheet) {
    const {title, prompt, controls, draw} = forSheet(sheet);
    modal(esc(title), '<div class="mm-detail mm-lab"><p>' + esc(prompt) + '</p>' +
      controls.map(([name,min,max,step,value]) =>
        '<label>' + name + ' <output></output><input type="range" min="' + min + '" max="' + max +
        '" step="' + step + '" value="' + value + '"></label>').join('') +
      '<div id="mm-output" aria-live="polite"></div>' + btn('Back to map','dismiss','mind','secondary wide') + '</div>');
    const fields = [...dlg.querySelectorAll('input')];
    function update() {
      const values = fields.map((el,i) => {
        const text = el.value + controls[i][5];
        el.previousElementSibling.textContent = text;
        el.setAttribute('aria-valuetext', text);
        return el.valueAsNumber;
      });
      $('mm-output').innerHTML = draw(...values);
    }
    fields.forEach(el => el.addEventListener('input',update));
    update();
  }
  return {forSheet, open};
})();

// These simplified examples share the numbers in economics/visuals.json.
// Each input changes only the model in the open dialog.
const economicsVisuals = (() => {
  const money = value => '₹' + value.toLocaleString('en-IN', {maximumFractionDigits: 2});
  const percent = value => value + '%';
  const crores = value => money(value) + ' crore';

  // Both diagrams use a 0–100 scale. The SVG stays legible on a narrow phone.
  function plot(x, y, curve, xTitle, yTitle, equality = false) {
    const px = v => 36 + v * 2.6, py = v => 154 - v * 1.25;
    const tick = v => `<path d="M36 ${py(v)}H296" stroke="var(--line-strong)"/>
      <text text-anchor="end" x="30" y="${py(v) + 4}">${v}</text>
      <text text-anchor="middle" x="${px(v)}" y="171">${v}</text>`;
    return `<svg class="ev-graph" viewBox="0 0 316 199" aria-hidden="true">
      <text x="3" y="14">${yTitle}</text>
      ${[0, 25, 50, 75, 100].map(tick).join('')}
      <path d="M36 29V154H296" stroke="currentColor" fill="none"/>
      <text x="166" y="193" text-anchor="middle">${xTitle}</text>
      ${equality ? '<path d="M36 154L296 29" stroke="currentColor" stroke-width="2" stroke-dasharray="5 4"/>' : ''}
      <polyline points="${curve.map(([a,b]) => px(a)+','+py(b)).join(' ')}" fill="none" stroke="var(--green)" stroke-width="3.5"/>
      <path d="M36 ${py(y)}H${px(x)}V154" fill="none" stroke="var(--gold-ink)" stroke-dasharray="4 3" stroke-width="1.8"/>
      <circle cx="${px(x)}" cy="${py(y)}" r="6" fill="var(--gold-ink)" stroke="var(--surface)" stroke-width="2"/>
    </svg>`;
  }

  function bars(rows, limit) {
    return rows.map(([name, value]) => `<div class="ev-row">
      <span>${name}</span><b>${money(value)}</b>
      <i aria-hidden="true"><i style="width:${value / limit * 100}%"></i></i>
    </div>`).join('');
  }

  const income = [[0,0], [20,5], [40,15], [60,30], [80,55], [100,100]];
  const models = {
    2: {
      label: 'Price per basket', min: 20, max: 80, step: 5, start: 40, format: money,
      draw: p => plot(100-p, p, [[0,100], [100,0]], 'Quantity demanded · baskets per day', 'Price · ₹ per basket'),
      result: p => `Buyers want ${100-p} baskets per day. In this example, quantity demanded = 100 − ${p}.`
    },
    3: {
      label: 'Cups made per day', min: 25, max: 200, step: 5, start: 100, format: String,
      draw: q => bars([['Daily rent',300], ['Variable cost',5*q]], 1000),
      result: q => `Total cost is ${money(300+5*q)}. Average cost is ${money(5+300/q)} per cup, including the share of rent.`
    },
    5: {
      label: 'Selling price of flour', min: 20, max: 50, step: 1, start: 35, format: money,
      draw: p => bars([['Farm adds',20], ['Mill adds',p-20], ['Bakery adds',50-p]], 30),
      result: p => `₹20 + ${money(p-20)} + ${money(50-p)} = ₹50. The split changes while the price of the loaf stays fixed.`
    },
    6: {
      label: 'New basket cost', min: 800, max: 1300, step: 10, start: 1100, format: money,
      draw: p => bars([['Base year',1000], ['Next year',p]], 1300),
      result: p => `Price index = ${p / 10}. Annual inflation = ${percent((p-1000)/10)}.${p < 1000 ? ' A fall in this price level is deflation.' : p === 1000 ? ' The basket costs the same.' : ''}`
    },
    7: {
      label: 'Total spending', min: 95, max: 150, step: 5, start: 120, format: crores,
      draw: s => bars([['Fiscal deficit',s-85],['Primary deficit',s-95]], 65),
      result: s => `In ₹ crore, fiscal deficit = ${s} − 80 − 5 = ${s-85}. Subtract 10 in interest payments to get a primary deficit of ${s-95}.`
    },
    15: {
      label: 'Rupees per US dollar', min: 70, max: 100, step: 1, start: 85, format: money,
      draw: r => bars([['At ₹80 per dollar',8000], ['New bill',100*r]], 10000),
      result: r => `$100 × ${money(r)} per dollar = ${money(100*r)}. ${r === 80 ? 'The bill is unchanged.' : 'The importer pays '+money(Math.abs(r-80)*100)+(r > 80 ? ' more.' : ' less.')}`
    },
    18: {
      label: 'Poorest households', min: 20, max: 100, step: 20, start: 40, format: percent,
      draw: x => plot(x, income[x/20][1], income, 'Households · cumulative %', 'Income · cumulative %', true),
      result: x => `The bottom ${x}% receive ${income[x/20][1]}% of income. The dashed line shows equality, where their share would be ${x}%.`
    }
  };

  function result(model, value) {
    return model.draw(value) + `<p role="status">${model.result(value)}</p>`;
  }

  function render(n) {
    const model = models[n];
    const {label, min, max, step, start, format} = model;
    return `<section class="ev-demo" aria-label="Interactive example">
      <label for="ev-slider">${label}<b id="ev-value">${format(start)}</b></label>
      <input id="ev-slider" type="range" min="${min}" max="${max}" step="${step}" value="${start}"
        data-example="${n}" aria-valuetext="${format(start)}">
      <div id="ev-result">${result(model, start)}</div>
    </section><h3 class="ev-original">Worked example</h3>`;
  }

  document.addEventListener('input', e => {
    if (e.target.id !== 'ev-slider') return;
    const model = models[e.target.dataset.example], value = e.target.valueAsNumber;
    $('ev-value').textContent = model.format(value);
    e.target.setAttribute('aria-valuetext', model.format(value));
    $('ev-result').innerHTML = result(model, value);
  });

  return pictureGuide(economicsData, {
    slug: 'economics', label: 'Economics', command: 'ev-open', covers: [15, 2],
    groups: [[1, 'Markets, output and prices'], [7, 'Budgets, money and banking'], [13, 'Growth, trade and development']],
    activity: {has: n => Object.hasOwn(models, n), render}
  });
})();

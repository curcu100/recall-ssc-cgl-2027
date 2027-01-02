// Illustrated Polity guide. Browsing and self-checks never update study records.
const polityVisuals = (() => {
  const {visuals, links, supplements} = polityData;
  const groups = [
    [1, 'Foundations'],
    [7, 'Rights, duties and amendments'],
    [13, 'Government and Parliament'],
    [19, 'Courts and public institutions']
  ];

  function image(n, decorative = true, lazy = false) {
    const {file, alt} = visuals[n - 1];
    const src = typeof inlineFigures === 'undefined' ? './data/' + file : inlineFigures[file];
    return `<img class="pv-img" src="${src}" alt="${decorative ? '' : esc(alt)}"${lazy ? ' loading="lazy"' : ''}>`;
  }

  function entry() {
    return `<button class="pv-entry" type="button" data-do="go:polity">
      <span class="pv-stack">${image(2)}${image(7)}</span>
      <span class="grow">Polity in pictures<small>${visuals.length} illustrated topics</small></span>${I('right', 19)}</button>`;
  }

  function thumbnail(n, label) {
    return `<span class="pv-thumb">${image(n, true, true)}<span>${label}</span></span>`;
  }

  function card(n, lessonId) {
    const guide = supplements[lessonId] || visuals[n - 1];
    const action = 'pv-open:' + n + (supplements[lessonId] ? ':' + lessonId : '');
    return `<button class="pv-card" type="button" data-do="${action}" aria-haspopup="dialog">
      ${image(n)}<span><small>Visual guide</small>${esc(guide.title)}</span>${I('focus', 18)}</button>`;
  }

  function lessonCard(i) {
    return card(links.lessons[i], i);
  }

  function cover(doc) {
    if (doc.s === 0) {
      if (doc.kind === 'theory') return card(doc.index + 1);
      if (doc.kind === 'note') return card(links.lectures[doc.ch.id]);
      if (doc.kind === 'lesson') return lessonCard(doc.i);
    }
    return '<div class="vt-cover">' + vaultArt(doc.s) + '</div>';
  }

  function mapArt(entry) {
    if (entry.subject !== 0) return vaultArt(entry.subject);
    if (entry.kind === 'note') return image(links.lectures[entry.ch.id]);
    if (entry.kind === 'lesson') return image(links.lessons[entry.lessonId]);
    return image(links.maps[entry.path.split('/')[1]]);
  }

  function gallery() {
    return before('Indian Polity', 'go:subject/0') + title('Polity in pictures', 'Choose a topic to explore three ideas and test yourself.') +
      groups.map(([start, label], i) => {
        const end = groups[i + 1]?.[0] || visuals.length + 1;
        return `<section class="pv-section"><h2>${label}</h2><div class="pv-grid">` +
          visuals.slice(start - 1, end - 1).map(({title}, j) => {
            const n = start + j;
            return `<button type="button" data-do="pv-open:${n}" aria-haspopup="dialog">
              ${image(n, true, n > 4)}<small>${pad(n)}</small><span>${esc(title)}</span></button>`;
          }).join('') + '</div></section>';
      }).join('');
  }

  // The dimensions and 24 spokes stay exact at any display size.
  function flagDiagram() {
    const spokes = Array.from({length: 24}, (_, i) =>
      `<path transform="rotate(${i * 15})" d="M0 0 -1.1 -8 0 -21 1.1 -8Z"/>`).join('');
    return `<svg class="pv-flag" viewBox="0 0 350 214" role="img" aria-label="Indian flag. Length 3 units, height 2 units, 24 spokes in the Ashoka Chakra.">
      <path fill="none" stroke="currentColor" d="M72 32v-9h216v9M64 43h-9v144h9"/>
      <g text-anchor="middle" fill="currentColor" font-size="14" font-weight="700">
        <text x="180" y="17">3 units</text><text transform="translate(46 115) rotate(-90)">2 units</text>
      </g>
      <rect fill="#ff9933" x="72" y="43" width="216" height="48"/>
      <rect fill="white" x="72" y="91" width="216" height="48"/>
      <rect fill="#138808" x="72" y="139" width="216" height="48"/>
      <g transform="translate(180 115)" fill="#000080">
        <circle r="21" fill="none" stroke="#000080" stroke-width="1.8"/>
        <circle r="4"/>${spokes}
      </g>
    </svg>`;
  }

  // Keep the hypothetical House and turnout fixed so only the yes votes vary.
  function voteResult(yes) {
    return [[60, 40, 'Present and voting'], [100, 51, 'Total membership']].map(([total, need, label]) =>
      `<div class="pv-count"><span>${label}</span><b>${yes} / ${total}</b>
        <div class="pv-meter" aria-hidden="true" style="--need:${need / total * 100}%;--votes:${yes / total * 100}%"></div>
        <small>${yes >= need ? 'Met' : 'Short by ' + (need - yes)} · ${need} votes required</small></div>`
    ).join('') + `<strong>${yes >= 51 ? 'Both thresholds met in this House.' : 'This House has not passed the Bill.'}</strong>`;
  }

  function voteDemo() {
    return `<div class="pv-vote">
      <label for="pv-yes">Try changing the votes in favour</label>
      <input id="pv-yes" type="range" min="0" max="60" value="40">
      <div id="pv-result" role="status">${voteResult(40)}</div>
    </div>`;
  }
  document.addEventListener('input', e => {
    if (e.target.id === 'pv-yes') $('pv-result').innerHTML = voteResult(+e.target.value);
  });

  function open(n, lessonId) {
    const v = supplements[lessonId] || visuals[n - 1];
    if (!v) return;
    const route = 'theory/polity/' + visuals[n - 1].chapter;
    const figure = lessonId === '388' ? flagDiagram() :
      `<figure>${image(n, false)}<figcaption>Illustration · ${pad(n)} / ${visuals.length}</figcaption></figure>`;
    modal(esc(v.title), `<article class="pv-detail">
      ${figure}
      <p>${esc(v.lead)}</p>
      <ol>${v.points.map(([term, text]) => `<li><b>${esc(term)}</b>${esc(text)}</li>`).join('')}</ol>
      <details><summary><span><small>Check your recall</small>${esc(v.question)}</span>${I('right', 18)}</summary>
        <p>${esc(v.answer)}</p>${n === 12 && !supplements[lessonId] ? voteDemo() : ''}</details>
      <footer>${view === 'polity' ? '' : btn('All pictures', 'go:polity', 'layers', 'link')}
        ${location.hash === '#' + route ? btn('Back to chapter', 'dismiss', 'book', 'link')
          : btn('Read chapter ' + pad(n), 'go:' + route, 'book', 'link')}</footer>
    </article>`);
  }

  return {entry, image, thumbnail, card, lessonCard, cover, mapArt, gallery, open};
})();

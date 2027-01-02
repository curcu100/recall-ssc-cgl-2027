// Illustrated Polity guide. Browsing and self-checks never update study records.
const polityVisuals = (() => {
  const groups = [
    [1, 'Foundations'],
    [7, 'Rights, duties and amendments'],
    [13, 'Government and Parliament'],
    [19, 'Courts and public institutions']
  ];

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

  return pictureGuide(polityData, {
    slug: 'polity', label: 'Polity', command: 'pv-open', groups, covers: [2, 7],
    figureFor: id => id === '388' ? flagDiagram() : '',
    afterAnswer: n => n === 12 ? voteDemo() : ''
  });
})();

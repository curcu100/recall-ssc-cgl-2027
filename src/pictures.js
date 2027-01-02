// Shared gallery and reader for subject illustrations. Browsing never changes study progress.
function pictureGuide(data, {slug, label, groups, command, covers, figureFor, afterAnswer, activity}) {
  const {visuals, links, supplements} = data;
  const subject = theoryBooks[slug].subjectIndex;
  function image(n, decorative = true, lazy = false) {
    const {file, alt} = visuals[n - 1];
    const src = typeof inlineFigures === 'undefined' ? './data/' + file : inlineFigures[file];
    return `<img class="pv-img" src="${src}" alt="${decorative ? '' : esc(alt)}"${lazy ? ' loading="lazy"' : ''}>`;
  }

  function entry() {
    return `<button class="pv-entry" type="button" data-do="go:${slug}">
      <span class="pv-stack">${covers.map(n => image(n)).join('')}</span>
      <span class="grow">${label} in pictures<small>${visuals.length} illustrated topics</small></span>${I('right', 19)}</button>`;
  }

  function thumbnail(id, label) {
    const n = typeof id === 'number' ? id : links.lectures[id];
    return `<span class="pv-thumb">${image(n, true, true)}<span>${label}</span></span>`;
  }

  function card(n, lessonId) {
    const guide = supplements[lessonId] || visuals[n - 1];
    const action = command + ':' + n + (supplements[lessonId] ? ':' + lessonId : '');
    return `<button class="pv-card" type="button" data-do="${action}" aria-haspopup="dialog">
      ${image(n)}<span><small>Visual guide</small>${esc(guide.title)}</span>${I('focus', 18)}</button>`;
  }

  function lessonCard(i) {
    return card(links.lessons[i], i);
  }

  function lectureCard(id) {
    return card(links.lectures[id]);
  }

  function cover(doc) {
    if (doc.kind === 'theory') return card(doc.index + 1);
    if (doc.kind === 'note') return lectureCard(doc.ch.id);
    if (doc.kind === 'lesson') return lessonCard(doc.i);
    return '';
  }

  function mapArt(entry) {
    if (entry.kind === 'note') return image(links.lectures[entry.ch.id]);
    if (entry.kind === 'lesson') return image(links.lessons[entry.lessonId]);
    return image(links.maps[entry.path.split('/')[1]]);
  }

  function gallery() {
    return before(subjects[subject], 'go:subject/' + subject) + title(label + ' in pictures', 'Choose a topic to explore three ideas and test yourself.') +
      groups.map(([start, label], i) => {
        const end = groups[i + 1]?.[0] || visuals.length + 1;
        return `<section class="pv-section"><h2>${label}</h2><div class="pv-grid">` +
          visuals.slice(start - 1, end - 1).map(({title}, j) => {
            const n = start + j;
            return `<button type="button" data-do="${command}:${n}" aria-haspopup="dialog">
              ${image(n, true, n > 4)}<small>${pad(n)}</small>${activity?.has(n) ? '<em class="pv-try">Try it</em>' : ''}<span>${esc(title)}</span></button>`;
          }).join('') + '</div></section>';
      }).join('');
  }

  function open(n, lessonId) {
    const v = supplements[lessonId] || visuals[n - 1];
    if (!v) return;
    const route = 'theory/' + slug + '/' + visuals[n - 1].chapter;
    const figure = figureFor?.(lessonId) ||
      `<figure>${image(n, false)}<figcaption>Illustration · ${pad(n)} / ${visuals.length}</figcaption></figure>`;
    modal(esc(v.title), `<article class="pv-detail">
      ${figure}
      <p>${esc(v.lead)}</p>
      ${!supplements[lessonId] && activity?.has(n) ? activity.render(n) : ''}
      <ol>${v.points.map(([term, text]) => `<li><b>${esc(term)}</b>${esc(text)}</li>`).join('')}</ol>
      <details><summary><span><small>Check your recall</small>${esc(v.question)}</span>${I('right', 18)}</summary>
        <p>${esc(v.answer)}</p>${!supplements[lessonId] && afterAnswer ? afterAnswer(n) : ''}</details>
      <footer>${view === slug ? '' : btn('All pictures', 'go:' + slug, 'layers', 'link')}
        ${location.hash === '#' + route ? btn('Back to chapter', 'dismiss', 'book', 'link')
          : btn('Read chapter ' + pad(n), 'go:' + route, 'book', 'link')}</footer>
    </article>`);
  }

  return {entry, image, thumbnail, card, lessonCard, lectureCard, cover, mapArt, gallery, open};
}

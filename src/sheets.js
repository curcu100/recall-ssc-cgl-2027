// The overview and reading view share one text layer. Positions are in PDF points.
const revisionSheets = (() => {
  const pages = Object.entries(sheetBooks).flatMap(([slug, book]) =>
    book.pages.map((page, i) => ({
      page, book, slug, number: i + 1, path: 'map/sheet/' + slug + '/' + (i+1),
      text: [page.title, ...(page.era ? [page.era+' History'] : []), ...page.meta, ...page.blocks.flatMap(b =>
        b.labels || b.lines.map(line => line[3]))].join(' ').toLowerCase()
    })));

  function has(subject) {
    return pages.some(s => s.book.subject === subject);
  }

  function shelf() {
    return '<section class="rs-shelf"><h3>Revision sheets</h3><div>' +
      Object.values(sheetBooks).map(book =>
        '<button data-do="go:maps/' + book.subject + '/sheets">' +
        '<span class="rs-mini" aria-hidden="true"><i></i><i></i><i></i></span>' +
        '<b>' + esc(book.name) + '</b><small>' + book.pages.length + ' sheets</small></button>'
      ).join('') + '</div></section>';
  }

  function list(subject, q) {
    const entries = pages.filter(s => (subject < 0 || s.book.subject === subject) && s.text.includes(q));
    if (!entries.length) return '';
    const rows = group => '<div class="stack mm-list">' + group.map(s => {
      const match = q && s.page.blocks.find(b => b.lines?.some(line => line[3].toLowerCase().includes(q)));
      const detail = match ? match.lines.find(line => line[3].toLowerCase().includes(q))[3] :
        (s.page.meta[0] || s.page.blocks.filter(b => ['heading','panel'].includes(b.kind))
          .slice(0,3).map(b => b.lines[0][3]).join(' · '));
      return row((q ? esc(s.book.name) + ' · ' : '') + highlight(s.page.title, q),
        highlight(detail, q), 'go:' + s.path, '<span class="rs-num">' + s.number + '</span>');
    }).join('') + '</div>';
    if (!q && entries[0].page.era) {
      const eras = [...new Set(entries.map(s => s.page.era))];
      return '<nav class="rs-eras" aria-label="Jump to a period">' +
        eras.map(era => btn(era, 'rs-era:'+era, '', 'secondary')).join('') + '</nav>' +
        eras.map(era => {
          const group = entries.filter(s => s.page.era === era);
          return '<h3 class="subhead rs-era" id="rs-era-' + era + '" tabindex="-1">' +
            era + ' History · ' + group.length + ' sheets</h3>' + rows(group);
        }).join('');
    }
    return '<h3 class="subhead">Revision sheets · ' + entries.length + '</h3>' + rows(entries);
  }

  function related(chapter, source) {
    const items = pages.filter(s => s.page.chapters.includes(chapter));
    if (source) items.sort((a,b) => Number(b.number===source) - Number(a.number===source));
    if (!items.length) return '';
    return '<h3 class="subhead">Revision sheets</h3><div class="stack mm-list">' +
      items.map(s => row(esc(s.page.title), (s.number===source ? 'Source · ' : '') + esc(s.book.name) + ' · Sheet ' + s.number, 'go:' + s.path, 'layers')).join('') + '</div>';
  }

  function figure(page, b) {
    const name = page.images[b.image];
    return typeof inlineFigures === 'undefined' ? './data/' + name : inlineFigures[name];
  }

  function label(page, b) {
    if (b.kind !== 'diagram') return b.lines[0][3];
    if (page.title.startsWith('JET STREAMS')) return b.image ? 'Summer winds' : 'Winter winds';
    if (page.title.startsWith('ISLANDS')) return b.image ? 'Andaman and Nicobar' : 'Lakshadweep';
    return b.image ? 'Cross-section of the plains' : page.title;
  }

  // Use a single scalable drawing so a label and its connector never drift
  // apart. The same blocks become native headings, lists and tables below.
  function styled(text, runs, tag) {
    if (!runs) return esc(text);
    let out = '', last = 0;
    for (const [start,end] of runs) {
      out += esc(text.slice(last,start)) + '<'+tag+'>' + esc(text.slice(start,end)) + '</'+tag+'>';
      last = end;
    }
    return out + esc(text.slice(last));
  }

  function overview(entry) {
    const {page, book, number, slug} = entry;
    const horizontal = (x,y,r,c) => '<path d="M'+x+' '+y+'H'+r+'" stroke="'+c+'" stroke-width=".65"/>';
    const rectangle = ([x,y,r,b], fill, radius, stroke='none', dash='') =>
      '<rect x="'+x+'" y="'+y+'" width="'+(r-x)+'" height="'+(b-y)+'" fill="'+fill+
      '" rx="'+radius+'" stroke="'+stroke+'" stroke-width=".8" stroke-dasharray="'+(dash || 'none')+'"/>';
    const write = (x,y,size,text,w,fill='#20262a',bold=false,runs) =>
      '<text x="'+x+'" y="'+y+'" font-size="'+size+'" fill="'+fill+'" font-weight="'+(bold ? 700 : 400)+
      '" textLength="'+w+'" lengthAdjust="spacingAndGlyphs">'+styled(text,runs,'tspan')+'</text>';
    const centred = (x,y,size,str,w,c) =>
      '<text x="'+x+'" y="'+y+'" font-size="'+size+'" fill="'+c+'" font-weight="700" text-anchor="middle"'+
      (str.length*size*.69 > w ? ' textLength="'+w+'" lengthAdjust="spacingAndGlyphs"' : '')+'>'+esc(str)+'</text>';
    let out = rectangle([0,0,843,573],'#f3f1ec',0) + rectangle([0,0,843,61],'#0d1b24',0) +
      rectangle([0,59,843,61],'#3cd3e8',0) +
      centred(70,35,17,'Recall',115,'#f1d98e') + centred(421,22,15,((page.era ? page.era+' ' : '')+book.name).toUpperCase(),395,'white') +
      rectangle([200,28,643,54],'#1b2e3a',13,'#41bbce') +
      centred(421,45,12,page.title,412,'white') +
      centred(766,34,12,'SHEET  '+number+' / '+book.pages.length,124,'#5dd5e1');
    if (page.meta.length) {
      const [theme,...exam] = page.meta;
      out += rectangle([16,72,58,90],'#172525',9) + centred(37,84,8,'CH '+number,35,'#ffffff') +
        write(65,84,11,theme,Math.min(412,theme.length*5.7),'#126736',true) +
        rectangle([490,69,827,92],'#fff4cd',7,'#ebd68a') +
        centred(659,84,8,'PYQ  ·  '+exam.join('   /   '),315,'#674210');
    }
    page.blocks.forEach((block,i) => {
      const {kind, box, ink, lines, rules=[], marks=[]} = block;
      const [x,y,r,b] = box;
      const mid = (x+r)/2, trunk = 16.5 + Math.floor(mid/280)*278;
      let shape = '', fg = '#202327';
      if (kind === 'diagram') {
        shape = '<image x="'+x+'" y="'+y+'" width="'+(r-x)+'" height="'+(b-y)+
          '" preserveAspectRatio="none" href="'+figure(page, block)+'"/>';
      } else if (kind === 'heading') {
        const econ = slug === 'economics';
        shape = econ ? rectangle(box,'#111',18,'#eab76a') :
          '<path d="M'+(x+4)+' '+y+'H'+r+'L'+(r-4)+' '+b+'H'+x+'Z" fill="#1b2e3a" stroke="#32bfd2" stroke-width=".7"/>';
        shape += '<path d="M'+trunk+' '+(b+5)+'V553" stroke="#d7d1c5" stroke-width="1.6"/>';
        fg = econ ? '#f8ca4a' : '#fff';
      } else if (kind === 'branch') {
        shape = horizontal(trunk,(y+b)/2,x,'#45576a') + rectangle(box,'#fff',15,'#162535') +
          rectangle([x+1.6,y+1.6,r-1.6,b-1.6],ink,15);
        fg = ink.startsWith('#f') ? '#191508' : '#ffdb69';
      } else if (kind === 'panel') {
        shape = rectangle(box,'white',5,ink) + rectangle([x,y,r,block.bar],ink,3);
      } else if (kind === 'facts') {
        shape = rectangle(box,'white',5,'#dcd8ce');
      } else {
        shape = rectangle(box,kind === 'grid' ? '#f8f6ef' : ink+'15',6,ink,'2 2');
      }
      marks.forEach(mark => { shape += rectangle(mark,'#ffe5a6',1); });
      rules.forEach((v,j) => {
        const gap = kind === 'grid' ? 8 : .6;
        shape += horizontal(x+gap,v,r-gap,kind === 'grid' && j===0 ? ink : '#ddd8ce');
      });
      const emphasis = new Set();
      if (kind === 'grid') {
        block.rows.forEach((row,j) => (j ? row[0] : row.flat()).forEach(k => emphasis.add(k)));
      }
      lines?.forEach(([l,t,size,str,end,runs],j) => {
        const head = (kind === 'panel' && j === 0);
        const key = kind === 'grid' && t < rules[0];
        const bold = head || kind === 'branch' || kind === 'heading' || emphasis.has(j);
        shape += write(l,t,size,str,end-l,head ? 'white' : key ? ink : fg,bold,runs);
      });
      out += '<g class="rs-part" data-do="rs-jump:'+i+'">'+shape+
        rectangle(box,'transparent',4)+'</g>';
    });
    return '<svg viewBox="0 0 843 573" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">'+out+'</svg>';
  }

  function readingBlock(page, b, i, q) {
    const tag = ' id="rs-'+i+'" class="rs-block rs-'+b.kind+'" tabindex="-1"';
    const title = highlight(label(page,b),q);
    if (b.kind === 'diagram') {
      return '<figure'+tag+'><figcaption>'+title+'</figcaption><div class="rs-image" tabindex="0">'+
        '<img src="'+figure(page,b)+'" alt="'+esc(label(page,b)+' · '+b.labels.join(', '))+
        '"></div><button class="link" data-do="rs-enlarge:'+i+'" aria-pressed="false">Enlarge diagram</button></figure>';
    }
    if (b.kind === 'heading') return '<h2'+tag+'>'+title+'</h2>';
    if (b.kind === 'branch') return '<h3'+tag+' style="background:'+b.ink+';color:'+
      (b.ink.startsWith('#f') ? '#171400' : '#ffe190')+'">'+title+'</h3>';
    const cell = ids => q ? highlight(ids.map(n => b.lines[n][3]).join(' '),q) :
      ids.map(n => styled(b.lines[n][3],b.lines[n][5],'strong')).join(' ');
    if (b.kind === 'grid') {
      const [headers,...body] = b.rows;
      return '<div'+tag+'><table><thead><tr>'+headers.map(col => '<th scope="col">'+cell(col)+'</th>').join('')+
        '</tr></thead><tbody>'+body.map(row => '<tr>'+row.map((col,j) =>
          j ? '<td>'+cell(col)+'</td>' : '<th scope="row">'+cell(col)+'</th>').join('')+'</tr>').join('')+'</tbody></table></div>'+
          (b.topic ? btn('Practise this table', 'go:'+b.topic, 'mind', 'link rs-practise') : '');
    }
    return '<section'+tag+' style="--rs-ink:'+b.ink+'">'+
      (b.kind==='panel' ? '<h3>'+title+'</h3>' : '') +
      b.rows.map(([ids]) => '<p>'+cell(ids)+'</p>').join('')+'</section>';
  }

  function reader(path, q) {
    const entry = pages.find(s => s.path==='map/'+path);
    if (!entry) return '';
    const {page,book,slug,number} = entry;
    const step = (n,glyph,hint) => n>0 && n<=book.pages.length ?
      icon(glyph,'go:map/sheet/'+slug+'/'+n,hint) : '';
    return '<article class="rs-reader"><div id="rs-start" class="between wrap mm-head">'+
      before(book.name+' sheets','go:maps/'+book.subject+'/sheets') +
      '<div class="row">'+step(number-1,'back','Previous sheet')+'<small>'+number+' / '+book.pages.length+
      '</small>'+step(number+1,'arrow','Next sheet')+'</div></div>'+
      (page.era ? '<p class="eyebrow rs-period">'+esc(page.era)+' History</p>' : '')+
      '<h1>'+esc(page.title)+'</h1><div class="between wrap rs-actions">'+
      '<button class="link" data-do="rs-jump:0">Reading view '+I('book',17)+'</button>'+
      '<div class="row"><button data-do="rs-zoom:-1" aria-label="Zoom out">−</button>'+
      '<button data-do="rs-zoom:0" id="rs-fit" aria-label="Fit sheet">Fit</button>'+
      '<button data-do="rs-zoom:1" aria-label="Zoom in">+</button></div></div>'+
      '<div class="rs-frame" tabindex="0" aria-label="Zoomable sheet. Full text follows.">'+overview(entry)+'</div>'+
      '<p class="fine muted rs-help">Tap any box for larger text. Use + to zoom and drag to pan.</p>'+
      btn('Explore the ideas', 'rs-guide:'+entry.path, 'mind', 'secondary wide')+
      '<div class="rs-reading"><div class="between rs-jumps"><select id="rs-select" aria-label="Jump to section">'+
      '<option value="">Jump to section</option>'+page.blocks.map((b,i) =>
        ['heading','branch','diagram','panel'].includes(b.kind) ?
        '<option value="'+i+'">'+esc(label(page,b))+'</option>' : '').join('')+'</select>'+
      '<button class="link" data-do="rs-top">↑ Sheet</button></div>'+
      (page.meta.length ? '<p class="rs-theme">'+esc(page.meta[0])+'<br>PYQ themes · '+esc(page.meta.slice(1).join(' · '))+'</p>' : '')+
      page.blocks.map((b,i) => readingBlock(page,b,i,q)).join('') +
      (page.topic ? btn('Practise the timeline', 'go:'+page.topic, 'mind', 'secondary wide') : '') +
      '<h3 class="subhead">Related chapter maps</h3><div class="stack">' + page.chapters.map(link => {
        const [p,j] = link.split('-');
        return row(esc(guide[p][2][j][0]),esc(guide[p][1]),'go:map/chapter/'+link,'mind');
      }).join('')+'</div><p class="fine muted space">Adapted from The Repeaters · '+esc(book.name)+
      ' Mind Maps (English) · Anil Yadav · p. '+number+'. '+
      (page.era ? 'The layout follows the supplied edition. Selected dates, names and attributions have been clarified.' :
        'Figures and exam references reflect the source edition.')+'</p></div></article>';
  }

  function jump(index) {
    const el = $('rs-'+index);
    if (!el) return;
    el.focus({preventScroll:true});
    el.scrollIntoView({block:'start'});
  }

  function action(el, command, value) {
    if (command === 'rs-guide') {
      const {page} = pages.find(s => s.path === value);
      const practice = page.practice ? '<div class="box flat-list">' +
        page.practice.map(([title, route]) => row(esc(title), '', 'go:'+route, 'mind')).join('') +
        '</div><h3 class="subhead">Related chapter maps</h3>' : '';
      modal(practice ? 'Practise this sheet' : 'Related ideas', practice + '<div class="stack">' +
        page.chapters.map(link => {
          const [p,j] = link.split('-');
          return '<section><h3>' + esc(guide[p][2][j][0]) + '</h3><p class="space">' +
            esc(chapterMaps[p].items[j].intro) + '</p>' +
            btn('Open guided map', 'go:map/chapter/' + link, 'arrow', 'link') + '</section>';
        }).join('') + '</div>');
    }
    if (command === 'rs-era') jump('era-'+value);
    if (command === 'rs-jump') jump(value);
    if (command === 'rs-top') {
      $('rs-select').value = '';
      window.scrollTo(0,0);
      main.querySelector('.rs-frame').focus({preventScroll:true});
    }
    if (command === 'rs-enlarge') {
      const enlarged = $('rs-'+value).classList.toggle('enlarged');
      el.textContent = enlarged ? 'Fit diagram' : 'Enlarge diagram';
      el.setAttribute('aria-pressed', String(enlarged));
    }
    if (command === 'rs-zoom') {
      const frame = main.querySelector('.rs-frame');
      const svg = frame.firstElementChild;
      const steps = [100,150,200,300,400,550];
      const prev = Number(svg.dataset.zoom || 0);
      const next = value === '0' ? 0 : Math.max(0, Math.min(prev + Number(value),steps.length-1));
      const ratio = steps[next]/steps[prev];
      const x = (frame.scrollLeft + frame.clientWidth/2)*ratio;
      const y = (frame.scrollTop + frame.clientHeight/2)*ratio;
      svg.style.width = steps[next]+'%';
      svg.dataset.zoom = next;
      frame.classList.toggle('zoomed',next > 0);
      $('rs-fit').textContent = next ? steps[next]+'%' : 'Fit';
      frame.scrollTo(x-frame.clientWidth/2,y-frame.clientHeight/2);
    }
  }
  // Let touchscreens scroll natively. A mouse drag should pan without
  // following the tap target that was under the pointer at drag start.
  document.addEventListener('pointerdown', ev => {
    const frame = ev.target.closest('.rs-frame.zoomed,.enlarged .rs-image');
    if (!frame || ev.pointerType !== 'mouse' || ev.button !== 0) return;
    const {scrollLeft,scrollTop} = frame;
    ev.preventDefault();
    function move(e) {
      const dx = e.clientX-ev.clientX, dy = e.clientY-ev.clientY;
      if (!frame.hasPointerCapture(ev.pointerId) && Math.hypot(dx,dy)>4)
        frame.setPointerCapture(ev.pointerId);
      frame.scrollTo(scrollLeft-dx,scrollTop-dy);
    }
    function end() {
      document.removeEventListener('pointermove',move);
      document.removeEventListener('pointerup',end);
      document.removeEventListener('pointercancel',end);
    }
    document.addEventListener('pointermove',move);
    document.addEventListener('pointerup',end);
    document.addEventListener('pointercancel',end);
  });
  document.addEventListener('change', ev => {
    if (ev.target.id === 'rs-select' && ev.target.value !== '') jump(ev.target.value);
  });
  return {has, shelf, list, related, reader, action};
})();

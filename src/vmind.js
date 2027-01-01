// Nice Mind v3 documents are ZIP files containing a sheet tree and file metadata.
// Only write our own text. No preview images, app resources or remote links.
function exportVMind(map) {
  function node(text, children = []) {
    // randomUUID is unavailable over plain HTTP on a local network.
    const id = crypto.randomUUID?.() || 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, c => {
      const n = crypto.getRandomValues(new Uint8Array(1))[0];
      return (c === 'x' ? n & 15 : (n & 3) | 8).toString(16);
    });
    const html = '<p dir="ltr" style="margin-top:0; margin-bottom:0;">' + esc(text) + '</p>';
    const item = {data: {id, text: html}};
    if (children.length) item.children = children;
    return item;
  }

  const sheets = map.sheets.map(sheet => {
    const facts = sheet.facts.map(f => {
      const detail = f.lines.map(([label, value]) => node(label ? label + ' · ' + value : value));
      if (f.extra) detail.push(node(f.extra));
      return node(f.term, detail);
    });
    const branches = sheet.groups
      ? sheet.groups.map(([name, ...indices]) => node(name, indices.map(i => facts[i])))
      : facts;
    if (sheet.context) branches.unshift(node(sheet.context));
    if (sheet.intro) branches.push(node('Key idea', [node(sheet.intro)]));
    if (sheet.traps?.length) branches.push(node('Exam traps', sheet.traps.map(t => node(t))));
    if (sheet.example) branches.push(node(sheet.example[0], [node(sheet.example[1])]));
    if (sheet.hint) branches.push(node('Memory cue', [node(sheet.hint)]));
    return {
      title: sheet.title || map.title, android_layout: 8, android_style: 194,
      isFreeLayout: false, isTierSameWidth: false, freeNodes: [], relationShips: [],
      root: node(sheet.title ? map.title + ' — ' + sheet.title : map.title, branches)
    };
  });
  return mapArchive({
    'content.json': {docVersion: 3, fileType: 'MindMap', sheets},
    'v_metadata.json': {fileType: 'MindMap'}
  });
}

// ZIP store method: two small UTF-8 documents, no compression library required.
function mapArchive(files) {
  const encoder = new TextEncoder();
  const local = [], directory = [];
  let offset = 0, directorySize = 0;
  for (const [path, document] of Object.entries(files)) {
    const name = encoder.encode(path), bytes = encoder.encode(JSON.stringify(document));
    let crc = -1;
    for (const byte of bytes) {
      crc ^= byte;
      for (let i = 0; i < 8; ++i) crc = (crc >>> 1) ^ ((crc & 1) ? 0xedb88320 : 0);
    }
    const header = new DataView(new ArrayBuffer(30));
    header.setUint32(0, 0x04034b50, true);
    header.setUint16(4, 20, true);
    header.setUint16(12, 33, true); // 1980-01-01
    header.setUint32(14, ~crc, true);
    header.setUint32(18, bytes.length, true);
    header.setUint32(22, bytes.length, true);
    header.setUint16(26, name.length, true);
    local.push(header, name, bytes);

    const entry = new DataView(new ArrayBuffer(46));
    entry.setUint32(0, 0x02014b50, true);
    entry.setUint16(4, 20, true);
    new Uint8Array(entry.buffer, 6, 26).set(new Uint8Array(header.buffer, 4));
    entry.setUint32(42, offset, true);
    directory.push(entry, name);
    directorySize += entry.byteLength + name.length;
    offset += header.byteLength + name.length + bytes.length;
  }
  const end = new DataView(new ArrayBuffer(22));
  end.setUint32(0, 0x06054b50, true);
  end.setUint16(8, directory.length / 2, true);
  end.setUint16(10, directory.length / 2, true);
  end.setUint32(12, directorySize, true);
  end.setUint32(16, offset, true);
  return new Blob([...local, ...directory, end], {type: 'application/octet-stream'});
}

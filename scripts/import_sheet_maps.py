"""Optional source import for the English Mind Maps editions.

Run python3 scripts/import_sheet_maps.py pdfs with PyMuPDF and Pillow.
To refresh just History, add --book history.
Only structured study text, layout and the geography illustrations are saved.
The regular offline build uses the checked-in output and the standard library.
"""
import argparse
from bisect import bisect_right
from pathlib import Path
import json
import re
import fitz

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / 'sheet_maps'
BOOKS = {'polity': ('Polity', 40), 'economics': ('Economics', 28),
         'geography': ('Indian Geography', 30), 'history': ('History', 49)}


def colour(rgb):
    return rgb and '#' + ''.join('%02x' % round(v * 255) for v in rgb)


def geometry(page):
    lines = []
    for block in page.get_text('dict', flags=0)['blocks']:
        for line in block['lines']:
            text = ''.join(span['text'] for span in line['spans']).strip()
            if not text or line['dir'] != (1, 0):
                continue
            span = line['spans'][0]
            x, y = span['origin']
            lines.append([round(x, 2), round(y, 2), round(span['size'], 2),
                          text, round(line['bbox'][2], 2)])
    paths = []
    for shape in page.get_drawings():
        rect = shape['rect']
        if rect.width < 4 and rect.height < 5:
            continue
        paths.append([*[round(v, 1) for v in rect], colour(shape['fill']),
                      colour(shape['color']), len(shape['items'])])
    return lines, paths


def text_layout(page):
    # The same line can contain the last word of one cell and all of the
    # next cell. Remember individual glyph coordinates before joining spans.
    lines = {}
    for block in page.get_text('rawdict', flags=0)['blocks']:
        for line in block['lines']:
            if line['dir'] == (1, 0):
                x, y = line['spans'][0]['origin']
                if 65 < y < 560:
                    lines[round(x, 2), round(y, 2)] = line['spans']
    return lines


def emphasis(layout, item):
    """Recover bold phrases. Type 3 spans in this edition have no bold flag,
    but their Latin glyph widths distinguish the bold and regular faces."""
    letters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz'
    bold = dict(zip(letters, [
        690,672,637,740,560,549,724,765,331,331,664,565,943,813,796,628,796,660,551,
        579,756,650,967,667,624,579,604,633,514,633,591,387,565,657,305,305,620,305,
        982,657,619,633,633,454,497,434,657,569,856,578,569,488]))
    ranges = {}
    for key, spans in layout.items():
        runs = []
        pos = 0
        for sp in spans:
            chars = sp['chars']
            widths = [(c['c'], (c['bbox'][2]-c['bbox'][0])*1000/sp['size'])
                      for c in chars if c['c'] in bold]
            if widths and any(abs(w-bold[ch])<1.6 for ch,w in widths):
                if runs and pos-runs[-1][1] <= 1:
                    runs[-1][1] = pos+len(chars)
                else:
                    runs.append([pos,pos+len(chars)])
            pos += len(chars)
        if runs:
            ranges[key] = runs
    for b in item['blocks']:
        if b['kind'] not in ('facts','panel','note','grid'):
            continue
        for i,line in enumerate(b['lines']):
            if b['kind']=='panel' and i==0:
                continue
            runs = ranges.get((line[0],line[1]))
            if runs and runs[-1][1] <= len(line[3]):
                line.append(runs)


def figures(paths, slug, n):
    if slug != 'geography':
        return []
    # The winds diagram has a circular globe with a legend outside the globe.
    if n == 15:
        return [[213, 70, 583, 380]]
    out = []
    for x, y, r, b, fill, edge, size in paths:
        if edge != '#9fc3dd':
            continue
        if n == 16:
            y = 71  # seasonal labels
        if 214 <= x <= 222:
            x = 213
        if 575 <= r <= 582:
            r = 583.5
        out.append([x, y, r, b])
    return out


def diagrams(page, slug, n, frames):
    if not frames:
        return []
    # Isolate the diagram, including its leader lines. Exclude the repeated
    # diagonal page furniture drawn as separate text objects in this edition.
    stream = page.read_contents()
    clean = re.sub(rb'BT\s*/F\S+ 28 Tf\s+1 0 0 -1 0 30 Tm\b.*?ET', b'', stream, flags=re.S)
    page.parent.update_stream(page.get_contents()[0], clean)
    images = []
    for j, rect in enumerate(frames):
        pix = page.get_pixmap(matrix=fitz.Matrix(4, 4), clip=fitz.Rect(rect))
        name = f'{slug}-{n}-{j+1}.webp'
        (OUT / name).write_bytes(pix.pil_tobytes(format='WEBP', quality=94, method=5))
        images.append(name)
    return images


def inside(line, box):
    x, y, size, text, right = line
    return box[0] <= (x+right)/2 <= box[2] and box[1] <= y - size*.32 <= box[3]


def prepare(block, layout):
    """Share line indices between the overview, reflowed tables and search."""
    if block['kind'] in ('diagram','branch','heading'):
        return
    lines = block['lines']
    if block['kind']=='panel':
        # A panel title sits above its first fact, with no horizontal rule.
        block['bar'] = round((lines[0][1]+lines[1][1]-lines[1][2])/2,1)
    grid = block['kind']=='grid'
    cols = []
    if grid:
        for x, *_ in sorted(lines):
            if not cols or x-cols[-1]>6:
                cols.append(x)
    else:
        cols = [block['box'][0]]
    if grid:
        # Split at an actual glyph aligned with the next column. A hardcoded
        # list of cell texts would miss new headings and similar names.
        fixed = []
        for x, y, size, text, right in lines:
            for boundary in cols:
                if not x+6 < boundary < right-1:
                    continue
                spans = layout[x,y]
                chars = [c for span in spans for c in span['chars']]
                k = next((i for i, ch in enumerate(chars)
                          if i and chars[i-1]['c'].isspace() and not ch['c'].isspace()
                          and abs(ch['origin'][0] - boundary) < 3), None)
                if not k:
                    raise ValueError(f'No column break at {boundary} in {text}')
                left = ''.join(c['c'] for c in chars[:k]).strip()
                tail = ''.join(c['c'] for c in chars[k:]).strip()
                if left + ' ' + tail != text:
                    raise ValueError(f'Check split between {left} and {tail}')
                end = next(c['bbox'][2] for c in reversed(chars[:k]) if not c['c'].isspace())
                fixed.append([x, y, size, left, round(end, 2)])
                x, text = round(chars[k]['origin'][0], 2), tail
                # Preserve bold spans on both sides of a split.
                layout[x,y] = []
                for span in spans:
                    part = span['chars'][max(k,0):]
                    k -= len(span['chars'])
                    if part:
                        layout[x,y].append({**span, 'chars': part})
            fixed.append([x,y,size,text,right])
        lines = block['lines'] = fixed
    rules = block.get('rules',[])
    rows = [[[] for _ in cols] for _ in range(len(rules)+1)]
    for i,(x,y,size,text,right) in enumerate(lines):
        if i==0 and 'bar' in block:
            continue
        col = min(range(len(cols)),key=lambda j:abs(x-cols[j]))
        row = bisect_right(rules,y-size*.3)
        rows[row][col].append(i)
    block['rows'] = rows
    if any(not any(row) for row in rows) or (grid and (len(cols)<2 or any(not all(row) for row in rows[1:]))):
        raise ValueError(f"Bad rows in {block}")


def sheet(slug, n, lines, paths, layout):
    econ = slug == 'economics'
    title = next(s[3] for s in lines if (s[0] > 528 and s[1] < 35 if econ
                                        else 200 < s[0] < 570 and 34 < s[1] < 56))
    frames = figures(paths, slug, n)
    body = [s for s in lines if 65 < s[1] < 560]
    meta = [s[3] for s in body if econ and s[1] < 98]
    if econ:
        assert len(meta) == 6
        body = [s for s in body if s[1] >= 98]
    result = dict(title=title, meta=meta[1:2] + meta[3:], blocks=[])
    if slug == 'history':
        era = next(s[3] for s in lines if 200 < s[0] < 570 and s[1] < 34)
        result['era'] = era.replace(' ', '').removesuffix('HISTORY').title()
        assert result['era'] == ('Ancient' if n <= 17 else 'Medieval' if n <= 30 else 'Modern')
        assert str(n) in [s[3] for s in lines if s[1] > 560]
    blocks = result['blocks']
    def add(kind, box, ink):
        group = [s for s in body if inside(s, box)]
        if not group:
            return
        for s in group:
            body.remove(s)
        group.sort(key=lambda s: (s[1], s[0]))
        x, y, r, b = box
        block = dict(kind=kind, box=box, ink=ink, lines=group)
        rules = set()
        marks = []
        for l,t,u,v,c,_,length in paths:
            if not y < t < b or u <= x or l >= r:
                continue
            if v-t < 2 and length == 1 and u-l > 9 and y+2 < t < b-2 and c in (ink, '#d9d3c7', '#dcd6ca', '#ece8df'):
                rules.add(t)
            if c in ('#fbe3a6','#fce7a6') and v-t>4 and u-l>5:
                marks.append([max(x,l), t, min(r,u), v])
        if marks:
            block['marks'] = marks
        if rules:
            block['rules'] = sorted(rules)
        blocks.append(block)

    for x,y,r,b,fill,edge,count in paths:
        if y < (97 if econ else 65) or y > 550 or r-x < 18 or b-y < 8:
            continue
        box = [x,y,r,b]
        if fill == '#ffffff' and edge and edge != '#111111' and r-x>100:
            add('panel' if frames else 'facts', box, edge)
        elif not frames and (edge == '#3cd3e8' or (econ and edge == '#d4a83a' and y < 120)):
            add('heading', box, fill)
        elif not frames and ((fill == '#111111' and not edge) or (fill=='#ffffff' and edge=='#111111')) and count in (34,36,66,68) and y > (125 if econ else 93):
            ink = next((a[4] for a in paths if abs(a[0]-x-2)<1 and abs(a[1]-y-2)<1
                        and a[4] not in (None, '#ffffff','#111111','#d4a83a') and a[2]-a[0]>12), '#13294b')
            add('branch', box, ink)
        elif not frames and count>200 and r-x>135 and fill:
            add('grid', box, fill)
    for j, box in enumerate(frames):
        labels = list(dict.fromkeys(s[3] for s in body if inside(s, box)))
        body = [s for s in body if not inside(s, box)]
        blocks.append(dict(kind='diagram',box=box, labels=labels, image=j))
    for block in blocks:
        if block['kind']=='grid':
            if not block.get('rules'):
                block['kind']='note'
    blocks.sort(key=lambda v: (int((v['box'][0]+v['box'][2])/560), v['box'][1], v['box'][0]))
    if body:
        raise ValueError(f'{slug} {n}: unplaced text {body[:2]}')
    heads = [v for v in blocks if v['kind']=='heading']
    if not frames and len(heads)!=3:
        raise ValueError(f'{slug} {n}: expected three columns')
    for block in blocks:
        prepare(block, layout)
    return result


# Keep the source's column, box and row. These substitutions clarify dates,
# disputed attributions and common exam traps before generating either view.
# Each entry is original line, corrected line, optional width in PDF points.
HISTORY_EDITS = {
    2: [('2500–1750 BC', '2600–1900 BC'),
        ('Burnt bricks in ratio 4 : 2 : 1  · no stone buildings',
         'Burnt bricks in ratio 4 : 2 : 1  · stone at Dholavira'),
        ('No temple, no palace, no iron, no war weapons',
         'No clear temple or palace · copper weapons known')],
    11: [('78 AD · Kanishka', '78 AD · founder disputed', 105)],
    12: [('Started Shaka era (78 AD)  · capital Purushapura',
          'Shaka era link debated  · capital Purushapura'),
         ('Amaravati school → white marble · Satavahanas',
          'Amaravati school → pale limestone · Satavahanas')],
    14: [('rotating earth · zero', 'rotating Earth', 62)],
    17: [('grammar Nannul', 'Pavanandi → Nannul (grammar)', 142)],
    20: [('Alai Darwaza  (Qutub complex) → first true',
          'Alai Darwaza  (Qutub complex) → true', 177)],
    29: [('Founder', 'Key ruler', 46)],
    31: [('of Catherine, 1668)', 'of Catherine, 1661 treaty)', 114)],
    34: [('first GG of India · Canning → last GG & first Viceroy',
          'first GG of India · Canning → first Viceroy (1858)')],
    36: [('Thomas Munro & Reed · direct', 'Thomas Munro & Read · direct')],
    37: [('Barrackpore (19th NI, Berhampore) earlier refused',
          'Berhampore (19th NI) → earlier refusal of', 181)],
    38: [('York 1875) · HQ Adyar (1886) · Annie Besant',
          'York 1875) · HQ Adyar (1882) · Annie Besant')],
    47: [('RIN mutiny (Feb 1946)  → Bombay · ship HMIS',
          'RIN mutiny (Feb 1946)  → Bombay · HMIS', 183),
         ('Talwar', 'Talwar (shore establishment)', 125),
         ('Dickie Bird Plan', 'Dickie Bird Plan was an earlier proposal', 175)],
    49: [('Durand Line (1893) → India–Afghanistan ·',
          'Durand Line (1893) → British India–Afghanistan ·', 213)],
}


def edit_history(n, page):
    for old, new, *width in HISTORY_EDITS.get(n, ()):
        line, = (line for b in page['blocks'] for line in b['lines'] if line[3] == old)
        line[3] = new
        if width:
            line[4] = round(line[0] + width[0], 2)
        if len(line) > 5:
            # Only keep emphasis ranges that still cover the original text.
            runs = [[a,b] for a,b in line[5] if old[a:b] == new[a:b]]
            line[5:] = [runs] if runs else []


def run():
    cli = argparse.ArgumentParser(description=__doc__)
    cli.add_argument('folder',type=Path)
    cli.add_argument('--book', choices=BOOKS)
    opts = cli.parse_args()
    OUT.mkdir(exist_ok=True)
    for slug, (title, count) in BOOKS.items():
        if opts.book and opts.book != slug:
            continue
        data = []
        with fitz.open(opts.folder / f'{title} Mind Maps (English).pdf') as doc:
            assert len(doc) == count, title
            for n, page in enumerate(doc, 1):
                lines, paths = geometry(page)
                layout = text_layout(page)
                item = sheet(slug, n, lines, paths, layout)
                emphasis(layout, item)
                if slug == 'history':
                    edit_history(n, item)
                item['images'] = diagrams(page, slug, n, figures(paths,slug,n))
                data.append(json.dumps(item, ensure_ascii=False, separators=(',',':')))
        (OUT / (slug + '.json')).write_text('[\n'+',\n'.join(data)+'\n]\n', encoding='utf-8')


if __name__ == '__main__':
    run()

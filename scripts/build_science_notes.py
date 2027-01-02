"""Compile SSC (Final Destination) English.pdf (397 pages: Biology, Physics, Chemistry)
into three modular, watermark-free, offline Master Notes packs:
  - deep_notes/biology.json    (38 chapters, pp. 8-176)
  - deep_notes/physics.json    (28 chapters, pp. 178-292)
  - deep_notes/chemistry.json  (15 chapters, pp. 294-397)
plus crisp watermark-free vector diagram WebPs in deep_notes/science_figs/.

Run locally: python3 scripts/build_science_notes.py
The regular build (build_pwa.py) uses only the checked-in JSON + WebPs (stdlib only).
"""
from __future__ import annotations

import json
import re
import shutil
from pathlib import Path
import pymupdf

ROOT = Path(__file__).resolve().parents[1]
PDF_PATH = ROOT / 'pdfs' / 'science_final_destination.pdf'
DEEP = ROOT / 'deep_notes'
FIG_DIR = DEEP / 'science_figs'

# Complete exact 81-chapter map from Index pp. 3-6 (zero skipped content pages).
# Dividers/front-matter skipped: p.1 cover, p.2 preface, pp.3-6 index, p.7 Bio, p.177 Phy, p.293 Chem.
PACK_SPECS = [
    {
        'id': 'biology',
        'prefix': 'b',
        'subjectIndex': 4,
        'title': 'Biology · Complete Master Notes',
        'badge': '169 Pages · Zoology, Botany & Genetics',
        'subtitle': 'NCERT Class 6 to 12 · The Repeaters (Final Destination English) · Zoology, Botany, Human Reproduction, Genetics, Ecology, Health & Biotechnology.',
        'note': 'Watermark-free offline extraction with reconstructed multi-column tables, crisp vector diagrams, SSC/Railway PYQ highlights, and interactive practice checks. Figures and exam tags reflect the supplied 2026–27 edition.',
        'updated': '2027-01-02',
        'chapters': [
            ('01', 8, 9, 'The Living World', 'Zoology · Unit 1 · Know the Living World'),
            ('02', 10, 15, 'Biological Classification', 'Zoology · Unit 1 · Know the Living World'),
            ('03', 16, 26, 'Animal Kingdom', 'Zoology · Unit 1 · Know the Living World'),
            ('04', 27, 36, 'Cell: The Unit of Life', 'Zoology · Unit 2 · The Cell and Its Chemicals'),
            ('05', 37, 40, 'Cell Cycle and Cell Division', 'Zoology · Unit 2 · The Cell and Its Chemicals'),
            ('06', 41, 46, 'Biomolecules', 'Zoology · Unit 2 · The Cell and Its Chemicals'),
            ('07', 47, 50, 'Human Nutrition', 'Zoology · Unit 3 · How the Body Works'),
            ('08', 51, 58, 'Digestion and Absorption', 'Zoology · Unit 3 · How the Body Works'),
            ('09', 59, 62, 'Breathing and Exchange of Gases', 'Zoology · Unit 3 · How the Body Works'),
            ('10', 63, 70, 'Body Fluids and Circulation', 'Zoology · Unit 3 · How the Body Works'),
            ('11', 71, 76, 'Excretory Products and Their Elimination', 'Zoology · Unit 3 · How the Body Works'),
            ('12', 77, 83, 'Locomotion and Movement', 'Zoology · Unit 4 · Movement and Control'),
            ('13', 84, 89, 'Neural Control and Coordination', 'Zoology · Unit 4 · Movement and Control'),
            ('14', 90, 95, 'Chemical Coordination and Integration', 'Zoology · Unit 4 · Movement and Control'),
            ('15', 96, 96, 'Animal Husbandry', 'Zoology · Unit 5 · Useful Animals and Extra Facts'),
            ('16', 97, 98, 'Scientists and Branches of Biology', 'Zoology · Unit 5 · Useful Animals and Extra Facts'),
            ('17', 99, 99, 'Miscellaneous Facts of Biology', 'Zoology · Unit 5 · Useful Animals and Extra Facts'),
            ('18', 100, 104, 'Plant Kingdom', 'Botany · Unit 1 · Know the Plants and Tissues'),
            ('19', 105, 111, 'Morphology of Flowering Plants', 'Botany · Unit 1 · Know the Plants and Tissues'),
            ('20', 112, 117, 'Plant Tissues and Anatomy', 'Botany · Unit 1 · Know the Plants and Tissues'),
            ('21', 118, 121, 'Animal Tissues', 'Botany · Unit 1 · Know the Plants and Tissues'),
            ('22', 122, 124, 'Transport and Nutrition in Plants', 'Botany · Unit 2 · How Plants Live'),
            ('23', 125, 128, 'Photosynthesis in Higher Plants', 'Botany · Unit 2 · How Plants Live'),
            ('24', 129, 131, 'Respiration in Plants', 'Botany · Unit 2 · How Plants Live'),
            ('25', 132, 134, 'Plant Growth and Development', 'Botany · Unit 2 · How Plants Live'),
            ('26', 135, 140, 'Sexual Reproduction in Flowering Plants', 'Botany · Unit 2 · How Plants Live'),
            ('27', 141, 143, 'Plant Diseases, Useful Plants and Branches of Botany', 'Botany · Unit 2 · How Plants Live'),
            ('28', 144, 146, 'Human Reproduction', 'Botany · Unit 3 · Human Reproduction'),
            ('29', 147, 148, 'Reproductive Health', 'Botany · Unit 3 · Human Reproduction'),
            ('30', 149, 152, 'Principles of Inheritance and Variation', 'Botany · Unit 4 · Genetics and Evolution'),
            ('31', 153, 156, 'Molecular Basis of Inheritance', 'Botany · Unit 4 · Genetics and Evolution'),
            ('32', 157, 159, 'Evolution', 'Botany · Unit 4 · Genetics and Evolution'),
            ('33', 160, 162, 'Organisms and Populations', 'Botany · Unit 5 · Living Things and Nature'),
            ('34', 163, 164, 'Biodiversity and Conservation', 'Botany · Unit 5 · Living Things and Nature'),
            ('35', 165, 170, 'Human Health and Disease', 'Botany · Unit 6 · Health and Biotechnology'),
            ('36', 171, 172, 'Microbes in Human Welfare', 'Botany · Unit 6 · Health and Biotechnology'),
            ('37', 173, 174, 'Biotechnology: Principles and Processes', 'Botany · Unit 6 · Health and Biotechnology'),
            ('38', 175, 176, 'Biotechnology and Its Applications', 'Botany · Unit 6 · Health and Biotechnology'),
        ],
    },
    {
        'id': 'physics',
        'prefix': 'p',
        'subjectIndex': 4,
        'title': 'Physics · Complete Master Notes',
        'badge': '115 Pages · Mechanics, Optics, EM & Modern',
        'subtitle': 'NCERT Class 6 to 12 · The Repeaters (Final Destination English) · Mechanics, Heat, Waves, Optics, Electricity, Magnetism & Modern Physics.',
        'note': 'Watermark-free offline extraction with reconstructed tables, crisp vector ray/circuit/machine diagrams, SSC/Railway PYQ highlights, and solved practice checks.',
        'updated': '2027-01-02',
        'chapters': [
            ('01', 178, 182, 'Units and Measurement', 'Unit 1 · Mechanics'),
            ('02', 183, 187, 'Motion', 'Unit 1 · Mechanics'),
            ('03', 188, 189, 'Motion in a Plane', 'Unit 1 · Mechanics'),
            ('04', 190, 194, 'Force and Laws of Motion', 'Unit 1 · Mechanics'),
            ('05', 195, 199, 'Work, Energy and Power', 'Unit 1 · Mechanics'),
            ('06', 200, 201, 'System of Particles and Rotational Motion', 'Unit 1 · Mechanics'),
            ('07', 202, 205, 'Gravitation', 'Unit 1 · Mechanics'),
            ('08', 206, 207, 'Mechanical Properties of Solids', 'Unit 1 · Mechanics'),
            ('09', 208, 213, 'Mechanical Properties of Fluids', 'Unit 1 · Mechanics'),
            ('10', 214, 215, 'Oscillations', 'Unit 1 · Mechanics'),
            ('11', 216, 221, 'Waves and Sound', 'Unit 1 · Mechanics'),
            ('12', 222, 227, 'Thermal Properties of Matter', 'Unit 1 · Mechanics'),
            ('13', 228, 230, 'Thermodynamics', 'Unit 1 · Mechanics'),
            ('14', 231, 232, 'Kinetic Theory', 'Unit 1 · Mechanics'),
            ('15', 233, 239, 'Light and Reflection', 'Unit 2 · Optics'),
            ('16', 240, 245, 'Refraction of Light and Lenses', 'Unit 2 · Optics'),
            ('17', 246, 248, 'Total Internal Reflection, Dispersion and Scattering', 'Unit 2 · Optics'),
            ('18', 249, 251, 'Human Eye and Optical Instruments', 'Unit 2 · Optics'),
            ('19', 252, 253, 'Wave Optics', 'Unit 2 · Optics'),
            ('20', 254, 257, 'Electrostatics', 'Unit 3 · Electricity and Magnetism'),
            ('21', 258, 266, 'Electricity', 'Unit 3 · Electricity and Magnetism'),
            ('22', 267, 270, 'Electric Power, Heating Effect and Home Wiring', 'Unit 3 · Electricity and Magnetism'),
            ('23', 271, 276, 'Magnetism and Electromagnetic Induction', 'Unit 3 · Electricity and Magnetism'),
            ('24', 277, 279, 'Electromagnetic Waves and Communication', 'Unit 3 · Electricity and Magnetism'),
            ('25', 280, 282, 'Dual Nature of Radiation and Matter', 'Unit 4 · Modern Physics'),
            ('26', 283, 286, 'Atoms and Nuclei', 'Unit 4 · Modern Physics'),
            ('27', 287, 290, 'Semiconductor Electronics', 'Unit 4 · Modern Physics'),
            ('28', 291, 292, 'Scientists, Universe and Miscellaneous Facts', 'Unit 4 · Modern Physics'),
        ],
    },
    {
        'id': 'chemistry',
        'prefix': 'c',
        'subjectIndex': 4,
        'title': 'Chemistry · Complete Master Notes',
        'badge': '104 Pages · Physical, Inorganic & Organic',
        'subtitle': 'NCERT Class 6 to 12 · The Repeaters (Final Destination English) · Matter, Atomic Structure, Periodic Table, Bonding, Reactions, Acids/Bases, Metals, Carbon & Everyday Chemistry.',
        'note': 'Watermark-free offline extraction with reconstructed tables, crisp vector chemistry diagrams, SSC/Railway PYQ highlights, formulae, and interactive practice checks.',
        'updated': '2027-01-02',
        'chapters': [
            ('01', 294, 309, 'Matter: States, Gas Laws and Solutions', 'Unit 1 · Start Here: Matter and Its Particles'),
            ('02', 310, 316, 'Some Basic Concepts of Chemistry', 'Unit 1 · Start Here: Matter and Its Particles'),
            ('03', 317, 322, 'Structure of the Atom', 'Unit 2 · Inside the Atom'),
            ('04', 323, 325, 'Radioactivity and Nuclear Chemistry', 'Unit 2 · Inside the Atom'),
            ('05', 326, 346, 'Periodic Table and s, p, d, f Block Elements', 'Unit 3 · Elements and How They Join'),
            ('06', 347, 354, 'Chemical Bonding and Molecular Structure', 'Unit 3 · Elements and How They Join'),
            ('07', 355, 360, 'Chemical Reactions and Equations', 'Unit 4 · Chemical Changes'),
            ('08', 361, 365, 'Acids, Bases and Salts', 'Unit 4 · Chemical Changes'),
            ('09', 366, 367, 'Electrochemistry and Batteries', 'Unit 4 · Chemical Changes'),
            ('10', 368, 375, 'Metals and Non-metals (Metallurgy and Alloys)', 'Unit 5 · Metals and Carbon'),
            ('11', 376, 383, 'Carbon, Organic Compounds and Polymers', 'Unit 5 · Metals and Carbon'),
            ('12', 384, 388, 'Fuels, Environment, Air and Water', 'Unit 6 · Chemistry Around Us'),
            ('13', 389, 392, 'Chemistry in Everyday Life', 'Unit 6 · Chemistry Around Us'),
            ('14', 393, 394, 'Common Names and Chemical Formulae', 'Unit 7 · Quick Revision'),
            ('15', 395, 397, 'Scientists and Discoveries', 'Unit 7 · Quick Revision'),
        ],
    },
]

WATERMARK_PATTERNS = [
    re.compile(r'THE\s+REPEATERS', re.I),
    re.compile(r"L\s*E\s*T\s*['’]?\s*S\s+R\s*E\s*S\s*T\s*A\s*R\s*T", re.I),
    re.compile(r"L\s*E\s*T\s*['’]?\s*S\s+D\s*O\s+I\s*T", re.I),
    re.compile(r'O\s*N\s*E\s+L\s*A\s*S\s*T\s+T\s*I\s*M\s*E', re.I),
    re.compile(r'the_repeaters_official', re.I),
    re.compile(r'@therepeaterss', re.I),
    re.compile(r'FINAL\s+DESTINATION', re.I),
    re.compile(r'NCERT\s*\(CLASS\s*6\s*TO\s*12\)', re.I),
    re.compile(r'^P\s*A\s*G\s*E$', re.I),
    re.compile(r'OFFICIAL\s+CHANNEL', re.I),
]

SLUG_STOP = {'and', 'of', 'the', 'in', 'its', 'to', 'for', 'a', 'an'}


def slugify(title: str) -> str:
    words = re.findall(r'[a-z0-9]+', title.lower())
    filtered = [w for w in words if w not in SLUG_STOP] or words
    return '-'.join(filtered[:4])


def norm_ws(text: str) -> str:
    text = text.replace('\u00a0', ' ').replace('\xad', '').replace('\u200b', '').replace('\ufeff', '')
    text = re.sub(r'[ \t]+', ' ', text)
    return text.strip()


def strip_watermark_text(text: str) -> str:
    out = text
    for pat in WATERMARK_PATTERNS:
        out = pat.sub('', out)
    return norm_ws(out)


def is_watermark_only(text: str) -> bool:
    s = strip_watermark_text(text)
    if not s:
        return True
    if re.fullmatch(r'[\d\s•◦◆◇\-–—|/\\.,:;]+', s) and len(s) <= 4:
        return True
    return False


def rects_overlap(a, b, pad=2.0) -> bool:
    return not (a[2] <= b[0] + pad or a[0] >= b[2] - pad or a[3] <= b[1] + pad or a[1] >= b[3] - pad)


def overlap_area(a, b) -> float:
    x0 = max(a[0], b[0])
    y0 = max(a[1], b[1])
    x1 = min(a[2], b[2])
    y1 = min(a[3], b[3])
    if x1 <= x0 or y1 <= y0:
        return 0.0
    return (x1 - x0) * (y1 - y0)


def rect_contains(outer, inner, pad=4.0) -> bool:
    return (inner[0] >= outer[0] - pad and inner[1] >= outer[1] - pad and
            inner[2] <= outer[2] + pad and inner[3] <= outer[3] + pad)


def is_grey_border(rgb) -> bool:
    if not rgb or len(rgb) != 3:
        return False
    r, g, b = rgb
    avg = (r + g + b) / 3.0
    return 0.62 <= avg <= 0.92 and (max(rgb) - min(rgb)) <= 0.16


def is_neutral_light_fill(rgb) -> bool:
    if rgb is None:
        return True
    if len(rgb) != 3:
        return False
    r, g, b = rgb
    avg = (r + g + b) / 3.0
    return avg >= 0.91 and (max(rgb) - min(rgb)) <= 0.08


def extract_clean_tables(page: pymupdf.Page, blocks_cache: list) -> list[dict]:
    """Return list of {'bbox': (x0,y0,x1,y1), 'data': {caption, headers, rows}}."""
    results = []
    try:
        found = page.find_tables().tables
    except Exception:
        found = []

    raw_tables = []
    for t in found:
        bx = tuple(round(v, 1) for v in t.bbox)
        if bx[1] < 54 or bx[3] > 802 or (bx[2] - bx[0]) < 120 or (bx[3] - bx[1]) < 24:
            continue
        mat = t.extract()
        if not mat or len(mat) < 2:
            continue
        ncols = max(len(r) for r in mat)
        if ncols < 2:
            continue
        # Clean rows
        cleaned = []
        for r in mat:
            row = [strip_watermark_text((c or '').replace('\n', ' ')) for c in r]
            while len(row) < ncols:
                row.append('')
            if any(row):
                cleaned.append(row)
        if len(cleaned) < 2:
            continue
        # Drop completely empty columns
        keep_cols = [ci for ci in range(ncols) if any(r[ci] for r in cleaned)]
        if len(keep_cols) < 2:
            continue
        cleaned = [[r[ci] for ci in keep_cols] for r in cleaned]
        # Skip fake 2-col tables that are actually bullet boxes or empty grids
        if len(cleaned) == 2 and all(len(c) > 120 for r in cleaned for c in r if c):
            continue
        raw_tables.append((bx, cleaned))

    # Deduplicate overlapping detections (prefer larger area)
    raw_tables.sort(key=lambda x: -(x[0][2] - x[0][0]) * (x[0][3] - x[0][1]))
    kept = []
    for bx, cleaned in raw_tables:
        if any(overlap_area(bx, k[0]) > 0.35 * min((bx[2]-bx[0])*(bx[3]-bx[1]), (k[0][2]-k[0][0])*(k[0][3]-k[0][1])) for k in kept):
            continue
        kept.append((bx, cleaned))
    kept.sort(key=lambda x: (0 if (x[0][2] - x[0][0]) > 340 and x[0][1] < 130 else (1 if (x[0][0]+x[0][2])/2 < 298 else (2 if (x[0][2]-x[0][0]) <= 340 else 3)), x[0][1]))

    for bx, cleaned in kept:
        # Look for nearest short heading right above the table within same horizontal span
        cap = ''
        best_dist = 34.0
        for b in blocks_cache:
            x0, y0, x1, y1, txt = b[0], b[1], b[2], b[3], b[4]
            if y1 > bx[1] + 4 or bx[1] - y1 > best_dist:
                continue
            if x1 < bx[0] + 15 or x0 > bx[2] - 15:
                continue
            line = strip_watermark_text(txt.replace('\n', ' '))
            if not line or len(line) > 85 or len(line) < 3:
                continue
            if re.match(r'^(•|◦|SSC PYQ|RAILWAY PYQ|PRACTICE|Figure\s+\d)', line, re.I):
                continue
            if '=' in line or ('(' in line and ')' in line and '÷' in line):
                continue
            if ':' in line and len(line) > 25 and not line.endswith(':'):
                continue
            if line.endswith('.') or len(line) < 5:
                continue
            dist = bx[1] - y1
            if dist < best_dist:
                best_dist = dist
                # Strip leading single-letter badge like "B Agents of Pollination"
                cap = re.sub(r'^[✦◆♦\-\s]+|[✦◆♦\-\s]+$', '', line).strip()
        headers = cleaned[0]
        rows = cleaned[1:]
        # If header row looks like data (no short label cells), synthesize generic headers
        if all(len(h) > 45 for h in headers if h):
            rows = cleaned
            headers = [f'Column {i+1}' for i in range(len(cleaned[0]))]
        results.append({
            'bbox': bx,
            'data': {
                'caption': cap,
                'headers': headers,
                'rows': rows,
            },
        })
    return results


def find_figure_boxes(page: pymupdf.Page, table_bboxes: list, pno: int) -> list[tuple]:
    """Find crisp vector diagram boxes (excluding tables, text callouts, PYQ/Practice boxes)."""
    drawings = page.get_drawings()
    cands = []
    for d in drawings:
        r = d['rect']
        w, h = r.width, r.height
        if not (115 <= w <= 550 and 44 <= h <= 370):
            continue
        if r.y0 < 54 or r.y1 > 798:
            continue
        dash = d.get('dashes')
        if dash and '[]' not in str(dash) and str(dash).strip():
            continue
        if not is_grey_border(d.get('color')):
            continue
        if not is_neutral_light_fill(d.get('fill')):
            continue
        bx = (round(r.x0, 1), round(r.y0, 1), round(r.x1, 1), round(r.y1, 1))
        if any(overlap_area(bx, tb) > 0.20 * (w * h) for tb in table_bboxes):
            continue
        cands.append(bx)

    # Keep outermost box when concentric border strokes exist (like p.250)
    cands.sort(key=lambda b: -(b[2] - b[0]) * (b[3] - b[1]))
    outer = []
    for b in cands:
        if any(rect_contains(k, b, pad=8.0) or overlap_area(k, b) > 0.60 * min((k[2]-k[0])*(k[3]-k[1]), (b[2]-b[0])*(b[3]-b[1])) for k in outer):
            continue
        outer.append(b)

    # Filter to genuine visual diagrams (must have real graphic strokes/curves/fills inside, NOT just bullet prose)
    kept = []
    for b in outer:
        w, h = b[2] - b[0], b[3] - b[1]
        area = w * h
        inner_shapes = 0
        non_grey_fills = 0
        curves_or_lines = 0
        for d in drawings:
            dr = d['rect']
            if dr.x0 < b[0] + 2 or dr.y0 < b[1] + 2 or dr.x1 > b[2] - 2 or dr.y1 > b[3] - 2:
                continue
            if dr.width < 1.5 and dr.height < 1.5:
                continue
            inner_shapes += 1
            fill = d.get('fill')
            col = d.get('color')
            if fill and len(fill) == 3 and (max(fill) - min(fill) > 0.08 or sum(fill)/3 < 0.85):
                non_grey_fills += 1
            if col and len(col) == 3 and (max(col) - min(col) > 0.12):
                non_grey_fills += 1
            for it in d.get('items', ()):
                if it[0] in ('c', 'l', 'qu'):
                    curves_or_lines += 1
        # Check text density & skip pure definition/text boxes ("X means – ...")
        clip_txt = strip_watermark_text(page.get_text('text', clip=pymupdf.Rect(b)))
        words = clip_txt.split()
        # Exclude plain prose boxes ("means – ...", bullet sentences, "Rules of...", "SSC PYQ")
        if re.search(r'\b(SSC PYQ|RAILWAY PYQ|PRACTICE)\b', clip_txt):
            continue
        if re.match(r'^[A-Z][^•\n]{2,35}\bmeans\s*[–—-]', clip_txt):
            continue
        bullet_count = clip_txt.count('•') + clip_txt.count('◦')
        if bullet_count >= 2 and non_grey_fills < 3:
            continue
        if len(words) > 65 and non_grey_fills < 4:
            continue
        # Must actually contain drawing content (either colored graphic elements or >=6 vector lines/curves)
        if not (non_grey_fills >= 2 or (inner_shapes >= 6 and curves_or_lines >= 6)):
            continue
        # Reject thin empty callout boxes that only have 1-2 short text lines + a grey rounded box
        if inner_shapes <= 2 and non_grey_fills <= 1:
            continue
        # Check if there is a caption right underneath (within 18pt) and extend box slightly? No, keep clean border + optional caption text
        kept.append(b)

    # Order left column top-down, then right column top-down
    kept.sort(key=lambda b: (0 if (b[2] - b[0]) > 340 else (1 if (b[0] + b[2]) / 2 < 298 else 2), b[1]))
    return kept


def get_figure_caption_and_alt(page: pymupdf.Page, bbox: tuple, blocks_cache: list) -> tuple[str, str, tuple | None]:
    raw_alt = strip_watermark_text(page.get_text('text', clip=pymupdf.Rect(bbox)).replace('\n', ' '))
    # Check if there is a "Figure X.Y ..." line immediately below bbox
    cap = ''
    cap_bbox = None
    for b in blocks_cache:
        x0, y0, x1, y1, txt = b[0], b[1], b[2], b[3], b[4]
        if y0 < bbox[3] - 2 or y0 - bbox[3] > 20:
            continue
        if x1 < bbox[0] + 15 or x0 > bbox[2] - 15:
            continue
        s = strip_watermark_text(txt.replace('\n', ' '))
        if re.match(r'^Figure\s+\d', s, re.I) or (len(s) < 75 and not s.startswith(('•', '◦')) and not s.endswith('.')):
            if re.match(r'^Figure\s+\d', s, re.I):
                cap = s
                cap_bbox = (x0, y0, x1, y1)
                break
    if not cap:
        # Try bottom line inside the figure itself if it reads like a caption
        blks = page.get_text('blocks', clip=pymupdf.Rect(bbox))
        blks = sorted([b for b in blks if b[4].strip()], key=lambda x: x[1])
        if blks:
            last = strip_watermark_text(blks[-1][4].replace('\n', ' '))
            if 6 <= len(last) <= 78 and not is_watermark_only(last):
                cap = last
    if not cap:
        # Look for nearest short heading right above the figure
        for b in blocks_cache:
            x0, y0, x1, y1, txt = b[0], b[1], b[2], b[3], b[4]
            if y1 > bbox[1] + 2 or bbox[1] - y1 > 28:
                continue
            if x1 < bbox[0] + 15 or x0 > bbox[2] - 15:
                continue
            s = strip_watermark_text(txt.replace('\n', ' '))
            if 4 <= len(s) <= 68 and not s.startswith(('•', '◦')) and not s.endswith('.'):
                cap = re.sub(r'^[✦◆♦A-G]\s+(?=[A-Z])', '', s).strip()
    if len(raw_alt) > 220:
        raw_alt = raw_alt[:217].rsplit(' ', 1)[0] + '...'
    return cap, raw_alt, cap_bbox


def extract_page_lines(page: pymupdf.Page, excl_bboxes: list, page_w: float) -> list[str]:
    """Extract clean reading-order text lines outside table & figure bboxes."""
    mid_x = page_w / 2.0
    d = page.get_text('dict')
    # Collect visual lines with bbox
    vlines = []
    for blk in d['blocks']:
        if blk['type'] != 0:
            continue
        for ln in blk['lines']:
            bx = tuple(ln['bbox'])
            # Strip header / footer chrome
            if bx[1] < 54 or bx[3] > 798:
                continue
            # Check exclusion zones (tables + figures + figure captions)
            cx = (bx[0] + bx[2]) / 2.0
            cy = (bx[1] + bx[3]) / 2.0
            skip = False
            for eb in excl_bboxes:
                if eb[0] - 1 <= cx <= eb[2] + 1 and eb[1] - 1 <= cy <= eb[3] + 1:
                    skip = True
                    break
            if skip:
                continue
            # Reconstruct text preserving clean spacing between spans
            txt = ''.join(sp['text'] for sp in ln['spans'])
            txt = strip_watermark_text(txt)
            if not txt or is_watermark_only(txt):
                continue
            # Skip isolated single badge letters next to heading circles ("A", "B", "C") when standing alone
            vlines.append((bx[0], bx[1], bx[2], bx[3], txt))

    # Merge tiny horizontal fragments on the exact same baseline (e.g. "A" badge + "Species")
    vlines.sort(key=lambda l: (round(((l[1] + l[3]) / 2.0) / 5.0), l[0]))
    merged_row = []
    for l in vlines:
        if merged_row:
            p = merged_row[-1]
            same_side = (p[2] < mid_x + 6 and l[0] < mid_x + 6) or (p[0] > mid_x - 6 and l[0] > mid_x - 6)
            p_cy, l_cy = (p[1] + p[3]) / 2.0, (l[1] + l[3]) / 2.0
            gap = l[0] - p[2]
            max_gap = 12 if (re.search(r'\([a-d]\)', p[4]) or re.match(r'^\([a-d]\)', l[4])) else 24
            if same_side and abs(p_cy - l_cy) <= 4.5 and -4 <= gap <= max_gap and not re.match(r'^\([a-d]\)', l[4]):
                sep = '' if (p[4].endswith(('-', '–', '(', '÷', '×')) or l[4].startswith((')', ',', '.', ';', ':', '%'))) else ' '
                if p[4] in ('•', '◦', '▪', '▸', '◆'):
                    sep = ' '
                merged_row[-1] = (p[0], min(p[1], l[1]), max(p[2], l[2]), max(p[3], l[3]), (p[4] + sep + l[4]).strip())
                continue
        merged_row.append(l)

    # Split into zones: top full-width band, left col, right col, bottom full-width band
    top_band, left_col, right_col, bot_band = [], [], [], []
    for l in merged_row:
        x0, y0, x1, y1, txt = l
        crosses_mid = x0 < mid_x - 18 and x1 > mid_x + 18
        if crosses_mid and y0 < 150:
            top_band.append(l)
        elif crosses_mid and y0 > 550:
            bot_band.append(l)
        elif (x0 + x1) / 2.0 < mid_x:
            left_col.append(l)
        else:
            right_col.append(l)

    top_band.sort(key=lambda l: (l[1], l[0]))
    left_col.sort(key=lambda l: (l[1], l[0]))
    right_col.sort(key=lambda l: (l[1], l[0]))
    bot_band.sort(key=lambda l: (l[1], l[0]))

    ordered = top_band + left_col + right_col + bot_band
    # Merge wrapped continuation lines inside one paragraph (gap <= 5.4pt), keeping bullets/options/headings/solutions separate
    final = []
    prev_y1 = None
    prev_col = None
    prev_x0 = None
    for x0, y0, x1, y1, txt in ordered:
        col = 'T' if (x0 < mid_x - 18 and x1 > mid_x + 18 and y0 < 150) else (
              'B' if (x0 < mid_x - 18 and x1 > mid_x + 18 and y0 > 550) else (
              'L' if (x0 + x1) / 2.0 < mid_x else 'R'))
        if txt in ('SSC PYQ', 'RAILWAY PYQ', 'PRACTICE', 'PRACTICE QUESTIONS'):
            final.append(txt)
            prev_y1, prev_col, prev_x0 = y1, col, x0
            continue
        is_bullet = bool(re.match(r'^[•◦▪▸]\s*', txt))
        is_option = bool(re.match(r'^\([a-d]\)\s', txt))
        is_ans = bool(re.match(r'^(Answer:|Solution:|Figure\s+\d|Example\s*[–—:]|Note\s*[–—:]|Tip\s*[–—:]|Trick\s*[–—:])', txt, re.I))
        is_badge_head = bool(re.match(r'^([A-G]\s+[A-Z]|\d+\.\s+[A-Z]|PART\s+\d|UNIT\s+\d)', txt)) and len(txt) < 65
        is_allcaps_head = bool(re.fullmatch(r'[A-Z0-9\s\-–—&(),/:+°.%]{4,64}', txt)) and any(c.isalpha() for c in txt)
        starts_new = (
            not final or col != prev_col or prev_y1 is None or (y0 - prev_y1) > 5.4 or
            is_bullet or is_option or is_ans or is_badge_head or is_allcaps_head
        )
        if not starts_new and final:
            p = final[-1]
            p_is_head = (
                p in ('SSC PYQ', 'RAILWAY PYQ', 'PRACTICE', 'PRACTICE QUESTIONS') or
                (bool(re.fullmatch(r'[A-Z0-9\s\-–—&(),/:+°.%]{4,64}', p)) and any(c.isalpha() for c in p)) or
                (p.endswith((':', '–', '—')) and len(p) < 42 and not p.startswith(('•', '◦'))) or
                bool(re.match(r'^[A-G]\s+[A-Z][A-Za-z &()\-]{2,40}$', p)) or
                bool(re.match(r'^\([a-d]\)\s', p)) or
                p.startswith(('Answer:', 'Solution:'))
            )
            # Also break if indent drops left after a Solution/Answer OR jumps right slightly for a new Q inside PRACTICE
            if p_is_head or (p.startswith('Solution:') and txt[0].isupper()) or (re.match(r'^Q\.\s', txt)):
                starts_new = True
        if starts_new:
            final.append(txt)
        else:
            p = final[-1]
            if p.endswith('-') and len(p) > 2 and p[-2].isalpha() and txt[0].islower():
                final[-1] = p[:-1] + txt
            else:
                final[-1] = p + ' ' + txt
        prev_y1, prev_col, prev_x0 = y1, col, x0

    # Deduplicate stray lone decorative marks & clean repeated spaces
    cleaned = []
    for line in final:
        s = norm_ws(re.sub(r'[✦◆♦]+\s*', '', line))
        s = re.sub(r'^[A-Z]\s*$', '', s)
        s = re.sub(r'^◦\s*', '• ', s)
        # Fix reversed circular badge merge like "Species A" -> "A Species"
        s = re.sub(r'^([A-Z][a-z]+)\s+([A-G])$', r'\2 \1', s)
        if not s or is_watermark_only(s):
            continue
        if cleaned and cleaned[-1].lower() == s.lower():
            continue
        cleaned.append(s)
    return cleaned


def parse_practice_mcqs(all_lines: list[str]) -> list[dict]:
    """Extract ONLY clean, verified PRACTICE QUESTIONS (a)(b)(c)(d) + Answer + Solution."""
    checks = []
    seen_q = set()
    n = len(all_lines)
    for i in range(n):
        line = all_lines[i]
        m_ans = re.match(r'^Answer:\s*\(([a-d])\)\s*(.*)', line, re.I)
        if not m_ans:
            continue
        ans_letter = m_ans.group(1).lower()
        ans = 'abcd'.index(ans_letter)
        # Walk backwards strictly stopping at previous Answer/Solution/PYQ/PRACTICE boundary
        back = []
        for j in range(i - 1, max(-1, i - 10), -1):
            lj = all_lines[j]
            if lj.startswith(('Answer:', 'Solution:')) or lj in ('PRACTICE', 'PRACTICE QUESTIONS', 'SSC PYQ', 'RAILWAY PYQ'):
                break
            back.append(lj)
        back.reverse()
        if not back:
            continue
        joined = ' '.join(back)
        idx_a = joined.find('(a)')
        if idx_a < 0:
            continue
        pre = joined[:idx_a].lstrip('• ').strip()
        opt_chunk = joined[idx_a:]
        m_opts = re.findall(r'\(([a-d])\)\s*(.*?)(?=\s*\([b-d]\)|$)', opt_chunk, re.I)
        if len(m_opts) != 4:
            continue
        opts = [norm_ws(v) for _, v in m_opts]
        # Strict validation: zero bleed into options or question stem!
        if not (16 <= len(pre) <= 230):
            continue
        if pre[0].islower() or not any(k in pre for k in ('?', ':', 'Find', 'Calculate', 'How', 'Which', 'What', 'Consider')):
            continue
        if any(bad in pre for bad in ('Solution:', 'Answer:', 'pranayama')):
            continue
        if any((not o) or len(o) > 58 or 'Solution' in o or 'Answer' in o or '?' in o or re.search(r'\b(is|are):$', o) or re.search(r'\([a-d]\)', o) for o in opts):
            continue
        if len(set(o.lower() for o in opts)) < 3:
            continue
        # Extract clean single-line Solution immediately after Answer
        sol = ''
        if i + 1 < n and all_lines[i + 1].startswith('Solution:'):
            sol = norm_ws(all_lines[i + 1][len('Solution:'):])
        else:
            sol = f'Correct answer: ({ans_letter}) {opts[ans]}.'
        if len(sol) > 320:
            sol = sol[:317].rsplit(' ', 1)[0] + '…'
        key = pre.lower()
        if key not in seen_q:
            seen_q.add(key)
            checks.append({'q': pre, 'opts': opts, 'ans': ans, 'why': sol})
    return checks[:10]


def extract_pyq_traps(pages: list[dict], title: str) -> list[str]:
    """Pull up to 6 crisp SSC/Railway PYQ high-yield trap lines from chapter pages."""
    traps = []
    seen = set()
    for pg in pages:
        in_pyq = False
        for line in pg['lines']:
            if line in ('SSC PYQ', 'RAILWAY PYQ'):
                in_pyq = True
                continue
            if line in ('PRACTICE', 'PRACTICE QUESTIONS') or (len(line) < 55 and re.fullmatch(r'[A-Z0-9\s\-–—&(),/:+°.%]+', line)):
                in_pyq = False
                continue
            if in_pyq or '[SSC' in line or '[RRB' in line or '[RPF' in line:
                clean = line.lstrip('• ').strip()
                if 28 <= len(clean) <= 220 and clean.lower() not in seen:
                    seen.add(clean.lower())
                    traps.append(clean)
                    if len(traps) >= 6:
                        return traps
    # Fallback: pick "means –" or key bold facts if fewer than 2 PYQ traps
    if len(traps) < 2:
        for pg in pages:
            for line in pg['lines']:
                clean = line.lstrip('• ').strip()
                if 'means –' in clean and 24 <= len(clean) <= 180 and clean.lower() not in seen:
                    seen.add(clean.lower())
                    traps.append(clean)
                    if len(traps) >= 4:
                        return traps
    return traps


def build_summary(title: str, pages: list[dict]) -> str:
    """Build a crisp 1-2 sentence factual summary strictly from chapter's own lines."""
    defs = []
    for pg in pages[:2]:
        for line in pg['lines']:
            s = line.lstrip('• ').strip()
            if s.lower() == title.lower() or s in ('SSC PYQ', 'RAILWAY PYQ', 'PRACTICE', 'PRACTICE QUESTIONS'):
                continue
            if 'means –' in s and len(s) < 180:
                defs.append(s)
            elif len(s) >= 40 and not s.isupper() and not s.startswith(('Figure ', 'Answer:', 'Solution:', '(a)')):
                if not defs:
                    defs.append(s)
            if len(defs) >= 2:
                break
        if len(defs) >= 2:
            break
    if defs:
        out = ' '.join(defs[:2])
        if len(out) > 250:
            out = out[:247].rsplit(' ', 1)[0] + '…'
        return out
    return f'Complete NCERT Class 6–12 reference notes for {title} ({len(pages)} pages).'


def find_mnemonic(pages: list[dict]) -> str:
    for pg in pages:
        for line in pg['lines']:
            s = line.lstrip('• ').strip()
            if re.search(r'\b(trick|mnemonic)\b', s, re.I) and 15 <= len(s) <= 220:
                return s
    return ''


def main():
    assert PDF_PATH.exists(), f'Missing {PDF_PATH}'
    doc = pymupdf.open(str(PDF_PATH))
    assert len(doc) == 397, f'Expected 397 pages, got {len(doc)}'

    # Blank watermark XObject /WmNew (xref 1606) in memory so diagrams export 100% watermark-free!
    for p in doc:
        obj = doc.xref_object(p.xref)
        for m in re.finditer(r'/(Wm\w*)\s+(\d+)\s+0\s+R', obj):
            name, xr = m.group(1), int(m.group(2))
            if doc.xref_get_key(xr, 'Subtype')[1] == '/Form':
                doc.update_stream(xr, b'')

    # Reuse existing WebP figures unless --regen-figs is passed (idempotent & fast)
    import sys
    regen_figs = '--regen-figs' in sys.argv
    if regen_figs and FIG_DIR.exists():
        shutil.rmtree(FIG_DIR)
    FIG_DIR.mkdir(parents=True, exist_ok=True)

    # Verify chapter spans cover ALL 388 content pages exactly once
    covered = []
    for spec in PACK_SPECS:
        for num, p0, p1, title, tag in spec['chapters']:
            covered.extend(range(p0, p1 + 1))
    expected_pages = list(range(8, 177)) + list(range(178, 293)) + list(range(294, 398))
    assert covered == expected_pages, f'Coverage mismatch! len={len(covered)} vs {len(expected_pages)}'

    total_figs = 0
    total_fig_bytes = 0
    total_tables = 0
    total_checks = 0
    total_lines = 0

    for spec in PACK_SPECS:
        chapters_out = []
        for num, p0, p1, title, tag in spec['chapters']:
            cid = f"{spec['prefix']}{num}-{slugify(title)}"
            full_pages = []
            ch_lines_all = []
            for pno in range(p0, p1 + 1):
                page = doc[pno - 1]
                blocks_cache = page.get_text('blocks')
                tables = extract_clean_tables(page, blocks_cache)
                t_bboxes = [t['bbox'] for t in tables]
                fig_bboxes = find_figure_boxes(page, t_bboxes, pno)

                figures = []
                excl = list(t_bboxes)
                for fi, fbx in enumerate(fig_bboxes, 1):
                    cap, alt, cap_bbox = get_figure_caption_and_alt(page, fbx, blocks_cache)
                    fname = f'sci-p{pno}-{fi}.webp'
                    fpath = FIG_DIR / fname
                    if regen_figs or not fpath.exists():
                        clip = pymupdf.Rect(max(0, fbx[0] - 2), max(0, fbx[1] - 2),
                                            min(page.rect.width, fbx[2] + 2), min(page.rect.height, fbx[3] + 2))
                        pix = page.get_pixmap(dpi=132, clip=clip)
                        wbytes = pix.pil_tobytes(format='WEBP', quality=76, method=4)
                        fpath.write_bytes(wbytes)
                    else:
                        wbytes = fpath.read_bytes()
                    total_figs += 1
                    total_fig_bytes += len(wbytes)
                    figures.append({'file': fname, 'caption': cap, 'alt': alt})
                    excl.append(fbx)
                    if cap_bbox:
                        excl.append(cap_bbox)

                lines = extract_page_lines(page, excl, page.rect.width)
                ch_lines_all.extend(lines)
                pg_obj = {
                    'p': pno,
                    'lines': lines,
                    'tables': [t['data'] for t in tables],
                    'diagrams': [],
                }
                if figures:
                    pg_obj['figures'] = figures
                full_pages.append(pg_obj)
                total_tables += len(tables)
                total_lines += len(lines)

            checks = parse_practice_mcqs(ch_lines_all)
            total_checks += len(checks)
            chapters_out.append({
                'id': cid,
                'num': num,
                'pdfRange': f'PDF p. {p0}' if p0 == p1 else f'PDF pp. {p0}–{p1}',
                'title': title,
                'tag': tag,
                'summary': build_summary(title, full_pages),
                'mnemonic': find_mnemonic(full_pages),
                'traps': extract_pyq_traps(full_pages, title),
                'tables': [],
                'checks': checks,
                'fullPages': full_pages,
                'diagrams': [],
            })

        out_pack = {
            'id': spec['id'],
            'subjectIndex': spec['subjectIndex'],
            'title': spec['title'],
            'badge': spec['badge'],
            'subtitle': spec['subtitle'],
            'note': spec['note'],
            'pdfIntegrated': True,
            'updated': spec['updated'],
            'chapters': chapters_out,
        }
        out_path = DEEP / f"{spec['id']}.json"
        out_path.write_text(json.dumps(out_pack, ensure_ascii=False, separators=(',', ':')) + '\n', encoding='utf-8')
        sz_kb = out_path.stat().st_size / 1024
        pg_cnt = sum(len(c['fullPages']) for c in chapters_out)
        tbl_cnt = sum(len(pg['tables']) for c in chapters_out for pg in c['fullPages'])
        fig_cnt = sum(len(pg.get('figures', [])) for c in chapters_out for pg in c['fullPages'])
        chk_cnt = sum(len(c['checks']) for c in chapters_out)
        print(f"Wrote {out_path.name}: {len(chapters_out)} ch, {pg_cnt} pp, {tbl_cnt} tbl, {fig_cnt} fig, {chk_cnt} mcq, {sz_kb:.1f} KB")

    print(f"TOTAL: 81 ch | 388 pp | {total_tables} tbl | {total_figs} fig ({total_fig_bytes/1024/1024:.2f} MB WebP) | {total_checks} parsed mcq | {total_lines} lines")


if __name__ == '__main__':
    main()

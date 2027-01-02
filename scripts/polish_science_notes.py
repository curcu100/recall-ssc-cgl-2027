"""Polish and normalize deep_notes/{biology,physics,chemistry}.json so every single
chapter satisfies build_pwa.py table invariants with zero empty cells, zero blank
captions, zero sparse diagram-bleed tables, and zero table duplication.

Idempotent: safe to re-run cleanly.
"""
from __future__ import annotations

import json
import re
from pathlib import Path

DEEP = Path(__file__).resolve().parents[1] / 'deep_notes'

# Exact hand-cleaned replacements for the 15 sparse/diagram-bleed PDF tables
REPLACE_TABLES: dict[tuple[str, int, int], list[dict]] = {
    ('biology', 118, 1): [{
        'caption': 'Four Basic Animal Tissues',
        'headers': ['Tissue', 'Remember it as'],
        'rows': [
            ['Epithelial', 'The cover and lining'],
            ['Connective', 'The joiner and supporter'],
            ['Muscular', 'The mover'],
            ['Nervous', 'The messenger'],
        ],
    }],
    ('biology', 139, 1): [{
        'caption': 'Post-Fertilisation Changes in a Flower',
        'headers': ['Before Fertilisation', 'After Fertilisation'],
        'rows': [
            ['Ovule', 'Seed'],
            ['Ovary', 'Fruit'],
            ['Ovary wall', 'Pericarp'],
            ['Integuments', 'Seed coat'],
        ],
    }],
    ('biology', 148, 0): [{
        'caption': 'Assisted Reproductive Technologies (ART)',
        'headers': ['Technique', 'What is done'],
        'rows': [
            ['IVF + ET', 'Fertilisation in the lab (“test-tube baby”), then embryo transfer'],
            ['ZIFT', 'Zygote or embryo up to 8 cells transferred into fallopian tube'],
            ['IUT', 'Embryo of more than 8 cells transferred into uterus'],
            ['GIFT', 'Donor ovum transferred into fallopian tube'],
            ['ICSI', 'Single sperm injected directly into the ovum'],
            ['IUI', 'Semen placed directly inside the uterus'],
        ],
    }],
    ('biology', 156, 1): [{
        'caption': 'Steps of DNA Fingerprinting',
        'headers': ['Step', 'Process'],
        'rows': [
            ['1. Isolation & Digestion', 'Isolate DNA and cut it into fragments using restriction enzymes'],
            ['2. Gel Electrophoresis', 'Separate DNA fragments by size'],
            ['3. Southern Blotting', 'Transfer separated DNA bands onto a membrane'],
            ['4. Hybridisation', 'VNTR probe binds matching repeating sequences'],
            ['5. Autoradiography', 'Shows the unique DNA band pattern'],
        ],
    }],
    ('physics', 197, 0): [{
        'caption': 'Three Classes of Levers',
        'headers': ['Class', 'In the middle', 'Examples'],
        'rows': [
            ['First', 'Fulcrum (F)', 'See-saw, crowbar, scissors, pliers, beam balance'],
            ['Second', 'Load (L) — MA > 1', 'Nutcracker, wheelbarrow, bottle opener'],
            ['Third', 'Effort (E) — MA < 1', 'Tongs, tweezers, human forearm, fishing rod'],
        ],
    }],
    ('physics', 207, 0): [{
        'caption': 'Elastic Moduli of Solids and Fluids',
        'headers': ['Modulus', 'Formula', 'Where it is used'],
        'rows': [
            ["Young's modulus (Y)", 'FL ÷ (A × ΔL)', 'Change in length of solids'],
            ['Shear modulus (G)', '(F/A) ÷ θ', 'Change in shape of solids; G ≈ Y/3'],
            ['Bulk modulus (B)', '−p ÷ (ΔV/V)', 'Change in volume of solids, liquids and gases'],
        ],
    }],
    ('physics', 216, 0): [{
        'caption': 'Three Broad Types of Waves',
        'headers': ['Wave type', 'Key feature'],
        'rows': [
            ['Mechanical', 'Requires a material medium (e.g. sound, water waves)'],
            ['Electromagnetic', 'Needs no medium; travels at c in vacuum (e.g. light, radio)'],
            ['Matter waves', 'Wave nature associated with moving particles (de Broglie)'],
        ],
    }],
    ('physics', 222, 0): [{
        'caption': 'Temperature Scales Comparison',
        'headers': ['Point', 'Celsius', 'Fahrenheit', 'Kelvin'],
        'rows': [
            ['Steam point (water boils)', '100 °C', '212 °F', '373.15 K'],
            ['Ice point (water freezes)', '0 °C', '32 °F', '273.15 K'],
            ['Normal human body', '37 °C', '98.6 °F', '310 K'],
            ['Absolute zero', '−273.15 °C', '−459.67 °F', '0 K'],
        ],
    }],
    ('physics', 249, 1): [{
        'caption': 'Accommodation of the Human Eye',
        'headers': ['Part', 'Far object', 'Near object'],
        'rows': [
            ['Ciliary muscles', 'Relaxed', 'Contracted'],
            ['Eye lens', 'Thin', 'Thick'],
            ['Focal length', 'Long', 'Short'],
        ],
    }],
    ('physics', 283, 2): [{
        'caption': 'Spectral Series of Hydrogen',
        'headers': ['Series of hydrogen', 'Region'],
        'rows': [
            ['Lyman', 'Ultraviolet'],
            ['Balmer', 'Visible'],
            ['Paschen', 'Infrared'],
        ],
    }],
    ('physics', 285, 0): [{
        'caption': 'Alpha, Beta and Gamma Rays',
        'headers': ['Ray', 'What it is', 'Charge', 'Passing power'],
        'rows': [
            ['Alpha (α)', 'Helium nucleus (2 protons + 2 neutrons)', '+2e', 'Least; paper stops it'],
            ['Beta (β)', 'Fast electron or positron', '−e or +e', 'Medium; aluminium stops it'],
            ['Gamma (γ)', 'High-energy photon', 'None', 'Most; needs thick lead'],
        ],
    }],
    ('physics', 287, 2): [
        {
            'caption': 'Band Energy Gaps by Material Class',
            'headers': ['Material', 'Energy gap (Eg)'],
            'rows': [
                ['Metal', 'Nearly 0 (bands overlap)'],
                ['Semiconductor', 'Less than 3 eV'],
                ['Insulator', 'More than 3 eV'],
            ],
        },
        {
            'caption': 'Typical Energy Gap Examples',
            'headers': ['Element', 'Eg', 'Type'],
            'rows': [
                ['Carbon (diamond)', '5.4 eV', 'Insulator'],
                ['Silicon', '1.1 eV', 'Semiconductor'],
                ['Germanium', '0.7 eV', 'Semiconductor'],
                ['Tin', '0 eV', 'Metal'],
            ],
        },
    ],
    ('chemistry', 315, 0): [{
        'caption': 'Concentration of Solutions',
        'headers': ['Measure', 'Formula'],
        'rows': [
            ['Mass %', '(Mass of solute ÷ Mass of solution) × 100'],
            ['Mole fraction of A', 'Moles of A ÷ Total moles'],
            ['Molarity (M)', 'Moles of solute ÷ Volume of solution (L)'],
            ['Molality (m)', 'Moles of solute ÷ Mass of solvent (kg)'],
        ],
    }],
    ('chemistry', 345, 1): [{
        'caption': 'Oxidation States of Actinides',
        'headers': ['Element', 'Oxidation states', 'Element', 'Oxidation states'],
        'rows': [
            ['Ac', '3', 'Bk', '3, 4'],
            ['Th', '3, 4', 'Cf', '3'],
            ['Pa', '3, 4, 5', 'Es', '3'],
            ['U', '3, 4, 5, 6', 'Fm', '3'],
            ['Np', '3, 4, 5, 6, 7', 'Md', '2, 3'],
            ['Pu', '3, 4, 5, 6, 7', 'No', '2, 3'],
            ['Am', '3, 4, 5, 6', 'Lr', '3'],
            ['Cm', '3, 4', '—', '—'],
        ],
    }],
    ('chemistry', 387, 1): [{
        'caption': 'Heavy Metal Pollutants and Effects',
        'headers': ['Heavy metal', 'Effect / Source'],
        'rows': [
            ['Cadmium', 'Causes Itai-itai disease'],
            ['Mercury', 'Present in CFL lamps; neurological toxin'],
            ['Arsenic', 'Metalloid found in Bengal basin groundwater'],
            ['Chromium', 'Waste from leather factories (tanneries)'],
        ],
    }],
}

# Quick-recall tables for the 3 chapters that had no multi-column PDF tables
MISSING_CH_TABLES = {
    ('biology', 'b22-transport-nutrition-plants'): {
        'caption': 'Plant Transport, Transpiration & Mineral Nutrition',
        'headers': ['Topic', 'Key facts'],
        'rows': [
            ['Xylem', 'Water & minerals upward from roots; tracheids, vessels, fibres, parenchyma'],
            ['Phloem', 'Food from leaves to all plant parts'],
            ['Stomatal transpiration', 'Water vapour lost via stomata controlled by guard cells (major share)'],
            ['Cuticular & lenticular', 'Waxy cuticle layer & tiny bark openings (lenticels)'],
            ['Micronutrients', 'Fe, Mn, Cu, Zn, B, Mo, Cl, Ni (tiny amounts essential for plants)'],
            ['Nitrogen fixation', 'Plants absorb nitrate/ammonium; Rhizobium in legume root nodules fixes N2'],
        ],
    },
    ('physics', 'p19-wave-optics'): {
        'caption': 'Key Phenomena of Wave Optics',
        'headers': ['Phenomenon', 'Core principle & proof'],
        'rows': [
            ["Huygens' principle (1678)", 'Each point on a wavefront emits secondary wavelets; explains wave propagation'],
            ['Interference', 'Two coherent waves overlap → bright & dark fringes (constant phase difference)'],
            ['Diffraction', 'Bending/spreading of light past small openings or sharp edges (~wavelength size)'],
            ['Polarisation', 'Restricts transverse waves to one plane; Polaroids cut glare & prove light is transverse'],
            ['Sound wave trap', 'Sound in air is longitudinal, so it cannot be polarised'],
        ],
    },
    ('chemistry', 'c09-electrochemistry-batteries'): {
        'caption': 'Electrolytes, Galvanic Cells & Common Batteries',
        'headers': ['Device / Concept', 'Key facts'],
        'rows': [
            ['Strong vs Weak electrolyte', 'Strong (HCl, NaCl, NaOH) ionises almost fully; weak (ethanoic acid, NH4OH) partly'],
            ['Galvanic cell terminals', 'Anode = negative (oxidation); Cathode = positive (reduction)'],
            ['Dry cell (Leclanché)', 'Zn container anode; carbon rod cathode; MnO2 + carbon + NH4Cl/ZnCl2 paste'],
            ['Lead storage battery', 'Pb anode, PbO2 cathode, H2SO4 electrolyte (used up during discharge)'],
            ['Nickel–cadmium & Fuel cell', 'Ni–Cd is rechargeable; H2–O2 fuel cell uses porous catalyst electrodes'],
        ],
    },
}


def clean_caption(t: dict, ch_title: str, pno: int) -> str:
    cap = re.sub(r'\s+', ' ', (t.get('caption') or '')).strip()
    if cap and len(cap) >= 5 and '=' not in cap:
        return cap
    hdrs = [re.sub(r'\s+', ' ', str(h)).strip() for h in t.get('headers', []) if str(h).strip() and not str(h).startswith('Column ')]
    if len(hdrs) >= 2:
        cand = f'{hdrs[0]} · {hdrs[1]}'
        if len(cand) <= 68:
            return f'{cand} (p. {pno})'
    return f'{ch_title} — Table (p. {pno})'


def normalize_table(t: dict, ch_title: str, pno: int) -> dict | None:
    headers = [re.sub(r'\s+', ' ', str(h)).strip() for h in t.get('headers', [])]
    rows = [[re.sub(r'\s+', ' ', str(c)).strip() for c in r] for r in t.get('rows', [])]
    if not rows or len(headers) < 2:
        return None
    ncols = len(headers)
    # Drop completely empty columns across header + all rows
    keep = [ci for ci in range(ncols) if headers[ci] or any(ci < len(r) and r[ci] for r in rows)]
    if len(keep) < 2:
        return None
    headers = [headers[ci] or f'Col {k+1}' for k, ci in enumerate(keep)]
    rows = [[(r[ci] if ci < len(r) else '') for ci in keep] for r in rows]
    ncols = len(headers)

    # Merge obvious vertical continuation rows (row[0] blank, only 1 non-empty cell)
    merged = []
    for r in rows:
        non_empty_idx = [i for i, c in enumerate(r) if c]
        if not non_empty_idx:
            continue
        if merged and not r[0] and len(non_empty_idx) == 1:
            ci = non_empty_idx[0]
            if merged[-1][ci]:
                merged[-1][ci] = (merged[-1][ci] + ' ' + r[ci]).strip()
                continue
        merged.append(r)

    # Fill remaining empty cells cleanly with '—'
    for r in merged:
        for i in range(ncols):
            if not r[i]:
                r[i] = '—'

    if not merged:
        return None
    return {
        'caption': clean_caption({'caption': t.get('caption', ''), 'headers': headers}, ch_title, pno),
        'headers': headers,
        'rows': merged,
    }


def main():
    for pack in ['biology', 'physics', 'chemistry']:
        path = DEEP / f'{pack}.json'
        data = json.loads(path.read_text(encoding='utf-8'))

        for ch in data['chapters']:
            # 1. Apply exact table replacements + normalize every page table
            for pg in ch['fullPages']:
                pno = pg['p']
                new_tables = []
                for ti, t in enumerate(pg.get('tables', [])):
                    repl = REPLACE_TABLES.get((pack, pno, ti))
                    if repl is not None:
                        for rt in repl:
                            nt = normalize_table(rt, ch['title'], pno)
                            if nt:
                                new_tables.append(nt)
                    else:
                        nt = normalize_table(t, ch['title'], pno)
                        if nt:
                            new_tables.append(nt)
                pg['tables'] = new_tables

            # 2. Ensure chapter['tables'] is populated without duplicating page tables
            if not ch.get('tables'):
                manual = MISSING_CH_TABLES.get((pack, ch['id']))
                if manual:
                    ch['tables'] = [manual]
                else:
                    # Promote the first page table in this chapter to chapter['tables'] (removed from page -> zero duplication!)
                    promoted = False
                    for pg in ch['fullPages']:
                        if pg['tables']:
                            ch['tables'] = [pg['tables'].pop(0)]
                            promoted = True
                            break
                    assert promoted, f'No table found for {pack}:{ch["id"]}'

            # 3. Verify strict build_pwa invariants
            assert ch['tables'], ch['id']
            all_t = ch['tables'] + [t for pg in ch['fullPages'] for t in pg['tables']]
            for t in all_t:
                assert t['caption'] and len(t['headers']) > 1 and t['rows'], (pack, ch['id'], t)
                assert all(len(r) == len(t['headers']) and all(r) for r in t['rows']), (pack, ch['id'], t)

        path.write_text(json.dumps(data, ensure_ascii=False, separators=(',', ':')) + '\n', encoding='utf-8')
        ch_t = sum(len(c['tables']) for c in data['chapters'])
        pg_t = sum(len(pg['tables']) for c in data['chapters'] for pg in c['fullPages'])
        figs = sum(len(pg.get('figures', [])) for c in data['chapters'] for pg in c['fullPages'])
        mcqs = sum(len(c['checks']) for c in data['chapters'])
        print(f"Polished {path.name}: {len(data['chapters'])} ch | ch_tbl={ch_t} + pg_tbl={pg_t} = {ch_t+pg_t} tbl | {figs} fig | {mcqs} mcq")


if __name__ == '__main__':
    main()

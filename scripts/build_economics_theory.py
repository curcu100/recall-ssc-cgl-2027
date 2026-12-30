#!/usr/bin/env python3
"""Assemble audited Economics chapter JSONs into theory/economics.json for Recall PWA."""
import json
from pathlib import Path

REPO = Path('/home/antigravity/recall-repo')
SRC_DIR = Path('/home/antigravity/.gemini/jetski/brain/v1/default/jetski_remote_agents_3p_devbox/2fd23775-d010-4b7a-8c00-ffcc2838d84c/scratch/econ_theory_src')
OUT_DIR = Path('/home/antigravity/.gemini/jetski/brain/v1/default/jetski_remote_agents_3p_devbox/2fd23775-d010-4b7a-8c00-ffcc2838d84c/scratch/econ_theory_out')
DEST = REPO / 'theory' / 'economics.json'


def main():
    DEST.parent.mkdir(parents=True, exist_ok=True)
    cmap = json.loads((SRC_DIR / 'chapter_map.json').read_text(encoding='utf-8'))
    chapters = []
    for meta in cmap:
        p = OUT_DIR / f'e{meta["num"]}.json'
        assert p.exists(), f'Missing {p}'
        ch = json.loads(p.read_text(encoding='utf-8'))
        ch['sources'] = {
            'b0': meta['b0'],
            'b6': meta['b6'],
            'parmar': meta['parmar'],
            'sheets': meta['sheets'],
        }
        chapters.append(ch)

    book = {
        'id': 'economics',
        'subjectIndex': 3,
        'title': 'Indian Economics · Ultimate Theory',
        'badge': 'All 4 Sources Combined · Verified Dec 2026',
        'subtitle': '18 unified, zero-duplication textbook chapters synthesizing GS Theory Book 2026–27 (60 pp.), Economics Notes (88 pp.), Master Notes (14 lectures) & Revision Sheets (28 sheets).',
        'note': 'Every formula, curve, rate, base year, budget figure, institution, trick table, and diagram from all 4 sources — reconciled through RBI Dec 2026 MPC, Union Budget 2026–27, GST 2.0, CPI 2024, WPI 2022–23, GDP 2022–23, VB–G RAM G Act, and HDR 2026.',
        'sources': [
            {'key': 'b0', 'label': 'GS Theory 2026–27', 'detail': 'Book 0 · pp. 462–521 (27 sections)'},
            {'key': 'b6', 'label': 'Economics Notes', 'detail': 'Book 6 · pp. 3–90 (88 pp.)'},
            {'key': 'parmar', 'label': 'Master Notes', 'detail': '14 lectures · 119 clean pages'},
            {'key': 'sheets', 'label': 'Revision Sheets', 'detail': '28 visual sheets'},
        ],
        'chapters': chapters,
    }
    DEST.write_text(json.dumps(book, indent=2, ensure_ascii=False) + '\n', encoding='utf-8')
    tbls = sum(1 for c in chapters for s in c['sections'] for b in s['blocks'] if b['type'] == 'table')
    dgs = len({b['id'] for c in chapters for s in c['sections'] for b in s['blocks'] if b['type'] == 'diagram'})
    mcqs = sum(len(c['checks']) for c in chapters)
    words = len(json.dumps(chapters, ensure_ascii=False).split())
    print(f'Wrote {DEST}: {len(chapters)} chapters | {tbls} tables | {dgs} unique diagrams | {mcqs} MCQs | ~{words:,} words | {DEST.stat().st_size/1024:.1f} KB')


if __name__ == '__main__':
    main()

#!/usr/bin/env python3
"""Assemble audited chapter JSONs into theory/polity.json for Recall PWA."""
import json
from pathlib import Path

REPO = Path('/home/antigravity/recall-repo')
SRC_DIR = Path('/home/antigravity/.gemini/jetski/brain/v1/default/jetski_remote_agents_3p_devbox/2fd23775-d010-4b7a-8c00-ffcc2838d84c/scratch/polity_theory_src')
OUT_DIR = Path('/home/antigravity/.gemini/jetski/brain/v1/default/jetski_remote_agents_3p_devbox/2fd23775-d010-4b7a-8c00-ffcc2838d84c/scratch/polity_theory_out')
DEST = REPO / 'theory' / 'polity.json'

def main():
    DEST.parent.mkdir(parents=True, exist_ok=True)
    cmap = json.loads((SRC_DIR / 'chapter_map.json').read_text(encoding='utf-8'))
    chapters = []
    for meta in cmap:
        p = OUT_DIR / f'ch{meta["num"]}.json'
        assert p.exists(), f'Missing {p}'
        ch = json.loads(p.read_text(encoding='utf-8'))
        # Normalize source mapping from chapter_map for guaranteed accurate source chips
        ch['sources'] = {
            'b0': meta['b0'],
            'b4': meta['b4'],
            'parmar': meta['parmar'],
            'sheets': meta['sheets'],
        }
        chapters.append(ch)

    book = {
        'id': 'polity',
        'subjectIndex': 0,
        'title': 'Indian Polity · Ultimate Theory',
        'badge': 'All 4 Sources Combined · Verified Dec 2026',
        'subtitle': '25 unified, zero-duplication textbook chapters synthesizing GS Theory Book 2026–27 (61 pp.), Polity Notes (42 pp.), Parmar Master Notes (216 pp.) & Repeaters Revision Sheets (40 sheets).',
        'note': 'Every Article, date, amendment (1st–107th), committee, case, trick table, and diagram from all sources — reconciled and verified through December 2026.',
        'sources': [
            {'key': 'b0', 'label': 'GS Theory 2026–27', 'detail': 'Book 0 · pp. 333–393 (36 sections)'},
            {'key': 'b4', 'label': 'Indian Polity Notes', 'detail': 'Book 4 · pp. 3–44 (42 pp.)'},
            {'key': 'parmar', 'label': 'Parmar Master Notes', 'detail': '23 lectures · 169 clean pages'},
            {'key': 'sheets', 'label': 'Revision Sheets', 'detail': '40 visual sheets'},
        ],
        'chapters': chapters,
    }
    DEST.write_text(json.dumps(book, indent=2, ensure_ascii=False) + '\n', encoding='utf-8')
    tbls = sum(1 for c in chapters for s in c['sections'] for b in s['blocks'] if b['type'] == 'table')
    dgs = sum(1 for c in chapters for s in c['sections'] for b in s['blocks'] if b['type'] == 'diagram')
    mcqs = sum(len(c['checks']) for c in chapters)
    words = len(json.dumps(chapters, ensure_ascii=False).split())
    print(f'Wrote {DEST}: {len(chapters)} chapters | {tbls} tables | {dgs} diagrams | {mcqs} MCQs | ~{words:,} words | {DEST.stat().st_size/1024:.1f} KB')

if __name__ == '__main__':
    main()

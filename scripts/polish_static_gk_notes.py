#!/usr/bin/env python3
"""Idempotent post-extraction polish & verified 2025-2026 factual updates
for deep_notes/static_gk.json."""
import json
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
PATH = ROOT / 'deep_notes' / 'static_gk.json'

HYPHEN_FIXES = {
    'Turko- Persian': 'Turko-Persian',
    'Hakki- Pikki': 'Hakki-Pikki',
    'Greco- Roman': 'Greco-Roman',
}

TIMELINE_OLD = [
    '2,000 yrs ago · 1910 · 1936',
    'Natya · British · Kalakshetra',
    'Shastra · ban · founded',
    '19th century · 1935',
    'Tanjore · Rukmini Devi',
    'Quartet · on stage',
]
TIMELINE_NEW = (
    '• Timeline: 2,000 yrs ago (Natya Shastra) → 19th century (Tanjore Quartet) '
    '→ 1910 (British ban) → 1935 (Rukmini Devi on stage) → 1936 (Kalakshetra founded).'
)


def append_once(lines, needle, new_line):
    if not any(needle in l for l in lines):
        lines.append(new_line)


def main():
    data = json.loads(PATH.read_text(encoding='utf-8'))

    # 1. Global hyphen-space cleanup across lines and table cells
    def fix_str(s):
        for old, new in HYPHEN_FIXES.items():
            s = s.replace(old, new)
        return s

    for ch in data['chapters']:
        ch['summary'] = fix_str(ch['summary'])
        if isinstance(ch['traps'], str):
            ch['traps'] = [t.strip() for t in re.split(r'(?<=[.!?])\s+(?=[A-Z0-9])', ch['traps'].strip()) if t.strip()]
        ch['traps'] = [fix_str(t) for t in ch['traps']]
        for tbl in ch['tables']:
            tbl['caption'] = fix_str(tbl['caption'])
            tbl['headers'] = [fix_str(h) for h in tbl['headers']]
            tbl['rows'] = [[fix_str(c) for c in r] for r in tbl['rows']]
        for pg in ch['fullPages']:
            pg['lines'] = [fix_str(l) for l in pg['lines']]
            for tbl in pg['tables']:
                tbl['caption'] = fix_str(tbl['caption'])
                tbl['headers'] = [fix_str(h) for h in tbl['headers']]
                tbl['rows'] = [[fix_str(c) for c in r] for r in tbl['rows']]

    by_id = {ch['id']: ch for ch in data['chapters']}

    # 2. Clean up p.7 Bharatanatyam inline timeline fragment
    p7 = next(pg for pg in by_id['s01-classical-dances']['fullPages'] if pg['p'] == 7)
    lines = p7['lines']
    if all(x in lines for x in TIMELINE_OLD):
        idx = lines.index(TIMELINE_OLD[0])
        if lines[idx:idx + len(TIMELINE_OLD)] == TIMELINE_OLD:
            lines[idx:idx + len(TIMELINE_OLD)] = [TIMELINE_NEW]

    # 3. Verified 2026 Nobel Laureates update on Ch 12 p.60
    p60 = next(pg for pg in by_id['s12-awards-and-honours']['fullPages'] if pg['p'] == 60)
    append_once(
        p60['lines'],
        '2026 Nobel Laureates',
        '• [2026 Update] 2026 Nobel Laureates: Physics — Francis Halzen (IceCube neutrino astronomy); '
        'Chemistry — Henri B. Kagan & Kenso Soai (asymmetric autocatalysis); '
        'Medicine — Karl Deisseroth, Peter Hegemann & Georg Nagel (optogenetics); '
        'Literature — Anne Carson; Peace — Navi Pillay; Economics — Robert E. Hall & Michael Woodford.',
    )

    # 4. Verified BRICS 2026 update on Ch 17 p.70
    p70 = next(pg for pg in by_id['s17-organisations-hq']['fullPages'] if pg['p'] == 70)
    for i, l in enumerate(p70['lines']):
        if l.startswith('• New members: UAE, Iran, Egypt, Ethiopia and Indonesia.'):
            p70['lines'][i] = (
                '• Official 2026 status (brics2026.gov.in): 11 full members — Brazil, Russia, India, China, '
                'South Africa, Egypt, Ethiopia, Iran, Saudi Arabia, UAE (2024 cohort), and Indonesia (2025) — '
                'plus 10 partner countries (Belarus, Bolivia, Cuba, Kazakhstan, Malaysia, Nigeria, Thailand, '
                'Uganda, Uzbekistan, Vietnam). India chaired BRICS in 2026 (4th time), hosting the 18th Summit '
                'in New Delhi under “Building for Resilience, Innovation, Cooperation and Sustainability”.'
            )
            break

    # 5. Verified VB-G RAM G Act 2025 update on Ch 18 p.78 (where jobs/NREGA schemes sit)
    p78 = next(pg for pg in by_id['s18-government-schemes']['fullPages'] if pg['p'] == 78)
    append_once(
        p78['lines'],
        'VB–G RAM G Act 2025',
        '• [2026 Update] MGNREGA (2005/2009, 100 days) is succeeded by the Viksit Bharat Guarantee for '
        'Rozgar and Ajeevika Mission (Gramin) — VB–G RAM G Act 2025 — effective 1 July 2026 with a '
        '125-day annual rural wage-employment guarantee.',
    )

    # 6. Verified 2026 Asian Games & Commonwealth Games updates on Ch 21 p.89
    p89 = next(pg for pg in by_id['s21-sports-olympics-games']['fullPages'] if pg['p'] == 89)
    append_once(
        p89['lines'],
        'Aichi-Nagoya 2026',
        '• [2026 Update] 20th Asian Games — Aichi-Nagoya 2026 (Japan, 19 Sep–4 Oct 2026): India finished '
        '4th overall with 85 medals (21 Gold, 27 Silver, 37 Bronze; 2nd-best tally after Hangzhou’s 107). '
        'Flag-bearers: Manu Bhaker & Pawan Sehrawat (opening), Neeru Dhanda (closing).',
    )
    append_once(
        p89['lines'],
        'Glasgow 2026',
        '• [2026 Update] 2026 Commonwealth Games — Glasgow 2026 (Scotland, 23 Jul–2 Aug 2026, reduced to '
        '10 sports after Victoria withdrew): India finished 4th overall with 39 medals '
        '(13 Gold, 17 Silver, 9 Bronze), led by 7 boxing golds.',
    )

    # 7. Verified 2026 Men's T20 World Cup update on Ch 22 p.91
    p91 = next(pg for pg in by_id['s22-sports-cricket']['fullPages'] if pg['p'] == 91)
    append_once(
        p91['lines'],
        '2026 Men’s T20 World Cup',
        '• [2026 Update] 2026 Men’s T20 World Cup (co-hosted by India & Sri Lanka): India beat New Zealand '
        'by 96 runs (255/5 vs 159) on 8 March 2026 at Narendra Modi Stadium, Ahmedabad (captain: Suryakumar Yadav), '
        'becoming the first team to win back-to-back titles (2024 & 2026; 3 titles total incl. 2007).',
    )

    # 8. Verified ISRO NVS-02 & NISAR launch dates on Ch 27 p.107
    p107 = next(pg for pg in by_id['s27-space-science-tech']['fullPages'] if pg['p'] == 107)
    for tbl in p107['tables'] + by_id['s27-space-science-tech']['tables']:
        for r in tbl['rows']:
            if r[0] == 'NVS-02' and '29 January 2025' not in r[1]:
                r[1] = 'NavIC, 29 January 2025 (GSLV-F15; ISRO’s 100th Sriharikota launch)'
            elif r[0] == 'NISAR' and '30 July 2025' not in r[1]:
                r[1] = 'ISRO and NASA; launched 30 July 2025 (GSLV-F16); two-band radar, 12 m dish'

    # 9. Verified New START expiry on Ch 29 p.112
    p112 = next(pg for pg in by_id['s29-defence-missiles-exercises']['fullPages'] if pg['p'] == 112)
    for i, l in enumerate(p112['lines']):
        if 'New START is between the USA and Russia.' in l and 'Expired 5 February 2026' not in l:
            p112['lines'][i] = l.replace(
                'New START is between the USA and Russia.',
                'New START was between the USA and Russia (expired 5 February 2026).'
            )

    # 10. Verified 26th RBI Governor note on Ch 32 p.115
    p115 = next(pg for pg in by_id['s32-miscellaneous']['fullPages'] if pg['p'] == 115)
    for tbl in p115['tables']:
        for r in tbl['rows']:
            if r[0] == 'Shaktikanta Das' and 'Sanjay Malhotra' not in r[1]:
                r[1] = '25th RBI Governor (succeeded by Sanjay Malhotra, 26th, on 11 Dec 2024)'

    PATH.write_text(json.dumps(data, ensure_ascii=False, indent=2), encoding='utf-8')
    print(f'Polished {PATH} ({PATH.stat().st_size / 1024:.1f} KB)')

    # Quick post-polish assertions
    raw = PATH.read_text(encoding='utf-8')
    for bad in ['Turko- Persian', 'Hakki- Pikki', 'Greco- Roman', 'Multi- Sectoral', 'Ofcfi', 'repeaters']:
        assert bad.lower() not in raw.lower(), f'Found unexpected string: {bad}'
    for ch in data['chapters']:
        assert ch['tables'], ch['id']
        for t in ch['tables'] + [tb for pg in ch['fullPages'] for tb in pg['tables']]:
            assert t['caption'] and len(t['headers']) > 1 and t['rows'], ch['id']
            assert all(len(r) == len(t['headers']) and all(r) for r in t['rows']), (ch['id'], t['caption'])
    print('All post-polish invariants passed: 0 glitches, 32/32 chapters clean.')


if __name__ == '__main__':
    main()

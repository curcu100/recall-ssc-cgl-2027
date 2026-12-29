#!/usr/bin/env python3
"""Extract and bundle all 4 Polity sources (GS Theory Book 0, Polity Note Book 4,
Parmar Master Notes, and Repeaters Revision Sheets) into 25 chapter source files
with strict 100% coverage assertions."""
import json
from pathlib import Path

REPO = Path('/home/antigravity/recall-repo')
OUT = Path('/home/antigravity/.gemini/jetski/brain/v1/default/jetski_remote_agents_3p_devbox/2fd23775-d010-4b7a-8c00-ffcc2838d84c/scratch/polity_theory_src')
OUT.mkdir(parents=True, exist_ok=True)

# 25 Ultimate Theory chapters mapped cleanly to ALL sources (zero orphan pages/lectures/sheets)
CHAPTER_MAP = [
    dict(num='01', id='t01-historical-background', title='Historical Background (1773–1947)',
         b0=[333, 334], b4=[3], parmar=['l23-historical-background'], sheets=[1, 2, 3],
         diagrams=['polity_historical_acts', 'pg_p213_dyarchy']),
    dict(num='02', id='t02-making-constitution', title='Making of the Constituent Assembly',
         b0=[336, 337], b4=[3, 4], parmar=['l01-making-constitution'], sheets=[4, 5],
         diagrams=['polity_timeline_organs']),
    dict(num='03', id='t03-salient-features-sources-schedules', title='Basics, Salient Features, Sources & 12 Schedules',
         b0=[333, 334, 335, 339, 384], b4=[6, 7, 39], parmar=['l02-salient-features-schedules'], sheets=[6, 7],
         diagrams=['polity_schedules_sources', 'pg_p12_three_tier']),
    dict(num='04', id='t04-preamble-parts', title='The Preamble & All 25 Parts Index',
         b0=[338, 380], b4=[5, 6], parmar=['l03-preamble-parts'], sheets=[7, 8],
         diagrams=['polity_preamble']),
    dict(num='05', id='t05-union-territory-states', title='Union, Territory & State Reorganisation (Art 1–4)',
         b0=[340, 341], b4=[11], parmar=['l04-union-territory-states'], sheets=[9],
         diagrams=['polity_union_states', 'pg_p32_state_order']),
    dict(num='06', id='t06-citizenship', title='Citizenship (Art 5–11 & 1955 Act)',
         b0=[342], b4=[11, 12], parmar=['l05-citizenship'], sheets=[10],
         diagrams=['polity_citizenship']),
    dict(num='07', id='t07-fr-equality', title='Fundamental Rights I: Overview & Equality (Art 12–18)',
         b0=[343], b4=[13], parmar=['l06-fr-equality'], sheets=[11, 12],
         diagrams=['polity_fr_overview']),
    dict(num='08', id='t08-fr-freedom', title='Fundamental Rights II: Freedom, Crime & Life (Art 19–21A)',
         b0=[343, 344], b4=[13, 14, 15], parmar=['l07-fr-freedom'], sheets=[12, 13],
         diagrams=['polity_art19']),
    dict(num='09', id='t09-fr-remedies-writs', title='Fundamental Rights III: Arrest, Exploitation, Religion, Culture & Writs (Art 22–35)',
         b0=[344], b4=[14, 15], parmar=['l08-fr-remedies-writs'], sheets=[13, 14],
         diagrams=['polity_writs', 'pg_p60_art26']),
    dict(num='10', id='t10-dpsp-basic-structure', title='Directive Principles (DPSP) & Basic Structure (Art 36–51)',
         b0=[345], b4=[16, 17], parmar=['l09-dpsp-basic-structure'], sheets=[15],
         diagrams=['polity_dpsp']),
    dict(num='11', id='t11-fundamental-duties', title='Fundamental Duties (Art 51A)',
         b0=[346], b4=[17], parmar=['l10-duties-amendments'], parmar_pages=[76, 77, 78], sheets=[16],
         diagrams=[]),
    dict(num='12', id='t12-amendments', title='Constitutional Amendments: Procedure & Key Acts (1st–107th)',
         b0=[381, 382, 383], b4=[8, 37, 38], parmar=['l10-duties-amendments'], parmar_pages=[78, 79, 80, 81], sheets=[37, 38, 39],
         diagrams=['polity_amendments']),
    dict(num='13', id='t13-president-vp', title='President & Vice-President of India (Art 52–72)',
         b0=[347, 348, 349, 350], b4=[23, 24], parmar=['l11-president-vp'], sheets=[17, 18, 19],
         diagrams=['polity_pres_vp']),
    dict(num='14', id='t14-pm-com-ag', title='Prime Minister, Council of Ministers & Attorney General',
         b0=[360, 361, 362, 374], b4=[25, 34], parmar=['l12-pm-com-ag'], sheets=[19, 35],
         diagrams=['polity_pm_com_ag']),
    dict(num='15', id='t15-parliament-structure', title='Parliament I: Structure, Seats, Qualifications & Sessions (Art 79–87)',
         b0=[352, 353, 354], b4=[18, 19], parmar=['l13-parliament-composition'], sheets=[20, 21],
         diagrams=['polity_parliament']),
    dict(num='16', id='t16-parliament-officers', title='Parliament II: Presiding Officers, Questions, Motions & Disqualification',
         b0=[354, 355], b4=[19, 20, 22], parmar=['l14-parliament-officers'], sheets=[21, 22],
         diagrams=['polity_motions_state']),
    dict(num='17', id='t17-legislative-budget-committees', title='Parliament III: Bills, Veto, Budget, Ordinances & Committees',
         b0=[355, 356, 357], b4=[20, 21], parmar=['l15-legislative-budget-committees'], sheets=[22, 23, 24],
         diagrams=['polity_budget_stages']),
    dict(num='18', id='t18-state-executive-legislature', title='State Government: Governor, CM, CoM, Advocate General & State Legislature',
         b0=[351, 358, 359, 360, 361, 362, 374], b4=[26, 27, 28], parmar=['l16-state-executive-legislature'], sheets=[28, 29],
         diagrams=['polity_state_gov']),
    dict(num='19', id='t19-supreme-court', title='Supreme Court of India & Judges Cases (Art 124–147)',
         b0=[364, 365], b4=[42, 43], parmar=['l17-supreme-court'], sheets=[25, 26],
         diagrams=['polity_judiciary']),
    dict(num='20', id='t20-high-courts-subordinate', title='High Courts, Subordinate Courts, Tribunals & Lok Adalats',
         b0=[366, 367], b4=[44], parmar=['l18-high-courts-subordinate'], sheets=[27],
         diagrams=['polity_high_sub_courts']),
    dict(num='21', id='t21-local-government', title='Local Government: Panchayati Raj & Municipalities (Part IX & IXA)',
         b0=[369, 370], b4=[29], parmar=['l19-panchayati-raj-municipalities'], sheets=[31, 32],
         diagrams=['polity_local', 'pg_p163_pri_3tier', 'pg_p164_243e_example']),
    dict(num='22', id='t22-centre-state-relations', title='Centre–State Relations, Federalism & Commissions (Part XI–XIII)',
         b0=[371], b4=[9, 10], parmar=['l20-centre-state-relations'], sheets=[30, 40],
         diagrams=['polity_federal', 'pg_p171_centre_state', 'pg_p178_zonal_map']),
    dict(num='23', id='t23-constitutional-statutory-bodies', title='Constitutional, Statutory & Executive Bodies + Lokpal & 16th FC',
         b0=[368, 372, 373, 374, 375, 376, 377, 378, 379], b4=[30, 31, 32, 33, 34], parmar=['l21-constitutional-non-const-bodies'], sheets=[33, 34, 35],
         diagrams=['polity_bodies_acts', 'pg_p186_fc_devolution']),
    dict(num='24', id='t24-emergency-languages-areas', title='Emergency Provisions, Official Languages & Scheduled Areas',
         b0=[363], b4=[35, 36], parmar=['l22-emergency-languages'], sheets=[36],
         diagrams=['polity_emergencies']),
    dict(num='25', id='t25-acts-judgements-bns-articles', title='Landmark Judgements, Important Acts, BNS/BNSS/BSA & Key Articles',
         b0=[385, 386, 387, 388, 389, 390, 391, 392, 393], b4=[40, 41], parmar=[], sheets=[40],
         diagrams=[]),
]

def dump_sheet(sheet, idx):
    out = [f'--- SHEET #{idx}: {sheet.get("title", "")} ({sheet.get("meta", "")}) ---']
    for b in sheet.get('blocks', []):
        lines = [ln[3] for ln in b.get('lines', []) if len(ln) > 3 and ln[3].strip()]
        if lines:
            out.append(f'[{b.get("kind","")}] ' + ' | '.join(lines))
        for r in b.get('rows', []):
            out.append('  ROW: ' + ' | '.join(str(c) for c in r))
    return '\n'.join(out)

def dump_parmar(ch, page_filter=None):
    out = [f'--- PARMAR {ch["num"]} ({ch["id"]}) · {ch["title"]} ({ch["pdfRange"]}) ---']
    out.append(f'SUMMARY: {ch.get("summary","")}')
    if ch.get('mnemonic'):
        out.append(f'MNEMONIC: {ch["mnemonic"]}')
    for t in ch.get('traps', []):
        out.append(f'TRAP: {t}')
    for tbl in ch.get('tables', []):
        out.append(f'CH_TABLE [{tbl["caption"]}]: headers={tbl["headers"]}')
        for r in tbl['rows']:
            out.append('  | ' + ' | '.join(str(c) for c in r))
    for fp in ch.get('fullPages', []):
        if page_filter and fp['p'] not in page_filter:
            continue
        out.append(f'\n[PARMAR PDF p.{fp["p"]}]')
        for tbl in fp.get('tables', []):
            out.append(f'  PG_TABLE [{tbl["caption"]}]: headers={tbl["headers"]}')
            for r in tbl['rows']:
                out.append('    | ' + ' | '.join(str(c) for c in r))
        for ln in fp.get('lines', []):
            out.append('  ' + ln)
    return '\n'.join(out)

def main():
    books = json.loads((REPO / 'cache/books.json').read_text(encoding='utf-8'))
    # Apply the same idempotent errata patches as build_pwa.py!
    for b, p, old, new in [
        (4, '18', '61st Amendment, 1989)', '61st Amendment Act, 1988, in force from 28 March 1989)'),
        (4, '33', '61st Constitutional Amendment, 1989: Multi-member system, voting age 18 years',
         'The 61st Amendment Act, 1988 reduced the voting age to 18 from 28 March 1989. It did not create a multi-member Election Commission.'),
    ]:
        s = books[b]['pages'][p]
        if old in s:
            books[b]['pages'][p] = s.replace(old, new, 1)

    b0 = books[0]['pages']
    b4 = books[4]['pages']
    parmar = {ch['id']: ch for ch in json.loads((REPO / 'deep_notes/polity.json').read_text(encoding='utf-8'))['chapters']}
    sheets = json.loads((REPO / 'sheet_maps/polity.json').read_text(encoding='utf-8'))

    cov_b0, cov_b4, cov_pm, cov_rs = set(), set(), set(), set()
    for ch in CHAPTER_MAP:
        parts = [f'================ CHAPTER {ch["num"]}: {ch["title"]} ({ch["id"]}) ================']
        parts.append(f'REUSABLE DIAGRAMS: {ch["diagrams"]}')

        parts.append('\n\n######## SOURCE 1: GS THEORY BOOK 2026–27 (BOOK 0) ########')
        for p in ch['b0']:
            cov_b0.add(p)
            parts.append(f'\n--- BOOK 0 p.{p} ---\n{b0[str(p)]}')

        parts.append('\n\n######## SOURCE 2: INDIAN POLITY NOTES (BOOK 4) ########')
        for p in ch['b4']:
            cov_b4.add(p)
            parts.append(f'\n--- BOOK 4 p.{p} ---\n{b4[str(p)]}')

        parts.append('\n\n######## SOURCE 3: PARMAR POLITY MASTER NOTES (216p PDF) ########')
        pf = set(ch['parmar_pages']) if 'parmar_pages' in ch else None
        for pid in ch['parmar']:
            cov_pm.add(pid)
            parts.append(dump_parmar(parmar[pid], page_filter=pf))

        parts.append('\n\n######## SOURCE 4: THE REPEATERS REVISION SHEETS (40 SHEETS) ########')
        for sn in ch['sheets']:
            cov_rs.add(sn)
            parts.append(dump_sheet(sheets[sn - 1], sn))

        txt = '\n'.join(parts)
        (OUT / f'ch{ch["num"]}.txt').write_text(txt, encoding='utf-8')
        print(f'ch{ch["num"]} {ch["id"]:38s} | {len(txt):6,d} chars | b0={len(ch["b0"])} b4={len(ch["b4"])} pm={len(ch["parmar"])} rs={len(ch["sheets"])}')

    # Strict 100% coverage assertions
    miss_b0 = set(range(333, 394)) - cov_b0
    miss_b4 = set(range(3, 45)) - cov_b4
    miss_pm = set(parmar.keys()) - cov_pm
    miss_rs = set(range(1, 41)) - cov_rs
    print(f'\nCOVERAGE -> b0 missing: {sorted(miss_b0)} | b4 missing: {sorted(miss_b4)} | parmar missing: {sorted(miss_pm)} | sheets missing: {sorted(miss_rs)}')
    assert not miss_b0 and not miss_b4 and not miss_pm and not miss_rs, 'ORPHAN SOURCES FOUND!'
    (OUT / 'chapter_map.json').write_text(json.dumps(CHAPTER_MAP, indent=2, ensure_ascii=False), encoding='utf-8')
    print('ALL 4 SOURCES 100% MAPPED WITH ZERO ORPHANS!')

if __name__ == '__main__':
    main()

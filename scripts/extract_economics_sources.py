#!/usr/bin/env python3
"""Extract and bundle all 4 Economics sources (GS Theory Book 0 pp. 462–521,
Economics Note Book 6 pp. 3–90, Parmar Economics Master Notes e01–e14, and
Repeaters Revision Sheets 1–28) into 18 chapter source files with strict 100%
coverage assertions (zero orphans, all 55 Economics SVG diagrams assigned)."""
import json
from pathlib import Path

REPO = Path('/home/antigravity/recall-repo')
OUT = Path('/home/antigravity/.gemini/jetski/brain/v1/default/jetski_remote_agents_3p_devbox/2fd23775-d010-4b7a-8c00-ffcc2838d84c/scratch/econ_theory_src')
OUT.mkdir(parents=True, exist_ok=True)

CHAPTER_MAP = [
    dict(
        num='01', id='e01-basics-systems-sectors',
        title='Basics of Economics, Economists, Systems & Sectors',
        b0=[462, 463, 464], b6=[3, 4, 5, 6, 7],
        parmar=['e01-intro-systems'], sheets=[1, 2],
        diagrams=['econ_intro_sectors', 'pg_e02_branches', 'pg_e03_systems_tree', 'pg_e05_three_sectors', 'pg_e07_sector_share'],
    ),
    dict(
        num='02', id='e02-micro-demand-supply-elasticity',
        title='Microeconomics I: Utility, Indifference Curves, Demand, Supply & Elasticity',
        b0=[470, 471], b6=[8, 9, 10, 11, 12, 13],
        parmar=['e02-micro-demand-supply'], sheets=[3, 27],
        diagrams=['econ_demand_supply', 'pg_e11_ppc', 'pg_e12_mp_mc', 'pg_e13_indifference', 'pg_e14_iso_budget_demand', 'pg_e15_demand_shift', 'pg_e16_curves', 'pg_e17_elasticity', 'pg_e18_income_cross'],
    ),
    dict(
        num='03', id='e03-production-costs-markets',
        title='Microeconomics II: Production, Costs, Types of Goods & Market Structures',
        b0=[467, 468, 469], b6=[14, 15],
        parmar=['e03-markets-goods'], sheets=[10, 11, 12, 13],
        diagrams=['econ_markets', 'pg_e21_cross_mp_mc', 'pg_e22_afc_avc', 'pg_e23_returns'],
    ),
    dict(
        num='04', id='e04-national-income-aggregates',
        title='National Income I: Circular Flow & Aggregates (GDP, GNP, NDP, NNP)',
        b0=[472, 473], b6=[16, 17],
        parmar=['e04-national-income-basics'], sheets=[14, 15],
        diagrams=['econ_gdp_bridge', 'pg_e28_circular_flow'],
    ),
    dict(
        num='05', id='e05-national-income-methods-macro',
        title='National Income II: Methods, Base 2022–23, Growth & Aggregate Demand',
        b0=[474], b6=[18, 19],
        parmar=['e05-national-income-methods'], sheets=[21, 26],
        diagrams=['econ_gdp_methods'],
    ),
    dict(
        num='06', id='e06-inflation-indices-cycles',
        title='Inflation, Deflation, WPI (2022–23), CPI (2024), PPI & Business Cycles',
        b0=[475, 476], b6=[20, 21, 22],
        parmar=['e07-inflation-indices'], sheets=[4],
        diagrams=['pg_e59_shrinkflation', 'pg_e60_disinflation', 'pg_e61_phillips_stag'],
    ),
    dict(
        num='07', id='e07-union-budget-deficits-frbm',
        title='Union Budget 2026–27, Economic Survey, Deficits & FRBM Act',
        b0=[477, 478, 479], b6=[23, 24, 25, 26, 27, 30],
        parmar=['e06-budget-tax-gst'], parmar_pages=[43, 44, 45, 46, 52, 53, 54],
        sheets=[20],
        diagrams=['econ_budget_inflation', 'pg_e45_budget_tree', 'pg_e49_rupee_in', 'pg_e50_rupee_out'],
    ),
    dict(
        num='08', id='e08-taxation-gst2-finance-commission',
        title='Taxation System, Income-Tax Act 2025, GST 2.0 & 16th Finance Commission',
        b0=[480, 481, 482, 501], b6=[28, 29],
        parmar=['e06-budget-tax-gst'], parmar_pages=[47, 48, 49, 50, 51],
        sheets=[23],
        diagrams=['pg_e48_laffer'],
    ),
    dict(
        num='09', id='e09-money-supply-liquidity-trap',
        title='Money: Evolution, Functions, M0–M4 Aggregates & Liquidity Trap',
        b0=[465, 466], b6=[31, 32],
        parmar=['e09-banking-part2'], sheets=[16],
        diagrams=['econ_money_supply', 'pg_e83_bank_balance', 'pg_e85_liquidity_trap', 'pg_e87_money_aggregates'],
    ),
    dict(
        num='10', id='e10-rbi-banking-structure-npas',
        title='RBI, Banking Structure, Nationalisation, Payments & NPAs',
        b0=[483, 484, 485, 486, 487], b6=[33, 34, 35, 36, 37],
        parmar=['e08-banking-part1'], sheets=[17],
        diagrams=['econ_banking_rbi', 'pg_e69_rbi_timeline', 'pg_e70_rbi_board', 'pg_e71_mint_currency', 'pg_e76_banking_tree', 'pg_e79_mudra'],
    ),
    dict(
        num='11', id='e11-monetary-policy-mpc-rates',
        title='Monetary Policy, MPC, Transmission & Dec 2026 Policy Rates',
        b0=[488, 489, 490], b6=[38, 39, 40],
        parmar=['e10-monetary-policy'], sheets=[19],
        diagrams=['econ_rbi_policy', 'pg_e91_balance_sheet', 'pg_e94_laf_corridor'],
    ),
    dict(
        num='12', id='e12-financial-institutions-sebi-basel',
        title='Financial Institutions, Capital Markets, SEBI & Basel Norms',
        b0=[491, 492, 493, 499, 500], b6=[67, 68],
        parmar=['e13-basel-sebi-lpg1991'], parmar_pages=[123, 124],
        sheets=[18],
        diagrams=['econ_basel_sebi'],
    ),
    dict(
        num='13', id='e13-planning-fyps-niti-aayog',
        title='Economic Planning, Five-Year Plans (1951–2017) & NITI Aayog',
        b0=[502, 503, 504], b6=[41, 42, 43, 44, 45, 46, 47, 48, 49, 50, 51, 52, 53],
        parmar=['e14-planning-niti-schemes'], parmar_pages=[134, 135, 136, 137, 138, 139, 140, 141, 142, 143],
        sheets=[5, 6, 8, 9],
        diagrams=['econ_planning_fyp'],
    ),
    dict(
        num='14', id='e14-industry-cpses-msmes-lpg1991',
        title='Industrial Policy, CPSEs (Maharatnas & Navratnas), MSMEs & 1991 LPG Reforms',
        b0=[496, 497, 498, 520, 521],
        b6=[54, 55, 56, 57, 58, 59, 60, 61, 62, 63, 64, 65, 66, 69, 70, 72],
        parmar=['e13-basel-sebi-lpg1991'], parmar_pages=[125, 126, 127, 128, 129, 130, 131],
        sheets=[7],
        diagrams=['pg_e118_sez_wheel', 'pg_e119_nip'],
    ),
    dict(
        num='15', id='e15-external-sector-bop-wto-brics',
        title='External Sector, BoP, Exchange Rates, FDI, SEZs, IMF, WTO & BRICS',
        b0=[494, 495], b6=[71, 73, 74, 75, 76, 77],
        parmar=['e11-bop-exchange-wto'], sheets=[22],
        diagrams=['econ_bop_lpg', 'pg_e99_bop', 'pg_e107_laundering'],
    ),
    dict(
        num='16', id='e16-poverty-unemployment-hdr-indices',
        title='Human Development (HDR 2026), Poverty, Unemployment & Global Indices',
        b0=[505, 506, 507, 508], b6=[78, 79, 80, 81, 82, 83, 84, 85, 86],
        parmar=['e12-poverty-unemployment', 'e14-planning-niti-schemes'], parmar_pages=[110, 111, 112, 113, 114, 115, 116, 117, 118, 119, 120, 144, 145, 146],
        sheets=[24, 25],
        diagrams=['econ_poverty_indices', 'pg_e113_poverty_wave', 'pg_e115_epi_mvi', 'pg_e120_lorenz', 'pg_e145_hdi'],
    ),
    dict(
        num='17', id='e17-agriculture-revolutions-schemes',
        title='Agriculture, Revolutions, Land Reforms, MSP, VB–G RAM G & Schemes',
        b0=[509, 510, 511], b6=[87, 88, 89, 90],
        parmar=[], sheets=[],
        diagrams=[],
    ),
    dict(
        num='18', id='e18-curves-terms-acts-fullforms',
        title='Master Economic Curves, Terminologies, Economic Acts & Banking Full Forms',
        b0=[512, 513, 514, 515, 516, 517, 518, 519], b6=[],
        parmar=[], sheets=[28],
        diagrams=['econ_curves'],
    ),
]


def dump_sheet(sheet, idx):
    out = [f'--- SHEET #{idx}: {sheet.get("title", "")} ({sheet.get("meta", "")}) ---']
    for b in sheet.get('blocks', []):
        lines = [ln[3] for ln in b.get('lines', []) if len(ln) > 3 and str(ln[3]).strip()]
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
    import re
    books = json.loads((REPO / 'cache/books.json').read_text(encoding='utf-8'))
    b0 = books[0]['pages']
    b6 = books[6]['pages']
    parmar = {ch['id']: ch for ch in json.loads((REPO / 'deep_notes/economics.json').read_text(encoding='utf-8'))['chapters']}
    sheets = json.loads((REPO / 'sheet_maps/economics.json').read_text(encoding='utf-8'))

    # Collect all Economics SVG diagram IDs in src/diagrams.js
    js = (REPO / 'src/diagrams.js').read_text(encoding='utf-8')
    all_econ_diags = {x for x in re.findall(r'^\s{2}([a-zA-Z0-9_]+):\s*\{', js, re.M) if x.startswith('econ_') or x.startswith('pg_e')}

    cov_b0, cov_b6, cov_pm, cov_pm_pages, cov_rs, cov_dg = set(), set(), set(), set(), set(), set()
    all_pm_pages = {fp['p'] for ch in parmar.values() for fp in ch.get('fullPages', [])}

    for ch in CHAPTER_MAP:
        parts = [f'================ CHAPTER {ch["num"]}: {ch["title"]} ({ch["id"]}) ================']
        parts.append(f'REUSABLE DIAGRAMS: {ch["diagrams"]}')
        cov_dg.update(ch['diagrams'])

        parts.append('\n\n######## SOURCE 1: GS THEORY BOOK 2026–27 (BOOK 0) ########')
        for p in ch['b0']:
            cov_b0.add(p)
            parts.append(f'\n--- BOOK 0 p.{p} ---\n{b0[str(p)]}')

        parts.append('\n\n######## SOURCE 2: ECONOMICS NOTE (BOOK 6) ########')
        for p in ch['b6']:
            cov_b6.add(p)
            parts.append(f'\n--- BOOK 6 p.{p} ---\n{b6[str(p)]}')

        parts.append('\n\n######## SOURCE 3: ECONOMICS MASTER NOTES (14 LECTURES) ########')
        pf = set(ch['parmar_pages']) if 'parmar_pages' in ch else None
        for pid in ch['parmar']:
            cov_pm.add(pid)
            for fp in parmar[pid].get('fullPages', []):
                if pf is None or fp['p'] in pf:
                    cov_pm_pages.add(fp['p'])
            parts.append(dump_parmar(parmar[pid], page_filter=pf))

        parts.append('\n\n######## SOURCE 4: REVISION SHEETS (28 SHEETS) ########')
        for sn in ch['sheets']:
            cov_rs.add(sn)
            parts.append(dump_sheet(sheets[sn - 1], sn))

        txt = '\n'.join(parts)
        (OUT / f'e{ch["num"]}.txt').write_text(txt, encoding='utf-8')
        print(f'e{ch["num"]} {ch["id"]:38s} | {len(txt):7,d} chars | b0={len(ch["b0"]):2d} b6={len(ch["b6"]):2d} pm={len(ch["parmar"])} rs={len(ch["sheets"])} dg={len(ch["diagrams"])}')

    miss_b0 = set(range(462, 522)) - cov_b0
    miss_b6 = set(range(3, 91)) - cov_b6
    miss_pm = set(parmar.keys()) - cov_pm
    miss_pm_p = all_pm_pages - cov_pm_pages
    miss_rs = set(range(1, 29)) - cov_rs
    miss_dg = all_econ_diags - cov_dg
    extra_dg = cov_dg - all_econ_diags
    print(f'\nCOVERAGE -> b0 missing: {sorted(miss_b0)} | b6 missing: {sorted(miss_b6)} | pm missing: {sorted(miss_pm)} | pm_pages missing: {sorted(miss_pm_p)} | sheets missing: {sorted(miss_rs)} | dg missing: {sorted(miss_dg)} | dg unknown: {sorted(extra_dg)}')
    assert not any([miss_b0, miss_b6, miss_pm, miss_pm_p, miss_rs, miss_dg, extra_dg]), 'ORPHAN OR UNKNOWN SOURCES FOUND!'
    (OUT / 'chapter_map.json').write_text(json.dumps(CHAPTER_MAP, indent=2, ensure_ascii=False), encoding='utf-8')
    print(f'ALL 4 ECONOMICS SOURCES + ALL {len(all_econ_diags)} DIAGRAMS 100% MAPPED WITH ZERO ORPHANS!')


if __name__ == '__main__':
    main()

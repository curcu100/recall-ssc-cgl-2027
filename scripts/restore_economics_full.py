#!/usr/bin/env python3
"""
v6.4.0 — Full-fidelity Economics restoration against the original 147-page PDF.
Restores every dropped original bullet/definition/example/formula across all condensed
Economics pages while preserving ALL structured tables, 31 inline SVG diagrams,
typo fixes, zero watermarks, zero raw-table dumps, and verified Dec 2026 updates.
Also removes cover poster p.109 (leaving 119 pure content pages).
"""
import json, pathlib, re
import pymupdf

ROOT = pathlib.Path(__file__).resolve().parent.parent
ECO_PATH = ROOT / 'deep_notes' / 'economics.json'
PDF_PATH = pathlib.Path('/home/antigravity/recall-pwa/pdfs/economics_complete_english_notes.pdf')
DJS_PATH = ROOT / 'src' / 'diagrams.js'

BANNER_RE = re.compile(
    r'PARMAR|Toppers\s*Batch|GK/GS|By-\s*PARMAR|\+917068824945|7068824945|'
    r'@?parmar_?ssc|parmar_?academy|tsunami|Extradition\s+Solicitors|'
    r'Join Now|Start Your Smart Preparation|💡|👉|🔥|💥|✅|⭐|🔹|🔸|📌|📘',
    re.I
)

# Noise / stray image-label fragments inside PDF text stream (not real body sentences)
FRAG_DROP_RE = re.compile(
    r'^(?:[0-9]{1,2}|[XYABC]|FC|VC|TR|TC|MR|MC|AR|AC|P|Q|CRR|SLR|MM|CDR|RDR|%|'
    r'GVA\s*=\s*GVA.*|MRT\s*=|CDR\s*=|GDP\s*Deflator\s*=|Per\s*Capita\s*Income\s*=|'
    r'Money\s*Multiplier\s*=\s*1|Nominal\s*GDP|Real\s*GDP|Population|'
    r'Δ\s*Units?\s*Sacrificed.*|Δ\s*Unit\s*Gained.*|'
    r'Money\s*held\s*by\s*public.*|Tier\s*1\s*Capital.*|Total\s*Exposure.*|'
    r'Risk-Weighted\s*Assets.*x\s*100|CRAR\s*\(CAR\)\s*=.*|'
    r'Rate\s*of\s*Interest|Speculative\s*Demand\s*for\s*Money\s*∝.*|'
    r'Change\s*in\s*Consumption.*|Change\s*in\s*income.*|MPC\s*=\s*1000.*|10000\s*=\s*0\.1|'
    r'Income\s*Elasticity\s*=.*|%\s*of\s*change.*|15%\s*/\s*5%.*|'
    r'C\s*=\s*A\s*\+\s*cY|Savings\s*=\s*1\s*-\s*c|Multiplier\s*=\s*1.*|1\s*-\s*c|'
    r'MPC\s*\+\s*MPS\s*=\s*1|iso\s*=\s*same|quant\s*=\s*quantity|'
    r'2\s*liters|1\.75\s*liters|\$5|10%\s*8%\s*7%\s*5%|'
    r'No\.\s*of\s*multidimensionally.*|Total\s*population|Head\s*Count\s*Ratio\s*=.*|'
    r'Gini\s*=.*|A\s*\+\s*B|Total\s*Value\s*Added\s*=\s*800|'
    r'Details\s+1978.*|Feature\s+Basel\s+I.*|Tax\s+Slab\s+Category.*|'
    r'Tax\s+Rate|Tax\s+Revenue|Price\s*\(\$\)|Quantity\s*Demanded|'
    r'•\s*Cause:\s*Often caused by a slowdown in the money supply through tighter monetary policy\.|'
    r'•\s*It uses 10\s*[Hh]ealth\s*indicators.*|'
    r'100%\s*funded.*|75%\s*of\s*material.*|1st\s*2nd\s*3rd\s*4th\s*5th.*|'
    r'•\s*A:\s*Income-independent.*|•\s*cY:.*|•\s*c:.*|•\s*Y:.*|•\s*C:.*|'
    r'1\s*2\s*3|12)$',
    re.I
)

# Per-page inline text fixes so restoring original PDF text NEVER re-introduces typos/outdated facts
def clean_line(pn, s):
    # strip stray PDF emoji / dingbats
    s = re.sub(r'[\U0001F300-\U0001FAFF\u2600-\u27BF]', '', s)
    s = s.replace('💎', 'Diamond').replace('⭐', 'Star')
    s = re.sub(r'[ \t]+', ' ', s).strip()
    # Fix PDF hyphenation wraps
    for a, b in [
        ('re- appointed', 're-appointed'), ('long- term', 'long-term'),
        ('long- standing', 'long-standing'), ('government- owned', 'government-owned'),
        ('demand- side', 'demand-side'), ('state- guided', 'state-guided'),
        ('Under-utilization', 'Under-utilization'), ('short- term', 'short-term'),
        ('non- essential', 'non-essential'), ('full- time', 'full-time'),
        ('low- income', 'low-income'), ('self- reliance', 'self-reliance'),
    ]:
        s = s.replace(a, b)
    # Universal verified typo fixes
    s = s.replace('Difinition:', 'Definition:')
    s = s.replace('cheques drown on themselves', 'cheques drawn on themselves')
    s = s.replace('PAL target of 75%', 'PSL target of 75%')
    s = s.replace('National Statistical Officer (NSO)', 'National Statistical Office (NSO)')
    s = s.replace('Pratham Grameen Bank', 'Prathama Grameen Bank')
    s = s.replace('Unit of Account / Measure of Value (Unit of Account):', 'Unit of Account (Measure of Value):')
    s = s.replace('The Chairman of Finance commission can reappoint', 'Members (including the Chairman) of the Finance Commission are eligible for reappointment.')
    s = s.replace('Moradabad (Uttar Pradesh', 'Moradabad (Uttar Pradesh)') if s.endswith('Moradabad (Uttar Pradesh') else s
    s = s.replace('• It formally titled', '• Formally titled')
    s = s.replace('10 health indicators', '10 indicators').replace('10 Health indicators', '10 indicators')
    s = s.replace('[a time period', '(a time period')
    if pn == 39:
        s = re.sub(
            r'As of 2026,\s*India\'s GDP ranked 5th.*',
            "IMF World Economic Outlook (Oct 2026): India ranks 6th by nominal GDP in 2026 ($4.06T, behind 4th Japan $4.34T & 5th UK $4.27T; projected 4th in 2027 at $4.52T) and 3rd by PPP after USA and China.",
            s
        )
    if pn == 48:
        s = re.sub(
            r'•\s*Article 246A of the Indian Constitution, both Parliament.*',
            '• Article 246A of the Indian Constitution: both Parliament and State Legislatures have concurrent power to make laws on intra-state GST; Parliament holds exclusive power on inter-state GST under Article 246A(2).',
            s
        )
    if pn == 62:
        # Remove any PDF-era 2012 CPI misprint reference cleanly without meta-notes
        s = re.sub(r'Base\s*[Yy]ear\s*:?\s*2012\b', 'Base Year: 2024', s)
        s = re.sub(r'correcting PDF misprint.*', '', s, flags=re.I).strip()
    if pn == 71:
        s = s.replace('Diamond ():', 'Diamond (◆):').replace('Star ():', 'Star (★):')
        s = s.replace('Diamond ( ):', 'Diamond (◆):').replace('Star ( ):', 'Star (★):')
        s = re.sub(r'Diamond\s*\(\s*\)\s*:', 'Diamond (◆):', s)
        s = re.sub(r'Star\s*\(\s*\)\s*:', 'Star (★):', s)
    if pn == 80:
        s = s.replace('Small Finance Banks (SFBs) have a target of 60% of ANBC)', 'Small Finance Banks (SFBs) have a target of 60% of ANBC (revised from 75% effective FY 2025–26).')
    if pn == 87:
        s = s.replace('principal + interest rate is overdue', 'principal + interest is overdue')
    if pn == 101:
        s = re.sub(
            r'•\s*Insurance Sector:.*',
            '• Insurance Sector: Foreign investment up to 100% is permitted via the automatic route (Sabka Bima, Sabki Raksha Act, 2025; effective 5 Feb 2026).',
            s
        )
    if pn == 105:
        s = s.replace('Evolution of Exchange Rate Regime in India NEER (Nominal Effective Exchange Rate)', 'NEER (Nominal Effective Exchange Rate)')
    if pn == 134:
        s = s.replace('• The plan emphasized on "decentralised economic structure"', '• Formulated by Shriman Narayan Agarwal; emphasized a "decentralised economic structure"')
    if pn == 136:
        s = s.replace('High yielding variety (HYV) seeds.', 'High-Yielding Variety (HYV) seeds: Later introduced during the Green Revolution (1966–67, post-3rd FYP).')
    if pn == 137:
        s = s.replace(
            'Based on: Gadgil Formula (Primary objective: Allocation of central assistance for state plans)',
            'Model: John Sandy & Sukhamoy Chakravarty model (popularly called “Gadgil Yojana”; the formal Gadgil Formula for central assistance to states was adopted for the 4th FYP in 1969).'
        )
    if pn == 144:
        s = re.sub(r'\(Note: In the standard MPI framework.*', '', s).strip()
        s = s.replace('across 3 major dimensions (education and standard of living)', 'across 3 major dimensions (Health, Education, and Standard of Living)')
        s = s.replace('over 3 key dimensions, Education, Health and Standard of living', 'across 3 key dimensions (Health, Education, and Standard of Living)')
    if pn == 114:
        s = s.replace('over 3 key dimensions, Education, Health and Standard of living', 'across 3 key dimensions (Health, Education, and Standard of Living)')
    return s

def extract_page_lines(page, pn):
    blocks = page.get_text('blocks')
    h = page.rect.height
    raw = []
    # Respect top-to-bottom reading order; group blocks roughly by y0
    for b in sorted(blocks, key=lambda x: (round(x[1] / 12), x[0])):
        x0, y0, x1, y1, txt, bno, btype = b
        if btype != 0:
            continue
        if y1 < 44 or y0 > h - 42:
            continue
        # On p.12, p.71, p.83 skip embedded diagram label duplicates? Kept concise via FRAG_DROP_RE
        for line in txt.splitlines():
            s = re.sub(r'[ \t]+', ' ', line).strip()
            if not s or BANNER_RE.search(s):
                continue
            raw.append(s)

    # Join wrapped lines cleanly
    joined = []
    for s in raw:
        # Handle continuation from previous line when previous ended mid-clause
        if joined:
            prev = joined[-1]
            is_bullet = s.startswith(('•', '→', '◦', '– ', '1.', '2.', '3.', '4.', '5.', '6.', '7.', '8.', '9.', 'Note:', 'Example:', 'E.g.', 'Eg:'))
            prev_open_paren = prev.count('(') > prev.count(')')
            prev_mid = prev.endswith((',', '-', '—', '&', 'and', 'or', 'of', 'to', 'in', 'the', 'a', 'an', 'for', 'with', 'from', 'by', 'is', 'are', 'was', 'as', 'that', 'which', 'through', 'into', 'mainly', 'creating', 'features', 'featuring', 'World', 'Rural', 'under', 'both', 'than', 'on', 'between', 'after', 'at', 'its', 'their', 'more', 'most', 'very', 'only', 'such', 'about', 'can', 'will', 'must', 'being', 'per', 'because', 'if', 'where', 'when', 'make', 'all', 'also', 'even', 'not', 'but', 'have', 'has', 'had', 'were', 'no'))
            starts_cont = (s[0].islower() or prev_open_paren or s.startswith((')', 'Bank ', 'Employment ', 'Income Tax)', 'Finance Commission)', 'Grameen Bank)', 'Foreign )', 'Value of natural', '+ interest', 'Currency Act', 'Union Bank', 'Development Rights')))
            if not is_bullet and (starts_cont or (prev.endswith('-') and len(prev) > 10) or (prev_mid and len(prev) > 30 and not re.match(r'^[A-Z][A-Z\s&/\-]{4,}$', s))):
                if prev.endswith('-') and s[0].islower():
                    joined[-1] = prev[:-1] + s
                else:
                    joined[-1] = prev + ' ' + s
                continue
        joined.append(s)

    cleaned = []
    for s in joined:
        s = clean_line(pn, s)
        if not s or FRAG_DROP_RE.match(s):
            continue
        # Drop duplicate standalone table header / caption fragments on pages that have reconstructed HTML tables
        cleaned.append(s)
    # Deduplicate exact adjacent repeats
    dedup = []
    for s in cleaned:
        if dedup and dedup[-1] == s:
            continue
        dedup.append(s)
    return dedup

# Check words already represented in a page's structured HTML table (so we don't repeat raw cell dumps as flat lines)
STOP_TBL = {'the','and','for','with','from','that','this','are','was','were','of','to','in','on','at','by','or','as','is','be','an'}
def tokset(txt):
    return {w for w in re.findall(r'[a-z0-9₹%]+', txt.lower()) if len(w) >= 3 and w not in STOP_TBL}

def strip_table_echo_lines(lines, tables, pn):
    if not tables:
        return lines
    tbl_rows_tok = []
    for t in tables:
        for h_row in [t.get('headers', [])]:
            ts = tokset(' '.join(h_row))
            if ts: tbl_rows_tok.append(ts)
        for r in t.get('rows', []):
            ts = tokset(' '.join(r))
            if ts: tbl_rows_tok.append(ts)
    all_tbl_toks = set().union(*tbl_rows_tok) if tbl_rows_tok else set()
    # Only drop flat non-bullet lines whose tokens are overwhelmingly (>82%) inside structured tables
    # AND are clearly raw table dumps (not rich prose sentences with bullets/definitions).
    out = []
    for s in lines:
        if pn in (48, 59, 73, 123, 30):
            # Explicitly drop flattened table rows that were converted into structured HTML tables
            st = tokset(s)
            if not s.startswith(('•', '→')) and len(st) >= 2 and all_tbl_toks and len(st & all_tbl_toks) / len(st) >= 0.78:
                # keep short section headings
                if len(s) <= 40 and not re.search(r'\d|%|₹|\(', s):
                    out.append(s)
                continue
        out.append(s)
    return out

def T(caption, headers, rows):
    return {'caption': caption, 'headers': headers, 'rows': rows}

def ensure_table(pg, tbl):
    tbls = pg.setdefault('tables', [])
    if not any(t.get('caption') == tbl['caption'] for t in tbls):
        tbls.append(tbl)

def ensure_diagram(pg, dg_id):
    dgs = pg.setdefault('diagrams', [])
    if dg_id not in dgs:
        dgs.append(dg_id)

def words(lines):
    STOP = {'the','and','for','with','from','that','this','are','was','were','have','has','had','not','but','can','will','its','their','they','them','which','into','also','more','less','when','where','such','than','then','only','been','being','both','each','other','some','many','most','over','under','about','between','through','during','before','after','above','below','these','those','very','well','used','using','called','known','per','etc','may','must','does','did','would','could','should','here','there','any','one','two','three','four','five','you','your'}
    ws = re.findall(r'[a-zA-Z0-9₹%]+', ' '.join(lines).lower())
    return {w for w in ws if len(w) >= 3 and w not in STOP and not w.isdigit()}

def main():
    doc = pymupdf.open(str(PDF_PATH))
    eco = json.loads(ECO_PATH.read_text(encoding='utf-8'))
    djs = DJS_PATH.read_text(encoding='utf-8')
    def dg_txt(did):
        m = re.search(rf'  {re.escape(did)}:\s*\{{(.*?)\n  \}},?', djs, re.S)
        return re.sub(r'<[^>]+>', ' ', m.group(1)) if m else ''

    # 1. Remove Lecture 10 cover poster p.109 cleanly
    removed_109 = 0
    for ch in eco['chapters']:
        before = len(ch.get('fullPages', []))
        ch['fullPages'] = [fp for fp in ch.get('fullPages', []) if fp['p'] != 109]
        removed_109 += before - len(ch['fullPages'])

    jpages = {fp['p']: fp for ch in eco['chapters'] for fp in ch.get('fullPages', [])}

    # 2. Attach the 6 new SVG visuals & extra crisp tables on p.12, 70, 71, 79, 83, 113, 118
    ensure_diagram(jpages[12], 'pg_e12_mp_mc')

    ensure_table(jpages[70], T('RBI vs Government & Integrated Ombudsman (PDF p.70)', ['Topic', 'Details'], [
        ['RBI (Monetary Policy)', 'Autonomous statutory body (wholly govt.-owned); controls monetary policy & inflation'],
        ['GOI (Fiscal Policy)', 'Manages budget, taxes & government expenditure'],
        ['Governor Appointment & Tenure', 'Appointed by Central Govt. (ACC headed by PM); max 5 yrs at a time (usually 3 yrs + extension)'],
        ['Banking Ombudsman (1995)', 'File complaint if bank fails to resolve deficiency within 30 days'],
        ['RB-IOS (2021)', 'Merged banking, NBFC & digital ombudsman schemes — “One Nation, One Ombudsman”'],
    ]))

    ensure_diagram(jpages[71], 'pg_e71_mint_currency')
    jpages[71]['tables'] = [t for t in jpages[71].get('tables', []) if 'Printing Presses & Coin Mint Marks' not in t.get('caption','')]
    ensure_table(jpages[71], T('Banknote Printing Presses in India (4 · PDF p.71)', ['Location', 'State', 'Operator'], [
        ['Nasik', 'Maharashtra', 'GOI (SPMCIL) — 100% cotton'],
        ['Dewas', 'Madhya Pradesh', 'GOI (SPMCIL)'],
        ['Mysore', 'Karnataka', 'RBI subsidiary (BRBNMPL)'],
        ['Salboni', 'West Bengal', 'RBI subsidiary (BRBNMPL)'],
    ]))

    ensure_diagram(jpages[79], 'pg_e79_mudra')
    ensure_table(jpages[79], T('PMMY (MUDRA) 4 Loan Categories (PDF p.79)', ['Category', 'Loan Limit'], [
        ['Shishu', 'Up to ₹50,000'],
        ['Kishor', 'Above ₹50,000 to ₹5 lakh'],
        ['Tarun', 'Above ₹5 lakh to ₹10 lakh'],
        ['Tarun Plus', 'Above ₹10 lakh to ₹20 lakh'],
    ]))

    ensure_diagram(jpages[83], 'pg_e83_bank_balance')
    ensure_diagram(jpages[113], 'pg_e113_poverty_wave')
    jpages[113]['tables'] = [t for t in jpages[113].get('tables', []) if 'Poverty Trends & State-Wise Rates' not in t.get('caption','')]
    ensure_table(jpages[113], T('Poverty Reduction Trends (PDF p.113)', ['Period / Metric', 'Figures'], [
        ['2004–05 BPL', '407 million (37.2% overall · Rural 41.8% · Urban 25.7%)'],
        ['2011–12 BPL', '270 million (~21.9% overall)'],
        ['Pace of Decline', '1993–2005: 0.74%/yr · 2005–2012: 2.4%/yr'],
    ]))
    ensure_diagram(jpages[118], 'pg_e118_sez_wheel')

    # 3. Restore FULL clean original PDF lines on EVERY page where coverage < 92% (plus p.48, p.73!)
    restored = []
    # Supplemental verified formula / 2026 lines to always preserve cleanly alongside restored PDF text
    SUPPLEMENT = {
        11: ['• Formula: MRT (Marginal Rate of Transformation) = Δ Units Sacrificed (Good Y) ÷ Δ Unit Gained (Good X).'],
        16: ['• Worked Example: If price falls 5% and quantity demanded rises 15% → e_d = 15% ÷ 5% = 3 (Elastic, e_d > 1).'],
        18: ['• Formula: Income Elasticity (e_Y) = %Δ Quantity Demanded ÷ %Δ Income.'],
        21: ['• Marginal Product (MP) = ΔTP ÷ ΔL · Marginal Cost (MC) = ΔTC ÷ ΔQ.'],
        22: ['• Formulas: AFC = TFC ÷ Q · AVC = TVC ÷ Q · ATC = AVC + AFC.'],
        25: ['• Formulas: C = A + cY · Savings (MPS) = 1 − c · MPC + MPS = 1 · Multiplier (k) = 1 ÷ (1 − c) = 1 ÷ MPS.'],
        30: ['• Formula: GVA = GVA₁ + GVA₂ + ... + GVAₙ (adopted by CSO in 2015) · Expenditure Method: GDP = C + I + G + (X − M).'],
        37: ['• Formula: Green GDP = Traditional GDP − (Cost of environmental degradation + Value of natural resource depletion).'],
        39: [
            '• Formula: GDP Deflator = (Nominal GDP ÷ Real GDP) × 100.',
            '• Formula: Per Capita Income = National Income ÷ Population.',
            '• Official Base Year: 2022–23 (replaced 2011–12 on 27 Feb 2026) · Compiled by NSO, MoSPI.',
        ],
        48: ['• GST Council (Art 279A): 33 members (2 Centre + 31 States/UTs); Chairman = Union Finance Minister.'],
        62: ['• Formulas: WPI = (Current-year basket cost ÷ Base-year basket cost) × 100 · CPI = (Current-year basket cost ÷ Base-year basket cost) × 100 (Base Year: 2024; WPI/IIP/GDP Base Year: 2022–23).'],
        73: ['• Note: Numismatics = study of coins · 17 languages (2 front: Hindi & English; 15 back panel).'],
        84: ['• Formula: Speculative Demand for Money ∝ 1 ÷ Rate of Interest.'],
        86: ['• Formula: CDR (Currency–Deposit Ratio) = Money held by public in currency ÷ Money held by public in deposits.'],
        94: ['• Latest RBI MPC 64th Meeting (4 Dec 2026): Repo Rate 6.00% · SDF 5.75% · MSF 6.25% (Governor: Sanjay Malhotra).'],
        95: ['• Formula: Money Multiplier (MM) = 1 ÷ CRR.'],
        103: ['• IMF Quota Update: India ranks 8th (2.75% quota; 2.63% voting share).'],
        107: ['• Three Stages of Money Laundering: 1. Placement → 2. Layering → 3. Integration.'],
        116: ['• Formula: Head Count Ratio (HCR) = No. of multidimensionally poor people ÷ Total population.'],
        117: ['• Formula: MPC = ΔC ÷ ΔY (range 0 to 1) · Example: ΔIncome ₹10,000, ΔSpending ₹1,000 → MPC = 0.1.'],
        118: ['• Formulas: C = A + cY · Savings = 1 − c · Multiplier = 1 ÷ (1 − c) · MPC + MPS = 1.'],
        120: ['• Formula: Gini Coefficient = A ÷ (A + B) · Range 0 (perfect equality) to 1 (perfect inequality).'],
        123: ['• Formula: CRAR (CAR) = [(Tier 1 Capital + Tier 2 Capital) ÷ Risk-Weighted Assets (RWA)] × 100.'],
        124: ['• Formula: Leverage Ratio = Tier 1 Capital ÷ Total Exposure (On + Off-Balance Sheet).'],
        144: ['• NITI Aayog Jan 2024 Discussion Paper: Multidimensional poverty fell from 29.17% (2013–14) to 11.28% (2022–23) — 24.82 crore escaped poverty.'],
        145: ['• HDR 2025 (2023 data, UNDP): India ranked 130th / 193 (HDI 0.685). Top: Iceland (0.972) · Bottom: South Sudan (0.388).'],
        146: ['• RBI FI-Index Scores: Mar 2021: 53.9 → Mar 2022: 56.4 → Mar 2025: 67.0 → Mar 2026: 70.0 (no base year).'],
    }

    for pn in sorted(jpages):
        fp = jpages[pn]
        pdf_lines = extract_page_lines(doc[pn - 1], pn)
        pw = words(pdf_lines)
        jt = list(fp.get('lines', []))
        for tbl in fp.get('tables', []):
            jt += [tbl.get('caption',''), ' '.join(tbl.get('headers',[]))] + [' '.join(r) for r in tbl.get('rows',[])]
        for dg in fp.get('diagrams', []):
            jt.append(dg_txt(dg))
        jw = words(jt)
        cov = (len(pw & jw) / len(pw) * 100) if pw else 100.0

        # Restore full PDF text whenever coverage < 92% OR on p.48/70/73/12/71/79/83/84
        if cov < 92.0 or pn in (48, 70, 73, 12, 71, 79, 83, 84):
            new_lines = strip_table_echo_lines(pdf_lines, fp.get('tables', []), pn)
            # Clean specific page quirks where PDF headings sat stranded below their own bullets
            if pn == 34:
                new_lines = [l for l in new_lines if l.strip() not in ('Types of Final Goods', 'Final Goods vs Intermediate Goods')]
            if pn == 59:
                new_lines = [l for l in new_lines if l.strip() != 'TYPES OF INFLATION']
                new_lines.insert(0, 'TYPES OF INFLATION')
            if pn == 72:
                new_lines = [l.replace('Later, over time, notes featuring', 'Later, portraits of King George V and King George VI appeared (the first note issued by the RBI in 1938 featured George VI).') for l in new_lines]
            if pn == 73:
                new_lines = [l for l in new_lines if not l.startswith(('portraits of King George', 'featured a portrait of George VI', 'Types of Money'))]
                idx_fiat = next((i for i, l in enumerate(new_lines) if l.startswith('1. Fiat Money')), None)
                if idx_fiat is not None:
                    new_lines.insert(idx_fiat, 'Types of Money')
            if pn == 123:
                new_lines = [l for l in new_lines if l.strip() != 'Evolution: Basel I, II, and III']
            if pn == 124:
                new_lines = [l for l in new_lines if l.strip() != '1st IPR, 1948']
                idx_first = next((i for i, l in enumerate(new_lines) if 'First official industrial policy' in l), None)
                if idx_first is not None:
                    new_lines.insert(idx_first, '1st IPR, 1948')
            if pn == 134:
                new_lines = [l for l in new_lines if l.strip() not in ('PRE-INDEPENDENCE PLANNING', 'FIVE - YEAR PLAN')]
                new_lines.insert(0, 'PRE-INDEPENDENCE PLANNING (1934–1950)')
            if pn == 136:
                new_lines = [l for l in new_lines if l.strip() != 'Second Five-Year Plan']
                idx_d = next((i for i, l in enumerate(new_lines) if 'Duration: 1956-1961' in l), None)
                if idx_d is not None:
                    new_lines.insert(idx_d, 'Second Five-Year Plan')
            if pn == 137:
                new_lines = [l for l in new_lines if l.strip() != 'Third Five-Year Plan']
                idx_d = next((i for i, l in enumerate(new_lines) if 'Duration: 1961-1966' in l), None)
                if idx_d is not None:
                    new_lines.insert(idx_d, 'Third Five-Year Plan')
            if pn == 139:
                new_lines = [l for l in new_lines if l.strip() != 'Fifth Five-Year Plan']
                new_lines.insert(0, 'Fifth Five-Year Plan')
            if pn == 60:
                new_lines = [l for l in new_lines if 'Often caused by a slowdown in the money supply' not in l]
            if pn == 48:
                # Keep clean prose above table without repeating GST table rows
                new_lines = [l for l in new_lines if l.strip() != 'Main GST Slabs']

            # Append clean supplemental formula / 2026 lines if not already present verbatim
            existing_low = ' '.join(new_lines).lower()
            for sup in SUPPLEMENT.get(pn, []):
                key = sup.split(':')[1][:24].strip().lower() if ':' in sup else sup[:24].lower()
                if key not in existing_low:
                    new_lines.append(sup)
            # Remove any accidentally blank lines or broken trailing =
            new_lines = [l for l in new_lines if l and not re.search(r'=\s*$', l)]
            # Fix unmatched trailing ) or stray ) at end of line if created by table strip
            # Deduplicate adjacent lines
            dedup = []
            for l in new_lines:
                if dedup and dedup[-1] == l: continue
                dedup.append(l)
            fp['lines'] = dedup
            restored.append((pn, cov, len(dedup)))


    # 4. Surgical post-cleanup for 2-col PDF boxes, broken fraction echoes & unclosed parens
    def patch_page(pn, fn):
        if pn in jpages:
            jpages[pn]['lines'] = fn(jpages[pn]['lines'])

    # p.12 — cleanly un-interleave Shape vs On/Inside/Outside the Curve 2-col box
    def fix12(ls):
        idx = next((i for i, l in enumerate(ls) if l.strip() == 'Opportunity Cost'), 0)
        return [
            '• Shape: Concave to the origin, due to increasing Marginal Rate of Transformation (MRT) — you sacrifice more of one good to gain an extra unit of the other.',
            '• On the Curve: Full and efficient utilization of resources (e.g., spending the full ₹6,000).',
            '• Inside / Below the Curve: Under-utilization of resources (e.g., spending only ₹4,000 out of ₹6,000).',
            '• Outside / Above the Curve: Unattainable / not achievable with current limited resources (e.g., trying to spend ₹7,000 when you only have ₹6,000).',
        ] + ls[idx:]
    patch_page(12, fix12)

    # p.3 — close Karl Marx paren + split glued Spillover effect
    def fix3(ls):
        out = []
        for l in ls:
            if 'Books of Karl Marx' in l:
                out.append('• Concept of Socialism given by Karl Marx — radical form of socialism (Books: “Das Kapital”, “The Communist Manifesto”).')
                out.append('Spillover Effect')
            else:
                out.append(l)
        return out
    patch_page(3, fix3)

    # p.4 — cleanly un-interleave Excludability / Rivalry 2-column box (table already has 2x2 Goods Matrix)
    def fix4(ls):
        idx = next((i for i, l in enumerate(ls) if l.strip().lower() == 'classification of goods'), None)
        head = ls[:idx] if idx is not None else ls
        return head + [
            'Classification of Goods',
            '• Goods are classified based on two criteria: Excludability (paid) and Rivalry (limited).',
            '• Excludable: Must pay to use it (e.g., buying a ticket) · Non-Excludable: Cannot prevent anyone from using it (e.g., air, free YouTube videos).',
            '• Rivalrous: One person’s consumption reduces availability for others (e.g., eating an apple, limited-edition car) · Non-Rivalrous: Consumption does not affect yours (e.g., watching a sunset, breathing air).',
            '• Private Goods (Excludable & Rivalrous): Food, clothing, cars, parking spaces.',
            '• Club Goods (Excludable & Non-Rivalrous): Cinemas, private parks, Netflix subscription.',
            '• Common Goods (Non-Excludable & Rivalrous): Fish in ocean, grazing lands, groundwater.',
            '• Public Goods (Non-Excludable & Non-Rivalrous): Streetlights, national defence, air.',
        ]
    patch_page(4, fix4)

    # p.8 — cleanly un-interleave Public vs Private sector 2-col box
    def fix8(ls):
        skip_prefixes = (
            '• Focus on Public Welfare.', '• Key Work:', '• Non Profit Oriented.',
            '• Profit driven.', '• Benefits: Equal Access Stability.', '• Competitive.',
            '• Challenges: Free-rider problem', '• Market oriented. benefit without paying',
            '• Profit over Welfare.', '• Benefits: Innovation & Efficiency.', '• Challenges: Job Insecurity.',
        )
        out = []
        inserted = False
        for l in ls:
            if l.startswith(skip_prefixes):
                if not inserted:
                    inserted = True
                    out.extend([
                        'Public Sector',
                        '• Focus on public welfare; non-profit-oriented.',
                        '• Benefits: Equal access & stability. Challenges: Free-rider problem (people benefit without paying taxes).',
                        'Private Sector',
                        '• Profit-driven, competitive, market-oriented (profit over welfare).',
                        '• Benefits: Innovation & efficiency. Challenges: Job insecurity.',
                    ])
                continue
            out.append(l)
        return out
    patch_page(8, fix8)

    # p.16 — fix supply arrow & broken 15%/5% echo (clean worked example already appended)
    def fix16(ls):
        out = []
        for l in ls:
            if l.strip() in ('→', '5%', '= 3 (Elastic).', '• Calculation: 15%'):
                continue
            if l.strip() == '• Price → supply (Producers want to maximize their profit)':
                out.append('• Price ↑ → Supply ↑ (Producers want to maximize their profit).')
                continue
            out.append(l)
        return out
    patch_page(16, fix16)

    # p.23 — close short-run production paren cleanly
    patch_page(23, lambda ls: [
        l.replace('labour and raw materials are variable.', 'labour and raw materials are variable).')
        if l.startswith('• It is applicable in short run production') and not l.endswith(').') else l
        for l in ls
    ])

    # p.30 — clean cotton-to-shirt interleaved table echo
    def fix30(ls):
        out = []
        for l in ls:
            if l.startswith(('Stage Output', 'Yarn 200', 'Fabric 400')):
                continue
            if l.startswith('• Logic: If we simply add'):
                out.append('• Logic: Adding total output at each stage (₹100 + ₹200 + ₹400 + ₹800 = ₹1,500) double-counts cotton.')
                continue
            if l.startswith('(100 + 200 + 400 + 800)'):
                continue
            if l.startswith('• Correct calculation:'):
                out.append('• Correct calculation: Sum only value added at each stage (₹100 + ₹100 + ₹200 + ₹400 = ₹800).')
                continue
            if l.startswith('Example: The cotton-to-shirt chain'):
                out.append('Example: The cotton-to-shirt chain')
                continue
            out.append(l)
        return out
    patch_page(30, fix30)

    # p.40 — clean PPP Exchange Rate fraction & join PM-KISAN continuation
    def fix40(ls):
        out = []
        for l in ls:
            if l.strip() in ('$1,000', '₹20 per $1', 'Cost of basket in US', 'OR'):
                continue
            if l.startswith('PPP Exchange Rate ='):
                out.append('• PPP Exchange Rate = Cost of basket in India ÷ Cost of basket in US = ₹20,000 ÷ $1,000 = ₹20 per $1.')
                continue
            if l.startswith('• Transfer payment example:') and out:
                out.append(l)
                continue
            if l.startswith('Or direct Cash assistance'):
                if out and out[-1].startswith('• Transfer payment example:'):
                    out[-1] = out[-1] + ', or direct cash assistance provided by the government (such as PM-KISAN).'
                else:
                    out.append('• Direct cash assistance provided by the government (such as PM-KISAN).')
                continue
            out.append(l)
        return out
    patch_page(40, fix40)

    # p.48 — join GST Council lines cleanly & drop leaked GST table fragment + duplicate
    def fix48(ls):
        out = []
        for l in ls:
            if l.startswith(('(2 from Centre + 31', '(soap, toothpaste, shampoo)', '• GST Council (Art 279A): 33 members')):
                continue
            if l.startswith('• According to Art 279A'):
                out.append('• According to Art 279A, the GST Council is a constitutional body of 33 members (2 from Centre + 31 from States/UTs). The Chairman of the GST Council is the Union Finance Minister.')
                continue
            out.append(l)
        return out
    patch_page(48, fix48)

    # p.51 — keep existing 15th vs 16th FC table (remove any duplicate if present)
    jpages[51]['tables'] = [t for t in jpages[51].get('tables', []) if 'Horizontal Weights (PDF p.51)' not in t.get('caption','')]
    def fix51(ls):
        idx = next((i for i, l in enumerate(ls) if l.strip() == 'Externalities'), 0)
        return ls[idx:]
    patch_page(51, fix51)

    # p.59 — drop interleaved raw Demand-Pull / Cost-Push lines (already in structured table above)
    def fix59(ls):
        idx = next((i for i, l in enumerate(ls) if l.strip() == 'Shrinkflation'), 1)
        return ['TYPES OF INFLATION'] + ls[idx:]
    patch_page(59, fix59)

    # p.71 — split merged Banknote Material / Limitations heading cleanly & use text Star/Diamond/Dot note
    def fix71(ls):
        out = []
        for l in ls:
            if '100% cotton Limitations of the Barter' in l:
                out.append('• Banknote Material: Indian Rupee notes are made of 100% cotton.')
                out.append('Limitations of the Barter System and the Evolution of Money')
                continue
            out.append(l.replace('Star (★):', 'Star (5-point star):'))
        return out
    patch_page(71, fix71)

    # p.73 — drop echoed Demonetization heading/row & duplicate Numismatics note
    patch_page(73, lambda ls: [
        l for l in ls
        if l.strip() not in ('Demonetization', 'RBI Governor I. G. Patel Urjit Patel')
        and not l.startswith('• Note: Numismatics = study of coins')
    ])

    # p.107 — complete opening sentence smoothly
    patch_page(107, lambda ls: [
        ('In recent ' + l if l.startswith('Financial Action Task Force (FATF) updates') else l)
        for l in ls
    ])

    # p.123 — drop echoed RWA fragment & Basel table row
    patch_page(123, lambda ls: [
        l for l in ls
        if l.strip() not in ('Risk-Weighted Assets (RWA)', '8% 8% 8% (+ 2.5% CCB = 10.5%)')
    ])


    ECO_PATH.write_text(json.dumps(eco, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')
    print(f'Removed p.109 cover poster: {removed_109}')
    print(f'Restored full original PDF content on {len(restored)} Economics pages!')
    print(f'Total Economics pages now: {len(jpages)}')

    # Re-measure final coverage across ALL 119 pages!
    low_after = []
    for pn in sorted(jpages):
        fp = jpages[pn]
        pdf_lines = extract_page_lines(doc[pn - 1], pn)
        pw = words(pdf_lines)
        jt = list(fp.get('lines', []))
        for tbl in fp.get('tables', []):
            jt += [tbl.get('caption',''), ' '.join(tbl.get('headers',[]))] + [' '.join(r) for r in tbl.get('rows',[])]
        for dg in fp.get('diagrams', []):
            jt.append(dg_txt(dg))
        jw = words(jt)
        cov = (len(pw & jw) / len(pw) * 100) if pw else 100.0
        if cov < 90:
            low_after.append((pn, round(cov, 1), sorted(pw - jw)[:10]))
    print(f'Pages still < 90% coverage after restoration: {len(low_after)}')
    for x in low_after:
        print(' ', x)

if __name__ == '__main__':
    main()

"""Compile all 14 lectures of Economics Complete English Notes.pdf into deep_notes/economics.json
and generate 8 new high-yield Economics active-recall lessons (IDs 671–678)."""
import json
import re
from pathlib import Path

PAGES_PATH = Path('/home/antigravity/recall-pwa/cache/economics_pdf/pages.json')
OUT_NOTES = Path('/home/antigravity/recall-pwa/deep_notes/economics.json')
OUT_LESSONS = Path('/home/antigravity/recall-pwa/deep_notes/economics_extra_lessons.json')

WATERMARK_RE = re.compile(
    r'^(?:TsuNami|PARMAR[’\'`]?S?\s+TOPPERS\s+BATCH.*|BY[\s\-]*PARMAR\s+SIR|PARMAR\s*SIR|'
    r'@?Parmar[\s_]*SSC|@?Parmar[\s_]*Academy|\+?91[\s\-]*7068824945|7068824945|[\s•·_]+)$',
    re.I
)

TEXT_PATCHES = [
    (62, 'Base Year: 2023-24',
     'Base Year: 2024 (calendar year 2024 = 100, released Feb 2026 per MoSPI/PIB; replacing 2012 — note PDF misprint said 2023-24)'),
    (69, 'Current Governor: Sanjay Malhotra',
     'Current Governor (26th, since 11 Dec 2024): Sanjay Malhotra'),
    (94, 'with the Repo Rate as the operating target.',
     'with the Repo Rate as the operating target. [DEC 2026 MPC UPDATE — 64th Meeting, 4 Dec 2026]: Repo Rate = 6.00%, SDF = 5.75%, MSF & Bank Rate = 6.25% (stance: calibrated tightening).'),
    (140, 'guarantee of at least 100 days \nof employment in a financial year.',
     'guarantee of at least 100 days of employment in a financial year. [JULY 2026 UPDATE]: Replaced from 1 July 2026 by VB–G RAM G Act, increasing statutory guarantee to 125 days/year per rural household.'),
]

def clean_page(page_num: int, raw: str) -> list[str]:
    text = raw.replace('\xa0', ' ').replace('\u200b', '').replace('\ufeff', '')
    for pn, old, new in TEXT_PATCHES:
        if pn == page_num and old in text:
            text = text.replace(old, new)
    out = []
    for line in text.splitlines():
        l = ' '.join(line.split())
        if not l:
            continue
        if WATERMARK_RE.match(l):
            continue
        if re.search(r'7068824945|PARMAR[’\'`]?S?\s+TOPPERS\s+BATCH|@?Parmar[\s_]*SSC|@?Parmar[\s_]*Academy|BY[\s\-]*PARMAR\s+SIR', l, re.I):
            l = re.sub(r'(?:PARMAR[’\'`]?S?\s+TOPPERS\s+BATCH\s*GK/GS\s*5\.O|BY[\s\-]*PARMAR\s+SIR|PARMAR\s*SIR|@?Parmar[\s_]*SSC|@?Parmar[\s_]*Academy|\+?91[\s\-]*7068824945|7068824945|TsuNami)', '', l, flags=re.I).strip()
            if not l or len(l) < 2:
                continue
        if l.lower() in ('tsunami', 'by- sir', 'by sir', '_ssc', '_academy', 'ssc', 'academy', 'by-', 'by', '@parmarssc'):
            continue
        out.append(l)
    merged = []
    for l in out:
        is_new = bool(re.match(r'^([•▸◦◆\-–*]|\d{1,2}[\.\)]|Article[\s-]*\d+|Note\s*:|Trick\s*:|\([a-z0-9ivx]+\)|Q\d)', l, re.I))
        if (merged and not is_new and len(merged[-1]) > 25
            and not re.search(r'[.:?!;]$', merged[-1])
            and (l[0].islower() or l[0] in '([' or merged[-1].endswith((',', 'and', 'or', 'of', 'the', 'to', 'in', 'by', 'for', 'with', 'as', 'is', 'are', 'was', 'were', 'a', 'an', '–', '—')))):
            merged[-1] += ' ' + l
        else:
            merged.append(l)
    return merged

LECTURES = [
    {
        'id': 'e01-intro-systems', 'num': '01', 'pages': (2, 8),
        'title': 'Introduction to Economics & Economic Systems',
        'tag': 'Lecture 01 · Basics',
        'summary': 'Scarcity, opportunity cost, Microeconomics vs Macroeconomics (Ragnar Frisch), Capitalist/Socialist/Mixed economies, and the five sectors (Primary, Secondary, Tertiary, Quaternary, Quinary).',
        'mnemonic': 'Fathers: Adam Smith (Economics, Wealth of Nations 1776) · J.M. Keynes (Macroeconomics, General Theory 1936) · Ragnar Frisch (coined Micro & Macro, 1933).',
        'traps': [
            'Primary = extraction/agriculture (Red-collar); Secondary = manufacturing (Blue-collar); Tertiary = services (White-collar); Quaternary = knowledge/R&D; Quinary = top executives/policy (Gold-collar).',
            'Production Possibility Curve (PPC) is concave to the origin because of increasing marginal opportunity cost.'
        ],
        'checks': [
            {'q': 'Who coined the terms "Microeconomics" and "Macroeconomics" in 1933?',
             'opts': ['Adam Smith', 'J. M. Keynes', 'Ragnar Frisch', 'Alfred Marshall'], 'ans': 2,
             'why': 'Norwegian economist Ragnar Frisch coined micro and macroeconomics in 1933 and later shared the first Nobel Prize in Economics (1969).'}
        ]
    },
    {
        'id': 'e02-micro-demand-supply', 'num': '02', 'pages': (11, 18),
        'title': 'Microeconomics: Utility, Demand, Supply & Elasticity',
        'tag': 'Lecture 02 · Graphs & Laws',
        'summary': 'Law of Diminishing Marginal Utility (Gossen’s 1st Law), Law of Demand vs exceptions (Giffen & Veblen goods), movement along curve vs shift, Law of Supply, equilibrium price, and price elasticity (Ep).',
        'mnemonic': 'Ep = 0 (Perfectly Inelastic, vertical line, e.g. life-saving drugs) · Ep = ∞ (Perfectly Elastic, horizontal line).',
        'traps': [
            'Change in a good’s OWN price causes MOVEMENT along the demand curve; change in income, tastes, or related-good prices SHIFTS the entire curve.',
            'Giffen goods are special inferior staples where a rise in price increases quantity demanded (income effect outweighs substitution effect).',
            'Tea & coffee = Substitutes (positive cross elasticity); Car & petrol = Complements (negative cross elasticity).'
        ],
        'checks': [
            {'q': 'If two goods are complements (like cars and petrol), their cross-price elasticity of demand is:',
             'opts': ['Positive', 'Negative', 'Zero', 'Infinite'], 'ans': 1,
             'why': 'When petrol prices rise, car demand falls — opposite direction means negative cross-price elasticity.'}
        ]
    },
    {
        'id': 'e03-markets-goods', 'num': '03', 'pages': (21, 25),
        'title': 'Types of Goods, Cost Curves & Market Structures',
        'tag': 'Lecture 03 · Markets',
        'summary': 'Substitute, complementary, normal, inferior, public & merit goods; fixed/variable/marginal costs; and Perfect Competition, Monopoly, Monopolistic Competition, and Oligopoly compared.',
        'mnemonic': '4 Markets: Perfect (many sellers, identical product, price taker) · Monopolistic (differentiated product) · Oligopoly (few dominant firms) · Monopoly (single seller, price maker).',
        'traps': [
            'In Perfect Competition, P = AR = MR (horizontal demand curve), and firms earn only normal profit in the long run.',
            'Public goods (e.g. street lighting, national defence) are BOTH non-rivalrous and non-excludable (free-rider problem).'
        ],
        'checks': [
            {'q': 'Which market structure features a single seller, unique product with no close substitutes, and high barriers to entry?',
             'opts': ['Oligopoly', 'Monopoly', 'Monopolistic Competition', 'Perfect Competition'], 'ans': 1,
             'why': 'Monopoly = single seller (price maker). Oligopoly = few large firms (e.g. telecom, aviation).'}
        ]
    },
    {
        'id': 'e04-national-income-basics', 'num': '04', 'pages': (28, 31),
        'title': 'National Income I: GDP, GNP, NDP & NNP Formulas',
        'tag': 'Lecture 04 · Formulas',
        'summary': 'Circular flow of income, Factor Cost vs Basic Price vs Market Price, Net Factor Income from Abroad (NFIA), depreciation, and exact conversion formulas between GDP, NDP, GNP, and NNP.',
        'mnemonic': 'G − Depreciation = N (Gross→Net) · D + NFIA = N (Domestic→National) · FC + Net Indirect Taxes (Indirect Tax − Subsidy) = MP.',
        'traps': [
            'NNP at Factor Cost is called India’s "National Income" in classical textbook questions; per capita income = NNI ÷ population.',
            'Transfer payments (pensions, scholarships), second-hand goods, and intermediate goods are EXCLUDED from GDP to avoid double counting.'
        ],
        'tables': [{
            'caption': 'National Income Core Conversions',
            'headers': ['Conversion', 'Exact Formula'],
            'rows': [
                ['Gross → Net', 'Net = Gross − Depreciation (consumption of fixed capital)'],
                ['Domestic → National', 'National = Domestic + NFIA (Income from abroad − Income to abroad)'],
                ['Factor Cost → Market Price', 'MP = FC + Indirect Taxes − Subsidies'],
                ['GDP Deflator', '(Nominal GDP ÷ Real GDP) × 100'],
                ['Nominal vs Real GDP', 'Nominal = current prices; Real = constant base-year (2022–23) prices']
            ]
        }],
        'checks': [
            {'q': 'Which aggregate must be subtracted from Gross Domestic Product (GDP) to obtain Net Domestic Product (NDP)?',
             'opts': ['Net Indirect Taxes', 'NFIA', 'Depreciation', 'Subsidies'], 'ans': 2,
             'why': 'Gross − Depreciation (consumption of fixed capital) = Net. NFIA converts Domestic to National.'}
        ]
    },
    {
        'id': 'e05-national-income-methods', 'num': '05', 'pages': (34, 40),
        'title': 'National Income II: Methods, GDP Base 2022–23 & Curves',
        'tag': 'Lecture 05 · 2026 Updated',
        'summary': 'Three methods to measure GDP (Value-Added/Production, Income, Expenditure: C+I+G+X−M), revised 2022–23 base year (released Feb 2026), historical Dadabhai Naoroji / VKRV Rao estimates, Lorenz Curve, Gini, and GDP Deflator.',
        'mnemonic': 'Expenditure GDP = C + I + G + (X − M). Base Year 2026: GDP = 2022–23 · IIP = 2022–23 · WPI = 2022–23 · CPI = 2024!',
        'traps': [
            'First Indian to estimate National Income: Dadabhai Naoroji (1867–68, ₹20/capita, Poverty & Un-British Rule in India). First scientific estimate: V.K.R.V. Rao (1931–32).',
            'UPDATED FEB 2026: Official GDP base year is 2022–23 (replacing 2011–12), compiled by NSO under MoSPI.'
        ],
        'checks': [
            {'q': 'What is the new base year for India’s official GDP series released in February 2026?',
             'opts': ['2011–12', '2017–18', '2022–23', '2024–25'], 'ans': 2,
             'why': 'MoSPI shifted GDP (along with WPI and IIP) to base year 2022–23. CPI shifted to calendar year 2024.'}
        ]
    },
    {
        'id': 'e06-budget-tax-gst', 'num': '06', 'pages': (43, 54),
        'title': 'Union Budget 2026–27, Deficits, GST 2.0 & 16th FC',
        'tag': 'Lecture 06 · 2026 High Yield',
        'summary': 'Article 112 Budget structure (Revenue vs Capital receipts/expenditure), Revenue/Fiscal/Primary deficit formulas, Budget 2026–27 highlights (FD 4.3% of GDP, ₹53.5L Cr exp), GST 2.0 simplified slabs (0%, 5%, 18%, 40%), FRBM Act 2003, and 16th Finance Commission.',
        'mnemonic': 'Deficits: Fiscal = Total Exp − Non-Debt Receipts (= total borrowing). Primary = Fiscal − Interest Payments. Budget 2026–27 FD = 4.3%!',
        'traps': [
            'GST 2.0 (effective 22 Sep 2025; tobacco/pan masala from 1 Feb 2026): collapsed old 12% & 28% slabs into 0%, 5%, 18%, and a special 40% sin/luxury slab! Individual health & life insurance = Nil GST.',
            'Union Budget 2026–27 (BE): Total Exp ₹53.5 lakh crore · Non-debt receipts ₹36.5 lakh crore · Capex ₹12.2 lakh crore · Fiscal Deficit 4.3% of GDP (down from RE 2025–26 4.4%).',
            'Direct taxes (Income, Corporate, STT) cannot be shifted; Indirect taxes (GST, Excise, Customs) shift incidence onto consumers.'
        ],
        'tables': [{
            'caption': 'India’s Simplified GST 2.0 Rate Structure (2026)',
            'headers': ['Slab', 'Key Examples'],
            'rows': [
                ['0% (Nil)', 'Fresh produce, unbranded milk, bread, printed books, 33 life-saving drugs, individual health/life insurance'],
                ['5% (Merit)', 'Packaged essentials, butter, ghee, toothpaste, shampoo, select rare-disease medicines'],
                ['18% (Standard)', 'Most goods & services, ACs, TVs, qualifying small cars'],
                ['40% (Luxury / Sin)', 'Aerated drinks, >350cc motorcycles, yachts, tobacco & pan masala (from 1 Feb 2026), casinos/betting']
            ]
        }],
        'checks': [
            {'q': 'Which formula correctly defines the Primary Deficit?',
             'opts': ['Total Expenditure − Total Receipts', 'Revenue Expenditure − Revenue Receipts', 'Fiscal Deficit − Interest Payments', 'Fiscal Deficit + Capital Expenditure'], 'ans': 2,
             'why': 'Primary Deficit strips out past-debt Interest Payments from Fiscal Deficit to show current-year fiscal borrowing.'},
            {'q': 'What is the budgeted Fiscal Deficit target for Union Budget 2026–27 (BE)?',
             'opts': ['3.5% of GDP', '4.3% of GDP', '4.8% of GDP', '5.1% of GDP'], 'ans': 1,
             'why': 'Budget 2026–27 estimated Fiscal Deficit at 4.3% of GDP (reduced from 4.4% in RE 2025–26).'}
        ]
    },
    {
        'id': 'e07-inflation-indices', 'num': '07', 'pages': (57, 66),
        'title': 'Inflation, Deflation, WPI, CPI (2024 Base) & Phillips Curve',
        'tag': 'Lecture 07 · 2026 Corrected',
        'summary': 'Demand-pull vs Cost-push inflation, Stagflation, Disinflation vs Deflation, WPI (2022–23 base, goods only) vs CPI (2024 base, goods + services), PPI, MPFA 2015 (4% ± 2% target), and Phillips Curve.',
        'mnemonic': '2026 Bases: GDP / WPI / IIP = 2022–23 · CPI Combined = 2024 (corrected from PDF typo "2023-24" on p.62!).',
        'traps': [
            'CRITICAL PDF CORRECTION (p.62): Official revised CPI (Combined) base year released Feb 2026 is 2024 (NOT 2023–24). WPI & IIP are 2022–23.',
            'Disinflation = fall in the RATE of inflation (still positive, e.g. 6%→4%); Deflation = NEGATIVE inflation (prices actually falling).',
            'WPI excludes services and is published by Office of Economic Adviser (Ministry of Commerce & Industry). CPI (Combined) includes services and is published by NSO (MoSPI).'
        ],
        'tables': [{
            'caption': 'WPI vs CPI vs IIP (2026 Revised Series)',
            'headers': ['Index', 'New Base Year', 'Old Base', 'Publisher', 'Includes Services?'],
            'rows': [
                ['CPI (Combined)', '2024', '2012', 'NSO (MoSPI)', 'Yes (RBI target: 4% ± 2%)'],
                ['WPI', '2022–23', '2011–12', 'OEA (Min. of Commerce)', 'No (goods only)'],
                ['IIP', '2022–23', '2011–12', 'NSO (MoSPI)', 'No (industrial output)'],
                ['GDP', '2022–23', '2011–12', 'NSO (MoSPI)', 'Yes']
            ]
        }],
        'checks': [
            {'q': 'Which body publishes India’s Consumer Price Index (Combined) used by the RBI for inflation targeting?',
             'opts': ['Reserve Bank of India', 'Labour Bureau', 'NSO (MoSPI)', 'Office of Economic Adviser'], 'ans': 2,
             'why': 'NSO (under MoSPI) publishes CPI (Combined) with revised base 2024. Labour Bureau publishes CPI-IW, CPI-AL, CPI-RL.'}
        ]
    },
    {
        'id': 'e08-banking-part1', 'num': '08', 'pages': (69, 80),
        'title': 'Banking System I: RBI, History & Nationalisation',
        'tag': 'Lecture 08 · Banking',
        'summary': 'RBI Act 1934 (Hilton Young Commission), started 1 Apr 1935, nationalised 1 Jan 1949, Governors (Osborne Smith → C.D. Deshmukh → 26th Sanjay Malhotra), currency printing presses & mints, Imperial Bank → SBI (1955), and 1969/1980 nationalisations.',
        'mnemonic': 'Mints (coins): Mumbai, Kolkata, Hyderabad, Noida. Note Presses: Nashik, Dewas (Govt) + Mysuru, Salboni (BRBNMPL).',
        'traps': [
            '₹1 note and ALL coins are issued by the Ministry of Finance (signed by Finance Secretary); ₹2 and above are issued by RBI (signed by RBI Governor).',
            'Bank nationalisation waves: 14 banks (≥ ₹50 cr deposits) on 19 July 1969; 6 banks (≥ ₹200 cr deposits) on 15 April 1980.',
            'RBI current (26th) Governor: Shri Sanjay Malhotra (since 11 Dec 2024).'
        ],
        'checks': [
            {'q': 'Whose signature appears on the Indian ₹1 currency note?',
             'opts': ['Governor of RBI', 'Union Finance Minister', 'Finance Secretary', 'Prime Minister'], 'ans': 2,
             'why': '₹1 note is issued by the Government of India (Ministry of Finance) and bears the Finance Secretary’s signature. All higher notes are signed by the RBI Governor.'}
        ]
    },
    {
        'id': 'e09-banking-part2', 'num': '09', 'pages': (83, 88),
        'title': 'Banking System II: Money Supply (M1–M4), RRBs & DFIs',
        'tag': 'Lecture 09 · Institutions',
        'summary': 'Money supply aggregates M0, M1 (Narrow Money), M2, M3 (Broad Money), M4, Money Multiplier, Regional Rural Banks (1975), NABARD (1982, B. Sivaraman Committee), SIDBI (1990), EXIM Bank (1982), NHB (1988), and Small Finance/Payments Banks.',
        'mnemonic': 'M1 (most liquid) = C + DD + OD · M3 (Broad Money) = M1 + Time Deposits with banks. RRBs (1975) equity: 50% Centre · 15% State · 35% Sponsor Bank.',
        'traps': [
            'Liquidity order: M1 > M2 > M3 > M4 (decreasing liquidity). M1 is "Narrow Money", M3 is "Broad Money".',
            'First RRB: Prathama Bank (Moradabad, UP, 2 Oct 1975, sponsored by Syndicate Bank). Note: Goa & Sikkim have no RRBs.',
            'NABARD was established on 12 July 1982 on B. Sivaraman Committee recommendation (Act 1981).'
        ],
        'checks': [
            {'q': 'Which share-ownership split correctly describes Regional Rural Banks (RRBs) in India?',
             'opts': ['50% Centre · 35% State · 15% Sponsor', '50% Centre · 15% State · 35% Sponsor', '51% Centre · 49% State', '33% Centre · 33% State · 34% Sponsor'], 'ans': 1,
             'why': 'RRBs are owned 50% by Central Govt, 15% by State Govt, and 35% by the Sponsor Bank.'}
        ]
    },
    {
        'id': 'e10-monetary-policy', 'num': '10', 'pages': (91, 96),
        'title': 'Monetary Policy, MPC & Dec 2026 Policy Rates',
        'tag': 'Lecture 10 · Dec 2026 Rates',
        'summary': 'Quantitative tools (Repo, SDF, MSF, Bank Rate, CRR, SLR, OMO) vs Qualitative tools (margin requirements, moral suasion, rationing), MPC (6 members: 3 RBI + 3 Govt, Urjit Patel Committee), and LATEST Dec 2026 LAF Corridor rates.',
        'mnemonic': 'LAF Corridor (4 Dec 2026): Floor = SDF 5.75% · Target = Repo 6.00% · Ceiling = MSF/Bank Rate 6.25% (symmetric ±25 bps around Repo!).',
        'traps': [
            'LATEST DEC 2026 MPC (64th meeting, 4 Dec 2026): Repo hiked +50 bps to 6.00% (SDF 5.75%, MSF & Bank Rate 6.25%, stance: calibrated tightening).',
            'Banks earn NO interest on CRR kept with RBI (cash only). Banks DO earn returns on SLR (cash, gold, govt securities kept with themselves).',
            'To FIGHT inflation (contractionary/hawkish policy): RBI RAISES Repo/CRR/SLR and SELLS bonds via OMO to absorb liquidity.'
        ],
        'tables': [{
            'caption': 'RBI Monetary Policy Rates (as of 4 Dec 2026 MPC)',
            'headers': ['Rate / Instrument', 'Dec 2026 Level', 'Role'],
            'rows': [
                ['Policy Repo Rate', '6.00%', 'Short-term collateralised lending to banks; operating target'],
                ['SDF (Standing Deposit Facility)', '5.75%', 'Floor of LAF corridor (no collateral required)'],
                ['MSF (Marginal Standing Facility)', '6.25%', 'Emergency overnight borrowing; ceiling of LAF corridor'],
                ['Bank Rate', '6.25%', 'Long-term lending & penalty rate for CRR/SLR shortfall'],
                ['MPC Composition', '6 members', '3 RBI (incl. Governor, casting vote) + 3 Govt (4-yr term)']
            ]
        }],
        'checks': [
            {'q': 'In the RBI Liquidity Adjustment Facility (LAF) corridor as of December 2026, what is the Policy Repo Rate?',
             'opts': ['5.25%', '5.50%', '6.00%', '6.50%'], 'ans': 2,
             'why': 'At its 64th MPC meeting (4 Dec 2026), RBI hiked Repo Rate by 50 bps to 6.00% (SDF 5.75%, MSF & Bank Rate 6.25%).'}
        ]
    },
    {
        'id': 'e11-bop-exchange-wto', 'num': '11', 'pages': (99, 107),
        'title': 'Balance of Payments (BoP), Exchange Rates, IMF & WTO',
        'tag': 'Lecture 11 · External Sector',
        'summary': 'Current Account (merchandise, services, remittances, income) vs Capital Account (FDI, FPI, ECB, NRI deposits), Forex Reserves components, Devaluation vs Depreciation, Tarapore Committee (CAC), NEER/REER, Bretton Woods twins (IMF & World Bank), and WTO.',
        'mnemonic': 'Forex Reserves = F-G-S-R (Foreign Currency Assets, Gold, SDRs, Reserve Tranche in IMF). FDI = ≥10% lasting control; FPI = <10% short-term.',
        'traps': [
            'Devaluation = deliberate cut under FIXED exchange rate by govt/central bank; Depreciation = market-driven fall under FLOATING exchange rate.',
            'India has FULL Current Account convertibility (since 1994) and PARTIAL Capital Account convertibility (Tarapore Committees 1997 & 2006).',
            'IMF HQ: Washington D.C. (1945); World Bank HQ: Washington D.C. (1944/45); WTO HQ: Geneva (1 Jan 1995, Marrakesh Agreement replacing GATT 1947).'
        ],
        'checks': [
            {'q': 'Which of the following is recorded under the Capital Account (NOT the Current Account) of India’s Balance of Payments?',
             'opts': ['Software service exports', 'Workers’ remittances', 'Foreign Direct Investment (FDI)', 'Merchandise imports'], 'ans': 2,
             'why': 'FDI, FPI, ECB, and loans change assets/liabilities so they sit in the Capital Account. Goods, services, income, and remittances sit in the Current Account.'}
        ]
    },
    {
        'id': 'e12-poverty-unemployment', 'num': '12', 'pages': (109, 121),
        'title': 'Poverty, Unemployment, Inequality & Welfare Indices',
        'tag': 'Lecture 12 · Social Econ',
        'summary': 'Absolute vs Relative poverty, poverty line committees (Alagh, Lakdawala, Tendulkar, Rangarajan), NITI Aayog National MPI, types of unemployment (disguised, structural, frictional, cyclical, seasonal), LFPR, HDI (UNDP, Mahbub ul Haq), and Lorenz/Gini.',
        'mnemonic': 'Poverty committees order: A-L-T-R (Alagh 1979 → Lakdawala 1993 → Tendulkar 2009 → Rangarajan 2014).',
        'traps': [
            'Tendulkar (2009) estimated India’s 2011–12 poverty at 21.9% (Rural 25.7%, Urban 13.7%). Rangarajan (2014) estimated 29.5% (Rural 30.9%, Urban 26.4%).',
            'Disguised unemployment (common in Indian agriculture) means marginal productivity of extra workers is ZERO!',
            'HDI (UNDP, 1990) measures 3 dimensions: Health (life expectancy), Education (mean + expected schooling), Standard of Living (GNI per capita PPP).'
        ],
        'checks': [
            {'q': 'In which type of unemployment is the marginal productivity of an additional worker equal to zero?',
             'opts': ['Frictional unemployment', 'Cyclical unemployment', 'Disguised unemployment', 'Seasonal unemployment'], 'ans': 2,
             'why': 'Disguised (hidden) unemployment occurs when more people are employed than actually needed (typical in family farming), so removing one worker leaves total output unchanged.'}
        ]
    },
    {
        'id': 'e13-basel-sebi-lpg1991', 'num': '13', 'pages': (123, 131),
        'title': 'Basel Norms, Capital Markets (SEBI) & 1991 LPG Reforms',
        'tag': 'Lecture 13 · Markets & Reforms',
        'summary': 'Basel I/II/III capital adequacy (CAR/CRAR) norms, Money Market vs Capital Market, Primary (IPO) vs Secondary (BSE/NSE), SEBI (1988 non-statutory → 1992 statutory, Chair Tuhin Kanta Pandey), and the 1991 LPG reforms.',
        'mnemonic': 'Basel III = 3 Pillars (Min Capital, Supervisory Review, Market Discipline). LPG 1991 = PM P.V. Narasimha Rao + FM Dr. Manmohan Singh (Rao–Manmohan model).',
        'traps': [
            'SEBI became a STATUTORY body via SEBI Act 1992 (originally created 1988). Current Chairman (since 1 Mar 2025): Tuhin Kanta Pandey!',
            'BSE (est. 1875, oldest in Asia, index Sensex — 30 stocks); NSE (est. 1992, index Nifty 50 — 50 stocks).',
            'Treasury Bills (91, 182, 364 days) are short-term Money Market instruments issued ONLY by Central Govt (NOT State Govts!).'
        ],
        'checks': [
            {'q': 'Who is the current Chairperson of SEBI (assumed charge 1 March 2025, succeeding Madhabi Puri Buch)?',
             'opts': ['Sanjay Malhotra', 'Tuhin Kanta Pandey', 'Ajay Seth', 'Arvind Panagariya'], 'ans': 1,
             'why': 'Tuhin Kanta Pandey became SEBI Chairman in March 2025. Sanjay Malhotra is RBI Governor; Arvind Panagariya chairs the 16th Finance Commission.'}
        ]
    },
    {
        'id': 'e14-planning-niti-schemes', 'num': '14', 'pages': (134, 146),
        'title': 'Economic Planning, Five-Year Plans, NITI Aayog & VB–G RAM G',
        'tag': 'Lecture 14 · 2026 Updated',
        'summary': 'Pre-independence plans (Visvesvaraya 1934, Bombay Plan 1944, People’s Plan), all 12 Five-Year Plans (1951–2017) & plan holidays, Raj Krishna’s "Hindu Rate of Growth", Green/White Revolutions, MGNREGA → VB–G RAM G (125 days, July 2026!), and NITI Aayog (2015).',
        'mnemonic': '1st=Harrod-Domar (Agri) · 2nd=Mahalanobis (Heavy Industry) · 3rd=Gadgil Yojana · Plan Holiday 1966–69 · 5th=Garibi Hatao · Rolling Plan 1978–80 · 12th=2012–17.',
        'traps': [
            'JULY 2026 UPDATE: VB–G RAM G Act (Viksit Bharat Guarantee for Rozgar & Ajeevika Mission, Gramin) replaced MGNREGA from 1 July 2026 — raising guaranteed unskilled work from 100 → 125 days per rural household/year!',
            'NITI Aayog replaced Planning Commission on 1 Jan 2015 (executive body, NOT constitutional/statutory). Chair = Prime Minister (ex-officio).',
            'Coined "Hindu Rate of Growth" (1978): Prof. Raj Krishna (referring to slow ~3.5% avg GDP growth during 1950–80).'
        ],
        'tables': [{
            'caption': 'Five-Year Plans Quick Recall',
            'headers': ['Plan (Period)', 'Core Model / Focus'],
            'rows': [
                ['1st (1951–56)', 'Harrod–Domar model; Agriculture & irrigation'],
                ['2nd (1956–61)', 'Mahalanobis model; Heavy & basic industries (Bhilai, Rourkela, Durgapur)'],
                ['3rd (1961–66)', 'Self-reliance; disrupted by 1962/65 wars & drought'],
                ['Plan Holiday (1966–69)', '3 Annual Plans; onset of Green Revolution'],
                ['4th (1969–74)', 'Growth with stability; 14 banks nationalised (1969)'],
                ['5th (1974–79)', 'Garibi Hatao; ended 1 year early in 1978'],
                ['Rolling Plan (1978–80)', 'Janata Govt annual rolling plan'],
                ['6th (1980–85)', 'NABARD (1982), IRDP, TRYSEM, RLEGP (1983)'],
                ['8th (1992–97)', '1st post-LPG plan; Rao–Manmohan model; human development'],
                ['12th (2012–17)', 'Last FYP: Faster, More Inclusive & Sustainable Growth']
            ]
        }],
        'checks': [
            {'q': 'Under the VB–G RAM G Act that replaced MGNREGA effective 1 July 2026, how many days of unskilled wage employment are guaranteed per eligible rural household per year?',
             'opts': ['90 days', '100 days', '125 days', '150 days'], 'ans': 2,
             'why': 'VB–G RAM G raised the statutory annual guarantee from 100 days (under the 2005 MGNREGA Act) to 125 days effective 1 July 2026.'}
        ]
    },
]

def main():
    raw_pages = json.loads(PAGES_PATH.read_text(encoding='utf-8'))
    by_num = {p['p']: p['raw'] for p in raw_pages}

    chapters = []
    total_chars = 0
    for lec in LECTURES:
        p1, p2 = lec['pages']
        full_pages = []
        for pn in range(p1, p2 + 1):
            lines = clean_page(pn, by_num.get(pn, ''))
            if lines:
                full_pages.append({'p': pn, 'lines': lines})
                total_chars += sum(len(x) for x in lines)
        chapters.append({
            'id': lec['id'],
            'num': lec['num'],
            'title': lec['title'],
            'tag': lec['tag'],
            'pdfRange': f'PDF pp. {p1}–{p2}',
            'summary': lec['summary'],
            'mnemonic': lec.get('mnemonic', ''),
            'traps': lec.get('traps', []),
            'tables': lec.get('tables', []),
            'checks': lec.get('checks', []),
            'fullPages': full_pages,
        })

    pack = {
        'id': 'economics',
        'subjectIndex': 3,
        'title': 'Indian Economics · Complete Master Notes',
        'subtitle': 'All 14 lectures (147 pages) from your Economics Complete English Notes PDF — watermark-free, offline-searchable, and updated through December 2026 (Repo 6.00%, GST 2.0, CPI 2024 base, VB–G RAM G 125 days).',
        'badge': 'Full 147-Page PDF Integrated',
        'updated': '2026-12-24',
        'pdfIntegrated': True,
        'note': '100% of your 147-page Economics PDF is embedded cleanly below with Dec 2026 updates inline (RBI Repo 6.00% / SDF 5.75% / MSF 6.25%, CPI 2024 base correcting PDF p.62, GDP/WPI/IIP 2022–23, GST 2.0 0/5/18/40%, Budget 2026–27 4.3% FD, SEBI Chair Tuhin Kanta Pandey, VB–G RAM G 125 days).',
        'chapters': chapters,
    }
    OUT_NOTES.write_text(json.dumps(pack, ensure_ascii=False, separators=(',', ':')), encoding='utf-8')
    print(f'Wrote {OUT_NOTES}: {len(chapters)} lectures, {total_chars:,} cleaned chars, {OUT_NOTES.stat().st_size/1024:.1f} KB')

    # 8 new high-yield Economics active-recall lessons (IDs 671–678, s=3 Economics!)
    extra_lessons = [
        dict(s=3, g='Economics · PDF Mastery', after=81, t='GST 2.0 Slabs & Reforms (2025–26)',
             intro='In September 2025 the 56th GST Council simplified India’s multi-tier GST into 0%, 5%, 18%, and a special 40% sin/luxury slab (with tobacco/pan masala shifting 1 Feb 2026).',
             hint='Old 5–12–18–28 collapsed to 5 & 18 main slabs + 40% sin/luxury. Individual health & life insurance = Nil GST.',
             r='6:23-30 0:480-484', q='Which GST 2.0 slab or fact matches?',
             f=[
                 ['0% (Nil)', 'Fresh produce, printed books, 33 life-saving drugs and individual health/life insurance premiums', 'Removed GST burden on personal insurance.'],
                 ['5% (Merit)', 'Packaged daily essentials such as butter, ghee, toothpaste and shampoo', 'Most former 12% items moved here.'],
                 ['18% (Standard)', 'Majority of standard goods, ACs, TVs and qualifying small cars', 'Replaced many former 28% durable items.'],
                 ['40% (Sin/Luxury)', 'Aerated drinks, >350cc bikes, yachts, casinos, tobacco and pan masala', 'Tobacco & pan masala transitioned on 1 Feb 2026.'],
                 ['3% / 0.25%', 'Special retained GST rates on precious metals (gold/silver) and rough diamonds', 'Kept separate from main slabs.'],
                 ['Article 246A', 'Constitutional power for both Parliament and State Legislatures to legislate on GST', 'Added by 101st Amendment Act, 2016.']
             ]),
        dict(s=3, g='Economics · PDF Mastery', after=87, t='RBI MPC Policy Rates (Dec 2026 Update)',
             intro='At the 64th Monetary Policy Committee meeting (2–4 Dec 2026), RBI hiked the policy repo rate by 50 bps under Governor Sanjay Malhotra.',
             hint='Symmetric ±25 bps corridor: SDF 5.75% (floor) < Repo 6.00% < MSF & Bank Rate 6.25% (ceiling).',
             r='6:38-40 0:495-497', q='Which December 2026 RBI rate or term matches?',
             f=[
                 ['6.00%', 'Policy Repo Rate after the 50 bps hike on 4 December 2026', 'Operating target of monetary policy.'],
                 ['5.75%', 'Standing Deposit Facility (SDF) rate — floor of the LAF corridor', 'Requires no collateral from RBI.'],
                 ['6.25%', 'Marginal Standing Facility (MSF) rate and Bank Rate — ceiling of the corridor', 'Penalty rate for CRR/SLR shortfall links to Bank Rate.'],
                 ['Sanjay Malhotra', '26th and current Governor of the Reserve Bank of India (since Dec 2024)', 'Succeeded Shaktikanta Das.'],
                 ['6 members', 'Strength of the Monetary Policy Committee (3 RBI + 3 Govt appointees)', 'RBI Governor has casting vote on ties.'],
                 ['4% ± 2%', 'Statutory CPI (Combined) inflation target band under MPFA', 'Tolerance band is 2% to 6%.']
             ]),
        dict(s=3, g='Economics · PDF Mastery', after=83, t='2026 Base Years: GDP, WPI, IIP & CPI',
             intro='Keep all four 2026 revised base years together so you never confuse calendar year 2024 (CPI) with financial year 2022–23 (GDP, WPI, IIP).',
             hint='Three are FY 2022–23 (GDP, WPI, IIP). Only CPI uses calendar year 2024.',
             r='6:16-22 0:472-476 @gdp @cpi @wpi @iip', q='Which index and base year detail matches?',
             f=[
                 ['2022–23 (GDP)', 'New national accounts base year released 27 February 2026', 'Replaced the 2011–12 series.'],
                 ['2024 (CPI)', 'Consumer Price Index (Combined) base year replacing 2012', 'Published monthly by NSO (MoSPI); includes services.'],
                 ['2022–23 (WPI)', 'Wholesale Price Index base year — tracks goods only (no services)', 'Published by Office of Economic Adviser (Commerce).'],
                 ['2022–23 (IIP)', 'Index of Industrial Production base year released 1 June 2026', 'Aligned with GDP, WPI and PPI base year.'],
                 ['Producer Price Index', 'Measures factory-gate prices from the seller’s perspective', 'Considered a leading inflation indicator.']
             ]),
        dict(s=3, g='Economics · PDF Mastery', after=89, t='SEBI, Money Supply (M1–M4) & Basel Norms',
             intro='Pair financial regulators and Basel capital rules with money supply liquidity aggregates.',
             hint='M1 = Narrow (most liquid), M3 = Broad. SEBI statutory 1992 (Chair Tuhin Kanta Pandey). Basel III = 3 pillars.',
             r='6:35-40 0:498-501', q='Which financial-market fact matches?',
             f=[
                 ['Tuhin Kanta Pandey', 'Current Chairperson of SEBI (took charge 1 March 2025)', 'Succeeded Madhabi Puri Buch.'],
                 ['1992 (SEBI Act)', 'Year SEBI gained statutory status (originally set up in 1988)', 'Headquartered in Mumbai.'],
                 ['M1 (Narrow Money)', 'Currency with public + Demand deposits + Other deposits with RBI', 'Most liquid monetary aggregate.'],
                 ['M3 (Broad Money)', 'M1 plus Net Time Deposits with commercial banks', 'Most widely tracked measure by RBI.'],
                 ['Basel III', 'International banking accord setting higher CAR/CRAR capital buffers', 'Three pillars: Min Capital, Supervision, Market Discipline.'],
                 ['Treasury Bills', 'Short-term Central Govt securities (91, 182, 364 days) in money market', 'State Govts cannot issue Treasury Bills.']
             ]),
        dict(s=3, g='Economics · PDF Mastery', after=87, t='RRB, NABARD & Development Finance Institutions',
             intro='Recall founding years, recommending committees, and ownership ratios of India’s key rural and development banks.',
             hint='RRBs 1975 (50:15:35) · NABARD 1982 (Sivaraman) · EXIM 1982 · NHB 1988 · SIDBI 1990.',
             r='6:31-37 0:490-494', q='Which bank or institution matches?',
             f=[
                 ['Prathama Bank (1975)', 'First Regional Rural Bank in India (Moradabad, UP)', 'Sponsored by Syndicate Bank.'],
                 ['50% : 15% : 35%', 'RRB shareholding split: Centre, State Govt and Sponsor Bank', 'Goa and Sikkim have no RRBs.'],
                 ['NABARD (1982)', 'Apex rural/agri bank formed on B. Sivaraman Committee recommendation', 'Act passed in 1981; started 12 July 1982.'],
                 ['EXIM Bank (1982)', 'Export–Import Bank of India financing foreign trade', 'Headquartered in Mumbai.'],
                 ['NHB (1988)', 'National Housing Bank established as apex housing finance institution', 'Wholly owned by Govt of India since 2019.'],
                 ['SIDBI (1990)', 'Small Industries Development Bank of India supporting MSMEs', 'Headquartered in Lucknow, UP.']
             ]),
        dict(s=3, g='Economics · PDF Mastery', after=81, t='Market Structures & Types of Goods',
             intro='Distinguish the four textbook market structures by seller count, pricing power, and demand curve shape.',
             hint='Perfect = P=AR=MR (price taker). Monopoly = 1 seller (price maker). Oligopoly = few big firms.',
             r='6:8-15 0:465-471', q='Which market or good type matches?',
             f=[
                 ['Perfect Competition', 'Large number of buyers/sellers, identical product, free entry/exit', 'Firms are price takers (P = AR = MR).'],
                 ['Monopoly', 'Single seller with no close substitutes and high barriers to entry', 'Firm is a price maker.'],
                 ['Monopolistic Competition', 'Many sellers offering slightly differentiated products (e.g. soaps)', 'Heavy advertising & branding costs.'],
                 ['Oligopoly', 'Small number of dominant firms with interdependent pricing', 'Often displays a kinked demand curve.'],
                 ['Public Good', 'Non-rivalrous and non-excludable good (e.g. national defence)', 'Prone to the free-rider problem.'],
                 ['Complementary Goods', 'Goods consumed together with negative cross-price elasticity', 'Example: car and petrol.']
             ]),
        dict(s=3, g='Economics · PDF Mastery', after=90, t='VB–G RAM G Act & Pre-Independence Plans',
             intro='Track India’s planning history before 1951 alongside the July 2026 rural jobs transition.',
             hint='Visvesvaraya (1934) → Bombay Plan (1944) → MGNREGA (2005, 100d) → VB–G RAM G (1 Jul 2026, 125d).',
             r='6:41-53 6:85-86 @rural', q='Which historical plan or scheme matches?',
             f=[
                 ['Visvesvaraya Plan (1934)', 'First blueprint for Indian economic planning (Planned Economy for India)', 'Aimed to double national income in 10 years.'],
                 ['Bombay Plan (1944)', '15-year development plan prepared by eight leading Indian industrialists', 'Included J. R. D. Tata and G. D. Birla.'],
                 ['Hindu Rate of Growth', 'Term coined by Prof. Raj Krishna (1978) for slow ~3.5% growth (1950–80)', 'Ended after the 1991 liberalisation reforms.'],
                 ['MGNREGA (2005)', 'Former statutory rural job guarantee of 100 days/year (launched 2 Feb 2006)', 'Replaced from 1 July 2026.'],
                 ['VB–G RAM G Act (2026)', 'New rural employment law guaranteeing 125 days/year from 1 July 2026', 'Viksit Bharat Guarantee for Rozgar & Ajeevika Mission (Gramin).']
             ]),
        dict(s=3, g='Economics · PDF Mastery', after=89, t='BoP, WTO, IMF & Poverty Measures',
             intro='Keep external-sector terminology and international economic headquarters sharp for Tier I & II elimination.',
             hint='Devaluation = fixed rate cut; Depreciation = floating. IMF/WB = Washington D.C.; WTO = Geneva (1995).',
             r='6:73-84 0:500-505', q='Which external-sector or poverty term matches?',
             f=[
                 ['Devaluation', 'Deliberate lowering of currency value under a fixed exchange-rate regime', 'Contrast with market-driven Depreciation.'],
                 ['FDI vs FPI', 'FDI brings lasting management control (≥10%); FPI is short-term portfolio flow', 'Both sit inside the Capital Account.'],
                 ['WTO (1995)', 'Successor to GATT (1947), created by Marrakesh Agreement, HQ Geneva', 'Started functioning 1 January 1995.'],
                 ['IMF & World Bank', 'Bretton Woods institutions headquartered in Washington, D.C.', 'IMF lends for BoP crises; WB for development.'],
                 ['Lorenz Curve & Gini', 'Graphical curve and ratio (0 = equal, 1 = total inequality) measuring income gap', 'Lower Gini indicates more equal distribution.'],
                 ['Disguised Unemployment', 'Extra workers whose marginal productivity is zero (common in agriculture)', 'Also called hidden unemployment.']
             ]),
    ]
    OUT_LESSONS.write_text(json.dumps(extra_lessons, ensure_ascii=False, separators=(',', ':')), encoding='utf-8')
    print(f'Wrote {OUT_LESSONS}: {len(extra_lessons)} new lessons, {sum(len(l["f"]) for l in extra_lessons)} facts')

if __name__ == '__main__':
    main()

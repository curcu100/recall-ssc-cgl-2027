"""Subject-wise deep polish for Indian Economics (v6.2.0).

Verified directly against the original 147-page PDF (economics_complete_english_notes.pdf).
- Restores ALL missing image-based graphs/infographics via 10 inline SVG page diagrams (pg['diagrams']).
- Converts key matrices, formulas & schedules into clean structured tables (Chai/Samosa, Factors of Production/Payment,
  2x2 Goods Matrix, EPI 4 Pillars, Global MPI 10 Indicators, FI-Index 3-column summary, Pre/Post-Independence Poverty).
- Removes ALL stray PDF lecture-badge numbers (1, 2, 3, 6, 7, 10, 11, 12), stray '0'/'A'/'FC' fragments, '💡' emoji,
  spammy 'Extradition Solicitors' text, and 'correcting PDF misprint' meta-notes.
- Fixes broken fractions (e_d = 15%÷5% = 3, AFC/AVC, GDP Deflator, Multiplier = 1÷(1-c), Gini = A÷(A+B), HCR),
  lost arrows (Price ↑ → Supply ↑), '10 Health indicators' → '10 indicators', scrambled heading order (p.21, 110, 111, 131, 138),
  and updates RBI FI-Index (70.0 Mar 2026) & IMF quota/voting share (8th largest, 2.75% / 2.63%).
- Idempotent.
"""
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
ECO_PATH = ROOT / 'deep_notes' / 'economics.json'


def T(caption, headers, rows):
    return {'caption': caption, 'headers': headers, 'rows': rows}


def set_page(eco, p_num, lines, tables, diagrams=None):
    for ch in eco['chapters']:
        for pg in ch['fullPages']:
            if pg['p'] == p_num:
                pg['lines'] = lines
                pg['tables'] = tables
                if diagrams:
                    pg['diagrams'] = diagrams
                else:
                    pg.pop('diagrams', None)
                return True
    raise ValueError(f'Economics page {p_num} not found!')


def get_page(eco, p_num):
    for ch in eco['chapters']:
        for pg in ch['fullPages']:
            if pg['p'] == p_num:
                return pg
    raise ValueError(f'Economics page {p_num} not found!')


def main():
    eco = json.loads(ECO_PATH.read_text(encoding='utf-8'))

    # p.4 — Marshall vs Keynes + Excludability vs Rivalry + Goods Matrix (Excludable half)
    set_page(eco, 4, [
        '• Classification of Goods: Goods are classified using two criteria — Excludability (paid/restricted?) and Rivalry (limited supply?).',
    ], [
        T('Founders — Microeconomics vs Macroeconomics', ['Economist', 'Title & Key Book', 'Core Contributions'], [
            ['Alfred Marshall', 'Father of Microeconomics · Principles of Economics (1890)', 'Modern demand & supply, price elasticity, consumer surplus, partial equilibrium'],
            ['John Maynard Keynes', 'Father of Macroeconomics · General Theory (1936)', 'Challenged laissez-faire; govt intervention manages “animal spirits” via fiscal spending'],
        ]),
        T('Two Criteria for Classifying Goods', ['Criterion', 'Yes', 'No'], [
            ['Excludability (can non-payers be blocked?)', 'Excludable: must pay (e.g., movie ticket)', 'Non-Excludable: free to all (e.g., air, free YouTube)'],
            ['Rivalry (does one’s use reduce supply?)', 'Rivalrous: limited (e.g., apple, limited-edition car)', 'Non-Rivalrous: shareable (e.g., sunset, breathing air)'],
        ]),
        T('Goods Matrix — Excludable Half (see p.5 for Non-Excludable)', ['Good Type', 'Properties', 'Examples'], [
            ['Private Goods', 'Excludable & Rivalrous (paid, finite)', 'Food, clothing, cars, paid parking spaces'],
            ['Club Goods', 'Excludable & Non-Rivalrous (paid, shareable)', 'Cinemas, private parks, Netflix subscription'],
        ]),
    ])

    # p.5 — Complete Goods Matrix (Non-Excludable half) + 3 Sectors of Economy
    set_page(eco, 5, [
        '• Opportunity Cost: Value of the next best alternative given up (natural resources like sunlight often have zero opportunity cost for the consumer).',
        '• Free Rider Problem: Challenge with Public Goods where people benefit without paying (e.g., street lights without paying taxes).',
    ], [
        T('Goods Matrix — Non-Excludable Half', ['Good Type', 'Properties', 'Examples'], [
            ['Common Pool Resources', 'Non-Excludable & Rivalrous (free, prone to depletion)', 'Ocean fish stocks, forest timber, coal'],
            ['Public Goods', 'Non-Excludable & Non-Rivalrous (free, non-depleting)', 'National defence, air, street lights, free-to-air TV'],
        ]),
        T('Three Sectors of Economy (by Nature of Activity)', ['Sector', 'Activity Focus', 'PDF Examples'], [
            ['1. Primary', 'Extraction & natural resources', 'Agriculture, mining, fishing, livestock, forestry'],
            ['2. Secondary', 'Manufacturing & utilities', 'Construction, manufacturing, water supply, solar power, electricity'],
            ['3. Tertiary', 'Services & distribution', 'Healthcare, trade & logistics, communications, banking, transport'],
        ]),
    ])

    # p.13 — Law of DMU + Point A/B + Chai & Samosa Indifference Curve Table & SVG!
    set_page(eco, 13, [
        '• Law of Diminishing Marginal Utility (DMU): Additional satisfaction (utility) from each extra unit gradually drops (other factors constant). Example: 1st Golgappa gives immense joy; by the 10th, marginal utility falls sharply.',
        '• Indifference Curve (IC): Shows combinations of two goods giving EQUAL satisfaction (e.g., Point A: 1 food + 12 clothing vs Point B: 2 food + 6 clothing lie on the same IC).',
        '• Graph Properties: Convex to origin (rectangular hyperbola) · Slope = MRS = Δ Sacrifice ÷ Δ Gain · Two ICs NEVER intersect.',
    ], [
        T('“Chai & Samosa” Indifference Curve Schedule (Diminishing MRS)', ['Combo', 'Chai (cups)', 'Samosas', 'Samosas Sacrificed (MRS)'], [
            ['A', '1', '12', '— (Starting point)'],
            ['B', '2', '6', '6 Samosas given up for 2nd Chai'],
            ['C', '3', '4', '2 Samosas given up for 3rd Chai'],
            ['D', '4', '3', '1 Samosa given up for 4th Chai'],
        ]),
    ], ['pg_e13_indifference'])

    # p.15 — Movement vs Shift + Demand Exceptions + Hicks & Allen + clean AD spacing
    set_page(eco, 15, [
        '• Price Effect = Substitution Effect + Income Effect (introduced in English economics by John Hicks & R. G. D. Allen, 1934).',
        '• Ex Ante (Expected) Aggregate Demand: Intended spending during a period → AD = C (intended consumption) + I (intended investment).',
        '• Equilibrium Condition: AD = AS (if AD > AS → producers raise output; if AD < AS → inventory builds up, producers cut output).',
    ], [
        T('Movement Along vs Shift in Demand Curve', ['Type', 'Trigger', 'Direction / Meaning'], [
            ['Movement Along Curve', 'Change in price of the product itself', 'Extension (price ↓) or Contraction (price ↑)'],
            ['Rightward Shift', 'Non-price factors (income, tastes, related goods)', 'Increase in demand at same price'],
            ['Leftward Shift', 'Non-price factors (income, tastes, related goods)', 'Decrease in demand at same price'],
        ]),
        T('Exceptions to the Law of Demand', ['Type', 'Characteristics', 'Examples'], [
            ['Giffen Goods', 'Low-income, non-luxury essentials — demand rises as price rises', 'Coarse bread, rice / bajra (inferior staples)'],
            ['Veblen Goods', 'Luxury status goods (Snob effect) — higher price boosts appeal', 'iPhone, Mercedes, designer luxury'],
        ]),
    ])

    # p.16 — Fix arrows (Price ↑ → Supply ↑), broken fraction (15% ÷ 5% = 3), + 3-panel SVG!
    set_page(eco, 16, [
        '• Supply: Quantity producers are willing & able to sell at a given price in a period. Direct relation: Price ↑ → Supply ↑ (profit motive).',
        '• Market Equilibrium: Point where Demand Curve intersects Supply Curve (Qd = Qs) — sets Equilibrium (Market Clearing) Price & Quantity.',
        '• Price Elasticity of Demand (e_d): % change in quantity demanded ÷ % change in price.',
        '• Worked Example: Luxury sports car price drops 5% and quantity demanded rises 15% → e_d = 15% ÷ 5% = 3 (Elastic, since e_d > 1).',
        '• Perfectly Elastic Demand (e = ∞): Tiny price rise drops demand to 0; tiny price fall drives demand to ∞ (horizontal curve; textbook example: gold/perfect substitutes).',
    ], [
        T('Demand Elasticity & Supply Summary', ['Concept', 'Formula / Condition', 'Curve Shape'], [
            ['Supply Law', 'Price ↑ → Supply ↑', 'Positive / upward-sloping'],
            ['Equilibrium', 'Qd = Qs', 'Intersection of D & S curves'],
            ['Price Elasticity (e_d)', '%ΔQd ÷ %ΔP (15% ÷ 5% = 3)', 'e_d > 1 = Elastic'],
            ['Perfectly Elastic', 'e = ∞', 'Horizontal straight line'],
        ]),
    ], ['pg_e16_curves'])

    # p.21 — Move MICROECONOMICS PART-2 to top + Substitute vs Complementary + MP/MC/MR + 3-panel SVG!
    set_page(eco, 21, [
        'MICROECONOMICS PART-2',
        '• Cross-Price Elasticity of Demand: Measures how a price change in one good affects demand for another (e.g., if Pepsi price rises 10% and Coke demand rises 5%, cross-price elasticity = +0.5 → Substitutes).',
    ], [
        T('Substitute Goods vs Complementary Goods', ['Feature', 'Substitute Goods', 'Complementary Goods'], [
            ['Usage', 'Used in place of one another', 'Used together for one want'],
            ['Demand Type', 'Competitive demand', 'Joint demand'],
            ['Cross-Price Relation', 'Positive (P of A ↑ → D of B ↑)', 'Negative (P of A ↑ → D of B ↓)'],
            ['Examples', 'Tea & Coffee · Coke & Pepsi', 'Tea & Sugar · Car & Petrol'],
        ]),
        T('Marginal Concepts (MP, MC & MR)', ['Term', 'Definition', 'Curve Shape'], [
            ['Marginal Product (MP)', 'Extra output from 1 more unit of input (labour)', 'Rises, peaks, then falls / turns negative'],
            ['Marginal Cost (MC)', 'Change in total cost from 1 extra unit of output', 'U-shaped curve'],
            ['Marginal Revenue (MR)', 'Extra income from selling 1 additional unit', 'Falls as output rises (imperfect market)'],
        ]),
    ], ['pg_e21_cross_mp_mc'])

    # p.22 — Costs Table + clean AFC/AVC/ATC formulas + 2-panel SVG!
    set_page(eco, 22, [
        '• Production Function: Relationship between physical inputs used and output produced by a firm.',
        '• Break-Even Point: Total Revenue = Total Cost (no profit, no loss).',
        '• Average Fixed Cost (AFC): TFC ÷ No. of units — falls continuously as output rises (rectangular hyperbola, never reaches zero).',
        '• Average Variable Cost (AVC): TVC ÷ No. of units — generally U-shaped in the short run.',
        '• Average Total Cost Formula: ATC = AVC + AFC.',
    ], [
        T('Key Types of Business Costs', ['Cost Type', 'Meaning', 'Examples'], [
            ['Fixed Cost', 'Constant regardless of output volume', 'Rent, licence & registration fees'],
            ['Variable Cost', 'Changes directly with output level', 'Raw materials, shipping'],
            ['Explicit Cost', 'Direct cash payment to outsiders', 'Wages, rent, materials'],
            ['Sunk Cost', 'Past cost that cannot be recovered', 'Old advertising, legal & accounting fees'],
        ]),
    ], ['pg_e22_afc_avc'])

    # p.28 — Factors of Production ↔ Payment Table + Leakages Table + Circular Flow SVG!
    set_page(eco, 28, [
        '• National Income: Total value of goods & services produced by a country’s residents in a year (macroeconomic concept).',
        '• Pioneers: First National Income concept — Dadabhai Naoroji · National Income Committee (1949) — P. C. Mahalanobis · Scientific method & 2-sector split (Agricultural + Corporate) — V. K. R. V. Rao.',
        '• Circular Flow of Income: Households own factors & provide them to Firms for factor incomes, then spend those incomes buying Firms’ goods & services.',
    ], [
        T('Factors of Production ↔ Factors of Payment', ['Factor of Production', 'Factor Payment (Income)'], [
            ['Land', 'Rent'],
            ['Labour', 'Wages'],
            ['Capital', 'Interest'],
            ['Entrepreneur', 'Profit'],
        ]),
        T('Leakages (Money Leaving the Circular Flow)', ['Leakage', 'How It Reduces Spending'], [
            ['Savings', 'Income saved instead of spent on goods/services'],
            ['Taxes', 'Income paid to the government'],
            ['Imports', 'Money spent on foreign-produced goods/services'],
        ]),
    ], ['pg_e28_circular_flow'])

    # p.38 — Fix orphan 'FC' (NNP_FC), Hinglish → clean conversion table, Real vs Nominal GDP table
    set_page(eco, 38, [
        '• Basic Price = Factor Cost (FC) + Net Production Tax (Production Tax − Production Subsidy).',
        '• Subsidy: Financial aid, grant, or price discount given by a government or organisation.',
        '• Aggregates: Nation’s Territory = GDP · Nation’s People = GNP · NNP_FC = National Income.',
        '• Three Methods Equal: Total Income = Total Expenditure = Total Value of Goods & Services.',
        '• Base-Year Pizza Example: 50,000 pizzas × $10 = $500,000 (Nominal GDP = Real GDP in the base year always!).',
    ], [
        T('National Income Conversion Cheat-Sheet', ['Conversion', 'Rule / Formula'], [
            ['Gross → Net', 'Subtract Depreciation (Net = Gross − Depreciation)'],
            ['Domestic → National', 'Add NFIA (National = Domestic + Net Factor Income from Abroad)'],
            ['Market Price (MP) → Factor Cost (FC)', 'Subtract Net Indirect Tax (FC = MP − Indirect Tax + Subsidy)'],
        ]),
        T('Real GDP vs Nominal GDP', ['Feature', 'Real GDP', 'Nominal GDP'], [
            ['Price Basis', 'Constant (Base-Year) prices', 'Current-year market prices'],
            ['Inflation Adjusted?', 'YES — true volume growth', 'NO — usually higher due to inflation'],
        ]),
    ])

    # p.61 — Clean GDP Deflator formula + Phillips Curve & Stagflation SVG!
    set_page(eco, 61, [
        '• Stagflation = Stagnation + Inflation: Paradoxical mix of high inflation, low growth, falling demand, and rising unemployment — defies the Phillips Curve.',
        '• Measurement of Inflation: Tracked via Wholesale Price Index (WPI), Consumer Price Index (CPI), and GDP Deflator.',
        '• WPI (Wholesale Price Index): Measures average wholesale price change of bulk-traded goods — Services are NOT included in WPI.',
        '• GDP Deflator Formula: (Nominal GDP ÷ Real GDP) × 100.',
    ], [
        T('Four Simultaneous Signals of Stagflation', ['Indicator', 'Direction'], [
            ['GDP / Output', 'Falls (↓)'],
            ['Aggregate Demand', 'Falls (↓)'],
            ['Unemployment', 'Rises (↑)'],
            ['Inflation (Prices)', 'Rises (↑)'],
        ]),
    ], ['pg_e61_phillips_stag'])

    # p.62 — Remove '— correcting PDF misprint' meta-note cleanly
    p62 = get_page(eco, 62)
    p62['lines'] = [l.replace(' — correcting PDF misprint', '') for l in p62['lines']]

    # p.103 — Complete IMF/World Bank, SDR, India 8th quota, Nostro/Vostro & Depreciation/Appreciation tables
    set_page(eco, 103, [
        '• Special Drawing Rights (SDR): Called “Paper Gold” — reserve asset created by the IMF.',
        '• Reserve Tranche Position (RTP): Minimum quota deposit each member holds with the IMF; higher quota = higher voting power.',
        '• Bretton Woods Conference (1944): 44 nations, 730 delegates — created IMF & World Bank (IBRD, “Bretton Woods Twins”); HQ Washington D.C. System ended 1971 when US ended gold convertibility.',
        '• India in IMF: 8th largest quota holder (2.75% quota · 2.63% voting share).',
        '• Washington Consensus (1989, John Williamson): 10 free-market prescriptions (privatisation, deregulation, trade liberalisation, fiscal discipline).',
    ], [
        T('SDR Currency Basket & IMF Quick Facts', ['Item', 'Details'], [
            ['SDR Basket (5 Currencies)', 'US Dollar · Euro · Japanese Yen · Chinese Yuan (Renminbi) · British Pound'],
            ['Top 5 IMF Borrowers', '1. Argentina · 2. Egypt · 3. Ukraine · 4. Pakistan · 5. Ecuador'],
            ['IMF Flagship Reports', 'World Economic Outlook · Global Financial Stability Report · Fiscal Monitor · External Sector Report'],
        ]),
        T('Nostro vs Vostro Accounts', ['Account', 'Meaning & Perspective'], [
            ['Nostro (“Our”)', 'Domestic bank’s account held in a foreign bank in foreign currency (“our money in your bank”)'],
            ['Vostro (“Your”)', 'Foreign bank’s account held in a domestic bank in domestic currency (“your money in our bank”)'],
        ]),
        T('Currency Depreciation vs Appreciation (Market Forces)', ['Term', 'Meaning', 'Trade Impact'], [
            ['Depreciation', 'Domestic currency value falls (supply/demand)', 'Exporters benefit (exports get cheaper)'],
            ['Appreciation', 'Domestic currency value rises (higher demand)', 'Imports get cheaper; exporters face headwinds'],
        ]),
    ])

    # p.107 — 3 Stages of Money Laundering Table + SVG + remove 'Extradition Solicitors'
    set_page(eco, 107, [
        '• FATF High-Risk & Monitored Jurisdictions (AML/CFT compliance):',
        '• Blacklisted (Call for Action): North Korea, Iran & Myanmar — subject to severe countermeasures.',
        '• Grey-Listed (Increased Monitoring): Countries working actively with FATF on strategic deficiencies (current roster published on fatf-gafi.org).',
    ], [
        T('Three Stages of Money Laundering', ['Stage', 'What Happens'], [
            ['1. Placement', 'Introduces illegal cash/proceeds into the formal financial system'],
            ['2. Layering', 'Moves money through complex transactions to conceal origin & separate from source'],
            ['3. Integration', 'Re-enters the economy appearing completely legitimate'],
        ]),
    ], ['pg_e107_laundering'])

    # p.109 — Strip stray badge '1'
    set_page(eco, 109, ['POVERTY — Lecture 10'], [])

    # p.110 — Strip stray '2' + restore top heading order + Types of Poverty table
    set_page(eco, 110, [
        'FUNDAMENTALS OF POVERTY',
        '• Poverty: Condition where an individual lacks financial resources and essentials for a basic standard of living (involves social, environmental, legal, economic & political factors).',
        'POVERTY ESTIMATION IN INDIA',
        '• Below the Poverty Line (BPL): Income/consumption below a defined minimum threshold.',
        '• Estimation Agency: NITI Aayog’s task force using consumption data collected by NSSO under MoSPI.',
    ], [
        T('Three Types of Poverty', ['Type', 'Definition'], [
            ['1. Absolute Poverty', 'Lacks basic necessities: food, clean water, shelter, clothing, healthcare & education'],
            ['2. Relative Poverty', 'Significantly lower income/resources compared to society’s average income level'],
            ['3. Subjective Poverty', 'Based on personal perception of well-being, social comparison & expectations'],
        ]),
    ])

    # p.111 — Strip stray '3' + restore heading order + Pre/Post-Independence table!
    set_page(eco, 111, [
        'PRE-INDEPENDENCE POVERTY ESTIMATION',
        '• Dadabhai Naoroji (“Poverty and Un-British Rule in India”): First National Income & poverty line estimate using the “Prisoner’s Menu” (basic flour, rice, dal cost in jail).',
        'POST-INDEPENDENCE POVERTY ESTIMATION',
    ], [
        T('Pre- & Post-Independence Poverty Committees', ['Committee / Estimator', 'Year', 'Basis / Poverty Line Threshold'], [
            ['Dadabhai Naoroji', 'Pre-1947', '₹16–₹35 per capita/year (“Prisoner’s Menu”)'],
            ['National Planning Committee (Bose → Nehru chair)', '1938', '₹15–₹20 per capita/month (minimum living standard)'],
            ['Bombay Plan (business leaders)', '1944', '₹75 per capita/year'],
            ['V. M. Dandekar & N. Rath', '1971', '1st systematic NSSO expenditure study · 2,250 kcal/day (rural & urban)'],
            ['Y. K. Alagh Committee', '1979', 'Rural: 2,400 kcal (₹49.09/mo) · Urban: 2,100 kcal (₹56.64/mo)'],
        ]),
    ])

    # p.114 — Strip stray '6', fix '10 Health indicators' → '10 indicators', add Global MPI table, move EPI to p.115
    set_page(eco, 114, [
        'MULTIDIMENSIONAL POVERTY INDEX (MPI)',
        '• Introduced in 2010 by UNDP and Oxford Poverty & Human Development Initiative (OPHI).',
        '• Global MPI uses 10 weighted indicators across 3 equally-weighted dimensions (⅓ each): Health, Education & Standard of Living — measures incidence (headcount) and intensity of poverty.',
        '• National MPI (NITI Aayog, launched Nov 2021): Uses 12 indicators (adds Maternal Health & Bank Account) based on NFHS data.',
    ], [
        T('Structure of Global MPI (3 Dimensions · 10 Indicators)', ['Dimension (Weight)', 'Indicators'], [
            ['Health (⅓)', 'Nutrition · Child mortality'],
            ['Education (⅓)', 'Years of schooling · School attendance'],
            ['Standard of Living (⅓)', 'Cooking fuel · Sanitation · Drinking water · Electricity · Housing · Assets'],
        ]),
        T('India’s National MPI Highlights (NITI Aayog)', ['Metric', 'Finding'], [
            ['People Escaped Poverty', '24.82 crore lifted out over 9 years (since 2005–06 trend)'],
            ['Largest Reduction (State)', 'Uttar Pradesh'],
            ['Highest / Lowest MPI', 'Highest poverty: Bihar · Lowest poverty: Kerala'],
        ]),
    ])

    # p.115 — Strip stray '7', restore FULL Export Preparedness Index (EPI) 4-pillar table + MVI + SVG!
    set_page(eco, 115, [
        'EXPORT PREPAREDNESS INDEX (EPI) — NITI AAYOG',
        '• Publisher: NITI Aayog · Structure: 4 Pillars totalling 100% weight across 10 sub-indicators.',
        'MULTIDIMENSIONAL VULNERABILITY INDEX (MVI)',
        '• Publisher: UNGA (United Nations General Assembly) · Measures structural vulnerability and lack of structural resilience across 3 dimensions: Economic, Environmental & Social.',
    ], [
        T('Export Preparedness Index (EPI) — 4 Pillars & Weights', ['Pillar', 'Weight', 'Sub-Indicators'], [
            ['Policy', '20%', 'Export promotion policy (10%) · Institutional framework (10%)'],
            ['Business Ecosystem', '40%', 'Business environment (15%) · Infrastructure (10%) · Transport connectivity (15%)'],
            ['Export Ecosystem', '20%', 'Export infrastructure (5%) · Trade support (10%) · R&D infrastructure (5%)'],
            ['Export Performance', '20%', 'Growth & orientation (10%) · Export diversification (10%)'],
        ]),
    ], ['pg_e115_epi_mvi'])

    # p.118 — Strip stray '10', restore missing Multiplier & Consumption formulas!
    set_page(eco, 118, [
        'AUTONOMOUS EXPENDITURE & MULTIPLIER',
        '• Autonomous Expenditure: Spending occurring independently of the level of income in an economy.',
        'SPECIAL ECONOMIC ZONES (SEZs)',
        '• Objectives: Increase exports, attract investment, generate employment, earn forex & develop infrastructure.',
    ], [
        T('Consumption Function, Savings & Multiplier Formulas', ['Formula', 'Meaning of Symbols'], [
            ['C = A + cY', 'C = Total consumption · A = Autonomous (income-independent) · c = MPC · Y = Income'],
            ['MPS = 1 − c', 'Marginal Propensity to Save (= 1 − MPC)'],
            ['Multiplier (k) = 1 ÷ (1 − c) = 1 ÷ MPS', 'Higher MPC raises the spending multiplier'],
        ]),
        T('SEZ Key Milestones & Challenges', ['Aspect', 'Detail'], [
            ['Asia’s 1st EPZ', 'Kandla, Gujarat (1965)'],
            ['SEZ Policy / Act', 'Policy announced: 2000 · SEZ Act enacted: 2005'],
            ['MAT & Sunset Clause', 'MAT applies to SEZ units; Sec. 10AA tax holiday sunset for units starting after 1 Apr 2020'],
        ]),
    ])

    # p.119 — Strip stray '11'
    p119 = get_page(eco, 119)
    p119['lines'] = [l for l in p119['lines'] if l.strip() != '11']

    # p.120 — Strip stray '12', fix 'A' / 'A + B' fraction → Gini formula + Lorenz Curve SVG!
    set_page(eco, 120, [
        'INEQUALITY MEASUREMENT — LORENZ CURVE & GINI COEFFICIENT',
        '• Lorenz Curve: Graphical plot of cumulative % of population vs cumulative % of income/wealth earned.',
        '• Line of Perfect Equality: 45° diagonal line where everyone earns the exact same income.',
        '• Distance Rule: The Lorenz Curve lies below the 45° line — farther from the diagonal = higher inequality.',
        '• Gini Coefficient Formula: Gini = A ÷ (A + B) [Area between 45° line & Lorenz curve ÷ Total area under 45° line]. Range: 0 (Perfect Equality) to 1 (Perfect Inequality).',
    ], [], ['pg_e120_lorenz'])

    # p.131 — Move 'Key Measures' to top + Reforms & Structural Changes tables
    set_page(eco, 131, [
        '• LERMS (Liberalised Exchange Rate Management System): Transitional dual exchange rate system (March 1992; unified March 1993) moving the Rupee to a market-determined managed float.',
        '• Joint Sector: Public–private partnership — recommended by the Dutta Committee (1973).',
    ], [
        T('1991 LPG Reforms — Key Measures & Macro Milestones', ['Category', 'Key Details'], [
            ['5 Key Measures', '1. End of License Raj · 2. PSU Disinvestment · 3. FDI liberalisation (automatic route) · 4. Cut public monopoly · 5. Greater market role'],
            ['Macro Crisis (1990–91)', 'Fiscal Deficit ~10% of GDP · 2-stage Rupee Devaluation: 9% (1 Jul 1991) + 11% (2 Jul 1991)'],
            ['Institutions & Policy', 'HDFC Bank = 1st private bank post-liberalisation · Anti-Dumping Duty protects domestic industry · Washington Consensus (1989)'],
            ['Outcomes (6 Shifts)', 'Competition ↑ · ISI → EOI (export-oriented) · Global integration · Capital/tech flows · BPO boom · Managed floating rate'],
        ]),
        T('Structural Changes in India’s GDP Share (Post-1991)', ['Sector', '1990–91 / 1991–92', 'Recent Trend'], [
            ['Services Sector', '~39%', '55–60%+ (primary GDP driver)'],
            ['Agriculture', '~30%', '15–18% (steady long-term decline)'],
            ['Manufacturing', '—', 'Largely stagnated share in GDP'],
        ]),
    ])

    # p.138 — Remove 💡 emoji, put Plan Holiday ABOVE Fourth Five-Year Plan!
    set_page(eco, 138, [
        'PLAN HOLIDAY (1966–1969)',
        '• Pause in Five-Year Plans due to war stress, severe drought & resource crunch (three Annual Plans).',
        '• New Agricultural Strategy / Green Revolution: HYV seeds rolled out in 2 phases — Phase I (mid-1960s to 1970s) & Phase II (mid-1970s).',
        '• 1971: Bangladesh Liberation War.',
        '• National Family Planning Programme: India was 1st country to launch it (1952); separate Dept. of Family Planning under Min. of Health created in 1966.',
    ], [
        T('Key Institutes Established (1963–1965)', ['Institute', 'Date / Act'], [
            ['Unit Trust of India (UTI)', 'Act: 1963 · Established: 1 Feb 1964'],
            ['Industrial Development Bank of India (IDBI)', '1 Jul 1964'],
            ['Commission for Agricultural Costs & Prices (CACP)', '1 Jan 1965'],
            ['Food Corporation of India (FCI)', '14 Jan 1965'],
        ]),
        T('Fourth Five-Year Plan (1969–1974)', ['Parameter', 'Details'], [
            ['PM & Model', 'PM Indira Gandhi · Gadgil Formula / Rudra–Allen Model'],
            ['Target vs Achieved', 'Target: 5.6% · Achieved: 3.3% (Failure)'],
            ['Core Focus', 'Growth with stability & move toward self-reliance'],
            ['Major Events', '14 banks nationalised (1969) · MRTP Act (1969) · DPAP (1973–74) · “Smiling Buddha” nuclear test (1974; Pres. V. V. Giri)'],
        ]),
    ])

    # p.145 — Clean HCR formula + HDI 2025 summary + 4 Approaches table + HDI SVG!
    set_page(eco, 145, [
        '• Poverty Head Count Ratio (HCR): % of population below the poverty line = (Population Below Poverty Line ÷ Total Population) × 100.',
        '• Human Development Index (HDI): Created in 1990 by Mahbub ul Haq (Pakistan) & Amartya Sen (India — Capability Approach).',
        '• HDR 2025 (2023 data, UNDP): India ranked 130th / 193 (HDI 0.685, Medium Human Development). Top: Iceland (0.972) · Bottom: South Sudan (0.388, 193rd).',
    ], [
        T('Four Approaches to Human Development', ['Approach', 'Core Focus'], [
            ['Income Approach', 'Higher income = higher freedom & development'],
            ['Welfare Approach', 'Government spending on health, education & social safety'],
            ['Basic Needs Approach', 'Proposed by ILO — essential minimum goods & services'],
            ['Capability Approach', 'Amartya Sen — expanding people’s choices & capabilities'],
        ]),
    ], ['pg_e145_hdi'])

    # p.146 — Remove stray '0', restore FI-Index 3-column summary + update 2026 score (70.0) + Lorenz SVG!
    set_page(eco, 146, [
        '• Financial Inclusion (RBI, introduced in India 2005): Affordable, transparent access to essential financial services for vulnerable groups. Key initiatives: PMJDY, Aadhaar, NCFE, CFL Project.',
        '• Scale (0–100): 0 = Complete Financial Exclusion · 100 = Full Financial Inclusion (no base year).',
        '• RBI FI-Index Scores: Mar 2021: 53.9 → Mar 2022: 56.4 → Mar 2025: 67.0 → Mar 2026: 70.0.',
        '• Lorenz Curve & Gini Coefficient: 45° line = Perfect Equality; Gini range 0 (equality) to 1 (inequality). Formula: Gini = A ÷ (A + B).',
    ], [
        T('RBI Financial Inclusion Index (FI-Index) — Framework', ['01 · Issuer / Release', '02 · Sectors Included', '03 · Parameters (Weights)'], [
            ['Reserve Bank of India (RBI)', 'Banking & Investments', 'Access — 35%'],
            ['No “base year” · Scale 0–100', 'Insurance sector', 'Usage — 45%'],
            ['Launched 2021 · Published every July', 'Postal & Pension sector', 'Quality — 20%'],
        ]),
    ], ['pg_e120_lorenz'])

    ECO_PATH.write_text(json.dumps(eco, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')
    print('economics.json: polished 25 pages (all flagged pages + p.5, 38, 62, 107, 109, 114, 118, 119; 10 inline SVG diagrams, zero emojis/stray badges/meta-notes)!')


if __name__ == '__main__':
    main()

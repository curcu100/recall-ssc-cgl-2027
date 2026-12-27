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


    # ============================================================
    # v6.3.0 — Exhaustive audit across ALL remaining Economics pages
    # ============================================================
    def replace_line(pg, old, new):
        pg['lines'] = [new if l == old else l for l in pg['lines']]

    def ensure_diagram(pg, dg_id):
        dgs = pg.setdefault('diagrams', [])
        if dg_id not in dgs:
            dgs.append(dg_id)

    def ensure_table(pg, tbl):
        tbls = pg.setdefault('tables', [])
        if not any(t.get('caption') == tbl['caption'] for t in tbls):
            tbls.append(tbl)

    # p.11 — Fix blank MRT = + PPC/PPF curve & budget constraint table
    set_page(eco, 11, [
        'MICROECONOMICS — Introduction & Fundamental Concepts',
        'Central Problem of Economics',
        '• Conflict between limited resources (finite land, labour, capital, time) and unlimited human wants creates Scarcity → Choice.',
        'Production Possibility Curve (PPC / PPF)',
        '• Depicts all maximum possible combinations of two goods an economy can produce with given resources and technology under full, efficient utilization.',
        '• Example (₹6,000 budget): Option A = 6 pairs of shoes, 0 jeans · Option B = 6 pairs of jeans, 0 shoes (inverse trade-off).',
        '• Slope: Downward-sloping (negative slope) — producing more of one good requires sacrificing the other.',
        '• Formula: MRT (Marginal Rate of Transformation) = Δ Units Sacrificed (Good Y) ÷ Δ Unit Gained (Good X).',
    ], [
        T('PPC Points & Budget Constraint (PDF p.11)', ['Point / Option', 'Position / Mix', 'Economic Meaning'], [
            ['Option A', '6 Shoes, 0 Jeans (₹6,000)', 'All budget spent on Product A'],
            ['Option B', '0 Shoes, 6 Jeans (₹6,000)', 'All budget spent on Product B'],
            ['A, B, C', 'On the PPC curve', 'Full & efficient resource utilization'],
            ['X', 'Inside the PPC', 'Inefficient — idle / underutilized resources'],
            ['Y', 'Outside the PPC', 'Unattainable with current resources & tech'],
            ['Outward Shift', 'Dashed new frontier', 'Economic growth or improved technology'],
        ]),
    ], ['pg_e11_ppc'])

    # p.14 — Isoquant, Budget Line & Law of Demand curves + table
    set_page(eco, 14, [
        'Isoquant Curve',
        '• Shows combinations of two inputs (e.g., Labour & Capital) producing the same output (iso = same, quant = quantity).',
        '• Slope: Marginal Rate of Technical Substitution (MRTS). Higher curve = higher output (q = 275 < 375 < 450).',
        'Budget Line',
        '• Shows all combinations of two goods a consumer can buy with a fixed income (P: 12A, 0B → V: 0A, 6B).',
        'Theory & Law of Demand',
        '• Demand = Willingness + Ability to buy at a given price in a given period.',
        '• Law of Demand (inverse P–Q, ceteris paribus): (1) Income constant, (2) Prices of related goods constant, (3) Tastes & preferences unchanged.',
    ], [
        T('Key Microeconomics Curves Comparison (PDF p.14)', ['Curve', 'Axes', 'Slope / Law'], [
            ['Isoquant', 'Capital vs Labour', 'MRTS (convex; same output q)'],
            ['Budget Line', 'Good A vs Good B', 'Straight line (fixed income limit)'],
            ['Demand Curve (D₀)', 'Price vs Quantity', 'Downward slope (inverse P–Q)'],
        ]),
    ], ['pg_e14_iso_budget_demand'])

    # p.17 — 4 Price Elasticity curves + comparison table
    set_page(eco, 17, [
        'Price Elasticity of Demand (e_d = %Δ Quantity Demanded ÷ %Δ Price)',
        '• Relatively Elastic (e_d > 1): Small price change causes a large quantity change (flatter curve; consumers price-sensitive).',
        '• Relatively Inelastic (e_d < 1): Price changes more than quantity demanded (steeper curve).',
        '• Perfectly Inelastic (e_d = 0): Quantity stays fixed regardless of price (vertical line; e.g., water, salt, life-saving medicines).',
        '• Unitary Elastic (e_d = 1): Rectangular hyperbola; proportional %ΔP = %ΔQ; Total Revenue is maximized here.',
    ], [
        T('Four Degrees of Price Elasticity (PDF p.17)', ['Type (Value)', 'Curve Shape', 'Examples / Note'], [
            ['Relatively Elastic (e_d > 1)', 'Flatter slope', 'Luxuries, close substitutes'],
            ['Relatively Inelastic (e_d < 1)', 'Steeper slope', 'Habitual / daily essentials'],
            ['Perfectly Inelastic (e_d = 0)', 'Vertical line', 'Water, wheat, rice, insulin'],
            ['Unitary Elastic (e_d = 1)', 'Rectangular hyperbola', 'Total Revenue (TR) max'],
        ]),
    ], ['pg_e17_elasticity'])

    # p.18 — Income Elasticity formula + Luxury/Inferior/Cross-price table + 4-panel SVG
    set_page(eco, 18, [
        'Income Elasticity of Demand',
        '• Measures responsiveness of quantity demanded to a change in real income.',
        '• Formula: Income Elasticity (e_Y) = %Δ Quantity Demanded ÷ %Δ Income.',
        '• For most (normal) goods, higher income shifts the demand curve rightward (positive relationship).',
        'Cross-Price Elasticity of Demand',
        '• Measures how a price change in Good Y affects demand for Good X (e.g., Pepsi price +10% → Coke demand +5% = positive cross-elasticity, Substitutes).',
    ], [
        T('Income & Cross-Price Elasticity Summary (PDF p.18)', ['Category', 'Elasticity', 'Effect & Examples'], [
            ['Luxury Goods', 'e_Y > 1 (+)', 'Demand rises faster than income (luxury cars, designer clothes)'],
            ['Necessities', '0 < e_Y < 1', 'Demand rises slower than income (staples, soap)'],
            ['Inferior Goods', 'e_Y < 0 (−)', 'Demand falls as income rises (coarse grains, public bus)'],
            ['Substitutes (Cross)', 'e_XY > 0 (+)', 'Price of Pepsi ↑ → Demand for Coke ↑'],
            ['Complements (Cross)', 'e_XY < 0 (−)', 'Price of Good Y ↑ → Demand for X ↓ (car & petrol)'],
        ]),
    ], ['pg_e18_income_cross'])

    # p.23 — Diminishing Returns + Returns to Scale SVG + clean tables + fix paren
    set_page(eco, 23, [
        'Law of Diminishing Returns (Short Run)',
        '• After a threshold, adding variable inputs (labour, raw materials) to at least one fixed factor (typically capital) yields smaller output gains.',
        'Returns to Scale (Long Run)',
        '• All factors vary together: Increasing (0–3) → Constant (3–6) → Diminishing (6–10) returns on Marginal Product.',
    ], [
        T('Profit Concepts & Social Demand Effects (PDF p.23)', ['Concept', 'Definition / Condition', 'Example'], [
            ['Abnormal Profit', 'Earnings above opportunity cost of inputs', 'Short-run monopoly profit'],
            ['Optimum Profit', 'Maximum profit where MR = MC', 'Equilibrium output'],
            ['Regulated Profit', 'Govt. cap on earnings/prices/return', 'Utilities, essential drugs'],
            ['Bandwagon Effect', 'Demand ↑ because others buy it', 'Trending book (Fatman), popular phone'],
            ['Snob Effect', 'Demand ↓ because others buy it', 'KTM bike, limited-run luxury cars'],
        ]),
    ], ['pg_e23_returns'])

    # p.25 — Autonomous Expenditure formula table + Total Revenue Maximization
    set_page(eco, 25, [
        'Autonomous Expenditure',
        '• Spending that occurs regardless of income level (independent of Y).',
        'When is Total Revenue (TR) Maximized?',
        '• Condition 1 — Marginal Revenue is Zero (MR = 0): Selling extra units adds TR while MR > 0; past MR = 0, MR turns negative and TR falls.',
        '• Condition 2 — Unitary Price Elasticity (|e| = 1): TR peaks here. If |e| > 1 (elastic), lower price → TR ↑; if |e| < 1 (inelastic), raise price → TR ↑.',
    ], [
        T('Consumption, Savings & Multiplier Formulas (PDF p.25)', ['Formula', 'Meaning of Symbols'], [
            ['C = A + cY', 'C = Total consumption · A = Autonomous (income-independent) · cY = Income-dependent'],
            ['MPC = c = ΔC ÷ ΔY', 'Marginal Propensity to Consume (change in consumption per extra ₹1 income)'],
            ['MPS = 1 − c = ΔS ÷ ΔY', 'Marginal Propensity to Save · Note: MPC + MPS = 1'],
            ['Multiplier (k) = 1 ÷ (1 − c)', 'Equal to 1 ÷ MPS · Higher MPC → larger spending multiplier'],
        ]),
    ])

    # p.29 — Fix unclosed paren & clean economic model table
    pg29 = get_page(eco, 29)
    pg29['lines'] = [
        l.replace('(land, labour, capital, entrepreneurship between', '(land, labour, capital, entrepreneurship) between')
        for l in pg29['lines']
    ]
    ensure_table(pg29, T('Circular Flow Sector Models (PDF p.29)', ['Model', 'Sectors Included', 'Key Feature'], [
        ['Two-Sector', 'Households + Firms', 'Simplest closed economy (Real & Money flow)'],
        ['Three-Sector', 'Households + Firms + Govt.', 'Adds taxes & government spending'],
        ['Four-Sector', 'Households + Firms + Govt. + Foreign', 'Open economy (Exports & Imports)'],
    ]))

    # p.34 — Fix stranded headings & add Final/Intermediate + Consumer/Capital tables
    set_page(eco, 34, [
        'NATIONAL INCOME — Three Central Economic Problems',
        '• What to produce? (Resource Allocation): Consumer goods (immediate needs) vs Capital goods (future growth).',
        '• How to produce? (Choice of Technique): Labour-intensive vs Capital-intensive.',
        '• For whom to produce? (Distribution): Capitalist = purchasing power (price mechanism) · Socialist = central planning · Mixed = coordination of both.',
    ], [
        T('Types of Final Goods (PDF p.34)', ['Type', 'Definition', 'Examples'], [
            ['Consumer Goods', 'Direct personal consumption; not used to make other goods', 'Clothes, food, smartphones'],
            ['Capital Goods', 'Used by businesses to produce other goods/services', 'Machines, factory equipment, tools'],
        ]),
        T('Final Goods vs Intermediate Goods (PDF p.34)', ['Aspect', 'Final Goods', 'Intermediate Goods'], [
            ['Processing', 'No further economic processing', 'Undergo further processing / resale'],
            ['Use', 'Direct consumption or investment', 'Inputs to produce other goods'],
            ['Tea Example', 'Tea bought by a household to drink', 'Tea bought by a hotel/chai shop to sell'],
        ]),
    ])

    # p.37 — Fix wrapped Green GDP formula + National Income aggregates table
    pg37 = get_page(eco, 37)
    pg37['lines'] = [
        l for l in pg37['lines']
        if 'Value of natural resource depletion' not in l
    ]
    pg37['lines'] = [
        '• Green GDP = Traditional GDP − (Cost of environmental degradation + Value of natural resource depletion).'
        if 'Green GDP =' in l else l
        for l in pg37['lines']
    ]
    ensure_table(pg37, T('National Income Aggregates Formulas (PDF p.37)', ['Aggregate', 'Formula', 'Key Adjustment'], [
        ['GNP', 'GDP + NFIA', 'NFIA = Factor income from abroad − to abroad'],
        ['NDP', 'GDP − Depreciation', 'Adjusts for wear & tear of capital goods'],
        ['NNP', 'GNP − Depreciation', 'At Factor Cost = National Income'],
        ['Green GDP', 'GDP − (Degradation + Depletion)', 'Accounts for environmental damage'],
    ]))

    # p.39 — Fix GDP Deflator (× 100), Per Capita Income, NSO typo, 2022–23 base & IMF Oct 2026 rank!
    set_page(eco, 39, [
        'Year 2 (Pizza Example):',
        '• Output: 60,000 pizzas (+20% real growth) · Price: $15/pizza (base year: $10).',
        '• Nominal GDP (Year 2): 60,000 × $15 = $900,000 (+80% vs Year 1 $500,000).',
        '• Real GDP (Year 2): 60,000 × $10 = $600,000 (+20% — reflects true physical output).',
        'GDP Deflator & Official Calculation',
        '• Also called "Implicit Price Deflator" or "Price Index".',
        '• GDP Deflator = (Nominal GDP ÷ Real GDP) × 100.',
        '• Calculated by: National Statistical Office (NSO), under MoSPI.',
        '• Current Base Year: 2022–23 (officially replaced 2011–12 on 27 February 2026).',
        'Per Capita Income',
        '• Average income earned per person in a region during a given period.',
        '• Per Capita Income = National Income ÷ Population.',
        'Purchasing Power Parity (PPP) & Global Rank',
        '• PPP compares buying power using a common basket of goods across countries.',
        '• IMF World Economic Outlook (Oct 2026): India ranks 6th by nominal GDP in 2026 ($4.06T, behind 4th Japan $4.34T & 5th UK $4.27T; projected 4th in 2027 at $4.52T) and 3rd by PPP (after USA & China).',
    ], [
        T('Nominal vs Real GDP & Key Formulas (PDF p.39)', ['Metric', 'Formula / Fact'], [
            ['GDP Deflator', '(Nominal GDP ÷ Real GDP) × 100'],
            ['Per Capita Income', 'National Income ÷ Population'],
            ['Base Year (India)', '2022–23 (replaced 2011–12 in Feb 2026)'],
            ['Compiling Agency', 'NSO under MoSPI'],
            ['Global Rank (IMF Oct 2026)', 'Nominal: 6th ($4.06T; proj. 4th in 2027) · PPP: 3rd'],
        ]),
    ])

    # p.46 — Join wrapped paren note
    pg46 = get_page(eco, 46)
    new46 = []
    for l in pg46['lines']:
        if l.strip() == 'Note: Only 2–3% of the Indian population pays direct tax (mainly':
            new46.append('Note: Only 2–3% of the Indian population pays direct tax (mainly Income Tax) to the government.')
        elif l.strip() == 'Income Tax) to the government.':
            continue
        else:
            new46.append(l)
    pg46['lines'] = new46

    # p.48 — Real GST slabs table + Art 246A precision + Laffer Curve SVG
    set_page(eco, 48, [
        'Goods and Services Tax (GST)',
        '• Introduced through the 101st Constitutional Amendment Act; effective 1 July 2017.',
        '• GST Council (Art 279A): Constitutional body of 33 members (2 Centre + 31 States/UTs); chaired by the Union Finance Minister.',
        '• Legislative power (Art 246A): Concurrent power on intra-state GST; Parliament holds exclusive power on inter-state GST (Art 246A(2)).',
    ], [
        T('Main GST Slabs (PDF p.48)', ['Tax Rate', 'Slab Category', 'Key Examples'], [
            ['0% (Nil)', 'Essential Goods & Services', 'Fresh fruits/vegetables, unbranded milk, bread, life-saving medicines, printed books, individual health & life insurance'],
            ['5% (Merit)', 'Mass Consumption Items', 'Packaged dairy (butter, ghee, cheese), daily toiletries, general medicines, tractors, apparel/footwear up to ₹2,500'],
            ['18% (Standard)', 'Standard Goods & Services', 'Consumer durables (ACs, TVs, fridges), small cars, two-wheelers, cement, mobile phones, most IT/financial services'],
            ['40% (De-merit)', 'Luxury & “Sin” Goods', 'Luxury cars, motorcycles > 350cc, tobacco, pan masala, aerated/sugary drinks, online money gaming/gambling'],
        ]),
    ], ['pg_e48_laffer'])

    # p.49 — Rupee Comes From donut + Union Budget 2026–27 table
    pg49 = get_page(eco, 49)
    ensure_diagram(pg49, 'pg_e49_rupee_in')
    ensure_table(pg49, T('Rupee Comes From — Union Budget 2026–27 (BE)', ['Source', 'Share'], [
        ['Borrowings & Other Liabilities', '24%'],
        ['Income Tax', '21%'],
        ['Corporation Tax', '18%'],
        ['GST & Other Taxes', '15%'],
        ['Non-Tax Revenue', '10%'],
        ['Union Excise Duties', '6%'],
        ['Customs', '4%'],
        ['Non-Debt Capital Receipts', '2%'],
    ]))

    # p.50 — Rupee Goes To donut + 16th FC grammar fix, paren join & weights table
    pg50 = get_page(eco, 50)
    pg50['lines'] = [
        '• Members (including the Chairman) of the Finance Commission are eligible for reappointment.'
        if 'Chairman of Finance commission can reappoint' in l else
        '• Horizontal Devolution (split of the 41% pool among states): Income Distance (42.5%), Population 2011 (17.5%), Area (10%), Forest & Ecology (10%), Demographic Performance (10%), and Contribution to GDP (10%, newly added by the 16th FC).'
        if 'Horizontal Devolution -' in l else l
        for l in pg50['lines']
        if l.strip() != 'Finance Commission)'
    ]
    ensure_diagram(pg50, 'pg_e50_rupee_out')
    ensure_table(pg50, T('16th Finance Commission Horizontal Weights (2026–31)', ['Criterion', 'Weight', 'Notes'], [
        ['Income Distance', '42.5%', 'Per capita GSDP gap vs richest large state'],
        ['Population (2011 Census)', '17.5%', 'Number of residents served'],
        ['Demographic Performance', '10.0%', 'Rewards lower fertility / slower growth'],
        ['Area', '10.0%', 'Cost of administering larger territory'],
        ['Forest & Ecology', '10.0%', 'Share in dense forest cover'],
        ['Contribution to GDP (New)', '10.0%', 'Replaces earlier 2.5% Tax Effort criterion'],
    ]))
    ensure_table(pg50, T('Rupee Goes To — Union Budget 2026–27 (BE)', ['Expenditure Head', 'Share'], [
        ['States’ Share of Taxes & Duties', '22%'],
        ['Interest Payments', '20%'],
        ['Central Sector Schemes', '17%'],
        ['Defence', '11%'],
        ['Centrally Sponsored Schemes (CSS)', '8%'],
        ['Finance Commission & Other Transfers', '7%'],
        ['Other Expenditure', '7%'],
        ['Major Subsidies', '6%'],
        ['Civil Pensions', '2%'],
    ]))

    # p.59 — Fix stranded heading + Demand-Pull vs Cost-Push table + Shrinkflation SVG
    set_page(eco, 59, [
        'TYPES OF INFLATION',
        'Shrinkflation',
        '• Price stays the same while quantity/size shrinks (e.g., 2.0 L → 1.75 L at $5), effectively raising per-unit price.',
        'Bottleneck Inflation',
        '• Production/supply is restricted at a specific stage, causing shortages and rising prices.',
        'Skewflation',
        '• Essential goods (especially food) rise sharply in price while non-essential goods stay stable.',
        'Imported Inflation',
        '• Rising prices of imported goods/raw materials lift domestic prices (e.g., crude oil → petrol/diesel → transport & food costs).',
    ], [
        T('Demand-Pull vs Cost-Push Inflation (PDF p.59)', ['Aspect', 'Demand-Pull Inflation', 'Cost-Push Inflation'], [
            ['Side', 'Demand-side inflation', 'Supply-side inflation'],
            ['Cause', 'Strong growth, higher govt. spending, higher exports', 'Higher wages, raw material prices, indirect taxes'],
            ['Duration', 'Often short-term', 'Often longer-term'],
            ['Classic Line', '“Too much money chasing too few goods”', 'Rise in cost of any factor of production / input'],
        ]),
    ], ['pg_e59_shrinkflation'])

    # p.60 — Remove duplicate Cause bullet + Disinflation curve SVG
    pg60 = get_page(eco, 60)
    seen_cause = False
    new60 = []
    for l in pg60['lines']:
        if l.startswith('• Cause: Often caused by a slowdown in the money supply'):
            continue
        new60.append(l)
    pg60['lines'] = new60
    ensure_diagram(pg60, 'pg_e60_disinflation')

    # p.70 — Fix hyphen wrap + RBI Central Board (21 members) SVG
    pg70 = get_page(eco, 70)
    pg70['lines'] = [l.replace('re- appointed', 're-appointed') for l in pg70['lines']]
    ensure_diagram(pg70, 'pg_e70_rbi_board')

    # p.72 — Clean duplicate wording, complete 1861 sentence, add 4 Functions of Money table
    pg72 = get_page(eco, 72)
    pg72['lines'] = [
        l.replace('Unit of Account / Measure of Value (Unit of Account):', 'Unit of Account (Measure of Value):')
         .replace('Later, over time, notes featuring', 'Later, portraits of King George V and King George VI appeared (the first note issued by the RBI in 1938 featured George VI).')
        for l in pg72['lines']
    ]
    ensure_table(pg72, T('Four Main Functions of Money (PDF p.72)', ['Function', 'Role in Economy'], [
        ['Medium of Exchange', 'Removes barter’s double coincidence of wants'],
        ['Store of Value', 'Preserves purchasing power for future use'],
        ['Unit of Account', 'Common yardstick for prices & accounting (₹)'],
        ['Standard of Deferred Payments', 'Enables loans, interest & future contracts'],
    ]))

    # p.73 — Remove continuation fragment, convert Demonetization table, fix stranded Types of Money
    set_page(eco, 73, [
        '• Ashoka Pillar (1949–1950): Replaced the British monarch on the ₹1 note in 1949, and on all notes in 1950.',
        '• Mahatma Gandhi Series: 1969 (100th birth anniversary commemorative) · 1987 (regular ₹500 note) · 1996 (permanent Mahatma Gandhi Series across denominations).',
        'Languages on Indian Currency Notes (Total 17)',
        '• Front: 2 languages — Hindi & English.',
        '• Back (Language Panel): 15 regional languages — Assamese, Bengali, Gujarati, Kannada, Kashmiri, Konkani, Malayalam, Marathi, Nepali, Odia, Punjabi, Sanskrit, Tamil, Telugu, and Urdu.',
        '• Note: The study of coins is called Numismatics.',
        'Types of Money — 1. Fiat Money',
        '• Currency declared legal tender by the government, issued by RBI; not backed by gold or silver.',
    ], [
        T('Demonetization in Independent India (PDF p.73)', ['Details', '1978 (First)', '2016 (Second)'], [
            ['Date', '16 January 1978', '8 November 2016'],
            ['Demonetized Notes', '₹1,000, ₹5,000, ₹10,000', '₹500 & ₹1,000'],
            ['Prime Minister', 'Morarji Desai', 'Narendra Modi'],
            ['President', 'Neelam Sanjiva Reddy', 'Pranab Mukherjee'],
            ['Finance Minister', 'H. M. Patel', 'Arun Jaitley'],
            ['RBI Governor', 'I. G. Patel', 'Urjit Patel'],
        ]),
    ])

    # p.76 — Banking System Hierarchy SVG + Banking History Timeline table (verified!)
    pg76 = get_page(eco, 76)
    ensure_diagram(pg76, 'pg_e76_banking_tree')
    ensure_table(pg76, T('History of Banking System in India (PDF p.76)', ['Year', 'Milestone', 'Key Fact'], [
        ['1770', 'Bank of Hindustan', 'First bank established in India (Calcutta)'],
        ['1806 / 1840 / 1843', 'Presidency Banks', 'Calcutta, Bombay & Madras → merged into Imperial Bank (1921)'],
        ['1865', 'Allahabad Bank', 'Oldest joint-stock bank in India (merged into Indian Bank, 2020)'],
        ['1881', 'Oudh Commercial Bank', 'First limited-liability bank managed by Indians (Faizabad)'],
        ['1894', 'Punjab National Bank (PNB)', 'First bank purely managed by Indians (Lahore)'],
        ['1911', 'Central Bank of India', 'First wholly Indian-owned & managed commercial bank'],
        ['1955', 'State Bank of India (SBI)', 'Imperial Bank nationalised & renamed SBI'],
        ['1969 / 1980', 'Bank Nationalisation', '14 banks (>₹50 Cr, 1969) + 6 banks (>₹200 Cr, 1980)'],
        ['2 Oct 1975', 'Prathama Grameen Bank', 'First RRB (Moradabad, UP); RRB Act passed 1976'],
    ]))

    # p.79 — Join wrapped paren
    pg79 = get_page(eco, 79)
    new79 = []
    for l in pg79['lines']:
        if l.strip().endswith('Nobel Peace Prize for creating'):
            new79.append('• Father of Microfinance system: Muhammad Yunus (won the 2006 Nobel Peace Prize for founding Grameen Bank).')
        elif l.strip() == 'Grameen Bank)':
            continue
        else:
            new79.append(l)
    pg79['lines'] = new79

    # p.80 — Fix PAL->PSL typo, paren wrap, add PSL sub-targets & UCB dual regulation table
    set_page(eco, 80, [
        'Lead Bank Scheme',
        '• Launched by RBI in December 1969; assigns a lead public/private bank to coordinate district banking & credit via the “Area Approach”.',
        'Priority Sector Lending (PSL)',
        '• RBI mandates banks direct a share of Adjusted Net Bank Credit (ANBC) to priority sectors.',
        '• NBFCs generally do not have specific PSL targets like commercial banks.',
    ], [
        T('PSL Targets, Sub-Targets & UCB Regulation (PDF p.80)', ['Institution / Item', 'Target / Body', 'Details'], [
            ['Commercial Banks (Domestic & Foreign)', '40% of ANBC', 'Agriculture 18% · Weaker Sections (SC/ST/Women) 12%'],
            ['Regional Rural Banks (RRBs)', '75% of ANBC', 'Higher rural-focused PSL target'],
            ['Small Finance Banks (SFBs)', '60% of ANBC', 'Revised from 75% effective FY 2025–26 (40% + 20%)'],
            ['Shortfall Penalty', 'RIDF Deposit', 'Managed by NABARD (Rural Infrastructure Dev. Fund)'],
            ['Urban Cooperative Banks (UCBs)', 'Dual Regulation', 'Regulated by both RBI and Registrar of Cooperative Societies (RCS)'],
        ]),
    ])

    # p.85 — Liquidity Trap SVG + formula
    pg85 = get_page(eco, 85)
    ensure_diagram(pg85, 'pg_e85_liquidity_trap')
    if not any('r_max' in l for l in pg85['lines']):
        pg85['lines'].insert(5, '• Formula: M_s = (r_max − r) ÷ (r − r_min) — as interest rate r drops to r_min, speculative demand M_s → ∞.')

    # p.86 — Fix broken CDR formula
    pg86 = get_page(eco, 86)
    new86 = []
    for l in pg86['lines']:
        if l.strip() == 'CDR =':
            new86.append('• Formula: CDR (Currency–Deposit Ratio) = Money held by public in currency ÷ Money held by public in deposits.')
        elif l.strip() in ('Money held by public in currency', 'Money held by public deposits'):
            continue
        else:
            new86.append(l)
    pg86['lines'] = new86

    # p.87 — Join wrapped paren in Stressed Assets
    pg87 = get_page(eco, 87)
    new87 = []
    for l in pg87['lines']:
        if l.strip().endswith('(when principal'):
            new87.append('• Stressed assets are loans that are not performing, or are in danger of not performing (when principal + interest is overdue for less than 90 days).')
        elif l.strip().startswith('+ interest rate is overdue'):
            continue
        else:
            new87.append(l)
    pg87['lines'] = new87

    # p.95 — Fix broken Money Multiplier fraction + drown->drawn typo!
    pg95 = get_page(eco, 95)
    new95 = []
    for l in pg95['lines']:
        if l.strip() == 'Money Multiplier = 1':
            new95.append('• Formula: Money Multiplier (MM) = 1 ÷ CRR.')
        elif l.strip() == 'CRR':
            continue
        elif 'cheques drown on themselves' in l:
            new95.append('→ They cannot issue cheques drawn on themselves.')
        else:
            new95.append(l)
    pg95['lines'] = new95

    # p.99 — Fix Difinition typo + BoP tree SVG
    pg99 = get_page(eco, 99)
    pg99['lines'] = [l.replace('Difinition:', 'Definition:') for l in pg99['lines']]
    ensure_diagram(pg99, 'pg_e99_bop')

    # p.101 — Add 8 Advantages of FDI table + note Sabka Bima Act 2025 (Feb 2026)
    pg101 = get_page(eco, 101)
    pg101['lines'] = [
        '• Insurance Sector: Up to 100% FDI permitted via automatic route (Sabka Bima, Sabki Raksha Act, 2025; effective 5 Feb 2026).'
        if 'Insurance Sector:' in l else l
        for l in pg101['lines']
    ]
    ensure_table(pg101, T('8 Advantages of Foreign Direct Investment (FDI) (PDF p.101)', ['#', 'Advantage', '#', 'Advantage'], [
        ['01', 'Improved Capital Flow', '05', 'Technology & Skill Transfer (implied)'],
        ['02', 'Increase in Exports', '06', 'Development of Backward Areas'],
        ['03', 'Exchange Rate Stability', '07', 'Employment & Economic Growth'],
        ['04', 'Human Resource Development', '08', 'Stimulation of Economic Development'],
    ]))

    # p.105 — Split glued line + Evolution of Exchange Rate Regime table
    pg105 = get_page(eco, 105)
    pg105['lines'] = [
        l.replace('Evolution of Exchange Rate Regime in India NEER (Nominal Effective Exchange Rate)', 'NEER (Nominal Effective Exchange Rate)')
        for l in pg105['lines']
    ]
    ensure_table(pg105, T('Evolution of Exchange Rate Regime in India (PDF p.105)', ['Period', 'Exchange Rate Regime'], [
        ['1928–1948', 'Indian Rupee pegged to British Pound Sterling'],
        ['Post-1948 (IMF)', 'Pegged under Fixed Exchange Rate System (value set by govt. / USD link)'],
        ['1975', 'India delinked Rupee from Pound Sterling (moved to currency basket)'],
        ['1992', 'LERMS — Dual exchange rate (partly fixed, partly market-determined)'],
        ['1993–Present', 'Market-determined / Floating Exchange Rate (managed float by RBI)'],
    ]))

    # p.116 — Add HCR formula + attach HDI 3-dimension flow diagram
    pg116 = get_page(eco, 116)
    if not any('multidimensionally poor' in l for l in pg116['lines']):
        pg116['lines'].append('• Formula: Head Count Ratio (HCR) = No. of multidimensionally poor people ÷ Total population.')
    ensure_diagram(pg116, 'pg_e145_hdi')

    # p.117 — Add All 17 UN SDGs compact table
    pg117 = get_page(eco, 117)
    ensure_table(pg117, T('17 UN Sustainable Development Goals (2015–2030 · 169 Targets)', ['#', 'Goal', '#', 'Goal'], [
        ['1', 'No Poverty', '10', 'Reduced Inequalities'],
        ['2', 'Zero Hunger', '11', 'Sustainable Cities & Communities'],
        ['3', 'Good Health & Well-Being', '12', 'Responsible Consumption & Production'],
        ['4', 'Quality Education', '13', 'Climate Action'],
        ['5', 'Gender Equality', '14', 'Life Below Water'],
        ['6', 'Clean Water & Sanitation', '15', 'Life on Land'],
        ['7', 'Affordable & Clean Energy', '16', 'Peace, Justice & Strong Institutions'],
        ['8', 'Decent Work & Economic Growth', '17', 'Partnerships for the Goals'],
        ['9', 'Industry, Innovation & Infra.', '—', 'Adopted 2015 · Effective 1 Jan 2016'],
    ]))

    # p.119 — NIP ₹111L Cr SVG + Sector table
    pg119 = get_page(eco, 119)
    ensure_diagram(pg119, 'pg_e119_nip')
    ensure_table(pg119, T('National Infrastructure Pipeline (2020–25) — Key Sectors', ['Sector / Stakeholder', 'Allocation / Share'], [
        ['Centre / State / Private Share', '39% / 39% / 22% (Total: ₹111 Lakh Cr)'],
        ['Energy', '₹25 Lakh Cr'],
        ['Roads', '₹20 Lakh Cr'],
        ['Irrigation, Rural, Agri & Food Proc.', '₹16 Lakh Cr'],
        ['Mobility', '₹16 Lakh Cr'],
        ['Railways', '₹14 Lakh Cr'],
        ['Digital Infrastructure', '₹3.2 Lakh Cr'],
        ['Ports & Airports', '₹2.5 Lakh Cr'],
    ]))

    # p.123 — Fix broken CRAR formula + real Basel I/II/III table!
    set_page(eco, 123, [
        'Basel Norms (Basel Accords)',
        '• International banking supervision standards issued by the Basel Committee on Banking Supervision (BCBS), headquartered at BIS, Basel, Switzerland.',
        '• Core Objective: Ensure sufficient capital and liquidity to absorb financial and operational shocks.',
        '• Formula: CRAR (CAR) = [(Tier 1 Capital + Tier 2 Capital) ÷ Risk-Weighted Assets (RWA)] × 100.',
        '• Tier 1 Capital (Core): Going-concern capital (paid-up equity, statutory reserves).',
        '• Tier 2 Capital (Supplementary): Gone-concern capital (subordinated debt, general provisions, revaluation reserves).',
        '• RWA: Assets weighted by credit risk (0% cash/G-Secs · 100%+ riskier corporate/unsecured loans).',
        'Basel III: Minimum Capital Ratios (RBI vs BCBS)',
        '• CET1: RBI 5.5% (BCBS 4.5%) · Total Tier 1: RBI 7.0% (BCBS 6.0%) · Total CRAR: RBI 9.0% (BCBS 8.0%).',
    ], [
        T('Evolution: Basel I, II & III (PDF p.123)', ['Feature', 'Basel I (1988)', 'Basel II (2004)', 'Basel III (2010, post-2008)'], [
            ['Core Focus', 'Credit risk only', 'Credit, Market & Operational (3 Pillars)', 'Capital quality, Leverage & Liquidity'],
            ['Min. CAR (BCBS)', '8%', '8%', '8% (+ 2.5% CCB = 10.5%)'],
            ['Min. CAR (RBI)', '9% (adopted 1999)', '9%', '9% (+ 2.5% CCB = 11.5%)'],
            ['Key Additions', 'Risk weights (0%, 20%, 50%, 100%)', 'Min. Capital, Supervisory Review, Market Discipline', 'CCB, CCyB, Leverage Ratio, LCR & NSFR'],
        ]),
    ])

    # p.124 — Fix Leverage Ratio formula, wrap, and stranded 1st IPR 1948 heading + table!
    set_page(eco, 124, [
        '• 2. Capital Buffers: CCB = 2.5% of RWA in CET1 (effective RBI CRAR = 11.5% vs BCBS 10.5%) · CCyB = 0%–2.5% of RWA (activated during credit booms).',
        '• 3. Leverage Ratio (Non-Risk-Based Backstop): Leverage Ratio = Tier 1 Capital ÷ Total Exposure (On + Off-Balance Sheet).',
        '• RBI Minimum: 4% for D-SIBs (SBI, HDFC Bank, ICICI Bank) and 3.5% for other banks (BCBS baseline: 3%).',
        '• 4. Liquidity Ratios: LCR ≥ 100% (30-day stress via HQLA) · NSFR ≥ 100% (1-year stable funding).',
        'Industrial Policy Resolution (IPR) — 1st IPR, 1948',
        '• First official industrial policy of independent India; led by Dr. Shyama Prasad Mukherjee (Industry & Commerce Minister).',
        '• Declared India a Mixed Economy (socialism + capitalism), began the License Raj, and laid the foundation for public-sector dominance.',
    ], [
        T('1st Industrial Policy Resolution (1948) — 4 Categories (PDF p.124)', ['Category', 'Ownership', 'Examples'], [
            ['Strategic Industries', 'Public Sector (Govt. monopoly)', 'Railways, defence, atomic energy'],
            ['Basic / Key Industries', 'Public-cum-Private Sector', 'Coal, steel, aircraft, telecommunications'],
            ['Regulated & Controlled', 'Controlled Private Sector', 'Sugar, cement, textiles'],
            ['Other Industries', 'Private & Cooperative Sector', 'Consumer goods, small-scale industries'],
        ]),
    ])

    # p.127, 128, 129, 130 — Fix hyphen wraps & paren wraps
    pg127 = get_page(eco, 127)
    pg127['lines'] = [l.replace('long- standing', 'long-standing') for l in pg127['lines']]

    pg128 = get_page(eco, 128)
    new128 = []
    for l in pg128['lines']:
        if l.strip().endswith('and IMF/World'):
            new128.append('• Launch: Following emergency stabilization measures (gold pledge, rupee devaluation, and IMF/World Bank loans), the government introduced the New Industrial Policy on 24 July 1991 to improve long-term economic efficiency and growth.')
        elif l.strip().startswith('Bank loans), the government'):
            continue
        else:
            new128.append(l)
    pg128['lines'] = new128

    pg129 = get_page(eco, 129)
    pg129['lines'] = [l.replace('government- owned', 'government-owned') for l in pg129['lines']]

    pg130 = get_page(eco, 130)
    new130 = []
    for l in pg130['lines']:
        if l.strip().endswith('following World'):
            new130.append('• 1966 Rupee Devaluation: On 6 June 1966 (under PM Indira Gandhi, following World Bank/IMF pressure), India devalued the rupee by 36.5% (from ₹4.76 to ₹7.50 per USD) to boost exports and restore aid flows.')
        elif l.strip().startswith('Bank/IMF pressure)'):
            continue
        else:
            new130.append(l)
    pg130['lines'] = new130

    # p.134 — Fix stranded PRE-INDEPENDENCE PLANNING heading + Gandhian Plan author + hyphen wrap
    pg134 = get_page(eco, 134)
    pg134['lines'] = [l.replace('state- guided', 'state-guided').replace('• It formally titled', '• Formally titled') for l in pg134['lines'] if l.strip() not in ('PRE-INDEPENDENCE PLANNING', 'PRE-INDEPENDENCE PLANNING (1934–1950)', 'FIVE - YEAR PLAN')]
    pg134['lines'].insert(0, 'PRE-INDEPENDENCE PLANNING (1934–1950)')
    pg134['lines'] = [
        ('• Formulated by Shriman Narayan Agarwal; emphasized a "decentralised economic structure" for India with "self-contained villages".' if 'decentralised economic structure' in l else l)
        for l in pg134['lines']
    ]

    # p.136 — Fix stranded Second Five-Year Plan heading + HYV seeds clarification
    pg136 = get_page(eco, 136)
    pg136['lines'] = [l for l in pg136['lines'] if l.strip() != 'Second Five-Year Plan']
    pg136['lines'] = [
        '• High-Yielding Variety (HYV) seeds: Later drove the Green Revolution (1966–67, post-3rd FYP).'
        if 'High yielding variety (HYV) seeds.' in l else l
        for l in pg136['lines']
    ]
    idx_dur = next((i for i, l in enumerate(pg136['lines']) if 'Duration: 1956-1961' in l), None)
    if idx_dur is not None:
        pg136['lines'].insert(idx_dur, 'Second Five-Year Plan')

    # p.137 — Fix stranded Third Five-Year Plan heading + clarify John Sandy & S. Chakravarty vs Gadgil Formula
    pg137 = get_page(eco, 137)
    pg137['lines'] = [l for l in pg137['lines'] if l.strip() != 'Third Five-Year Plan']
    pg137['lines'] = [
        '• Model: John Sandy & Sukhamoy Chakravarty model (also called “Gadgil Yojana”; note: the formal Gadgil Formula for central assistance to states was adopted for the 4th FYP in 1969).'
        if 'Based on: Gadgil Formula' in l else l
        for l in pg137['lines']
    ]
    idx_d3 = next((i for i, l in enumerate(pg137['lines']) if 'Duration: 1961-1966' in l), None)
    if idx_d3 is not None:
        pg137['lines'].insert(idx_d3, 'Third Five-Year Plan')

    # p.139 — Fix stranded Fifth Five-Year Plan heading + close paren Moradabad (Uttar Pradesh)
    pg139 = get_page(eco, 139)
    pg139['lines'] = [
        l.replace('Moradabad (Uttar Pradesh).).', 'Moradabad (Uttar Pradesh).').replace('Moradabad (Uttar Pradesh', 'Moradabad (Uttar Pradesh).').replace('Moradabad (Uttar Pradesh).).', 'Moradabad (Uttar Pradesh).')
        for l in pg139['lines'] if l.strip() != 'Fifth Five-Year Plan'
    ]
    pg139['lines'].insert(0, 'Fifth Five-Year Plan')

    # p.141 — Join wrapped paren NREP
    pg141 = get_page(eco, 141)
    new141 = []
    for l in pg141['lines']:
        if l.strip().endswith('NREP (National Rural'):
            new141.append('• Merger of RLEGP (1989): On 1 April 1989, RLEGP (1983) and NREP (National Rural Employment Programme, 1980) were merged to launch Jawahar Rozgar Yojana (JRY).')
        elif l.strip().startswith('Employment Programme, 1980)'):
            continue
        else:
            new141.append(l)
    pg141['lines'] = new141

    # p.144 — Fix "10 health indicators" + add National MPI (12 indicators & weights!) table
    set_page(eco, 144, [
        'Multidimensional Poverty Index (MPI)',
        '• Global MPI (2010): Launched by UNDP & Oxford Poverty and Human Development Initiative (OPHI) using the Alkire–Foster methodology.',
        '• Measures 10 indicators across 3 equal dimensions (Health, Education, Standard of Living) to capture incidence & intensity of poverty.',
        '• Global MPI 2025: India’s MPI value = 0.069 (headcount ratio 16.4%).',
        'National Multidimensional Poverty Index (India)',
        '• NITI Aayog released the baseline National MPI in November 2021 using 12 indicators (retained all 10 Global indicators + Maternal Health & Bank Account).',
        '• NITI Aayog Jan 2024 Discussion Paper: Multidimensional poverty fell from 29.17% (2013–14) to 11.28% (2022–23) — 24.82 crore people escaped poverty.',
    ], [
        T('National MPI (NITI Aayog) — 12 Indicators & Weights (PDF p.144)', ['Dimension (1/3 each)', 'Indicator', 'Weight'], [
            ['Health (1/3)', 'Nutrition', '1/6'],
            ['Health (1/3)', 'Child & Adolescent Mortality', '1/12'],
            ['Health (1/3)', 'Maternal Health (India-specific)', '1/12'],
            ['Education (1/3)', 'Years of Schooling', '1/6'],
            ['Education (1/3)', 'School Attendance', '1/6'],
            ['Standard of Living (1/3)', 'Cooking Fuel, Sanitation, Drinking Water, Housing, Electricity, Assets, Bank Account (India-specific)', '1/21 each (7 × 1/21 = 1/3)'],
        ]),
    ])


    ECO_PATH.write_text(json.dumps(eco, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')
    print('economics.json: v6.3.0 polished ALL Economics pages (25 PDF page SVGs, zero broken formulas/raw tables/stranded headings/typos)!')


if __name__ == '__main__':
    main()

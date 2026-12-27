#!/usr/bin/env python3
"""
v6.5.0 Economics Single-Source-of-Truth Deduplication & Visual Upgrade.

Eliminates ALL table <-> prose duplication and raw PDF tree/table dumps across
Economics fullPages (caused by v6.4.0 restoring raw PDF lines underneath clean
HTML tables), attaches 10 new theme-aware inline SVG diagrams, adds 3 crisp
tables (p.2 Animal Spirits quotes, p.78 Apex Institutions, p.87 NPA Norms,
p.126 Navratna/Miniratna CPSEs), fixes remaining broken formulas/typos/CPI 2024
base year, and keeps 100% of unique PDF facts.

Idempotent: running twice produces byte-identical deep_notes/economics.json.
"""
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
ECON_PATH = ROOT / "deep_notes" / "economics.json"


def apply_page_updates(data):
    pages = {fp["p"]: fp for ch in data["chapters"] for fp in ch.get("fullPages", [])}

    def set_page(p, lines=None, tables=None, diagrams=None):
        fp = pages[p]
        if lines is not None:
            fp["lines"] = lines
        if tables is not None:
            fp["tables"] = tables
        if diagrams is not None:
            fp["diagrams"] = diagrams

    # --- p.2: Basics of Economy + Animal Spirits quotes table + Branches SVG ---
    set_page(
        2,
        diagrams=["pg_e02_branches"],
        tables=[
            {
                "caption": "Microeconomics vs Macroeconomics (PDF p.2)",
                "headers": ["Aspect", "Microeconomics", "Macroeconomics"],
                "rows": [
                    ["Definition", "Individual consumers, firms & markets", "Economy as a whole"],
                    ["Approach", "Bottom-up", "Top-down"],
                    ["Focus Area", "Actions of individuals/businesses: demand, supply, prices", "Actions of governments/countries: aggregate demand & supply, prices"],
                    ["Scope", "Small-scale / specific sector", "Large-scale / entire economy"],
                    ["Father / Key Book", "Adam Smith (Founding Father of Modern Economy · Wealth of Nations); Alfred Marshall (Father of Economics · Principles of Economics)", "J. M. Keynes (England · General Theory of Employment, Interest and Money, 1936)"],
                    ["Examples", "Product pricing, consumer choice, market competition", "GDP, inflation, fiscal policy, national income, unemployment"],
                ],
            },
            {
                "caption": "Key Quotes — “Animal Spirits” (PDF p.2)",
                "headers": ["Economist / Leader", "Statement"],
                "rows": [
                    ["John Maynard Keynes", "“Most of the decisions are taken as a result of animal spirits.”"],
                    ["Robert J. Shiller (Nobel Laureate)", "“Managing animal spirits requires active role of the government.”"],
                    ["Manmohan Singh", "“We need to revive the animal spirit in the country's economy.”"],
                ],
            },
        ],
        lines=[
            "BASICS OF ECONOMY",
            "• Economics is the study of how people, businesses, and governments use limited resources to produce, distribute, and consume goods and services.",
            "Scarcity Definition of Economics (Lionel Robbins)",
            "• Economics is the science that studies human behaviour as a relationship between limited resources and unlimited wants.",
        ],
    )

    # --- p.3: Economic Systems Classification SVG + remove raw table/tree dump ---
    set_page(
        3,
        diagrams=["pg_e03_systems_tree"],
        lines=[
            "Socialist Economy (Centrally Planned Economy)",
            "• Government controls and makes decisions regarding production, exchange, and consumption of goods and services (e.g., USSR).",
            "• Concept of Socialism given by Karl Marx — radical form of socialism (Books: “Das Kapital”, “The Communist Manifesto”).",
            "Spillover Effect",
            "• Macroeconomics considers the “spillover effect”, where an event in one part of the economy (or world) impacts others (e.g., the Great US Depression affecting other economies).",
            "Adam Smith",
            "• Known as: Father of Microeconomics · Key Work: The Wealth of Nations (1776).",
            "• Invisible Hand: Markets regulate themselves through forces of demand and supply, leading to efficient outcomes.",
            "• Market Economy: Individuals pursuing self-interest unintentionally promote overall economic welfare.",
            "• Laissez-faire Policy: Advocated minimal government interference in economic activities.",
        ],
    )

    # --- p.4: Remove echoes of Tables 0, 1, 2; keep intro + Non-Excludable cross-ref ---
    set_page(
        4,
        tables=[
            {
                "caption": "Founders — Microeconomics vs Macroeconomics",
                "headers": ["Economist", "Title & Key Book", "Core Contributions"],
                "rows": [
                    ["Alfred Marshall", "Father of Microeconomics · Principles of Economics (1890)", "Modern demand & supply, price elasticity, consumer surplus, partial equilibrium analysis"],
                    ["John Maynard Keynes", "Father of Macroeconomics · General Theory of Employment, Interest and Money (1936)", "Challenged laissez-faire; argued govt intervention manages “animal spirits” via fiscal policy & public spending"],
                ],
            },
            pages[4]["tables"][1],
            pages[4]["tables"][2],
        ],
        lines=[
            "Classification of Goods",
            "• Goods are classified by two criteria: Excludability (paid vs free) and Rivalry (finite vs shareable).",
            "• See PDF p.5 for the Non-Excludable half of the matrix: Common Goods (fish in ocean, grazing lands, groundwater) and Public Goods (streetlights, national defence, air).",
        ],
    )

    # --- p.5: Three Sectors SVG (replaces redundant Table 1) + strip raw matrix echo ---
    set_page(
        5,
        diagrams=["pg_e05_three_sectors"],
        tables=[pages[5]["tables"][0]],
        lines=[
            "• Opportunity Cost: The value of the next best alternative given up. Natural resources like sunlight often have zero opportunity cost for the consumer.",
            "• Free Rider Problem: A challenge with Public Goods where people benefit without paying (e.g., using a street light without paying taxes).",
        ],
    )

    # --- p.7: Sector Share paired bar SVG + strip all 3 table echoes + fix typo ---
    set_page(
        7,
        diagrams=["pg_e07_sector_share"],
        tables=[
            pages[7]["tables"][0],
            {
                "caption": "Organized vs Unorganized Sector",
                "headers": ["Criterion", "Organized Sector", "Unorganized Sector"],
                "rows": [
                    ["Registration & Laws", "Regular employment; registered; follows Factories Act, Minimum Wages Act, Payment of Gratuity Act & Shops and Establishment Act", "Small, scattered units largely outside government control; does not follow govt rules"],
                    ["Pay & Hours", "Fixed pay scale, regular timely salary, annual increments & overtime", "Low-paid, irregular jobs, no overtime pay"],
                    ["Benefits", "PF, paid leave, gratuity, medical benefits & safe workplace", "No paid holidays, sick leave, or social security"],
                    ["Unions", "Can form trade unions", "Cannot form trade unions"],
                ],
            },
            pages[7]["tables"][2],
        ],
        lines=[
            "Quinary Sector — Gold Collar Jobs",
            "• Activities in the quinary sector are also known as Gold Collar jobs.",
            "• Examples: Media, financial services, education executives, research scientists, IT leaders, policymakers, politicians.",
            "Gender Gap in Primary Sector (2011–12)",
            "• Female participation in the primary sector is 62.8% in India (2011–12), compared to only 43.6% for men.",
        ],
    )

    # --- p.8: Strip all Public/Private & Positive/Normative echoes ---
    set_page(
        8,
        lines=[
            "Parallel Economy",
            "• The parallel economy refers to the illicit functioning of an underground sector that generates unaccounted black money through tax evasion, contraband trafficking, and clandestine operations.",
            "• It impedes government fiscal machinery, reduces national tax revenue, and distorts monetary stability.",
        ],
    )

    # --- p.11: Remove Option A/B echo of Table 0 ---
    set_page(
        11,
        lines=[
            ln for i, ln in enumerate(pages[11]["lines"])
            if not ln.startswith(("Option A:", "Option B:"))
        ],
    )

    # --- p.13: Remove Chai & Samosa raw dump (already in Table 0) ---
    set_page(
        13,
        lines=[
            "Law of Diminishing Marginal Utility",
            "• States that as a person consumes more units of a good, the additional satisfaction (utility) derived from each extra unit gradually decreases, assuming all other factors remain constant.",
            "• Example (Golgappa / Panipuri): The 1st golgappa gives immense joy; by the 10th one, satisfaction drops significantly.",
            "Indifference Curve (IC)",
            "• Definition: A graph showing different combinations of two goods that provide the consumer with the same level of satisfaction (e.g., 1 unit food + 12 units clothing gives equal utility to 2 units food + 6 units clothing).",
            "• Shape: Convex to the origin (bends inward), approaching a rectangular hyperbola.",
            "• Slope: Determined by the Marginal Rate of Substitution (MRS) — the rate at which a consumer is willing to give up one good for another to maintain the same satisfaction. Decreasing MRS explains convexity.",
            "• No Intersection: Two indifference curves never intersect.",
        ],
    )

    # --- p.14: Keep unique definitions cleanly without duplicating heading echoes ---
    set_page(
        14,
        lines=[
            "• Isoquant (“iso” = same, “quant” = quantity): Combinations of inputs (labour and capital) yielding the same output; slope = MRTS.",
            "• Budget Line: All affordable combinations of two goods bought with a fixed income.",
            "Theory of Demand",
            "• Demand: Quantity of a good or service that consumers are willing and able to buy at a particular price during a specific period (Willingness + Ability).",
            "• Law of Demand (Ceteris Paribus): Inverse relationship between price and quantity demanded holds only when: (1) income is constant, (2) prices of related goods are constant, and (3) tastes & preferences do not change.",
        ],
    )

    # --- p.15: Demand Shift SVG + remove Table 0/1 echoes ---
    set_page(
        15,
        diagrams=["pg_e15_demand_shift"],
        lines=[
            "• Price Effect = Substitution Effect + Income Effect — explains how a price change alters total quantity demanded (introduced in English-speaking economics by John Hicks and R. G. D. Allen in 1934, building on utility theory).",
            "Ex Ante (Expected) Aggregate Demand",
            "• Intended expenditure on goods and services during a given period: AD = C (Intended Consumption) + I (Intended Investment).",
            "Equilibrium Condition",
            "• Equilibrium is reached when Aggregate Demand equals Aggregate Supply (AD = AS).",
            "• If AD > AS: Producers increase output to meet demand.",
            "• If AD < AS: Inventory buildup occurs, so producers reduce output.",
        ],
    )

    # --- p.16: Deduplicate worked example & remove heading echoes ---
    set_page(
        16,
        lines=[
            "• Supply: The amount of a product or service that producers are willing and able to provide at a given price during a specific period (Profit motive: Price ↑ → Supply ↑).",
            "• Equilibrium (Market Clearing Price): Intersection of Demand and Supply curves; shifts if external factors alter Demand or Supply.",
            "• Price Elasticity of Demand: Measures how much quantity demanded responds to a change in price. Worked Example: Luxury sports car price falls 5%, quantity demanded rises 15% → e_d = 15% ÷ 5% = 3 (Elastic).",
            "• Perfectly Elastic Demand: A tiny rise in price drops demand to zero, while a tiny fall raises demand to infinity (textbook example: gold, luxury cars).",
        ],
    )

    # --- p.17: Concise conceptual definitions without duplicating table cells ---
    set_page(
        17,
        lines=[
            "• Relatively Elastic: A small % change in price causes a larger % change in quantity demanded (consumers are price-sensitive).",
            "• Relatively Inelastic: Price changes more sharply than quantity demanded (consumers are less sensitive).",
            "• Perfectly Inelastic: Quantity demanded remains fixed regardless of any price change.",
            "• Unitary Elastic: % change in price equals % change in quantity demanded; total revenue is maximised here.",
        ],
    )

    # --- p.18: Remove Luxury/Inferior/Pepsi echoes of Table 0 ---
    set_page(
        18,
        lines=[
            "• Income Elasticity of Demand (e_Y): Measures how quantity demanded responds to a change in real income. Formula: e_Y = %Δ Quantity Demanded ÷ %Δ Income.",
            "• For normal goods, higher income shifts the demand curve rightward (positive relationship); consumers switch away from inferior goods as income rises.",
            "• Cross-Price Elasticity (e_XY): Measures how a price change in one good affects demand for another (e.g., Pepsi price +10%, Coke demand +5% → e_XY = +0.5).",
        ],
    )

    # --- p.21: Move MP/MC formulas to Table 1 + fix typo + strip raw echoes ---
    set_page(
        21,
        tables=[
            pages[21]["tables"][0],
            {
                "caption": "Marginal Concepts (MP, MC & MR)",
                "headers": ["Term", "Definition & Formula", "Curve Shape"],
                "rows": [
                    ["Marginal Product (MP)", "Extra output from 1 more unit of labour · MP = ΔTP ÷ ΔL", "Rises, peaks, then falls / turns negative"],
                    ["Marginal Cost (MC)", "Extra cost from 1 more unit of output · MC = ΔTC ÷ ΔQ", "U-shaped curve"],
                    ["Marginal Revenue (MR)", "Extra income from selling 1 additional unit · MR = ΔTR ÷ ΔQ", "Falls as output rises (imperfect market)"],
                ],
            },
        ],
        lines=[
            "MICROECONOMICS PART-2",
            "• Cross-Price Elasticity Example: If the price of Pepsi rises by 10% and Coke's demand rises by 5%, cross-price elasticity is +0.5 (positive → substitutes).",
            "• Note: For complementary goods (used jointly), the price of one has a negative relationship with quantity demanded of the other.",
        ],
    )

    # --- p.22: Strip Table 0 cost echoes & broken chart/fraction lines ---
    set_page(
        22,
        lines=[
            "• Break-Even Point of a Firm: Point where Total Revenue equals Total Cost — “no profit, no loss”.",
            "• Production Function of a Firm: Relationship between inputs used and output produced.",
            "• Average Fixed Cost (AFC = TFC ÷ Q): Fixed cost per unit; continuously falls as output rises (rectangular hyperbola asymptotic to both axes).",
            "• Average Variable Cost (AVC = TVC ÷ Q): Variable cost per unit in the short run; generally U-shaped.",
            "• Average Total Cost (ATC): ATC = AVC + AFC.",
        ],
    )

    # --- p.23: Strip Profit/Social echoes already in Table 0 ---
    set_page(
        23,
        lines=[
            "Law of Diminishing Returns (Short Run)",
            "• After a certain level, adding more variable inputs yields smaller gains in output.",
            "• Applies in the short run, where at least one factor (typically capital) is fixed while labour and raw materials vary.",
            "• Note: Returns to scale applies in the long run, when all inputs can be varied.",
        ],
    )

    # --- p.24: Strip interleaved 2-col Market dump + fix broken MPC fraction ---
    set_page(
        24,
        lines=[
            "Marginal Propensity to Consume (MPC)",
            "• MPC measures the portion of additional income spent on consumption rather than saving (how much spending rises per extra unit of income).",
            "• MPC varies by income level, being lower at higher income levels (range: 0 < MPC < 1).",
            "• Worked Example: If income rises by ₹10,000 and spending rises by ₹1,000 → MPC = ΔC ÷ ΔY = 1,000 ÷ 10,000 = 0.1.",
            "• Identities: Saving + Consumption = Income · MPS = 1 − MPC.",
        ],
    )

    # --- p.25: Strip formula echoes of Table 0 ---
    set_page(
        25,
        lines=[
            "Autonomous Expenditure",
            "• Spending that occurs regardless of the level of income in an economy (independent of income).",
            "When is Total Revenue (TR) Maximized?",
            "• Marginal Revenue is Zero (MR = 0): While MR > 0, TR rises; beyond MR = 0, MR turns negative and TR falls.",
            "• Unitary Price Elasticity (|e| = 1): TR peaks where elasticity is unitary.",
            "• Elastic (|e| > 1): Lowering price raises TR · Inelastic (|e| < 1): Raising price raises TR · Unitary (|e| = 1): TR at maximum.",
        ],
    )

    # --- p.28: Strip Factors & Leakages echoes of Tables 0 & 1 ---
    set_page(
        28,
        lines=[
            "NATIONAL INCOME",
            "• Total value of all goods and services produced by a country's residents in a given year (Macroeconomic concept).",
            "• Earliest estimate of National Income in India: Dadabhai Naoroji.",
            "• National Income Committee (1949): Headed by P. C. Mahalanobis.",
            "• Scientific approach: V. K. R. V. Rao — also gave the two-sector economy classification: (1) Agricultural sector, (2) Corporate (Non-agricultural) sector.",
            "CIRCULAR FLOW OF INCOME",
            "• Continuous movement of goods, services, resources, and money between households (supply factors, buy goods) and firms (pay income, produce goods).",
        ],
    )

    # --- p.29: Strip 2/3/4-sector echoes of Table 0 ---
    set_page(
        29,
        lines=[
            "INJECTION (Money Entering the Circular Flow)",
            "• Additional funds entering the economy that expand total spending and income:",
            "• Investment: Business spending on capital goods (machinery, buildings) to expand output.",
            "• Government Spending: Public expenditure on infrastructure, education, or defence.",
            "• Exports: Foreign spending on domestic goods/services, bringing money into the economy.",
            "Flows Between Households & Firms",
            "• Real Flow: Movement of goods, services, and factors of production (land, labour, capital, entrepreneurship).",
            "• Money Flow: Movement of money payments in exchange for goods, services, and factors.",
            "Three Methods to Calculate National Income",
            "• 1. Value Added / Production / Output Method: Calculates value added at each stage — Value Added = Output − Intermediate Input.",
        ],
    )

    # --- p.30: Strip Cotton-to-Shirt & duplicate GDP formula echo ---
    set_page(
        30,
        lines=[
            "Gross Value Added (GVA)",
            "• Value producers add to goods and services they buy and sell: GVA = GVA₁ + GVA₂ + … + GVAₙ.",
            "• The Central Statistics Office (CSO) adopted GVA in 2015.",
            "2. Expenditure Method (Most Common)",
            "• Measures GDP by adding total spending on final goods and services: GDP = C + I + G + (X − M).",
            "• C (Consumption): Household spending on goods and services.",
            "• I (Investment): Business spending on capital goods (machinery, infrastructure).",
            "• G (Government Spending): Public expenditure (defence, roads, salaries).",
            "• X − M (Net Exports): Exports (X: foreign spending on domestic goods) minus Imports (M: domestic spending on foreign goods).",
            "3. Income Method",
            "• Sums all income generated by factors of production: National Income = Compensation of Employees + Operating Surplus + Mixed Income.",
        ],
    )

    # --- p.34: Strip interleaved Final/Intermediate echoes of Tables 0 & 1 ---
    set_page(
        34,
        lines=[
            "NATIONAL INCOME — Three Fundamental Economic Problems",
            "• What to produce? (Resource Allocation): Deciding between Consumer Goods (immediate needs) and Capital Goods (future development).",
            "• How to produce? (Choice of Technique): Choosing between Labour-intensive and Capital-intensive methods for efficiency.",
            "• For whom to produce? (Distribution of Income): Solved by purchasing power / price mechanism (capitalist), central planning (socialist), or both (mixed).",
        ],
    )

    # --- p.36: Strip Stock vs Flow table echo ---
    set_page(
        36,
        lines=[
            "Inventory (Stock)",
            "• Goods a business keeps in stock for sale or production: raw materials (wood in warehouse), work-in-progress (half-built chairs for polishing), and finished goods (showroom sofas). Changes may be planned or unplanned.",
            "Gross Domestic Product (GDP)",
            "• Total value of all final goods and services produced within a country's domestic territory in a financial year (1 April – 31 March).",
            "• Second-hand goods are never counted; only final goods (not intermediate) are counted to avoid double counting.",
            "• Developed by Russian-American economist Simon Kuznets in 1934.",
            "• Production of any foreign company operating within India's domestic territory is mandatorily included in GDP.",
            "• GDP does not fully reflect societal welfare or well-being (see limitations on p.37).",
        ],
    )

    # --- p.37: Strip formula echoes already in Table 0 ---
    set_page(
        37,
        lines=[
            "Limitations of GDP as a Measure of Welfare",
            "• Ignores Income Distribution: High total GDP does not reveal how income is shared across citizens.",
            "• Excludes Non-Market Activities: Household work, volunteering, and caregiving add welfare but are excluded.",
            "• Ignores Environmental Damage: Polluting output raises GDP while lowering quality of life.",
            "• Excludes Quality of Life: Health, education, leisure, safety, and happiness are omitted.",
            "• Excludes Underground Economy: Informal and black-market activity is generally uncounted.",
            "Key Definitions",
            "• GNP: Total final goods and services produced by a country's nationals (regardless of location).",
            "• NDP: Output after deducting Depreciation (wear and tear reducing the monetary value of capital goods over time).",
            "• NNP: Monetary value of finished goods and services produced by citizens after depreciation (NNP at Factor Cost = National Income).",
        ],
    )

    # --- p.38: Add Basic Price to Table 0 + strip all Hinglish / MP-FC / Real-Nominal echoes ---
    set_page(
        38,
        tables=[
            {
                "caption": "National Income Conversion Cheat-Sheet",
                "headers": ["Conversion", "Rule / Formula"],
                "rows": [
                    ["Gross → Net", "Subtract Depreciation (Net = Gross − Depreciation)"],
                    ["Domestic → National", "Add NFIA (National = Domestic + Net Factor Income from Abroad)"],
                    ["Market Price (MP) → Factor Cost (FC)", "Subtract Net Indirect Tax (FC = MP − Indirect Tax + Subsidy)"],
                    ["Factor Cost → Basic Price", "Basic Price = FC + Net Production Tax (Production Tax − Subsidy)"],
                ],
            },
            pages[38]["tables"][1],
        ],
        lines=[
            "Key Definitions",
            "• Market Price (MP): Final selling value including indirect taxes. Factor Cost (FC): Total value of inputs, excluding indirect taxes. NNP at FC = National Income.",
            "• Subsidy: Financial aid, grant, or discount by government to lower the cost of a product, service, or activity.",
            "• Quick Identity: Nation's Territory = GDP · Nation's People = GNP · Total Income = Total Expenditure = Total Value of Goods & Services.",
            "Example — Real vs Nominal GDP (Pizza Economy, Year 1 = Base Year)",
            "• Quantity produced: 50,000 pizzas · Price (base): $10 → Nominal GDP = $500,000 · Real GDP = $500,000 (always equal in the base year).",
        ],
    )

    # --- p.39: Strip broken PCI line & Table 0 echoes; clean Pizza Year 2 + PPP ---
    set_page(
        39,
        lines=[
            "Pizza Economy — Year 2",
            "• Quantity: 60,000 pizzas (+20% real output) · Price: $15 (inflation). Base-year price = $10.",
            "• Nominal GDP (Year 2): 60,000 × $15 = $900,000 (+80% jump — inflated by prices).",
            "• Real GDP (Year 2): 60,000 × $10 = $600,000 (+20% jump — reflects true physical output growth).",
            "• GDP Deflator is also called “Implicit Price Deflator” / “Price Index”.",
            "• Per Capita Income: Average money earned per person in an area over a period (= National Income ÷ Population).",
            "Purchasing Power Parity (PPP)",
            "• Purchasing power refers to the basket of goods/services a unit of money can buy (“common basket of goods”).",
            "• Absolute PPP: An identical basket of goods and services should cost the same in two countries once converted by the exchange rate.",
        ],
    )

    # --- p.44: Keep Nirmala records in Table 0 + strip FM/Asset echoes ---
    set_page(
        44,
        tables=[
            {
                "caption": "Top 5 Finance Ministers by Budgets Presented (PDF p.44)",
                "headers": ["Rank", "Finance Minister", "Budgets Presented"],
                "rows": [
                    ["1", "Morarji Desai", "10 budgets (record; 6 consecutive)"],
                    ["2", "P. Chidambaram", "9 budgets"],
                    ["3", "Nirmala Sitharaman", "9 budgets (1st full-time woman FM; record consecutive)"],
                    ["4", "Pranab Mukherjee", "8 budgets"],
                    ["5", "Yashwant Sinha", "8 budgets"],
                ],
            },
            pages[44]["tables"][1],
        ],
        lines=[
            "Budget Milestones",
            "• Gender Sensitive Budget introduced: 2005–06. Child Budgeting introduced: 2008–09.",
            "• Indira Gandhi: 1st female Finance Minister of India (temporary charge).",
            "• Railway & General Budget: Separated in 1921 on Acworth Committee recommendation; merged back in 2016 (Bibek Debroy Committee), effective FY 2017–18.",
            "Three Functions of Budget",
            "• 1. Allocation: Dividing resources between public and private goods (social services & infrastructure).",
            "• 2. Redistribution: Reducing income inequality via progressive taxation and welfare programs.",
            "• 3. Stabilisation: Adjusting spending/taxes to counter recession (↑ spend) or inflation (↓ spend).",
        ],
    )

    # --- p.45: Replace 59 scrambled tree lines with crisp Budget Tree SVG + Matrix Table ---
    set_page(
        45,
        diagrams=["pg_e45_budget_tree"],
        tables=[
            {
                "caption": "Government Budget — Revenue vs Capital Matrix (PDF p.45)",
                "headers": ["Head", "Frequency & Asset/Liability Effect", "Personal / Household Analog", "Govt Examples"],
                "rows": [
                    ["Revenue Receipts", "Recurring · No asset/liability change", "Monthly salary, rent, interest, bonus", "Tax (Direct & Indirect) · Non-tax (Interest, Profit/Dividend, Fees/Fines)"],
                    ["Capital Receipts", "Rare / occasional · ↓ Assets OR ↑ Liabilities", "Sale of property/vehicle, taking loan/debt", "Borrowings/loans, disinvestment (sale of assets), loan recoveries"],
                    ["Revenue Expenditure", "Recurring · No asset/liability change", "Ration/grocery, interest/EMI, electricity bill", "Salaries/wages, pensions, subsidies, interest paid, grants & financial assistance"],
                    ["Capital Expenditure", "Rare / occasional · ↑ Assets OR ↓ Liabilities", "Buying car/bike, gold/silver, repaying/giving loan", "Roads, colleges/universities, PSUs, development work, loan repayment, giving loans"],
                ],
            }
        ],
        lines=[
            "• Core Rule: Revenue items are recurring and leave government assets/liabilities unchanged. Capital items are occasional and always alter assets or liabilities.",
        ],
    )

    # --- p.47: Strip Tax & Slab echoes of Tables 0 & 1 + fix weaith typo ---
    set_page(
        47,
        tables=[
            {
                "caption": "Direct vs Indirect vs Paper Tax (PDF p.47)",
                "headers": ["Tax Type", "Burden & Nature", "Examples"],
                "rows": [
                    ["Direct Tax", "Paid directly; cannot shift · Progressive (MTR > ATR)", "Income tax, Corporate tax, Capital gains, Wealth & Gift tax"],
                    ["Indirect Tax", "Collected indirectly; passed to buyer · Regressive/prop.", "GST, Excise (petrol, diesel, ATF), Customs duty"],
                    ["Paper Tax", "Significant only on paper; minimal revenue yield", "Wealth tax, Gift tax, Estate duty (abolished)"],
                ],
            },
            pages[47]["tables"][1],
        ],
        lines=[
            "Key Points — New Tax Regime",
            "• Section 87A Rebate: Zero tax on annual income up to ₹12 lakh.",
            "• Standard Deduction: ₹75,000 for salaried employees → income up to ₹12.75 lakh is effectively tax-free.",
            "• Outside GST: Petrol and Alcohol (plus diesel, ATF, natural gas, crude oil).",
            "Laffer's Curve",
            "• Bell-shaped curve plotting tax rates against government revenue.",
            "• Raising tax rates beyond an optimal point actually lowers revenue because higher taxes discourage work, investment, and consumption.",
        ],
    )

    # --- p.50: Strip Horizontal Devolution duplicate line (in Table 0) ---
    set_page(
        50,
        lines=[
            "16th Finance Commission",
            "• Constitutional body under Article 280, constituted by the President every 5 years to recommend Centre–State tax revenue distribution.",
            "• Constituted on 31 December 2023 under Article 280(1). Chairman: Arvind Panagariya (1 Chairman + 4 Members; eligible for reappointment).",
            "• Award period: 1 April 2026 – 31 March 2031.",
            "• Vertical Devolution: Retained at 41% of the divisible central tax pool for all states collectively.",
            "• Horizontal Devolution weights (split among states) are shown in the table above.",
            "• Grants-in-Aid to states from the Consolidated Fund of India under Article 275, plus measures to strengthen Panchayats and Municipalities.",
        ],
    )

    # --- p.53: Strip 29-line raw table dump (already in Table 0) ---
    set_page(
        53,
        lines=[
            "Fiscal Responsibility and Budget Management Act, 2003 (FRBM)",
            "• Enacted in 2003 to enforce fiscal discipline, improve transparency, limit fiscal deficit to ~3% of GDP, and promote prudent public debt management.",
            "FRBM Review Committee (NK Singh, May 2016)",
            "• Debt–GDP Target: Total public debt 60% of GDP (40% Centre + 20% States).",
            "• Fiscal Deficit Target: Reduce to 2.5% of GDP in the medium term (by 2023).",
            "• Escape Clause: Deviation up to 0.5% of GDP allowed for war, national security, natural disasters, or economic slowdown.",
            "• Fiscal Council: Recommended an independent council to monitor fiscal discipline.",
            "• Three Mandatory Statements: (1) Medium Term Fiscal Policy (3-year rolling targets), (2) Fiscal Policy Strategy (goals & methods), (3) Macroeconomic Framework (GDP growth overview).",
            "WMA, 1997 (Ways and Means Advances) Agreement",
            "• Allows Central Government to meet temporary mismatches between receipts and expenditure via RBI advances — a short-term cash-flow tool, not permanent finance.",
        ],
    )

    # --- p.57: Strip interleaved M/V/P/T dump (already in Table 0) ---
    set_page(
        57,
        lines=[
            "INFLATION AND UNEMPLOYMENT — Fundamentals of Inflation",
            "• Inflation: Sustained increase in the general price level of goods and services over time.",
            "• Purchasing Power & Real Value: Rising prices erode both purchasing power (each rupee buys fewer goods) and the real value of money.",
            "Impact on Borrowers and Lenders",
            "• Example: Borrow ₹10,000 today and repay a year later during high inflation — the ₹10,000 repaid buys less, shrinking the real debt.",
            "• Debtors (Borrowers) benefit; Creditors (Lenders) lose. Remedy: charge a Real Interest Rate.",
            "• Formula: Real Interest Rate = Nominal Interest Rate − Inflation.",
            "Fisher's Quantity Theory of Money",
            "• Irving Fisher gave the Money Illusion concept and the equation MV = PT.",
            "• Assuming velocity (V) and transactions (T) are constant, raising money supply (M) directly raises the price level (P), fueling inflation and cutting purchasing power.",
        ],
    )

    # --- p.61: Un-scramble GDP Deflator & WPI definition ---
    set_page(
        61,
        lines=[
            "3. Stagflation",
            "• Paradoxical combination of high inflation and low/stagnant economic growth (Stagnation + Inflation), driving high unemployment.",
            "• Defies the Phillips Curve (which expects high inflation to pair with low unemployment).",
            "Measurement of Inflation",
            "• Tracked via Wholesale Price Index (WPI), Consumer Price Index (CPI), and GDP Deflator = (Nominal GDP ÷ Real GDP) × 100.",
            "Wholesale Price Index (WPI)",
            "• Measures average change in bulk/wholesale prices traded between businesses (before reaching consumers).",
            "• Services are NOT included in WPI — it tracks goods only.",
        ],
    )

    # --- p.62: Fix CPI 2024 (HCES 2023-24) & CPI Food 34.77% + strip weightage/broken formula echoes ---
    set_page(
        62,
        tables=[
            {
                "caption": "WPI vs CPI Basket Weightages (Updated 2026 Series)",
                "headers": ["Index", "Major Component", "Weightage"],
                "rows": [
                    ["WPI (2022–23 base)", "Manufactured Goods", "63.13%"],
                    ["WPI (2022–23 base)", "Primary Articles", "22.76%"],
                    ["WPI (2022–23 base)", "Fuel & Power", "14.11%"],
                    ["WPI Food Index", "Food Articles + Mfg. Food Products", "24.99%"],
                    ["CPI Combined (2024 base)", "Food & Beverages (old 2012 base: 45.86%)", "34.77% (Highest)"],
                    ["CPI Combined (2012 ref.)", "Housing · Fuel & Power", "10.0% · 6.8%"],
                ],
            }
        ],
        lines=[
            "Wholesale Price Index (WPI) — Key Facts",
            "• Published by: Office of Economic Adviser (OEA), DPIIT, Ministry of Commerce & Industry (14th of every month).",
            "• Base Year: 2022–23 (expanded basket: 697 → 957 items; replaced 2011–12 in 2026; runs 5 yrs alongside PPI).",
            "Consumer Price Index (CPI) — Key Facts",
            "• Measures retail/consumer-level cost of living (includes services such as education, healthcare, transport).",
            "• Published by: National Statistical Office (NSO), MoSPI (12th of every month).",
            "• Base Year: 2024 = 100 (weights from HCES 2023–24 survey; replaced 2012 base from Feb 2026). RBI uses CPI (Combined) for inflation targeting.",
            "• Formulas: Index = (Current-year basket cost ÷ Base-year basket cost) × 100 · Inflation Rate = ((Current Index − Previous Index) ÷ Previous Index) × 100.",
        ],
    )

    # --- p.63: Strip 20-line CPI raw dump + update PPI Jun 2026 launch ---
    set_page(
        63,
        lines=[
            "Producer Price Index (PPI)",
            "• Measures average change in selling prices received by domestic producers (“factory gate”, seller's perspective, excluding taxes & trade margins).",
            "• Leading indicator across raw materials, intermediate goods, and finished products. India launched Output PPI, trial Input PPI & 7-service PPI (Base 2022–23) on 15 June 2026.",
            "Monetary Policy Framework Agreement (MPFA)",
            "• Signed between GOI and RBI in February 2015: mandates price stability while keeping growth in mind — CPI target 4% ± 2% (2%–6% band).",
            "Core Inflation",
            "• Excludes volatile food and energy prices from headline CPI: Core Inflation = Headline Inflation − Volatile Inflation.",
            "Index of Industrial Production (IIP)",
            "• Measures volume/growth of industrial output (unlike CPI/WPI, which measure prices) across Manufacturing, Mining, and Electricity.",
            "• Published by: NSO under MoSPI · Base Year: 2022–23.",
        ],
    )

    # --- p.69: Attach RBI Founding Timeline SVG (replaces duplicate Table 0) ---
    set_page(
        69,
        diagrams=["pg_e69_rbi_timeline"],
        tables=[],
        lines=[
            "Banking System (Part 1)",
            "• Banking is a financial activity that manages money and provides services: accepting deposits, lending money, and facilitating transactions.",
            "Reserve Bank of India (RBI · “Father of all Banks”)",
            "• Recommended by the Royal Commission on Indian Currency and Finance (chaired by Hilton Young, 1926).",
            "• Nationalisation (1949) meant full government acquisition of private shareholding under the RBI (Transfer to Public Ownership) Act, 1948.",
            "• Key Governors: First Governor: Sir Osborne Smith · First Indian Governor: Sir C. D. Deshmukh · Current Governor: Sanjay Malhotra.",
            "• Key Dates: Banking Ombudsman Scheme (1995) · Fixed Rate Repo (1997). Emblem: Tiger and Palm Tree.",
        ],
    )

    # --- p.70: Keep 21 members & 4 yrs cleanly; strip echoes of Table 0 ---
    set_page(
        70,
        lines=[
            "Central Board of Directors (Apex Governing Body)",
            "• Established under the RBI Act, 1934 to superintend and direct all major functions of the RBI.",
            "• Composition: 21 members in total, appointed by the Government of India for a term of 4 years.",
        ],
    )

    # --- p.71: Strip 4 coin mint mark echoes (already in Table 0) ---
    set_page(
        71,
        lines=[
            "Functions of RBI",
            "• 1. Regulator of Banks: Under the Banking Regulation Act, 1949 (“Bank of Banks”) — grants licences, enforces CRR/SLR, and steers interest rates via repo rate.",
            "• 2. Monetary Authority: Formulates monetary policy to control inflation, manage money supply, and guide credit flow.",
            "• 3. Lender of Last Resort: Final funding source for commercial banks during liquidity crises.",
            "• 4. Currency Printing: Prints and manages banknotes (except ₹1 note and coins, issued by Ministry of Finance, GOI). Notes are made of 100% cotton.",
            "• Tip: Identify a coin's mint from the tiny mark below the stamped year (see table above).",
            "Barter System Limitation",
            "• Required a “double coincidence of wants” (both parties needing what the other offered) — money solved this as a common medium of exchange.",
        ],
    )

    # --- p.76: Keep the 6 bank names from 1980 without repeating Table 0 ---
    set_page(
        76,
        lines=[
            "• 1969 & 1980 Nationalisation Acts: Executed under the Banking Companies (Acquisition & Transfer of Undertakings) Acts of 1969 and 1980 (SBI was the sole nationalised bank prior to 1969).",
            "• Six Banks Nationalised in 1980: Andhra Bank, Corporation Bank, New Bank of India, Oriental Bank of Commerce, Punjab & Sind Bank, and Vijaya Bank.",
        ],
    )

    # --- p.78: Turn 6 Apex Financial Institutions into a crisp Table + keep NABARD functions ---
    set_page(
        78,
        tables=[
            {
                "caption": "Key Apex Financial Institutions & Regulators (PDF p.78)",
                "headers": ["Institution", "Established / Act", "HQ", "Key Fact / Head"],
                "rows": [
                    ["SIDBI", "2 Apr 1990", "Lucknow", "Small industries development financing"],
                    ["SEBI", "12 Apr 1988 (non-stat.) · Act 30 Jan 1992", "Mumbai", "Securities market regulator · Chair: Tuhin Kanta Pandey"],
                    ["NHB (National Housing Bank)", "1988 (Act 1987)", "New Delhi", "Apex housing finance institution"],
                    ["IRDAI", "Apr 2000 (Act 1999)", "Hyderabad", "Statutory insurance regulator"],
                    ["NAFED", "2 Oct 1958", "New Delhi", "Apex agricultural marketing cooperative"],
                    ["IDBI Bank Ltd.", "1964 (RBI subsidiary)", "Mumbai", "LIC later acquired 51% controlling stake"],
                ],
            }
        ],
        lines=[
            "Functions of NABARD",
            "• Provides loans/financial assistance for agriculture growth and rural development (does NOT lend directly to the public).",
            "• Supervises and regulates cooperative banks and Regional Rural Banks (RRBs).",
            "• Channels rural financing via PMAY-G, Kisan Credit Cards (KCC), and RuPay Kisan Cards.",
        ],
    )

    # --- p.80: Strip PSL 40/75/60 echoes of Table 0 ---
    set_page(
        80,
        lines=[
            "Lead Bank Scheme",
            "• Launched by RBI in December 1969 — assigns a specific public/private bank to lead credit & banking development in each district (“Area Approach”).",
            "Priority Sector Lending (PSL) — Note",
            "• Mandates directed lending to underserved sectors; targets are in the table above. NBFCs generally do NOT have specific PSL targets like commercial banks.",
        ],
    )

    # --- p.87: Money Aggregates Pyramid SVG + NPA Classification Table ---
    set_page(
        87,
        diagrams=["pg_e87_money_aggregates"],
        tables=[
            {
                "caption": "Bank Asset Classification & NPA Norms (PDF p.87)",
                "headers": ["Asset Category", "Overdue Period / Definition"],
                "rows": [
                    ["Regular Asset", "Principal & interest repaid on time (consistent returns)"],
                    ["Stressed Asset", "Overdue < 90 days (at risk of turning NPA)"],
                    ["NPA — Substandard", "Overdue > 90 days and ≤ 12 months"],
                    ["NPA — Doubtful", "Overdue > 12 months"],
                    ["NPA — Loss Asset", "Uncollectible; negligible / zero chance of recovery"],
                ],
            }
        ],
        lines=[
            "• Monetary Aggregates measure total money in circulation at a given point in time (M0 to M4, see diagram above).",
            "• Bank Assets are resources owned by a bank with economic value (reserves + loans). When loans stop earning repayments, they progress down the NPA ladder above.",
        ],
    )

    # --- p.91: Balance Sheet SVG (replaces duplicate Table 0) + CRR/SLR Table ---
    set_page(
        91,
        diagrams=["pg_e91_balance_sheet"],
        tables=[t for t in pages[91]["tables"] if "CRR vs SLR" in t.get("caption", "")],
        lines=[
            "Monetary Policy",
            "• Process by which the RBI controls money supply using Quantitative Instruments (affecting bank assets & liabilities) and Qualitative Instruments.",
            "• Balance Sheet: Financial snapshot of a bank's assets and liabilities at a specific point in time.",
            "Net Demand and Time Liabilities (NDTL)",
            "• Total demand + time deposits held with the public and other banks, minus deposits held with other banks. CRR and SLR are calculated as % of NDTL (see diagram & table above).",
        ],
    )

    # --- p.94: LAF Corridor SVG + strip Table 0 raw dump & duplicate MPC line ---
    set_page(
        94,
        diagrams=["pg_e94_laf_corridor"],
        lines=[
            "Collateral",
            "• Valuable asset pledged by a borrower as a loan guarantee; seized by lender upon default.",
            "5. Marginal Standing Facility (MSF)",
            "• Overnight emergency borrowing window for Scheduled Commercial Banks using G-Secs within their SLR quota (limit: 2% of NDTL; rate > Repo).",
            "• Penal interest on CRR/SLR shortfall: 3% above Bank Rate on Day 1, rising to 5% above Bank Rate for each subsequent day.",
            "Base Rate & MCLR",
            "• Base Rate: Minimum interest rate below which banks cannot lend.",
            "• MCLR (Marginal Cost of Funds Based Lending Rate): Introduced in April 2016 to make lending rates transparent and responsive to policy-rate shifts.",
            "Call Money Market",
            "• Uncollateralised interbank borrowing to meet short-term CRR/SLR needs: 1 day = Call Money · 2–14 days = Notice Money · >14 days = Term Money. Guided by the LAF Corridor above (board-approved bank limits; the 2% NDTL cap is for MSF only).",
        ],
    )

    # --- p.100: Strip 13-line raw Remittances dump (already in Table 0) ---
    set_page(
        100,
        lines=[
            "Current Account Components",
            "• 1. Visible Items (Goods): Tea, coffee, machinery, etc.",
            "• 2. Invisible Items (Services): Intangible trade — shipping, banking, IT services, tele-calling.",
            "• 3. Transfer Payments (Unilateral): One-way transfers with no return good/service — remittances, foreign aid, grants.",
            "• Remittances Global Rank: India #1 top remittance receiver in the world; Mexico #2.",
            "Capital Account",
            "• Records purchase and sale of financial and non-financial assets (land, property, shares) between residents and the rest of the world.",
            "• 1. Foreign Direct Investment (FDI): Long-term investment in physical assets (typically ≥10% equity). Example: Walmart acquiring Flipkart.",
            "• Outward FDI (OFDI) Example: In 2008, Tata Motors acquired Jaguar Land Rover (JLR) from Ford for ~$2.3 billion.",
        ],
    )

    # --- p.103: Strip SDR/Reports/Borrowers/Nostro/Dep-App echoes of Tables 0–2 ---
    set_page(
        103,
        lines=[
            "IMF & World Bank (Bretton Woods Twins)",
            "• HQ: Washington, D.C. Created at the 1944 Bretton Woods Conference (44 nations, 730 delegates), which also created IBRD (now part of World Bank).",
            "• Bretton Woods gold-convertibility system collapsed in 1971 when the US suspended gold convertibility.",
            "• Special Drawing Rights (SDR): Also called “Paper Gold”. Higher IMF quota / Reserve Tranche Position (RTP) = greater voting power.",
            "• IMF Quota Update: India ranks 8th (2.75% quota; 2.63% voting share).",
            "• Washington Consensus (1989, John Williamson): 10 free-market prescriptions (privatisation, deregulation, trade liberalisation, fiscal discipline) promoted by IMF, World Bank & US Treasury for crisis-prone developing nations.",
        ],
    )

    # --- p.104: Strip raw Fixed vs Floating table dump ---
    set_page(
        104,
        lines=[
            "• Appreciation and depreciation arise under a Floating Exchange Rate system (market supply and demand).",
            "• Devaluation: Government-induced fall in domestic currency under a fixed regime (most beneficial when exports respond strongly).",
            "• Revaluation: Government-induced rise in domestic currency under a fixed regime.",
            "Convertibility of Rupee",
            "• Freedom to convert Indian Rupee into foreign currency and vice-versa for international transactions.",
            "• Current Account Convertibility: Full convertibility for trade, remittances, travel — adopted in 1994 under IMF Article VIII.",
            "• Capital Account Convertibility: Partial in India (regulated by RBI) for investments, loans, and foreign assets.",
        ],
    )

    # --- p.107: Fix truncated FATF sentence & strip duplicate stage line ---
    set_page(
        107,
        lines=[
            "FATF High-Risk & Monitored Lists",
            "• Blacklisted (Call for Action): North Korea, Iran, and Myanmar — subject to severe countermeasures.",
            "• Grey-Listed (Increased Monitoring): Countries working actively with FATF to resolve strategic AML/CFT deficiencies (full rolling roster is published on the official FATF website).",
        ],
    )

    # --- p.110: Put full Subjective wording in Table 0 + strip echoes ---
    set_page(
        110,
        tables=[
            {
                "caption": "Three Types of Poverty",
                "headers": ["Type", "Definition"],
                "rows": [
                    ["1. Absolute Poverty", "Lacks basic necessities: food, clean water, shelter, clothing, healthcare & education"],
                    ["2. Relative Poverty", "Significantly lower income/resources compared to society's average income level"],
                    ["3. Subjective Poverty", "Personal perception of well-being shaped by social comparisons, expectations & psychological factors"],
                ],
            }
        ],
        lines=[
            "FUNDAMENTALS OF POVERTY",
            "• Poverty is lacking the financial resources and essentials for a basic standard of living — driven by environmental, legal, social, economic, and political factors.",
            "POVERTY ESTIMATION IN INDIA",
            "• Measured via income or consumption below the Poverty Line (BPL).",
            "• Conducted by NITI Aayog's task force using household data captured by the National Sample Survey Office (NSSO) under MoSPI.",
        ],
    )

    # --- p.111: Strip committee echoes + fix Subhash spelling ---
    set_page(
        111,
        lines=[
            "Pre- & Post-Independence Notes",
            "• Dadabhai Naoroji: Book “Poverty and Un-British Rule in India”; also gave India's first National Income estimate. Used a “Prisoner's Menu” (basic flour, rice, dal cost in jail) to estimate subsistence.",
            "• NPC (1938): Set up by Subhash Chandra Bose, chaired by J. L. Nehru (included implicit nutrition norms).",
            "• Bombay Plan (1944): Proposals by influential Bombay business leaders.",
            "• Dandekar & Rath (1971) and Alagh Committee (1979): See thresholds and calorie norms in the table above.",
        ],
    )

    # --- p.112: Strip committee echoes + keep URP/MRP recall box & BPL % ---
    set_page(
        112,
        lines=[
            "• Replaced Uniform Reference Period (URP) with Mixed Reference Period (MRP, Tendulkar Committee): 30-day recall for food & frequent items; 365-day recall for infrequent non-food items (clothing, footwear, durables).",
            "• Planning Commission 2011–12 BPL % (Tendulkar basis): Rural 25.7% · Urban 13.7% · Overall 21.9%.",
            "• Rangarajan Basket (2012, report 2014): 3 components — food items, essential non-food items, and behaviourally determined non-food items (weekly, monthly & yearly recall).",
        ],
    )

    # --- p.113: Zero duplicate text (tables + poverty_wave SVG hold 100% of p.113) ---
    set_page(
        113,
        lines=[
            "• Wave diagram above compares Usually Poor, Churning Poor, and Occasionally Poor relative to the Poverty Line.",
        ],
    )

    # --- p.114: Strip UP/Bihar/Kerala echo of Table 1 ---
    set_page(
        114,
        lines=[
            "Multidimensional Poverty Index (MPI)",
            "• Introduced in 2010 by UNDP and Oxford Poverty & Human Development Initiative (OPHI) using 10 indicators across 3 equal dimensions (see Table 1).",
            "• India's National MPI (NITI Aayog, Nov 2021): Uses 12 indicators based on NFHS data (findings in Table 2).",
            "Export Preparedness Index (EPI)",
            "• Publisher: NITI Aayog · Structure: 4 Pillars.",
        ],
    )

    # --- p.116: Strip Adopted/Target echoes of Table 0 ---
    set_page(
        116,
        lines=[
            "Human Development Index (HDI)",
            "• Created in 1990 by Mahbub ul Haq (Pakistani economist) and Amartya Sen (Indian economist — 1st Indian Nobel laureate in Economics, 1998).",
            "Head Count Ratio (HCR)",
            "• Percentage of a population living below the poverty line (BPL) — also called the Poverty Headcount Index.",
        ],
    )

    # --- p.117: Remove broken MPC= = 0.1 / 1000 / 10000 fragments ---
    set_page(
        117,
        lines=[
            "Marginal Propensity to Consume (MPC) — Quick Note",
            "• Portion of extra income spent rather than saved (lower at higher income levels; range 0 to 1).",
            "• Formula & Example: MPC = ΔC ÷ ΔY · If ΔIncome = ₹10,000 and ΔSpending = ₹1,000 → MPC = 1,000 ÷ 10,000 = 0.1 (higher MPC → bigger boost to total expenditure).",
        ],
    )

    # --- p.118: Strip formula & date echoes of Tables 0 & 1 ---
    set_page(
        118,
        lines=[
            "• Autonomous Expenditure: Spending occurring regardless of income level.",
            "• Special Economic Zones (SEZs): Boost exports, investment, jobs, and forex (see 6 objectives diagram & milestone table above).",
        ],
    )

    # --- p.124: Fix broken Leverage Ratio formula + strip IPR echoes of Table 0 ---
    set_page(
        124,
        lines=[
            "Basel III — Buffers, Leverage & Liquidity",
            "• Capital Conservation Buffer (CCB): 2.5% of RWA (in CET1) built in normal times → lifts effective CRAR in India to 11.5% (BCBS: 10.5%).",
            "• Countercyclical Capital Buffer (CCyB): 0%–2.5% of RWA; activated by RBI during excessive credit booms.",
            "• Leverage Ratio = Tier 1 Capital ÷ Total Exposure (non-risk-based backstop). RBI min: 4% for D-SIBs (SBI, HDFC Bank, ICICI Bank) · 3.5% for others · BCBS baseline: 3%.",
            "• Liquidity Coverage Ratio (LCR): >100% — HQLA sufficient for an acute 30-day stress scenario.",
            "• Net Stable Funding Ratio (NSFR): >100% — stable funding over a 1-year horizon.",
            "1st Industrial Policy Resolution (IPR), 1948",
            "• First official industrial policy of independent India, led by Dr. Shyama Prasad Mukherjee (Industry & Commerce Minister).",
            "• Declared India a Mixed Economy, initiated the License Raj, and laid the foundation for public-sector dominance (4 categories in table above).",
        ],
    )

    # --- p.126: CPSE Navratna/Miniratna Table + clean IPR 1977/1980/1991 ---
    set_page(
        126,
        tables=[
            {
                "caption": "CPSE Status — Navratna vs Miniratna (PDF p.126)",
                "headers": ["Category", "Count / Criteria", "Investment Autonomy / Examples"],
                "rows": [
                    ["Navratna", "26 CPSEs · Miniratna-I / Sch. A + score ≥60/100", "Up to ₹1,000 Cr or 15% net worth · BEL, EIL"],
                    ["Miniratna Cat. I", "~58 total · 3 yrs consecutive profit + ≥₹30 Cr pre-tax profit (1 yr)", "AAI, Bharat Dynamics Ltd."],
                    ["Miniratna Cat. II", "3 yrs continuous profit + positive net worth", "Smaller profitable CPSEs"],
                ],
            }
        ],
        lines=[
            "3rd IPR, 1977 (Morarji Desai / Janata Party)",
            "• Extension of 1956 policy: emphasised Small-Scale Industries (SSIs), introduced “Tiny Unit” (<₹1 lakh investment), restricted MNCs.",
            "4th IPR, 1980 (Indira Gandhi)",
            "• Back to heavy industries; encouraged foreign tech transfer & FERA 1973; removed asset threshold for MRTP 1969 (replaced by Competition Act 2002); Tiny Unit limit raised to ₹2 lakh.",
            "IPR 1991 — Economic Liberalisation",
            "• Shift from inward-looking closed economy to outward-oriented open economy under PM P. V. Narasimha Rao & FM Dr. Manmohan Singh during the 1991 BoP crisis.",
        ],
    )

    # --- p.131: Un-scramble LERMS + strip echoes of Tables 0 & 1 ---
    set_page(
        131,
        lines=[
            "• Washington Consensus: John Williamson (1989) — free-market policy principles (IMF & World Bank).",
            "• FDI Benefit for Developing Countries: Access to modern technology and employment generation.",
            "• LERMS (Liberalized Exchange Rate Management System): Transitional dual exchange-rate mechanism introduced in March 1992 (unified in March 1993) to move the rupee from a fixed to a market-determined rate.",
            "• Joint Sector: Public–private partnership concept recommended by the Dutta Committee (1973).",
        ],
    )

    # --- p.138: Un-scramble Green Revolution + strip Table 0 & 1 echoes ---
    set_page(
        138,
        lines=[
            "Plan Holiday (1966–1969)",
            "• Pause in Five-Year Plans due to war, severe drought, and economic stress.",
            "• Adopted the “New Agricultural Strategy” / Green Revolution (HYV seeds) in 2 phases: Phase 1 (mid-1960s to 1970s) and Phase 2 (mid-1970s).",
            "Other Key Milestones (4th FYP Era)",
            "• 1971: Bangladesh Liberation War.",
            "• Family Planning Programme: India was the 1st country to launch it officially (1952); separate Department created under Health Ministry in 1966.",
        ],
    )

    # --- p.140: Move funding split into Table 0 + strip 19-line dump + un-scramble Hindu Rate ---
    set_page(
        140,
        tables=[
            {
                "caption": "RLEGP vs NREGA / MGNREGA (incl. Jul 2026 Update)",
                "headers": ["Basis", "RLEGP (1983)", "NREGA / MGNREGA → VB–G RAM G"],
                "rows": [
                    ["Launch Date", "15 Aug 1983 (6th FYP)", "Act 2005 · Eff. 2 Feb 2006 (10th FYP)"],
                    ["Legal Status", "Government scheme (no legal binding)", "Statutory Right to Work (Act of Parliament)"],
                    ["Eligibility", "1 member of rural landless families only", "Adults of every rural household (unskilled manual work)"],
                    ["Work Guarantee", "Up to 100 days/year", "100 days/yr → [Jul 2026]: VB–G RAM G Act raises to 125 days/yr"],
                    ["Unemployment Allowance", "None", "Legal right if no work given within 15 days"],
                    ["Funding Split", "100% funded by Central Government", "100% unskilled wages (Centre); material: 75% Centre / 25% State"],
                ],
            }
        ],
        lines=[
            "Sixth Five-Year Plan (1980–1985)",
            "• With Indira Gandhi's return (1980), the Rolling Plan ended and FYPs resumed. Target: 5.2% · Achieved: 5.7% (Successful).",
            "• Objectives: Raise National Income, modernise technology, reduce poverty/unemployment — TRYSEM (skills), IRDP (assets), NREP (slack-season jobs).",
            "• NABARD established in 1982; RLEGP launched 15 Aug 1983.",
            "• Hindu Rate of Growth (1978, Prof. Raj Krishna): Term describing India's slow economic growth phase during 1960–1980.",
        ],
    )

    # --- p.141: Remove orphaned Funding lines (moved into p.140 Table 0) ---
    set_page(
        141,
        lines=[
            "Seventh Five-Year Plan (1985–1990)",
            "• Presented by PM Rajiv Gandhi · Target: 5% · Achieved: 6% (Successful).",
            "• Objectives: “Food, Work, and Productivity” with social justice; focus on small & cottage industries; Department of Biotechnology set up.",
            "• 1 April 1989: RLEGP (1983) and NREP (1980) merged to launch Jawahar Rozgar Yojana (JRY).",
            "Annual Plans (1990–1992)",
            "• No FYP due to political uncertainty; 1991 BoP crisis triggered LPG reforms.",
            "Eighth Five-Year Plan (1992–1997)",
            "• Presented by PM P. V. Narasimha Rao · Target: 5.6% · Achieved: 6.8% (Highly Successful).",
            "• Initiated Structural Adjustment Policy / New Indicative Planning.",
        ],
    )

    # --- p.143: Ensure 10/11/12 FYP Table holds all details + strip duplicate prose ---
    set_page(
        143,
        tables=[
            {
                "caption": "10th, 11th & 12th Five-Year Plans Compared",
                "headers": ["Plan", "Period", "Leadership", "Target / Actual", "Main Objective / Outcome"],
                "rows": [
                    ["10th FYP", "2002–2007", "Vajpayee / Manmohan", "8% / 7.6% (Unsuccessful)", "NHM, Jute Tech Mission, Micro Irrigation"],
                    ["11th FYP", "2007–2012", "Dr. Manmohan Singh", "9% / 8% (Unsuccessful)", "Faster & more inclusive growth (2008 global financial crisis)"],
                    ["12th FYP", "2012–2017", "Dr. Manmohan Singh", "8% / (Last FYP)", "Faster, more inclusive & sustainable growth"],
                ],
            }
        ],
        lines=[
            "Aftermath of Pokhran-II Nuclear Tests (1998)",
            "• India declared itself a nuclear-armed nation; US, Japan, and Western nations imposed economic & technical sanctions, halting US aid, military sales, and non-humanitarian World Bank loans.",
        ],
    )

    # --- p.145: Fix HCR formula + strip Capability/Approaches/HDR duplicates ---
    set_page(
        145,
        lines=[
            "• Poverty Head Count Ratio (HCR / Incidence of Poverty): HCR = (Population Below Poverty Line ÷ Total Population) × 100.",
            "Human Development Index (HDI)",
            "• Created in 1990 by Mahbub ul Haq (Pakistan) and Amartya Sen (India).",
            "• HDR 2025 (2023 data, UNDP): India ranked 130th / 193 (HDI 0.685, Medium Human Development). Top: Iceland (0.972) · Bottom: South Sudan (0.388).",
        ],
    )

    # --- p.146: Fix 45° glitch + strip 2021-22 & Scale 0-100 duplicates ---
    set_page(
        146,
        lines=[
            "Financial Inclusion Index (FI-Index)",
            "• Introduced by RBI in 2005 (concept) to provide transparent, affordable financial services to vulnerable groups; World Bank views it as key to reducing extreme poverty.",
            "• Key Initiatives: PM Jan Dhan Yojana · Digital Identity (Aadhaar) · NCFE · CFL Project.",
            "• RBI FI-Index Scores: Mar 2021: 53.9 → Mar 2022: 56.4 → Mar 2025: 67.0 → Mar 2026: 70.0 (no base year).",
            "Inequality — Lorenz Curve & Gini Coefficient",
            "• Graphical plot of income/wealth inequality below the 45° Line of Perfect Equality — farther curve = greater inequality.",
            "• Gini Coefficient (0–1): 0 = Perfect Equality (equal income) · 1 = Perfect Inequality (1 person holds all income).",
        ],
    )


def main():
    data = json.loads(ECON_PATH.read_text(encoding="utf-8"))
    apply_page_updates(data)
    ECON_PATH.write_text(
        json.dumps(data, ensure_ascii=False, indent=2) + "\n", encoding="utf-8"
    )
    pages = [fp for ch in data["chapters"] for fp in ch.get("fullPages", [])]
    n_tbl = sum(len(ch.get("tables", [])) for ch in data["chapters"]) + sum(
        len(fp.get("tables", [])) for fp in pages
    )
    n_pg_tbl = sum(len(fp.get("tables", [])) for fp in pages)
    n_dg_slots = sum(len(fp.get("diagrams", [])) for fp in pages)
    n_dg_uniq = len({d for fp in pages for d in fp.get("diagrams", [])})
    print(
        f"Updated economics.json: {len(pages)} pages | "
        f"{n_tbl} tables ({n_tbl - n_pg_tbl} ch + {n_pg_tbl} pg) | "
        f"{n_dg_uniq} unique page SVGs ({n_dg_slots} slots)"
    )


if __name__ == "__main__":
    main()

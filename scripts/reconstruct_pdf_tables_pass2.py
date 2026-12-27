"""Pass 2 reconstruction: convert 43 additional flattened / column-split PDF pages
across polity.json, economics.json, and ancient_history.json into clean prose + real
multi-column tables in pg['tables'], fixing stray ':' lines and misattributions.

Idempotent — safe to run repeatedly. Leaves Pass 1 pages untouched.
"""
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
DEEP = ROOT / 'deep_notes'


def T(caption, headers, rows):
    return {'caption': caption, 'headers': headers, 'rows': rows}


def set_page(pack_data, page_num, lines, tables):
    for ch in pack_data['chapters']:
        for pg in ch['fullPages']:
            if pg['p'] == page_num:
                pg['lines'] = lines
                pg['tables'] = tables
                return True
    raise ValueError(f'Page {page_num} not found!')


def main():
    # ===== 1. POLITY (+18 pages) =====
    pol_path = DEEP / 'polity.json'
    pol = json.loads(pol_path.read_text(encoding='utf-8'))

    set_page(pol, 12, [
        '• Indian Constitution is the lengthiest written Constitution in the world.',
        '• Originally: 395 Articles, 22 Parts, 8 Schedules. Presently: 448+ Articles, 25 Parts, 12 Schedules.',
        '• Mix of Rigidity & Flexibility: some parts use simple majority (flexible), others need special majority (rigid).',
        '• Federalism (borrowed from Canada): three-tier government (Union/Centre · States · Local Bodies) — states derive authority from the Constitution, with a strong Centre (unitary bias).',
        '• Note: Knesset is the unicameral parliament of Israel.',
    ], [
        T('Written vs Unwritten Constitution (PDF p.12)', ['Feature', 'Written (e.g., India)', 'Unwritten (e.g., UK, Israel)'], [
            ['Structure', 'Compiled systematically', 'Not structured in one document'],
            ['Origin', 'Formally constituted', 'Evolved via customs & statutes'],
            ['Amendment', 'Rigid / not easy to amend', 'Easy (ordinary law)'],
        ]),
        T('Parts Added or Repealed Since 1950', ['Part', 'Subject', 'Amendment / Status'], [
            ['Part IV-A', 'Fundamental Duties', 'Added · 42nd Amend (1976)'],
            ['Part VII', 'States in Part B of 1st Sch.', 'Repealed · 7th Amend (1956)'],
            ['Part IX-A', 'Municipalities', 'Added · 74th Amend (1992)'],
            ['Part IX-B', 'Co-operative Societies', 'Added · 97th Amend (2011)'],
            ['Part XIV-A', 'Tribunals', 'Added · 42nd Amend (1976)'],
        ]),
    ])

    set_page(pol, 16, [
        '• Concurrent List: initially 47 subjects, presently 52. Both Centre & States may legislate; Union law prevails on conflict.',
        '• Doctrine of Repugnancy [Art 254(1)]: Union law overrides inconsistent State law on a Concurrent List subject (unless State law has Presidential assent).',
        '• Residuary List (Art 248): subjects outside all 3 lists; Parliament has exclusive power to legislate.',
        '• 8th Schedule: originally 14 languages; presently 22 recognised languages (English is NOT in the 8th Schedule).',
    ], [
        T('5 Subjects Moved State → Concurrent List (42nd Amend, 1976)', ['No.', 'Subject Transferred'], [
            ['1', 'Education (incl. university, technical & vocational)'],
            ['2', 'Forests'],
            ['3', 'Weights and Measures'],
            ['4', 'Protection of Wild Animals and Birds'],
            ['5', 'Administration of Justice (constitution & organisation of courts below SC/HC)'],
        ]),
        T('8th Schedule Language Amendments (PDF p.16)', ['Amendment', 'Year', 'Languages Added / Change'], [
            ['21st CAA', '1967', 'Sindhi (15th language)'],
            ['71st CAA', '1992', 'Konkani, Manipuri, Nepali (Trick: KMN)'],
            ['92nd CAA', '2003', 'Bodo, Dogri, Maithili, Santhali (Trick: BDSM)'],
            ['96th CAA', '2011', 'Renamed “Oriya” → “Odia”'],
        ]),
    ])

    set_page(pol, 21, [
        '• Introductory statement of reasons, guiding values, and philosophy of the Constitution — drafted after the full text was compiled.',
        '• Modified version of Objectives Resolution (moved 13 Dec 1946; approved 22 Jan 1947).',
        '• Borrowed idea & “We, the People of India”: USA · Language of Preamble: Australia.',
        '• 42nd CA (1976) added Socialist, Secular, and Integrity (only amendment to Preamble).',
        '• Decoration / calligraphy illumination: Beohar Ram Manohar Sinha & Nandalal Bose.',
    ], [
        T('Famous Comments on the Preamble (PDF p.21)', ['Thinker / Jurist', 'Description'], [
            ['N. A. Palkhivala', '“Identity Card of the Constitution”'],
            ['K. M. Munshi', '“Political Horoscope of the Constitution”'],
            ['Ernest Barker', '“Keynote of the Constitution” (Principles of Social & Political Theory)'],
            ['Pt. Thakur Das Bhargava', '“Jewel set · Soul of the Constitution · Most precious part · Yardstick”'],
            ['M. Hidayatullah', 'Resembles US Declaration of Independence, yet is more than a declaration'],
        ]),
    ])

    set_page(pol, 24, [
        '• Republic: Head of State is elected, not hereditary (UK, Saudi Arabia, UAE are monarchies, NOT republics; UK is a constitutional monarchy).',
        '• Borrowed ideals: Liberty, Equality, Fraternity & Republic from France; Social, Economic & Political Justice ideals from USSR.',
    ], [
        T('Direct vs Indirect Democracy (PDF p.24)', ['Type', 'How Citizens Decide', 'Examples'], [
            ['Direct Democracy', 'Citizens vote directly on laws & policy decisions', 'Switzerland, Uruguay, Latvia, Lithuania'],
            ['Indirect (Representative)', 'Citizens elect representatives to make laws', 'India, USA, UK, Canada'],
        ]),
        T('Four Objectives of the Preamble', ['Objective', 'Count / Forms', 'Source / Meaning'], [
            ['Justice', '3 — Social, Economic, Political', 'USSR · End caste, religion & gender discrimination'],
            ['Liberty', '5 — Thought, Expression, Belief, Faith, Worship', 'France · No unreasonable restrictions'],
            ['Equality', '2 — Status & Opportunity', 'France · Equal before law; end social privilege'],
            ['Fraternity', '1 (+ Integrity, 1976)', 'France · Brotherhood & dignity of the individual'],
        ]),
    ])

    set_page(pol, 30, [
        '• 5th CA: empowered President to set a time limit for state legislatures to express views on Art 3 bills.',
        '• Art 4(2): laws under Art 2 or 3 amending 1st/4th Schedules are NOT Art 368 amendments (simple majority: >50% present & voting).',
        '• Ceding Indian territory requires an Art 368 amendment (Berubari Union 1960; 9th CA 1960).',
        '• 100th CA (2015): India–Bangladesh Land Boundary Agreement (111 enclaves to Bangladesh, 51 to India).',
        '• Note: An Art 3 bill requires prior Presidential recommendation and referral to the concerned state legislature.',
    ], [
        T('Integration of 3 Holdout Princely States (562/565 joined immediately)', ['State', 'Date / Method', 'Key Detail'], [
            ['Jammu & Kashmir', '26 Oct 1947 · Instrument of Accession', 'Signed by Maharaja Hari Singh after tribal invasion'],
            ['Junagarh', 'Referendum (Plebiscite)', 'People voted to accede to India'],
            ['Hyderabad', 'Sep 1948 · Operation Polo', 'Integrated through police/military action'],
        ]),
        T('1950 Four-Fold Classification of States (abolished by 7th CA, 1956)', ['Category', 'Description'], [
            ['Part A', 'Former Governor’s Provinces'],
            ['Part B', 'Former Princely States with legislatures'],
            ['Part C', 'Chief Commissioner’s Provinces'],
            ['Part D', 'Andaman & Nicobar Islands'],
        ]),
    ])

    set_page(pol, 34, [
        '• 1966: Punjab Reorganisation Act → Haryana created & Chandigarh made UT (1 Nov 1966).',
        '• 1987: Daman & Diu became a separate UT after Goa attained statehood (merged with DNH on 26 Jan 2020).',
        '• 31 Oct 2019: J&K reorganised into UTs of J&K (with Assembly) and Ladakh; J&K Legislative Council abolished; 24 seats kept vacant for PoK.',
        '• Mnemonic for Art 371–371J (in order): N-A-M-A-A-S-M-A-G-K (excl. 371 MH/GJ).',
    ], [
        T('Special Provisions for States — Articles 371 to 371-J (PDF p.34)', ['Article', 'State(s)', 'Key Special Provision'], [
            ['Art 371', 'Maharashtra & Gujarat', 'Separate development boards (Vidarbha, Marathwada, Saurashtra, Kutch)'],
            ['Art 371-A', 'Nagaland', 'Parliament acts on Naga customary law/land need Assembly consent'],
            ['Art 371-B', 'Assam', 'Special committee of tribal-area MLAs in Assembly'],
            ['Art 371-C', 'Manipur', 'Committee of Hill Areas MLAs in Assembly'],
            ['Art 371-D', 'Andhra Pradesh & Telangana', 'Equitable opportunities in education & public employment'],
            ['Art 371-E', 'Andhra Pradesh', 'Central University in Andhra Pradesh'],
            ['Art 371-F', 'Sikkim', 'Minimum 30-seat Assembly & protection of old laws'],
            ['Art 371-G', 'Mizoram', 'Mizo customary law & land ownership protection'],
            ['Art 371-H', 'Arunachal Pradesh', 'Special Governor responsibility for law & order'],
            ['Art 371-I', 'Goa', 'Legislative Assembly shall have at least 30 members'],
            ['Art 371-J', 'Karnataka', 'Development board & quota for Hyderabad–Karnataka (Kalyana Karnataka)'],
        ]),
    ])

    set_page(pol, 60, [
        '• Essential Religious Practice (ERP) Doctrine: developed by Supreme Court to distinguish core religious tenets from secular activities.',
    ], [
        T('Article 26 — Freedom to Manage Religious Affairs (4 Clauses)', ['Clause', 'Right Guaranteed to Every Religious Denomination'], [
            ['26(a)', 'Establish and maintain institutions for religious & charitable purposes'],
            ['26(b)', 'Manage its own affairs in matters of religion'],
            ['26(c)', 'Own and acquire movable and immovable property'],
            ['26(d)', 'Administer such property in accordance with law'],
        ]),
        T('Landmark Religious-Freedom Supreme Court Cases (PDF p.60)', ['Case & Year', 'Bench / Majority', 'Key Holding'], [
            ['Shirur Mutt Case (1954)', '7-Judge Bench (16 Apr 1954)', 'Defined & established Essential Religious Practice (ERP) doctrine'],
            ['Shayara Bano v. UOI (2017)', '5-Judge Bench (22 Aug 2017)', 'Instant triple talaq (talaq-e-biddat) unconstitutional — manifestly arbitrary'],
            ['Sabarimala Judgment (2018)', '4:1 Majority', 'Struck down ban on women aged 10–50; Justice Indu Malhotra dissented; review pending before larger bench'],
        ]),
    ])

    set_page(pol, 73, [
        '• Core Elements of the Basic Structure of the Constitution: (1) Separation of Powers · (2) Unity & Integrity of the Nation · (3) Fundamental Rights · (4) Judicial Review · (5) Supremacy of the Constitution · (6) Parliamentary System of Government.',
    ], [
        T('Fundamental Rights (FRs) vs Directive Principles (DPSPs) (PDF p.73)', ['Dimension', 'Fundamental Rights (Part III)', 'DPSPs (Part IV)'], [
            ['Obligation', 'Negative (limits state power)', 'Positive (directs state action)'],
            ['Enforceability', 'Justiciable — courts invalidate violating laws', 'Non-justiciable — needs legislation'],
            ['Focus', 'Political democracy', 'Social & economic welfare'],
            ['Sanction', 'Protected by legal sanctions (Art 32 / 226)', 'Backed by moral & political sanctions'],
            ['Orientation', 'Individual welfare', 'Societal & community welfare'],
        ]),
    ])

    set_page(pol, 79, [
        '• Majority formulas: Simple = >50% of present & voting · Absolute = >50% of total strength (e.g., 272 in 543-seat LS) · Effective = >50% of (total − vacancies).',
    ], [
        T('Four Types of Parliamentary Majorities (PDF p.79)', ['Majority Type', 'Formula / Threshold', 'Where Used'], [
            ['Simple Majority', '>50% present & voting (functional)', 'Ordinary/Money/Financial bills; Confidence, No-Confidence, Censure & Adjournment motions; Speaker election; President’s Rule & Financial Emergency'],
            ['Absolute Majority', '>50% of total membership (272/543 LS)', 'Government formation; base component inside Art 368 special majority'],
            ['Effective Majority', '>50% of effective strength (total − vacancies)', 'Removal of VP (in RS), LS Speaker/Dy Speaker, RS Dy Chairman'],
            ['Special Majority (Art 249 / 312)', '≥⅔ present & voting (RS only)', 'Art 249 (State List law in national interest) · Art 312 (new All India Service)'],
        ]),
    ])

    set_page(pol, 84, [
        '• Article 52: President of India — Head of Union Executive, Head of State, First Citizen, Nominal / Titular / De jure head.',
        '• Article 53: Executive power of Union vests in President; Supreme Commander of Defence Forces (Army, Navy, Air Force).',
        '• Article 54 (Electoral College): Elected MPs of LS & RS + Elected MLAs of all States and UTs of Delhi, Puducherry & J&K (added by 107th Amend, 12 Dec 2026). Nominated MPs/MLAs do NOT vote.',
    ], [
        T('Part V of the Constitution — All 5 Chapters (Art 52–151)', ['Chapter', 'Subject', 'Articles'], [
            ['Chapter 1', 'Union Executive (Pres., VP, PM, CoM, AG)', 'Art 52–78'],
            ['Chapter 2', 'Parliament (LS, RS, Bills, Budget)', 'Art 79–122'],
            ['Chapter 3', 'Legislative Powers of President (Ordinances)', 'Art 123'],
            ['Chapter 4', 'Union Judiciary (Supreme Court)', 'Art 124–147'],
            ['Chapter 5', 'Comptroller & Auditor General (CAG)', 'Art 148–151'],
        ]),
    ])

    set_page(pol, 88, [
        '• Mnemonic for President Articles 52–62: “PrEEM TReQing pe chalna hai, so Come In Time”.',
        '• Vice-President (Part V, Art 63–71): Post borrowed from USA (Art 63); ex-officio Chairman of Rajya Sabha (Art 64); 2nd highest constitutional office; acts as President for max 6 months.',
    ], [
        T('President Articles 52–62 Memory Table (PDF p.88)', ['Article', 'Cue', 'Subject'], [
            ['Art 52', 'Pr', 'President of India'],
            ['Art 53', 'E', 'Executive Power of Union'],
            ['Art 54', 'E', 'Election (Electoral College)'],
            ['Art 55', 'M', 'Manner of Election (STV / PR)'],
            ['Art 56', 'T', 'Term of Office (5 years)'],
            ['Art 57', 'Re', 'Eligibility for Re-election'],
            ['Art 58', 'Q', 'Qualifications (35 yrs, LS eligible)'],
            ['Art 59', 'C', 'Conditions of Office'],
            ['Art 60', 'O', 'Oath or Affirmation (by CJI)'],
            ['Art 61', 'In', 'Impeachment Procedure'],
            ['Art 62', 'Time', 'Time to fill Vacancy (6 months)'],
        ]),
    ])

    set_page(pol, 102, [
        '• Article 79: Parliament consists of President + Lok Sabha + Rajya Sabha (Westminster model borrowed from UK). President is an integral part — no Bill becomes law without assent.',
        '• Article 80 (Rajya Sabha max): 250 = 238 elected + 12 nominated (Literature, Science, Arts, Social Service — LISAS).',
        '• New Parliament Building (Central Vista): triangular 4-storey complex inaugurated 28 May 2023; architect Bimal Patel.',
    ], [
        T('Lok Sabha vs Rajya Sabha — Foundation Facts (PDF p.102)', ['Feature', 'Lok Sabha (Lower)', 'Rajya Sabha (Upper)'], [
            ['Nature / Names', 'Non-permanent · 1st Chamber · House of People (1954)', 'Permanent · 2nd Chamber · House of Elders · Council of States'],
            ['Constituted On', '17 April 1952', '3 April 1952'],
            ['First Sitting', '13 May 1952', '13 May 1952'],
            ['Represents / Election', 'Directly elected by people', 'Represents States & 3 UTs (indirect)'],
            ['New Bldg Theme', 'Peacock (National Bird)', 'Lotus (National Flower)'],
        ]),
        T('New Parliament Building — 3 Main Gates', ['Gate Name', 'Symbol', 'Direction'], [
            ['Gaja Dwar', 'Elephant', 'North'],
            ['Ashva Dwar', 'Horse', 'South'],
            ['Garuda Dwar', 'Eagle', 'East'],
        ]),
    ])

    set_page(pol, 122, [
        '• Cut motions are moved during voting on Demands for Grants to express disapproval of government policy, spending, or specific issues.',
    ], [
        T('Three Constitutional Funds of India (PDF p.122)', ['Fund', 'Article', 'Purpose & Withdrawal Approval'], [
            ['Consolidated Fund of India', 'Art 266(1)', 'All revenues, loans raised & repayments · Largest fund · Needs Appropriation Act'],
            ['Public Account of India', 'Art 266(2)', 'Govt acts as banker/trustee (PF, small savings, deposits) · NO Parliament approval'],
            ['Contingency Fund of India', 'Art 267', 'Unforeseen/emergency expenses · Controlled by President (via Finance Sec.) · Post-facto approval'],
        ]),
        T('Three Types of Cut Motions', ['Motion', 'Reduction Proposed', 'Purpose'], [
            ['Policy Cut', 'Reduce demand to ₹1', 'Disapprove underlying government policy'],
            ['Economy Cut', 'Reduce by a specified amount', 'Suggest economy / savings in expenditure'],
            ['Token Cut', 'Reduce by ₹100', 'Ventilate a specific grievance'],
        ]),
        T('Additional Grants (Art 115 & Art 116)', ['Grant Type', 'Article', 'When Used'], [
            ['Supplementary Grant', 'Art 115', 'Authorised amount proves insufficient'],
            ['Additional Grant', 'Art 115', 'Need arises for a new service not in Budget'],
            ['Excess Grant', 'Art 115', 'Money already spent exceeds voted grant'],
            ['Vote on Account', 'Art 116', 'Advance withdrawal for routine govt expenses before full Budget passes'],
            ['Vote of Credit', 'Art 116', 'Blank cheque for urgent unforeseen needs (e.g., war)'],
            ['Exceptional Grant', 'Art 116', 'Special purpose outside regular financial year service'],
        ]),
    ])

    set_page(pol, 123, [
        '• All Money Bills are Financial Bills, but NOT all Financial Bills are Money Bills.',
        '• Art 118: Rules of Procedure of each House · Art 119: Financial business procedure by law.',
        '• Art 120: Language of Parliament — Hindi or English (Presiding officer may permit mother tongue).',
        '• Art 121: No discussion in Parliament on the conduct of any SC or HC judge (except during removal motion).',
        '• Mnemonic for 6 Budget Stages: PDS DAF.',
    ], [
        T('6 Stages of Budget Enactment (Trick: PDS DAF)', ['Stage', 'Cue', 'Step'], [
            ['1', 'P', 'Presentation of the Budget'],
            ['2', 'D', 'General Discussion'],
            ['3', 'S', 'Scrutiny by Departmental Standing Committees'],
            ['4', 'D', 'Voting on Demands for Grants (LS only)'],
            ['5', 'A', 'Passing of Appropriation Bill'],
            ['6', 'F', 'Passing of Finance Bill'],
        ]),
        T('Three Categories of Financial Bills (PDF p.123)', ['Category', 'Article', 'Scope'], [
            ['Money Bill', 'Art 110', 'Exclusively money matters; LS only; RS 14 days'],
            ['Financial Bill (Cat. I)', 'Art 117(1)', 'Art 110 matters + general legislation; LS only + Pres. rec., else ordinary bill procedure'],
            ['Financial Bill (Cat. II)', 'Art 117(3)', 'Involves Consolidated Fund expenditure (no Art 110 items); either House'],
        ]),
    ])

    set_page(pol, 133, [
        '• Art 168: State Legislature = Governor + Assembly (all 28 states + 3 UTs: Delhi, Puducherry, J&K).',
        '• 6 Bicameral States (have Legislative Council): Andhra Pradesh, Bihar, Telangana, Maharashtra, Karnataka, Uttar Pradesh.',
        '• Art 169: Parliament creates/abolishes Legislative Council by Simple Majority (NOT Art 368) after State Assembly special resolution.',
        '• Art 170(1): Assembly size 60 to 650 (cap raised from 500 by 107th Amend, Dec 2026); 2001 census basis via 87th CA.',
        '• Delimitation Commission: independent statutory body appointed by President to redraw LS/VS boundaries post-census.',
    ], [
        T('State Assembly Special Minimum Sizes (PDF p.133)', ['State(s)', 'Minimum Assembly Seats'], [
            ['Goa, Arunachal Pradesh, Sikkim', '30 seats (exception to 60 min.)'],
            ['Mizoram', '40 seats'],
            ['Nagaland', '46 seats'],
        ]),
        T('Top 5 States by Legislative Assembly (Vidhan Sabha) Seats', ['Rank', 'State', 'Seats'], [
            ['1', 'Uttar Pradesh', '403'],
            ['2', 'West Bengal', '294'],
            ['3', 'Maharashtra', '288'],
            ['4', 'Bihar', '243'],
            ['5', 'Tamil Nadu', '234'],
        ]),
    ])

    set_page(pol, 155, [
        '• Art 232: Transfer of cases to Federal Court (repealed by 7th CA, 1956).',
        '• Art 233(1): District Judges appointed by Governor in consultation with High Court.',
        '• Art 233(2): Direct recruit needs 7+ years as advocate/pleader + HC recommendation.',
        '• Art 233(3): Highest judicial authority in a district (original + appellate civil jurisdiction).',
        '• Art 233A (20th CA, 1966): validates irregular District Judge appointments/judgments.',
        '• Art 234: Recruitment below District Judge by Governor (with SPSC + HC).',
    ], [
        T('High Court Articles 214–222 Trick (“NHRC AAO REST karo”)', ['Article', 'Cue', 'Provision'], [
            ['Art 214', 'H', 'High Court for each State'],
            ['Art 215', 'R', 'High Court as Court of Record'],
            ['Art 216', 'C', 'Constitution of High Courts'],
            ['Art 217', 'A', 'Appointment & conditions of HC Judges'],
            ['Art 218', 'A', 'Application of certain SC provisions to HCs'],
            ['Art 219', 'O', 'Oath or Affirmation by HC Judges'],
            ['Art 220', 'R', 'Restrictions on practice after retirement'],
            ['Art 221', 'S', 'Salaries of Judges'],
            ['Art 222', 'T', 'Transfer of a Judge from one HC to another'],
        ]),
    ])

    set_page(pol, 163, [
        '• Art 243C: All Panchayat seats filled by direct election; intermediate/district chairs elected indirectly.',
        '• Art 243D: SC/ST reservation proportional to population; at least ⅓rd seats reserved for women.',
    ], [
        T('Gram Nyayalayas vs Nyaya Panchayat (PDF p.163)', ['Feature', 'Gram Nyayalayas', 'Nyaya Panchayat'], [
            ['Legal Basis', 'Gram Nyayalayas Act, 2008 (eff. 2 Oct 2009)', 'State laws (varies by state)'],
            ['Nature', 'Formal court in judicial system', 'Traditional / local village-level body'],
            ['Presiding Head', 'Nyayadhikari (judicial officer)', 'Local villagers (not necessarily lawyers)'],
            ['Jurisdiction & Appeals', 'Civil + Criminal · Appeals to Session / District Court', 'Minor civil & petty criminal · Informal quick settlement'],
        ]),
        T('Three-Tier Panchayati Raj Hierarchy (73rd Amend)', ['Level', 'Tier Name', 'Grassroots / Bodies'], [
            ['Village Level', 'Gram Panchayat', 'Gram Sabha · Gram Panchayat · Nyaya Panchayat'],
            ['Block (Intermediate)', 'Panchayat Samiti', 'Indirectly elected chairperson'],
            ['District Level', 'Zila Parishad', 'Indirectly elected chairperson'],
        ]),
    ])

    set_page(pol, 186, [
        '• Finance Commission Qualifications: Chairman experienced in public affairs; 4 Members (HC judge/qualified · govt finance & accounts · financial admin · economics). Eligible for re-appointment.',
        '• 16th FC Members: Ajay Narayan Jha, Annie George Mathew, Manoj Panda, Soumya Kanti Ghosh (part-time).',
        '• Art 281: Central FC submits report to President (laid before Parliament); State FC (Art 243-I & 243-Y) submits to Governor (laid before State Legislature).',
        '• Recommendations are advisory (non-binding). Vertical Devolution = Centre ↔ States (41% in 15th & 16th FC, down from 42% in 14th due to J&K/Ladakh UTs). Horizontal Devolution = among States.',
    ], [
        T('Key Finance Commissions & Chairpersons (PDF p.186)', ['Finance Commission', 'Period / Year', 'Chairperson'], [
            ['1st Finance Commission', '1951 (1952–57)', 'K. C. Neogy'],
            ['14th Finance Commission', '2015–20 (42% share)', 'Y. V. Reddy'],
            ['15th Finance Commission', '2021–26 (41% share)', 'N. K. Singh'],
            ['16th Finance Commission', '2026–31 (41% share)', 'Arvind Panagariya'],
        ]),
    ])

    set_page(pol, 213, [
        'Government of India Act, 1919 (Montagu–Chelmsford Reforms — Montagu: Secretary of State; Chelmsford: Viceroy):',
        '• Introduced Bicameralism & direct elections for the first time (Council of State + Legislative Assembly).',
        '• Required 3 of 6 members of Viceroy’s Executive Council (excl. C-in-C) to be Indians.',
        '• Created High Commissioner for India in London; Secretary of State’s salary paid by British Exchequer.',
        '• Central Public Service Commission set up in 1926 (1st Chairman: Sir Ross Barker).',
        '• Separated Provincial budget from Central budget; extended Separate Electorate to Sikhs, Indian Christians, Anglo-Indians & Europeans.',
        '• [CORRECTED PDF MISPRINT]: Original p.213 mixed two 1909 Morley–Minto Act bullets here — Separate Electorate for Muslims (Lord Minto: Father of Communal Electorate) and Satyendra Prasad Sinha as 1st Indian in Viceroy’s Executive Council belong to the Indian Councils Act, 1909, NOT 1919.',
    ], [
        T('GOI Act 1919 — Provincial Dyarchy (Transferred vs Reserved Subjects)', ['Subject Type', 'Administered By', 'Accountability'], [
            ['Reserved Subjects', 'Governor + Executive Council', 'NOT answerable to Provincial Legislative Council'],
            ['Transferred Subjects', 'Governor + Indian Ministers', 'Answerable to Provincial Legislative Council'],
        ]),
    ])

    pol_path.write_text(json.dumps(pol, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')
    print('polity.json: Pass 2 reconstructed 18 pages!')

    # ===== 2. ECONOMICS (+13 pages) =====
    eco_path = DEEP / 'economics.json'
    eco = json.loads(eco_path.read_text(encoding='utf-8'))

    set_page(eco, 7, [
        '• Quinary sector activities are also called “Gold Collar” jobs (media, financial executives, research scientists, IT leaders, policymakers).',
        '• Census 2011: Female participation in Primary sector = 62.8% vs 43.6% of men.',
    ], [
        T('Sector Share — Employment vs GDP (PDF p.7)', ['Sector', 'Workforce Share (PDF: LFPR)', '% Share in GDP'], [
            ['Primary Sector', '54.6% (Highest)', '14.39%'],
            ['Secondary Sector', '24.30%', '31.46%'],
            ['Tertiary Sector', '21.10%', '54.15% (Highest)'],
        ]),
        T('Organized vs Unorganized Sector', ['Criterion', 'Organized Sector', 'Unorganized Sector'], [
            ['Registration & Laws', 'Registered; follows Factories/MW/Gratuity Acts', 'Small/scattered units; largely outside govt control'],
            ['Pay & Hours', 'Fixed pay scale, timely salary, overtime', 'Low-paid, irregular, no overtime pay'],
            ['Benefits', 'PF, paid leave, gratuity, medical, safe workplace', 'No paid leave, sick leave or social security'],
            ['Unions', 'Can form trade unions', 'Cannot form trade unions'],
        ]),
        T('Real Sector vs Financial Sector', ['Sector', 'Core Activity'], [
            ['Real Sector', 'Actual physical production of goods & services using land, labour & capital'],
            ['Financial Sector', 'Monetary assets & instruments (stocks, mutual funds, banking)'],
        ]),
    ])

    set_page(eco, 8, [
        '• Parallel Economy (Black / Underground Economy): illicit activity generating untaxed black money; weakens fiscal policy, reduces tax revenue & distorts official GDP data.',
    ], [
        T('Public Sector vs Private Sector (PDF p.8)', ['Dimension', 'Public Sector (For Society)', 'Private Sector (For Profit)'], [
            ['Ownership', 'Government-owned (BHEL, SAIL, ONGC)', 'Individuals / firms (Reliance, Wipro, ITC)'],
            ['Funding & Motive', 'Tax-funded · Public welfare (non-profit)', 'Private capital · Profit-oriented & competitive'],
            ['Key Benefit', 'Equal access & stability', 'Innovation & efficiency'],
            ['Key Challenge', 'Free-rider problem', 'Job insecurity · Profit over welfare'],
        ]),
        T('Positive vs Normative Economics', ['Type', 'Nature', 'Testability', 'Example'], [
            ['Positive Economics', 'Objective facts (“what is”)', 'Testable & verifiable', '“Unemployment rate is 20%.”'],
            ['Normative Economics', 'Value judgments (“what ought to be”)', 'Cannot be scientifically tested', '“Unemployment should stay below 5%.”'],
        ]),
    ])

    set_page(eco, 24, [
        '• Marginal Propensity to Consume: MPC = ΔC / ΔY (0 < MPC < 1; falls as income rises). Example: ΔC = ₹1,000, ΔY = ₹10,000 → MPC = 0.1.',
        '• Saving + Consumption = Income · MPS = 1 − MPC.',
    ], [
        T('Four Market Structures Compared (PDF p.24)', ['Market Type', 'Sellers / Entry', 'Product Type', 'Price Control & Elasticity', 'Example'], [
            ['Monopoly', '1 seller · Blocked entry', 'No close substitutes', 'Full control · Inelastic', 'Indian Railways'],
            ['Oligopoly', 'Few large firms · High barriers', 'Similar or differentiated', 'Strategic interdependence', 'Telecom, Laptops'],
            ['Monopolistic Comp.', 'Many sellers · Easy entry/exit', 'Differentiated (branded)', 'Some control · Highly elastic', 'Toothpaste, Soaps'],
            ['Perfect Competition', 'Many sellers · Zero barriers', 'Homogeneous (identical)', 'Price taker · Perfectly elastic', 'Agricultural crops'],
        ]),
    ])

    set_page(eco, 30, [
        '• Avoid double counting by summing Value Added at each stage (₹100+100+200+400 = ₹800), NOT total outputs (₹1,500). CSO adopted GVA in 2015.',
        '• Expenditure Method: GDP = C + I + G + (X − M).',
        '• Income Method: National Income = Compensation of Employees + Operating Surplus + Mixed Income.',
    ], [
        T('Value-Added (GVA) Example — Cotton to Shirt (PDF p.30)', ['Stage', 'Output Value', 'Intermediate Input', 'Value Added'], [
            ['Cotton', '100', '0', '100'],
            ['Yarn', '200', '100', '100'],
            ['Fabric', '400', '200', '200'],
            ['Shirt', '800', '400', '400'],
            ['Total (No Double Counting)', '1,500 (wrong)', '700', '800 (GVA)'],
        ]),
    ])

    set_page(eco, 36, [
        '• Inventory (Stock): goods held for sale/production (raw materials, semi-finished, finished). Higher sales ↓ stock; lower sales ↑ stock.',
        '• GDP (Simon Kuznets, 1934): final goods & services produced within domestic territory (incl. foreign firms inside India). Excludes second-hand goods & intermediate goods.',
        '• Limitation: GDP measures growth/output, NOT full societal welfare (ignores inequality, unpaid work, pollution).',
    ], [
        T('Stock vs Flow Variables (PDF p.36)', ['Feature', 'Stock', 'Flow'], [
            ['Nature', 'Static', 'Dynamic'],
            ['Time Dimension', 'Measured at a point in time', 'Measured over a period of time'],
            ['Examples', 'Wealth, loan, inventory, capital, Money Supply', 'Income, expenditure, change in inventory, depreciation'],
        ]),
    ])

    set_page(eco, 44, [
        '• Railway Budget: separated in 1921 (Acworth Committee); merged back in 2016 (Bibek Debroy Committee), effective FY 2017–18.',
        '• Three Functions of Budget: (1) Allocation (public vs private goods) · (2) Redistribution (progressive tax / transfers) · (3) Stabilisation (spending & tax control).',
        '• Gender Sensitive Budget introduced: 2005–06 · Child Budgeting: 2008–09 · 1st female FM (temp.): Indira Gandhi.',
        '• Nirmala Sitharaman: 1st full-time woman FM; record for most consecutive budgets.',
    ], [
        T('Top 5 Finance Ministers by Budgets Presented (PDF p.44)', ['Rank', 'Finance Minister', 'Budgets Presented'], [
            ['1', 'Morarji Desai', '10 budgets (record; 6 consecutive)'],
            ['2', 'P. Chidambaram', '9 budgets'],
            ['3', 'Nirmala Sitharaman', '9 budgets (most consecutive)'],
            ['4', 'Pranab Mukherjee', '8 budgets'],
            ['5', 'Yashwant Sinha', '8 budgets'],
        ]),
        T('Assets vs Liabilities', ['Concept', 'Meaning', 'Examples'], [
            ['Asset', 'Resource with economic value owned or controlled', 'Gold, Property, Roads'],
            ['Liability', 'Obligation/debt owed to another party', 'Loan repayment, Borrowings'],
        ]),
    ])

    set_page(eco, 45, [
        '• The Government Budget is split into two heads: Revenue (recurring) and Capital (one-time / asset-or-liability altering).',
    ], [
        T('Government Budget — Revenue vs Capital Matrix (PDF p.45)', ['Head', 'Frequency & Asset/Liability Effect', 'Household Analog', 'Govt Examples'], [
            ['Revenue Receipts', 'Recurring · No asset/liability change', 'Salary, rent, interest, bonus', 'Tax (Direct & Indirect) · Non-tax (Interest, Dividend, Fees/Fines)'],
            ['Capital Receipts', 'Rare/occasional · ↓ Assets OR ↑ Liabilities', 'Selling property/car, taking loan', 'Borrowings/loans, disinvestment (sale of assets)'],
            ['Revenue Expenditure', 'Recurring · No asset/liability change', 'Ration, EMI interest, electricity bill', 'Salaries, pensions, subsidies, interest paid, grants'],
            ['Capital Expenditure', 'Rare/occasional · ↑ Assets OR ↓ Liabilities', 'Buying car/gold, repaying loan', 'Roads, universities, PSUs, giving loans, loan repayment'],
        ]),
    ])

    set_page(eco, 47, [
        '• Key New-Regime Notes (PDF p.47): ₹12 lakh annual income tax-free via Sec 87A rebate; ₹75,000 standard deduction makes salaried income up to ₹12.75 lakh tax-free.',
        '• Laffer Curve (bell-shaped): plots tax rate vs tax revenue — raising rates beyond an optimum lowers revenue by discouraging work & investment.',
        '• GST is NOT applicable on: Petrol (petroleum products) and Alcohol for human consumption.',
    ], [
        T('Direct vs Indirect vs Paper Tax (PDF p.47)', ['Tax Type', 'Burden & Nature', 'Examples'], [
            ['Direct Tax', 'Paid directly; cannot shift · Progressive (MTR > ATR)', 'Income tax, Corporate tax, Capital gains, Wealth/Gift'],
            ['Indirect Tax', 'Collected indirectly; shifted to buyer · Regressive/prop.', 'GST, Excise (petrol/diesel/ATF), Customs duty'],
            ['Paper Tax', 'Significant only on paper; minimal revenue yield', 'Wealth tax, Gift tax, Estate duty (abolished)'],
        ]),
        T('New Tax Regime Slabs (Union Budget, PDF p.47)', ['Annual Income Slab', 'Tax Rate'], [
            ['Up to ₹4 lakh', 'Nil (0%)'],
            ['₹4 – ₹8 lakh', '5%'],
            ['₹8 – ₹12 lakh', '10% (zero effective tax w/ rebate)'],
            ['₹12 – ₹16 lakh', '15%'],
            ['₹16 – ₹20 lakh', '20%'],
            ['₹20 – ₹24 lakh', '25%'],
            ['Above ₹24 lakh', '30%'],
        ]),
    ])

    set_page(eco, 51, [
        '• Externality: indirect cost or benefit to an uninvolved third party.',
        '• Kelkar Committees: (2002–03) direct tax simplification · (2015) PPP infrastructure reform.',
        '• Raja Chelliah Committee (1991): tax reform — recommended cutting personal/corporate rates & widening tax base.',
        '• Fiscal Consolidation: Debt-to-GDP target 50 ± 1% by 2030 · BE 2026–27 Debt/GDP = 55.6% (RE 2025–26: 56.1%) · FD RE 2025–26 = 4.4%, BE 2026–27 = 4.3% of GDP.',
    ], [
        T('Horizontal Devolution Criteria — 15th vs 16th Finance Commission', ['Criterion', '15th FC (2021–26)', '16th FC (2026–31)'], [
            ['Income Distance', '45%', '42.5%'],
            ['Population (2011)', '15%', '17.5%'],
            ['Demographic Performance', '12.5%', '10%'],
            ['Area', '15%', '10%'],
            ['Forest & Ecology', '10%', '10%'],
            ['Tax & Fiscal Efforts', '2.5%', '— (Removed)'],
            ['Contribution to GDP', '—', '10% (New)'],
            ['Total', '100%', '100%'],
        ]),
    ])

    set_page(eco, 53, [
        '• FRBM Act, 2003: enacted to enforce fiscal discipline, cut fiscal deficit & boost transparency (mandates 3 statements: Medium-Term Fiscal Policy [3-yr rolling], Fiscal Policy Strategy, Macroeconomic Framework).',
        '• FRBM Review Committee (May 2016, chaired by N. K. Singh): Debt-to-GDP target 60% (40% Centre + 20% States); 0.5% escape clause for war/calamity; recommended independent Fiscal Council.',
        '• WMA Agreement (1997): Ways and Means Advances cover temporary cash-flow mismatches between receipts & expenditure (not permanent financing).',
    ], [
        T('NK Singh FRBM Committee — Deficit & Debt Glide Path (% of GDP)', ['Year', 'Fiscal Deficit', 'Revenue Deficit', 'Central Debt'], [
            ['2017–18', '3.0%', '2.1%', '47.3%'],
            ['2018–19', '3.0%', '1.8%', '45.5%'],
            ['2019–20', '3.0%', '1.6%', '43.7%'],
            ['2020–21', '2.8%', '1.3%', '42.0%'],
            ['2021–22', '2.6%', '1.1%', '40.3%'],
            ['2022–23', '2.5%', '0.8%', '38.7%'],
        ]),
    ])

    set_page(eco, 69, [
        '• RBI (“Father of all Banks”): First Governor Sir Osborne Smith · First Indian Governor Sir C. D. Deshmukh · 26th Governor (since 11 Dec 2024): Sanjay Malhotra.',
        '• Emblem: Tiger and Palm Tree · Banking Ombudsman introduced: 1995 · Fixed Rate Repo: 1997.',
        '• Nationalisation executed via RBI (Transfer to Public Ownership) Act, 1948.',
    ], [
        T('Reserve Bank of India (RBI) Founding Timeline (PDF p.69)', ['Year', 'Milestone'], [
            ['1926', 'Hilton Young Commission recommended a central bank'],
            ['1934', 'RBI Act, 1934 passed'],
            ['1935', 'Commenced operations (1 April 1935, Calcutta)'],
            ['1937', 'Headquarters shifted permanently to Mumbai'],
            ['1949', 'Nationalised on 1 January 1949 (full govt ownership)'],
        ]),
    ])

    set_page(eco, 71, [
        '• 1. Regulator of Banks (Banking Regulation Act, 1949): licenses, CRR, SLR & supervision.',
        '• 2. Monetary Authority: controls inflation, money supply & Repo rate.',
        '• 3. Lender of Last Resort: final source of liquidity for commercial banks.',
        '• 4. Currency Printing: banknotes made of 100% cotton (₹1 note & coins issued by Ministry of Finance).',
        '• Barter System limit: Double coincidence of wants.',
    ], [
        T('Indian Coin Mint Marks (below the year stamped on coin)', ['Mark', 'Mint Location'], [
            ['Diamond (◆)', 'Mumbai'],
            ['Star (★)', 'Hyderabad'],
            ['No mark', 'Kolkata (Calcutta)'],
            ['Dot (●)', 'Noida'],
        ]),
    ])

    set_page(eco, 112, [
        '• Planning Commission 2011–12 BPL shares (Tendulkar): Rural 25.7% · Urban 13.7% · Overall 21.9%.',
        '• Reference periods: 30-day recall for food/frequent items; 365-day recall for infrequent non-food items (clothing, footwear, durables).',
    ], [
        T('Three Key Poverty Estimation Committees (PDF p.112)', ['Committee', 'Year', 'Recall / Method', '2011–12 Poverty Line (per capita/mo)'], [
            ['Lakdawala', '1993', 'Calorie-based · State lines · CPI-IW & CPI-AL', 'Calorie norms (updated via CPI)'],
            ['Tendulkar', '2005 (rep. 2009)', 'Moved off calories · Added health/edu · MRP (PPP ~₹33/day)', 'Rural ₹816 · Urban ₹1,000'],
            ['Rangarajan', '2012 (rep. 2014)', 'Calories + protein/fat · Modified MRP (MMRP)', 'Rural ₹972 · Urban ₹1,407'],
        ]),
    ])

    set_page(eco, 140, [
        '• Sixth Five-Year Plan (1980–85, PM Indira Gandhi): ended Rolling Plan; Target 5.2% vs Achieved 5.7% (successful).',
        '• Schemes launched: TRYSEM, IRDP, NREP · NABARD founded (1982) · RLEGP (15 Aug 1983).',
        '• Hindu Rate of Growth (1978, coined by Prof. Raj Krishna): low ~3.5% growth during 1960–1980.',
    ], [
        T('RLEGP vs NREGA / MGNREGA (incl. Jul 2026 Update)', ['Basis', 'RLEGP (1983)', 'NREGA / MGNREGA → VB–G RAM G'], [
            ['Launch Date', '15 Aug 1983 (6th FYP)', 'Act 2005 · Eff. 2 Feb 2006 (10th FYP)'],
            ['Legal Status', 'Government scheme (no legal binding)', 'Statutory Right to Work (Act of Parliament)'],
            ['Eligibility', '1 member of rural landless families only', 'Adults of every rural household (unskilled manual work)'],
            ['Work Guarantee', 'Up to 100 days/year', '100 days/yr → [Jul 2026]: VB–G RAM G Act raises to 125 days/yr'],
            ['Unemployment Allowance', 'None', 'Legal right if no work given within 15 days'],
        ]),
    ])

    set_page(eco, 40, [
        '• Personal Income (PI) = National Income (NI) + Transfer Payments (govt transfers, subsidies, scholarships, pensions, PM-KISAN) − Corporate Tax − Undistributed corporate profit − Social-security payments.',
        '• Personal Disposable Income (PDI) = PI − Direct taxes & mandatory withholdings.',
        '• Potential GDP = full-utilisation output · Recessionary Gap = Potential GDP − Real GDP.',
        '• Gross Domestic Capital Formation (GDCF): total investment creating/expanding physical capital in a period.',
        '• PPP Calculation Example: If same basket costs $1,000 in USA and ₹20,000 in India → PPP Exchange Rate = ₹20,000 ÷ $1,000 = ₹20 per $1 (World Bank India PPP conversion factors hover around ₹20–₹23 per USD).',
    ], [])

    set_page(eco, 57, [
        '• Inflation: sustained rise in general price level → erodes purchasing power & real value of money.',
        '• Impact on Borrowers vs Lenders: Debtors (borrowers) gain (repay with cheaper money); Creditors (lenders) lose unless charging Real Interest Rate = Nominal Interest Rate − Inflation.',
        '• Fisher’s Quantity Theory of Money (Irving Fisher — also gave “Money Illusion”): MV = PT (if Velocity V and Transactions T stay constant, higher Money Supply M directly raises Price Level P).',
    ], [
        T('Fisher’s Equation Variables (MV = PT)', ['Symbol', 'Meaning'], [
            ['M', 'Money Supply'],
            ['V', 'Velocity of Money'],
            ['P', 'General Price Level'],
            ['T', 'Volume of Transactions'],
        ]),
    ])

    set_page(eco, 62, [
        '• WPI Formula: WPI = (Current-year basket cost ÷ Base-year basket cost) × 100 · Published monthly (14th) by OEA, Min. of Commerce & Industry · Base Year: 2022–23 (prev. 2011–12).',
        '• CPI Formula: CPI = (Current-year basket cost ÷ Base-year basket cost) × 100 · Published monthly (12th) by NSO, MoSPI · Base Year: 2024 (calendar year 2024 = 100, released Feb 2026; replacing 2012 — correcting PDF misprint). RBI targets CPI (Combined).',
        '• Inflation Rate = [(Current Year Index − Previous Year Index) ÷ Previous Year Index] × 100.',
    ], [
        T('WPI vs CPI Basket Weightages (PDF p.62)', ['Index', 'Major Component', 'Weightage'], [
            ['WPI', 'Manufactured Goods', '63.13%'],
            ['WPI', 'Primary Articles', '22.76%'],
            ['WPI', 'Fuel & Power', '14.11%'],
            ['CPI (Combined)', 'Food & Beverages (incl. services in CPI)', '45.8% (Highest)'],
            ['CPI (Combined)', 'Housing', '10.0%'],
            ['CPI (Combined)', 'Fuel & Power', '6.8%'],
        ]),
    ])

    set_page(eco, 104, [
        '• Convertibility of Rupee: freedom to convert INR into foreign currency & vice versa.',
        '• Current Account Convertibility: trade, remittances & travel — India adopted FULL convertibility in 1994 (IMF Article VIII).',
        '• Capital Account Convertibility: FDI, FPI, loans & assets — PARTIALLY convertible in India (regulated by RBI).',
        '• Devaluation / Revaluation: government-induced fall/rise under a Fixed Exchange Rate system (Depreciation/Appreciation = market-driven under Floating).',
    ], [
        T('Fixed Exchange Rate vs Floating Exchange Rate (PDF p.104)', ['Parameter', 'Fixed Exchange Rate', 'Floating Exchange Rate'], [
            ['Meaning', 'Rate set & maintained by govt / central bank', 'Moves freely with market supply & demand'],
            ['Controlled By', 'Central Government / Central Bank', 'Market forces (buyers & sellers)'],
            ['Price Rise / Fall', 'Revaluation (up) / Devaluation (down)', 'Appreciation (up) / Depreciation (down)'],
            ['Speculation', 'Occurs when policy change is expected', 'Normal integral part of market pricing'],
        ]),
    ])

    set_page(eco, 113, [
        '• 2004–05: 407 million poor (37.2% BPL — Rural 41.8%, Urban 25.7%).',
        '• 2011–12: 270 million poor (~21.9% overall).',
        '• Pace of decline: 1993–94 to 2004–05 = 0.74%/yr · 2004–05 to 2011–12 = 2.4%/yr.',
    ], [
        T('State-wise Poverty Rates — Highest & Lowest (2011–12, PDF p.113)', ['Category', 'Rank', 'State', 'Poverty Rate'], [
            ['Highest', '1', 'Chhattisgarh', '39.9%'],
            ['Highest', '2', 'Jharkhand', '37.0%'],
            ['Highest', '3', 'Bihar', '33.7%'],
            ['Lowest', '1', 'Goa', '5.09%'],
            ['Lowest', '2', 'Kerala', '7.1%'],
        ]),
    ])

    set_page(eco, 116, [
        '• Human Development Index (HDI): created in 1990 by Mahbub ul Haq (Pakistan) & Amartya Sen (India — 1st Indian Economics Nobel laureate, 1998).',
        '• Head Count Ratio (HCR): % of population living Below Poverty Line (BPL); also called Poverty Headcount Index.',
    ], [
        T('MDGs vs Sustainable Development Goals (SDGs, PDF p.116)', ['Framework', 'Timeline', 'Scope'], [
            ['MDGs (Millennium Dev. Goals)', 'Pre-2015 (deadline 2015)', '8 goals (replaced by SDGs)'],
            ['SDGs (UN, New York)', 'Adopted 2015 · Eff. 1 Jan 2016 · Target 2030', '17 Goals · 169 Targets'],
        ]),
    ])

    set_page(eco, 117, [
        '• Marginal Propensity to Consume (MPC): fraction of additional income spent on consumption rather than saved.',
        '• Formula: MPC = ΔC ÷ ΔY (Change in Consumption ÷ Change in Income). Range: 0 to 1 (lower at higher incomes).',
        '• Example: If income rises ₹10,000 and spending rises ₹1,000 → MPC = 1,000 ÷ 10,000 = 0.1 (higher MPC boosts aggregate expenditure).',
    ], [])

    eco_path.write_text(json.dumps(eco, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')
    print('economics.json: Pass 2 reconstructed 19 pages + cleaned 2 formula pages!')

    # ===== 3. ANCIENT HISTORY (+12 pages) =====
    hist_path = DEEP / 'ancient_history.json'
    hist = json.loads(hist_path.read_text(encoding='utf-8'))

    set_page(hist, 2, [
        '• BCE counts downward as time moves forward (e.g., 8th century BCE = 800–700 BCE; 3rd century CE = 200–300 CE). Earth is ~4.5 billion years old.',
        '• Archaeology studies material remains without written records; History begins with deciphered written evidence.',
        '• James Mill (The History of British India, 1817) famously divided Indian history into Hindu, Muslim & British periods.',
    ], [
        T('Eras of Indian History (PDF p.2)', ['Era', 'Span (approx.)', 'Marker'], [
            ['Ancient History', 'Earliest times → 7th c. CE', 'Stone Age to Post-Gupta'],
            ['Medieval History', '8th c. → 18th c. CE', 'Start of Islamic invasions'],
            ['Modern History', '18th c. CE → Present', 'Beginning of British Rule'],
        ]),
        T('C. J. Thomsen’s Three-Age System', ['Age', 'Stage', 'Tool Material'], [
            ['Stone Age', 'Pre-history (no writing)', 'Stone (followed by Copper Age)'],
            ['Bronze Age', 'Proto-history (script undeciphered)', 'Bronze'],
            ['Iron Age', 'History (deciphered writing)', 'Iron'],
        ]),
    ])

    set_page(hist, 12, [
        '• IVC (Bronze Age) named by John Marshall (ASI Director); 1st ASI Chairman: Alexander Cunningham (Father of Indian Archaeology, identified Taxila); 1st Female ASI Director: Debala Mitra.',
        '• Harappa (1st site, 1921): Dayaram Sahni · Mohenjodaro (1922, “Oasis/Garden of IVC”): Rakhal Das Banerjee.',
        '• Hakra river shift drove transition to Late Harappan; Cholistan sites (Bahawalpur, Pakistan) largely abandoned ~1800 BCE.',
    ], [
        T('Three Chronological Phases of Harappan Civilisation', ['Phase', 'Period', 'Key Sites'], [
            ['Early Harappan', '3000–2600 BCE', 'Damb Sadaat, Kot Diji, Siswal, Amri-Nal'],
            ['Mature Harappan', '2600–1900 BCE', 'Mohenjodaro, Harappa, Dholavira, Lothal, Kalibangan, Rakhigarhi, Ganweriwala, Banawali'],
            ['Late Harappan', '1900–1700 BCE', 'Mitathal, Rangpur, Jhukar, Amri, Desalpur, Daimabad, Ahar'],
        ]),
        T('Four Cardinal Boundaries of IVC (PDF p.12)', ['Direction', 'Extreme Site', 'Modern Region'], [
            ['Northernmost', 'Manda', 'Jammu & Kashmir (Chenab)'],
            ['Southernmost', 'Daimabad', 'Maharashtra (Pravara)'],
            ['Easternmost', 'Alamgirpur', 'Uttar Pradesh (Hindon)'],
            ['Westernmost', 'Sutkagendor', 'Makran / Balochistan (Dasht)'],
        ]),
    ])

    set_page(hist, 22, [
        '• Vedic Period: 1500–500 BCE (Iron Age) — Early Vedic / Rigvedic (1500–1000 BCE, pastoral) & Later Vedic (1000–600 BCE).',
        '• Boghazkoi Inscription (Türkiye): names Indra, Varuna, Mitra, Nasatya — supports Central Asian migration theory.',
        '• Vedas (root “Vid” = to know): Apaurusheya (not man-made), passed orally (Shruti). Oldest related Aryan text: Zend-Avesta (Iran). Only Rigveda is Early Vedic; other three are Later Vedic.',
        '• Bal Gangadhar Tilak wrote “The Arctic Home in the Vedas”.',
    ], [
        T('Four Sub-Divisions of Each Veda (PDF p.22)', ['Sub-Division', 'Core Content'], [
            ['1. Samhita', 'Collection of hymns (suktas / mantras)'],
            ['2. Brahmanas', 'Prose explanations of sacrifices & rituals'],
            ['3. Aranyakas', '“Forest books” for hermits (transition to philosophy)'],
            ['4. Upanishads', 'Philosophical texts (Vedanta · Jnana & Bhakti Marg)'],
        ]),
    ])

    set_page(hist, 32, [
        '• Origin of Heterodox (Nastika) sects: opposed Brahmanical dominance, costly Vedic animal sacrifices (harming agrarian economy), & birth-based Varna; punch-marked coins boosted Vaishya traders; Kshatriya founders (Mahavira & Buddha). Neither accepts a supreme creator God.',
        '• Vardhamana Mahavira (24th, “Nayaputta”): b. 540 BCE Kundagram (Vaishali, Bihar) · d. 468 BCE Pavapuri (age 72) · Father Siddhartha (Jnatrika) · Mother Trishala (Licchavi) · Wife Yashoda · Daughter Priyadarshana (m. Jamali, 1st disciple). Left home at 30 with Makkhali Gosala.',
    ], [
        T('Important Jain Tirthankaras (Total: 24)', ['Number', 'Name', 'Birthplace', 'Emblem / Symbol'], [
            ['1st', 'Rishabh Dev (Adinatha)', 'Ayodhya', 'Bull'],
            ['22nd', 'Arishtanemi (Neminatha)', 'Sauripura', 'Shankh (Conch)'],
            ['23rd', 'Parshvanatha', 'Varanasi', 'Serpent (Hooded Snake)'],
            ['24th', 'Vardhamana Mahavira', 'Kundagram (Vaishali)', 'Lion'],
        ]),
    ])

    set_page(hist, 33, [
        '• Mahavira (24th Tirthankara): Enlightenment at 42 under a Sal tree at Jambhikagrama (Rijupalika river); 1st sermon at Pava; Rigveda mentions only Rishabh Dev (1st) & Arishtanemi (22nd).',
        '• Ajivika Sect: founded by Makkhali Gosala (extreme fatalism & asceticism).',
        '• Jain Triratnas (3 Jewels to Moksha): Right Knowledge (Samyak Jnana) · Right Faith (Samyak Darshana) · Right Conduct (Samyak Charitra).',
        '• Split (Digambara vs Shvetambara): Chandragupta Maurya & Bhadrabahu migrated to Shravanabelagola (Sallekhana fasting) → Digambaras (sky-clad); Sthulabhadra stayed in Magadha → Shvetambaras. Texts: Angas.',
    ], [
        T('Key Jainism Terms (PDF p.33 — reconstructed)', ['Term', 'Meaning'], [
            ['Moksha / Nirvana', 'Liberation / Death (end of rebirth cycle)'],
            ['Kaivalya', 'Supreme Enlightenment / omniscience'],
            ['Basadis', 'Jain monasteries / temples'],
            ['Kevalin', 'Perfectly learned enlightened soul'],
            ['Jina', 'Conqueror of passions (liberated from rebirth)'],
            ['Asrava', 'Inflow of karmic matter into the soul'],
        ]),
        T('Five Vows (Panch Vrata) of Jainism', ['Vow', 'Meaning', 'Added By'], [
            ['1. Ahimsa', 'Non-violence', 'Parshvanatha (Chaturyama)'],
            ['2. Satya', 'Speak only truth', 'Parshvanatha (Chaturyama)'],
            ['3. Asteya', 'Do not steal', 'Parshvanatha (Chaturyama)'],
            ['4. Aparigraha', 'Non-possession / detachment', 'Parshvanatha (Chaturyama)'],
            ['5. Brahmacharya', 'Celibacy / fidelity', 'Added by Lord Mahavira'],
        ]),
    ])

    set_page(hist, 35, [
        '• Gautam Buddha (“Light of Asia” · Shakyamuni · Tathagata): Shakya clan · b. 563 BCE Lumbini (Nepal) · d. 483 BCE Kushinagara (UP) · Childhood name Siddhartha.',
        '• Family: Father Suddhodhana · Mother Mahamaya (Koliya) · Step-mother Mahaprajapati Gautami (1st Bhikkhuni) · Wife Yashodhara · Son Rahul.',
        '• Left home at 29 · Teachers: Alara Kalama (1st), Udraka Ramaputra (2nd) · Enlightenment: Uruvela (Bodh Gaya) under Bodhi (Peepal) tree near Niranjana river (49 days) · 1st sermon: Sarnath.',
        '• Ashtangika Marga (Eightfold Path): Right Mindfulness · View · Intention · Concentration · Speech · Action · Effort · Livelihood.',
    ], [
        T('Buddha’s 5 Great Life Events, Terms & Symbols (PDF p.35)', ['Life Event', 'Buddhist Term', 'Symbol'], [
            ['Birth', 'Janma', 'Lotus / Bull'],
            ['Great Departure (age 29)', 'Mahabhinishkramana', 'Horse (Kanthaka)'],
            ['Enlightenment', 'Nirvana / Bodhi', 'Bodhi Tree (Peepal)'],
            ['First Sermon (Sarnath)', 'Dharmachakrapravartana', 'Wheel (Chakra)'],
            ['Death (Kushinagara)', 'Mahaparinirvana', 'Stupa'],
        ]),
    ])

    set_page(hist, 36, [
        '• Four Noble Truths: (1) Suffering (Dukkha) · (2) Cause = Desire (Tanha) · (3) End of suffering (Nirodha) · (4) Path = Eightfold Path (Magga).',
        '• Major Disciples: Sariputta, Upali, Moggallana, Ananda, Mahakasyapa, Subhuti · Three Jewels (Triratna): Buddha, Dhamma, Sangha.',
    ], [
        T('All Four Buddhist Councils — Chronological (PDF pp.36–37)', ['Council', 'Year & Place', 'Patron', 'President', 'Key Outcome'], [
            ['1st Council', '483 BCE · Rajgriha', 'Ajatashatru', 'Mahakasyapa', 'Sutta (Ananda) & Vinaya (Upali) Pitakas'],
            ['2nd Council', '383 BCE · Vaishali', 'Kalashoka', 'Sabakami', 'Split: Sthaviravadins vs Mahasanghikas'],
            ['3rd Council', '250 BCE · Pataliputra', 'Ashoka', 'Moggaliputta Tissa', 'Abhidhamma Pitaka compiled'],
            ['4th Council', '72 CE · Kundalvana (Kashmir)', 'Kanishka', 'Vasumitra', 'Split: Hinayana vs Mahayana'],
        ]),
    ])

    set_page(hist, 37, [
        '• Tripitaka (“Three Baskets”): (1) Sutta Pitaka — teachings compiled by Ananda (5 Nikayas: Digha, Majjhima, Samyutta, Anguttara, Khuddaka) · (2) Vinaya Pitaka — monastic rules · (3) Abhidhamma Pitaka — philosophy.',
        '• Pali Literature: Milindapanho (Menander & Nagasena) · Visuddhimagga (Buddhaghosa) · Nettipakarana · Dipavamsa (oldest Sri Lankan chronicle) · Mahavamsa (Mahanama, 5th c. CE).',
    ], [
        T('Three Major Sects of Buddhism (PDF p.37)', ['Sect', 'Core Belief / Text', 'Key Regions'], [
            ['Hinayana (Theravada)', 'No idol worship · No rebirth of Buddha · Pali', 'Sri Lanka, Cambodia, Myanmar, South India'],
            ['Mahayana', 'Idol worship · Bodhisattva & rebirth · Sanskrit', 'China, Japan, South Korea, Vietnam'],
            ['Vajrayana', 'Tantric Buddhism (East India / Tibetan roots)', 'Tibet, Sikkim, West Bengal'],
        ]),
    ])

    set_page(hist, 38, [
        '• Sanskrit Buddhist Texts: Buddhacharita (Ashvaghosha) · Jataka Tales (previous births) · Avadanasataka · Divyavadana · Arya Manjushri Mulakalpa.',
        '• Bodhisattvas (delay Nirvana to help others — Mahayana): Avalokitesvara (Compassion) · Manjushri (Wisdom) · Vajrapani (Power & protection) · Maitreya (Future Buddha).',
        '• Kesaria Stupa notes: built by Ashoka, discovered by Colin Mackenzie (1814), excavated by K. K. Muhammed, enlarged under Guptas.',
    ], [
        T('10 Famous Buddhist Stupas & Locations (PDF p.38 — reconstructed)', ['Stupa', 'Location / State', 'Exam Fact'], [
            ['Kesariya Stupa', 'Bihar', 'Built by Ashoka · Largest stupa in India'],
            ['Dhamek Stupa', 'Sarnath, UP', 'Site of Buddha’s first sermon'],
            ['Ramabhar Stupa', 'Kushinagara, UP', 'Cremation site of Buddha'],
            ['Sanchi Stupa', 'Madhya Pradesh', 'Oldest surviving stone stupa in India'],
            ['Shanti Stupa', 'Ladakh', 'White-domed peace stupa'],
            ['Chir Tope', 'Taxila, Pakistan', 'Dharmarajika Stupa'],
            ['Piprahwa Stupa', 'Uttar Pradesh', 'First built by Sakya clan'],
            ['Bharhut Stupa', 'Madhya Pradesh', 'Shunga railings & Jataka carvings'],
            ['Borobudur Stupa', 'Java, Indonesia', 'Largest Buddhist stupa in the world'],
            ['Amaravati Stupa', 'Andhra Pradesh', 'Built by Satavahanas'],
        ]),
    ])

    set_page(hist, 39, [
        '• Amaravati Stupa (AP): Satavahana dynasty; discovered by Colin Mackenzie (1797).',
        '• Sanchi Stupa (MP): built by Ashoka (3rd c. BCE), enlarged in sandstone by Shungas, 4 cardinal Toranas added by Satavahanas (1st c. BCE). Discovered by Henry Taylor (1818); houses relics of Sariputta & Moggallana; Chethiyagiri festival.',
        '• Eight Holy Places (Ashtamahasthana): Lumbini · Rajgir · Bodh Gaya · Vaishali · Sarnath · Shravasti · Kushinagara · Sankisa (Sankosia).',
        '• Namdroling Monastery (Bylakuppe, Karnataka): known as “The Golden Temple”.',
    ], [
        T('Important Buddhist Monasteries (PDF p.39)', ['Monastery', 'State / UT'], [
            ['Thiksey Monastery', 'Ladakh'],
            ['Hemis Monastery', 'Ladakh'],
            ['Alchi Gompa', 'Ladakh'],
            ['Rumtek Monastery', 'Sikkim'],
            ['Kye / Key Gompa', 'Himachal Pradesh'],
        ]),
        T('Five Architectural Parts of a Stupa', ['Part', 'Meaning / Role'], [
            ['Anda', 'Hemispherical solid dome (relic mound)'],
            ['Medhi', 'Elevated circular terrace supporting the Anda'],
            ['Vedika', 'Protective stone railing around the stupa'],
            ['Torana', 'Carved cardinal gateway (4 directions at Sanchi)'],
            ['Pradakshina Patha', 'Circular circumambulatory walkway'],
        ]),
    ])

    set_page(hist, 55, [
        '• Barabar Hill Caves (Ashoka) & Nagarjuni Caves (grandson Dasharatha Maurya) in Bihar: oldest surviving rock-cut caves — built for Ajivika monks [CORRECTED: PDF misprint said Buddhist monks], incl. Lomas Rishi Cave.',
        '• Nigali Sagar (Nepal): Ashoka rebuilt Konagamana Stupa · Rummindei (Lumbini) Pillar: commemorates Buddha’s birthplace; reduced village tax (Bhaga) to ⅛.',
    ], [
        T('Kautilya’s Saptanga Theory — 7 Limbs of State (PDF p.55)', ['#', 'Element', 'Sanskrit Term'], [
            ['1', 'King', 'Raja / Swami'],
            ['2', 'Minister / Secretary', 'Amatya'],
            ['3', 'Territory / Population', 'Janapada'],
            ['4', 'Fort', 'Durga'],
            ['5', 'Treasury', 'Kosha'],
            ['6', 'Army / Coercion', 'Danda'],
            ['7', 'Ally / Friend', 'Mitra'],
        ]),
        T('Two Mauryan Courts & Five Key Taxes', ['Category', 'Term', 'Head / Meaning'], [
            ['Civil Court', 'Dharmasthiya Nyayalaya', 'Vyavaharika (personal disputes)'],
            ['Criminal Court', 'Kantakasodhana Nyayalaya', 'Pradeshta (state vs people)'],
            ['Gold Tax', 'Hiranya', 'Paid in cash / gold'],
            ['Emergency Tax', 'Pranaya', 'Levied during crises'],
            ['Village Kind Tax', 'Pindakara', 'Collective village assessment in kind'],
            ['Army Tax', 'Senabhaktam', 'Maintenance of marching army'],
            ['Surcharge', 'Parsvam', 'Extra tax above standard dues'],
        ]),
    ])

    set_page(hist, 66, [
        '• Cultural Impact of Central Asian rulers: assimilated as Kshatriyas; red clay pottery; equestrian gear, turban & sherwani.',
        '• Satrap System (Greek “Strategos”): provinces under Mahakshatrapa (higher) and Kshatrapa (lower) military governors; worshipped Shiva & Buddha.',
        '• Texts & Science: Buddhacharita (Ashvaghosha) · Mahavastu & Divyavadana · Kamasutra (Vatsyayana) · Charaka Samhita (1st–2nd c. CE, Father of Medicine) · Agnivesha Tantra · Sushruta (Father of Surgery).',
    ], [
        T('Gandhara School vs Mathura School of Art (PDF p.66)', ['Feature', 'Gandhara Art', 'Mathura Art'], [
            ['Origin / Patrons', 'Indo-Greeks (Hellenistic)', 'Indigenous (developed by Kushanas)'],
            ['Religion / Theme', 'Buddhist themes only', 'Hinduism + Jainism + Buddhism'],
            ['Material Used', 'Grey schist (bluish-grey stone)', 'Spotted red sandstone'],
            ['Style & Mudra', 'Exquisite Hellenistic detailing', 'Imaginative · Mainly Abhaya Mudra'],
            ['Eyes', 'Half-closed (meditative)', 'Wide open (alert / spiritual)'],
            ['Halo behind head', 'Not well-developed (plain)', 'Elaborately decorated halo'],
            ['Robe / Drapery', 'Heavy, opaque wavy folds', 'Thin, transparent drapery'],
        ]),
    ])

    set_page(hist, 82, [
        '• Adhisthana Adhikarana (Damodarpur copper plates, Bengal, 5th–6th c. CE): functioned as local court, revenue office & administrative supervisory body.',
        '• Gupta Culture Sites: Varaha Idol (Udayagiri, Vidisha, MP — Chandragupta II) · Dashavatara Temple (Deogarh, Lalitpur, UP) · Bhitargaon Brick Temple (UP — one of the oldest brick temples).',
    ], [
        T('10 Gupta Officers in Adhisthana Adhikarana (PDF p.82)', ['#', 'Officer', 'Role / Meaning'], [
            ['1', 'Vishayapati', 'Head of District (Vishaya)'],
            ['2', 'Kumaramatya', 'High-ranking officer'],
            ['3', 'Rajasthaniya', 'Royal representative'],
            ['4', 'Ayukta', 'General administrative officer'],
            ['5', 'Sresthin', 'Representative of merchant guild'],
            ['6', 'Sarthavaha', 'Leader of merchant caravan'],
            ['7', 'Prathama Kulika', 'Chief artisan'],
            ['8', 'Lekhaka (Pustapala)', 'Record-keeping official'],
            ['9', 'Dutaka', 'Royal messenger'],
            ['10', 'Kayastha', 'Scribe / clerk'],
        ]),
        T('Nine Gupta-Period Taxes (PDF p.82)', ['#', 'Tax Term', 'Meaning'], [
            ['1', 'Bhaga', '1/6th of produce paid by cultivators'],
            ['2', 'Bhoga', 'Periodic supply of fruits, flowers, wood to King'],
            ['3', 'Bali', 'Oppressive / compulsory tax'],
            ['4', 'Uparikara', 'Extra / additional tax'],
            ['5', 'Vishti', 'Forced labour in lieu of tax'],
            ['6', 'Halivakara', 'Plough tax (paid by plough owners)'],
            ['7', 'Udakabhaga', 'Water / irrigation tax'],
            ['8', 'Hiranya', 'Special-purpose tax in cash or gold'],
            ['9', 'Pranaya', 'Emergency tax'],
        ]),
    ])

    set_page(hist, 70, [
        '• South India Megalithic Age (Iron Age, ~2500–500 BCE): skipped a distinct Bronze Age; pastoralists with secondary agriculture; Black and Red Ware pottery; history begins with Chera, Pandya & Chola dynasties.',
    ], [
        T('Key Megalithic Burial Terms (PDF p.70)', ['Structure / Term', 'Meaning'], [
            ['Dolmen', 'Table-like megalithic tomb made of large stone slabs'],
            ['Menhir', 'Tall upright standing memorial stone'],
            ['Black & Red Ware', 'Characteristic Iron Age pottery style'],
        ]),
    ])

    set_page(hist, 112, [
        '• Tripartite Struggle (8th–10th c. CE): fought over Kannauj (symbol of imperial legitimacy in North India).',
        '• Pala Sequence: (1) Gopala → (2) Dharmapala → (3) Devapala → (4) Mahipala → (5) Ramapala (Mahayana Buddhists).',
        '• Gopala (750–770 CE): elected founder; ended anarchy in Bengal; founded Odantapuri University.',
        '• Dharmapala (770–810 CE, “Paramsaugat”): founded Vikramashila (Vajrayana, Bhagalpur) & Somapura Universities; defeated Indrayudha & installed Chakrayudha at Kannauj.',
    ], [
        T('Three Contenders in the Tripartite Struggle (PDF p.112)', ['Dynasty', 'Region', 'Core Base'], [
            ['Palas', 'East India', 'Bengal & Bihar'],
            ['Gurjara-Pratiharas', 'West & Central India', 'Rajasthan, MP, Gujarat'],
            ['Rashtrakutas', 'Deccan', 'Maharashtra & Karnataka'],
        ]),
    ])

    hist_path.write_text(json.dumps(hist, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')
    print('ancient_history.json: Pass 2 reconstructed 15 pages!')


if __name__ == '__main__':
    main()

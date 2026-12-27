"""Subject-wise deep polish for Indian Polity (v5.4.0).

Verified directly against the original 216-page PDF (polity_complete_english_notes.pdf).
- Puts EVERY PDF trick / mnemonic cleanly inside a table.
- Removes all emojis / dingbats and noisy 'corrected typo' meta-notes (silently keeps clean, error-free facts).
- Fixes Article 246A(2) (inter-state GST is exclusive to Parliament, not States) and restores the
  missing 'Indian Councils Act, 1909 (contd.)' section heading on p.213.
- Attaches 9 inline theme-aware SVG page diagrams (pg['diagrams']) matching the original visual pages.
- Idempotent.
"""
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
POL_PATH = ROOT / 'deep_notes' / 'polity.json'


def T(caption, headers, rows):
    return {'caption': caption, 'headers': headers, 'rows': rows}


def set_page(pol, p_num, lines, tables, diagrams=None):
    for ch in pol['chapters']:
        for pg in ch['fullPages']:
            if pg['p'] == p_num:
                pg['lines'] = lines
                pg['tables'] = tables
                if diagrams:
                    pg['diagrams'] = diagrams
                else:
                    pg.pop('diagrams', None)
                return True
    raise ValueError(f'Polity page {p_num} not found!')


def get_page(pol, p_num):
    for ch in pol['chapters']:
        for pg in ch['fullPages']:
            if pg['p'] == p_num:
                return pg
    raise ValueError(f'Polity page {p_num} not found!')


def main():
    pol = json.loads(POL_PATH.read_text(encoding='utf-8'))

    # p.12 — Salient Features + Written vs Unwritten + Added/Repealed Parts + 3-Tier Govt diagram
    set_page(pol, 12, [
        '• Indian Constitution is the lengthiest written Constitution in the world.',
        '• Originally: 395 Articles, 22 Parts, 8 Schedules. Presently: 448+ Articles, 25 Parts, 12 Schedules.',
        '• Mix of Rigidity & Flexibility: some parts amend by simple majority (flexible), others require special majority (rigid).',
        '• Federalism (borrowed from Canada): states derive power directly from the Constitution, with a strong Centre (unitary bias).',
        '• Knesset is the unicameral parliament of Israel.',
    ], [
        T('Written vs Unwritten Constitution', ['Feature', 'Written (e.g., India)', 'Unwritten (e.g., UK, Israel)'], [
            ['Structure', 'Compiled systematically in one document', 'Not codified in a single document'],
            ['Origin', 'Formally constituted by an Assembly', 'Evolved via customs, conventions & statutes'],
            ['Amendment', 'Not easy to amend (rigid / mixed)', 'Easy to amend (ordinary law)'],
            ['Examples', 'India, USA', 'UK, Israel'],
        ]),
        T('Parts Added or Repealed Since 1950', ['Part', 'Subject', 'Amendment / Status'], [
            ['Part IV-A', 'Fundamental Duties', 'Added · 42nd Amend (1976)'],
            ['Part VII', 'States in Part B of 1st Schedule', 'Repealed · 7th Amend (1956)'],
            ['Part IX-A', 'Municipalities', 'Added · 74th Amend (1992)'],
            ['Part IX-B', 'Co-operative Societies', 'Added · 97th Amend (2011)'],
            ['Part XIV-A', 'Tribunals', 'Added · 42nd Amend (1976)'],
        ]),
    ], ['pg_p12_three_tier'])

    # p.14 — Schedules 1–6 Overview Table + 6th Schedule 'ATM without Money' Trick Table
    set_page(pol, 14, [
        '• Schedule 5 (Art 244(1)): President declares “Scheduled Areas” · Tribal Advisory Council (TAC): up to 20 members (¾ ST MLAs), only advises the Governor.',
        '• 10 Fifth Schedule States: Andhra Pradesh, Chhattisgarh, Gujarat, Himachal Pradesh, Jharkhand, Madhya Pradesh, Maharashtra, Odisha, Rajasthan & Telangana.',
        '• Schedule 6 (Art 244(2)): Autonomous District Councils (ADCs) for 5 yrs (by Governor) — legislative, judicial, financial & executive powers over land, forest & village admin; Governor may organise, reorganise or alter district boundaries & names.',
        '• ADC Strength: up to 30 members (26 elected by adult suffrage + up to 4 nominated by Governor). Exception: Bodoland Territorial Council (BTC) has 46 members (40 elected + 6 nominated by Governor).',
    ], [
        T('Schedules 1–6 — Core Provisions', ['Schedule', 'Subject & Key Exam Details'], [
            ['Schedule 1', 'Names of States & UTs and their territorial jurisdiction'],
            ['Schedule 2', 'Emoluments, allowances & privileges: President, Governor, Speaker & Dy. Speaker (LS/LA), Chairman & Dy. Chairman (RS/LC · incl. VP as RS Chair), SC/HC Judges, CAG'],
            ['Schedule 3', 'Oaths & affirmations (Union + State): Ministers, MPs, MLAs, SC/HC Judges, CAG (excludes Pres. [60], VP [69], Gov. [159])'],
            ['Schedule 4', 'Allocation of seats in Rajya Sabha (States + Delhi, Puducherry, J&K)'],
            ['Schedule 5', 'Administration of Scheduled Areas & STs (10 States · TAC up to 20 members, ¾ ST MLAs)'],
            ['Schedule 6', 'Administration of tribal areas in 4 NE States via Autonomous District & Regional Councils (ADCs)'],
        ]),
        T('6th Schedule States Trick — “ATM without Money”', ['Cue', 'State', 'Status in 6th Schedule'], [
            ['A', 'Assam', 'Included (e.g., Bodoland TC, Karbi Anglong, Dima Hasao)'],
            ['T', 'Tripura', 'Included (Tripura Tribal Areas ADC)'],
            ['M', 'Meghalaya', 'Included (Khasi, Jaintia & Garo Hills ADCs)'],
            ['M', 'Mizoram', 'Included (Chakma, Mara & Lai ADCs)'],
            ['without Money', 'Manipur', 'NOT included (common SSC CGL trap!)'],
        ]),
    ])

    # p.17 — Fix 'Schdules' typo + keep 9-12 schedule facts clean
    p17 = get_page(pol, 17)
    p17['lines'] = [
        l.replace('Schdules', 'Schedules')
        for l in p17['lines']
        if 'Trick to learn' not in l
    ]

    # p.18 — Full TEARS OF OLD PM Trick Table (including Official Languages!)
    set_page(pol, 18, [
        '• Mnemonic covers all 12 Schedules (originally 8; 9th–12th added by Constitutional Amendments).',
    ], [
        T('All 12 Schedules Trick — “TEARS OF OLD PM”', ['Letter', 'Schedule', 'Provision & Key Exam Note'], [
            ['T', '1st Schedule', 'Territories & States (names of 28 States & 8 UTs)'],
            ['E', '2nd Schedule', 'Emoluments, salaries & allowances (President, Governors, Judges, CAG)'],
            ['A', '3rd Schedule', 'Affirmations & Oaths (ministers, judges, MPs — excludes Pres., VP & Gov.)'],
            ['R', '4th Schedule', 'Rajya Sabha seat allocation (States + Delhi, Puducherry, J&K)'],
            ['S', '5th Schedule', 'Scheduled Areas & Scheduled Tribes administration (10 States)'],
            ['O', '6th Schedule', 'Other Tribal Areas (AMTM: Assam, Meghalaya, Tripura, Mizoram)'],
            ['F', '7th Schedule', 'Federal Lists (Union 100 [98] · State 61 [59] · Concurrent 52)'],
            ['O', '8th Schedule', 'Official Languages (22 recognised; originally 14; English NOT included)'],
            ['L', '9th Schedule', 'Land Reforms & protected Acts (1st Amend, 1951; post-1973 reviewable per IR Coelho 2007)'],
            ['D', '10th Schedule', 'Defection (Anti-Defection Law — 52nd Amend, 1985; 91st Amend, 2003)'],
            ['P', '11th Schedule', 'Panchayats / Panchayati Raj (73rd Amend, 1992 · 29 functional matters)'],
            ['M', '12th Schedule', 'Municipalities / Urban local bodies (74th Amend, 1992 · 18 functional matters)'],
        ]),
    ])

    # p.25 — Preamble landmark cases + ISS/SIS trick inside table
    set_page(pol, 25, [
        '• Enforceability: Preamble is NOT enforceable in court — neither a source of legislative power nor a restriction, but an aid to interpretation.',
        '• Ashwini Kumar Upadhyay v. Union of India (Nov 2024): Supreme Court dismissed petitions challenging the insertion of “Socialist” and “Secular”.',
    ], [
        T('Landmark Preamble Cases — Part of Constitution & Amendability', ['Case & Year', 'Supreme Court Ruling'], [
            ['Berubari Union Case (1960)', 'NOT a part of the Constitution; cannot be amended; only a key to understanding'],
            ['Kesavananda Bharati (1973)', 'Overruled Berubari — IS a part of the Constitution; reflects Basic Structure (cannot be destroyed)'],
            ['LIC of India Case (1995)', 'Reaffirmed Kesavananda: Preamble is an integral part of the Constitution'],
        ]),
        T('42nd Amendment (1976) Words — Trick: ISS / SIS', ['Letter', 'Word Added (only amendment to Preamble)'], [
            ['I', 'Integrity'],
            ['S', 'Socialist'],
            ['S', 'Secular'],
        ]),
    ])

    # p.26 — Remove meta-note about corrected typos (values in table are already clean!)
    p26 = get_page(pol, 26)
    p26['lines'] = [
        '• Originally 22 Parts (395 Articles, 8 Schedules); presently 25 Parts (448+ Articles, 12 Schedules).',
    ]

    # p.30 — Crystal-clear Simple Majority formula + Princely States + Part A–D
    set_page(pol, 30, [
        '• Article 3 Bill Rule: Introduced only with prior recommendation of the President, who refers it to the concerned state legislature for views (non-binding).',
        '• 5th Constitutional Amendment (1955): Empowered the President to set a time limit for state legislatures to express views on Art 3 bills.',
        '• Article 4(2): Laws under Art 2 or Art 3 amending the 1st or 4th Schedule are NOT Art 368 amendments — passed by Simple Majority.',
        '• Simple Majority Formula: More than 50% of members present and voting → (Total members present & voting ÷ 2) + 1.',
        '• Ceding Indian territory to a foreign country DOES require an Art 368 amendment (Berubari Union, 1960 → 9th CA, 1960).',
        '• 100th CA (2015): India–Bangladesh Land Boundary Agreement (111 enclaves transferred to Bangladesh; 51 to India).',
    ], [
        T('Integration of 3 Holdout Princely States (562/565 joined immediately)', ['State', 'Date / Method', 'Key Detail'], [
            ['Jammu & Kashmir', '26 Oct 1947 · Instrument of Accession', 'Signed by Maharaja Hari Singh after tribal invasion'],
            ['Junagarh', 'Referendum (Plebiscite)', 'People voted to accede to India'],
            ['Hyderabad', 'Sep 1948 · Operation Polo', 'Integrated via police / military action'],
        ]),
        T('1950 Four-Fold Classification of States (abolished by 7th CA, 1956)', ['Category', 'Description'], [
            ['Part A', 'Former Governor’s Provinces'],
            ['Part B', 'Former Princely States with legislatures'],
            ['Part C', 'Chief Commissioner’s Provinces'],
            ['Part D', 'Andaman & Nicobar Islands'],
        ]),
    ])

    # p.32 — Complete AAM GUNAH HAI MAIM TUSSI GAO AUR MOJ LO table + diagram!
    set_page(pol, 32, [
        '• Bombay Reorganisation Act, 1960 bifurcated Bombay into Maharashtra and Gujarat (both celebrate Statehood Day on 1st May).',
        '• 1st November is Formation Day for 7 States (Andhra Pradesh, Chhattisgarh, Haryana, Karnataka, Kerala, Madhya Pradesh, Punjab) and 2 UTs (Lakshadweep, Puducherry).',
    ], [
        T('State Formation Order Trick — “AAM GUNAH HAI MAIM TUSSI GAO AUR MOJ LO”', ['#', 'Cue', 'State', 'Formation Date & Amendment'], [
            ['1', 'Aa', 'Andhra Pradesh', '1 Nov 1956 (full-fledged state; 1st linguistic 1953)'],
            ['2', 'M', 'Maharashtra', '1 May 1960 (Bombay Reorg. Act)'],
            ['3', 'Gu', 'Gujarat', '1 May 1960 (Bombay Reorg. Act)'],
            ['4', 'Na', 'Nagaland', '1 Dec 1963 (16th State)'],
            ['5', 'H', 'Haryana', '1 Nov 1966 (Chandigarh became UT)'],
            ['6', 'Hai', 'Himachal Pradesh', '25 Jan 1971'],
            ['7', 'Mai', 'Meghalaya', '21 Jan 1972'],
            ['8', 'M', 'Manipur', '21 Jan 1972'],
            ['9', 'Tu', 'Tripura', '21 Jan 1972'],
            ['10', 'SSi', 'Sikkim', '16 May 1975 (36th CA)'],
            ['11', 'Gao', 'Goa', '30 May 1987 (25th State · 56th CA; UT since 1961)'],
            ['12', 'Aur', 'Arunachal Pradesh', '20 Feb 1987 (55th CA, 1986)'],
            ['13', 'Moj lo', 'Mizoram', '20 Feb 1987 (53rd CA, 1986)'],
        ]),
    ], ['pg_p32_state_order'])

    # p.34 — Trick column RIGHT INSIDE Art 371–371J table (matching original PDF p.34!)
    set_page(pol, 34, [
        '• 1966: Punjab Reorganisation Act created Haryana & Chandigarh UT (1 Nov 1966).',
        '• 1987: Daman & Diu became a separate UT after Goa attained statehood (merged with DNH on 26 Jan 2020).',
        '• 31 Oct 2019: J&K reorganised into UTs of J&K (with Assembly) and Ladakh; Legislative Council abolished; 24 of 107 Assembly seats kept vacant for PoK.',
    ], [
        T('Special Provisions for States (Art 371–371J) · Trick: N-A-M-A-A-S-M-A-G-K', ['Trick', 'Article', 'State(s)', 'Key Special Provision'], [
            ['—', 'Art 371', 'Maharashtra & Gujarat', 'Development boards for Vidarbha, Marathwada, Saurashtra & Kutch'],
            ['N', 'Art 371-A', 'Nagaland', 'Parliament acts on Naga customary law/land need Assembly approval'],
            ['A', 'Art 371-B', 'Assam', 'Legislative committee of tribal-area MLAs'],
            ['M', 'Art 371-C', 'Manipur', 'Legislative committee of Hill Areas MLAs'],
            ['A', 'Art 371-D', 'Andhra Pradesh & Telangana', 'Equitable local opportunities in education & public jobs'],
            ['A', 'Art 371-E', 'Andhra Pradesh', 'Establishment of a Central University in Andhra Pradesh'],
            ['S', 'Art 371-F', 'Sikkim', 'Minimum 30-seat Assembly & protection of old laws'],
            ['M', 'Art 371-G', 'Mizoram', 'Mizo customary law, religion & land ownership protection'],
            ['A', 'Art 371-H', 'Arunachal Pradesh', 'Special Governor responsibility for law & order'],
            ['G', 'Art 371-I', 'Goa', 'Legislative Assembly must have at least 30 members'],
            ['K', 'Art 371-J', 'Karnataka', 'Development board & education/job quota for Kalyana-Karnataka'],
        ]),
    ])

    # p.60 — Article 26 4-branch diagram + exact 3:2 Shayara Bano + 9-judge Sabarimala note
    set_page(pol, 60, [
        '• Essential Religious Practice (ERP) Doctrine: Primary test used by the Supreme Court to decide which religious practices qualify for protection under Article 25.',
    ], [
        T('Landmark Religious-Freedom Supreme Court Cases', ['Case & Date', 'Bench / Majority', 'Key Holding & Status'], [
            ['Shirur Mutt Case (16 Apr 1954)', 'Supreme Court', 'Defined limits of state control over religious institutions; birthed the Essential Religious Practices (ERP) doctrine'],
            ['Shayara Bano v. UOI (22 Aug 2017)', '5-Judge Bench · 3:2 Majority', 'Instant triple talaq (talaq-e-biddat) declared unconstitutional, illegal & void — “manifestly arbitrary”'],
            ['Sabarimala Temple Case (2018)', '5-Judge Bench · 4:1 Majority', 'Struck down ban on women aged 10–50 (Art 14 & Art 25). Dissent: Justice Indu Malhotra. Review referred to 9-judge bench'],
        ]),
    ], ['pg_p60_art26'])

    # p.68 — Article 39 TRICK: LDC goes to PHC inside table
    set_page(pol, 68, [
        '• Article 39A (42nd CA, 1976): Equal justice & free legal aid to the poor and weaker sections.',
        '• Legal Services Authorities Act, 1987 (No. 39 of 1987): Enacted 11 Oct 1987, enforced 9 Nov 1995 (National Legal Services Day) — established Lok Adalats.',
        '• Article 40: Organisation of Village Panchayats (basis for Parts IX & IX-A).',
        '• Article 41: Right to work, education & public assistance. MGNREGA (2005, 100 days) replaced from 1 Jul 2026 by VB–G RAM G Act (125 days/year per rural household).',
        '• Oxfam “Survival of the Richest”: Top 1% owns over 40.5% of wealth (illustrating Art 39(c) wealth-concentration concern).',
    ], [
        T('Article 39 Principles — Trick: “LDC goes to PHC”', ['Cue', 'Clause', 'Directive to the State'], [
            ['L', '39(a)', 'Adequate means of Livelihood for all citizens'],
            ['D', '39(b)', 'Fair Distribution of material resources for common good'],
            ['C', '39(c)', 'Prevent Concentration of wealth & means of production'],
            ['P', '39(d)', 'Equal Pay for equal work for men and women'],
            ['H', '39(e)', 'Protect workers’ Health & children from exploitation'],
            ['C', '39(f)', 'Healthy development opportunities for Children (42nd Amend, 1976)'],
        ]),
    ])

    # p.78 — Fundamental Duties TRICK (a)-(k) inside table
    set_page(pol, 78, [
        '• Fundamental Duties apply EXCLUSIVELY to Indian citizens (not foreigners).',
        '• Protection of Civil Rights Act, 1955: eliminates untouchability & promotes equality (aligns with Duty (e)).',
        '• H. R. Gokhale (then Law Minister): FDs added in 1976 to curb anti-national activities prior to the 1975 Emergency. Partially resemble the UDHR.',
        '• Constitution Review Commission (2002, M. N. Venkatachaliah): recommended steps for effective implementation of FDs.',
        '• Four parliamentary majorities: Simple · Absolute · Effective · Special (detailed on p.79).',
    ], [
        T('All 11 Fundamental Duties (Art 51A) — Memory Trick (a)–(k)', ['Clause', 'Memory Cue', 'Core Duty'], [
            ['(a)', 'Anthem', 'Respect Constitution, ideals, National Flag & National Anthem'],
            ['(b)', 'Bhagat Singh / Bapu', 'Cherish & follow noble ideals of the freedom struggle'],
            ['(c)', '“C = 3 words”', 'Uphold Sovereignty, Unity & Integrity of India'],
            ['(d)', 'Defend', 'Defend the country & render national service when called'],
            ['(e)', '“E = Equality (5)”', 'Harmony, brotherhood & renounce practices derogatory to women'],
            ['(f)', 'Fort', 'Value & preserve rich heritage of composite culture'],
            ['(g)', 'Greenery', 'Protect forests, lakes, rivers, wildlife & compassion for living beings'],
            ['(h)', 'Humanism', 'Develop scientific temper, humanism & spirit of inquiry'],
            ['(i)', 'Eye (no violence)', 'Safeguard public property & abjure violence'],
            ['(j)', 'Jadeja (excellence)', 'Strive for excellence in all individual & collective spheres'],
            ['(k)', 'K–12 Education', 'Provide education to child aged 6–14 yrs (86th Amend, 2002)'],
        ]),
    ])

    # p.85 — Complete Art 55 Electoral System + Clean Vote Value Formulas Table!
    set_page(pol, 85, [
        '• Article 55 (Manner of Presidential Election): Indirect election · Proportional Representation (PR) by Single Transferable Vote (STV) · Secret Ballot.',
        '• Who votes: Elected MPs of LS & RS + Elected MLAs of States and UTs of Delhi, Puducherry & J&K (107th Amend, Dec 2026).',
        '• Who does NOT vote: Nominated MPs/MLAs and members of State Legislative Councils (Vidhan Parishads).',
    ], [
        T('Direct Election (FPTP) vs Indirect Election (PR / STV)', ['Feature', 'Direct (First-Past-the-Post)', 'Indirect (Proportional Rep.)'], [
            ['Who Votes', 'All citizens aged 18+ directly at polling booth', 'Elected representatives (Electoral College: MPs & MLAs)'],
            ['Winner Rule', 'Candidate with highest number of votes wins', 'Must reach Electoral Quota via transferable preferences'],
            ['Used For', 'Lok Sabha & Vidhan Sabha elections', 'President, Vice-President & Rajya Sabha'],
        ]),
        T('Presidential Election — Nomination & Vote Value Formulas', ['Parameter', 'Exact Formula / Requirement'], [
            ['Nomination Support', '50 Proposers + 50 Seconders (from Electoral College)'],
            ['Value of 1 MLA’s Vote', '(Total State Population ÷ Total Elected MLAs) × (1 ÷ 1000)'],
            ['Value of 1 MP’s Vote', '(Total Value of All States’ Elected MLAs) ÷ (Total Elected MPs)'],
            ['Electoral Quota', '[Total Valid Votes Polled ÷ (Vacancies + 1)] + 1'],
        ]),
    ])

    # p.88 — Full 'PrEEM TReQing pe chalna hai, so Come In Time' trick cleanly INSIDE table
    set_page(pol, 88, [
        '• Vice-President of India (Part V, Art 63–71): Post borrowed from the US Constitution (Art 63).',
        '• Article 64: VP is the ex-officio Chairman of the Council of States (Rajya Sabha) — 2nd highest constitutional office.',
        '• VP can act as President for a maximum period of 6 months.',
    ], [
        T('Articles 52–62 Trick — “PrEEM TReQing pe chalna hai, so Come In Time”', ['Article', 'Trick Cue', 'Subject'], [
            ['Art 52', 'Pr', 'President of India'],
            ['Art 53', 'E', 'Executive power of the Union'],
            ['Art 54', 'E', 'Election (Electoral College)'],
            ['Art 55', 'M', 'Manner of Election (PR + STV)'],
            ['Art 56', 'T', 'Term of Office (5 years)'],
            ['Art 57', 'Re', 'Eligibility for Re-election'],
            ['Art 58', 'Q', 'Qualifications (35 yrs, LS eligible)'],
            ['Art 59', 'C', 'Conditions of Office'],
            ['Art 60', 'O', 'Oath or Affirmation (administered by CJI)'],
            ['Art 61', 'In', 'Impeachment Procedure'],
            ['Art 62', 'Time', 'Time to fill Vacancy (within 6 months)'],
        ]),
    ])

    # p.92 (user cited p.94 typo note!) — Silently clean error-free text, zero typo meta-note!
    p92 = get_page(pol, 92)
    p92['lines'] = [
        '• Article 73: Extent of executive power of the Union (co-extensive with Parliament’s law-making powers and international treaties).',
    ]

    # p.123 — 'PDS DAF' cleanly INSIDE table caption & Cue column (no stray detached line)
    set_page(pol, 123, [
        '• All Money Bills are Financial Bills, but NOT all Financial Bills are Money Bills.',
        '• Article 118 (Rules of Procedure): Each House regulates its own procedure & conduct of business.',
        '• Article 119: Parliament regulates procedure for financial business by law.',
        '• Article 120 (Language in Parliament): Hindi or English (Presiding officer may permit mother tongue).',
        '• Article 121: No discussion in Parliament on the conduct of any SC or HC judge (except during removal motion).',
    ], [
        T('6 Stages of Budget Enactment — Trick: “PDS DAF”', ['Stage', 'Cue', 'Step'], [
            ['1', 'P', 'Presentation of the Budget'],
            ['2', 'D', 'General Discussion'],
            ['3', 'S', 'Scrutiny by Departmental Standing Committees'],
            ['4', 'D', 'Voting on Demands for Grants (Lok Sabha only)'],
            ['5', 'A', 'Passing of Appropriation Bill'],
            ['6', 'F', 'Passing of Finance Bill'],
        ]),
        T('Three Categories of Financial Bills', ['Category', 'Article', 'Scope & Procedure'], [
            ['Money Bill', 'Art 110', 'Exclusively financial matters; LS only + Pres. rec.; RS 14 days'],
            ['Financial Bill (Cat. I)', 'Art 117(1)', 'Art 110 matters + general legislation; LS only + Pres. rec., else ordinary bill procedure'],
            ['Financial Bill (Cat. II)', 'Art 117(3)', 'Involves Consolidated Fund expenditure (no Art 110 items); either House'],
        ]),
    ])

    # p.126 — Structured Standing Committees Table (complete from orig p.126)
    set_page(pol, 126, [
        '• Ethics Committee: Examines cases of misconduct & unethical behaviour by MPs (set up in Rajya Sabha in 1997 and Lok Sabha in 2000).',
    ], [
        T('Parliamentary Standing Committees & Presiding Chairmen', ['Committee', 'Composition / Year', 'Key Role / Chair'], [
            ['Ethics Committee', 'RS (1997) · LS (2000)', 'Oversees moral & ethical conduct of MPs'],
            ['Departmental Related Standing Committees (DRSCs)', '24 total (16 LS + 8 RS) · 31 members each (21 LS + 10 RS)', 'Scrutinise ministries’ Demands for Grants & bills'],
            ['Business Advisory, Rules & General Purpose Committees', 'Lok Sabha Committees', 'Chaired ex-officio by Speaker of the Lok Sabha'],
            ['Committee on Private Members’ Bills & Resolutions', 'Lok Sabha Committee', 'Deputy Speaker automatically chairs any committee he joins'],
        ]),
    ])

    # p.149 — Put 'SC ne SAARC countries ko SEAT OFFER Kari' cleanly INSIDE table!
    set_page(pol, 149, [
        '• Article 143 (Advisory Jurisdiction — borrowed from Canada): President may refer (1) pre-constitutional matters (SC MUST advise) or (2) matters of public importance (SC may advise). Advice is NOT binding in either case.',
        '• Article 144: All civil & judicial authorities act in aid of the Supreme Court.',
        '• Article 145: SC frames its own procedural rules (with President’s approval, consistent with Parliament laws).',
        '• Article 146: SC officers & servants appointed by CJI; expenses charged on Consolidated Fund of India.',
        '• Article 147 (Interpretation): Substantial constitutional law questions include GOI Act 1935, Indian Independence Act 1947 & their amendments.',
    ], [
        T('Supreme Court Articles 124–131 Trick — “SC ne SAARC countries ko SEAT OFFER Kari”', ['Cue', 'Article', 'Provision'], [
            ['SC', 'Art 124', 'Establishment & Constitution of Supreme Court'],
            ['S', 'Art 125', 'Salaries & allowances of Judges'],
            ['A', 'Art 126', 'Appointment of Acting Chief Justice'],
            ['A', 'Art 127', 'Appointment of Ad-hoc Judges'],
            ['R', 'Art 128', 'Attendance of Retired Judges'],
            ['C', 'Art 129', 'Supreme Court as a Court of Record'],
            ['SEAT', 'Art 130', 'Seat of Supreme Court (Delhi)'],
            ['OFFER', 'Art 131', 'Original Jurisdiction of Supreme Court'],
        ]),
        T('Landmark Examples of Judicial Activism', ['Case & Year', 'Significance'], [
            ['Union Carbide v. Union of India (1989)', 'Bhopal Gas Tragedy settlement & complete justice'],
            ['Vishakha v. State of Rajasthan (1997)', 'Workplace sexual harassment guidelines (before POSH Act)'],
            ['Ayodhya Verdict (2019)', 'Land allocation invoking Art 142 complete justice'],
        ]),
    ])

    # p.155 — Clean NHRC AAO REST karo trick (incl. N=filler) + Subordinate Courts Table
    set_page(pol, 155, [
        '• Article 232 (Repealed): Transfer of cases to Federal Court — repealed by 7th Constitutional Amendment Act, 1956.',
    ], [
        T('High Court Articles 214–222 Trick — “NHRC AAO REST karo”', ['Cue', 'Article', 'Provision'], [
            ['N', '—', 'Filler letter (no article)'],
            ['H', 'Art 214', 'High Court for each State'],
            ['R', 'Art 215', 'High Court as a Court of Record'],
            ['C', 'Art 216', 'Constitution of High Courts'],
            ['A', 'Art 217', 'Appointment & conditions of HC Judges'],
            ['A', 'Art 218', 'Application of certain SC provisions to HCs'],
            ['O', 'Art 219', 'Oath or Affirmation by HC Judges'],
            ['R', 'Art 220', 'Restrictions on practice after permanent judgeship'],
            ['S', 'Art 221', 'Salaries & allowances of Judges'],
            ['T', 'Art 222', 'Transfer of a Judge from one HC to another'],
        ]),
        T('Subordinate Courts Articles (Art 233–234)', ['Article', 'Provision'], [
            ['Art 233(1)', 'District Judge appointed by Governor in consultation with High Court'],
            ['Art 233(2)', 'Direct recruit needs ≥ 7 years as advocate/pleader + HC recommendation (judicial review by HC)'],
            ['Art 233(3)', 'District Judge is highest judicial authority in a district (original + appellate civil jurisdiction)'],
            ['Art 233A', 'Added by 20th CA (1966) to validate irregular District Judge appointments & judgments'],
            ['Art 234', 'Recruitment below District Judge by Governor (with SPSC & High Court)'],
        ]),
    ])

    # p.163 — Attach 3-Tier Panchayati Raj Flowchart SVG!
    p163 = get_page(pol, 163)
    p163['diagrams'] = ['pg_p163_pri_3tier']

    # p.164 — Replace ❶❷❸ dingbats, drop empty 'Example :', attach Art 243E Dissolution Timeline SVG!
    set_page(pol, 164, [
        'Article 243E (Duration of Panchayats):',
        '1. Duration: 5-year term from first meeting, unless dissolved earlier.',
        '2. Timing of Elections: (i) Before expiry of 5-year term; (ii) On premature dissolution, within 6 months (NOT mandatory if <6 months remain).',
        '3. Reconstitution: A reconstituted Panchayat serves ONLY the remainder of the original term (dissolving power: State Government).',
        'Article 243F (Disqualifications of Membership):',
        '• Convicted or insolvent persons may be disqualified under State law; anyone aged 21+ cannot be disqualified on grounds of age (minimum age = 21 yrs).',
        '• Disqualification disputes decided by the authority prescribed by the State Legislature.',
        'Article 243G (Powers & Responsibilities):',
        '• State Legislature endows Panchayats with powers necessary to function as institutions of self-government (11th Schedule: 29 matters).',
    ], [], ['pg_p164_243e_example'])

    # p.166 — Keep clean mandatory/voluntary line & put mnemonic right inside table caption (zero redundant prose!)
    p166 = get_page(pol, 166)
    p166['lines'] = [
        '• Mandatory provisions: SC/ST reservations, ≥⅓rd seats for women, Gram Sabha, 5-year term, SFC & SEC.',
        '• Voluntary provisions: Reservation for OBCs, giving voting rights to MPs/MLAs in Panchayats, financial powers.',
    ]

    # p.171 — Fix Art 246A(2) constitutional error + 3 Pillars table + Centre–State SVG diagram!
    set_page(pol, 171, [
        '• India’s quasi-federal structure balances a strong Centre with autonomous States (federalism with strong Centre borrowed from Canada).',
        '• Article 245(1) [Territorial Extent]: Parliament makes laws for all/any part of India; State Legislature only for its own State.',
        '• Article 245(2) [Extra-Territorial Power]: Parliamentary laws remain valid for Indian citizens & property abroad (e.g., Fugitive Economic Offenders Act, 2018).',
        '• Article 246: Distribution of legislative subjects via 7th Schedule (Union, State & Concurrent Lists).',
        '• Article 246A (GST — 101st Amend, 2016): Both Parliament & State Legislatures may legislate on intra-state GST [246A(1)], while Parliament has EXCLUSIVE power over inter-state supply of goods & services [246A(2)].',
        '• Article 247: Parliament may establish additional courts for better administration of Union laws.',
    ], [
        T('Three Pillars of Centre–State Relations', ['Pillar', 'Constitution Part', 'Articles', 'Scope'], [
            ['Legislative Relations', 'Part XI', 'Art 245–255', 'Territorial extent & 7th Schedule law-making powers'],
            ['Administrative Relations', 'Part XI', 'Art 256–263', 'Executive coordination & Inter-State Council (Art 263)'],
            ['Financial Relations', 'Part XII', 'Art 268–293', 'Tax distribution, grants-in-aid & Finance Commission (Art 280)'],
        ]),
    ], ['pg_p171_centre_state'])

    # p.178 — Clean Zonal Councils Table (drop stray 'DC') + Schematic India Map SVG!
    set_page(pol, 178, [
        '• Intercourse (Art 301): Legal/commercial meaning — free movement, communication & transit of goods, people and services across state borders.',
        '• Zonal Councils are STATUTORY (NOT constitutional) bodies under the States Reorganisation Act, 1956 (+ North Eastern Council Act, 1971).',
        '• Composition: Chairman = Union Home Minister · Vice-Chairman = Chief Ministers of member states by rotation (1 year each).',
    ], [
        T('All 5 Zonal Councils + North Eastern Council (HQ & Members)', ['Council', 'Headquarters', 'Member States & UTs'], [
            ['1. Northern Zonal Council', 'New Delhi', 'HR, HP, PB, RJ, Chandigarh, Delhi, J&K, Ladakh'],
            ['2. Southern Zonal Council', 'Chennai', 'AP, KA, KL, TN, TG, Andaman & Nicobar, Lakshadweep, Puducherry'],
            ['3. Central Zonal Council', 'Prayagraj', 'Chhattisgarh, MP, UP, Uttarakhand'],
            ['4. Eastern Zonal Council', 'Kolkata', 'Bihar, Jharkhand, Odisha, West Bengal (Sikkim is in NEC)'],
            ['5. Western Zonal Council', 'Mumbai', 'Goa, Gujarat, Maharashtra, DNH & Daman and Diu'],
            ['North Eastern Council (1971)', 'Shillong', 'Arunachal, Assam, Manipur, Meghalaya, Mizoram, Nagaland, Sikkim, Tripura'],
        ]),
    ], ['pg_p178_zonal_map'])

    # p.185 — Complete UPSC vs SPSC vs JPSC Table + Finance Commission Intro
    set_page(pol, 185, [
        '• Article 322: Expenses of UPSC / SPSC are charged on Consolidated Fund of India / State respectively.',
        '• Finance Commission (Article 280): Quasi-judicial constitutional body — Chairman + 4 members appointed by the President every 5 years (Parliament sets qualifications). Known as the “Balancing Wheel of Fiscal Federalism”.',
    ], [
        T('UPSC vs SPSC vs JPSC — Complete Comparison (Art 315–323)', ['Feature', 'UPSC', 'SPSC', 'JPSC (e.g., PB–HR 1966)'], [
            ['Nature', 'Constitutional (Part XIV)', 'Constitutional (Part XIV)', 'Statutory (Act of Parliament)'],
            ['Recruitment', 'All India & Central Services', 'State Services', 'Joint State Services'],
            ['Appointment', 'President of India', 'Governor of the State', 'President of India'],
            ['Term / Max Age', '6 yrs or 65 yrs', '6 yrs or 62 yrs', '6 yrs or 62 yrs'],
            ['Qualification', '½ members: 10 yrs govt office', '½ members: 10 yrs govt office', '½ members: 10 yrs govt office'],
            ['Removal', 'President of India', 'President of India (NOT Gov.!)', 'President of India'],
            ['Annual Report (Art 323)', 'To President → Parliament', 'To Governor → State Legis.', 'To Governors → State Legislatures'],
        ]),
    ])

    # p.186 — Finance Commission Chairpersons + 16th FC Members + Qualifications + Devolution SVG!
    set_page(pol, 186, [
        '• Article 281: Central FC submits report to President (laid before both Houses of Parliament with explanatory memorandum). Recommendations are advisory (non-binding).',
        '• State Finance Commission (Art 243-I & 243-Y, 73rd/74th CA): Submits recommendations to the Governor → laid before State Legislature.',
        '• Vertical Devolution = Centre vs States (41% in 15th & 16th FC, down from 42% in 14th due to J&K/Ladakh becoming UTs). Horizontal Devolution = distribution among states.',
    ], [
        T('Key Finance Commissions & Chairpersons', ['Finance Commission', 'Period', 'Chairperson'], [
            ['1st Finance Commission', '1951 (1952–57)', 'K. C. Neogy'],
            ['14th Finance Commission', '2015–20 (42% share)', 'Y. V. Reddy'],
            ['15th Finance Commission', '2021–26 (41% share)', 'N. K. Singh'],
            ['16th Finance Commission', '2026–31 (41% share)', 'Arvind Panagariya'],
        ]),
        T('16th Finance Commission Members & Qualifications', ['Role / Category', 'Details'], [
            ['Chairman Qualification', 'Person with experience in public affairs'],
            ['4 Member Qualifications', 'HC judge/qualified · Govt finance & accounts · Financial admin · Economics (eligible for re-appointment)'],
            ['16th FC Full-Time Members', 'Annie George Mathew · Dr. Manoj Panda (Ajay Narayan Jha resigned, 2025)'],
            ['16th FC Part-Time Members', 'Dr. Soumya Kanti Ghosh · T. Rabi Sankar (RBI Dy. Governor, appt. Jun 2025)'],
        ]),
    ], ['pg_p186_fc_devolution'])

    # p.193 — Remove stray 👉 emoji + Statutory Bodies Table + CVC vs CBI Table
    set_page(pol, 193, [
        '• NIA Special Courts (Sessions Courts) hear cases: Transfer within a State → High Court · Transfer between States → Supreme Court · Appeals from Special Court → High Court.',
        '• Note: The 2008 Aarushi–Hemraj case highlighted CBI’s investigative role and complexities.',
    ], [
        T('Key Statutory Bodies — NCW, UGC & NIA', ['Body', 'Year & Act', 'Ministry / Head & Role'], [
            ['NCW (Women)', '31 Jan 1992 · NCW Act 1990', '9th Chairperson: Vijaya Kishor Rahatkar'],
            ['UGC (Higher Edu.)', '1956 · UGC Act', 'Min. of Education · HQ New Delhi (+6 regional centres) · Standards & grants'],
            ['NIA (Counter-Terror)', '2008 · NIA Act 2008 (post-26/11)', 'Min. of Home Affairs · Head: DG · Terror, nuclear, hijacking, FICN (can probe abroad)'],
        ]),
        T('CVC vs CBI — Supervisory vs Investigative', ['Feature', 'CVC (Central Vigilance Comm.)', 'CBI (Central Bureau of Investigation)'], [
            ['Nature / Origin', 'Supervisory institution (monitors vigilance)', 'Executive body (1963 res., Santhanam Comm.) · DSPE Act 1946'],
            ['Police Powers', 'NO police powers (cannot file FIR or arrest)', 'FULL police powers (search, seizure, arrest, interrogation)'],
            ['Core Function', 'Advises dept. to prevent corruption', 'Investigates corruption, economic & SC/HC-referred crimes'],
        ]),
    ])

    # p.198 — Remove stray ➡ + National Emergency Proclamations table
    set_page(pol, 198, [
        '• Part XVIII (Articles 352–360): Suspension of FRs during Emergency borrowed from Weimar Constitution (Germany).',
        '• Three Types: National Emergency (Art 352) · State Emergency / President’s Rule (Art 356) · Financial Emergency (Art 360).',
        '• Three Grounds (Art 352): War · External Aggression · Armed Rebellion (replaced “Internal Disturbance” via 44th CA, 1978).',
        '• 1965 India–Pakistan War (Operation Gibraltar): Followed by the Tashkent Agreement (Jan 1966), mediated by Soviet PM Alexei Kosygin; signed by PM Lal Bahadur Shastri & President Ayub Khan.',
    ], [
        T('Three National Emergency Proclamations in India (Art 352)', ['Year & Span', 'Ground', 'Prime Minister / Key Note'], [
            ['1962 (26 Oct 1962–10 Jan 1968)', 'India–China War (External Aggression)', 'PM Jawaharlal Nehru'],
            ['1971', 'India–Pakistan War (External Aggression)', 'PM Indira Gandhi'],
            ['1975 (1975–1977)', 'Internal Disturbance (term later removed)', 'PM Indira Gandhi · Pres. Fakhruddin Ali Ahmed · 25 June = Samvidhan Hatya Diwas'],
        ]),
    ])

    # p.211 — Remove stray 👉 emoji + clean structured notes
    set_page(pol, 211, [
        '• Out of 6 legislative members of the Governor-General’s Council, 4 were appointed by local govts of Madras, Bombay, Bengal & Agra.',
        '• Milestone: Satyendranath Tagore became the first Indian to pass the Indian Civil Service (ICS) exam in 1863.',
        'British Crown Rule — Key Acts & Commissions:',
        '• GOI Act, 1858 (“Queen’s Proclamation” / “Act for the Good Government of India”): Abolished East India Company; transferred rule to British Crown; Governor-General became Viceroy (1st: Lord Canning); abolished Board of Control & Court of Directors (ended dual govt); created Secretary of State for India + 15-member Council.',
        '• Peel Commission (1858, Chair: Jonathan Peel): Formed post-1857 Revolt to reorganise the Indian Army and reduce the proportion of Indian soldiers.',
        '• Indian Councils Act, 1861: Associated Indians with law-making (1862: Canning nominated Raja of Benaras, Maharaja of Patiala & Sir Dinkar Rao); began decentralisation (restored Bombay/Madras legislative powers); new councils for Bengal, NW Provinces & Punjab; recognised Canning’s 1859 Portfolio System.',
    ], [])

    # p.213 — Restore missing 'Indian Councils Act, 1909 (contd.)' heading + 1919 Dyarchy SVG & full table!
    set_page(pol, 213, [
        'Indian Councils Act, 1909 (Morley–Minto Reforms — contd. from p.212):',
        '• Official majority in Central Legislative Council; non-official majority in Provincial Legislative Councils.',
        '• Associated Indians with Viceroy’s & Governors’ Executive Councils (Satyendra Prasad Sinha — 1st Indian to join, as Law Member).',
        '• Introduced Separate Electorate for Muslims (communal representation; Lord Minto = “Father of Communal Electorate”).',
        '• Members allowed to ask supplementary questions, move resolutions on budget, and separate representation for presidency corps, chambers, universities & zamindars.',
        'Government of India Act, 1919 (Montagu–Chelmsford Reforms):',
        '• Key Offices: Edwin Montagu (Secretary of State for India) · Lord Chelmsford (Viceroy of India).',
        '• Introduced Provincial Dyarchy, Bicameralism & direct elections for the 1st time (Council of State + Legislative Assembly).',
        '• Required 3 of 6 members of Viceroy’s Executive Council (excl. C-in-C) to be Indian; Sec. of State paid by British Exchequer.',
        '• Created High Commissioner for India in London; Central Public Service Commission established in 1926 (1st Chairman: Sir Ross Barker).',
        '• Separated Provincial budget from Central budget; extended Separate Electorate to Sikhs, Indian Christians, Anglo-Indians & Europeans.',
    ], [
        T('GOI Act 1919 — Provincial Dyarchy (Transferred vs Reserved Subjects)', ['Subject Type', 'Administered By', 'Accountability & Examples'], [
            ['Transferred Subjects', 'Governor + Indian Ministers', 'Answerable to Provincial Legis. Council · Public health, Education, Local Self-govt, Agriculture'],
            ['Reserved Subjects', 'Governor + Executive Council', 'NOT answerable to Provincial Legis. Council · Police, Justice, Prison, Land revenue, Finance'],
        ]),
    ], ['pg_p213_dyarchy'])

    POL_PATH.write_text(json.dumps(pol, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')
    print('polity.json: polished 30 pages (tricks in tables, zero emojis, zero typo meta-notes, 9 page SVG diagrams, Art 246A & p.213 fixed)!')


if __name__ == '__main__':
    main()

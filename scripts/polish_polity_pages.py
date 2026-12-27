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

    # --- v5.4.2: Reading-order, parenthesis & accuracy pass (all 18 flagged pages) ---

    # p.55 — 'the the' duplicate word
    p55 = get_page(pol, 55)
    p55['lines'] = [l.replace('the the ', 'the ') for l in p55['lines']]

    # p.58 — Remove duplicate Judicial Custody paragraph & fix spacing
    set_page(pol, 58, [
        'Article 22: Protection against Arrest & Detention in certain cases',
        '• 22(1): Right to consult and be defended by a legal practitioner of one’s choice.',
        '• 22(2): Arrested person must be produced before the nearest magistrate within 24 hours (excluding travel time).',
        '• 22(3): Clauses (1) and (2) do NOT apply to enemy aliens or persons under preventive detention.',
        '• 22(4): Preventive detention cannot exceed 3 months unless approved by an Advisory Board.',
        '• 22(5): Grounds of detention must be communicated, with an opportunity to make a representation.',
        '• 22(7): Parliament may prescribe circumstances and maximum period of preventive detention.',
        '• Punitive detention: Occurs after a crime is committed.',
        '• Preventive detention: To prevent a possible future offence (e.g., historic MISA — Maintenance of Internal Security Act).',
        '• Judicial Custody: Accused is kept in jail under a Magistrate’s supervision following a court order (not police lock-up); police need court permission for further interrogation.',
        '• UAPA (Unlawful Activities (Prevention) Act, 1967): India’s primary anti-terrorism and national security law targeting unlawful activities & secessionist threats.',
        'Main Difference — Article 20 vs Article 22:',
        '• Article 20: Protection in respect of conviction for offences.',
        '• Article 22: Protection against arrest and detention.',
    ], [])

    # p.61 — Restore exact PDF order: Art 27 → Art 28 → [Heading: Art 29–30] → Art 29 → Art 30 → St. Stephen's
    set_page(pol, 61, [
        'Article 27: Freedom as to Payment of Taxes for Promotion of Any Particular Religion',
        '• Prohibits only the levy of taxes (not fee) for promotion or maintenance of any particular religion.',
        'Article 28: Freedom from Attending Religious Instruction',
        '• No religious instruction shall be provided in any educational institution wholly funded by the State.',
        'Article 29–30: Cultural and Educational Rights',
        'Article 29: Protection of Interests of Minorities',
        '• 29(1): Any section of citizens with a distinct language, script, or culture has the right to conserve it.',
        '• 29(2): Protection against discrimination in admission to State-run / State-aided educational institutions.',
        'Article 30: Right of Minorities to Establish and Administer Educational Institutions',
        '• The State cannot discriminate based on religion or language while providing grant-in-aid.',
        '• Scope: Article 29 is NOT solely specific to minorities, whereas Article 30 is specifically for minorities (religious & linguistic). The term “Minority” is nowhere defined in the Constitution.',
        '• Religious Minorities: Groups whose faith has a smaller population than the majority religion (e.g., Muslims, Christians, Sikhs, Buddhists, Jains & Parsis in India).',
        '• Linguistic Minorities: Groups whose mother tongue differs from the state/regional majority language (e.g., Tamil speakers in Delhi or Kannada speakers in Maharashtra).',
        'St. Stephen’s College Case (1992):',
        '• Minority-run colleges have a Fundamental Right under Art 30(1) to manage their own administration & admissions.',
        '• Aided minority institutions may reserve up to 50% of seats for their own community members based on merit.',
        '• The State may regulate academic excellence, but cannot impose rules that destroy the institution’s minority identity.',
    ], [])

    # p.86 — Restore exact order: Art 56 → 57 → 58 → 59 → 60 → 61
    set_page(pol, 86, [
        'Article 56: Term of Office of President',
        '• Term of Office of President is 5 years.',
        '• May resign by addressing the resignation letter to the Vice-President.',
        'Article 57: Eligibility for Re-election of President',
        '• A naturalised citizen can become President; eligible for re-election any number of times.',
        '• Election rule: Proportional Representation & Electoral Quota (50% + 1 of valid votes; e.g., V. V. Giri, 1969 — if no one reaches quota in 1st preference, 2nd preference votes are counted).',
        'Article 58: Qualifications for Election as President',
        '• Must be a citizen of India, minimum 35 years of age, and qualified for election to the Lok Sabha.',
        '• Must NOT hold any office of profit (not defined in the Constitution).',
        '• Office of Profit: Posts appointed/removed by government; President, VP, PM & Governor are NOT offices of profit.',
        'Article 59: Conditions of Office of President',
        '• 59(1): Shall not be a member of either House of Parliament or State Legislature (must vacate seat before entering office).',
        '• 59(3): Entitled to emoluments & allowances determined by Parliament.',
        '• 59(4): Emoluments & allowances cannot be diminished during the term.',
        'Article 60: Oath or Affirmation by the President',
        '• Administered in the presence of the Chief Justice of India (or senior-most SC judge if CJI is unavailable).',
        'Article 61: Procedure for Impeachment of the President',
        '• Ground of Removal: Violation of the Constitution (not defined in the Constitution).',
        '• All members of Parliament (elected + nominated) participate in impeachment.',
        '• Immunities (Art 361): Immune from criminal proceedings during term; civil proceedings allowed after 2 months’ written notice.',
        '• Dr. Rajendra Prasad: 1st President of India and longest-serving (1950–1962).',
    ], [])

    # p.110 — Restore exact order: Art 90 → 91 → 92 → 93
    set_page(pol, 110, [
        '• Deputy Chairman: Elected by Rajya Sabha from among its members; acts as Chairman when Chairman is absent.',
        '• While the Chairman is presiding over the House, he acts impartially.',
        'Article 90: Vacation, Resignation & Removal of Deputy Chairman',
        '• Resignation: By writing to the Chairman.',
        '• Removal: By Effective Majority of the total membership of Rajya Sabha (Majority of total membership − Vacancies).',
        '• Deputy Chairman of Rajya Sabha: Harivansh Narayan Singh (re-elected for a consecutive term).',
        'Article 91: Power/Duty of Deputy Chairman',
        '• Presides in the absence of the Chairman.',
        '• If both Chairman & Deputy Chairman seats are vacant: President chooses any member of RS to discharge duties.',
        '• If both are absent: One member from the Panel of Vice-Chairpersons (max. 6 members, nominated by Chairman) presides (not explicitly mentioned in the Constitution).',
        'Article 92: Chairman & Deputy Chairman Not to Preside During Their Removal',
        '• They may participate in proceedings but cannot preside while their own removal resolution is under consideration.',
        '• Chairman of RS (not a member of RS): Cannot vote in the first instance; exercises only a casting vote in a tie.',
        '• Deputy Chairman of RS (member of RS): Can vote in the first instance; when presiding, exercises a casting vote in a tie.',
        'Article 93: Speaker and Deputy Speaker of Lok Sabha',
        '• Elected by Lok Sabha members by Simple Majority.',
        '• First Speaker of Lok Sabha: Ganesh Vasudev Mavalankar.',
    ], [])

    # p.111 — Restore exact order: Art 94 → 95 → 96 → 97 → 98 + clarify Art 96(2) + fix 'inter inter'
    set_page(pol, 111, [
        '• First Deputy Speaker: M. A. Ayyangar · 1st Female Speaker: Meira Kumar · Note: No Deputy Speaker appointed since 2019.',
        '• Speaker is ex-officio President of the Indian Parliamentary Group (IPG) and may refer any privilege question suo motu for investigation.',
        'Article 94: Vacation, Resignation & Removal of Speaker and Deputy Speaker',
        '• Resignation: Speaker resigns to Deputy Speaker and vice-versa.',
        '• Removal: By Effective Majority of Lok Sabha.',
        '• Continuity: Speaker does NOT immediately resign upon dissolution of LS; continues till the newly elected LS meets.',
        '• Election Dates: Speaker’s election date is fixed by the President; Deputy Speaker’s election date is fixed by the Speaker.',
        'Article 95: Powers/Duty of Deputy Speaker',
        '• Presides when Speaker is absent (Deputy Speaker is NOT subordinate to the Speaker).',
        '• If both seats are vacant: President chooses any member to discharge duties.',
        '• If both are absent: One member from the Panel of Chairpersons (max. 10 members, nominated by Speaker) presides.',
        'Article 96: Speaker & Deputy Speaker Not to Preside During Their Removal',
        '• They may participate but cannot preside while a motion for their own removal is under discussion.',
        '• While a removal resolution is under consideration (Art 96(2)): Speaker retains the right to vote in the first instance, but has NO casting vote in case of a tie.',
        'Article 97: Salaries and Allowances',
        '• Salaries of Chairman & Deputy Chairman of RS and Speaker & Deputy Speaker of LS are decided by Parliament.',
        'Article 98: Secretariat of Parliament',
        '• Each House has its own separate secretarial staff; appointed by President on advice of Speaker (LS) / Chairman (RS).',
        'Functions of the Cabinet Secretariat:',
        '• Ensure inter-ministerial coordination · Management of major crises · Monitoring policy implementation · Organizing agendas · Recording minutes.',
    ], [])

    # p.114 — Remove stray ')'
    p114 = get_page(pol, 114)
    p114['lines'] = [l.replace('not Article 105).', 'not Article 105.') for l in p114['lines']]

    # p.124 — Restore exact order: Art 122 → Art 123
    set_page(pol, 124, [
        'Article 122: Courts Not to Inquire into Proceedings of Parliament',
        '• No court shall inquire into Parliament proceedings; conduct of MPs or officers is not subject to court jurisdiction.',
        'Article 123: Power of President to Promulgate Ordinances During Recess',
        '• President may issue ordinances when both Houses or even one House is NOT in session (legislative power, not a parallel legislature).',
        '• An ordinance has the same force as an Act of Parliament:',
        '• (a) Must be laid before both Houses and ceases to operate if not approved within 6 weeks of reassembly (max life without approval: 6 months + 6 weeks).',
        '• (b) Can be withdrawn anytime by the President.',
        '• Cooper v. Union of India (1970): President’s satisfaction can be questioned in court on grounds of mala fide.',
        '• Must stay within Parliament’s legislative competence (Union & Concurrent Lists). Governor’s ordinance power = Art 213.',
        '• D. C. Wadhwa v. State of Bihar (1986): Relates to misuse and repeated re-promulgation of ordinances.',
        'Special Powers of Rajya Sabha:',
        '• 1. Authorise Parliament to create a new All India Service (Art 312 — currently 3: IAS, IPS, IFoS).',
        '• 2. Authorise Parliament to legislate on a State List subject (Art 249).',
        'Parliamentary Committees:',
        '• Mentioned in the Constitution without specific tenure/function details — governed by rules of each House; appointed by & work under Speaker/Chairman.',
    ], [])

    # p.131 — Restore exact order: Art 155 → 156 → 157 → 158 → 159 → 160 → 161 → 163
    set_page(pol, 131, [
        'Article 155: Appointment of Governor',
        '• Appointed by the President by warrant under hand and seal.',
        '• Conventions: Governor should not be domiciled in that state, and the CM is consulted.',
        'Article 156: Term of Office of Governor',
        '• 156(1): Holds office during the pleasure of the President (a unitary feature).',
        '• 156(2): May resign by writing to the President.',
        '• 156(3): Term is 5 years from entering office, subject to earlier removal or resignation.',
        'Article 157: Qualifications for Appointment as Governor',
        '• Must be a citizen of India and at least 35 years of age.',
        'Article 158: Conditions of Governor’s Office',
        '• 158(1): Cannot be a member of Parliament or State Legislature (must vacate seat before entering office).',
        '• 158(2): Cannot hold any office of profit.',
        '• 158(3): Entitled to rent-free official residence; emoluments & privileges determined by Parliament.',
        '• 158(3A): If serving multiple states, emoluments are shared per Presidential order.',
        '• 158(4): Emoluments & allowances cannot be reduced during tenure.',
        'Article 159: Oath or Affirmation by Governor',
        '• Administered by the Chief Justice of the High Court (or senior-most judge in absence).',
        'Article 160: Discharge of Governor’s Functions in Contingencies',
        '• President may make provision for discharging Governor’s functions in contingencies.',
        'Article 161: Power of Governor to Grant Pardons',
        '• May grant pardons, reprieves, respites, remissions or commute sentences — CANNOT pardon a death sentence (President only) or Court-Martial sentences.',
        'Article 163: Council of Ministers to Aid and Advise Governor',
        '• 163(1): Council of Ministers headed by CM aids & advises the Governor, except where the Constitution grants discretionary powers.',
    ], [])

    # p.137 — Restore exact order: Art 193 → 194 → 195 → 196 → 197
    set_page(pol, 137, [
        'Article 193: Penalty for Sitting and Voting',
        '• Sitting/voting before taking oath or when disqualified incurs a fine decided by law (Rs. 500/day).',
        'Article 194: Powers, Privileges & Immunities',
        '• Powers, privileges and immunities of State Legislatures and their members.',
        'Article 195: Salaries and Allowances of Members',
        '• Salaries and allowances of State Legislature members.',
        'Article 196: Introduction and Passing of Bills',
        '• Ordinary bills may originate in either House (if bicameral); must pass both Houses & receive Governor’s assent.',
        '• Legislative Assembly (LA) has the upper hand: if a bill originates in LC and LA disagrees, it lapses (no joint sitting in Part VI).',
        '• Case 1 (LA → LC → Governor): Ordinary bill passed by LA, forwarded to LC, then to Governor for assent.',
        '• Case 2 (LC returns once): LC may return the bill once for reconsideration; if LA passes it again, LC must pass it (max delay = 4 months: 3 months 1st instance + 1 month 2nd instance).',
        'Article 197: Restriction on Powers of Legislative Council (Bills Other Than Money Bills)',
    ], [])

    # p.139 — Restore exact order: Art 202 → 213 + move Permanent Executive note cleanly to bottom
    set_page(pol, 139, [
        'Article 202: Annual Financial Statement (State Budget).',
        'Article 203: Procedure in Legislature with Respect to Estimates (Demands for grants require Governor’s recommendation).',
        'Article 204: Appropriation Bills.',
        'Article 205: Supplementary, Additional, and Excess Grants.',
        'Article 206: Votes on Account, Votes of Credit, and Exceptional Grants.',
        'Article 207: Special Provisions for Financial Bills (Money bills require prior Governor recommendation).',
        'Article 208: Rules of Procedure.',
        'Article 209: Regulation of Procedure Relating to Financial Business.',
        'Article 210: Language to be Used in the Legislature.',
        'Article 211: Restriction on Discussion in the Legislature.',
        'Article 212: Courts Not to Inquire into Legislature Proceedings.',
        'Article 213: Power of Governor to Promulgate Ordinances During Recess of the Legislature.',
        '• Side Note — Permanent Executive: IAS, IPS, IRS.',
    ], [])

    # p.146 — Remove stray ')' on Article 128
    p146 = get_page(pol, 146)
    p146['lines'] = [l.replace('Retired Judges)', 'Retired Judges') for l in p146['lines']]

    # p.148 — Restore exact order: Art 136 → 137 → 138 → 139 → 139A → 140 → 141 → 142 + fix 42th → 42nd
    set_page(pol, 148, [
        'Article 136: Special Leave to Appeal',
        '• SC can grant special leave to appeal from any court/tribunal judgment (except military tribunals / courts-martial).',
        'Article 137: Review of Judgments',
        '• SC can review its own judgments/orders (“Judicial review” is borrowed from the US Constitution and not explicitly named in India’s Constitution).',
        '• Justice Syed Shah Mohammed Quadri classified Judicial Review into 3 categories: (1) Constitutional amendments; (2) Legislation (Parliament, State & subordinate); (3) Administrative action.',
        'Article 138: Enlargement of SC Jurisdiction',
        '• Parliament may expand SC’s jurisdiction by law.',
        'Article 139: Power to Issue Certain Writs',
        '• SC issues writs for FRs under Art 32; for other purposes, Parliament’s authorisation is required.',
        '• Article 139A (42nd CA, 1976): Empowers SC to transfer cases, appeals, or proceedings from one or more High Courts to itself.',
        'Article 140: Ancillary Powers of the Supreme Court.',
        'Article 141: Law Declared by SC Binding on All Courts.',
        'Article 142: Enforcement of Decrees & Orders (“Complete Justice”)',
        '• Empowers SC to pass any decree or order necessary for doing “complete justice” in any pending matter.',
        'Judicial Overreach:',
        '• Happens when a court steps outside its legal jurisdiction and interferes with executive or legislative policy-making.',
    ], [])

    # p.154 — Fix Maharashtra HC → Bombay HC for DNH & DD + remove stray ')'
    p154 = get_page(pol, 154)
    p154['lines'] = [
        l.replace('whereas SC cannot).', 'whereas SC cannot.')
         .replace('under Maharashtra HC', 'under Bombay HC')
         .replace('Punjab & Haryana HC).', 'Punjab & Haryana HC.')
        for l in p154['lines']
    ]

    # p.173 — Restore exact order: Art 255 → [2. Admin Relations] → Art 256 → 257 → 258 + close parens
    set_page(pol, 173, [
        'Article 255: If a prior recommendation/sanction (President or Governor) was required but not obtained, the law is NOT invalid if assent is obtained subsequently.',
        '• Examples: Art 3 Bills (new states / boundaries — prior Presidential recommendation) & Money Bills (Art 109/110 — prior Presidential recommendation in LS).',
        '2. Administrative Relations (Part XI, Articles 256–263)',
        'Article 256: Obligation of States & Union to ensure compliance with parliamentary laws.',
        '• Example: During CAA implementation disputes, it was reiterated that implementing parliamentary laws is a constitutional obligation of States under Art 256.',
        'Article 257: Control of the Union over States in certain cases (no impediment to Union executive power).',
        '• Example: Centre may issue executive directions for construction/maintenance of national or military communication routes (National Highways) and Protection of Railways.',
        'Article 258: Power of the Union to confer powers on States.',
        '• 1. By Agreement (Article 258(1)): President, WITH the state government’s consent, entrusts Union executive functions to state officers (conditional & voluntary).',
        '• 2. By Parliamentary Law (Article 258(2)): Parliament passes a Union-list law conferring powers/duties directly on state officers (state consent NOT required).',
    ], [])

    # p.174 — Restore exact order: Art 259 → 260 → 261 → 262 → 263 + fix water tribunal authority (Central Govt)
    set_page(pol, 174, [
        'Article 259 (Repealed): Originally dealt with “Armed Forces in States in Part B of the First Schedule” — repealed by the 7th Constitutional Amendment Act, 1956.',
        'Article 260: Government of India may, by agreement, undertake functions in territories outside India (e.g., bilateral judicial/administrative agreement abroad).',
        'Article 261: Public acts, records, and judicial proceedings of the Union & every State are recognised throughout India.',
        'Article 262: Adjudication of disputes relating to waters of inter-State rivers.',
        '• Article 262(1): Empowers Parliament to provide by law for adjudication of inter-State river or river-valley water disputes.',
        '• Article 262(2): Allows Parliament to exclude jurisdiction of the SC and all other courts over such disputes (though SC has intervened on constitutional/award-implementation issues).',
        '• Inter-State River Water Disputes Act, 1956: Authorises the Central Government to set up ad-hoc tribunals (e.g., Cauvery & Krishna Tribunals).',
        '• River Boards Act, 1956: Provides for river boards to regulate/develop inter-State river valleys (rarely operationalised).',
        'Article 263: Inter-State Council (constitutional body).',
        '• Permanent Inter-State Council established on 28 May 1990 by Presidential Order on the recommendation of the Sarkaria Commission.',
    ], [])

    # p.182 — Restore exact order: Elections (324–329 + ECI note + CEC) → Part XIV Services (308–310)
    set_page(pol, 182, [
        '• First Chief Election Commissioner: Sukumar Sen · Current Chief Election Commissioner: Gyanesh Kumar (26th CEC).',
        '• Note: Election Commission of India is a 3-member body where the CEC and the 2 Election Commissioners have equal powers (no veto — decisions taken by majority).',
        'Important Articles Related to Elections:',
        'Article 324: Superintendence, direction, and control of elections (19th Amendment, 1966 abolished election tribunals).',
        'Article 325: No person ineligible for inclusion in, or claim inclusion in a special electoral roll on grounds of religion, race, caste, or sex.',
        'Article 326: Elections to Lok Sabha & State Legislative Assemblies based on adult suffrage (Representation of the People Act).',
        'Article 327: Power of Parliament to make provisions regarding elections to Legislatures.',
        'Article 328: Power of State Legislature to make provisions regarding elections to such Legislature.',
        'Article 329: Bars interference by courts in electoral matters.',
        'Part XIV, Chapter I — Services (Articles 308–314):',
        'Article 308: Defines “State” for Part XIV (Union & State services).',
        'Article 309: Recruitment and conditions of service of persons serving the Union or a State.',
        'Article 310: Tenure of office of persons serving the Union or a State.',
    ], [])

    # p.200 — Clean dangling '44th Amendment:-' line & stray trailing quote
    p200 = get_page(pol, 200)
    p200['lines'] = [
        '• 44th Amendment (1978): Emergency can be declared by the President ONLY after receiving a written recommendation from the Union Cabinet.'
        if l.startswith('• Added by the 44th Amendment')
        else l.replace('scrutiny."', 'scrutiny.')
        for l in p200['lines']
        if 'receiving a decision from the Cabinet' not in l
    ]

    POL_PATH.write_text(json.dumps(pol, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')
    print('polity.json: polished 48 pages (all ordering bugs fixed, tricks in tables, zero emojis, zero typo meta-notes, 9 page SVG diagrams, Art 246A/262/96(2)/Bombay HC/p.213 fixed)!')


if __name__ == '__main__':
    main()

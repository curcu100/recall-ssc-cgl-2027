"""Idempotently enrich all 49 Master Notes chapters with structured SSC CGL comparison tables
and links to handcrafted theme-aware SVG study diagrams (src/diagrams.js).

Preserves all existing tables, traps, checks, summaries, and fullPages untouched.
"""
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
DEEP = ROOT / 'deep_notes'

def T(caption, headers, rows):
    return {'caption': caption, 'headers': headers, 'rows': rows}

POLITY_TABLES = {
    'l01-making-constitution': [
        T('Major Constituent Assembly Committees & Chairmen', ['Committee', 'Chairman', 'Exam Note'], [
            ['Drafting Committee (7 members)', 'Dr. B. R. Ambedkar', 'Formed 29 Aug 1947'],
            ['Union Powers & Union Constitution', 'Jawaharlal Nehru', 'Also States Committee'],
            ['Provincial Constitution & FR/Minorities', 'Sardar Vallabhbhai Patel', 'Advisory Committee chair'],
            ['Rules of Procedure & Steering', 'Dr. Rajendra Prasad', 'Also Finance & Staff Committee'],
            ['Ad-hoc National Flag Committee', 'Dr. Rajendra Prasad', 'Flag adopted 22 Jul 1947'],
        ]),
    ],
    'l02-salient-features-schedules': [
        T('All 12 Schedules of the Indian Constitution', ['Schedule', 'Subject Matter', 'Quick Hook'], [
            ['1st', 'States & Union Territories (names & extent)', '28 States + 8 UTs'],
            ['2nd', 'Emoluments, allowances & privileges', 'Salary (Pres., Gov., Judges, CAG)'],
            ['3rd', 'Oaths & Affirmations', 'Exclude Pres., VP & Gov.'],
            ['4th', 'Allocation of Rajya Sabha seats', 'States + Delhi, Puducherry, J&K'],
            ['5th', 'Scheduled Areas & Tribes (other than NE)', '10 States'],
            ['6th', 'Tribal Areas of 4 NE States', 'AMTM: Assam, Meghalaya, Tripura, Mizoram'],
            ['7th', 'Division of Powers (3 Lists)', 'Union 100 · State 61 · Concurrent 52'],
            ['8th', '22 Recognised Languages', 'Orig. 14; English NOT included'],
            ['9th', 'Acts protected from judicial review (orig.)', 'Added by 1st Amend (1951); IR Coelho 2007'],
            ['10th', 'Anti-Defection Law', '52nd Amend (1985) · 91st Amend (2003)'],
            ['11th', 'Panchayati Raj (29 subjects)', '73rd Amend (1992)'],
            ['12th', 'Municipalities (18 subjects)', '74th Amend (1992)'],
        ]),
        T('Key Borrowed Sources of the Constitution', ['Source Country', 'Key Features Borrowed'], [
            ['GOI Act, 1935', 'Federal scheme, Governor’s office, Judiciary, PSCs, Emergency'],
            ['UK (Britain)', 'Parliamentary govt, Rule of Law, Single citizenship, Writs, CAG'],
            ['USA', 'Fundamental Rights, Judicial Review, Impeachment, Preamble, VP'],
            ['Ireland', 'DPSP, Nomination of RS members, Presidential election method'],
            ['Canada', 'Strong Centre, Residuary powers to Union, Governor appointment'],
            ['Australia', 'Concurrent List, Joint Sitting (Art 108), Trade freedom'],
            ['Germany (Weimar)', 'Suspension of FRs during National Emergency'],
            ['USSR (Russia)', 'Fundamental Duties (Art 51A), Justice ideals in Preamble'],
            ['France', 'Republic, Liberty · Equality · Fraternity ideals'],
            ['South Africa', 'Amendment procedure (Art 368), RS member election'],
            ['Japan', 'Procedure established by law (Art 21)'],
        ]),
    ],
    'l03-preamble-parts': [
        T('All 25 Parts of the Indian Constitution (Quick Index)', ['Part', 'Subject', 'Articles'], [
            ['Part I', 'Union & its Territory', '1–4'],
            ['Part II', 'Citizenship', '5–11'],
            ['Part III', 'Fundamental Rights', '12–35'],
            ['Part IV', 'Directive Principles (DPSP)', '36–51'],
            ['Part IVA', 'Fundamental Duties (42nd Amend)', '51A'],
            ['Part V', 'The Union', '52–151'],
            ['Part VI', 'The States', '152–237'],
            ['Part VIII', 'Union Territories', '239–242'],
            ['Part IX / IXA / IXB', 'Panchayats / Municipalities / Co-ops', '243–243ZT'],
            ['Part X', 'Scheduled & Tribal Areas', '244–244A'],
            ['Part XI / XII', 'Centre–State Rel. / Finance & GST', '245–300A'],
            ['Part XIV / XIVA', 'Services (UPSC/SPSC) / Tribunals', '308–323B'],
            ['Part XV', 'Elections (ECI)', '324–329A'],
            ['Part XVII', 'Official Language', '343–351'],
            ['Part XVIII', 'Emergency Provisions', '352–360'],
            ['Part XX', 'Amendment of the Constitution', '368'],
        ]),
        T('Landmark Preamble Cases & 42nd Amendment (1976)', ['Case / Act', 'Year', 'Key Ruling / Addition'], [
            ['Berubari Union', '1960', 'Preamble is NOT part of the Constitution'],
            ['Kesavananda Bharati', '1973', 'Preamble IS part; Basic Structure cannot be destroyed'],
            ['42nd Amendment Act', '1976', 'Added 3 words: Socialist, Secular, Integrity (only once)'],
            ['LIC of India Case', '1995', 'Reaffirmed Preamble is an integral part'],
        ]),
    ],
    'l04-union-territory-states': [
        T('Part I — Articles 1 to 4', ['Article', 'Provision', 'Exam Point'], [
            ['Art 1', 'India, that is Bharat, shall be a Union of States', 'Indestructible Union of destructible states'],
            ['Art 2', 'Admission / establishment of NEW states', 'External territories (e.g., Sikkim 1975)'],
            ['Art 3', 'Formation, area, boundary & name changes', 'Internal; simple majority (NOT Art 368)'],
            ['Art 4', 'Laws under Art 2 & 3 amend 1st/4th Schedules', 'Not treated as Art 368 amendments'],
        ]),
        T('State Reorganisation Commissions & Key Creations', ['Commission / State', 'Year', 'Outcome / Basis'], [
            ['S. K. Dhar Commission', '1948', 'Rejected linguistic basis; favoured admin. convenience'],
            ['JVP Committee', '1948–49', 'Nehru, Patel, Pattabhi Sitaramayya — rejected language'],
            ['Andhra State (1st linguistic)', '1953', 'After Potti Sriramulu’s fast; Telugu-speaking'],
            ['Fazl Ali Commission (SRC)', '1953–55', 'Accepted language (rejected “One Language–One State”)'],
            ['SRC Act (7th Amend)', '1956', 'Created 14 States + 6 UTs'],
            ['Telangana (29th then 28th)', '2014', '2 June 2014 (carved from Andhra Pradesh)'],
            ['J&K Reorganisation Act', '2019', '2 UTs: J&K (with legislature) & Ladakh (31 Oct 2019)'],
        ]),
    ],
    'l05-citizenship': [
        T('Citizenship Articles 5–11 (Part II)', ['Article', 'Covers'], [
            ['Art 5', 'Citizenship at commencement (26 Jan 1950) by domicile'],
            ['Art 6 / 7', 'Migrants from Pakistan (Art 6) & to/back from Pakistan (Art 7)'],
            ['Art 8', 'Persons of Indian origin residing outside India'],
            ['Art 9', 'Voluntary foreign citizenship ends Indian citizenship'],
            ['Art 10 / 11', 'Continuance of rights (10) · Parliament regulates by law (11)'],
        ]),
        T('Citizenship Act, 1955 — Acquire (5) vs Lose (3)', ['Acquire (BRDRN)', 'Lose (RTD)'], [
            ['1. Birth', '1. Renunciation (voluntary surrender)'],
            ['2. Descent', '2. Termination (automatic on foreign citizenship)'],
            ['3. Registration', '3. Deprivation (compulsory by Central Govt for fraud/disloyalty)'],
            ['4. Naturalisation', 'Note: India has SINGLE citizenship (UK model)'],
            ['5. Incorporation of Territory', 'PIO/OCI cards merged in 2015; OCI ≠ voting right'],
        ]),
    ],
    'l06-fr-equality': [
        T('Right to Equality & Foundation Articles (Art 12–18)', ['Article', 'Key Provision', 'Citizens Only?'], [
            ['Art 12', 'Definition of “State”', 'General'],
            ['Art 13', 'Laws inconsistent with FRs are void (Judicial Review)', 'General'],
            ['Art 14', 'Equality before law (UK) & Equal protection (USA)', 'No (All persons)'],
            ['Art 15', 'No discrimination (religion, race, caste, sex, birthplace)', 'YES (Citizens)'],
            ['Art 16', 'Equal opportunity in public employment', 'YES (Citizens)'],
            ['Art 17', 'Abolition of Untouchability (absolute right)', 'No (All)'],
            ['Art 18', 'Abolition of Titles (except military & academic)', 'No (All)'],
        ]),
    ],
    'l07-fr-freedom': [
        T('Six Fundamental Freedoms — Article 19(1)', ['Clause', 'Freedom Guaranteed', 'Quick Note'], [
            ['19(1)(a)', 'Speech and Expression', 'Includes press freedom, RTI, silence'],
            ['19(1)(b)', 'Assemble peaceably without arms', 'Public meetings (no strike right)'],
            ['19(1)(c)', 'Form associations, unions or co-operatives', 'Co-ops added by 97th Amend (2011)'],
            ['19(1)(d)', 'Move freely throughout India', 'Internal movement only (Art 21 = abroad)'],
            ['19(1)(e)', 'Reside and settle in any part of India', 'Subject to tribal area protections'],
            ['19(1)(g)', 'Practise any profession, trade or business', '(f) Property deleted by 44th Amend (1978)'],
        ]),
        T('Articles 20, 21 & 21A — Protection & Liberty', ['Article', 'Core Guarantee', 'Exam Trap'], [
            ['Art 20(1)', 'No ex-post-facto criminal law', 'Civil/tax laws can be retrospective'],
            ['Art 20(2)', 'No double jeopardy', 'Judicial proceedings only'],
            ['Art 20(3)', 'No self-incrimination', 'Cannot force confession'],
            ['Art 21', 'Life & personal liberty (Maneka Gandhi 1978)', 'Due process; Puttaswamy = Privacy (2017)'],
            ['Art 21A', 'Free & compulsory education (age 6–14)', 'Added by 86th Amend (2002); RTE 2009'],
        ]),
    ],
    'l08-fr-remedies-writs': [
        T('All Five Writs Compared (Art 32 & Art 226)', ['Writ', 'Literal Meaning', 'Issued Against', 'Key Rule'], [
            ['Habeas Corpus', 'To have the body', 'Public & Private', 'Illegal detention'],
            ['Mandamus', 'We command', 'Public officials/bodies', 'NOT vs President, Governor, or private body'],
            ['Prohibition', 'To forbid', 'Lower courts/tribunals', 'Preventive — stops pending case'],
            ['Certiorari', 'To be certified', 'Lower courts/tribunals', 'Curative — quashes passed order'],
            ['Quo Warranto', 'By what authority', 'Public office holder', 'Checks legal claim; any citizen can seek'],
        ]),
        T('Articles 22–30 Summary', ['Articles', 'Right Category', 'Core Contents'], [
            ['Art 22', 'Arrest & Detention', '24-hr magistrate rule (excl. preventive detention)'],
            ['Art 23–24', 'Against Exploitation', 'No trafficking/forced labour (23); no child labour <14 in hazardous (24)'],
            ['Art 25–28', 'Freedom of Religion', 'Conscience (25), manage affairs (26), no religious tax (27), no compulsion (28)'],
            ['Art 29–30', 'Cultural & Educational', 'Protect script/culture (29); minority institutions (30) — Citizens ONLY'],
        ]),
    ],
    'l09-dpsp-basic-structure': [
        T('Key DPSP Articles (Part IV · Art 36–51)', ['Category', 'Articles', 'Core Provision'], [
            ['Socialistic', '38, 39, 39A, 41, 42, 43, 43A', 'Welfare state, equal pay, free legal aid (39A), living wage'],
            ['Gandhian', '40, 43, 43B, 46, 47, 48', 'Village Panchayats (40), cottage ind., co-ops (43B), cow protection (48)'],
            ['Liberal-Intellectual', '44, 45, 48A, 49, 50, 51', 'UCC (44), ECCE <6 (45), Env. (48A), Monuments (49), Judiciary sep. (50), Peace (51)'],
        ]),
        T('Fundamental Rights vs DPSP', ['Feature', 'Fundamental Rights (Part III)', 'DPSP (Part IV)'], [
            ['Justiciable?', 'Yes (enforceable via Art 32/226)', 'No (non-enforceable by courts · Art 37)'],
            ['Nature', 'Mostly negative (limit the State)', 'Positive (direct the State)'],
            ['Goal', 'Political democracy', 'Social & economic democracy'],
            ['Suspension', 'Can be suspended (except Art 20 & 21)', 'Never suspended'],
            ['Borrowed from', 'USA (Bill of Rights)', 'Ireland (from Spain)'],
        ]),
    ],
    'l10-duties-amendments': [
        T('Fundamental Duties (Art 51A) — Key Milestones', ['Fact', 'Detail'], [
            ['Committee & Amendment', 'Swaran Singh Committee · 42nd Amend (1976) · Part IVA'],
            ['Original vs Current count', '10 originally → 11 total'],
            ['11th Duty (Art 51A(k))', 'Parents/guardians educate children aged 6–14 (86th Amend, 2002)'],
            ['Source / Enforceability', 'USSR · Non-justiciable · Citizens ONLY'],
        ]),
        T('Three Types of Constitutional Amendments & Recent Acts', ['Type / Recent Act', 'Majority / Year', 'Key Rule / Change'], [
            ['1. Simple Majority', 'Outside Art 368', 'Art 2/3/4, Citizenship, RS seats, Official language'],
            ['2. Special Majority (Art 368)', '⅔ present & voting + >50% total', 'Fundamental Rights, DPSP, most provisions'],
            ['3. Special + ½ States (Art 368)', '⅔ + >50% + ≥14 State Assemblies', 'Federal structure, Art 54/55, SC/HC, GST, 7th Sch.'],
            ['101st Amend Act', '2016 (eff. 1 Jul 2017)', 'GST introduced (Art 279A GST Council)'],
            ['103rd Amend Act', '2019', '10% EWS reservation (Art 15(6), 16(6))'],
            ['104th Amend Act', '2020', 'SC/ST quota extended; Anglo-Indian seats ended'],
            ['105th Amend Act', '2021', 'Restored states’ power to identify SEBCs/OBCs'],
            ['106th Amend Act', '2023', '33% Women’s Reservation (Nari Shakti Vandan)'],
            ['107th Amend Act', '2026 (eff. 12 Dec 2026)', 'LS cap 850, VS cap 650, J&K in Art 54, freeze to 2051'],
        ]),
    ],
    'l11-president-vp': [
        T('President vs Vice-President of India', ['Feature', 'President (Art 52–62)', 'Vice-President (Art 63–71)'], [
            ['Min Age / Term', '35 yrs · 5 yrs', '35 yrs · 5 yrs'],
            ['Qualification', 'Eligible for Lok Sabha', 'Eligible for Rajya Sabha'],
            ['Electoral College', 'Elected MPs + Elected MLAs (States, Delhi, Puducherry, J&K*)', 'ALL MPs (elected + nominated); NO MLAs'],
            ['Oath / Resignation', 'Oath: CJI · Resign: to VP', 'Oath: President · Resign: to President'],
            ['Removal', 'Impeachment (Art 61, ⅔ total of both Houses)', 'RS effective majority + LS simple majority'],
            ['Dec 2026 Officeholder', 'Droupadi Murmu (15th)', 'C. P. Radhakrishnan (15th, since Sep 2025)'],
        ]),
        T('President’s 5 Pardoning Powers (Article 72)', ['Power', 'Meaning', 'Exam Distinction'], [
            ['Pardon', 'Completely absolves conviction & sentence', 'Only President pardons death sentence'],
            ['Commutation', 'Lighter FORM of punishment', 'Death → Rigorous imprisonment'],
            ['Remission', 'Shorter PERIOD, same character', '2 yrs RI → 1 yr RI'],
            ['Respite', 'Lesser sentence for special fact', 'Pregnancy, physical disability'],
            ['Reprieve', 'Temporary STAY of execution', 'Allows time to appeal'],
        ]),
    ],
    'l12-pm-com-ag': [
        T('Union Executive Articles (74–78, 88)', ['Article', 'Provision'], [
            ['Art 74', 'Council of Ministers (CoM) headed by PM to aid & advise President'],
            ['Art 75(3)', 'CoM collectively responsible to Lok Sabha ONLY'],
            ['Art 75(1A)', 'CoM cap = 15% of Lok Sabha strength (91st Amend, 2003)'],
            ['Art 78', 'PM’s duty to communicate Cabinet decisions to President'],
            ['Art 88', 'Ministers & Attorney General can speak in both Houses (no vote if non-member)'],
        ]),
        T('Attorney General vs Advocate General vs CAG', ['Office', 'Article', 'Appointed By', 'Key Fact'], [
            ['Attorney General (India)', 'Art 76', 'President', 'Highest law officer; pleasure of Pres.; private practice allowed'],
            ['Advocate General (State)', 'Art 165', 'Governor', 'Highest law officer of State; qualified for HC judge'],
            ['CAG of India', 'Art 148', 'President', '6 yrs or 65 yrs; removed like SC judge; audits govt accounts'],
        ]),
    ],
    'l13-parliament-composition': [
        T('Qualifications & Disqualifications (Art 84 & 102)', ['House / Rule', 'Minimum Age', 'Key Disqualification'], [
            ['Lok Sabha', '25 years', 'Office of profit, unsound mind, insolvent, non-citizen'],
            ['Rajya Sabha', '30 years', 'Same as above + RPA 1951 convictions (≥2 yrs)'],
            ['10th Schedule (Defection)', 'Speaker / RS Chair decides', 'Subject to judicial review (Kihoto Hollohan 1992)'],
        ]),
    ],
    'l14-parliament-officers': [
        T('Parliamentary Questions & Key Motions', ['Tool', 'Answer Type / Effect', 'Exam Clue'], [
            ['Starred Question', 'Oral answer; supplementary allowed', 'Asterisk (*) · Green list'],
            ['Unstarred Question', 'Written answer; NO supplementary', 'Max 230/day in LS'],
            ['Short Notice Question', '<10 days notice; oral answer', 'Urgent public matter'],
            ['No-Confidence Motion', 'LS ONLY · min 50 members support', 'If passed, entire CoM resigns (no reason needed)'],
            ['Censure Motion', 'LS ONLY · specific policy/minister', 'CoM need NOT resign if passed'],
            ['Adjournment Motion', 'LS ONLY · 50 members support', 'Suspends normal business for urgent issue'],
        ]),
        T('Lok Sabha Speaker vs Rajya Sabha Chairman', ['Feature', 'LS Speaker (Art 93)', 'RS Chairman (Art 64/89)'], [
            ['Member of House?', 'YES (elected from LS)', 'NO (VP is ex-officio Chairman)'],
            ['Joint Sitting (Art 108)', 'Presides over Joint Sitting', 'Never presides (even if Speaker absent)'],
            ['Money Bill Cert. (Art 110)', 'Final authority', 'No power'],
            ['Casting Vote', 'YES (only in case of a tie)', 'YES (only in case of a tie)'],
        ]),
    ],
    'l15-legislative-budget-committees': [
        T('Types of Bills in Parliament Compared', ['Bill Type', 'Article', 'House Intro.', 'Joint Sitting?', 'President’s Veto'], [
            ['Ordinary Bill', 'Art 107', 'Either House', 'Yes (Art 108)', 'Absolute, Suspensive, Pocket'],
            ['Money Bill', 'Art 110', 'Lok Sabha ONLY', 'NO', 'Assent or Withhold (no return)'],
            ['Financial Bill (Cat I)', 'Art 117(1)', 'Lok Sabha ONLY', 'Yes', 'Same as Ordinary'],
            ['Constitutional Amend.', 'Art 368', 'Either House', 'NO', 'MUST assent (24th Amend)'],
        ]),
        T('Three Standing Financial Committees', ['Committee', 'Members (LS + RS)', 'Chair / Key Rule'], [
            ['Public Accounts Committee (PAC)', '22 (15 LS + 7 RS)', 'Opposition leader (tradition); audits CAG reports'],
            ['Estimates Committee', '30 (30 LS + 0 RS)', 'Largest committee; Lok Sabha ONLY; ruling party chair'],
            ['Committee on Public Undertakings', '22 (15 LS + 7 RS)', 'Ministers CANNOT be members of any of these 3!'],
        ]),
    ],
    'l16-state-executive-legislature': [
        T('President vs Governor — Key Differences', ['Power / Feature', 'President', 'Governor'], [
            ['Article / Appointment', 'Art 52 · Indirect election', 'Art 153/155 · Appointed by President'],
            ['Ordinance Power', 'Art 123 (Union/Conc. List)', 'Art 213 (State/Conc. List)'],
            ['Death Sentence Pardon', 'YES (Art 72)', 'NO (can commute/remit, NOT pardon death · Art 161)'],
            ['Military & Diplomatic', 'YES (Supreme Commander)', 'NO'],
            ['Art 170 Assembly Cap', '—', 'Max 650 (raised from 500 by 107th Amend 2026); min 60*'],
        ]),
        T('6 Bicameral States (Vidhan Parishad · Art 169)', ['Mnemonic: KUMBAT', 'Details'], [
            ['Karnataka · UP · Maharashtra', 'Max strength = ⅓ of Assembly'],
            ['Bihar · Andhra Pradesh · Telangana', 'Min strength = 40; permanent House (⅓ retire every 2 yrs)'],
            ['Creation / Abolition (Art 169)', 'Assembly special majority + Parliament simple majority'],
        ]),
    ],
    'l17-supreme-court': [
        T('Supreme Court Jurisdiction & Dec 2026 Facts', ['Jurisdiction / Fact', 'Article', 'Scope / Current Status'], [
            ['Original Jurisdiction', 'Art 131', 'Centre vs State or State vs State disputes'],
            ['Writ Jurisdiction', 'Art 32', 'Fundamental Rights enforcement'],
            ['Appellate / SLP', 'Art 132–136', 'Const., Civil, Criminal appeals; Special Leave (136)'],
            ['Advisory Jurisdiction', 'Art 143', 'President seeks opinion (not binding on either)'],
            ['Court of Record / Review', 'Art 129 / 137', 'Contempt power (129); Review own judgments (137)'],
            ['Strength & CJI (Dec 2026)', 'Art 124', '38 Judges (1 CJI + 37, full on 22 Dec 2026) · 53rd CJI Surya Kant'],
        ]),
        T('Four Judges Cases Evolution', ['Case', 'Year', 'Ruling'], [
            ['1st Judges Case (S. P. Gupta)', '1981', '“Consultation” ≠ concurrence (Executive primacy)'],
            ['2nd Judges Case', '1993', 'Created Collegium (CJI + 2 senior judges); concurrence'],
            ['3rd Judges Case', '1998', 'Expanded Collegium to CJI + 4 senior judges'],
            ['4th Judges Case (NJAC)', '2015', 'Struck down 99th Amend (NJAC); restored Collegium'],
        ]),
    ],
    'l18-high-courts-subordinate': [
        T('Supreme Court vs High Court', ['Feature', 'Supreme Court', 'High Court (25 total)'], [
            ['Article / Retirement', 'Art 124 · 65 years', 'Art 214 · 62 years'],
            ['Writ Power', 'Art 32 (FR only; narrower)', 'Art 226 (FR + legal rights; WIDER)'],
            ['Oath / Removal', 'Pres. / Parliament (special maj.)', 'Governor / Parliament (same as SC judge)'],
            ['Common HC Examples', 'Single SC at New Delhi', 'Bombay (MH, Goa, DNH&DD) · Guwahati (4 states) · P&H'],
        ]),
        T('Alternative Justice & Tribunals', ['Body', 'Legal Basis / Article', 'Key Feature'], [
            ['Administrative Tribunals', 'Art 323A (42nd Amend)', 'CAT for service disputes (Parliament only)'],
            ['Other Tribunals', 'Art 323B (42nd Amend)', 'Tax, land, elections (Parliament + States)'],
            ['Lok Adalat', 'Legal Services Act 1987 (Art 39A)', 'Award is final, binding, NO court fee, NO appeal'],
            ['Gram Nyayalaya', '2008 Act', 'Mobile rural court (civil + petty criminal)'],
        ]),
    ],
    'l19-panchayati-raj-municipalities': [
        T('Panchayati Raj Committees (Chronological)', ['Committee', 'Year', 'Key Recommendation'], [
            ['Balwant Rai Mehta', '1957', '3-tier PR (Democratic Decentralisation) · Nagaur 1959'],
            ['Ashok Mehta', '1977', '2-tier PR (Zila + Mandal Panchayat); political parties'],
            ['G. V. K. Rao', '1985', '“Grass without roots”; Zila Parishad pivotal'],
            ['L. M. Singhvi', '1986', 'Constitutional status + Nyaya Panchayats'],
            ['P. K. Thungon', '1988', 'Constitutional recognition & fixed 5-yr term'],
        ]),
        T('73rd vs 74th Amendment Quick Matrix', ['Feature', '73rd (Panchayats)', '74th (Municipalities)'], [
            ['Part / Schedule / Subjects', 'Part IX · 11th Sch · 29', 'Part IXA · 12th Sch · 18'],
            ['Articles', '243 to 243O', '243P to 243ZG'],
            ['Women’s Quota / Min Age', '≥⅓ seats · 21 years', '≥⅓ seats · 21 years'],
            ['PESA Act (Scheduled Areas)', '1996 (10 States)', '—'],
        ]),
    ],
    'l20-centre-state-relations': [
        T('Centre–State Commissions & Key Articles', ['Commission / Article', 'Year / Scope', 'Key Focus'], [
            ['Rajamannar Committee', '1969 (Tamil Nadu)', 'More state autonomy; scrap Art 356'],
            ['Sarkaria Commission', '1983–88', 'Balanced federalism; permanent Inter-State Council (1990)'],
            ['Punchhi Commission', '2007–10', 'Fixed 5-yr Governor term; localise emergency'],
            ['Art 262 / Art 263', 'Water / Inter-State Council', 'Inter-State River disputes (262) · Council chaired by PM (263)'],
            ['Art 280 / Art 279A', 'Finance Comm. / GST Council', 'Vertical & horizontal tax sharing · GST Council (⅔ states + ⅓ Centre)'],
        ]),
    ],
    'l21-constitutional-non-const-bodies': [
        T('Constitutional vs Statutory vs Executive Bodies', ['Body', 'Type / Article', 'Tenure / Appointment', 'Key Detail'], [
            ['Election Commission (ECI)', 'Constitutional (Art 324)', '6 yrs / 65 yrs · Pres.', 'CEC + 2 ECs; superintends LS/RS/VS/Pres/VP'],
            ['UPSC / SPSC', 'Constitutional (Art 315)', '6 yrs / 65 (UPSC) or 62 (SPSC)', 'Removed by President only (even SPSC!)'],
            ['Finance Commission', 'Constitutional (Art 280)', 'Every 5 yrs · Pres.', '16th FC (2026–31): Arvind Panagariya · 41%'],
            ['CAG', 'Constitutional (Art 148)', '6 yrs / 65 yrs · Pres.', 'Guardian of public purse'],
            ['NC for SC / ST / BC', 'Constitutional (338/338A/338B)', '3 yrs · Pres.', 'NCBC via 102nd Amend (2018)'],
            ['NHRC / SHRC', 'Statutory (1993 Act)', '3 yrs / 70 yrs · Pres.', 'Chair: retired CJI or SC judge'],
            ['CVC / Lokpal', 'Statutory (2003 / 2013)', 'CVC 4/65 · Lokpal 5/70', 'Anti-corruption watchdogs'],
            ['NITI Aayog', 'Executive (1 Jan 2015)', 'Chair: PM', 'Non-constitutional; replaced Planning Comm.'],
        ]),
    ],
    'l22-emergency-languages': [
        T('Articles 352 vs 356 vs 360 Quick Table', ['Feature', 'Art 352 (National)', 'Art 356 (State)', 'Art 360 (Financial)'], [
            ['Approval Window', '1 month', '2 months', '2 months'],
            ['Majority Required', 'Special majority', 'Simple majority', 'Simple majority'],
            ['Max Duration', 'Indefinite (6 mo renewal)', '3 years max (6 mo renewal)', 'Indefinite (1 approval only)'],
            ['FR Impact', 'Art 20 & 21 NEVER suspended', 'No direct FR suspension', 'Govt/judge salaries cut'],
            ['Times Invoked', '3 (1962, 1971, 1975)', 'Frequent (1st: Punjab 1951)', '0 (Never)'],
        ]),
        T('11 Classical Languages of India (Updated Oct 2024)', ['Year', 'Languages Conferred', 'Count'], [
            ['2004 / 2005', 'Tamil (2004), Sanskrit (2005)', '2'],
            ['2008', 'Kannada, Telugu', '4'],
            ['2013 / 2014', 'Malayalam (2013), Odia (2014)', '6'],
            ['3 Oct 2024 (Cabinet)', 'Marathi, Pali, Prakrit, Assamese, Bengali', '11 Total'],
        ]),
    ],
    'l23-historical-background': [
        T('1909 vs 1919 vs 1935 Acts Compared', ['Feature', 'Morley–Minto (1909)', 'Montagu–Chelmsford (1919)', 'GOI Act (1935)'], [
            ['Electorate', 'Separate electorate (Muslims)', 'Extended (Sikhs, Christians, etc.)', 'Extended (SCs, women, labour)'],
            ['Dyarchy / Autonomy', 'None', 'Dyarchy in PROVINCES', 'Provincial autonomy + Dyarchy at CENTRE'],
            ['Legislature', 'Expanded councils', 'Bicameral Centre introduced', 'All-India Federation (proposed)'],
            ['Key Creation', '1st Indian in Exec. (S. P. Sinha)', 'PSC (1926) · Budget separated', 'RBI (1935), Federal Court (1937), Burma sep.'],
        ]),
    ],
}

ECONOMICS_TABLES = {
    'e01-intro-systems': [
        T('Capitalist vs Socialist vs Mixed Economy', ['Feature', 'Capitalist (Market)', 'Socialist (Command)', 'Mixed (India)'], [
            ['Ownership', 'Private sector', 'State / Public', 'Public + Private'],
            ['Main Motive', 'Profit maximisation', 'Social welfare', 'Growth + Welfare'],
            ['Price Signal', 'Demand & Supply', 'Central planner', 'Market + Regulation'],
            ['Classic Thinker', 'Adam Smith (1776)', 'Karl Marx', 'J. M. Keynes (post-1929)'],
        ]),
        T('Five Sectors of the Economy', ['Sector', 'Colour Collar', 'Activities'], [
            ['Primary', 'Red Collar', 'Agriculture, fishing, forestry, mining'],
            ['Secondary', 'Blue Collar', 'Manufacturing, construction, electricity'],
            ['Tertiary', 'Pink / White Collar', 'Services: banking, IT, retail, transport'],
            ['Quaternary', 'White Collar', 'R&D, data analytics, knowledge services'],
            ['Quinary', 'Gold Collar', 'Top executives, govt policymakers, judges'],
        ]),
    ],
    'e02-micro-demand-supply': [
        T('Five Degrees of Price Elasticity of Demand (Ed)', ['Value', 'Type', 'Curve Shape', 'Example'], [
            ['Ed = 0', 'Perfectly Inelastic', 'Vertical line', 'Life-saving insulin, salt'],
            ['0 < Ed < 1', 'Relatively Inelastic', 'Steep slope', 'Daily staples, petrol'],
            ['Ed = 1', 'Unitary Elastic', 'Rectangular hyperbola', 'Total expenditure constant'],
            ['1 < Ed < ∞', 'Relatively Elastic', 'Flat slope', 'Luxuries, AC, electronics'],
            ['Ed = ∞', 'Perfectly Elastic', 'Horizontal line', 'Perfect competition commodity'],
        ]),
        T('Cross & Income Elasticity Cheat Sheet', ['Pair / Case', 'Elasticity Sign', 'Meaning'], [
            ['Substitute goods (Tea & Coffee)', 'Cross Ed > 0 (Positive)', 'Price of tea ↑ → Demand of coffee ↑'],
            ['Complementary goods (Car & Petrol)', 'Cross Ed < 0 (Negative)', 'Price of petrol ↑ → Demand of car ↓'],
            ['Normal good', 'Income Ey > 0', 'Income ↑ → Demand ↑'],
            ['Inferior good', 'Income Ey < 0', 'Income ↑ → Demand ↓'],
        ]),
    ],
    'e03-markets-goods': [
        T('Special Types of Goods (Exam Favourites)', ['Good Type', 'Income Effect', 'Price Effect', 'Example'], [
            ['Normal Good', 'Positive', 'Negative (follows law)', 'Milk, clothes'],
            ['Inferior Good', 'Negative', 'Usually negative', 'Coarse grain (vs rice/wheat)'],
            ['Giffen Good', 'Strongly negative', 'POSITIVE (exception!)', 'Staple bread/potato in extreme poverty'],
            ['Veblen Good', 'Positive', 'POSITIVE (snob appeal)', 'Diamonds, luxury watches'],
            ['Public Good', 'Non-excludable', 'Non-rivalrous', 'Streetlights, defence (free-rider issue)'],
        ]),
        T('Four Market Structures Compared', ['Structure', 'Sellers', 'Product', 'Price Power', 'Long-run Profit'], [
            ['Perfect Competition', 'Very many', 'Homogeneous', 'None (Price taker)', 'Normal only'],
            ['Monopolistic Comp.', 'Many', 'Differentiated', 'Low (ads matter)', 'Normal only'],
            ['Oligopoly', 'Few large', 'Identical / Diff.', 'High (kinked curve)', 'Supernormal possible'],
            ['Monopoly', 'Single (1)', 'No close substitute', 'Complete (Price maker)', 'Supernormal'],
        ]),
    ],
    'e04-national-income-basics': [
        T('Factor Cost (FC) vs Basic Price vs Market Price (MP)', ['Term', 'Formula Bridge'], [
            ['GVA at Basic Price', 'GVA_FC + Production Taxes − Production Subsidies'],
            ['GDP at Market Price (MP)', 'GVA_Basic + Product Taxes − Product Subsidies'],
            ['NNP_FC (National Income)', 'GNP_MP − Depreciation − Net Indirect Tax (NIT)'],
            ['Personal Disposable Income', 'Personal Income − Direct Taxes − Misc. Fees'],
        ]),
    ],
    'e05-national-income-methods': [
        T('Three Methods of Measuring GDP', ['Method', 'Core Formula', 'Trap to Avoid'], [
            ['Value Added (Product)', 'Σ (Value of Output − Intermediate Cost)', 'Avoid double counting; exclude 2nd-hand goods'],
            ['Income Method', 'Rent + Wages + Interest + Profit + Mixed Inc.', 'Exclude transfer payments (pension, scholarship)'],
            ['Expenditure Method', 'GDP = C + I + G + (X − M)', 'Largest share in India = C (Private consumption ~60%)'],
        ]),
        T('Famous Economics Curves (Must Memorise)', ['Curve', 'X-Axis vs Y-Axis', 'Shape / Meaning'], [
            ['Lorenz Curve', 'Pop. % vs Income %', 'Measures inequality → Gini (0=equal, 1=unequal)'],
            ['Phillips Curve', 'Unemployment vs Inflation', 'Short-run inverse (downward)'],
            ['Laffer Curve', 'Tax Rate vs Tax Revenue', 'Inverted-U (optimal tax rate)'],
            ['Kuznets Curve', 'Per Capita Income vs Inequality', 'Inverted-U (rises then falls)'],
            ['Engel Curve', 'Income vs Food Share', 'Food % falls as income rises'],
        ]),
    ],
    'e06-budget-tax-gst': [
        T('Union Budget Deficit Formulas (Art 112 · Budget 2026–27)', ['Deficit', 'Formula', 'Exam Clue'], [
            ['Revenue Deficit (RD)', 'Revenue Exp. − Revenue Receipts', 'Day-to-day shortfall'],
            ['Effective Revenue Deficit', 'RD − Grants for Capital Assets', 'FRBM metric'],
            ['Fiscal Deficit (FD)', 'Total Exp. − Total Receipts (excl. borrow.)', 'Total borrowing need · 2026–27 BE: ~4.3% GDP'],
            ['Primary Deficit (PD)', 'Fiscal Deficit − Interest Payments', 'Current yr borrowing excluding past debt'],
        ]),
        T('Direct vs Indirect Taxes', ['Feature', 'Direct Tax', 'Indirect Tax'], [
            ['Incidence & Impact', 'Same person (cannot shift)', 'Different persons (shifted to buyer)'],
            ['Progressivity', 'Generally progressive', 'Generally regressive'],
            ['Key Examples', 'Income Tax, Corporate Tax, STT, CGT', 'GST (0/5/18/40%), Customs, Excise (fuel/liquor)'],
        ]),
    ],
    'e07-inflation-indices': [
        T('Inflation Types & Disinflation vs Deflation', ['Term', 'Meaning', 'Rate / Example'], [
            ['Creeping / Walking', 'Mild / moderate price rise', '0–3% / 3–10%'],
            ['Galloping / Hyperinflation', 'Rapid / out-of-control', '>20% / >50% per month (Zimbabwe)'],
            ['Disinflation', 'Falling RATE of inflation', '6% → 4% (prices still rise, slower!)'],
            ['Deflation', 'NEGATIVE inflation (prices fall)', 'Hurts growth & raises real debt'],
            ['Stagflation', 'High Inflation + High Unemployment', 'Stagnant growth + rising prices'],
            ['Shrinkflation', 'Same price, smaller pack size', 'Hidden unit-price inflation'],
        ]),
    ],
    'e08-banking-part1': [
        T('RBI & Indian Banking Milestones', ['Year', 'Milestone', 'Exam Note'], [
            ['1926', 'Hilton Young Commission', 'Recommended central bank'],
            ['1 Apr 1935', 'RBI established (RBI Act 1934)', '1st HQ Calcutta → 1937 Mumbai; Gov. Osborne Smith'],
            ['1 Jan 1949', 'RBI Nationalised', '1st Indian Gov.: C. D. Deshmukh'],
            ['1955', 'Imperial Bank → SBI', 'Gorwala Committee recommendation'],
            ['19 Jul 1969', '14 major banks nationalised', 'Deposits ≥ ₹50 crore (4th FYP)'],
            ['15 Apr 1980', '6 more banks nationalised', 'Deposits ≥ ₹200 crore'],
            ['11 Dec 2024', '26th RBI Governor takes office', 'Shri Sanjay Malhotra (Dec 2026 current)'],
        ]),
        T('Types of Banks in India', ['Category', 'Min Capital / Key Rule', 'Can Issue Credit Cards?'], [
            ['Scheduled Commercial Bank', '2nd Schedule of RBI Act 1934', 'Yes (PSBs, Private, Foreign, RRBs)'],
            ['Small Finance Bank (SFB)', '75% PSL · ≥50% loans ≤₹25 lakh', 'Yes'],
            ['Payments Bank', 'Max ₹2 lakh deposit · NO lending', 'NO (debit card only)'],
            ['Co-operative Bank', 'No-profit member focus; urban/rural', 'Regulated under RBI (2020 amend)'],
        ]),
    ],
    'e09-banking-part2': [
        T('Money Supply Aggregates (M0–M4) & Liquidity', ['Measure', 'Formula', 'Nickname / Liquidity'], [
            ['M0', 'Currency in circulation + Bankers’ & Other dep. w/ RBI', 'Reserve / High-Powered Money'],
            ['M1', 'Currency + Demand Deposits (CA/SA) + Other RBI dep.', 'Narrow Money · MOST liquid'],
            ['M2', 'M1 + Post Office Savings Bank Deposits', 'Slightly less liquid than M1'],
            ['M3', 'M1 + Time Deposits (FD/RD) with Banks', 'Broad Money (RBI policy gauge)'],
            ['M4', 'M3 + All Post Office Deposits (excl. NSC)', 'LEAST liquid'],
        ]),
        T('All-India Development Financial Institutions (DFIs)', ['Institution', 'Est. Year / HQ', 'Core Mandate'], [
            ['NABARD', '12 Jul 1982 · Mumbai', 'Agri & rural credit (B. Sivaraman Comm.)'],
            ['EXIM Bank', '1982 · Mumbai', 'Export–Import trade financing'],
            ['NHB', '1988 · New Delhi', 'Housing finance regulator/refinance'],
            ['SIDBI', '1990 · Lucknow', 'MSME refinancing & support'],
            ['RRBs (Regional Rural)', '2 Oct 1975 (Narasimham)', 'Share: 50% Centre · 15% State · 35% Sponsor Bank'],
            ['NaBFID', '2021 · Mumbai', 'Long-term infrastructure financing'],
        ]),
    ],
    'e10-monetary-policy': [
        T('Quantitative vs Qualitative Tools of RBI', ['Tool Type', 'Instruments', 'To Fight Inflation (Tighten)'], [
            ['Quantitative (General)', 'Repo (6.00%), SDF (5.75%), MSF (6.25%), Bank Rate (6.25%)', 'RAISE policy rates → costlier loans'],
            ['Reserve Ratios', 'CRR (3.00%, ₹0 int.) · SLR (18.00%, earns int.)', 'RAISE CRR/SLR → less bank lending'],
            ['Open Market Ops (OMO)', 'Buying / Selling G-Secs', 'SELL bonds → absorb excess cash'],
            ['Qualitative (Selective)', 'Margin req., Moral suasion, Credit rationing', 'Increase margin · curb speculative loans'],
        ]),
    ],
    'e11-bop-exchange-wto': [
        T('Balance of Payments (BoP): Current vs Capital Account', ['Account', 'Components', 'Key Fact'], [
            ['Current Account', 'Visible Goods (BoT) + Services + Income + Remittances', 'India: BoT deficit, Services/Remittances surplus'],
            ['Capital Account', 'FDI, FPI/FII, ECBs, External loans, NRI deposits', 'FDI = long-term (≥10%); FPI = “hot money”'],
            ['FX Reserve Components', 'FCA + Gold + SDR + Reserve Tranche (IMF)', 'Held by RBI (custodian)'],
        ]),
        T('Exchange Rate Terms & Bretton Woods Trio', ['Term / Body', 'Meaning / HQ', 'Exam Trap'], [
            ['Depreciation / Appreciation', 'Market-driven fall / rise in ₹ value', 'Floating exchange rate'],
            ['Devaluation / Revaluation', 'GOVT-declared fall / rise in ₹ value', 'Fixed rate (India: 1949, 1966, 1991)'],
            ['IMF (1944 / 1945)', 'Washington, D.C. · BoP & SDRs', 'SDR basket: USD, EUR, CNY, JPY, GBP'],
            ['World Bank (IBRD)', 'Washington, D.C. · Long-term dev.', '5-institution group (IBRD, IDA, IFC, MIGA, ICSID)'],
            ['WTO (1 Jan 1995)', 'Geneva · Marrakesh Agreement (replaced GATT)', 'Trade rules · Amber/Blue/Green boxes'],
        ]),
    ],
    'e12-poverty-unemployment': [
        T('India’s Poverty Estimation Committees', ['Committee', 'Year', 'Key Methodology / Finding'], [
            ['Alagh Committee', '1979', 'Calorie norms: 2400 kcal (rural) / 2100 kcal (urban)'],
            ['Lakdawala Committee', '1993', 'State-specific CPI-AL & CPI-IW price indices'],
            ['Tendulkar Committee', '2009', 'Moved beyond calories (edu + health); ~21.9% (2011–12)'],
            ['Rangarajan Committee', '2014', 'Higher basket (₹32 rural / ₹47 urban/day); ~29.5%'],
            ['NITI Aayog MPI', '2023–25', '3 dims (Health, Edu, Living) · 12 indicators'],
        ]),
        T('Types of Unemployment in SSC CGL', ['Type', 'Meaning / Sector'], [
            ['Disguised (Hidden)', 'Marginal productivity = 0 (too many workers on small farm)'],
            ['Structural', 'Skill mismatch or structural shift (long-term)'],
            ['Frictional', 'Temporary gap while switching jobs'],
            ['Cyclical', 'Recession / fall in aggregate demand (Keynesian)'],
            ['Seasonal', 'Off-season lull (agriculture, tourism)'],
        ]),
    ],
    'e13-basel-sebi-lpg1991': [
        T('Money Market vs Capital Market & SEBI', ['Feature', 'Money Market', 'Capital Market'], [
            ['Maturity', '≤ 1 year (short-term)', '> 1 year (long-term)'],
            ['Regulator', 'RBI', 'SEBI (est. 1988, statutory 1992 · Chair: Tuhin Kanta Pandey)'],
            ['Instruments', 'T-Bills (91/182/364d), CD, CP, Call Money', 'Shares, Bonds, Debentures, Mutual Funds'],
            ['Basel Norms', 'Basel I (1988): Credit · II (2004): 3 Pillars', 'Basel III (2010): Post-2008 capital buffers (CRAR 9% India)'],
        ]),
        T('1991 LPG Reforms (Rao–Manmohan Era)', ['Pillar', 'Key Measures'], [
            ['L — Liberalisation', 'Ended Licence Raj (except few), MRTP relaxation, tariff cuts'],
            ['P — Privatisation', 'Disinvestment of PSUs, Maharatna/Navratna autonomy'],
            ['G — Globalisation', 'FDI opened, ₹ devaluation, rupee convertibility on Current A/c (1994)'],
        ]),
    ],
    'e14-planning-niti-schemes': [
        T('Planning Commission vs NITI Aayog (1 Jan 2015)', ['Feature', 'Planning Commission (1950)', 'NITI Aayog (2015)'], [
            ['Approach', 'Top-down (“One size fits all”)', 'Bottom-up (Cooperative Federalism)'],
            ['Fund Allocation Power', 'YES (allocated funds to states)', 'NO (think tank only; Finance Min. allocates)'],
            ['Governing Council', 'NDC (National Dev. Council)', 'PM (Chair) + all CMs + UT Lt. Govs'],
            ['Signature Scheme Update', 'Old MGNREGA (100 days)', 'VB–G RAM G Act (1 Jul 2026): 125 days/yr guaranteed'],
        ]),
    ],
}

ANCIENT_TABLES = {
    'a01-stone-age': [
        T('Key Chalcolithic Cultures (Copper + Stone)', ['Culture', 'Region', 'Signature Detail'], [
            ['Ahar–Banas', 'Rajasthan', 'Copper smelting; black-and-red ware'],
            ['Malwa', 'Madhya Pradesh', 'Navdatoli; richest painted pottery'],
            ['Jorwe', 'Maharashtra', 'Daimabad (bronze hoard), Inamgaon burials under floor'],
            ['OCP (Ochre Coloured)', 'Ganga–Yamuna Doab', 'Early copper hoards'],
        ]),
    ],
    'a02-indus-valley': [
        T('IVC Trade Imports & Materials', ['Material', 'Imported From'], [
            ['Copper', 'Khetri (Rajasthan) & Oman'],
            ['Tin', 'Afghanistan & Iran'],
            ['Lapis Lazuli', 'Shortugai / Badakhshan (Afghanistan)'],
            ['Gold', 'Kolar (Karnataka)'],
            ['Carnelian (beads)', 'Lothal / Gujarat'],
        ]),
    ],
    'a03-vedic-age': [
        T('Four Vedas, Upavedas & Reciting Priests', ['Veda', 'Priest', 'Upaveda', 'Core Focus'], [
            ['Rigveda', 'Hotri', 'Ayurveda', '1,028 hymns · 10 Mandalas (Gayatri: 3rd; Purusha Sukta: 10th)'],
            ['Samaveda', 'Udgatri', 'Gandharvaveda', 'Melodies & origin of Indian music'],
            ['Yajurveda', 'Adhvaryu', 'Dhanurveda', 'Rituals & sacrifices (Shukla & Krishna)'],
            ['Atharvaveda', 'Brahma', 'Shilpaveda', 'Spells, charms, medicine & daily life'],
        ]),
        T('Rigvedic Rivers — Old vs Modern Names', ['Rigvedic Name', 'Modern River'], [
            ['Sindhu', 'Indus'],
            ['Vitasta', 'Jhelum'],
            ['Asikni', 'Chenab'],
            ['Parushni', 'Ravi (Battle of Ten Kings!)'],
            ['Vipasha', 'Beas'],
            ['Shutudri', 'Sutlej'],
        ]),
    ],
    'a04-jainism-buddhism': [
        T('Jainism vs Buddhism & Two Jain Councils', ['Aspect', 'Jainism', 'Buddhism'], [
            ['Canonical Language', 'Prakrit (Classical, Oct 2024)', 'Pali (Classical, Oct 2024)'],
            ['Core Splits', 'Digambara (sky-clad) & Svetambara (white)', 'Hinayana / Theravada & Mahayana'],
            ['1st Jain Council', 'Pataliputra (c. 300 BCE) · Sthulabhadra', '12 Angas compiled'],
            ['2nd Jain Council', 'Vallabhi (512 CE) · Devardhi', 'Final text compilation'],
            ['Key Literature', 'Agamas · Kalpasutra (Bhadrabahu)', 'Tripitaka · Jataka · Buddhacharita (Skt.)'],
        ]),
    ],
    'a05-mahajanapadas-magadha': [
        T('All 16 Mahajanapadas & Their Capitals', ['Mahajanapada', 'Capital', 'Region / Note'], [
            ['Magadha', 'Rajgriha → Pataliputra', 'Bihar · Strongest empire'],
            ['Anga', 'Champa', 'East Bihar'],
            ['Vajji (Republic)', 'Vaishali', '8-clan confederacy (Lichchhavis)'],
            ['Malla (Republic)', 'Kushinagar / Pava', 'Buddha & Mahavira nirvana sites'],
            ['Kasi', 'Varanasi', 'UP · Early cultural centre'],
            ['Kosala', 'Sravasti / Ayodhya', 'UP · King Prasenajit'],
            ['Vatsa', 'Kaushambi', 'UP · King Udayana'],
            ['Chedi', 'Shuktimati', 'Bundelkhand'],
            ['Kuru / Panchala', 'Indraprastha / Ahichchhatra', 'Delhi–Haryana / West UP'],
            ['Matsya / Surasena', 'Viratanagara / Mathura', 'Rajasthan / West UP'],
            ['Avanti', 'Ujjayini / Mahishmati', 'MP · Major Magadha rival'],
            ['Gandhara / Kamboja', 'Taxila / Poonch', 'North-West frontier'],
            ['Assaka (Asmaka)', 'Potana', 'ONLY South Indian Mahajanapada (Godavari)'],
        ]),
        T('Pre-Mauryan Dynasties of Magadha', ['Dynasty', 'Key Rulers', 'Signature Achievement'], [
            ['Haryanka (544–413 BCE)', 'Bimbisara, Ajatashatru, Udayin', '1st Buddhist Council; Udayin founded Pataliputra'],
            ['Shishunaga (413–345 BCE)', 'Shishunaga, Kalasoka', 'Defeated Avanti; 2nd Buddhist Council'],
            ['Nanda (345–321 BCE)', 'Mahapadma Nanda, Dhana Nanda', '1st non-Kshatriya empire; Alexander stood at Beas'],
        ]),
    ],
    'a06-mauryan-empire': [
        T('Ashoka’s Most-Asked Major Rock Edicts', ['Edict #', 'Key Theme'], [
            ['Edict I', 'Prohibits animal slaughter & festive gatherings'],
            ['Edict II', 'Medical care for humans & animals; Chola/Chera/Pandya named'],
            ['Edict V', 'Appointment of Dhamma Mahamatras'],
            ['Edict VII', 'Religious tolerance across all sects'],
            ['Edict VIII', 'Dhamma Yatras (1st visit: Bodh Gaya)'],
            ['Edict XII', 'Respect for other sects (tolerance)'],
            ['Edict XIII', 'Kalinga War (261 BCE) remorse & shift to Dhammaghosha'],
            ['Rummindei Pillar', 'Lumbini birth site · land tax reduced to ⅛ (Bhaga)'],
        ]),
    ],
    'a07-post-mauryan': [
        T('Post-Mauryan Dynasties (Native & Central Asian)', ['Dynasty', 'Capital / Region', 'Landmark Ruler & Fact'], [
            ['Shunga (185–73 BCE)', 'Vidisha / Pataliputra', 'Pushyamitra Shunga · Patanjali (Mahabhashya)'],
            ['Satavahana', 'Pratishthana (Paithan)', 'Gautamiputra Satakarni · lead coins & land grants'],
            ['Chedi (Kalinga)', 'Kalinganagara (corr. p.63!)', 'Kharavela · Hathigumpha inscription (Prakrit)'],
            ['Indo-Greeks', 'Sakala (Sialkot)', 'Menander (Milinda Panho) · 1st gold coins'],
            ['Shakas', 'Ujjain / Nasik', 'Rudradaman I · Junagadh pure Sanskrit inscription'],
            ['Kushanas', 'Purushapura / Mathura', 'Kanishka · 78 CE Saka Era · 4th Buddhist Council'],
        ]),
    ],
    'a08-sangam-age': [
        T('Three Sangam Kingdoms (Muvendar)', ['Kingdom', 'Capital', 'Emblem', 'Chief Port', 'Famous Ruler'], [
            ['Chera', 'Vanji (Karur)', 'Bow & Arrow', 'Muziris / Tondi', 'Senguttuvan (Red Chera)'],
            ['Chola', 'Uraiyur / Puhar', 'Tiger', 'Puhar (Kaveripattinam)', 'Karikala (Kallani dam)'],
            ['Pandya', 'Madurai', 'Fish', 'Korkai (pearls)', 'Nedunjeliyan'],
        ]),
        T('The Three Sangams & Five Tinais (Eco-Zones)', ['Sangam / Tinai', 'Venue / Landscape', 'Chair / Occupation'], [
            ['1st / 2nd / 3rd Sangam', 'Madurai / Kapadapuram / Madurai', 'Agastya / Tolkappiyam / Nakkirar'],
            ['Kurinji / Mullai', 'Hills / Forests', 'Hunting & honey / Pastoralism'],
            ['Marutam / Neytal / Palai', 'Plains / Coast / Arid', 'Agriculture / Fishing & salt / Plunder'],
        ]),
    ],
    'a09-gupta-empire': [
        T('Gupta Golden Age: Navratnas, Works & Inscriptions', ['Scholar / Ruler', 'Famous Work / Inscription', 'Field / Title'], [
            ['Samudragupta', 'Prayag Prashasti (Harisena)', '“Napoleon of India” · Veena coins'],
            ['Chandragupta II', 'Mehrauli Iron Pillar · Fa-Hien visit', 'Vikramaditya · Sakari'],
            ['Kalidasa', 'Abhijnanashakuntalam, Meghaduta', 'Sanskrit drama & poetry'],
            ['Aryabhata', 'Aryabhatiya, Surya Siddhanta', 'Zero, π, Earth rotates on axis'],
            ['Varahamihira', 'Brihat Samhita, Panchasiddhantika', 'Astronomy & encyclopaedia'],
            ['Dhanvantari / Sushruta', 'Ayurveda / Sushruta Samhita', 'Medicine & Surgery'],
            ['Skandagupta', 'Bhitari & Junagadh inscriptions', 'Repelled Huna invasions'],
        ]),
    ],
    'a10-post-gupta-deccan': [
        T('Post-Gupta Powers & Chinese Travellers', ['Ruler / Traveller', 'Dynasty / Origin', 'Key Work / Event'], [
            ['Harshavardhana (606–647 CE)', 'Pushyabhuti (Kannauj)', 'Defeated by Pulakesin II on Narmada · Banabhatta wrote Harshacharita'],
            ['Pulakesin II', 'Badami Chalukya', 'Aihole Prashasti (Ravikirti) · later defeated by Narasimhavarman I'],
            ['Narasimhavarman I', 'Pallava (Kanchi)', 'Title: Vatapikonda · Mahabalipuram Rathas'],
            ['Fa-Hien (399–414 CE)', 'China (Chandragupta II)', 'Fo-Kwo-Ki · social life & Gupta peace'],
            ['Xuanzang / Hiuen Tsang (629–645)', 'China (Harsha)', 'Si-Yu-Ki · Nalanda University study'],
            ['I-Tsing (671–695 CE)', 'China (post-Harsha)', 'Monastic life & Nalanda/Vikramshila records'],
        ]),
    ],
    'a11-temple-architecture': [
        T('Famous Indian Rock-Cut Caves Compared', ['Cave Complex', 'State', 'Faith / Patron / Highlight'], [
            ['Barabar & Nagarjuni', 'Bihar', 'AJIVIKA monks (NOT Buddhist! · corr. p.55) · Ashoka & Dasharatha'],
            ['Ajanta Caves (29)', 'Maharashtra', 'Buddhist (Satavahana + Vakataka) · UNESCO 1983 murals'],
            ['Ellora Caves (34)', 'Maharashtra', 'Hindu + Buddhist + Jain · Kailasa Temple (Krishna I)'],
            ['Elephanta Caves', 'Maharashtra', 'Shaivite (Trimurti Shiva) · UNESCO 1987'],
            ['Udayagiri & Khandagiri', 'Odisha', 'Jain caves · Kharavela’s Hathigumpha'],
            ['Bhaja / Karle', 'Maharashtra', 'Hinayana Buddhist Chaitya halls'],
        ]),
    ],
    'a12-tripartite-cholas': [
        T('Imperial Cholas — Key Rulers, Titles & Local Govt', ['Ruler / Unit', 'Title / Role', 'Achievement / Note'], [
            ['Vijayalaya (c. 850 CE)', 'Founder', 'Captured Thanjavur; built Nishumbhasudini temple'],
            ['Parantaka I', 'Maduraikonda (corr. p.118!)', 'Defeated Pandyas; lost Takkolam (949) to Krishna III'],
            ['Rajaraja I', 'Mummudi Chola', 'Brihadisvara Temple, Thanjavur (UNESCO 1987)'],
            ['Rajendra I', 'Gangaikonda Chola', 'Conquered Sri Lanka/Srivijaya · Gangaikonda Cholapuram (2004)'],
            ['Ur / Sabha / Nagaram', 'Local Assemblies', 'Village / Brahmin (Uttiramerur) / Merchant council'],
        ]),
    ],
}

DIAGRAM_MAP = {
    # Polity (23/23 chapters — 23 unique dedicated diagrams!)
    'l01-making-constitution': ['polity_timeline_organs'],
    'l02-salient-features-schedules': ['polity_schedules_sources'],
    'l03-preamble-parts': ['polity_preamble'],
    'l04-union-territory-states': ['polity_union_states'],
    'l05-citizenship': ['polity_citizenship'],
    'l06-fr-equality': ['polity_fr_overview'],
    'l07-fr-freedom': ['polity_art19'],
    'l08-fr-remedies-writs': ['polity_writs'],
    'l09-dpsp-basic-structure': ['polity_dpsp'],
    'l10-duties-amendments': ['polity_amendments'],
    'l11-president-vp': ['polity_pres_vp'],
    'l12-pm-com-ag': ['polity_pm_com_ag'],
    'l13-parliament-composition': ['polity_parliament'],
    'l14-parliament-officers': ['polity_motions_state'],
    'l15-legislative-budget-committees': ['polity_budget_stages'],
    'l16-state-executive-legislature': ['polity_state_gov'],
    'l17-supreme-court': ['polity_judiciary'],
    'l18-high-courts-subordinate': ['polity_high_sub_courts'],
    'l19-panchayati-raj-municipalities': ['polity_local'],
    'l20-centre-state-relations': ['polity_federal'],
    'l21-constitutional-non-const-bodies': ['polity_bodies_acts'],
    'l22-emergency-languages': ['polity_emergencies'],
    'l23-historical-background': ['polity_historical_acts'],
    # Economics (14/14 chapters — 14 unique primary diagrams + econ_curves secondary on e05!)
    'e01-intro-systems': ['econ_intro_sectors'],
    'e02-micro-demand-supply': ['econ_demand_supply'],
    'e03-markets-goods': ['econ_markets'],
    'e04-national-income-basics': ['econ_gdp_bridge'],
    'e05-national-income-methods': ['econ_gdp_methods', 'econ_curves'],
    'e06-budget-tax-gst': ['econ_budget_inflation'],
    'e07-inflation-indices': ['econ_curves'],
    'e08-banking-part1': ['econ_banking_rbi'],
    'e09-banking-part2': ['econ_money_supply'],
    'e10-monetary-policy': ['econ_rbi_policy'],
    'e11-bop-exchange-wto': ['econ_bop_lpg'],
    'e12-poverty-unemployment': ['econ_poverty_indices'],
    'e13-basel-sebi-lpg1991': ['econ_basel_sebi'],
    'e14-planning-niti-schemes': ['econ_planning_fyp'],
    # Ancient History (12/12 chapters — 12 unique dedicated diagrams!)
    'a01-stone-age': ['hist_stone_timeline'],
    'a02-indus-valley': ['hist_ivc_map'],
    'a03-vedic-age': ['hist_vedic_structure'],
    'a04-jainism-buddhism': ['hist_buddhism_stupa'],
    'a05-mahajanapadas-magadha': ['hist_mahajanapadas'],
    'a06-mauryan-empire': ['hist_maurya_edicts'],
    'a07-post-mauryan': ['hist_post_maurya'],
    'a08-sangam-age': ['hist_sangam_tripartite'],
    'a09-gupta-empire': ['hist_gupta_post'],
    'a10-post-gupta-deccan': ['hist_deccan_post_gupta'],
    'a11-temple-architecture': ['hist_temple_styles'],
    'a12-tripartite-cholas': ['hist_chola_tripartite'],
}


def enrich_pack(filename, table_map):
    path = DEEP / filename
    data = json.loads(path.read_text(encoding='utf-8'))
    added_t = 0
    linked_d = 0
    for ch in data['chapters']:
        cid = ch['id']
        existing_caps = {t.get('caption') for t in ch.get('tables', [])}
        ch.setdefault('tables', [])
        for tbl in table_map.get(cid, []):
            if tbl['caption'] not in existing_caps:
                ch['tables'].append(tbl)
                added_t += 1
        dgs = DIAGRAM_MAP.get(cid, [])
        if dgs:
            ch['diagrams'] = dgs
            linked_d += len(dgs)
    path.write_text(json.dumps(data, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')
    zero_t = [c['id'] for c in data['chapters'] if not c.get('tables')]
    total_t = sum(len(c.get('tables', [])) for c in data['chapters'])
    print(f'{filename}: +{added_t} tables (total {total_t}), {linked_d} diagram links, chapters w/ 0 tables: {zero_t}')
    assert not zero_t, f'Chapters missing tables in {filename}: {zero_t}'


if __name__ == '__main__':
    enrich_pack('polity.json', POLITY_TABLES)
    enrich_pack('economics.json', ECONOMICS_TABLES)
    enrich_pack('ancient_history.json', ANCIENT_TABLES)

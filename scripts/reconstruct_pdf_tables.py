"""Reconstruct broken column-flattened PDF tables inside ch.fullPages[i]['tables']
and remove the leaked coaching promo page (economics.json p.121).

Operates in-place & idempotently on deep_notes/polity.json, economics.json, ancient_history.json.
Every reconstructed page keeps its non-table prose/notes cleanly in pg['lines'] and places
its exact reconstructed multi-column tables in pg['tables'].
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

def drop_page(pack_data, page_num):
    for ch in pack_data['chapters']:
        before = len(ch['fullPages'])
        ch['fullPages'] = [pg for pg in ch['fullPages'] if pg['p'] != page_num]
        if len(ch['fullPages']) < before:
            return True
    return False

def main():
    # ===== 1. POLITY =====
    pol_path = DEEP / 'polity.json'
    pol = json.loads(pol_path.read_text(encoding='utf-8'))

    set_page(pol, 2, [
        '• A Constitution lays out certain ideals that form the basis of the kind of country a nation aspires to be.',
        '• Tradition of Constitution began in: USA (in 1787).',
        '• Independence of USA: 4th July 1776.',
        '• While all democratic countries are likely to have a Constitution, it is not necessary that all countries that have a Constitution are democratic.',
        '• Democratic Government: A government in which power is held by the people and exercised through their elected representatives.',
    ], [
        T('Forms of Government (PDF p.2)', ['Form', 'Definition', 'Examples'], [
            ['Communist', 'Source or means of production controlled by government', 'China'],
            ['Oligarchic', 'A government ruled by a few', 'China, Russia'],
            ['Monarchic', 'A government by a single person (King or monarch)', 'Saudi Arabia, UK'],
            ['Totalitarian', 'Total control over lives of citizens by the ruler', 'North Korea'],
        ]),
        T('Constituent Assembly Demand Timeline (1928–1938)', ['Year', 'Milestone'], [
            ['1928', 'Early draft (Nehru Report) submitted by All Parties Conference at Lucknow, chaired by Motilal Nehru.'],
            ['1934', 'M. N. Roy first proposed the idea of a Constituent Assembly for India.'],
            ['1935', 'Indian National Congress (INC) officially demanded a Constituent Assembly.'],
            ['1938', 'Jawaharlal Nehru declared the Constitution must be framed without outside interference by an Assembly elected on adult franchise.'],
        ]),
    ])

    set_page(pol, 3, [
        '• Offers from Britain during World War II (1939–1945): August Offer (1940), Cripps Proposal (1942), Wavell Plan (1945).',
        '• Reasons for rejection of earlier offers: Congress demanded Purna Swaraj, while the British offered Dominion Status.',
        '• Mahatma Gandhi described the Cripps offer of post-war dominion status as a “post-dated cheque on a crashing bank.”',
        '• Cabinet Mission Plan (1946) had 3 British Cabinet members: Pethick-Lawrence (Chairman), Stafford Cripps, and A. V. Alexander. Accepted by both Congress and Muslim League.',
    ], [
        T('Cabinet Mission Plan — Seat Allocation (Total: 389)', ['Category', 'Seats', 'How Filled / Breakdown'], [
            ['British India (Elected)', '296', '292 from Governor’s Provinces (11) + 4 from Chief Commissioner’s Provinces (4)'],
            ['Princely States (Nominated)', '93', 'Nominated by rulers of the respective princely states'],
            ['Total Strength', '389', 'Reduced to 299 remaining after Partition / Muslim League boycott'],
        ]),
    ])

    set_page(pol, 5, [
        'Working of the Constituent Assembly & Objective Resolution:',
        '• 1st meeting: 9 Dec 1946 (211 / 207 members participated).',
        '• Dual chair: Dr. Rajendra Prasad chaired constituent body; G. V. Mavalankar chaired legislative body.',
        '• Temporary President: Dr. Sachchidananda Sinha · Elected President: Dr. Rajendra Prasad.',
        '• Vice-Presidents: V. T. Krishnamachari and H. C. Mukherjee.',
        '• Objective Resolution: Moved by Jawaharlal Nehru on 13 Dec 1946; adopted on 22 Jan 1947. Declared India an Independent Sovereign Republic with all power derived from the people.',
    ], [
        T('Interim Government of India (2 Sep 1946) — All 13 Portfolios', ['Portfolio', 'Member & Party'], [
            ['Vice-President, External Affairs & Commonwealth', 'Jawaharlal Nehru (INC)'],
            ['Home Affairs, Information & Broadcasting', 'Sardar Vallabhbhai Patel (INC)'],
            ['Agriculture and Food', 'Rajendra Prasad (INC)'],
            ['Commerce', 'Ibrahim Ismail Chundrigar (ML)'],
            ['Defence', 'Baldev Singh (INC)'],
            ['Finance', 'Liaquat Ali Khan (ML — 1st PM of Pakistan)'],
            ['Health', 'Ghazanfar Ali Khan (ML)'],
            ['Labour', 'Jagjivan Ram (INC)'],
            ['Law', 'Jogendra Nath Mandal (ML)'],
            ['Education and Arts', 'C. Rajagopalachari (INC)'],
            ['Communications, Post and Air', 'Abdur Rab Nishtar (ML)'],
            ['Industries and Supplies', 'John Mathai (INC)'],
            ['Works, Mines and Power', 'C. H. Bhabha'],
        ]),
    ])

    set_page(pol, 6, [
        '• Committees of the Constituent Assembly: 8 Major committees and 13 Minor committees (Sardar Patel — “Bismarck of India”).',
    ], [
        T('Major Committees & Sub-Committees (PDF p.6)', ['Committee', 'Chairman / Head'], [
            ['Union Powers Committee', 'Jawaharlal Nehru'],
            ['Union Constitution Committee', 'Jawaharlal Nehru'],
            ['States Committee', 'Jawaharlal Nehru'],
            ['Provincial Constitution Committee', 'Sardar Patel'],
            ['Advisory Comm. on FRs, Minorities & Tribal Areas', 'Sardar Patel'],
            ['Fundamental Rights Sub-Committee', 'J. B. Kripalani'],
            ['Minorities Sub-Committee', 'H. C. Mukherjee'],
            ['Tribal & Excluded Areas Sub-Committee', 'A. V. Thakkar'],
            ['Drafting Committee', 'Dr. B. R. Ambedkar'],
            ['Rules of Procedure Committee', 'Dr. Rajendra Prasad'],
            ['Steering Committee', 'Dr. Rajendra Prasad'],
        ]),
        T('All 13 Minor Committees of the Constituent Assembly', ['Minor Committee', 'Chairman / Head'], [
            ['Finance and Staff Committee', 'Dr. Rajendra Prasad'],
            ['Ad-hoc Committee on the National Flag', 'Dr. Rajendra Prasad'],
            ['Credentials Committee', 'Alladi Krishnaswami Ayyar'],
            ['House Committee', 'B. Pattabhi Sitaramayya'],
            ['Committee on Chief Commissioners’ Provinces', 'B. Pattabhi Sitaramayya'],
            ['Order of Business Committee', 'Dr. K. M. Munshi'],
            ['Committee on the Functions of the CA', 'G. V. Mavalankar'],
            ['Ad-hoc Committee on the Supreme Court', 'S. Varadachariar'],
            ['Ad-hoc Committee on Citizenship', 'S. Varadachariar'],
            ['Expert Comm. on Financial Provisions', 'Nalini Ranjan Sarkar'],
            ['Linguistic Provinces Commission', 'S. K. Dhar'],
            ['Special Comm. to Examine Draft Constitution', 'Jawaharlal Nehru'],
            ['Press Gallery Committee', 'Usha Nath Sen'],
        ]),
    ])

    set_page(pol, 7, [
        '• Drafting Committee set up: 29 August 1947 · 7 members · Sat for 141 days · 1st meeting: 30 Aug 1947.',
        '• Chief Draftsman: S. N. Mukherjee · Constitutional Advisor: B. N. Rau.',
    ], [
        T('7 Members of the Drafting Committee', ['Member', 'Role / Replacement'], [
            ['Dr. B. R. Ambedkar', 'Chairman (“Modern Manu”)'],
            ['K. M. Munshi', 'Member'],
            ['Muhammad Saadullah', 'Member'],
            ['Alladi Krishnaswami Ayyar', 'Member'],
            ['N. Gopalaswami Ayyangar', 'Member'],
            ['B. L. Mitter', 'Replaced by N. Madhav Rau'],
            ['D. P. Khaitan', 'Replaced by T. T. Krishnamachari'],
        ]),
        T('Three Drafts & Three Readings (1948–1949)', ['Stage', 'Date / Duration', 'Key Event'], [
            ['Draft 1', '21 Feb 1948', '1st draft published (8 months public discussion)'],
            ['Draft 2', '21 Oct 1948', 'Revised 2nd draft'],
            ['Draft 3', '4 Nov 1948', 'Dr. Ambedkar introduced final draft in CA'],
            ['1st Reading', '4–9 Nov 1948 (5 days)', 'General discussion'],
            ['2nd Reading', '15 Nov 1948–17 Oct 1949', 'Clause-by-clause (11 months 2 days)'],
            ['3rd Reading', 'Completed 26 Nov 1949', 'Motion passed & adopted'],
        ]),
        T('Key Constituent Assembly Facts & Figures', ['Particulars', 'Fact / Figure'], [
            ['Total Sessions Held', '11 sessions over 165 days'],
            ['Total Time Taken', '2 years, 11 months, 18 days'],
            ['Members Signed (24 Jan 1950)', '284 members (including 15 women)'],
            ['Budget / Cost', '₹64 lakh'],
            ['1st / 10th / 11th Session', '9–23 Dec 1946 · 6–17 Oct 1949 · 14–26 Nov 1949'],
            ['Date of Adoption', '26 Nov 1949 (Constitution Day)'],
        ]),
    ])

    set_page(pol, 13, [
        '• India has a Parliamentary form of government (borrowed from UK) with 3 organs (no strict separation of powers; USA has strict separation).',
    ], [
        T('Federal vs Unitary Features of the Indian Constitution', ['Federal Features', 'Unitary Features'], [
            ['Written Constitution', 'Single Constitution'],
            ['Supremacy of the Constitution', 'Single Citizenship'],
            ['Rigidity of the Constitution', 'Flexibility of the Constitution'],
            ['Separate State Services', 'All India Services (IAS/IPS/IFoS)'],
            ['Bicameralism', 'Emergency Provisions'],
            ['Dual Government', 'Integrated Judiciary'],
            ['Independent Judiciary', 'Appointment of Governors by Centre'],
        ]),
        T('Famous Comments on Indian Federalism', ['Description', 'Scholar'], [
            ['Quasi-Federal', 'K. C. Wheare'],
            ['Cooperative Federalism', 'Granville Austin'],
            ['Bargaining Federalism', 'Morris Jones'],
            ['Federalism with Centralising Tendency', 'Ivor Jennings'],
        ]),
    ])

    set_page(pol, 26, [
        '• Corrected two source typos from PDF p.26: Part IXA is Articles 243P–243ZG (not 234P) and Part XXII mentions authoritative text in Hindi (not Hindu).',
    ], [
        T('Complete Index of All 25 Parts (PDF p.26 Reconstructed)', ['Part', 'Articles', 'Subject'], [
            ['Part I', '1–4', 'The Union and its Territory'],
            ['Part II', '5–11', 'Citizenship'],
            ['Part III', '12–35', 'Fundamental Rights'],
            ['Part IV', '36–51', 'Directive Principles of State Policy (DPSP)'],
            ['Part IVA', '51A', 'Fundamental Duties (42nd Amend)'],
            ['Part V', '52–151', 'The Union'],
            ['Part VI', '152–237', 'The States'],
            ['Part VIII', '239–242', 'The Union Territories'],
            ['Part IX', '243–243O', 'The Panchayats'],
            ['Part IXA', '243P–243ZG', 'The Municipalities'],
            ['Part IXB', '243ZH–243ZT', 'The Co-operative Societies'],
            ['Part X', '244–244A', 'Scheduled and Tribal Areas'],
            ['Part XI', '245–263', 'Relations between Union and States'],
            ['Part XII', '264–300A', 'Finance, Property, Contracts and Suits'],
            ['Part XIII', '301–307', 'Trade, Commerce and Intercourse'],
            ['Part XIV', '308–323', 'Services under Union & States'],
            ['Part XIVA', '323A–323B', 'Tribunals'],
            ['Part XV', '324–329A', 'Elections'],
            ['Part XVI', '330–342A', 'Special Provisions for Certain Classes'],
            ['Part XVII', '343–351', 'Official Language'],
            ['Part XVIII', '352–360', 'Emergency Provisions'],
            ['Part XIX', '361–367', 'Miscellaneous'],
            ['Part XX', '368', 'Amendment of the Constitution'],
            ['Part XXI', '369–392', 'Temporary, Transitional & Special Provisions'],
            ['Part XXII', '393–395', 'Short Title, Commencement, Hindi Text & Repeals'],
        ]),
    ])

    set_page(pol, 91, [
        'Judicial Powers of the President:',
        '• Appoints CJI and judges of Supreme Court & High Courts; can seek advisory opinion (Art 143, non-binding).',
        '• Exercises pardoning powers (Art 72). Immune from criminal proceedings in office; civil cases require 2 months’ notice.',
    ], [
        T('All 15 Presidents of India (1950–Present)', ['#', 'President', 'Term', 'Key Exam Fact'], [
            ['1', 'Dr. Rajendra Prasad', '1950–1962', '1st & longest-serving President'],
            ['2', 'Dr. S. Radhakrishnan', '1962–1967', 'Served twice as VP'],
            ['3', 'Dr. Zakir Husain', '1967–1969', '1st Muslim Pres.; died in office'],
            ['4', 'V. V. Giri', '1969–1974', '1st acting Pres. later elected'],
            ['5', 'Fakhruddin Ali Ahmed', '1974–1977', 'Died in office (B. D. Jatti acting)'],
            ['6', 'Neelam Sanjiva Reddy', '1977–1982', 'Only President elected unopposed'],
            ['7', 'Giani Zail Singh', '1982–1987', '1st Sikh President (pocket veto on Post Bill)'],
            ['8', 'R. Venkataraman', '1987–1992', 'Served during coalition era'],
            ['9', 'Dr. Shankar Dayal Sharma', '1992–1997', 'Former VP'],
            ['10', 'K. R. Narayanan', '1997–2002', '1st Dalit President'],
            ['11', 'Dr. A. P. J. Abdul Kalam', '2002–2007', '“Missile Man” / People’s President'],
            ['12', 'Pratibha Patil', '2007–2012', '1st Woman President'],
            ['13', 'Pranab Mukherjee', '2012–2017', 'Former Finance Minister'],
            ['14', 'Ram Nath Kovind', '2017–2022', '2nd Dalit President'],
            ['15', 'Droupadi Murmu', '2022–Present', '1st Tribal & 2nd Woman President'],
        ]),
    ])

    set_page(pol, 92, [
        '• Article 73: Extent of executive power of the Union (co-extensive with Parliament’s law-making powers and international treaties).',
        '• Note: Corrected source typo “Voice President” → “Vice-President”.',
    ], [
        T('All 15 Vice-Presidents of India (1952–Present)', ['#', 'Vice-President', 'Term', 'Key Fact'], [
            ['1', 'Dr. S. Radhakrishnan', '1952–1962', '1st VP (2 terms)'],
            ['2', 'Dr. Zakir Husain', '1962–1967', '1st Muslim VP'],
            ['3', 'V. V. Giri', '1967–1969', 'Became 4th President'],
            ['4', 'Gopal Swarup Pathak', '1969–1974', 'Did not become President'],
            ['5', 'B. D. Jatti', '1974–1979', 'Acting President (1977)'],
            ['6', 'Mohammad Hidayatullah', '1979–1984', 'Only CJI to act as President'],
            ['7', 'R. Venkataraman', '1984–1987', 'Later 8th President'],
            ['8', 'Shankar Dayal Sharma', '1987–1992', 'Later 9th President'],
            ['9', 'K. R. Narayanan', '1992–1997', 'Later 10th President'],
            ['10', 'Krishan Kant', '1997–2002', 'Died in office'],
            ['11', 'Bhairon Singh Shekhawat', '2002–2007', 'Former CM of Rajasthan'],
            ['12', 'M. Hamid Ansari', '2007–2017', '2 terms'],
            ['13', 'M. Venkaiah Naidu', '2017–2022', '13th VP'],
            ['14', 'Jagdeep Dhankhar', '2022–2025', 'Resigned in 2025'],
            ['15', 'C. P. Radhakrishnan', '2025–Present', 'Current 15th VP (since 12 Sep 2025)'],
        ]),
    ])

    set_page(pol, 103, [
        '• RS election borrowed from South Africa; RS nomination borrowed from Ireland. Open ballot + PR via Single Transferable Vote (STV).',
        '• Present RS strength: 245 (225 States + 8 UTs [Delhi 3, Puducherry 1, J&K 4] + 12 nominated).',
        '• Art 81 (Lok Sabha): 107th Amend (12 Dec 2026) raised ceiling to 850 (815 States + 35 UTs); active contested seats remain 543. No Anglo-Indian nomination (104th Amend).',
    ], [
        T('Rajya Sabha Seats — Top States & UTs (Total Elected: 233)', ['State / UT', 'Seats', 'State / UT', 'Seats'], [
            ['Uttar Pradesh', '31', 'Assam / Punjab / Telangana', '7 each'],
            ['Maharashtra', '19', 'Jharkhand', '6'],
            ['Tamil Nadu', '18', 'Chhattisgarh / Haryana', '5 each'],
            ['West Bengal / Bihar', '16 each', 'Jammu & Kashmir (UT)', '4'],
            ['Karnataka', '12', 'Himachal / Uttarakhand / Delhi (UT)', '3 each'],
            ['AP / Gujarat / MP', '11 each', 'Goa, Manipur, Meghalaya, Mizoram', '1 each'],
            ['Odisha / Rajasthan', '10 each', 'Arunachal, Nagaland, Sikkim, Tripura', '1 each'],
            ['Kerala', '9', 'Puducherry (UT)', '1'],
        ]),
    ])

    set_page(pol, 104, [
        '• Lok Sabha green carpet = grassroots agriculture; Rajya Sabha red carpet = royalty & freedom fighters’ sacrifice.',
        '• Article 82 Delimitation Acts: 1952 (1st), 1962 (2nd), 1972 (3rd), 2002 (4th).',
    ], [
        T('Lok Sabha Seats — All 28 States & 8 UTs (543 Active Seats)', ['State / UT', 'Seats', 'State / UT', 'Seats'], [
            ['Uttar Pradesh', '80', 'Punjab', '13'],
            ['Maharashtra', '48', 'Chhattisgarh', '11'],
            ['West Bengal', '42', 'Haryana', '10'],
            ['Bihar', '40', 'Delhi (NCR)', '7'],
            ['Tamil Nadu', '39', 'J&K / Uttarakhand', '5 each'],
            ['Madhya Pradesh', '29', 'Himachal Pradesh', '4'],
            ['Karnataka', '28', 'Arunachal / Goa / Manipur / Meghalaya / Tripura', '2 each'],
            ['Gujarat', '26', 'DNH & Daman and Diu (UT)', '2'],
            ['Andhra Pradesh / Rajasthan', '25 each', 'Mizoram / Nagaland / Sikkim', '1 each'],
            ['Odisha', '21', 'Andaman & Nicobar / Chandigarh', '1 each'],
            ['Kerala', '20', 'Lakshadweep / Puducherry / Ladakh', '1 each'],
            ['Telangana', '17', 'Jharkhand / Assam', '14 each'],
        ]),
    ])

    set_page(pol, 166, [
        '• Mandatory provisions: SC/ST reservations, ≥⅓ seats for women. Voluntary: OBC reservation.',
        '• Source mnemonic: A=Assembly, B=Banana (constitute), C=Composition, D=Dalit (reservation), E=5th letter (5 yrs), F=Fail, G=Power, H=House tax, I=Income, J=Jaanch (audit), K=Kiske elections, L=LG in UTs, M=Modifications, N=Continuance, O=Bar.',
    ], [
        T('All 16 Panchayat Articles (243 to 243O)', ['Article', 'Mnemonic Cue', 'Subject'], [
            ['Art 243', 'Definitions', 'Definitions'],
            ['Art 243A', 'Assembly', 'Gram Sabha'],
            ['Art 243B', 'Banana', 'Constitution of Panchayats (3-tier)'],
            ['Art 243C', 'Composition', 'Composition of Panchayats'],
            ['Art 243D', 'Dalit', 'Reservation of seats (SC/ST/Women ≥⅓)'],
            ['Art 243E', 'E = 5th letter', 'Duration (5 years)'],
            ['Art 243F', 'Fail', 'Disqualifications for membership'],
            ['Art 243G', 'Goli khake power', 'Powers, authority & 11th Sch.'],
            ['Art 243H', 'House tax', 'Power to impose taxes'],
            ['Art 243I', 'Income', 'State Finance Commission'],
            ['Art 243J', 'Jaanch', 'Audit of accounts'],
            ['Art 243K', 'Kiske elections', 'State Election Commission'],
            ['Art 243L', 'LG in UTs', 'Application to Union Territories'],
            ['Art 243M', 'Modifications', 'Exempted Scheduled / NE areas'],
            ['Art 243N', 'Continuance', 'Continuance of existing laws'],
            ['Art 243O', 'Bar', 'Bar to court interference in elections'],
        ]),
    ])

    set_page(pol, 167, [
        '• 74th CA (1992) · Part IXA (Art 243P–243ZG) · 12th Schedule (18 items).',
        '• 1st Municipal Corp: Madras (1687–88) · Calcutta & Bombay (1726) · Mayo (1870) Financial Decentralisation · Ripon (1882) “Magna Carta / Father of Local Self-Government”.',
        '• 8 types of Urban Local Govt: Municipal Corporation, Municipality, Notified Area Committee, Cantonment Board, Township, Town Area Committee, Port Trust, Special Purpose Agency.',
    ], [
        T('Three Types of Municipalities (74th Amendment)', ['Type', 'Area', 'Elected Head', 'Admin Head', 'Example'], [
            ['1. Municipal Corporation', 'Larger urban area', 'Mayor', 'Municipal Commissioner', 'Indore, Mumbai'],
            ['2. Municipal Council', 'Smaller urban area', 'Chairman', 'Chief Officer', 'Chhindwara, Shimla'],
            ['3. Nagar Panchayat', 'Transitional area', 'Chairperson', 'Executive Officer', 'Kalyanpur'],
        ]),
    ])

    set_page(pol, 181, [
        'Election Commission of India (Art 324–329, Part XV):',
        '• Permanent & independent; est. 26 Jan 1950; EPIC Voter ID (1993). Conducts LS, RS, VS, VC, Pres. & VP elections (NOT Panchayat/Municipal).',
        '• Multi-member permanently since 1 Oct 1993 (CEC + 2 ECs). 61st Amend (1988) lowered voting age 21 → 18.',
        '• Tenure: CEC 6 yrs / 65 yrs; other ECs 6 yrs / 62 yrs (as cited in PDF). Removed like SC judge (CEC); salary = SC judge.',
    ], [
        T('Classification of Indian Bodies', ['Type', 'Basis', 'Examples'], [
            ['Constitutional Body', 'Mentioned under an Article in Constitution', 'ECI (324), UPSC (315), CAG (148), FC (280)'],
            ['Statutory Body', 'Created by an Act of Parliament / Law', 'SEBI, NHRC, CVC, Lokpal, RBI'],
            ['Executive / Non-Statutory', 'Created by executive resolution / proposal', 'NITI Aayog, Law Commission'],
        ]),
    ])

    pol_path.write_text(json.dumps(pol, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')
    print('polity.json: reconstructed 13 major pages!')

    # ===== 2. ECONOMICS =====
    econ_path = DEEP / 'economics.json'
    econ = json.loads(econ_path.read_text(encoding='utf-8'))
    dropped = drop_page(econ, 121)
    print('economics.json: dropped leaked promo p.121?', dropped)

    set_page(econ, 2, [
        '• Economics studies how people, businesses, and governments use limited resources to produce, distribute, and consume goods and services.',
        '• Scarcity definition (Lionel Robbins): human behaviour as a relationship between limited resources and unlimited wants.',
        '• “Animal spirits” — coined by J. M. Keynes; referenced by Robert J. Shiller & Manmohan Singh.',
    ], [
        T('Microeconomics vs Macroeconomics (PDF p.2)', ['Aspect', 'Microeconomics', 'Macroeconomics'], [
            ['Definition', 'Individual consumers, firms & markets', 'Economy as a whole'],
            ['Approach', 'Bottom-up', 'Top-down'],
            ['Focus Area', 'Demand, supply, firm pricing', 'Aggregate demand/supply, inflation, GDP'],
            ['Scope', 'Small-scale / specific sector', 'Large-scale / entire economy'],
            ['Father / Key Book', 'Adam Smith (Wealth of Nations); Alfred Marshall (Principles)', 'J. M. Keynes (General Theory, 1936)'],
            ['Examples', 'Product price, consumer choice, market competition', 'GDP, CPI, fiscal policy, unemployment'],
        ]),
    ])

    set_page(econ, 3, [
        '• Adam Smith (Father of Microeconomics, Wealth of Nations 1776): Invisible Hand, Market Economy, Laissez-faire.',
        '• Karl Marx (Radical socialism): Das Kapital & The Communist Manifesto.',
        '• Spillover Effect: macroeconomic shock in one region affects others (e.g., 1929 Great Depression).',
    ], [
        T('Three Economic Systems Compared (PDF p.3)', ['Criterion', 'Capitalist', 'Socialist (Command)', 'Mixed (India)'], [
            ['Ownership', 'Private ownership', 'Public / State', 'Public + Private'],
            ['Motive', 'Profit', 'Social welfare', 'Profit + Social welfare'],
            ['Government Role', 'Minimal (Demand–Supply)', 'Complete involvement', 'Limited / Regulatory'],
            ['Income Distribution', 'Unequal (High inequality)', 'Equal (theoretically)', 'Less unequal'],
            ['Economic Freedom', 'Complete', 'Lack of freedom', 'Limited freedom'],
            ['Example', 'USA', 'USSR, North Korea', 'India'],
        ]),
    ])

    set_page(econ, 63, [
        '• Producer Price Index (PPI): seller / factory-gate perspective (leading indicator before taxes & distribution).',
        '• MPFA (Feb 2015): RBI mandate for CPI Combined inflation target of 4% ± 2%.',
        '• Core Inflation = Headline Inflation − Volatile Inflation (food & energy).',
        '• IIP (Index of Industrial Production): measures volume growth (Mining, Manufacturing, Electricity) · NSO (MoSPI) · Base year: 2022–23.',
    ], [
        T('Four Types of CPI in India (Updated 2026 Base)', ['CPI Type', 'Target Group', 'Published By', 'Base Year'], [
            ['CPI – IW', 'Industrial Workers', 'Labour Bureau (Min. of Labour)', '2016'],
            ['CPI – AL', 'Agricultural Labourers', 'Labour Bureau (Min. of Labour)', '1986–87 (rev. 2019)'],
            ['CPI – RL', 'Rural Labourers', 'Labour Bureau (Min. of Labour)', '1986–87 (rev. 2019)'],
            ['CPI (Combined)', 'Rural + Urban (RBI target)', 'NSO (MoSPI)', '2024 (old: 2012)'],
        ]),
    ])

    set_page(econ, 91, [
        '• Monetary policy controls money supply using Quantitative (affects bank assets/liabilities) and Qualitative tools.',
        '• NDTL (Net Demand & Time Liabilities) = Demand (SA/CA) + Time (FD/RD) deposits held with public/other banks minus deposits kept with other banks.',
    ], [
        T('Commercial Bank Balance Sheet Structure', ['Liabilities (Deposits)', 'Assets (Loans & Reserves)'], [
            ['Demand Deposits: Savings (SA) & Current (CA)', 'Loans & Advances granted by bank'],
            ['Time / Term Deposits: FDs & RDs', 'Government Securities (G-Secs) & Investments'],
        ]),
        T('CRR vs SLR (Mandatory Reserves from NDTL)', ['Reserve', 'Where Kept', 'Form Allowed', 'Earns Interest?'], [
            ['CRR (3.00%)', 'With RBI', 'Pure Cash ONLY', 'NO (₹0 interest)'],
            ['SLR (18.00%)', 'With the bank itself', 'Cash, Gold, or G-Secs', 'YES (govt bond yield)'],
        ]),
    ])

    set_page(econ, 94, [
        '• Collateral: guarantee asset pledged against a loan. MSF allows scheduled commercial banks overnight emergency borrowing up to 2% of NDTL using SLR G-Secs.',
        '• Penal interest for CRR/SLR shortfall: Bank Rate + 3% (Day 1), Bank Rate + 5% (subsequent days).',
        '• Call Money Market: 1-day interbank (2–14d = Notice Money; >14d = Term Money).',
        '• DEC 2026 MPC (64th, 4 Dec 2026): Repo = 6.00%, SDF = 5.75%, MSF & Bank Rate = 6.25% (calibrated tightening).',
        '• MCLR (introduced Apr 2016): Marginal Cost of Funds Based Lending Rate — floor lending rate.',
    ], [
        T('RBI Monetary Policy Actions: Inflation vs Deflation', ['Situation', 'RBI Action', 'Effect on Money Supply', 'Policy Name'], [
            ['During Inflation', 'RAISE CRR, SLR, Repo, SDF, Bank Rate', 'Decreases money supply', 'Contractionary / Tight / Dear / Hawkish'],
            ['During Deflation', 'LOWER CRR, SLR, Repo, SDF, Bank Rate', 'Increases money supply', 'Expansionary / Easy / Dovish'],
        ]),
    ])

    set_page(econ, 100, [
        '• Current Account records: (1) Visible goods (BoT), (2) Invisible services (IT, shipping, banking), (3) Unilateral transfers (remittances, aid, grants).',
        '• Global ranking: India is #1 remittance recipient worldwide (Mexico #2).',
        '• Capital Account records FDI (long-term ≥10% equity; e.g., Walmart–Flipkart; Tata–JLR OFDI $2.3B in 2008) & FPI.',
    ], [
        T('Top 5 Remittance Source Countries to India (PDF p.100)', ['Rank', 'Source Country', 'Share (%)'], [
            ['1', 'United States of America (USA)', '27.70%'],
            ['2', 'United Arab Emirates (UAE)', '19.20%'],
            ['3', 'United Kingdom (UK)', '10.80%'],
            ['4', 'Saudi Arabia', '6.70%'],
            ['5', 'Singapore', '6.60%'],
        ]),
    ])

    set_page(econ, 143, [
        '• Pokhran-II nuclear tests (1998) drew US/Japan/Western sanctions halting non-humanitarian aid & loans temporarily.',
    ], [
        T('10th, 11th & 12th Five-Year Plans Compared', ['Plan', 'Period', 'Leadership', 'Target / Actual', 'Main Objective / Schemes'], [
            ['10th FYP', '2002–2007', 'Vajpayee / Manmohan', '8% / 7.6%', 'NHM, Jute Tech Mission, Micro Irrigation'],
            ['11th FYP', '2007–2012', 'Dr. Manmohan Singh', '9% / 8%', 'Faster & more inclusive growth (2008 crisis hit)'],
            ['12th FYP', '2012–2017', 'Dr. Manmohan Singh', '8% / (Last FYP)', 'Faster, more inclusive & sustainable growth'],
        ]),
    ])

    econ_path.write_text(json.dumps(econ, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')
    print('economics.json: reconstructed 7 pages + dropped promo p.121!')

    # ===== 3. ANCIENT HISTORY =====
    hist_path = DEEP / 'ancient_history.json'
    hist = json.loads(hist_path.read_text(encoding='utf-8'))

    set_page(hist, 18, [
        '• IVC Pottery: Ochre Coloured, Black-and-Red Ware, Painted Grey Ware; Hakra ware (Early Harappan, Cholistan); Cord-impressed grey (Burzahom).',
        '• Decline theories: Climate change, deforestation, excessive floods, river shifts/drying, foreign invasion.',
    ], [
        T('Major IVC Sites, Rivers & Characteristic Features (PDF p.18)', ['Site & Discoverer', 'River', 'Characteristic Features'], [
            ['Harappa (1921 · Dayaram Sahni)', 'Ravi', 'Six granaries in a row (Punjab, Pakistan)'],
            ['Mohenjo-daro (1922 · R. D. Banerjee)', 'Indus', 'Great Bath, Great Granary, Protoshiva, Dancing Girl, Bearded Man'],
            ['Chanhudaro (Sindh)', 'Indus', 'ONLY city without a citadel'],
            ['Lothal (Gujarat · S. R. Rao)', 'Bhogava', 'Ancient port / dockyard, fire altar, double burial'],
            ['Kalibangan (Rajasthan)', 'Ghaggar', '7 fire altars, black bangles, ploughed fields'],
            ['Rakhigarhi (Haryana)', 'Ghaggar', 'Largest IVC site, terracotta wheel & toys'],
        ]),
    ])

    set_page(hist, 25, [
        '• Atharva Veda Upanishads: Mundaka (Satyameva Jayate — longer than Mandukya), Maha Upanishad Ch.6 (Vasudhaiva Kutumbakam), Mandukya.',
        '• Early Vedic (Rig Veda) mentions Himvanta (Himalayas), Hindu Kush, and Sapta Sindhu (7 rivers).',
    ], [
        T('Six Orthodox Schools of Indian Philosophy', ['School', 'Core Focus', 'Propounded By'], [
            ['Samkhya (oldest)', 'Purusha & Prakriti dualism', 'Kapila'],
            ['Nyaya', 'Logic, reasoning & scientific method', 'Gautama'],
            ['Vaisheshika', 'Atomism / Physics', 'Kanada'],
            ['Yoga', 'Body & mind synchronisation', 'Patanjali'],
            ['Purva Mimansa', 'Karma-Kanda / Vedic rituals', 'Jaimini'],
            ['Uttara Mimansa (Vedanta)', 'Philosophical culmination', 'Badarayana'],
        ]),
        T('Six Vedangas (Limbs of the Vedas)', ['Vedanga', 'Study Of'], [
            ['1. Siksha', 'Phonetics'],
            ['2. Kalpa', 'Rituals & Practices'],
            ['3. Vyakarana', 'Grammar'],
            ['4. Nirukta', 'Etymology'],
            ['5. Jyotisha', 'Astronomy / Light'],
            ['6. Chhanda', 'Poetic metre'],
        ]),
        T('Sapta Sindhu — Rigvedic vs Modern River Names', ['Modern Name', 'Rigvedic Name'], [
            ['Indus', 'Sindhu'],
            ['Jhelum', 'Vitasta'],
            ['Chenab', 'Askini (Asikni)'],
            ['Ravi', 'Parushni'],
            ['Beas', 'Vipasha'],
            ['Sutlej', 'Shutudri'],
            ['Saraswati', 'Sacred / Naditarna (50+ mentions)'],
        ]),
    ])

    set_page(hist, 27, [
        '• Rigvedic religion: Naturalistic polytheism; NO idols, NO animal worship; sacrificial prayers.',
        '• Later Vedic (1000–600 BCE): Expansion from Punjab → Western UP (Kuru–Panchala) → Eastern UP using Iron (Krishna/Shyam Ayas) + horses.',
        '• Ganga mentioned 1×, Yamuna 3×, Saraswati 50+× in Rigveda. Crops: Vrihi (rice), Godhuma (wheat), Yava (barley), Dhanya (grains).',
    ], [
        T('Key Rigvedic Deities & Roles (PDF p.27)', ['Deity', 'God / Goddess Of'], [
            ['Indra', 'Purandara (destroyer of forts); lord of rain/war'],
            ['Prithvi', 'Earth'],
            ['Agni', 'Fire — intermediary between humans & gods'],
            ['Soma', 'Lord of plants & sacred drink'],
            ['Vayu', 'Wind'],
            ['Rudra', 'Protector of cattle / storm'],
            ['Aditi', 'Mother of Indra'],
            ['Savitri', 'Solar deity — Gayatri Mantra dedicated to her'],
            ['Sinivali', 'Goddess of fertility'],
            ['Raka', 'Goddess of prosperity / full moon'],
        ]),
        T('Three Political Yajnas', ['Yajna', 'Purpose'], [
            ['Rajsuya Yajna', 'Coronation of the king'],
            ['Vajpeya Yajna', '“Drink of Strength” (chariot race, after Rajsuya)'],
            ['Ashwamedha Yajna', 'Territorial expansion (horse sacrifice)'],
        ]),
    ])

    set_page(hist, 29, [], [
        T('Early Vedic vs Later Vedic Period (PDF p.29)', ['Early Vedic (1500–1000 BCE)', 'Later Vedic (1000–600 BCE)'], [
            ['Tribal kinship', 'Territorial polity'],
            ['Pastoral community', 'Settled agriculturists'],
            ['Better status of women', 'Status of women deteriorated'],
            ['Varna based on profession (flexible)', 'Varna hereditary & rigid'],
            ['No idol worship', 'Idol worship began'],
            ['Rigveda compiled', 'Samaveda, Yajurveda & Atharvaveda compiled'],
        ]),
    ])

    set_page(hist, 34, [
        '• Shwetambaras (white-clad, Magadha, Sthulabhadra) adopted liberal rules after the famine split vs Digambaras (sky-clad, Bhadrabahu).',
        '• Key Jain books: Bhagavati Sutra (lists 16 Mahajanapadas), Tattvartha Sutra, Agamas, Kalpa Sutra, Parishishtaparvan, Mahapurana, Uttaradhyayana Sutra (in Prakrit).',
        '• Iconic statues: Statue of Ahimsa (Rishabhdev, 108 ft, Mangi Tungi, Nashik) · Gommateshwara Bahubali (57 ft, Shravanabelagola; Mahamastakabhisheka every 12 yrs).',
    ], [
        T('First & Second Jain Councils', ['Council', 'Year', 'Place', 'Chair / Key Result'], [
            ['1st Jain Council', 'c. 298 BCE', 'Pataliputra', 'Sthulabhadra · 12 Angas compiled (Bhadrabahu boycotted)'],
            ['2nd Jain Council', '512 CE', 'Valabhi (Gujarat)', 'Devardhi · Final compilation of Jain canon'],
        ]),
        T('Major Jain Monuments & Locations (PDF p.34)', ['Monument / Cave', 'Location / Patron'], [
            ['Hathigumpha Caves', 'Odisha (King Kharavela)'],
            ['Udayagiri & Khandagiri Caves', 'Odisha'],
            ['Dilwara Jain Temple', 'Mt. Abu, Rajasthan'],
            ['Statue of Gommateshwara / Bahubali', 'Shravanabelagola, Karnataka'],
            ['Ellora Caves (Jain group)', 'Maharashtra'],
            ['Khajuraho Jain Temples', 'Madhya Pradesh'],
        ]),
    ])

    set_page(hist, 44, [
        '• Rise factors: Iron tools, urbanisation, trade routes, decline of tribal polity, armies, Varna stratification, fertile Ganga plains.',
        '• Vajji was an 8-clan republic (Jnatrika, Videha, Lichchhavi). Early leader Kasi → Kosala → finally Magadha rose supreme.',
    ], [
        T('All 16 Mahajanapadas, Capitals & Rivers (PDF p.44)', ['#', 'Mahajanapada', 'Capital', 'River / Basin'], [
            ['1', 'Anga', 'Champa', 'Ganga'],
            ['2', 'Magadha', 'Rajgriha / Pataliputra', 'Ganga & Son'],
            ['3', 'Kasi', 'Varanasi', 'Ganga'],
            ['4', 'Vatsa', 'Kaushambi', 'Yamuna'],
            ['5', 'Kosala', 'Sravasti / Ayodhya', 'Sarayu'],
            ['6', 'Surasena', 'Mathura', 'Yamuna'],
            ['7', 'Panchala', 'Ahichchhatra / Kampilya', 'Ganga'],
            ['8', 'Kuru', 'Indraprastha', 'Yamuna'],
            ['9', 'Matsya', 'Viratanagara', 'Chambal / Yamuna'],
            ['10', 'Chedi (Chetiya)', 'Shuktimati (Banda)', 'Ken & Betwa'],
            ['11', 'Avanti', 'Ujjain (N) / Mahishmati (S)', 'Shipra & Narmada'],
            ['12', 'Gandhara', 'Taxila', 'Indus'],
            ['13', 'Kamboja', 'Pooncha', 'Poonch / Jhelum'],
            ['14', 'Asmaka (Assaka)', 'Potana / Paithan', 'Godavari (ONLY South)'],
            ['15', 'Vajji (Republic)', 'Vaishali', 'Gandak'],
            ['16', 'Malla (Republic)', 'Kushinara / Pava', 'Hiranyavati / Gandak'],
        ]),
    ])

    set_page(hist, 56, [
        '• Megasthenes (Indica): Municipal & Army each had 6 committees × 5 members. Kautilya’s Saptanga Theory: 7 limbs (King, Ministers, Territory, Forts, Treasury, Military, Allies).',
        '• Megasthenes’ 7 social classes (PCS TWO C): Philosophers, Cultivators, Shepherds/Hunters, Traders, Warriors, Overseers (spies), Councillors.',
    ], [
        T('Five Mauryan Provinces & Capitals', ['Province', 'Region', 'Capital'], [
            ['Prachyapatha', 'East', 'Tosali'],
            ['Avantipatha', 'West', 'Ujjain'],
            ['Uttarapatha', 'North', 'Taxila'],
            ['Dakshinapatha', 'South', 'Suvarnagiri'],
            ['Prachi', 'UP + Bihar (Centre)', 'Pataliputra'],
        ]),
        T('Key Mauryan Officers (PDF p.56)', ['Officer', 'Responsibility'], [
            ['Sannidhata', 'Chief Treasury Officer (CTO)'],
            ['Samaharta', 'Collector-General of Revenue'],
            ['Gopa', 'Accounts officer'],
            ['Akshapatalik', 'Accountant-General / Audit'],
            ['Nagaraka', 'City administration'],
            ['Sitadhyaksha', 'Superintendent of Agriculture'],
            ['Samsthadhyaksha', 'Markets'],
            ['Navadhyaksha', 'Ships / Navigation'],
            ['Ashwadhyaksha', 'Cavalry'],
            ['Shulkadhyaksha', 'Toll taxes'],
            ['Dhamma Mahamatta', 'Created by Ashoka to spread Dhamma'],
        ]),
    ])

    set_page(hist, 62, [
        '• Satavahana/Ikshvaku art: Amaravati & Nagarjunakonda stupas (white limestone). Symbolic Hinayana phase vs anthropomorphic Mahayana phase (Mathura/Gandhara).',
        '• Chedi Dynasty (Kalinga): King Kharavela · Hathigumpha inscription at Udayagiri–Khandagiri hills (Bhubaneswar, Odisha) · Capital: Kalinganagara.',
    ], [
        T('Five Symbols of Buddha’s Life & Terms (PDF p.62)', ['Symbol', 'Major Event & Place', 'Buddhist Term'], [
            ['Lotus and Bull', 'Birth (Lumbini)', 'Janma'],
            ['Horse', 'Great Departure (Renunciation)', 'Mahabhinishkramana'],
            ['Bodhi Tree (Peepal)', 'Enlightenment (Bodh Gaya)', 'Sambodhi / Nirvana'],
            ['Wheel (Dharmachakra)', 'First Sermon (Sarnath)', 'Dharmachakrapravartana'],
            ['Stupa / Footprints', 'Death (Kushinagar)', 'Mahaparinirvana'],
        ]),
    ])

    set_page(hist, 71, [
        '• Sangam Age (3rd c. BCE – 3rd c. CE): Tamil assemblies (Muchchangam) patronised by Pandyas south of Krishna–Tungabhadra.',
        '• Literature in Tamil: Melkannakku (18 narrative: Ettuthokai 8 anthologies, Pattupattu 10 long songs) & Kilkanakku (18 didactic: Tirukkural, Naladiyar). Tolkappiyam (2nd Sangam, grammar).',
        '• Panini’s Ashtadhyayi (~400 BCE): oldest treatise on Sanskrit grammar.',
    ], [
        T('The Three Sangams (PDF p.71)', ['Sangam', 'Place', 'Chairman'], [
            ['1st Sangam', 'Madurai', 'Rishi Agastya (no texts survive)'],
            ['2nd Sangam', 'Kapadapuram', 'Tolkappiyar (Tolkappiyam survives)'],
            ['3rd Sangam', 'Madurai', 'Nakkirar'],
        ]),
    ])

    set_page(hist, 73, [
        '• Cheras (Kerala/TN): Capital Vanji/Karur · Ports Muziris & Tondi · Emblem Bow & Arrow · Greatest Senguttuvan (Red Chera, Pattini/Kannagi cult) · Pugalur inscr.',
        '• Cholas (Cholamandalam): Capitals Puhar (Kaveripattinam port) & Uraiyur · Emblem Tiger · Earliest Elara · Greatest Karikala (Battle of Venni).',
        '• Pandyas (TN): Capital Madurai (Vaigai river) · Port Korkai (pearls, Roman trade) · Emblem Fish.',
    ], [
        T('Sangam Social Classes & Tamil Terms', ['Social Class', 'Tamil Term'], [
            ['Ruling class', 'Arasar'],
            ['Traders / Merchants', 'Vaisiyar'],
            ['Rich landlords', 'Vellalar'],
            ['Ordinary ploughmen', 'Uzhavar'],
            ['Landless labourers / slaves', 'Kadaisiyar / Adimai'],
        ]),
    ])

    set_page(hist, 78, [
        '• Samudragupta (“Napoleon of India”, V. A. Smith): undefeated; titles Param Bhagavata, Kaviraja, Sarva-raj-ochchhetta, Anukampavan; Veena coins.',
        '• Chandragupta II (380–415 CE): took power after defeating Ramagupta & Shakas.',
    ], [
        T('Allahabad Pillar Inscription — 3 Rulers Compared', ['Ruler', 'Language', 'Script', 'Main Subject'], [
            ['1. Ashoka', 'Prakrit', 'Brahmi', '6 Pillar Edicts, Sangha unity, Queen Karuvaki donations'],
            ['2. Samudragupta', 'Sanskrit (Champu)', 'Gupta Brahmi', 'Prayag Prashasti (eulogy by Harisena)'],
            ['3. Jahangir', 'Persian', 'Nastaliq', '1605 CE coronation & Timur–Akbar lineage'],
        ]),
    ])

    set_page(hist, 80, [
        '• Kumaragupta I: son of Chandragupta II; faced Huna attacks; founded Nalanda University (later destroyed by Bakhtiyar Khilji). (Note: Mehrauli Iron Pillar is generally attributed to Chandragupta II.)',
    ], [
        T('Nine Gems (Navratnas) of Vikramaditya’s Court', ['Navratna', 'Expertise / Position'], [
            ['Amarasimha', 'Lexicographer / Dictionary compiler'],
            ['Dhanvantari', 'Physician (Ayurveda)'],
            ['Ghatakarpara', 'Poet'],
            ['Kalidasa', 'Poet & Dramatist (“Shakespeare of India”)'],
            ['Shanku', 'Architect'],
            ['Varahamihira', 'Astronomer'],
            ['Vararuchi', 'Grammarian & Sanskrit scholar'],
            ['Vetala Bhatta', 'Scholar & theologian'],
            ['Kshapanaka', 'Astrologer'],
        ]),
        T('Key Gupta Authors & Works (PDF p.80)', ['Author', 'Major Works'], [
            ['Kalidasa', 'Abhijnanashakuntalam, Malavikagnimitram, Raghuvamsham, Meghadutam, Kumarasambhavam, Ritusamhara'],
            ['Vetala Bhatta', 'Niti Pradipa, Mantrashastra'],
            ['Vishakhadatta', 'Mudrarakshasa (Chandragupta Maurya), Devichandraguptam'],
            ['Aryabhata', 'Aryabhatiya, Surya Siddhanta'],
            ['Varahamihira', 'Panchasiddhantika, Brihat Samhita'],
            ['Amarasimha', 'Amarakosha'],
            ['Shudraka', 'Mrichchhakatika (“Little Clay Cart”)'],
        ]),
    ])

    set_page(hist, 120, [
        '• Chola village elections used Kudavolai (lottery) per Uttiramerur inscriptions; committee tenure = 3 years; land ownership mandatory.',
        '• Taxes: Vetti (forced labour) & Kadamai (land revenue).',
        '• Nataraja (Ananda Tandava inside Prabhamandala): Upper right hand Damaru (creation) · Upper left hand Agni (destruction/transformation).',
    ], [
        T('Chola Land Grant Categories (PDF p.120)', ['Term', 'Meaning'], [
            ['Brahmadeya', 'Land donated to Brahmans'],
            ['Vellanvagi', 'Land donated to non-Brahmans / peasants'],
            ['Devadana', 'Land donated to temples'],
            ['Pallichchhadam', 'Land donated to Jain community'],
            ['Shalabhoga', 'Land donated for school maintenance'],
        ]),
    ])

    hist_path.write_text(json.dumps(hist, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')
    print('ancient_history.json: reconstructed 13 major pages!')

if __name__ == '__main__':
    main()

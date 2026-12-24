"""Compile all 23 lectures of Polity Complete English Notes.pdf into deep_notes/polity.json
and generate 10 new high-yield Polity active-recall lessons (IDs 661-670)."""
import json
import re
from pathlib import Path

PAGES_PATH = Path('/home/antigravity/recall-pwa/cache/polity_pdf/pages.json')
OUT_NOTES = Path('/home/antigravity/recall-pwa/deep_notes/polity.json')
OUT_LESSONS = Path('/home/antigravity/recall-pwa/deep_notes/polity_extra_lessons.json')

WATERMARK_RE = re.compile(
    r'^(?:TsuNami|PARMAR[’\'`]?S?\s+TOPPERS\s+BATCH.*|By-\s*PARMAR\s+SIR|PARMAR\s*SIR|'
    r'Parmar[\s_]*SSC|Parmar[\s_]*Academy|\+?91\s*7068824945|[\s•·_]+)$',
    re.I
)

# Inline factual fixes applied directly to extracted PDF text (pre-Dec 2026 -> Dec 2026!)
TEXT_PATCHES = [
    (21, 'added the words Socialist and Secular.',
     'added the words Socialist, Secular, and Integrity (three words).'),
    (84, 'Union Territories of Delhi and Puducherry).',
     'Union Territories of Delhi, Puducherry, and Jammu & Kashmir — J&K added by the 107th Constitutional Amendment Act, 2026, effective 12 Dec 2026).'),
    (89, 'e.g. Jagdeep Dhankhar.',
     'e.g. Jagdeep Dhankhar (resigned July 2025; succeeded by C. P. Radhakrishnan as 15th Vice-President on 12 September 2025).'),
    (103, 'Total Seats: 550',
     'Maximum Ceiling: 850 under 107th Amendment Act, 2026 (raised from 550 on 12 Dec 2026; 2024 election contested on 543 seats)'),
    (103, '530 from states',
     '815 cap from states (was 530 before Dec 2026)'),
    (103, '20 from Union Territories',
     '35 cap from Union Territories (was 20 before Dec 2026)'),
    (103, '28 states + 2 UTs (Delhi & Puducherry)',
     '28 states + 3 UTs (Delhi 3, Puducherry 1, Jammu & Kashmir 4 = 8 UT seats + 225 State seats + 12 nominated = 245)'),
    (105, '84th CA (2001): Freeze on Delimitation Commission extended till 2026.',
     '84th CA (2001): Freeze extended till 2026.  [2026 UPDATE] 107th CA (2026, effective 12 Dec 2026): Extended inter-state seat freeze on 1971 Census until 2051; +50% seats at first delimitation; Women’s Quota (Art 334A) triggers after first delimitation.'),
    (133, 'not less than 60 and not more than 500 members',
     'not less than 60 and not more than 650 members (raised from 500 by the 107th Amendment Act, 2026, effective 12 Dec 2026)'),
    (142, 'Present strength: 1 Chief Justice + 33 Judges = 34 Judges (Maximum sanctioned strength: 34)',
     'Present strength: 1 Chief Justice + 37 Judges = 38 Judges (raised from 34 by Supreme Court [Number of Judges] Amendment Act, 2026; full 38 attained 22 Dec 2026)'),
    (146, '53rd Chief Justice of India: Justice Surya Kant.',
     '53rd & Current Chief Justice of India: Justice Surya Kant (sworn in 24 November 2025).'),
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
        if re.search(r'7068824945|PARMAR[’\'`]?S TOPPERS BATCH|Parmar_SSC|Parmar_Academy', l, re.I):
            l = re.sub(r'(?:PARMAR[’\'`]?S TOPPERS BATCH GK/GS 5\.O|By-\s*PARMAR SIR|Parmar[\s_]*SSC|Parmar[\s_]*Academy|\+?91\s*7068824945|TsuNami)', '', l, flags=re.I).strip()
            if not l or len(l) < 2:
                continue
        if l.lower() in ('tsunami', 'by- sir', '_ssc', '_academy', 'ssc', 'academy', 'by-'):
            continue
        out.append(l)
    # Gently merge mid-sentence broken lines while preserving bullets/headings/articles
    merged = []
    for l in out:
        is_new = bool(re.match(r'^([•▸◦◆\-–*]|\d{1,2}[\.\)]|Article[\s-]*\d+|Part\s+[IVX]+|Schedule\s+\d+|Note\s*:|Trick\s*:|\([a-z0-9ivx]+\)|Q\d)', l, re.I))
        if (merged and not is_new and len(merged[-1]) > 25
            and not re.search(r'[.:?!;]$', merged[-1])
            and (l[0].islower() or l[0] in '([' or merged[-1].endswith((',', 'and', 'or', 'of', 'the', 'to', 'in', 'by', 'for', 'with', 'as', 'is', 'are', 'was', 'were', 'a', 'an', '–', '—')))):
            merged[-1] += ' ' + l
        else:
            merged.append(l)
    return merged

# Lecture metadata (23 complete lectures matching P002–P215)
LECTURES = [
    {
        'id': 'l01-making-constitution', 'num': '01', 'pages': (2, 10),
        'title': 'Making of the Constituent Assembly',
        'tag': 'Lecture 01 · Foundation',
        'summary': 'How India drafted its Constitution under the 1946 Cabinet Mission Plan — from August Offer (1940) and Cripps Mission (1942) through Interim Government portfolios, Drafting Committee, 15 women members, and adoption (26 Nov 1949) vs commencement (26 Jan 1950).',
        'mnemonic': 'Offers order: A-C-W-C (August 1940 → Cripps 1942 → Wavell 1945 → Cabinet Mission 1946). Two 26s: 26 Nov 1949 Adopted, 26 Jan 1950 Enforced.',
        'traps': [
            'Only the Cabinet Mission Plan (1946) was accepted by both Congress and Muslim League — its 3 members were Pethick-Lawrence (Chair), Stafford Cripps, and A.V. Alexander.',
            'Total time to frame the Constitution: 2 years, 11 months, 18 days. Drafting Committee had 7 members (B.R. Ambedkar Chair; B.N. Rau was Constitutional Adviser, NOT a committee member).',
            'Constituent Assembly included 15 women members (e.g. Sarojini Naidu, Rajkumari Amrit Kaur, Hansa Mehta, Sucheta Kripalani, Vijayalakshmi Pandit, Dakshayani Velayudhan).'
        ],
        'tables': [{
            'caption': 'Key Constituent Assembly Milestones',
            'headers': ['Date', 'Event / Significance'],
            'rows': [
                ['9 Dec 1946', 'First sitting; Sachchidananda Sinha (temporary Chair)'],
                ['11 Dec 1946', 'Dr. Rajendra Prasad elected permanent President'],
                ['13 Dec 1946', 'Nehru moved Objectives Resolution'],
                ['22 Jul 1947', 'National Flag adopted (designed by Pingali Venkayya)'],
                ['29 Aug 1947', 'Drafting Committee formed (7 members, Ambedkar Chair)'],
                ['26 Nov 1949', 'Constitution adopted (Constitution Day / Samvidhan Diwas)'],
                ['24 Jan 1950', 'Final signing (284 members); National Anthem & Song adopted; Prasad first President'],
                ['26 Jan 1950', 'Fully enforced — Republic Day (honours 1930 Purna Swaraj Day)']
            ]
        }],
        'checks': [
            {'q': 'Who served as the Constitutional Adviser to the Constituent Assembly (and was NOT a member of the 7-member Drafting Committee)?',
             'opts': ['B. R. Ambedkar', 'B. N. Rau', 'K. M. Munshi', 'Alladi Krishnaswami Aiyar'], 'ans': 1,
             'why': 'Sir B. N. Rau prepared the initial draft as Constitutional Adviser. Ambedkar, Munshi, and Aiyar were members of the 7-member Drafting Committee.'},
            {'q': 'Which British proposal actually led to the formation of the Constituent Assembly in 1946?',
             'opts': ['August Offer (1940)', 'Cripps Mission (1942)', 'Wavell Plan (1945)', 'Cabinet Mission Plan (1946)'], 'ans': 3,
             'why': 'The Cabinet Mission Plan (Pethick-Lawrence, Stafford Cripps, A.V. Alexander) was accepted by both Congress and Muslim League and set the 389-seat indirect-election formula.'}
        ]
    },
    {
        'id': 'l02-salient-features-schedules', 'num': '02', 'pages': (12, 18),
        'title': 'Salient Features, Sources & 12 Schedules',
        'tag': 'Lecture 02 · High Yield',
        'summary': 'Federal vs unitary features of India’s Constitution, borrowed provisions from 10+ countries, and all 12 Schedules with Union/State/Concurrent List subject counts.',
        'mnemonic': 'TEARS OF OLD PM: 1-Territories, 2-Emoluments, 3-Affirmations/Oaths, 4-Rajya Sabha, 5-Scheduled Areas, 6-Other Tribal (AMTM), 7-Federal Lists, 8-Official Languages, 9-Land Reforms, 10-Defection, 11-Panchayats, 12-Municipalities.',
        'traps': [
            'Sixth Schedule covers ONLY 4 states: Assam, Meghalaya, Tripura, Mizoram (AMTM) — NOT Manipur!',
            '42nd Amendment (1976) moved 5 subjects from State List to Concurrent List: Education, Forests, Weights & Measures, Protection of Wild Animals & Birds, Administration of Justice.',
            '7th Part (Part B states) was repealed by the 7th Constitutional Amendment Act, 1956.'
        ],
        'tables': [{
            'caption': 'Seventh Schedule — Subject Counts',
            'headers': ['List', 'Original Subjects', 'Current Subjects', 'Key Examples'],
            'rows': [
                ['Union List', '97', '100 (98 numbered entries)', 'Defence, Railways, Banking, Atomic Energy, Foreign Affairs'],
                ['State List', '66', '61 (59 numbered entries)', 'Police, Public Health, Agriculture, Prisons, Land'],
                ['Concurrent List', '47', '52', 'Education, Forests, Marriage, Electricity, Criminal Law']
            ]
        }],
        'checks': [
            {'q': 'Which of the following states is NOT covered under the Sixth Schedule of the Indian Constitution?',
             'opts': ['Assam', 'Meghalaya', 'Manipur', 'Mizoram'], 'ans': 2,
             'why': 'Remember AMTM: Assam, Meghalaya, Tripura, and Mizoram. Manipur falls under general/Fifth-style protections, NOT the Sixth Schedule.'},
            {'q': 'The concept of "Concurrent List" and joint sitting of Parliament were borrowed from which country?',
             'opts': ['Canada', 'Australia', 'Ireland', 'United Kingdom'], 'ans': 1,
             'why': 'Australia gave Concurrent List, joint sitting (Art 108), and freedom of trade. Canada gave strong Centre & residuary powers.'}
        ]
    },
    {
        'id': 'l03-preamble-parts', 'num': '03', 'pages': (21, 26),
        'title': 'The Preamble & All 25 Parts Index',
        'tag': 'Lecture 03 · Core Concept',
        'summary': 'Philosophy and exact sequence of Preamble keywords (Sovereign, Socialist, Secular, Democratic, Republic), whether the Preamble is part of the Constitution (Berubari vs Kesavananda vs LIC), and the complete Part I–XXII Article map.',
        'mnemonic': 'Order of 5 words: S-S-S-D-R (Sovereign, Socialist, Secular, Democratic, Republic). 42nd Amend added S-S-I (Socialist, Secular, Integrity).',
        'traps': [
            'Berubari Union (1960) said Preamble is NOT part of the Constitution; Kesavananda Bharati (1973) OVERRULED it — Preamble IS part of the Constitution and IS amendable (without destroying Basic Structure).',
            'Liberty, Equality, Fraternity came from the French Revolution; Justice (Social, Economic, Political) came from the Russian Revolution.',
            'The Preamble has been amended ONLY ONCE in history — by the 42nd Amendment Act, 1976.'
        ],
        'checks': [
            {'q': 'Which three words were inserted into the Preamble by the 42nd Constitutional Amendment Act, 1976?',
             'opts': ['Sovereign, Secular, Integrity', 'Socialist, Secular, Integrity', 'Socialist, Democratic, Integrity', 'Secular, Republic, Fraternity'], 'ans': 1,
             'why': 'The 42nd Amendment (1976) added Socialist, Secular, and Integrity. It is the only amendment ever made to the Preamble.'}
        ]
    },
    {
        'id': 'l04-union-territory-states', 'num': '04', 'pages': (29, 34),
        'title': 'Part I: Union, Territory & State Reorganisation',
        'tag': 'Lecture 04 · Articles 1–4',
        'summary': 'How India admits new territories (Art 2) vs alters internal state boundaries/names (Art 3), linguistic reorganisation commissions (Dhar, JVP, Fazl Ali), and the complete 1953–2019 chronology of state formation.',
        'mnemonic': 'D-J-F commissions: Dhar (1948) → JVP (1948) → Fazl Ali (1953). State formation years: A-53, M/G-60, N-63, H-66, HP-71, M/M/T-72, S-75, M/A/G-87, C/U/J-00, T-14.',
        'traps': [
            'Laws under Article 2 and 3 are passed by SIMPLE majority and are NOT treated as Constitutional Amendments under Article 368 (Article 4).',
            'For Article 3 Bills, the President refers the Bill to the State Legislature for its views, but Parliament is NOT bound by those views.',
            'Ceding Indian territory to a foreign country (Berubari 1960) REQUIRES a Constitutional Amendment under Article 368 (e.g. 9th & 100th Amendments).'
        ],
        'checks': [
            {'q': 'Which Article empowers Parliament to alter the area, boundaries, or name of an existing State by a simple majority?',
             'opts': ['Article 1', 'Article 2', 'Article 3', 'Article 368'], 'ans': 2,
             'why': 'Article 3 deals with internal reorganisation of existing states; Article 2 handles admitting new states not previously part of India; Article 4 keeps both outside Art 368.'}
        ]
    },
    {
        'id': 'l05-citizenship', 'num': '05', 'pages': (37, 40),
        'title': 'Part II: Citizenship (Articles 5–11 & 1955 Act)',
        'tag': 'Lecture 05 · Articles 5–11',
        'summary': 'Constitutional commencement rules (Articles 5–11), single citizenship, 5 modes of acquiring and 3 modes of losing citizenship under the Citizenship Act 1955, OCI card rules, and Assam Accord (Section 6A).',
        'mnemonic': 'Acquire (B-D-R-N-I): Birth, Descent, Registration, Naturalisation, Incorporation. Lose (R-T-D): Renunciation, Termination, Deprivation.',
        'traps': [
            'Article 11 gives PARLIAMENT (not the President or States) plenary power to regulate citizenship by law.',
            'OCI (Overseas Citizen of India) is NOT dual citizenship — India does NOT allow dual citizenship. OCIs cannot vote, contest elections, or buy agricultural land.',
            'After the 1986 and 2003 amendments, mere birth in India no longer grants citizenship automatically unless parent citizenship conditions are met.'
        ],
        'checks': [
            {'q': 'Which Article empowers Parliament to regulate the right of citizenship by law?',
             'opts': ['Article 5', 'Article 8', 'Article 9', 'Article 11'], 'ans': 3,
             'why': 'Article 11 lets Parliament enact laws like the Citizenship Act, 1955. Article 9 bars holding Indian citizenship after voluntarily acquiring foreign citizenship.'}
        ]
    },
    {
        'id': 'l06-fr-equality', 'num': '06', 'pages': (43, 48),
        'title': 'Fundamental Rights: Overview & Equality (Art 12–18)',
        'tag': 'Lecture 06 · Part III',
        'summary': 'Definition of State (Art 12), judicial review power (Art 13), Champakam Dorairajan & PIL, plus Equality before law (Art 14), non-discrimination (Art 15), public employment & reservation (Art 16), untouchability (Art 17), and titles (Art 18).',
        'mnemonic': '14=Equal Law · 15=No Discrim (RRCSP) · 16=Public Jobs · 17=No Untouchability · 18=No Titles.',
        'traps': [
            'Fundamental Rights available ONLY to Indian Citizens (NOT foreigners): Articles 15, 16, 19, 29, 30. All others (14, 20, 21, 21A, 22–28) apply to foreigners too!',
            'Article 17 (Untouchability) is an ABSOLUTE right — enforced even against private individuals; note the Constitution does not define "untouchability".',
            'Bharat Ratna and Padma Awards are NOT "titles" barred by Article 18 (Balaji Raghavan case, 1996), provided they are not used as prefixes/suffixes.'
        ],
        'checks': [
            {'q': 'Which set of Fundamental Rights is available EXCLUSIVELY to Indian citizens and not to foreigners?',
             'opts': ['Articles 14, 20, 21, 25', 'Articles 15, 16, 19, 29, 30', 'Articles 17, 18, 23, 24', 'Articles 12, 13, 32, 33'], 'ans': 1,
             'why': 'Memorise 15-16-19-29-30: these five Articles apply strictly to citizens of India.'}
        ]
    },
    {
        'id': 'l07-fr-freedom', 'num': '07', 'pages': (51, 55),
        'title': 'Right to Freedom: Articles 19, 20 & 21',
        'tag': 'Lecture 07 · High Yield',
        'summary': 'All six freedoms & hidden rights under Art 19 (press, internet, silence, flag), the three criminal-case protections of Art 20, and the vast expansion of Art 21 from A.K. Gopalan to Maneka Gandhi, Puttaswamy, Joseph Shine, and Right to Die with Dignity.',
        'mnemonic': 'Art 19(1): S-A-A-M-R-P (Speak, Assemble, Associate, Move, Reside, Profession — "f" property deleted!). Art 20: Ex-Post, Double, Self.',
        'traps': [
            'Article 19(1)(f) Right to Property was deleted by the 44th Amendment (1978) and moved to Article 300A (legal/constitutional right).',
            'Protection under Article 20(1) (no ex-post facto law) applies ONLY to criminal laws — NOT civil or tax laws!',
            'Article 20(2) double jeopardy bars judicial punishment twice — NOT departmental/administrative action.'
        ],
        'checks': [
            {'q': 'Under which Article is protection against self-incrimination ("no person accused of any offence shall be compelled to be a witness against himself") guaranteed?',
             'opts': ['Article 19(1)(a)', 'Article 20(1)', 'Article 20(3)', 'Article 22(1)'], 'ans': 2,
             'why': 'Art 20(1) = Ex-post facto criminal laws; Art 20(2) = Double jeopardy; Art 20(3) = Self-incrimination.'}
        ]
    },
    {
        'id': 'l08-fr-remedies-writs', 'num': '08', 'pages': (58, 64),
        'title': 'Arrest, Exploitation, Religion, Culture & Writs (Art 22–35)',
        'tag': 'Lecture 08 · Core Trap',
        'summary': 'Ordinary vs preventive detention (Art 22), ban on trafficking & child labour (Art 23–24), freedom of religion & Sabarimala (Art 25–28), minority rights & AMU case (Art 29–30), and Constitutional Remedies & 5 Writs (Art 32).',
        'mnemonic': 'Writs H-M-P-C-Q: Habeas (Body), Mandamus (Command/Duty), Prohibition (Stop ongoing), Certiorari (Quash final), Quo Warranto (By what authority).',
        'traps': [
            '24-hour magistrate production rule under Article 22(2) EXCLUDES journey time and does NOT apply to preventive detention or enemy aliens.',
            'Article 32 was called the "Heart and Soul of the Constitution" by Dr. B.R. Ambedkar.',
            'Mandamus CANNOT be issued against the President, State Governors, private individuals (normally), or Chief Justice acting judicially.'
        ],
        'checks': [
            {'q': 'Which writ is issued by a higher court to a lower court or tribunal to QUASH an order already passed without jurisdiction?',
             'opts': ['Prohibition', 'Certiorari', 'Mandamus', 'Quo Warranto'], 'ans': 1,
             'why': 'Prohibition STOPS proceedings while underway (preventive); Certiorari QUASHES an order already passed (curative).' }
        ]
    },
    {
        'id': 'l09-dpsp-basic-structure', 'num': '09', 'pages': (67, 73),
        'title': 'Part IV: DPSP & Basic Structure (Art 36–51)',
        'tag': 'Lecture 09 · Social Goals',
        'summary': 'Non-justiciable Directive Principles grouped into Socialistic, Gandhian, and Liberal-Intellectual principles, amendments adding 39A/43A/43B/48A, UCC (Art 44), FR vs DPSP conflict cases, and Basic Structure elements.',
        'mnemonic': 'Added DPSPs: 42nd added 39(f), 39A, 43A, 48A · 44th added 38(2) · 86th changed 45 (below age 6) · 97th added 43B (co-ops).',
        'traps': [
            'Article 45 covers Early Childhood Care BELOW age 6 (updated by 86th Amend); ages 6–14 moved to Fundamental Right Article 21A!',
            'Equal pay for equal work = Art 39(d); Free legal aid = Art 39A; Village Panchayats = Art 40; Uniform Civil Code = Art 44; Separation of judiciary from executive = Art 50.',
            'DPSP idea was borrowed from Ireland (which took it from Spain) — Dr. Ambedkar called it a "novel feature".'
        ],
        'checks': [
            {'q': 'Which Article directs the State to separate the judiciary from the executive in the public services?',
             'opts': ['Article 44', 'Article 48A', 'Article 50', 'Article 51'], 'ans': 2,
             'why': 'Art 50 = Separation of judiciary from executive. Art 51 = International peace & security. Art 44 = Uniform Civil Code.'}
        ]
    },
    {
        'id': 'l10-duties-amendments', 'num': '10', 'pages': (76, 81),
        'title': 'Fundamental Duties (Art 51A) & Amendment Procedure (Art 368)',
        'tag': 'Lecture 10 · Part IVA & XX',
        'summary': 'All 11 Fundamental Duties (Swaran Singh Committee, Verma Committee, legal acts like Prevention of Insults to National Honour Act), plus Simple vs Special vs Special+State Ratification procedures under Article 368.',
        'mnemonic': 'Art 51A order: a-Anthem/Flag, b-Freedom ideals, c-Sovereignty, d-Defend, e-Harmony/Women, f-Composite culture, g-Green/Nature, h-Humanism/Science, i-Public Property, j-Excellence, k-Kids education (6–14).',
        'traps': [
            'Swaran Singh Committee recommended 8 duties (and penalties for non-compliance); 42nd Amendment (1976) actually added 10 duties. 11th duty 51A(k) came via 86th Amendment (2002).',
            'Article 368 Amendment Bill CANNOT have a joint sitting, needs NO prior President recommendation, and President MUST give assent (24th Amendment, 1971).',
            'Simple-majority changes (e.g. creating states under Art 3, Legislative Council under Art 169) do NOT count as Article 368 amendments.'
        ],
        'checks': [
            {'q': 'Which committee recommended adding Fundamental Duties to the Constitution in 1976?',
             'opts': ['Sarkaria Committee', 'Swaran Singh Committee', 'Verma Committee', 'Balwant Rai Mehta Committee'], 'ans': 1,
             'why': 'Sardar Swaran Singh Committee recommended adding duties (42nd Amend 1976). Verma Committee (1999) later reviewed laws enforcing those duties.'}
        ]
    },
    {
        'id': 'l11-president-vp', 'num': '11', 'pages': (84, 92),
        'title': 'Union Executive: President & Vice-President (Art 52–72)',
        'tag': 'Lecture 11 · 2026 Updated',
        'summary': 'Complete President & Vice-President provisions — electoral colleges (UPDATED for J&K under 107th Act 2026!), impeachment (Art 61), pardoning powers (Art 72), VP election/removal, and notable Presidents list.',
        'mnemonic': 'PDF Trick for President Art 52–62: "PrEEM TReQing pe chalna hai, so Come In Time" (52-Post, 53-Exec, 54-Election, 55-Manner, 56-Term, 57-Re-election, 58-Qual, 59-Conditions, 60-Oath, 61-Impeachment, 62-Time to fill vacancy).',
        'traps': [
            'UPDATED DEC 2026: Article 54 Presidential electoral college NOW includes elected MLAs of Jammu & Kashmir alongside States, Delhi, and Puducherry (107th Amendment Act, 2026)!',
            'Current Vice-President (15th): C. P. Radhakrishnan (assumed office 12 Sep 2025 after Jagdeep Dhankhar resigned).',
            'President impeachment needs 14 days advance notice, 1/4th members to initiate in EITHER House, and 2/3rd of TOTAL membership in both Houses. Nominated MPs participate in impeachment, NOT election!'
        ],
        'checks': [
            {'q': 'Who participates in the impeachment of the President (Art 61) but NOT in the Presidential election (Art 54)?',
             'opts': ['Elected MLAs of States', 'Nominated members of Parliament', 'Elected MLAs of Delhi', 'Elected MPs of Lok Sabha'], 'ans': 1,
             'why': 'Nominated MPs of both Houses vote in impeachment (Art 61) but NOT in the election (Art 54). Conversely, elected MLAs vote in the election but NOT in impeachment.'}
        ]
    },
    {
        'id': 'l12-pm-com-ag', 'num': '12', 'pages': (94, 99),
        'title': 'Prime Minister, Council of Ministers & Attorney General',
        'tag': 'Lecture 12 · Art 74–78',
        'summary': 'Collective vs individual responsibility, 91st Amendment 15% ministerial cap, Kitchen Cabinet vs Cabinet vs CoM, PM duties (Art 78), Attorney General (Art 76) vs Solicitor General, and notable PM tenures.',
        'mnemonic': '74=Aid & Advise · 75=PM/CoM Appt & Collective Resp · 76=Attorney General · 77=Conduct of Govt Business · 78=PM Duties to President.',
        'traps': [
            '42nd Amendment made ministerial advice binding on the President; 44th Amendment allowed the President to send it back ONCE for reconsideration.',
            'Attorney General (Art 76) is constitutional; Solicitor General is NOT mentioned in the Constitution (statutory/subordinate law officer).',
            'A non-MP can be made a minister for at most 6 consecutive months; if not elected within 6 months, they cease to be a minister.'
        ],
        'checks': [
            {'q': 'Under the 91st Amendment Act (2003), the total number of Union Ministers including the PM cannot exceed what percentage of Lok Sabha strength?',
             'opts': ['10%', '12%', '15%', '20%'], 'ans': 2,
             'why': '91st Amendment capped Union CoM at 15% of total Lok Sabha strength (Article 75(1A)). States also have a 15% cap with a minimum of 12 including CM.'}
        ]
    },
    {
        'id': 'l13-parliament-composition', 'num': '13', 'pages': (102, 106),
        'title': 'Parliament I: Structure, Seats & Sessions (Art 79–87)',
        'tag': 'Lecture 13 · 2026 Updated',
        'summary': 'Composition of Parliament (President + RS + LS), updated 2026 Lok Sabha ceiling (850), Rajya Sabha state-wise seat table (UP 31 max, 225+8+12=245), delimitation freeze (extended to 2051!), sessions, summoning, prorogation, and dissolution.',
        'mnemonic': 'LS cap changed 550 → 850 (815 States + 35 UTs) on 12 Dec 2026. Freeze extended 2026 → 2051. RS: 225+8+12 = 245 (max 250).',
        'traps': [
            'UPDATED DEC 2026: Lok Sabha Article 81 ceiling is now 850 (was 550). Active seats contested in 2024 remain 543 until first delimitation!',
            'Rajya Sabha represents 28 States (225 seats) + 3 UTs (Delhi 3, Puducherry 1, J&K 4 = 8 seats) + 12 nominated = 245.',
            'Lapsing of Bills on Lok Sabha dissolution: a Bill pending in RS and NOT passed by LS does NOT lapse; a Bill pending in LS (or passed by LS & pending in RS) DOES lapse.'
        ],
        'tables': [{
            'caption': 'Lok Sabha vs Rajya Sabha (Updated Dec 2026)',
            'headers': ['Feature', 'Lok Sabha (Art 81)', 'Rajya Sabha (Art 80)'],
            'rows': [
                ['Constitutional Ceiling', '850 (815 States + 35 UTs; 107th Act 2026)', '250 (238 States/UTs + 12 nominated)'],
                ['Current Strength', '543 elected (2024 election)', '245 (225 States + 8 UTs + 12 nom.)'],
                ['Term & Nature', '5 yrs; subject to dissolution', 'Permanent; 1/3 retire every 2 yrs (6-yr term)'],
                ['Minimum Age', '25 years', '30 years'],
                ['Money Bill Role', 'Exclusive initiation & override', '14 days advisory only']
            ]
        }],
        'checks': [
            {'q': 'How many Union Territories currently have seats in the Rajya Sabha, and how many total UT seats are there?',
             'opts': ['2 UTs · 4 seats', '3 UTs · 8 seats', '4 UTs · 10 seats', '8 UTs · 8 seats'], 'ans': 1,
             'why': '3 UTs: Delhi (3), Puducherry (1), and Jammu & Kashmir (4) = 8 total UT seats (+ 225 State seats + 12 nominated = 245).'}
        ]
    },
    {
        'id': 'l14-parliament-officers', 'num': '14', 'pages': (109, 114),
        'title': 'Parliament II: Questions, Presiding Officers & Disqualification',
        'tag': 'Lecture 14 · Art 88–106',
        'summary': 'Starred vs Unstarred vs Short Notice questions, Zero Hour, Speaker & Deputy Speaker (Art 93–96), Chairman & Deputy Chairman of RS, quorum (1/10th), oath, anti-defection (10th Schedule), RPA 1951 (2-year jail rule), and privileges.',
        'mnemonic': 'Starred = Oral + Supplementary (remember * stars shine/speak). Unstarred = Written. 10th Schedule = Defection (52nd Amend, 1985; split removed by 91st Amend, 2003).',
        'traps': [
            'Speaker of Lok Sabha does NOT vacate office upon dissolution — continues until immediately before the first meeting of the newly elected Lok Sabha.',
            'Casting vote is exercised by the presiding officer ONLY in case of a tie (Article 100).',
            'Article 103 disqualifications (office of profit, etc.) are decided by the President per ECI opinion; Tenth Schedule defection is decided by the Speaker/Chairman (reviewable per Kihoto Hollohan 1992).'
        ],
        'checks': [
            {'q': 'Which parliamentary question receives an oral answer with supplementary questions allowed?',
             'opts': ['Unstarred question', 'Starred question', 'Private member notice', 'Zero Hour statement'], 'ans': 1,
             'why': 'Starred questions (marked with *) are answered orally and allow supplementary follow-ups. Unstarred get written replies only.'}
        ]
    },
    {
        'id': 'l15-legislative-budget-committees', 'num': '15', 'pages': (117, 127),
        'title': 'Parliament III: Bills, Veto, Budget, Ordinances & Committees',
        'tag': 'Lecture 15 · Art 107–123',
        'summary': 'Ordinary vs Money (Art 110) vs Financial Bills (Art 117), Joint Sitting (Art 108), Presidential Vetoes, Annual Financial Statement/Budget stages (Art 112), Consolidated/Public/Contingency Funds, Ordinances (Art 123), and Parliamentary Committees.',
        'mnemonic': 'Financial Committees: Estimates (30 LS only) · PAC (22 = 15 LS + 7 RS, CAG friend) · COPU (22 = 15 LS + 7 RS). Ordinance max life = 6 months + 6 weeks.',
        'traps': [
            'No minister can be a member of PAC, Estimates Committee, or Committee on Public Undertakings!',
            'An Ordinance (Art 123) must be approved within 6 weeks of Parliament reassembling (maximum total duration without approval ≈ 6 months + 6 weeks).',
            'In India, there is NO "Qualified Veto" for the President (that is US only). India has Absolute, Suspensive, and Pocket Veto (e.g. Giani Zail Singh on Indian Post Office Bill, 1986).'
        ],
        'checks': [
            {'q': 'Which parliamentary committee consists exclusively of 30 members from the Lok Sabha (no Rajya Sabha members)?',
             'opts': ['Public Accounts Committee', 'Estimates Committee', 'Committee on Public Undertakings', 'Ethics Committee'], 'ans': 1,
             'why': 'Estimates Committee has 30 LS members only. Both PAC and Committee on Public Undertakings have 22 members (15 LS + 7 RS).'}
        ]
    },
    {
        'id': 'l16-state-executive-legislature', 'num': '16', 'pages': (130, 139),
        'title': 'Part VI: Governor, CM & State Legislature (Art 152–213)',
        'tag': 'Lecture 16 · 2026 Updated',
        'summary': 'Governor powers (Art 153–167), CM & State CoM, 6 Bicameral States (Vidhan Parishad), UPDATED Assembly ceiling (650!), MLC election fractions (1/3 + 1/3 + 1/6 + 1/12 + 1/12), Money Bills & Governor’s ordinance power (Art 213).',
        'mnemonic': '6 Bicameral States: "KUMBAT" (Karnataka, UP, Maharashtra, Bihar, Andhra Pradesh, Telangana). MLC fractions: 1/3 MLAs · 1/3 Local Bodies · 1/6 Governor · 1/12 Graduates · 1/12 Teachers.',
        'traps': [
            'UPDATED DEC 2026: Article 170 Vidhan Sabha max strength is now 650 (raised from 500 by 107th Amendment Act, 2026)! Normal minimum is 60 (exceptions: Goa 40, Mizoram 40, Sikkim 32, Puducherry 30).',
            'NO joint sitting exists in State Legislatures! For ordinary bills, the Legislative Council can only delay for at most 4 months (3 + 1).',
            'Under Article 169, creating/abolishing a Legislative Council requires Special Majority of the State Assembly + SIMPLE Majority of Parliament (not an Art 368 amendment).'
        ],
        'checks': [
            {'q': 'Which of the following states does NOT have a bicameral legislature (Legislative Council)?',
             'opts': ['Telangana', 'Karnataka', 'Tamil Nadu', 'Bihar'], 'ans': 2,
             'why': 'Only 6 states have a Vidhan Parishad: AP, Bihar, Karnataka, Maharashtra, Telangana, and UP (KUMBAT).'}
        ]
    },
    {
        'id': 'l17-supreme-court', 'num': '17', 'pages': (141, 149),
        'title': 'Supreme Court & Judges Cases (Art 124–147)',
        'tag': 'Lecture 17 · 2026 Updated',
        'summary': 'UPDATED 2026 sanctioned strength (38 judges!), First/Second/Third/Fourth Judges Cases & Collegium, removal procedure (Justice V. Ramaswami), 53rd CJI Justice Surya Kant, and Original/Appellate/SLP/Review/Advisory jurisdictions (Art 131–143).',
        'mnemonic': '124=SC Est · 129=Court of Record · 131=Original · 136=SLP · 137=Review · 141=Binding Law · 142=Complete Justice · 143=Advisory.',
        'traps': [
            'UPDATED DEC 2026: Supreme Court sanctioned strength is now 38 (1 CJI + 37 Judges) via the Supreme Court (Number of Judges) Amendment Act, 2026 — reached full 38 on 22 Dec 2026!',
            '53rd & Current CJI: Justice Surya Kant (sworn in 24 Nov 2025). First woman SC judge: Justice Fathima Beevi (1989). No woman CJI yet (B.V. Nagarathna in line for Sep 2027).',
            'Parliament can INCREASE SC strength by ordinary law (no Art 368 amendment needed). No SC judge has ever been removed in India.'
        ],
        'checks': [
            {'q': 'What is the maximum sanctioned strength of the Supreme Court of India (including the CJI) as of December 2026?',
             'opts': ['31 judges', '34 judges', '38 judges', '42 judges'], 'ans': 2,
             'why': 'The Supreme Court (Number of Judges) Amendment Act, 2026 raised the strength from 34 to 38 (1 CJI + 37 judges), fully filled on 22 December 2026.'}
        ]
    },
    {
        'id': 'l18-high-courts-subordinate', 'num': '18', 'pages': (151, 158),
        'title': 'High Courts, Subordinate Courts & Lok Adalats (Art 214–237)',
        'tag': 'Lecture 18 · State Judiciary',
        'summary': '25 High Courts, common High Courts (Art 231), appointment & retirement age (62), writ jurisdiction (Art 226 wider than Art 32!), superintendence (Art 227), District Judges (Art 233), Lok Adalats & Permanent Lok Adalats (₹1 crore limit).',
        'mnemonic': 'PDF Trick Art 214–222: "NHRC AAO REST karo" (214-Name/HC, 215-Record, 216-Constitution, 217-Appt, 218-Removal, 219-Oath, 220-Restriction, 221-Salaries, 222-Transfer).',
        'traps': [
            'High Court judges retire at 62 years; Supreme Court judges retire at 65 years. Removal process is IDENTICAL to SC judges.',
            'India has 25 High Courts (newest: Andhra Pradesh HC at Amaravati, 2019). Only Delhi and J&K (with Ladakh) are UTs with their own High Courts.',
            'Permanent Lok Adalat handles public utility disputes up to ₹1 crore; no appeal lies from a regular Lok Adalat award.'
        ],
        'checks': [
            {'q': 'Which High Court judge retirement age vs Supreme Court judge retirement age pair is correct?',
             'opts': ['HC 60 · SC 65', 'HC 62 · SC 65', 'HC 62 · SC 68', 'HC 65 · SC 65'], 'ans': 1,
             'why': 'High Court judges retire at 62 (15th Amendment raised it from 60 to 62), while Supreme Court judges retire at 65.'}
        ]
    },
    {
        'id': 'l19-panchayati-raj-municipalities', 'num': '19', 'pages': (160, 168),
        'title': 'Local Government: Panchayats & Municipalities (Part IX & IXA)',
        'tag': 'Lecture 19 · 73rd & 74th Amend.',
        'summary': 'Evolution from Balwant Rai Mehta (1957) & Ashok Mehta (1978) to 73rd (243–243O, 11th Sch, 29 items) & 74th Amendments (243P–243ZG, 12th Sch, 18 items), PESA Act 1996, Gram Nyayalayas, and ward committees.',
        'mnemonic': 'Committees order: B-A-G-L (Balwant 1957 → Ashok 1978 → GVK Rao 1985 → LM Singhvi 1986). Rural 243: A-Assembly(Gram Sabha), B-Build(3-tier), D-Distribution(Reservation), E-Expiry(5 yr), I-Income(SFC), K-Elections(SEC).',
        'traps': [
            'First state to adopt Panchayati Raj: Nagaur district, Rajasthan (2 Oct 1959), followed immediately by Andhra Pradesh.',
            'Minimum age to contest Panchayat or Municipality elections is 21 years (NOT 25!).',
            'Intermediate (block) Panchayat is optional in states with population ≤ 20 lakh. Panchayats: 29 subjects (11th Sch); Municipalities: 18 subjects (12th Sch).'
        ],
        'checks': [
            {'q': 'What is the minimum age required to contest a Panchayat or Municipal election in India?',
             'opts': ['18 years', '21 years', '25 years', '30 years'], 'ans': 1,
             'why': '21 years for local body elections (Art 243F), 18 to vote, 25 for LS/Assembly, 30 for RS/Council, and 35 for President/VP/Governor.'}
        ]
    },
    {
        'id': 'l20-centre-state-relations', 'num': '20', 'pages': (170, 178),
        'title': 'Centre–State Relations & Federal Commissions (Part XI–XIII)',
        'tag': 'Lecture 20 · Art 245–307',
        'summary': 'Legislative (Art 245–255), Administrative (Art 256–263, Inter-State Council), and Financial relations (Art 268–293), residuary power (Art 248), GST, Sarkaria (1983) & Punchhi (2007) Commissions, and Inter-State Trade (Art 301–307).',
        'mnemonic': '248=Residuary · 249=RS State List · 252=2+ States Request · 262=River Water Disputes · 263=Inter-State Council · 266=Consolidated/Public Fund · 267=Contingency Fund.',
        'traps': [
            'Residuary powers (Article 248) lie with PARLIAMENT in India (borrowed from Canada) — opposite of the USA/Australia where they lie with states!',
            'Inter-State Council (Art 263) is constitutional (est. 1990 on Sarkaria recommendation), whereas Zonal Councils are STATUTORY (States Reorganisation Act, 1956).',
            'Article 262 empowers Parliament to adjudicate inter-state river water disputes (barring SC jurisdiction over ordinary water disputes).'
        ],
        'checks': [
            {'q': 'Under which Article can Parliament establish an Inter-State Council for coordination between Union and States?',
             'opts': ['Article 248', 'Article 262', 'Article 263', 'Article 280'], 'ans': 2,
             'why': 'Art 263 = Inter-State Council (established 1990 on Sarkaria Commission recommendation). Art 262 = River water disputes.'}
        ]
    },
    {
        'id': 'l21-constitutional-non-const-bodies', 'num': '21', 'pages': (180, 195),
        'title': 'Constitutional, Statutory & Executive Bodies + 16th FC',
        'tag': 'Lecture 21 · 2026 High Yield',
        'summary': 'Election Commission (Art 324, CEC Gyanesh Kumar), UPSC/SPSC (Art 315–323), 16th Finance Commission (2026–31, Arvind Panagariya, 41% & new 10% GDP weight!), GST Council (Art 279A), NCSC/NCST/NCBC, CAG (Art 148), Advocate General, plus statutory/executive bodies (CIC, Lokpal, CVC, NHRC, NCW, Law Commission, NITI Aayog).',
        'mnemonic': '16th FC Horizontal (100%): 42.5 Income + 17.5 Pop + 10 Area + 10 Demo + 10 Forest + 10 GDP (Tax effort = 0% removed!).',
        'traps': [
            '16th Finance Commission (2026–31, Chair Dr. Arvind Panagariya) RETAINED vertical devolution at 41%, ADDED 10% weight for GDP contribution, and REMOVED tax/fiscal effort.',
            'Chief Election Commissioner Gyanesh Kumar (26th, since Feb 2025) was the first appointed under the 2023 CEC Act selection committee.',
            'NITI Aayog, Planning Commission, NDC, and Law Commission are EXECUTIVE bodies — neither constitutional nor statutory!'
        ],
        'tables': [{
            'caption': '16th Finance Commission (2026–31) Horizontal Weights',
            'headers': ['Criterion', 'Weight (16th FC)', 'Note vs 15th FC'],
            'rows': [
                ['Income Distance', '42.5%', 'Slightly adjusted from 45%'],
                ['Population (2011 Census)', '17.5%', 'Raised from 15%'],
                ['Demographic Performance', '10.0%', 'Adjusted from 12.5%'],
                ['Area', '10.0%', 'Adjusted from 15%'],
                ['Forest & Ecology', '10.0%', 'Retained at 10%'],
                ['Contribution to GDP', '10.0%', 'NEW criterion added for 2026–31'],
                ['Tax & Fiscal Effort', '0% (Removed)', 'Was 2.5% in 15th FC']
            ]
        }],
        'checks': [
            {'q': 'What new horizontal devolution criterion (10% weight) did the 16th Finance Commission introduce for 2026–31?',
             'opts': ['Tax and fiscal effort', 'Contribution to GDP', 'Ease of doing business', 'Digital literacy'], 'ans': 1,
             'why': 'The 16th FC added a 10% weight for Contribution to GDP while removing the 15th FC’s 2.5% Tax & Fiscal Effort parameter. Vertical share stayed at 41%.'}
        ]
    },
    {
        'id': 'l22-emergency-languages', 'num': '22', 'pages': (197, 205),
        'title': 'Emergencies, Official Languages & Scheduled Areas',
        'tag': 'Lecture 22 · Art 343–360',
        'summary': 'National (Art 352), President’s Rule (Art 356) & Bommai case, Financial Emergency (Art 360), Official Language Part XVII (Art 343–351), 8th Schedule 22 languages + Classical Languages, and Scheduled/Tribal Areas (Art 244).',
        'mnemonic': '8th Schedule added after 1950 (14→22): 21st (Sindhi) · 71st (Konkani, Manipuri, Nepali = NaMaK) · 92nd (Bodo, Dogri, Maithili, Santhali = BDMS). 21+71=92!',
        'traps': [
            'During Art 352, Articles 20 & 21 can NEVER be suspended (44th Amend). Art 19 suspends automatically ONLY for war/external aggression — NOT armed rebellion!',
            'English is NOT one of the 22 languages in the Eighth Schedule!',
            'National Emergency approval = 1 month (special majority). President’s Rule & Financial Emergency approval = 2 months (simple majority).'
        ],
        'checks': [
            {'q': 'Which amendment added Bodo, Dogri, Maithili, and Santhali to the Eighth Schedule (bringing the total to 22)?',
             'opts': ['21st Amendment (1967)', '71st Amendment (1992)', '92nd Amendment (2003)', '96th Amendment (2011)'], 'ans': 2,
             'why': '21st added Sindhi (15th); 71st added Konkani, Manipuri, Nepali (18); 92nd added Bodo, Dogri, Maithili, Santhali (22). Easy math: 21 + 71 = 92!'}
        ]
    },
    {
        'id': 'l23-historical-background', 'num': '23', 'pages': (207, 215),
        'title': 'Historical Evolution: 1773 Regulating Act to 1947 Act',
        'tag': 'Lecture 23 · Must-Know Acts',
        'summary': 'Complete constitutional history of British India — Regulating Act 1773, Pitt’s India Act 1784, Charter Acts 1813/1833/1853, GoI Act 1858, Indian Councils Acts 1861/1892/1909, GoI Acts 1919 & 1935, and Indian Independence Act 1947.',
        'mnemonic': 'Head titles ladder: 1773 Gov-Gen of Bengal (Warren Hastings) → 1833 Gov-Gen of India (William Bentinck) → 1858 Viceroy of India (Canning).',
        'traps': [
            'Dyarchy in PROVINCES = GoI Act 1919 (Montagu–Chelmsford); Dyarchy at CENTRE (and Provincial Autonomy) = GoI Act 1935!',
            'Separate electorates began in 1909 (Morley–Minto Reforms) for Muslims — Father of Communal Electorate: Lord Minto.',
            'Supreme Court at Calcutta (Fort William) was set up in 1774 under the Regulating Act of 1773 (1st Chief Justice: Sir Elijah Impey).'
        ],
        'tables': [{
            'caption': 'Landmark British Constitutional Acts',
            'headers': ['Act', 'Top Exam Fact'],
            'rows': [
                ['Regulating Act 1773', '1st Gov-Gen of Bengal (Warren Hastings); SC Calcutta (1774)'],
                ['Pitt’s India Act 1784', 'Board of Control (political) vs Court of Directors (commercial)'],
                ['Charter Act 1813', 'Ended EIC trade monopoly (except tea & China); ₹1 lakh education'],
                ['Charter Act 1833', '1st Gov-Gen of India (Bentinck); ended commercial role of EIC'],
                ['Charter Act 1853', 'Open competition for ICS; separated legislative & executive functions'],
                ['GoI Act 1858', 'Crown rule; 1st Viceroy (Canning); Secretary of State for India'],
                ['Indian Councils Act 1909', 'Morley–Minto; separate electorates for Muslims'],
                ['GoI Act 1919', 'Montagu–Chelmsford; Provincial Dyarchy; bicameralism at Centre'],
                ['GoI Act 1935', 'Blueprint of Constitution; Provincial Autonomy; Federal Court; RBI'],
                ['Independence Act 1947', 'Ended Crown rule; Partition; Constituent Assembly made sovereign']
            ]
        }],
        'checks': [
            {'q': 'Which Act abolished dyarchy in the provinces and introduced provincial autonomy?',
             'opts': ['Indian Councils Act 1909', 'Government of India Act 1919', 'Government of India Act 1935', 'Indian Independence Act 1947'], 'ans': 2,
             'why': 'GoI Act 1919 introduced provincial dyarchy; GoI Act 1935 abolished provincial dyarchy, introduced provincial autonomy, and provided for dyarchy at the Centre.'}
        ]
    },
]

def main():
    raw_pages = json.loads(PAGES_PATH.read_text(encoding='utf-8'))
    by_num = {p['p']: p['raw'] for p in raw_pages}

    chapters = []
    total_cleaned_chars = 0
    for lec in LECTURES:
        p1, p2 = lec['pages']
        full_pages = []
        for pn in range(p1, p2 + 1):
            lines = clean_page(pn, by_num.get(pn, ''))
            if lines:
                full_pages.append({'p': pn, 'lines': lines})
                total_cleaned_chars += sum(len(x) for x in lines)
        ch = {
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
        }
        chapters.append(ch)

    pack = {
        'id': 'polity',
        'subjectIndex': 0,
        'title': 'Indian Polity · Complete Master Notes',
        'subtitle': 'All 23 lectures (216 pages) from your Polity Complete English Notes PDF — watermark-free, offline-searchable, and updated through December 2026 (107th Amendment, SC 38 judges, 16th FC).',
        'badge': 'Full 216-Page PDF Integrated',
        'updated': '2026-12-24',
        'pdfIntegrated': True,
        'note': '100% of your 216-page PDF is embedded cleanly below with pre-December-2026 figures updated (107th Amendment 850/650/J&K/2051, SC 38 judges, 53rd CJI Surya Kant, 15th VP C. P. Radhakrishnan, 16th FC 41% + 10% GDP). You never need to open the PDF again.',
        'chapters': chapters,
    }
    OUT_NOTES.write_text(json.dumps(pack, ensure_ascii=False, separators=(',', ':')), encoding='utf-8')
    print(f'Wrote {OUT_NOTES}: {len(chapters)} lectures, {total_cleaned_chars:,} cleaned chars, {OUT_NOTES.stat().st_size/1024:.1f} KB')

    # Generate 10 new high-yield active-recall lessons (IDs 661–670, after frozen snapshots 648 & 661!)
    extra_lessons = [
        dict(s=0, g='Polity · PDF Mastery', after=0, t='British Constitutional Acts (1773–1947)',
             intro='Trace how British Acts evolved from Company regulation to the 1935 blueprint and 1947 Independence Act.',
             hint='Head title ladder: 1773 Gov-Gen Bengal → 1833 Gov-Gen India → 1858 Viceroy. Dyarchy: 1919 Provinces, 1935 Centre.',
             r='4:3-4 0:336', q='Which Act matches this milestone?',
             f=[
                 ['Regulating Act 1773', 'First Governor-General of Bengal (Warren Hastings) and Supreme Court at Calcutta (1774)', 'Sir Elijah Impey was the first Chief Justice.'],
                 ['Pitt’s India Act 1784', 'Created Board of Control for political affairs separate from Court of Directors', 'Introduced dual system of control.'],
                 ['Charter Act 1813', 'Ended East India Company trade monopoly except tea and trade with China', 'Allotted ₹1 lakh annually for Indian education.'],
                 ['Charter Act 1833', 'Made Lord William Bentinck the first Governor-General of India', 'Ended EIC commercial functions completely.'],
                 ['GoI Act 1858', 'Transferred power to British Crown and made Lord Canning the first Viceroy', 'Created the Secretary of State for India.'],
                 ['Indian Councils Act 1909', 'Morley–Minto Reforms introducing separate electorates for Muslims', 'Lord Minto is called Father of Communal Electorate.'],
                 ['GoI Act 1919', 'Montagu–Chelmsford Reforms introducing dyarchy in provinces and bicameralism at Centre', 'Transferred vs Reserved subjects in provinces.'],
                 ['GoI Act 1935', 'Abolished provincial dyarchy, introduced provincial autonomy and Federal Court', 'Largest single blueprint for the 1950 Constitution.']
             ]),
        dict(s=0, g='Polity · PDF Mastery', after=12, t='16th Finance Commission & GST Council (2026–31)',
             intro='Dr. Arvind Panagariya chaired the 16th Finance Commission (report tabled Feb 2026 for 2026–31). Pair its weights with Article 279A GST Council rules.',
             hint='41% vertical retained. Horizontal = 42.5 Income + 17.5 Pop + 10 Area + 10 Demo + 10 Forest + 10 GDP.',
             r='4:30-34 0:374 @act107', q='Which number or fact belongs to the 16th FC / GST Council?',
             f=[
                 ['Arvind Panagariya', 'Chairman of the 16th Finance Commission for 2026–31', 'Succeeded N. K. Singh (15th FC).'],
                 ['41%', 'Vertical share of States in the divisible pool of central taxes (2026–31)', 'Unchanged from the 15th Finance Commission.'],
                 ['42.5%', 'Weight given to Income Distance under 16th FC horizontal devolution', 'Largest single criterion; favours lower-income states.'],
                 ['17.5%', 'Weight given to Population (2011 Census) in the 16th FC formula', 'Raised from 15% in the 15th FC.'],
                 ['Contribution to GDP (10%)', 'Brand-new horizontal devolution criterion introduced by the 16th FC', 'Tax and fiscal effort (2.5% earlier) was removed.'],
                 ['Article 279A', 'Constitutional provision creating the GST Council (101st Amendment, 2016)', '33 total members chaired by the Union Finance Minister.']
             ]),
        dict(s=0, g='Polity · PDF Mastery', after=16, t='Supreme Court 2026 Strength & Judges Cases',
             intro='Parliament can raise Supreme Court strength by ordinary law (Art 124). Remember the 2026 expansion from 34 to 38 and the 4 Judges Cases.',
             hint='1950: 8 judges → 2019: 34 → 2026: 38 (1 CJI + 37). 53rd CJI: Justice Surya Kant.',
             r='4:42-43 0:364-367', q='Which judicial milestone matches this clue?',
             f=[
                 ['38 judges', 'Sanctioned strength of the Supreme Court after the 2026 Amendment Act (1 CJI + 37)', 'Reached full 38 strength on 22 December 2026.'],
                 ['Justice Surya Kant', '53rd and current Chief Justice of India (sworn in 24 November 2025)', 'Succeeded 52nd CJI Justice B. R. Gavai.'],
                 ['Justice Fathima Beevi', 'First woman judge of the Supreme Court of India (1989)', 'No woman has served as CJI yet.'],
                 ['First Judges Case (1982)', 'S. P. Gupta case holding CJI advice was not binding on the Executive', 'Later reversed by the Second Judges Case.'],
                 ['Second Judges Case (1993)', 'Created the Collegium system (CJI + 2 senior judges) making advice binding', 'Third Judges Case (1998) expanded it to CJI + 4.'],
                 ['Fourth Judges Case (2015)', 'Struck down the 99th Amendment / NJAC as violating judicial independence', 'Restored the Collegium system.']
             ]),
        dict(s=0, g='Polity · PDF Mastery', after=13, t='Parliamentary Committees & Budget Stages',
             intro='Separate the three financial committees by size and composition, and trace how the Annual Financial Statement (Art 112) becomes law.',
             hint='Estimates = 30 LS only. PAC & COPU = 22 (15 LS + 7 RS). Ministers cannot sit on financial committees.',
             r='4:20-22 0:354-357', q='Which committee or budget term matches?',
             f=[
                 ['Estimates Committee', 'Largest standing financial committee — 30 members exclusively from Lok Sabha', 'Examines budget estimates for economies.'],
                 ['Public Accounts Committee', '22-member committee (15 LS + 7 RS) auditing CAG reports', 'Usually chaired by an Opposition member.'],
                 ['Committee on Public Undertakings', '22-member committee (15 LS + 7 RS) examining selected PSUs', 'Created on Krishna Menon Committee recommendation (1964).'],
                 ['Guillotine', 'Speaker puts all remaining undiscussed demands for grants to vote on the last day', 'Ends the voting phase of the budget.'],
                 ['Appropriation Bill (Art 114)', 'Authorises legal withdrawal of voted & charged money from Consolidated Fund', 'No expenditure without it.'],
                 ['Token Cut Motion', 'Reduces demand by ₹100 to ventilate a specific grievance against the government', 'Policy Cut = ₹1; Economy Cut = specified sum.']
             ]),
        dict(s=0, g='Polity · PDF Mastery', after=13, t='Constitutional Amendments 100th–107th (Dec 2026)',
             intro='Master every amendment from 100th (2015) to 107th (12 Dec 2026) along with its Bill number and key Constitutional Articles.',
             hint='100 Border · 101 GST · 102 NCBC · 103 EWS · 104 SC/ST ext · 105 State OBC · 106 Women Quota · 107 = 850/650 + J&K Art 54 + 2051 Freeze.',
             r='4:37-39 0:381-384 @act107 @start107', q='Which recent amendment fits this description?',
             f=[
                 ['100th Amendment (2015)', 'India–Bangladesh Land Boundary Agreement (119th Bill)', 'Amended the First Schedule.'],
                 ['101st Amendment (2016)', 'Introduced Goods & Services Tax and Article 279A GST Council (122nd Bill)', 'Implemented nationwide on 1 July 2017.'],
                 ['102nd Amendment (2018)', 'Gave constitutional status to NCBC under Article 338B (123rd Bill)', 'Also inserted Article 342A.'],
                 ['103rd Amendment (2019)', 'Up to 10% EWS reservation via Articles 15(6) and 16(6) (124th Bill)', 'Upheld by Supreme Court (3–2) in Janhit Abhiyan (2022).'],
                 ['104th Amendment (2019)', 'Extended SC/ST reservation to 2030; ended Anglo-Indian nominations (126th Bill)', 'Amended Article 334.'],
                 ['105th Amendment (2021)', 'Restored States’ and UTs’ power to maintain SEBC/OBC lists (127th Bill)', 'Amended Articles 338B, 342A, 366(26C).'],
                 ['106th Amendment (2023)', 'Nari Shakti Vandan Adhiniyam — 33% Women’s Reservation (128th Bill)', 'Applies to LS, Assemblies & Delhi/Puducherry/J&K.'],
                 ['107th Amendment (2026)', 'LS cap 850, Assembly cap 650, J&K in Art 54, 1971 freeze to 2051 (132nd Bill)', 'Women’s quota triggers after first delimitation following commencement (12 Dec 2026).']
             ]),
        dict(s=0, g='Polity · PDF Mastery', after=6, t='Eighth Schedule & Official Languages (Part XVII)',
             intro='Track the 14 → 22 language additions and remember Article 343 vs 348 vs 350A vs 351.',
             hint='21st = Sindhi · 71st = NaMaK (Nepali, Manipuri, Konkani) · 92nd = BDMS (Bodo, Dogri, Maithili, Santhali). Note 21+71=92!',
             r='4:7 0:384-386', q='Which language rule or amendment matches?',
             f=[
                 ['Article 343', 'Hindi in Devanagari script is the official language of the Union', 'English continued for official purposes via Official Languages Act 1963.'],
                 ['21st Amendment (1967)', 'Added Sindhi as the 15th language in the Eighth Schedule', 'First addition after the original 14 languages.'],
                 ['71st Amendment (1992)', 'Added Konkani, Manipuri, and Nepali to the Eighth Schedule', 'Raised total from 15 to 18 languages.'],
                 ['92nd Amendment (2003)', 'Added Bodo, Dogri, Maithili, and Santhali to the Eighth Schedule', 'Brought total to 22 scheduled languages.'],
                 ['Article 348', 'Supreme Court and High Court proceedings are in English unless Parliament prescribes otherwise', 'Authoritative text of Acts/Bills is also English.'],
                 ['Article 350A', 'Primary education in the mother tongue for linguistic minority children', 'Added by the 7th Amendment Act, 1956.']
             ]),
        dict(s=0, g='Polity · PDF Mastery', after=15, t='Centre–State Federal Articles & Commissions',
             intro='Separate Parliament’s special powers over State subjects from river disputes, Inter-State Council, and key federal commissions.',
             hint='248=Residuary, 249=RS State List, 262=Rivers, 263=Inter-State Council. Sarkaria (1983) → Punchhi (2007).',
             r='4:30-34 0:370-374', q='Which federal Article or commission matches?',
             f=[
                 ['Article 248', 'Residuary legislative powers (including tax) vest exclusively in Parliament', 'Borrowed from Canada.'],
                 ['Article 249', 'Rajya Sabha (2/3 present & voting) can empower Parliament to legislate on State List', 'Valid for 1 year at a time.'],
                 ['Article 262', 'Adjudication of inter-state river water disputes by Parliament law', 'Basis for River Boards & Inter-State Water Disputes Acts.'],
                 ['Article 263', 'Inter-State Council for Centre–State coordination', 'Constituted in 1990 after Sarkaria recommendation.'],
                 ['Article 312', 'Rajya Sabha can initiate creation of a new All-India Service (2/3 present & voting)', 'Currently IAS, IPS, and IFoS (Indian Forest Service).'],
                 ['Sarkaria Commission (1983)', 'Landmark review of Centre–State relations led by Justice R. S. Sarkaria', 'Followed by Punchhi Commission (2007–2010).']
             ]),
        dict(s=0, g='Polity · PDF Mastery', after=16, t='High Courts & Subordinate Courts (Art 214–237)',
             intro='High Courts are the apex judicial body at state level — wider writ power than SC, retirement at 62, and superintendence over district courts.',
             hint='Remember PDF trick: "NHRC AAO REST karo" for Articles 214–222. Permanent Lok Adalat limit = ₹1 crore.',
             r='4:44 0:366-367', q='Which High Court or subordinate court rule fits?',
             f=[
                 ['25 High Courts', 'Total number of High Courts in India', 'Andhra Pradesh HC (Amaravati, 2019) is the newest.'],
                 ['Article 215', 'Declares every High Court to be a Court of Record', 'Power to punish contempt of itself.'],
                 ['Article 226', 'High Court writs for both Fundamental Rights and ordinary legal rights', 'Wider scope than Supreme Court’s Article 32.'],
                 ['Article 227', 'High Court superintendence over subordinate courts and tribunals', 'Does not cover armed forces tribunals.'],
                 ['Article 231', 'Allows Parliament to establish a common High Court for two or more States/UTs', 'E.g. Bombay HC, Gauhati HC, Punjab & Haryana HC.'],
                 ['Article 233', 'Appointment of District Judges by Governor in consultation with the High Court', 'Minimum 7 years advocate practice if direct.']
             ]),
        dict(s=0, g='Polity · PDF Mastery', after=1, t='Constituent Assembly: Interim Govt & Women Members',
             intro='Remember key 1946 Interim Government portfolios (often swapped in SSC!) and prominent women members who shaped the Constitution.',
             hint='Defence=Baldev Singh · Finance=Liaquat Ali Khan · Education=C. Rajagopalachari · Law=Jogendra Nath Mandal (1946) / Ambedkar (1947).',
             r='4:3-4 0:336-337', q='Who held this key role in 1946–47?',
             f=[
                 ['Baldev Singh', 'Minister of Defence in the 1946 Interim Government and first free Cabinet', 'Retained Defence after Independence.'],
                 ['Liaquat Ali Khan', 'Minister of Finance in the 1946 Interim Government (Muslim League)', 'Later became Pakistan’s first Prime Minister.'],
                 ['Rajendra Prasad', 'Minister of Food & Agriculture in the 1946 Interim Government', 'Also permanent President of the Constituent Assembly.'],
                 ['15 women members', 'Total women members in the Constituent Assembly of India', 'Included Sarojini Naidu, Hansa Mehta & Amrit Kaur.'],
                 ['Dakshayani Velayudhan', 'Only Dalit woman member of the Constituent Assembly', 'Advocated against untouchability and separate electorates.'],
                 ['Pingali Venkayya', 'Designer of the Indian National Flag adopted on 22 July 1947', 'Ratio of width to length is 2:3.']
             ]),
        dict(s=0, g='Polity · PDF Mastery', after=8, t='Landmark Modern Cases (2017–2024) & FR Traps',
             intro='Connect recent Constitution Bench judgments with their exact Article so you breeze through modern SSC Polity MCQs.',
             hint='Puttaswamy=Privacy (21) · Shayara Bano=Triple Talaq · Navtej=377 · Joseph Shine=Adultery · Electoral Bonds=19(1)(a).',
             r='4:40-41 0:387-390', q='Which judgment established this holding?',
             f=[
                 ['K. S. Puttaswamy (2017)', 'Declared Right to Privacy a Fundamental Right under Article 21 (9-judge bench)', 'Overruled ADM Jabalpur (1976) formally.'],
                 ['Shayara Bano (2017)', 'Struck down instant triple talaq (talaq-e-biddat) as unconstitutional', 'Followed by 2019 Act criminalising it.'],
                 ['Navtej Singh Johar (2018)', 'Read down Section 377 IPC to decriminalise consensual adult same-sex acts', 'Protected dignity & privacy under Articles 14, 15, 21.'],
                 ['Joseph Shine (2018)', 'Struck down Section 497 IPC (adultery) as violating Articles 14 and 15', 'Held it treated women as property of husbands.'],
                 ['Article 370 Verdict (2023)', 'Unanimously upheld 2019 J&K changes and Ladakh UT creation', 'Ordered Assembly elections & early statehood restoration.'],
                 ['Electoral Bonds (2024)', 'Struck down anonymous Electoral Bonds scheme as violating voter RTI under Art 19(1)(a)', 'Unanimous 5-judge Constitution Bench verdict.']
             ]),
    ]
    OUT_LESSONS.write_text(json.dumps(extra_lessons, ensure_ascii=False, separators=(',', ':')), encoding='utf-8')
    print(f'Wrote {OUT_LESSONS}: {len(extra_lessons)} new lessons, {sum(len(l["f"]) for l in extra_lessons)} facts')

if __name__ == '__main__':
    main()

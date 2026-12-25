"""Compile all 12 lectures of ancient history.pdf into deep_notes/ancient_history.json
and generate 10 high-yield Ancient History active-recall lessons (IDs 679–688)."""
import json
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
PAGES_PATH = ROOT / 'cache' / 'ancient_history_pdf' / 'pages.json'
OUT_NOTES = ROOT / 'deep_notes' / 'ancient_history.json'
OUT_LESSONS = ROOT / 'deep_notes' / 'ancient_history_extra_lessons.json'

# Keep strict watermark patterns so historical "Parmar Dynasty" (Paramaras) is NEVER stripped!
WATERMARK_RE = re.compile(
    r'^(?:TsuNami|PARMAR[’\'`]?S?\s+TOPPERS\s+BATCH.*|BY[\s\-]*PARMAR\s+SIR|PARMAR\s*SIR|'
    r'@?Parmar[\s_]*SSC|@?Parmar[\s_]*Academy|\+?91[\s\-]*7068824945|7068824945|[\s•·_]+)$',
    re.I
)

TEXT_PATCHES = [
    (14, 'added in this list in 2021.',
     'added in this list in 2021 (also named a UN Tourism "Best Tourism Village 2026" in Dec 2026; India’s National Maritime Heritage Complex is coming up at Lothal, Gujarat).'),
    (55, 'for Buddhist monks',
     'for Ajivika monks [CORRECTED — PDF misprint said Buddhist monks; Ashoka & Dasharatha dedicated Barabar & Nagarjuni caves to the Ajivika sect founded by Makkhali Gosala]'),
    (63, 'Capital: Shuktimati',
     'Capital: Kalinganagara (near Sisupalgarh, Odisha) [CORRECTED — Shuktimati was the capital of the earlier Bundelkhand Chedi Mahajanapada, not Kharavela’s Kalinga Chedi/Mahameghavahana dynasty]'),
    (64, 'Vikramaditya Paramara:',
     'Vikramaditya of Ujjain (traditionally linked to 57 BCE Vikram Samvat — note: the later Paramara dynasty ruled in the 9th–10th c. CE):'),
    (106, 'UNESCO World Heritage Site in 1987 (part of the "Great Living Chola Temples" group',
     'UNESCO World Heritage Site in 1987 (Brihadisvara Thanjavur inscribed 1987; Gangaikonda Cholapuram & Airavatesvara added in 2004 extension as the "Great Living Chola Temples" group'),
    (116, 'Gwalior Inscription (6th century AD) - Mihirkula (Hunas)',
     'Gwalior Prashasti / Sagar Tal Inscription of Mihira Bhoja (9th c. CE) [NOTE: distinct from the 6th c. CE Gwalior Sun-Temple Inscription of Huna king Mihirakula]'),
    (118, 'assumed the title \n   "Maduraikonda" (Conqueror of Madurai).',
     'assumed the title of conqueror of the Pallavas. [CORRECTED — "Maduraikonda" (Conqueror of Madurai) & "Madhurantaka" were titles of his son PARANTAKA I (907–955 CE), not Aditya I.]'),
]

APPLIED_PATCHES = set()

def clean_page(page_num: int, raw: str) -> list[str]:
    text = raw.replace('\xa0', ' ').replace('\u200b', '').replace('\ufeff', '')
    for idx, (pn, old, new) in enumerate(TEXT_PATCHES):
        if pn == page_num and old in text:
            text = text.replace(old, new, 1)
            APPLIED_PATCHES.add(idx)
    out = []
    for line in text.splitlines():
        l = ' '.join(line.split())
        if not l:
            continue
        if WATERMARK_RE.match(l):
            continue
        if re.search(r'7068824945|PARMAR[’\'`]?S?\s+TOPPERS\s+BATCH|@?Parmar[\s_]*SSC|@?Parmar[\s_]*Academy|BY[\s\-]*PARMAR\s+SIR', l, re.I):
            l = re.sub(
                r'(?:PARMAR[’\'`]?S?\s+TOPPERS\s+BATCH\s*GK/GS\s*5\.O|BY[\s\-]*PARMAR\s+SIR|PARMAR\s*SIR|@?Parmar[\s_]*SSC|@?Parmar[\s_]*Academy|\+?91[\s\-]*7068824945|7068824945|TsuNami)',
                '', l, flags=re.I
            ).strip()
            if not l or len(l) < 2:
                continue
        if l.lower() in ('tsunami', 'by- sir', 'by sir', '_ssc', '_academy', 'ssc', 'academy', 'by-', 'by', '@parmarssc'):
            continue
        out.append(l)

    merged = []
    for l in out:
        is_new = bool(re.match(r'^([•▸◦◆\-–*]|\d{1,2}[\.\)]|Edict\s*-|Note\s*:|Trick\s*:|\([a-z0-9ivx]+\)|Q\d)', l, re.I))
        if (merged and not is_new and len(merged[-1]) > 25
            and not re.search(r'[.:?!;]$', merged[-1])
            and (l[0].islower() or l[0] in '([' or merged[-1].endswith((',', 'and', 'or', 'of', 'the', 'to', 'in', 'by', 'for', 'with', 'as', 'is', 'are', 'was', 'were', 'a', 'an', '–', '—')))):
            merged[-1] += ' ' + l
        else:
            merged.append(l)
    return merged

LECTURES = [
    {
        'id': 'a01-stone-age', 'num': '01', 'pageNums': list(range(2, 8)), 'pdfRange': 'PDF pp. 2–7',
        'title': 'Stone Age: Palaeolithic, Mesolithic, Neolithic & Chalcolithic',
        'tag': 'Lecture 01 · Prehistory',
        'summary': 'Classification of prehistoric India by stone tool technology: Palaeolithic (quartzite, Bhimbetka), Mesolithic (microliths, animal domestication at Bagor/Adamgarh), Neolithic (farming, polished tools, Mehrgarh, Burzahom, Chirand), and Chalcolithic cultures (Jorwe, Ahar-Banas, Malwa).',
        'mnemonic': 'Tools order: Core/Flake (Palaeo) → Microliths (Meso) → Polished Celts + Farming (Neo) → Copper + Stone (Chalco).',
        'traps': [
            'Burzahom (J&K): famous for pit-dwellings and dog burials with masters; Chirand (Bihar): bone/antler tools; Mehrgarh (Balochistan): earliest settled agriculture.',
            'Robert Bruce Foote discovered the first Palaeolithic hand-axe in India at Pallavaram (Tamil Nadu) in 1863.',
            'Bhimbetka rock shelters (MP) were discovered by V. S. Wakankar (1957) and inscribed as a UNESCO site (2003).'
        ],
        'tables': [{
            'caption': 'Key Stone Age Periods & Signature Sites',
            'headers': ['Period', 'Hallmark', 'Key Sites'],
            'rows': [
                ['Palaeolithic', 'Hunter-gatherers, quartzite, fire', 'Bhimbetka, Bhim/Belan valley, Soan'],
                ['Mesolithic', 'Microliths, early domestication', 'Bagor (RJ), Adamgarh (MP), Sarai Nahar Rai'],
                ['Neolithic', 'Agriculture, wheel pottery, polished axes', 'Mehrgarh, Burzahom, Gufkral, Chirand, Koldihwa'],
                ['Chalcolithic', 'First metal (copper) + stone, painted pottery', 'Jorwe/Inamgaon (MH), Ahar-Banas (RJ), Malwa (MP)']
            ]
        }],
        'checks': [
            {'q': 'At which Neolithic site were pit-dwellings and burials of dogs alongside their masters discovered?',
             'opts': ['Chirand', 'Burzahom', 'Koldihwa', 'Hallur'], 'ans': 1,
             'why': 'Burzahom (Jammu & Kashmir) is famed for subterranean pit-dwellings and domestic dog burials. Chirand (Bihar) is known for bone tools.'}
        ]
    },
    {
        'id': 'a02-indus-valley', 'num': '02', 'pageNums': list(range(12, 20)), 'pdfRange': 'PDF pp. 12–19',
        'title': 'Indus Valley Civilisation (Harappan Culture)',
        'tag': 'Lecture 02 · IVC Sites',
        'summary': 'Mature Harappan urban planning (grid streets, covered drainage, citadel/lower town), Dholavira’s 3-part layout, Lothal’s dockyard, Kalibangan’s ploughed field, crafts, steatite seals, undeciphered boustrophedon script, pottery, and discoverers.',
        'mnemonic': 'R-S-G-B Rivers: Harappa (Ravi, Daya Ram Sahni 1921) · Mohenjo-Daro (Indus, R. D. Banerjee 1922) · Lothal (Bhogava) · Kalibangan (Ghaggar).',
        'traps': [
            'Dholavira (Gujarat) is India’s 40th UNESCO site (2021) AND was named a UN Tourism "Best Tourism Village 2026" (Dec 2026). Unique 3-tier city + rock-cut reservoirs + 10-sign signboard.',
            'Lothal (Gujarat) is home to India’s National Maritime Heritage Complex (NMHC) under development (Phase 1A >82% by Sep 2026).',
            'Indus people had NO knowledge of iron (Bronze Age); Chanhudaro is the ONLY Harappan city without a citadel.'
        ],
        'tables': [{
            'caption': 'Major IVC Sites, Rivers, Discoverers & Findings',
            'headers': ['Site', 'River / State', 'Key Finding'],
            'rows': [
                ['Harappa', 'Ravi (Punjab, PK)', 'Granaries, R-37 cemetery, Daya Ram Sahni (1921)'],
                ['Mohenjo-Daro', 'Indus (Sindh, PK)', 'Great Bath, Bronze Dancing Girl, Pashupati seal'],
                ['Dholavira', 'Luni/Kutch (GJ)', '3-part city, water reservoirs, UNESCO 2021 & BTV 2026'],
                ['Lothal', 'Bhogava (GJ)', 'Tidal dockyard, rice husk, bead factory, fire altars'],
                ['Kalibangan', 'Ghaggar (RJ)', 'Ploughed field, black bangles, fire altars'],
                ['Banawali / Rakhigarhi', 'Haryana', 'Terracotta plough (Banawali); largest Indian site (Rakhigarhi)']
            ]
        }],
        'checks': [
            {'q': 'Which Harappan city was uniquely divided into THREE parts (citadel, middle town, lower town) and honoured as a UN Tourism Best Tourism Village in Dec 2026?',
             'opts': ['Lothal', 'Kalibangan', 'Dholavira', 'Chanhudaro'], 'ans': 2,
             'why': 'Dholavira (Kutch, Gujarat) is the 40th UNESCO World Heritage Site (2021) and received UN Tourism’s Best Tourism Village 2026 recognition.'}
        ]
    },
    {
        'id': 'a03-vedic-age', 'num': '03', 'pageNums': list(range(22, 30)), 'pdfRange': 'PDF pp. 22–29',
        'title': 'Vedic Age: Vedas, Upanishads, Dasarajna & Society',
        'tag': 'Lecture 03 · Rigvedic to Later',
        'summary': 'Early Vedic (1500–1000 BCE, pastoral, Sapta Sindhu, flexible Varna) vs Later Vedic (1000–500 BCE, iron/PGW, agriculture, rigid Varna, Sabha/Samiti decline), the four Vedas and their Brahmanas/Upanishads, Battle of 10 Kings, and Vedic deities.',
        'mnemonic': 'Vedas: Rig (Hymns, Hotri) · Sama (Music, Udgatri) · Yajur (Rituals, Adhvaryu) · Atharva (Spells/Medicine, Brahma).',
        'traps': [
            'Satyameva Jayate comes from Mundaka Upanishad (Atharva Veda); "Vasudhaiva Kutumbakam" comes from Maha Upanishad.',
            'Battle of Ten Kings (Dasarajna) is in the 7th Mandala of Rigveda on River Parushni (Ravi) — Sudas of Bharata tribe won.',
            'Gayatri Mantra (dedicated to Savitri) is in the 3rd Mandala (sage Vishvamitra); Purusha Sukta (4 varnas) is in the 10th Mandala.'
        ],
        'tables': [{
            'caption': 'Early Vedic vs Later Vedic Shift',
            'headers': ['Feature', 'Early Vedic (1500–1000 BCE)', 'Later Vedic (1000–500 BCE)'],
            'rows': [
                ['Economy', 'Pastoral (cow = wealth)', 'Settled agriculture + iron (Shyama Ayas)'],
                ['Chief Deity', 'Indra (Purandara), Agni, Varuna', 'Prajapati, Vishnu, Rudra'],
                ['Assemblies', 'Sabha, Samiti, Vidatha powerful', 'Vidatha vanished; king hereditary'],
                ['Varna System', 'Occupation-based (flexible)', 'Birth-based (rigid) + Gotra system']
            ]
        }],
        'checks': [
            {'q': 'Which Mandala of the Rigveda mentions the Battle of Ten Kings (Dasarajna Yuddha) fought on the Parushni (Ravi) river?',
             'opts': ['3rd Mandala', '7th Mandala', '9th Mandala', '10th Mandala'], 'ans': 1,
             'why': 'The 7th Mandala describes Dasarajna Yuddha. The 3rd has Gayatri Mantra, 9th is dedicated to Soma, and 10th contains Purusha Sukta.'}
        ]
    },
    {
        'id': 'a04-jainism-buddhism', 'num': '04', 'pageNums': list(range(32, 41)), 'pdfRange': 'PDF pp. 32–40',
        'title': 'Jainism & Buddhism: Doctrines, Councils & Stupas',
        'tag': 'Lecture 04 · Heterodox Sects',
        'summary': '24 Tirthankaras (Rishabhanatha, Parshvanatha, Vardhaman Mahavira), Digambara vs Shvetambara, 2 Jain Councils; Gautama Buddha’s life symbols, Four Noble Truths, Eightfold Path, 4 Buddhist Councils, Hinayana/Mahayana/Vajrayana, key texts, and stupas.',
        'mnemonic': 'Buddhist Councils R-V-P-K: Rajagriha (483 BCE, Ajatashatru) · Vaishali (383 BCE, Kalashoka) · Pataliputra (250 BCE, Ashoka) · Kundalvana (72 CE, Kanishka).',
        'traps': [
            'Oct 2024 Classical Language Update: Both PALI (early Buddhist canon) and PRAKRIT (early Jain canon & Ashokan edicts) were conferred Classical Language status (3 Oct 2024), taking India’s total to 11.',
            '1st Jain Council = Pataliputra (Sthulabhadra, c. 300 BCE); 2nd Jain Council = Vallabhi, Gujarat (Devardhi Kshamasramana, 512 CE).',
            'Buddhacharita (Sanskrit) was written by Ashvaghosha; Tripitakas (Vinaya, Sutta, Abhidhamma) were composed in Pali.'
        ],
        'tables': [{
            'caption': 'The Four Buddhist Councils',
            'headers': ['No.', 'Place / Patron', 'President / Key Outcome'],
            'rows': [
                ['1st', 'Rajagriha · Ajatashatru', 'Mahakassapa · Vinaya & Sutta Pitaka'],
                ['2nd', 'Vaishali · Kalashoka', 'Sabakami · Sthaviravadins vs Mahasanghikas'],
                ['3rd', 'Pataliputra · Ashoka', 'Moggaliputta Tissa · Abhidhamma Pitaka'],
                ['4th', 'Kundalvana (Kashmir) · Kanishka', 'Vasumitra (Ashvaghosha VP) · Hinayana & Mahayana']
            ]
        }],
        'checks': [
            {'q': 'Which two ancient canon languages of Buddhism and Jainism received Classical Language status from the Union Cabinet on 3 October 2024?',
             'opts': ['Sanskrit and Tamil', 'Pali and Prakrit', 'Ardhamagadhi and Apabhramsha', 'Brahmi and Kharosthi'], 'ans': 1,
             'why': 'Marathi, Pali, Prakrit, Assamese, and Bengali were granted Classical Language status on 3 Oct 2024, raising the total from 6 to 11.'}
        ]
    },
    {
        'id': 'a05-mahajanapadas-magadha', 'num': '05', 'pageNums': list(range(43, 47)), 'pdfRange': 'PDF pp. 43–46',
        'title': '16 Mahajanapadas & Rise of Magadha',
        'tag': 'Lecture 05 · Second Urbanisation',
        'summary': 'Transition from Janapadas to 16 Mahajanapadas (Anguttara Nikaya & Bhagavati Sutra), geographic reasons behind Magadha’s supremacy, and the three pre-Mauryan dynasties: Haryanka (Bimbisara, Ajatashatru, Udayin), Shishunaga, and Nanda (Mahapadma Nanda, Dhana Nanda).',
        'mnemonic': 'Magadha Dynasties H-S-N-M: Haryanka → Shishunaga → Nanda → Maurya ("Haseen Maurya").',
        'traps': [
            'Asmaka (Assaka) on the Godavari river was the ONLY Mahajanapada located in South India.',
            'Udayin (Haryanka dynasty) founded Pataliputra at the confluence of the Ganga and Son rivers; Shishunaga temporarily shifted capital to Vaishali.',
            'Mahapadma Nanda is called "Ekarat" and "Sarvakshatrantaka" (destroyer of Kshatriyas); Alexander invaded in 326 BCE during Dhana Nanda’s reign (Battle of Hydaspes vs Porus).'
        ],
        'checks': [
            {'q': 'Which was the only Mahajanapada situated in South India (along the Godavari river)?',
             'opts': ['Avanti', 'Asmaka (Assaka)', 'Chedi', 'Matsya'], 'ans': 1,
             'why': 'Asmaka (capital Potana/Potali) lay between the Godavari and Narmada in the Deccan, making it the sole southern Mahajanapada.'}
        ]
    },
    {
        'id': 'a06-mauryan-empire', 'num': '06', 'pageNums': list(range(49, 58)), 'pdfRange': 'PDF pp. 49–57',
        'title': 'Mauryan Empire: Ashoka, Edicts & Administration',
        'tag': 'Lecture 06 · Mauryas',
        'summary': 'Sources (Arthashastra, Indica, Mudrarakshasa), Chandragupta Maurya, Bindusara, Ashoka’s Kalinga War (261 BCE), Dhamma, 14 Major Rock Edicts (10 locations), Pillar Edicts, Barabar & Nagarjuni caves, Saptanga theory, courts, and taxes.',
        'mnemonic': 'Edicts: Edict 1 = no animal slaughter · Edict 13 = Kalinga War · Rummindei = Lumbini tax cut · Deciphered by James Prinsep (1837).',
        'traps': [
            'CORRECTION (PDF p.55): Barabar Hill Caves (Ashoka) and Nagarjuni Caves (grandson Dasharatha) were donated to AJIVIKA monks (Makkhali Gosala’s sect) — NOT Buddhist monks!',
            'Maski, Gujarra, Nittur, and Udegolam are the rare inscriptions that mention Ashoka by his personal name "Ashoka" (most say "Devanampiya Piyadassi").',
            'Courts: Dharmasthiya (civil/personal, Vyavaharika) vs Kantakasodhana (criminal/state-vs-citizen, Pradeshta).'
        ],
        'tables': [{
            'caption': 'Key Mauryan Taxes & Administrative Terms',
            'headers': ['Term', 'Meaning'],
            'rows': [
                ['Hiranya', 'Tax paid in cash / gold'],
                ['Pranaya', 'Emergency tax'],
                ['Pindakara', 'Lump-sum tax paid in kind by villages'],
                ['Senabhaktam', 'Army maintenance tax / provisions'],
                ['Parsvam', 'Extra surcharge'],
                ['Samaharta / Sannidhata', 'Chief Revenue Collector / Chief Treasurer']
            ]
        }],
        'checks': [
            {'q': 'To which ascetic sect did Emperor Ashoka and his grandson Dasharatha donate the Barabar and Nagarjuni rock-cut caves in Bihar?',
             'opts': ['Buddhist monks', 'Digambara Jains', 'Ajivika sect', 'Pashupata Shaivites'], 'ans': 2,
             'why': 'Both Barabar (Ashoka) and Nagarjuni (Dasharatha) caves were dedicated to the Ajivika sect (founded by Makkhali Gosala). This corrects PDF p.55.'}
        ]
    },
    {
        'id': 'a07-post-mauryan', 'num': '07', 'pageNums': list(range(60, 68)), 'pdfRange': 'PDF pp. 60–67',
        'title': 'Post-Mauryan India: Native & Central Asian Dynasties',
        'tag': 'Lecture 07 · Art & Invasions',
        'summary': 'Shunga (Pushyamitra, Bharhut, Besnagar Garuda Pillar), Kanva, Satavahana (Simuka, Gautamiputra Satakarni, Chaityas/Viharas), Kalinga’s Kharavela (Hathigumpha), Indo-Greeks (Menander, Milindapanho), Shakas (Rudradaman, Junagadh Sanskrit), Parthians, Kushans (Kanishka, 78 CE), and Gandhara vs Mathura art.',
        'mnemonic': 'Invasions I-S-P-K: Indo-Greeks → Shakas → Parthians → Kushans. Eras: Vikram Samvat (57 BCE) · Shaka Samvat (78 CE).',
        'traps': [
            'CORRECTION (PDF p.63): Kharavela’s Kalinga Chedi/Mahameghavahana capital was KALINGANAGARA (near Sisupalgarh, Odisha) — Shuktimati was the earlier Bundelkhand Chedi Mahajanapada capital.',
            'Junagadh (Girnar) inscription of Rudradaman I is India’s first long inscription in pure Sanskrit (chaste Kavya prose). Hathigumpha (Kharavela) is in Prakrit.',
            'Gandhara art (grey schist, Greco-Roman/Apollo influence, calm/meditative Buddha) vs Mathura art (spotted red sandstone, indigenous, smiling/robust Buddha).'
        ],
        'tables': [{
            'caption': 'Gandhara vs Mathura Schools of Art',
            'headers': ['Feature', 'Gandhara School', 'Mathura School'],
            'rows': [
                ['Material', 'Blue-grey schist & stucco', 'Spotted red sandstone'],
                ['Influence', 'Hellenistic (Greek / Roman)', 'Purely indigenous'],
                ['Religions', 'Mainly Buddhist', 'Buddhist, Jain & Brahmanical'],
                ['Patronage', 'Shakas & Kushans (NW India)', 'Kushans (Mathura, UP)']
            ]
        }],
        'checks': [
            {'q': 'Which inscription is the earliest extensive record written in pure classical Sanskrit?',
             'opts': ['Hathigumpha Inscription', 'Junagadh Inscription of Rudradaman I', 'Besnagar Garuda Pillar', 'Nanaghat Inscription'], 'ans': 1,
             'why': 'Rudradaman I’s Junagadh (Girnar) rock inscription (c. 150 CE) is the earliest long pure-Sanskrit inscription and also records repairs to Sudarshana Lake.'}
        ]
    },
    {
        'id': 'a08-sangam-age', 'num': '08', 'pageNums': list(range(70, 75)), 'pdfRange': 'PDF pp. 70–74',
        'title': 'Sangam Age & Early South India',
        'tag': 'Lecture 08 · Tamilakam',
        'summary': 'Megalithic culture, the three Tamil Sangams under Pandya patronage (Madurai, Kapadapuram, Madurai), classic epics (Silapathikaram, Manimekalai, Tolkappiyam), Chera/Chola/Pandya royal emblems and ports, and Vattakirutal.',
        'mnemonic': 'Emblems: Chera = Bow (Vanji, Muziris) · Chola = Tiger (Uraiyur/Puhar, Karikala) · Pandya = Fish (Madurai, Korkai).',
        'traps': [
            'Tolkappiyam (oldest extant Tamil grammar text) survives from the 2nd Sangam, authored by Tolkappiyar.',
            'Silapathikaram (story of Kannagi & Kovalan) = Ilango Adigal; Manimekalai (sequel, Buddhist epic) = Sittalai Sattanar.',
            'Vattakirutal = ritual suicide by a defeated king facing north and starving to death.'
        ],
        'checks': [
            {'q': 'Who authored the ancient Tamil epic "Silapathikaram" telling the story of Kannagi and Kovalan?',
             'opts': ['Sittalai Sattanar', 'Ilango Adigal', 'Tolkappiyar', 'Thiruvalluvar'], 'ans': 1,
             'why': 'Ilango Adigal composed Silapathikaram (Chera brother of Senguttuvan). Sittalai Sattanar wrote its Buddhist sequel Manimekalai.'}
        ]
    },
    {
        'id': 'a09-gupta-empire', 'num': '09', 'pageNums': list(range(77, 85)), 'pdfRange': 'PDF pp. 77–84',
        'title': 'Gupta Empire: Golden Age, Navratnas & Administration',
        'tag': 'Lecture 09 · Classical Age',
        'summary': 'Sri Gupta to Skandagupta (Gupta Era 319–320 CE), Samudragupta’s Prayag Prashasti (Harisena), Chandragupta II Vikramaditya & his Nine Gems (Navratnas), Kumaragupta (Nalanda), Skandagupta (Huns, Sudarshana lake), decentralised Bhukti/Vishaya admin, Chata-Bhata, and Puranas.',
        'mnemonic': 'Order: Sri Gupta → Ghatotkacha → Chandragupta I → Samudragupta → Chandragupta II → Kumaragupta I → Skandagupta.',
        'traps': [
            'Fa-Hien (Faxian) visited during Chandragupta II; Hiuen Tsang (Xuanzang) visited later during Harshavardhana.',
            'Prayag Prashasti (Allahabad Pillar) by Harisena calls Samudragupta "Kaviraja"; Harisena held Kumaramatya, Mahadandanayaka, and Sandhivigrahika posts.',
            'Kumaragupta I founded Nalanda University; Skandagupta repulsed Huna invasions (Bhitari Pillar Inscription) and repaired Sudarshana Lake.'
        ],
        'tables': [{
            'caption': 'Gupta Administrative Units & Officers',
            'headers': ['Unit / Post', 'Head / Meaning'],
            'rows': [
                ['Bhukti (Province)', 'Uparika (Governor) — e.g. Tirabhukti'],
                ['Vishaya (District)', 'Vishayapati'],
                ['Vithi / Village', 'Nagarapati / Gramika'],
                ['Sandhivigrahika', 'Minister of War and Peace'],
                ['Mahadandanayaka', 'Chief Justice / Punishment officer'],
                ['Chata & Bhatta', 'Regular & irregular troops / local policing']
            ]
        }],
        'checks': [
            {'q': 'Which Gupta emperor founded the ancient Nalanda Mahavihara (University) in Bihar?',
             'opts': ['Samudragupta', 'Chandragupta II', 'Kumaragupta I', 'Skandagupta'], 'ans': 2,
             'why': 'Kumaragupta I (Shakraditya) founded Nalanda University in the 5th century CE. Skandagupta later repulsed the Hunas.'}
        ]
    },
    {
        'id': 'a10-post-gupta-deccan', 'num': '10', 'pageNums': list(range(87, 96)), 'pdfRange': 'PDF pp. 87–95',
        'title': 'Post-Gupta, Harshavardhana, Chalukyas & Rashtrakutas',
        'tag': 'Lecture 10 · Deccan & North',
        'summary': 'Decline of the Guptas, Harshavardhana (Pushyabhuti, Kannauj, Banabhatta, Xuanzang, Battle of Narmada), Ikshvakus of Vijayapuri, Badami Chalukyas (Pulakeshin II, Aihole Prashasti by Ravikirti), Rashtrakutas (Dantidurga, Krishna I, Dhruva, Govinda III, Amoghavarsha, Krishna III), and Kalachuris.',
        'mnemonic': 'Narmada defeat: Harsha ("Sakalottarapathnatha") was halted at the Narmada by Pulakeshin II (Chalukya), recorded in Ravikirti’s Aihole Inscription (634 CE).',
        'traps': [
            'Harshavardhana himself wrote 3 Sanskrit plays: Priyadarsika, Ratnavali, and Nagananda. His court poet Banabhatta wrote Harshacharita & Kadambari.',
            'Rashtrakuta founder Dantidurga performed Hiranyagarbha ritual; Amoghavarsha I wrote Kavirajamarga (earliest Kannada poetics text).',
            'Rashtrakuta Krishna III defeated Chola Parantaka I at the Battle of Takkolam (949 CE).'
        ],
        'checks': [
            {'q': 'Who composed the Aihole Prashasti describing Pulakeshin II’s victory over Harshavardhana?',
             'opts': ['Banabhatta', 'Harisena', 'Ravikirti', 'Dandin'], 'ans': 2,
             'why': 'Jain court poet Ravikirti composed the Aihole Inscription (634 CE) praising Pulakeshin II and comparing himself to Kalidasa and Bharavi.'}
        ]
    },
    {
        'id': 'a11-temple-architecture', 'num': '11', 'pageNums': [98, 99, 100, 101, 102, 103, 104, 105, 106, 108, 109, 110], 'pdfRange': 'PDF pp. 98–110',
        'title': 'Temple Architecture: Nagara, Dravida, Vesara & Caves',
        'tag': 'Lecture 11 · Art & UNESCO',
        'summary': 'Nagara (Khajuraho Panchayatana, Odisha Rekha/Pidha/Khakhara Deula, Konark Sun Temple, Maru-Gurjara/Solanki, Modhera, Rani ki Vav), Martand Sun Temple (Kashmir), Dravida (Pallava Shore Temple & Pancha Rathas, Chola Brihadisvara, Meenakshi), Vesara/Aihole (Durga & Meguti temples), Kailasa Ellora (Krishna I), and Elephanta Caves.',
        'mnemonic': 'Odisha Pagodas: White = Jagannath (Puri, Anantavarman) · Black = Konark Sun Temple (Narasimhadeva I, 24 wheels & 7 horses).',
        'traps': [
            'UNESCO Great Living Chola Temples: Brihadisvara (Thanjavur, Rajaraja I) inscribed in 1987; Gangaikonda Cholapuram (Rajendra I) & Airavatesvara (Rajaraja II) added in 2004.',
            'Rani ki Vav (Patan, Gujarat, Queen Udayamati) = UNESCO 2014, featured on the ₹100 note; Konark Sun Temple wheel = ₹10 note.',
            'Kailasa Temple (Cave 16, Ellora): world’s largest monolithic rock-cut structure, carved top-down by Rashtrakuta Krishna I.'
        ],
        'tables': [{
            'caption': 'Nagara vs Dravida vs Vesara Temple Styles',
            'headers': ['Feature', 'Nagara (North)', 'Dravida (South)', 'Vesara (Deccan)'],
            'rows': [
                ['Spire / Tower', 'Curvilinear Shikhara', 'Pyramidal Vimana', 'Hybrid (Chalukya/Hoysala)'],
                ['Boundary Wall', 'Usually absent', 'High walls + tall Gopuram', 'Mixed'],
                ['Water Tank', 'Rare (exception: Modhera)', 'Common (Kalyani/tank)', 'Occasional'],
                ['Examples', 'Khajuraho, Lingaraja, Konark', 'Brihadisvara, Shore Temple', 'Aihole, Pattadakal, Badami']
            ]
        }],
        'checks': [
            {'q': 'Which Rashtrakuta ruler commissioned the monolithic rock-cut Kailasa Temple (Cave 16) at Ellora?',
             'opts': ['Dantidurga', 'Krishna I', 'Amoghavarsha I', 'Indra III'], 'ans': 1,
             'why': 'Krishna I built the top-to-bottom carved monolithic Kailasa Temple in Dravida style during the 8th century CE.'}
        ]
    },
    {
        'id': 'a12-tripartite-cholas', 'num': '12', 'pageNums': [112, 114, 115, 116, 117, 118, 119, 120, 121], 'pdfRange': 'PDF pp. 112–121',
        'title': 'Tripartite Struggle, Palas, Senas, Pratiharas & Imperial Cholas',
        'tag': 'Lecture 12 · Early Medieval',
        'summary': 'Tripartite Struggle for Kannauj (Palas, Gurjara-Pratiharas, Rashtrakutas), Pala (Gopala, Dharmapala → Vikramashila, Devapala), Sena (Vijayasena, Ballala Sena, Gita Govinda), Pratihara (Nagabhatta I, Mihira Bhoja, Rajashekhara), and Imperial Cholas (Vijayalaya, Parantaka I, Rajaraja I, Rajendra I, Kudavolai system, land grants, Nataraja bronze).',
        'mnemonic': 'Chola Land Grants: Brahmadeya (Brahmans) · Vellanvagi (peasants) · Devadana (temples) · Pallichchhadam (Jains) · Shalabhoga (schools).',
        'traps': [
            'CORRECTION (PDF p.118): "Maduraikonda" (Conqueror of Madurai) and "Madhurantaka" were titles of PARANTAKA I (907–955 CE), NOT Aditya I!',
            'PDF p.113 was an exact duplicate of p.112 and has been deduplicated. On p.116, Mihira Bhoja’s Sagar Tal/Gwalior Prashasti (9th c.) is distinct from Huna Mihirakula’s 6th c. Gwalior Sun-Temple inscription.',
            'Rajendra I adopted "Gangaikonda" after reaching the Ganga, founded Gangaikonda Cholapuram, and launched the 1025 CE naval raid against Srivijaya.'
        ],
        'tables': [{
            'caption': 'Chola Land Grant Categories (Uttiramerur & Epigraphy)',
            'headers': ['Category', 'Granted To / Purpose'],
            'rows': [
                ['Brahmadeya', 'Brahmans'],
                ['Vellanvagi', 'Non-Brahman peasant proprietors'],
                ['Devadana (Tirunamattukkani)', 'Temples'],
                ['Pallichchhadam', 'Jain institutions'],
                ['Shalabhoga', 'Maintenance of a school']
            ]
        }],
        'checks': [
            {'q': 'Which Chola ruler assumed the title "Maduraikonda" (Conqueror of Madurai) and is associated with the Uttiramerur Inscriptions detailing the Kudavolai lottery system?',
             'opts': ['Vijayalaya', 'Aditya I', 'Parantaka I', 'Rajaraja I'], 'ans': 2,
             'why': 'Parantaka I (907–955 CE) captured Madurai (~910 CE) taking the title Maduraikonda, and issued the famous Uttiramerur inscriptions. (Corrects PDF p.118 layout.)'}
        ]
    }
]

def build():
    raw_pages = json.loads(PAGES_PATH.read_text(encoding='utf-8'))
    page_map = {pg['p']: pg['raw'] for pg in raw_pages}

    chapters = []
    total_pages = 0
    total_chars = 0
    for lec in LECTURES:
        full_pages = []
        for pno in lec['pageNums']:
            lines = clean_page(pno, page_map[pno])
            # Merge single stray caption line from image-only P107 onto P106 cleanly
            if pno == 106:
                lines.append('Dedicated Deities: Shiva (in Karnataka — Chalukya/Pattadakal transitional examples).')
            full_pages.append({'p': pno, 'lines': lines})
            total_pages += 1
            total_chars += sum(len(x) for x in lines)
        chapters.append({
            'id': lec['id'],
            'num': lec['num'],
            'pdfRange': lec['pdfRange'],
            'title': lec['title'],
            'tag': lec['tag'],
            'summary': lec['summary'],
            'mnemonic': lec['mnemonic'],
            'traps': lec['traps'],
            'tables': lec.get('tables', []),
            'checks': lec['checks'],
            'fullPages': full_pages,
        })

    assert len(APPLIED_PATCHES) == len(TEXT_PATCHES), (
        f'Not all patches applied! Applied: {sorted(APPLIED_PATCHES)} of {len(TEXT_PATCHES)}'
    )

    pack = {
        'id': 'ancient-history',
        'subjectIndex': 1,
        'title': 'Ancient History · Complete Master Notes',
        'badge': 'Full 122-Page PDF Integrated',
        'subtitle': 'All 12 lectures (122 pages) from your Ancient History PDF — watermark-free, deduplicated, offline-searchable, with verified SSC CGL 2027 corrections & Dec 2026 updates.',
        'note': '100% of your 122-page Ancient History PDF is embedded cleanly below (exact duplicate p.113 & blank dividers removed). Corrections verified: Barabar Caves = Ajivika monks (p.55), Kharavela capital = Kalinganagara (p.63), Vikram Samvat note (p.64), Great Living Chola Temples 1987/2004 (p.106), Gwalior inscriptions split (p.116), Parantaka I "Maduraikonda" (p.118), plus Dholavira UN Tourism Best Tourism Village 2026 & Pali/Prakrit Classical Languages (Oct 2024).',
        'pdfIntegrated': True,
        'chapters': chapters,
    }
    OUT_NOTES.write_text(json.dumps(pack, ensure_ascii=False, separators=(',', ':')), encoding='utf-8')
    print(f'Wrote {OUT_NOTES}: {len(chapters)} lectures, {total_pages} cleaned pages, {total_chars:,} chars, {OUT_NOTES.stat().st_size/1024:.1f} KB')
    print(f'All {len(APPLIED_PATCHES)}/{len(TEXT_PATCHES)} inline errata patches: OK')

    # 10 high-yield Ancient History active-recall lessons (IDs 679–688, s=1 History)
    extra_lessons = [
        dict(s=1, g='Ancient India · PDF Mastery', after=21, t='Stone Age Sites & Cultures (PDF Mastery)',
             intro='Prehistoric periods are classified by stone tools — Palaeolithic cores, Mesolithic microliths, Neolithic polished axes, and Chalcolithic copper-stone cultures.',
             r='1:2-7', hint='Remember Burzahom = pit dwellings, Chirand = bone tools, Bagor = domestication, Bhimbetka = rock art.',
             q='Which Stone Age sites are repeatedly tested in SSC CGL?',
             f=[
                 ['Bhimbetka', 'MP rock shelters discovered by V. S. Wakankar (1957)', 'UNESCO World Heritage Site (2003).'],
                 ['Burzahom', 'Neolithic site in J&K famous for pit-dwellings & dog burials', 'Masters were buried with domestic dogs.'],
                 ['Chirand', 'Neolithic site in Bihar known for bone and antler tools', 'Unique heavy reliance on deer-antler tools.'],
                 ['Bagor & Adamgarh', 'Earliest Mesolithic evidence of animal domestication', 'Bagor in Rajasthan; Adamgarh in MP.'],
                 ['Jorwe & Ahar-Banas', 'Major Chalcolithic cultures of Maharashtra & Rajasthan', 'Copper + stone tools with painted pottery.'],
                 ['Robert Bruce Foote', 'Discovered India’s first Palaeolithic hand-axe at Pallavaram', 'Found in Tamil Nadu in 1863.'],
             ]),
        dict(s=1, g='Ancient India · PDF Mastery', after=23, t='IVC Highlights, Dholavira 2026 & Lothal NMHC',
             intro='Indus Valley cities combined standardised bricks, covered drains, and specialised craft centres without using iron.',
             r='1:12-19', hint='Dholavira = 3 tiers + UNESCO 2021 + UN Tourism BTV 2026; Chanhudaro = no citadel.',
             q='Which IVC features and 2026 heritage recognitions matter most for SSC CGL?',
             f=[
                 ['Dholavira', '3-part Harappan city; UNESCO 40th site (2021) & UN Tourism Best Tourism Village 2026', 'Kutch, Gujarat; rock-cut reservoirs & 10-sign board.'],
                 ['Lothal (NMHC)', 'Harappan dockyard city hosting India’s National Maritime Heritage Complex', 'Bhogava river, Gujarat; Phase 1A crossed 82% in Sep 2026.'],
                 ['Chanhudaro', 'Only Harappan city without a citadel', 'Major bead-making centre in Sindh.'],
                 ['Kalibangan', 'Rajasthan site with ploughed field and black bangles', 'Situated on Ghaggar river; fire altars found.'],
                 ['Boustrophedon', 'Writing style of undeciphered Indus script (alternating direction)', 'Right-to-left then left-to-right.'],
                 ['Rakhigarhi', 'Largest Harappan site located in India (Haryana)', 'Larger than Mohenjo-Daro in some modern surveys.'],
             ]),
        dict(s=1, g='Ancient India · PDF Mastery', after=24, t='Vedic Mandalas, Upanishads & Dasarajna',
             intro='The four Vedas, their linked Upanishads, and Rigvedic Mandalas remain SSC’s highest-frequency Vedic questions.',
             r='1:22-29', hint='3rd = Gayatri, 7th = Dasarajna, 9th = Soma, 10th = Purusha Sukta.',
             q='Which Vedic texts and Rigvedic Mandalas are asked directly in exams?',
             f=[
                 ['Mundaka Upanishad', 'Source of India’s national motto "Satyameva Jayate"', 'Belongs to Atharva Veda.'],
                 ['Maha Upanishad', 'Source of "Vasudhaiva Kutumbakam" (World is one family)', 'Also linked with Atharva Veda tradition.'],
                 ['7th Mandala', 'Rigvedic Mandala mentioning Battle of Ten Kings (Dasarajna)', 'Fought on Parushni (Ravi); Sudas of Bharata won.'],
                 ['3rd Mandala', 'Rigvedic Mandala containing the Gayatri Mantra', 'Composed by sage Vishvamitra for Savitri.'],
                 ['10th Mandala', 'Rigvedic Mandala with Purusha Sukta (four varnas)', 'Added later than Mandalas 2–7 (Family Books).'],
                 ['Hotri / Udgatri', 'Priests reciting Rigveda and Samaveda hymns respectively', 'Yajurveda = Adhvaryu; Atharvaveda = Brahma.'],
             ]),
        dict(s=1, g='Ancient India · PDF Mastery', after=28, t='Buddhist & Jain Councils + Classical Languages (2024)',
             intro='Councils preserved oral canons and marked doctrinal splits, while Pali and Prakrit earned Classical Language status in October 2024.',
             r='1:32-40', hint='Buddhist R-V-P-K; Jain 1st Pataliputra, 2nd Vallabhi; Pali & Prakrit = Oct 2024.',
             q='What are the core council details and language status of Buddhism & Jainism?',
             f=[
                 ['Pali & Prakrit', 'Buddhist/Jain canon languages made Classical Languages on 3 Oct 2024', 'Part of 5 new additions bringing total to 11.'],
                 ['Rajagriha (483 BCE)', '1st Buddhist Council under Ajatashatru (Mahakassapa)', 'Compiled Vinaya and Sutta Pitakas.'],
                 ['Pataliputra (250 BCE)', '3rd Buddhist Council under Ashoka (Moggaliputta Tissa)', 'Compiled Abhidhamma Pitaka.'],
                 ['Kundalvana (72 CE)', '4th Buddhist Council under Kanishka (Vasumitra)', 'Split Buddhism into Hinayana & Mahayana.'],
                 ['Vallabhi (512 CE)', '2nd Jain Council presided by Devardhi Kshamasramana', 'Final compilation of Shvetambara Agamas.'],
                 ['Ashvaghosha', 'Author of Sanskrit Buddha biography "Buddhacharita"', 'Vice-President of the 4th Buddhist Council.'],
             ]),
        dict(s=1, g='Ancient India · PDF Mastery', after=29, t='Ashokan Edicts, Barabar Ajivikas & Mauryan Taxes',
             intro='Ashoka’s edicts pioneered state epigraphy in India; note that the Barabar & Nagarjuni caves were gifted to Ajivikas, NOT Buddhists.',
             r='1:49-57', hint='Barabar = Ajivikas; Edict 13 = Kalinga; Prinsep = 1837; Hiranya = cash/gold tax.',
             q='Which Ashokan edicts, cave recipients, and Mauryan taxes trip candidates up?',
             f=[
                 ['Ajivika sect', 'Ascetic sect gifted the Barabar & Nagarjuni caves by Ashoka & Dasharatha', 'Founded by Makkhali Gosala (NOT Buddhists!).'],
                 ['James Prinsep (1837)', 'First scholar to decipher Ashokan Brahmi inscriptions', 'Keystone of Indian epigraphy.'],
                 ['Major Rock Edict 13', 'Records the Kalinga War (261 BCE) and Ashoka’s remorse', 'Longest of the 14 Major Rock Edicts.'],
                 ['Rummindei Pillar Edict', 'Records Ashoka’s visit to Lumbini and tax reduction there', 'Located in modern Nepal.'],
                 ['Maski Inscription', 'One of four edicts using Ashoka’s personal name "Ashoka"', 'Others: Gujarra, Nittur, Udegolam.'],
                 ['Dharmasthiya / Kantakasodhana', 'Mauryan civil court and criminal/state court respectively', 'Presided by Vyavaharika and Pradeshta.'],
             ]),
        dict(s=1, g='Ancient India · PDF Mastery', after=30, t='Post-Mauryan Inscriptions, Eras & Art Schools',
             intro='Central Asian contacts brought portrait gold coins, new eras, classical Sanskrit inscriptions, and the Gandhara & Mathura art traditions.',
             r='1:60-67', hint='Kharavela = Kalinganagara; Junagadh = pure Sanskrit; Shaka Era = 78 CE.',
             q='Which post-Mauryan dynasties, inscriptions, and art schools are tested most?',
             f=[
                 ['Kalinganagara', 'Capital of Kharavela’s Kalinga Chedi (Mahameghavahana) dynasty', 'Do NOT confuse with Shuktimati (Bundelkhand Chedi).'],
                 ['Junagadh Inscription', 'Rudradaman I’s earliest long pure-Sanskrit rock inscription', 'Mentions repairs to Sudarshana Lake.'],
                 ['Garuda Pillar (Besnagar)', 'Heliodorus pillar at Vidisha honouring Lord Vasudeva', 'Indo-Greek envoy of Antialcidas under Shungas.'],
                 ['Milindapanho', 'Buddhist dialogue between Indo-Greek King Menander and Nagasena', 'Written in Pali; Menander ruled from Sialkot.'],
                 ['Shaka Era (78 CE)', 'Era associated with Kanishka; adopted as India’s National Calendar', 'Vikram Samvat began earlier in 57 BCE.'],
                 ['Gandhara vs Mathura', 'Grey schist Greco-Roman art vs red sandstone indigenous art', 'Gandhara = NW India; Mathura = UP.'],
             ]),
        dict(s=1, g='Ancient India · PDF Mastery', after=31, t='Gupta Administration, Officers & Scholarly Terms',
             intro='Gupta rule combined decentralised provinces (Bhuktis) with classical Sanskrit literature, science, and Nalanda’s founding.',
             r='1:77-84', hint='Bhukti → Uparika; Vishaya → Vishayapati; Harisena wrote Prayag Prashasti.',
             q='Which Gupta administrative terms and rulers define the Classical Age?',
             f=[
                 ['319–320 CE', 'Start of the Gupta Era under real founder Chandragupta I', 'Married Lichchhavi princess Kumaradevi.'],
                 ['Bhukti & Uparika', 'Gupta province and its provincial governor', 'e.g. Tirabhukti (North Bihar), Jejabhukti (Bundelkhand).'],
                 ['Sandhivigrahika', 'Gupta minister responsible for war and peace', 'Post held by Prayag Prashasti author Harisena.'],
                 ['Chata & Bhatta', 'Regular and irregular troops handling local policing duties', 'Exempted from entering granted lands (a-chata-bhata-pravesha).'],
                 ['Kumaragupta I', 'Gupta ruler credited with founding Nalanda University', 'Later Hun invasions repulsed by Skandagupta.'],
                 ['Fa-Hien (Faxian)', 'Chinese pilgrim who visited during Chandragupta II', 'Xuanzang visited later under Harshavardhana.'],
             ]),
        dict(s=1, g='Ancient India · PDF Mastery', after=32, t='Sangam Epics, Kingdoms & Rituals',
             intro='Three Sangam assemblies under Pandya kings shaped classical Tamil literature, twin epics, and maritime trade across Rome and SE Asia.',
             r='1:70-74', hint='Chera = Bow, Chola = Tiger, Pandya = Fish; Tolkappiyam = grammar.',
             q='Which Sangam works, royal emblems, and customs appear in SSC CGL?',
             f=[
                 ['Tolkappiyam', 'Oldest surviving Tamil grammar text (2nd Sangam)', 'Authored by Tolkappiyar.'],
                 ['Silapathikaram', 'Tamil epic of Kannagi & Kovalan by Ilango Adigal', 'Set in Chola/Pandya/Chera realms.'],
                 ['Manimekalai', 'Buddhist sequel epic written by Sittalai Sattanar', 'Daughter of Kovalan and Madhavi.'],
                 ['Bow / Tiger / Fish', 'Royal emblems of Cheras, Cholas, and Pandyas respectively', 'Capitals: Vanji, Uraiyur/Puhar, Madurai.'],
                 ['Vattakirutal', 'Tamil ritual of a defeated king starving to death facing north', 'Honour-bound martial custom of Sangam age.'],
             ]),
        dict(s=1, g='Ancient India · PDF Mastery', after=33, t='Temple Architecture Styles & UNESCO Sites',
             intro='Indian temple traditions split into Nagara (North), Dravida (South), and Vesara (Deccan), with standout Odisha and Maru-Gurjara schools.',
             r='1:98-110', hint='White = Puri Jagannath; Black = Konark; Great Living Chola = 1987 + 2004.',
             q='Which temples, builders, and architectural signatures are SSC favourites?',
             f=[
                 ['Konark Sun Temple', 'Odisha "Black Pagoda" built by Narasimhadeva I (Eastern Ganga)', '24 sundial wheels & 7 horses; on ₹10 note.'],
                 ['Jagannath Temple (Puri)', 'Odisha "White Pagoda" built by Anantavarman Chodaganga Deva', 'Part of the Char Dham.'],
                 ['Mukteswara Temple', '10th c. "Gem of Odisha Architecture" with unique Torana arch', 'Traditionally linked to Somavamshi Yayati I.'],
                 ['Kailasa Temple (Ellora)', 'Cave 16 — world’s largest monolithic top-down rock-cut temple', 'Built by Rashtrakuta Krishna I (8th c. CE).'],
                 ['Great Living Chola Temples', 'Thanjavur Brihadisvara (UNESCO 1987) + 2004 extensions', 'Added in 2004: Gangaikonda Cholapuram & Airavatesvara.'],
                 ['Rani ki Vav', '7-storey stepwell in Patan (GJ) by Queen Udayamati', 'UNESCO 2014; featured on the ₹100 note.'],
             ]),
        dict(s=1, g='Ancient India · PDF Mastery', after=34, t='Tripartite Struggle, Pratiharas & Imperial Cholas',
             intro='From 8th–10th c. CE, Palas, Pratiharas, and Rashtrakutas fought over Kannauj, while the Cholas perfected village democracy and naval power.',
             r='1:112-121', hint='Parantaka I = Maduraikonda + Uttiramerur; Dharmapala = Vikramashila; Mihira Bhoja = Adivaraha.',
             q='Which rulers, titles, and land grants define early medieval India?',
             f=[
                 ['Parantaka I', 'Chola king who took "Maduraikonda" title & issued Uttiramerur inscriptions', 'Defeated by Krishna III at Takkolam (949 CE).'],
                 ['Kudavolai system', 'Chola village-committee election method using palm-leaf lottery', 'Recorded in Uttiramerur inscriptions (TN).'],
                 ['Brahmadeya / Devadana', 'Chola tax-free land grants to Brahmans and temples respectively', 'Shalabhoga = schools; Pallichchhadam = Jains.'],
                 ['Dharmapala', 'Pala ruler who founded Vikramashila University (Bihar)', 'Assumed "Uttarapatha Swami" after taking Kannauj.'],
                 ['Mihira Bhoja (Bhoja I)', 'Greatest Gurjara-Pratihara ruler; title "Adivaraha"', 'Celebrated in 9th c. Sagar Tal / Gwalior Prashasti.'],
                 ['Rajendra I', 'Chola emperor who founded Gangaikonda Cholapuram & raided Srivijaya', '1025 CE naval expedition across Bay of Bengal.'],
             ]),
    ]

    for ex in extra_lessons:
        assert len(ex['f']) >= 4 and ex['q'].endswith('?'), ex['t']
        ans_set = [r[0] for r in ex['f']]
        q_set = [r[1] for r in ex['f']]
        assert len(ans_set) == len(set(ans_set)), f'Duplicate answers in {ex["t"]}'
        assert len(q_set) == len(set(q_set)), f'Duplicate clues in {ex["t"]}'

    OUT_LESSONS.write_text(json.dumps(extra_lessons, ensure_ascii=False, indent=2), encoding='utf-8')
    print(f'Wrote {OUT_LESSONS}: {len(extra_lessons)} new lessons, {sum(len(l["f"]) for l in extra_lessons)} facts')

if __name__ == '__main__':
    build()

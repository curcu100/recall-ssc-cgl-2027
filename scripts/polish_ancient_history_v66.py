#!/usr/bin/env python3
"""
v6.6.0 Ancient History Full Audit, Inline SVG Diagrams, Tables & Single-Source-of-Truth
(+ Economics p.3 Adam Smith titled table polish).

Idempotent: running twice produces byte-identical deep_notes/ancient_history.json
and deep_notes/economics.json.
"""
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
AH_PATH = ROOT / "deep_notes" / "ancient_history.json"
EC_PATH = ROOT / "deep_notes" / "economics.json"


def polish_economics_p3(ec_data):
    pages = {fp["p"]: fp for ch in ec_data["chapters"] for fp in ch.get("fullPages", [])}
    p3 = pages[3]
    p3["tables"] = [
        p3["tables"][0],
        {
            "caption": "Adam Smith — Father of Microeconomics & Core Ideas (PDF p.3)",
            "headers": ["Concept / Work", "Meaning"],
            "rows": [
                ["Title & Key Book", "Father of Microeconomics · The Wealth of Nations (1776)"],
                ["Invisible Hand", "Markets regulate themselves via demand & supply forces, yielding efficient outcomes"],
                ["Market Economy", "Individuals pursuing self-interest unintentionally promote overall economic welfare"],
                ["Laissez-faire Policy", "Advocated minimal government interference in economic activities"],
            ],
        },
    ]
    p3["lines"] = [
        "Socialist Economy (Centrally Planned Economy)",
        "• Government controls and makes decisions regarding production, exchange, and consumption of goods and services (e.g., USSR).",
        "• Concept of Socialism given by Karl Marx — radical form of socialism (Books: “Das Kapital”, “The Communist Manifesto”).",
        "Spillover Effect",
        "• Macroeconomics considers the “spillover effect”, where an event in one part of the economy (or world) impacts others (e.g., the Great US Depression affecting other economies).",
    ]


def polish_ancient_history(data):
    pages = {fp["p"]: fp for ch in data["chapters"] for fp in ch.get("fullPages", [])}

    def set_page(p, lines=None, tables=None, diagrams=None):
        fp = pages[p]
        if lines is not None:
            fp["lines"] = lines
        if tables is not None:
            fp["tables"] = tables
        if diagrams is not None:
            fp["diagrams"] = diagrams

    # --- p.2: Division of History SVG + clean non-duplicate prose ---
    set_page(
        2,
        diagrams=["pg_a02_stone_timeline"],
        lines=[
            "• Archaeology studies material remains obtained through excavation (no deciphered written records); History begins with deciphered written evidence.",
            "• James Mill (“The History of British India”, 1817) famously divided Indian history into Hindu, Muslim & British periods.",
        ],
    )

    # --- p.7: Stone Age/Chalcolithic Map Sites Table (from skipped PDF pp.8-9 maps!) ---
    set_page(
        7,
        tables=[
            {
                "caption": "Key Prehistoric Sites from PDF Maps (Mesolithic, Neolithic & Chalcolithic · pp.8–9)",
                "headers": ["Period", "Region", "Major Sites"],
                "rows": [
                    ["Mesolithic", "Rajasthan / MP / Gujarat", "Bagor (largest microlithic site), Tilwara · Bhimbetka, Adamgarh · Langhnaj"],
                    ["Mesolithic", "UP / East / South", "Damdama, Mahadaha, Sarai Nahar Rai, Chopani Mando · Birbhanpur · Sanganakallu, Renigunta, Teri"],
                    ["Neolithic", "NW / Kashmir / Bihar / NE", "Mehrgarh, Burzahom, Gufkral · Koldihwa, Mahagara, Lahuradeva, Chirand · Daojali Hading"],
                    ["Neolithic", "Deccan & South India", "Utnur, Piklihal, Maski, Hallur, Brahmagiri, Sanganakallu, Paiyampalli, Tekkalakota"],
                    ["Chalcolithic", "RJ / MP / MH / GJ / East", "Ahar/Banas, Gilund, Balathal, Ganeshwar · Kayatha, Navdatoli, Eran · Jorwe, Daimabad, Inamgaon, Nevasa · Rangpur, Prabhas Patan · Chirand, Pandu Rajar Dhibi"],
                ],
            }
        ],
        lines=[
            "Regional Chalcolithic Cultures",
            "• Jorwe (Maharashtra) · Ahar–Banas–Gilund (Rajasthan) · Kayatha, Malwa & Eran (Madhya Pradesh, extending into Maharashtra) · Prabhas & Rangpur (Gujarat).",
        ],
    )

    # --- p.12: IVC Compass SVG (drops redundant cardinal table; keeps full Phases table!) ---
    set_page(
        12,
        diagrams=["pg_a12_ivc_compass"],
        tables=[t for t in pages[12]["tables"] if "Phases" in t.get("caption", "")],
        lines=[
            "• Indus Valley Civilisation (2500–1750 BCE, Bronze Age) named by John Marshall (Director, ASI).",
            "• 1st ASI Chairman: Alexander Cunningham (Father of Indian Archaeology; identified ancient Taxila) · 1st Female ASI Director: Debala Mitra.",
            "• Key Discoveries: Harappa (1st site, 1921, Dayaram Sahni) · Mohenjodaro (1922, Rakhal Das Banerjee; “Garden of IVC / Oasis of Sindh”).",
            "• Hakra river shift drove transition from Mature to Late Harappan; Cholistan sites (Bahawalpur, Pakistan) largely abandoned ~1800 BCE.",
        ],
    )

    # --- p.13: Fix Dholaviro typo, duplicate Citadel heading & stranded Lower Town ---
    set_page(
        13,
        lines=[
            "Agriculture & Animal Domestication",
            "• Major Crops: Wheat, Barley, Cotton (Sindon), Lentil, Chickpea, Sesame, Millet, Rice, Garlic.",
            "• Ploughed field: Kalibangan (Rajasthan) — two right-angled furrow sets for multi-cropping; oxen/bulls used. Terracotta plough models: Cholistan & Banawali.",
            "• Domesticated: Sheep, goat, buffalo, pig, bull, ox (plus boar, gharial, deer, fish, fowl bones). No conclusive evidence of cow; horse bone reported only at Surkotada (Gujarat).",
            "Town Planning & Two-Part Urban Layout",
            "• Standardised burnt bricks in ratio 1 : 2 : 4. Water reservoir: Dholavira (Gujarat).",
            "• Citadel / Acropolis: Smaller, elevated western mound, fortified for administrative, religious & ceremonial structures (granaries, assembly halls, public baths) protecting ruling elites from floods & enemies.",
            "• Lower Town: Larger, lower fortified area meant for residential buildings.",
        ],
    )

    # --- p.22: Vedas Tree SVG (replaces duplicate sub-division table) + full Boghazkoi/Tilak facts ---
    set_page(
        22,
        diagrams=["pg_a22_vedas_tree"],
        tables=[],
        lines=[
            "Vedic Age (1500–500 BCE · Iron Age)",
            "• Early Vedic / Rigvedic (1500–1000 BCE): Pastoral community; only Rigveda compiled. Later Vedic (1000–600 BCE): Sama, Yajur & Atharva Vedas compiled.",
            "• Boghazkoi Inscription (Türkiye): Mentions Indra, Varuna, Mitra & Nasatya — supports Central Asian migration theory (one branch toward Europe, one toward India).",
            "• Language: Sanskrit. Oldest related Aryan text: Avesta / Zend-Avesta (Iran).",
            "• Nature of Vedas: Derived from Sanskrit root “Vid” (to know); Apaurusheya (not man-made, divine); passed orally (Shruti) across generations.",
            "• Bal Gangadhar Tilak: Authored “The Arctic Home in the Vedas” (argued Aryans originated near the Arctic; “all Indians were Aryans”).",
        ],
    )

    # --- p.25: Keep full tables, add Upanishads = Vedanta detail cleanly ---
    set_page(
        25,
        lines=[
            "• Atharva Veda Upanishads: Mundaka (source of “Satyameva Jayate”; longer than Mandukya), Maha Upanishad Ch. 6 (source of “Vasudhaiva Kutumbakam” — the whole world is one family), Mandukya.",
            "• Upanishads (also known as Vedanta) hold the philosophical teachings of the Vedas; Vedangas are the 6 tools to understand Vedas.",
            "• Rigveda Geography: Mentions Himvanta (Himalayas), Hindu Kush, and Sapta Sindhu (seven rivers).",
        ],
    )

    # --- p.27: Add missing pottery & manual-labour detail, zero dupe with tables ---
    set_page(
        27,
        lines=[
            "• Rigvedic Religion: Naturalistic polytheism (nature worship); NO idol worship, NO animal worship; performed sacrificial prayers. Pottery: Ochre / Black-and-Red Ware.",
            "• Later Vedic Expansion (1000–600 BCE): Punjab → Western UP (Upper: Kuru, Middle: Panchala) → Eastern UP Doab, driven by iron weapons (Krishna / Shyam Ayas — “Ayas” = metal) & horses.",
            "• Rigvedic River Mentions: Ganga 1× · Yamuna 3× · Saraswati 50+×.",
            "• Agriculture: Chief livelihood (even king did manual labour in the field). Terms: Vrihi (rice) · Godhuma (wheat) · Yava (barley) · Dhanya (grains & cereals).",
        ],
    )

    # --- p.32: Tirthankaras SVG + 7 Reasons for Origin Table + clean Mahavira profile ---
    set_page(
        32,
        diagrams=["pg_a32_tirthankaras"],
        tables=[
            {
                "caption": "Seven Reasons for Origin of Jainism & Buddhism (PDF p.32)",
                "headers": ["Factor", "Why Heterodox (Nastika) Sects Rose"],
                "rows": [
                    ["Brahmanical Dominance", "Rejected ritualistic interpretation of the Vedas & Brahmanical supremacy"],
                    ["Agrarian Economy & Coins", "Vedic animal sacrifices hurt farming; punch-marked coins enriched Vaishya traders who financed non-violent faiths"],
                    ["Varna System", "Rejected birth-based hierarchy & promoted equality (Jainism linked Varna to Karma/actions)"],
                    ["Ahimsa (Non-violence)", "Strict emphasis on non-violence across both philosophies"],
                    ["Kshatriya Leadership", "Both Mahavira & Buddha were Kshatriyas — reacting against Brahmanical supremacy"],
                    ["Heterodox (Nastika) Philosophy", "Unlike orthodox traditions, rejected the infallibility & authority of the Vedas"],
                    ["Concept of God", "Neither accepts a supreme creator God (Jainism: perfected souls; early Buddhism: agnostic)"],
                ],
            }
        ],
        lines=[
            "Vardhamana Mahavira (24th Tirthankara · “Nayaputta”)",
            "• Birth: ~540 BCE, Kundagram (Vaishali, Bihar) · Death: 468 BCE, Pavapuri (Bihar, age 72).",
            "• Family: Father Siddhartha (Jnatrika Kshatriya clan) · Mother Trishala (Licchavi princess) · Wife Yashoda · Daughter Priyadarshana (Anojja), married Jamali (Mahavira's 1st disciple).",
            "• Renunciation: Left home at age 30 alongside Makkhali Gosala.",
        ],
    )

    # --- p.33: Keep full tables + add Triratnas / Chaturyama Dharma details ---
    set_page(
        33,
        lines=[
            "• Mahavira Enlightenment & 1st Sermon: At age 42 under a Sal tree at Jambhikagrama (Rijupalika river, Bihar); 1st sermon at Pava, Kushinagar (UP). Note: Rigveda mentions only Rishabhadev (1st) and Arishtanemi (22nd).",
            "• Ajivika Sect: Founded by Makkhali Gosala — extreme fatalism (niyati/fate) and severe asceticism.",
            "• Jain Triratnas (3 Jewels to Moksha): Right Knowledge (Samyak Jnana) · Right Faith (Samyak Darshana) · Right Conduct (Samyak Charitra).",
            "• Fifth Vow Note: Mahavira added Brahmacharya (celibacy/fidelity) to the 4 vows (Chaturyama Dharma) taught by Parshvanath.",
            "• Digambara vs Shvetambara Split: Severe Magadha famine led Chandragupta Maurya & Bhadrabahu to Shravanabelagola (Chandragiri hills, Karnataka — Sallekhana ritual fasting) → Digambaras (sky-clad); Sthulabhadra stayed in Magadha → Shvetambaras (white-clad). Core texts: Angas.",
        ],
    )

    # --- p.36: Triratna & 4 Noble Truths SVG + 6 Mudras of Buddha TABLE (previously missing!) ---
    councils_tbl = next(t for t in pages[36]["tables"] if "Councils" in t.get("caption", ""))
    set_page(
        36,
        diagrams=["pg_a36_buddha_triratna"],
        tables=[
            {
                "caption": "Six Mudras of Buddha — Guide to Enlightenment (PDF p.36)",
                "headers": ["#", "Mudra", "Literal Gesture", "Meaning / Symbolism"],
                "rows": [
                    ["1", "Dharmachakra", "“Teaching Wheel”", "Represents the Buddha's first sermon & teachings"],
                    ["2", "Abhaya", "“Fearless”", "Protection, peace & overcoming fear"],
                    ["3", "Bhumisparsha", "“Touching the Earth”", "Calls Earth to witness Buddha's enlightenment"],
                    ["4", "Varada", "“Generosity”", "Giving, charity & compassion"],
                    ["5", "Dhyana", "“Meditation”", "Contemplation, balance & inner peace"],
                    ["6", "Vitarka", "“Discussion / Teaching”", "Reasoned discussion & transmission of teachings"],
                ],
            },
            councils_tbl,
        ],
        lines=[
            "Major Disciples of Gautam Buddha",
            "• Sariputta · Ananda · Upali · Mahakasyapa · Moggallana · Subhuti.",
        ],
    )

    # --- p.37: Keep Sects table + full Tripitaka & Pali texts ---
    set_page(
        37,
        lines=[
            "Tripitaka (“Three Baskets” of Buddhist Texts)",
            "• 1. Sutta Pitaka: Buddha's sermons & dialogues compiled by Ananda; 5 Nikayas (Digha, Majjhima, Samyutta, Anguttara, Khuddaka).",
            "• 2. Vinaya Pitaka: Monastic codes and rules of discipline.",
            "• 3. Abhidhamma Pitaka: Philosophical interpretation of the Sutta Pitaka.",
            "Key Pali Literature",
            "• Milindapanho (dialogue: Indo-Greek king Menander/Milinda & monk Nagasena) · Visuddhimagga (Buddhaghosa) · Nettipakarana · Dipavamsa (oldest Sri Lankan chronicle) · Mahavamsa (5th c. CE epic by monk Mahanama).",
        ],
    )

    # --- p.44: Seven Factors SVG + clean Vajji & Supremacy note ---
    set_page(
        44,
        diagrams=["pg_a44_mahajanapadas"],
        lines=[
            "• Vajji Confederation: Composed of 8 clans — three most powerful were Jnatrika, Videha, and Lichchhavi.",
            "• Power Shift: Kasi was earliest dominant Mahajanapada → followed by Kosala → finally Magadha rose supreme.",
        ],
    )

    # --- p.55: Strip [CORRECTED: ...] meta-note! Keep clean factual phrasing ---
    set_page(
        55,
        lines=[
            "• Barabar Hill Caves (Ashoka) & Nagarjuni Caves (grandson Dasharatha Maurya) in Bihar: oldest surviving rock-cut caves in India, built for Ajivika monks (incl. Lomas Rishi Cave).",
            "• Nigali Sagar Inscription (Nepal): Ashoka rebuilt the Konagamana / Kanakamuni Stupa · Rummindei (Lumbini) Pillar: commemorates Buddha's birthplace; Ashoka reduced local village tax (Bhaga) to ⅛.",
        ],
    )

    # --- p.56: Mauryan Provinces SVG + TRICK TABLE (PCS TWO C) + Keep Officers Table! ---
    officers_tbl = next(t for t in pages[56]["tables"] if "Officers" in t.get("caption", ""))
    set_page(
        56,
        diagrams=["pg_a56_mauryan_provinces"],
        tables=[
            officers_tbl,
            {
                "caption": "TRICK: PCS TWO C — Megasthenes’ 7 Classes of Mauryan Society (PDF p.56)",
                "headers": ["Letter", "Social Class", "Notes"],
                "rows": [
                    ["P", "Philosophers", "Scholars & priests"],
                    ["C", "Cultivators / Farmers", "Largest class (agriculture)"],
                    ["S", "Shepherds & Hunters", "Pastoral & forest dwellers"],
                    ["T", "Traders", "Merchants & artisans"],
                    ["W", "Warriors", "Standing army / soldiers"],
                    ["O", "Overseers (Spies)", "Reported state affairs to king"],
                    ["C", "Councillors", "Advisers & high administrators"],
                ],
            },
        ],
        lines=[
            "• Megasthenes (“Indica”): Municipal administration had 6 committees × 5 members; Army also had 6 committees × 5 members.",
            "• Kautilya's Saptanga Theory: 7 limbs of state (King, Ministers, Territory, Forts, Treasury, Military, Allies — see p.55 table).",
        ],
    )

    # --- p.62: Restore Bhaja/Kanheri/Karla/Ajanta/Bharhut/Symbolic->Anthropomorphic ---
    set_page(
        62,
        lines=[
            "Satavahana & Ikshvaku Art",
            "• Rock-cut Chaityas & Viharas in Maharashtra: Bhaja, Kanheri & Karla caves; initial excavation of Ajanta Caves began.",
            "• Amaravati School of Art (Krishna–Godavari valley; Amaravati & Nagarjunakonda stupas, AP): white marble-like limestone with intricate narrative Jataka carvings.",
            "• Symbolic Phase (Hinayana — Sanchi, Bharhut, early Amaravati): Buddha shown via empty throne, footprints, Bodhi tree, or Dharmachakra (no human form).",
            "• Anthropomorphic Phase (Mahayana — Kushan / Kanishka era): First human-form Buddha statues in Mathura & Gandhara schools, later adopted at Amaravati.",
            "Chedi Dynasty (Kalinga)",
            "• King Kharavela · Hathigumpha inscription at Udayagiri–Khandagiri twin hills (Bhubaneswar, Odisha).",
        ],
    )

    # --- p.63: Clean [CORRECTED — ...] meta-note + fix stranded Central Asian heading ---
    set_page(
        63,
        lines=[
            "• Region: Kalinga (modern-day Odisha) · Capital: Kalinganagara (near Sisupalgarh, Odisha; note Shuktimati belonged to the earlier Bundelkhand Chedi Mahajanapada) · 1st century BCE.",
            "Invasions from Central Asia (2nd Century BCE Onwards)",
            "• Causes (~200 BCE): Construction of the Great Wall of China & weakening of the Seleucid Empire pushed nomadic tribes west of China toward Iran and India.",
            "Indo-Greeks (Bactrians)",
            "• First to cross the Hindu Kush mountains. Most famous ruler: Menander / Milinda (capital: Sialkot; embraced Buddhism; dialogue with monk Nagasena recorded in “Milindapanho”).",
            "• Coins: First to issue gold coins & portrait coins attributable to specific kings; Demetrius issued bilingual-inscription coins.",
            "• Hellenistic Art: Influenced Gandhara style (Apollo-like wavy hair & calm, meditative expression).",
            "Garuda Pillar Inscription (Besnagar / Vidisha, MP)",
            "• Erected by Heliodorus (ambassador of Indo-Greek ruler Antialcidas of Taxila) in honour of Lord Vasudeva (Vishnu) during the 14th regnal year of Shunga ruler Bhagabhadra.",
        ],
    )

    # --- p.70: Tamilakam Muvendar SVG + Megalithic table & clean prose ---
    set_page(
        70,
        diagrams=["pg_a70_tamilakam_map"],
        lines=[
            "• South India Megalithic Age (Iron Age, ~2500–500 BCE): Transitioned directly to Iron Age (no distinct Bronze Age) with large stone burials; pastoral community with secondary agriculture; Black-and-Red Ware pottery.",
            "• Recorded history of South India begins with the Chera, Pandya & Chola dynasties (Muvendar — see overview diagram above).",
        ],
    )

    # --- p.71: Sangam Literature SVG + clean prose (zero dupe) ---
    set_page(
        71,
        diagrams=["pg_a71_sangam_lit"],
        lines=[
            "• Sangam Age (3rd c. BCE – 3rd c. CE): Tamil assemblies (Muchchangam) held south of Krishna & Tungabhadra rivers; all 3 patronised by the Pandyas.",
            "• No texts survive from the 1st Sangam. Patinenmelkanakku preserves the oldest surviving Tamil poems; Tolkappiyam (by Tolkappiyar, 2nd Sangam) is the earliest Tamil grammar.",
            "• Ashtadhyayi (~400 BCE, Maharishi Panini): Oldest and most authentic treatise on Sanskrit grammar (5th–4th c. BCE).",
        ],
    )

    # --- p.73: Chera / Chola / Pandya Comparison Table + Social Classes Table ---
    social_tbl = next(t for t in pages[73]["tables"] if "Social Classes" in t.get("caption", ""))
    set_page(
        73,
        tables=[
            {
                "caption": "Cheras, Cholas & Pandyas — Sangam Kingdoms Compared (PDF p.73)",
                "headers": ["Kingdom", "Capital & Port", "Emblem", "Key Rulers & Facts"],
                "rows": [
                    ["Cheras (Kerala/TN)", "Vanji / Karur · Ports: Muziris, Tondi", "Bow & Arrow", "Senguttuvan (“Red Chera”, Kannagi / Pattini cult) · Pugalur inscr."],
                    ["Cholas (Cholamandalam)", "Uraiyur & Puhar (Kaveripattinam)", "Tiger", "Earliest: Elara · Greatest: Karikala (Battle of Venni) · Cotton trade & navy"],
                    ["Pandyas (TN)", "Madurai (Vaigai) · Port: Korkai", "Fish", "1st mentioned by Megasthenes (pearls) · Roman trade"],
                ],
            },
            social_tbl,
        ],
        lines=[
            "• Note: Karikala defeated the combined armies of the Cheras and Pandyas at the Battle of Venni along the Kaveri river. Uraiyur was famous for cotton cloth trade.",
        ],
    )

    # --- p.78: Restore full Samudragupta battles (Aryavarta 3+9, Atavika, Meghavarman) ---
    set_page(
        78,
        lines=[
            "Samudragupta (Undefeated in Battle)",
            "• Prayag Prashasti Campaigns: Two phases in Aryavarta (North India) — 1st defeated 3 rulers (Achyuta, Nagasena, Kotakulaja / Ganapatinaga); 2nd defeated 9 rulers. Also subdued Atavika (forest) kingdoms, frontier states, and republics.",
            "• Titles & Coins: “Napoleon of India” (V. A. Smith), Param Bhagavata, Sarva-raj-ochchhetta (uprooter of all kings), Lichchhavi, Kaviraja; shown playing the Veena on coins.",
            "• Diplomacy: Allowed Meghavarman (Buddhist king of Ceylon/Sri Lanka) to build a monastery at Bodh Gaya → called “Anukampavan” (Compassionate).",
            "Chandragupta II (380–415 CE)",
            "• Gained power after killing his brother Ramagupta and defeating the Shaka invader.",
        ],
    )

    # --- p.87: Remove dup decline heading, fix stranded Pushyabhuti heading + Vardhana Table ---
    set_page(
        87,
        tables=[
            {
                "caption": "Pushyabhuti (Vardhana) Dynasty & Harshavardhana (PDF p.87)",
                "headers": ["Ruler / Event", "Key Details"],
                "rows": [
                    ["Founder & Base", "Pushyabhuti · Thanesar (Haryana)"],
                    ["Prabhakaravardhana", "Sons: Rajyavardhana (eldest), Harshavardhana · Daughter: Rajyashri (m. Grahavarman, Maukhari of Kannauj)"],
                    ["Kannauj Crisis", "Devagupta (Malwa) & Shashanka (Gauda) killed Grahavarman & Rajyavardhana; Harsha avenged by defeating Shashanka"],
                    ["Harshavardhana (606–647 CE)", "Capital: Kannauj · Shaivite & Buddhist patron · Title: “Sakalottarapathanatha” · Marriage alliance w/ Dhruvasena II (Maitraka)"],
                    ["Battle of Narmada (~618 CE)", "Pulakeshin II (Badami Chalukya) defeated Harsha (Aihole Prashasti, 634 CE by Ravikirti)"],
                ],
            }
        ],
        lines=[
            "Main Reasons for Decline of the Gupta Empire",
            "• Repeated Huna (Central Asian nomadic) invasions and feudatories declaring independence were the two biggest causes.",
            "• Economic weakness (declining trade) and weak successors after Skandagupta accelerated the collapse.",
        ],
    )

    # --- p.91: Remove leaked Pallava Architecture line & fix stranded heading ---
    set_page(
        91,
        lines=[
            "Rashtrakuta Dynasty (753–973 CE)",
            "• Capital: Manyakheta (present-day Malkhed, Karnataka). Renowned for military power, literature, Jainism & Shaivism.",
            "Dantidurga (735–756 CE)",
            "• Founded the dynasty by defeating Kirtivarman II (last Badami Chalukya). Titles: Prithvivallabha, Rajadhiraja.",
            "• Sanjan Copper Plate: Records victories over Kalinga, Malava, Lata, Tanka, Koshala & Gurjara king Nagabhata I.",
            "• Performed Hiranyagarbha (“Golden Womb”) ritual at Ujjain to claim Kshatriya status.",
            "Krishna I (756–774 CE)",
            "• Uncle & successor of Dantidurga; patron of Shaivism; built Kailasanatha Temple at Ellora (Aurangzeb later failed to demolish it).",
            "Govinda II",
            "• Son of Krishna I; short, weak reign with no major victories.",
        ],
    )

    # --- p.94: Convert flattened Rashtrakuta successors table string into real HTML Table! ---
    set_page(
        94,
        tables=[
            {
                "caption": "Dynasties Emerging After the Rashtrakutas (PDF p.94)",
                "headers": ["Dynasty", "Region", "Relation to Rashtrakutas"],
                "rows": [
                    ["Western Chalukyas (Kalyani)", "Karnataka", "Direct successors"],
                    ["Paramaras (Parmar)", "Malwa", "Former feudatories"],
                    ["Kalachuris (Tripuri)", "Madhya Pradesh", "Regional beneficiaries"],
                    ["Yadavas (Seuna)", "Maharashtra", "Former feudatories"],
                    ["Eastern Chalukyas", "Andhra Pradesh", "Strengthened & expanded into vacuum"],
                    ["Cholas", "Tamil Nadu", "Rose as southern imperial power"],
                ],
            }
        ],
        lines=[
            "Paramara (Parmar) Dynasty",
            "• Region: Malwa · Capital: Dhara · Ex-feudatories of Rashtrakutas.",
            "• Famous Ruler: Raja Bhoja (Malwa Nagara architecture; 32-ft bronze statue at Upper Lake, Bhopal, MP).",
        ],
    )

    # --- p.98: Nagara Elevation SVG + clean Urushringa typo ---
    set_page(
        98,
        diagrams=["pg_a98_nagara_arch"],
        lines=[
            "Temple Architecture — Nagara Style (5th c. CE, Himalayas to Vindhyas)",
            "• Emerged in the Gupta period across North India (label diagram above shows Jagati, Adhisthana, Garbhagriha, Shikhara, Urushringa, Amalaka, Kalasha, Antarala & Mandapas).",
            "• Key Terms: Garbhagriha (innermost deity sanctum) · Shikhara (curvilinear beehive spire) · Urushringa (miniature side spirelets) · Amalaka (ribbed stone disc) · Kalasha (pot finial) · Mandapa & Antarala (pillared hall & vestibule) · Jagati (raised stone plinth).",
            "Kandariya Mahadeva Temple (Khajuraho, Chhatarpur, MP)",
            "• Western Group · Built by Chandela King Vidyadhara (~1025–1050 CE) · Dedicated to Lord Shiva (marble Shiva Linga).",
        ],
    )

    # --- p.99: Remove stranded Lakshmana Temple caption ---
    set_page(
        99,
        lines=[ln for ln in pages[99]["lines"] if ln.strip() != "Lakshmana Temple"],
    )

    # --- p.100: Kalinga Three Deula Types SVG + Chausath Yogini & Bhumija notes ---
    set_page(
        100,
        diagrams=["pg_a100_kalinga_deula"],
        lines=[
            "Bhumija Style — Regional Spread & Examples",
            "• Spread from Malwa to Maharashtra, Rajasthan, Gujarat & Chhattisgarh.",
            "• Examples: Udayeshwara Temple (Udayapur, MP — Paramara King Udayaditya) · Ambarnath Shiva Temple (Thane, MH — Shilahara) · Gondeshwar Temple (Sinnar, MH) · Mahanaleshwar Temple (Menal, RJ).",
            "Chausath Yogini Temple, Mitaoli (Morena, MP)",
            "• Also called Ekattarso Mahadeva Temple · 11th c. CE by King Devapala (Kachchhapaghata dynasty).",
            "• Circular open-courtyard plan atop a 100-ft hill with 65 chambers (64 Yoginis + 1 Devi) and central circular Shiva shrine; cited as inspiration for India's Old Parliament House (Sansad Bhavan) & centre for astrology/maths.",
        ],
    )

    # --- p.101: Kalinga Temples & Patronage Table + drop stranded photo captions ---
    set_page(
        101,
        tables=[
            {
                "caption": "Kalinga Temples & Royal Patronage (Odisha · PDF p.101)",
                "headers": ["Temple (Place)", "Dynasty / Builder", "Deula Type & Key Fact"],
                "rows": [
                    ["Lingaraja (Bhubaneswar)", "Somavamshi · Yayati Kesari (10th–11th c.)", "Finest Rekha Deula · Harihara (Shiva + Vishnu)"],
                    ["Mukteswara (Bhubaneswar)", "Somavamshi · Yayati I", "“Gem of Odisha Architecture” · Arched Torana"],
                    ["Rajarani (Bhubaneswar)", "Somavamshi", "Reddish-gold sandstone · NO presiding deity"],
                    ["Jagannath (Puri)", "Eastern Ganga · Anantavarman Chodaganga Deva", "“White Pagoda” · Char Dham"],
                    ["Konark Sun (Puri dist.)", "Eastern Ganga · Narasimhadeva I (13th c.)", "“Black Pagoda” · 24 sundial wheels & 7 horses"],
                    ["Vaital / Baitala Deula", "Bhaumakara (8th c. CE)", "Khakhara Deula · Goddess Chamunda"],
                ],
            }
        ],
        lines=[
            "Konark Sun Temple — Chariot Symbolism",
            "• 24 carved wheels (12 pairs, ~10–12 ft wide) pulled by 7 horses (4 south, 3 north) = 24 hours (each wheel acts as a sundial) and 7 days / 7 sunlight colours.",
            "• Original ~70 m (229 ft) Rekha Deula collapsed in the 19th c., leaving the 39 m (128 ft) Jagamohana (Pidha Deula) & detached Nata Mandir.",
        ],
    )

    # --- p.102: Fix Mary-Gurjara typo, drop Konark caption, keep Maru-Gurjara prose ---
    set_page(
        102,
        lines=[
            "Maru-Gurjara Style of Temple Architecture (Gujarat & Rajasthan, 11th–13th c. CE)",
            "• Regional western Nagara school under Chaulukya (Solanki) dynasty; name coined by art historian M. A. Dhaky (Maru / Rajasthan + Gurjara / Gujarat).",
            "• Core Features: Stepped temple tank (Surya Kund / Vav) in front · Free-standing ornate Kirti-Toranas & flying Andola arches · Octagonal Sabha/Ranga-mandapas with concentric corbelled lotus ceilings (Padma-shila) · Golden-brown sandstone, black basalt & white marble · Geometric/floral filigree & east-facing equinoctial sun alignment.",
        ],
    )

    # --- p.103: Maru-Gurjara Monuments Table + Martand Sun Temple (drop stranded captions) ---
    set_page(
        103,
        tables=[
            {
                "caption": "Maru-Gurjara Monuments & Kashmiri Temple (PDF pp.102–103)",
                "headers": ["Monument (Place)", "Builder / Dynasty", "Signature Feature"],
                "rows": [
                    ["Modhera Sun Temple (Mehsana, GJ)", "Bhima I (1026–27 CE)", "Famous stepped Surya Kund tank"],
                    ["Dilwara Jain Temples (Mt. Abu, RJ)", "Vimal Shah (Vimal Vasahi) · Vastupala & Tejapala (Luna Vasahi)", "Intricate white marble carvings"],
                    ["Rani ki Vav (Patan, GJ)", "Queen Udayamati", "7-storey stepwell · UNESCO 2014 · ₹100 note"],
                    ["Ranakpur Jain Temple (Pali, RJ)", "Maru-Gurjara / Jain", "Marble · 1,444 carved pillars"],
                    ["Martand Sun Temple (Anantnag, J&K)", "Lalitaditya Muktapida (Karkota, 8th c.)", "Kashmiri fusion: trefoil arches, pyramid roof, peristyle"],
                ],
            }
        ],
        lines=[
            "• Martand Sun Temple showcases the distinct Kashmiri style blending Gandharan, Gupta & Roman/Byzantine motifs.",
        ],
    )

    # --- p.104: Pancha Rathas SVG + clean Pallava Stages ordering (no stranded headings!) ---
    set_page(
        104,
        diagrams=["pg_a104_pancha_rathas"],
        lines=[
            "Pallava Architectural Stages",
            "• 1. Mahendra Group (Mahendravarman I): Rock-cut pillared cave halls (Mandapas).",
            "• 2. Narasimha / Mamalla Group (Narasimhavarman I, 7th c. CE): Monolithic rock-cut chariot temples at Mahabalipuram (Chengalpattu, TN; UNESCO 1984).",
            "• “Seven Pagodas”: Named by European sailors after seven visible spires; legend says six submerged beneath the sea leaving only the Shore Temple.",
        ],
    )

    # --- p.105: Pallava Structural Temples Table (drop stranded BRIHADISVARA heading) ---
    set_page(
        105,
        tables=[
            {
                "caption": "Pallava Structural Temples — Rajasimha Group (700–728 CE, PDF p.105)",
                "headers": ["Temple & Location", "Builder & Style", "Deities & Unique Feature"],
                "rows": [
                    ["Shore Temple (Mahabalipuram, TN)", "Narasimhavarman II (Rajasimha) · UNESCO 1984 · Early Dravida granite", "3 shrines: 2 Shiva (Kshatriyasimhesvara & Rajasimha Pallaveshvara) + 1 reclining Vishnu (Anantashayi); 5-storey Vimana"],
                    ["Kailasanathar Temple (Kanchipuram, TN)", "Narasimhavarman II; front shrine by Mahendravarman III · Sandstone on granite", "Oldest surviving structure in Kanchipuram · 16-faceted black basalt Shiva Linga & Somaskanda panel · 4-storey Vimana, octagonal Shikhara"],
                ],
            }
        ],
        lines=[
            "• See PDF p.106 for Chola (Brihadisvara) and Nayaka (Meenakshi Amman) masterpieces.",
        ],
    )

    # --- p.106: Chola & Nayaka Table (drop stray 'Musical stairs' & leaked Karnataka line!) ---
    set_page(
        106,
        tables=[
            {
                "caption": "Brihadisvara (Chola) vs Meenakshi Amman (Nayaka) — PDF pp.105–106",
                "headers": ["Feature", "Brihadisvara Temple (Thanjavur)", "Meenakshi Amman Temple (Madurai)"],
                "rows": [
                    ["Other Name & River", "Rajarajesvaram / Peruvudaiyar Kovil · Kaveri bank", "Meenakshi Sundareswarar · Vaigai bank"],
                    ["Dynasty & Builder", "Chola Emperor Rajaraja I (1003–1010 CE)", "Pandya origin (Kulasekara); expanded 16th–17th c. by Madurai Nayakas (Vishwanatha & Tirumala)"],
                    ["Deity", "Lord Shiva (~13 ft tall Linga)", "Goddess Meenakshi (Parvati) & Sundareswarar (Shiva) twin sanctums"],
                    ["Tower & Masonry", "216 ft (66 m) 13-storey Vimana · 80-ton monolithic cupola · Dry granite (no mortar)", "14 stucco Gopurams (Southern tallest ~52 m / 170 ft) dwarfing sanctum Vimanas"],
                    ["Highlights & UNESCO", "UNESCO 1987 (Great Living Chola Temples; 2004 ext.: Gangaikonda Cholapuram & Airavatesvara) · ~25-ton Nandi · 11th c. frescoes · Keralantakan & Rajarajan gates", "Ayiram Kaal Mandapam (985 pillars, Ariyanatha Mudaliar) · Musical pillars · Porthamarai Kulam · Chithirai Festival"],
                ],
            }
        ],
        lines=[
            "• Contrast: In early Chola Dravida temples, the sanctum Vimana towers above the Gopurams; in later Nayaka temples, concentric Prakaras & towering Gopurams dwarf the inner Vimanas.",
        ],
    )

    # --- p.108: Early Chalukya & Virupaksha Temples Table (fix 'uniqu apical design'!) ---
    set_page(
        108,
        tables=[
            {
                "caption": "Early Chalukya & Virupaksha Temples (Karnataka · PDF p.108)",
                "headers": ["Temple & Place", "Builder / Dynasty", "Style, River & UNESCO"],
                "rows": [
                    ["Durga Temple (Aihole, Bagalkot)", "Early Chalukyas · Originally Surya", "Gaja-Prishta (elliptical / unique apsidal design; Dravida/Vesara)"],
                    ["Huchimalligudi Temple (Aihole)", "Early Chalukyas (7th c. CE)", "Dedicated to Lord Shiva"],
                    ["Virupaksha Temple (Pattadakal)", "Queen Lokamahadevi (c. 740 CE, Vikramaditya II victory over Pallavas)", "Malaprabha river · Dravida/Vesara (inspired by Kanchi Kailasanathar) · UNESCO 1987"],
                    ["Virupaksha Temple (Hampi)", "Expanded by Krishnadevaraya (1510 CE, 50 m E. Gopuram)", "Tungabhadra river · Vijayanagara / Dravida · UNESCO 1986"],
                ],
            }
        ],
        lines=[
            "• Gaja-Prishta (“elephant-back”) refers to the elliptical apsidal ground plan found in early Dravida and Vesara temples.",
        ],
    )

    # --- p.109: Pattadakal + Ellora 34 Caves Tables (move stranded Cave 16 heading to p.110) ---
    set_page(
        109,
        tables=[
            {
                "caption": "Pattadakal Temples (Bagalkot, KA · Badami Chalukya · UNESCO 1987)",
                "headers": ["Temple", "Style & Builder", "Key Fact"],
                "rows": [
                    ["Virupaksha (Largest)", "Dravida · Queen Lokamahadevi (c. 740 CE)", "Vikramaditya II victory over Pallavas"],
                    ["Sangameshvara (Oldest)", "Dravida · King Vijayaditya", "Early royal coronation complex"],
                    ["Papanatha", "Nagara + Dravida (Vesara fusion)", "Famous Ramayana narrative reliefs"],
                    ["Jain Narayana", "Rashtrakuta dynasty (9th c. CE)", "1 Jain temple among 10 sandstone shrines (9 Hindu + 1 Jain)"],
                ],
            },
            {
                "caption": "Ellora Caves — 34 Caves Across 3 Religions (UNESCO 1983 · ₹20 Note)",
                "headers": ["Cave Range", "Religion", "Signature Cave"],
                "rows": [
                    ["Caves 1–12", "Buddhist", "Cave 10: Vishwakarma (Carpenter's Cave) — sole Chaitya hall"],
                    ["Caves 13–29", "Hindu", "Cave 15: Dashavatara (Dantidurga inscr.) · Cave 16: Kailasa (p.110) · Cave 29: Dhumar Lena"],
                    ["Caves 30–34", "Jain (Digambara)", "Cave 32: Indra Sabha"],
                ],
            },
        ],
        lines=[
            "• Meguti Jain Temple (Aihole, Karnataka): Only dated temple at Aihole — built 634 CE by Ravikirti (poet & general of Pulakeshin II) for Jain Tirthankara Adinatha / Jinendra.",
            "• Pattadakal (Malaprabha river, 7th–8th c. CE): Royal coronation site of Badami Chalukyas blending Nagara & Dravida towers (Vesara). Ellora sits in Charanandri Hills, Chhatrapati Sambhajinagar (Aurangabad), Maharashtra (6th–12th c. CE).",
        ],
    )

    # --- p.110: Add clean Cave 16 Kailasa heading ---
    set_page(
        110,
        lines=[
            "Cave 16 — Kailasa Temple, Ellora (Rashtrakuta Architecture)",
            "• Built by Rashtrakuta King Krishna I (8th c. CE) in Dravida style.",
            "• World's largest single monolithic rock-cut structure, carved top-to-bottom out of basalt, famous for Ravana shaking Mount Kailash relief.",
            "Elephanta Caves (Gharapuri Island, Mumbai Harbour, MH · UNESCO 1987)",
            "• Named “Elephanta” by the Portuguese after a stone elephant statue. 5th–8th c. CE; mainly Kalachuri dynasty (King Krishnaraja) & Rashtrakutas.",
            "• 7 Basalt Caves (5 Hindu Shaiva + 2 Buddhist). Cave 1 highlight: 20-ft Trimurti (Sadashiva — Creator, Preserver, Destroyer), plus Nataraja & Ardhanarishvara panels.",
        ],
    )

    # --- p.112: Tripartite Struggle SVG (replaces duplicate table!) + clean Pala rulers ---
    set_page(
        112,
        diagrams=["pg_a112_tripartite"],
        tables=[],
        lines=[
            "Pala Dynasty (Followers of Mahayana Buddhism)",
            "• Ruler Sequence: (1) Gopala → (2) Dharmapala → (3) Devapala → (4) Mahipala → (5) Ramapala.",
            "• Gopala (750–770 CE): Elected by local leaders to end anarchy in Bengal; founded Odantapuri University.",
            "• Dharmapala (770–810 CE, “Paramsaugat”): Most expansionist early Pala; founded Vikramashila (Vajrayana/Tantric Buddhism, Bhagalpur, Bihar) & Somapura Universities; defeated Indrayudha and installed Chakrayudha at Kannauj.",
        ],
    )

    # --- p.116: Clean [NOTE: ...] brackets into smooth prose ---
    set_page(
        116,
        lines=[
            ln.replace(
                "[NOTE: distinct from the 6th c. CE Gwalior Sun-Temple Inscription of Huna king Mihirakula]",
                "(distinct from the 6th c. CE Gwalior Sun-Temple Inscription of Huna king Mihirakula)",
            )
            for ln in pages[116]["lines"]
        ],
    )

    # --- p.118: Fix Aditya I vs Parantaka I error, Prantaka typo, meta-note, & add Rajendra I heading! ---
    set_page(
        118,
        lines=[
            "Aditya I (871–907 CE)",
            "• Son of Vijayalaya; defeated Pallava king Aparajita (ending Pallava dominance & lifting the Cholas) and extended influence across the Kaveri Valley.",
            "Parantaka I (907–955 CE)",
            "• Conquered Madurai & Tirunelveli (Pandya Mandalam) and Vellore, temporarily occupying Sri Lanka; assumed titles “Maduraikonda”, “Madhurantaka”, and “Maduraiyum Elamum Konda” (Conqueror of Madurai & Lanka).",
            "• Mentioned in the Uttiramerur Inscription. Defeated by Rashtrakuta ruler Krishna III at the Battle of Takkolam (who erected a victory pillar & Krishneshwara temple at Rameswaram).",
            "Rajaraja I (985–1014 CE)",
            "• Real founder of Chola imperialism. Defeated Cheras at Trivandrum, captured Madurai, conquered Maldives & invaded Sri Lanka.",
            "• Granted permission to the Shailendra ruler (Srivijaya) to build the Buddhist Chudamani Vihara at Nagapattinam.",
            "• Introduced systematic land-revenue survey and organised civil departments such as Public Works (PWD).",
            "Rajendra I (1014–1044 CE)",
            "• Son of Rajaraja I; hailed as the “Napoleon of South India” (contemporary of Mahmud of Ghazni alongside Rajaraja I).",
            "• Dispatched naval expeditions to Sri Lanka (complete control of Anuradhapura), Burma, Andaman Islands & Srivijaya (Southeast Asia).",
            "• Crossed the Ganges, routed two Bengal kings, took title “Gangaikondachola”, founded new capital Gangaikondacholapuram, brought Ganges water in golden vessels, and built Chola Gangam (Ponneri) Lake.",
        ],
    )

    # --- p.120: Chola Sabha & Post-Chola SVG + Land Grant Table + clean Nataraja/Taxes ---
    set_page(
        120,
        diagrams=["pg_a120_chola_sabha"],
        lines=[
            "Chola Local Governance & Taxes",
            "• Committee members were elected via the Kudavolai system (lottery method), recorded in the Uttiramerur Inscriptions (Chingleput, Tamil Nadu).",
            "• Property/land ownership was mandatory for participation; committee tenure = 3 years.",
            "• Two Chola Taxes: Vetti (forced labour) · Kadamai (land revenue tax).",
            "The Nataraja (Chola Bronze Iconography)",
            "• Depicts Lord Shiva as the cosmic dancer performing the Ananda Tandava (Dance of Bliss) inside a flaming halo (Prabhamandala).",
            "• Upper Right Hand (Damaru): Hourglass drum in damaru-hasta mudra — primordial sound & rhythm of creation.",
            "• Upper Left Hand (Agni): Tongue of fire — destruction & transformation of the universe.",
        ],
    )

    # Standardize 'Parmar' -> 'Paramara (Parmar)' note stays authentic while zero watermarks exist!
    # Also ensure p.102/103/106/108/109 tables exist and update metadata badge
    data["updated"] = "Dec 2026 · v6.6.0"


def main():
    ec = json.loads(EC_PATH.read_text(encoding="utf-8"))
    polish_economics_p3(ec)
    EC_PATH.write_text(json.dumps(ec, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")

    ah = json.loads(AH_PATH.read_text(encoding="utf-8"))
    polish_ancient_history(ah)
    AH_PATH.write_text(json.dumps(ah, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")

    for slug, d in [("economics", ec), ("ancient_history", ah)]:
        pages = [fp for ch in d["chapters"] for fp in ch.get("fullPages", [])]
        ch_t = sum(len(ch.get("tables", [])) for ch in d["chapters"])
        pg_t = sum(len(fp.get("tables", [])) for fp in pages)
        dg_ch = sum(len(ch.get("diagrams", [])) for ch in d["chapters"])
        dg_pg = len({k for fp in pages for k in fp.get("diagrams", [])})
        dg_slots = sum(len(fp.get("diagrams", [])) for fp in pages)
        print(f"{slug:16s}: {len(pages):3d} pp | {ch_t} ch + {pg_t} pg = {ch_t+pg_t} tbl | {dg_ch} ch + {dg_pg} uniq pg ({dg_slots} slots)")


if __name__ == "__main__":
    main()

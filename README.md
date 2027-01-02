# Recall · SSC CGL 2027 (AMOLED Dark Offline PWA)

An offline General Awareness study companion for the **OnePlus Nord 5**. Switch between AMOLED Dark and Warm Paper in the header, or follow your device theme in Settings.

## Live App (GitHub Pages)
https://curcu100.github.io/recall-ssc-cgl-2027/

## Install on OnePlus Nord 5 (Android)
1. Open the live URL above in **Google Chrome** while online.
2. Allow the service worker (`recall-cgl27-v7.10.0`) to precache offline assets.
3. Tap **⋮ → Install app** (or the in-app **Install Recall** banner). After that, it runs fullscreen with **zero internet required**.

## Getting around

- **Today** shows your next task. Resume a quiz, review due cards or pick up an unfinished lesson. Tap the pencil next to Daily goals to adjust your targets.
- **Subjects** opens the eight courses. Expand a topic to see its lessons. Open Study aids inside a lesson for memory cues and definitions.
- **Subjects → Library** holds Ultimate Theory, Master Notes, Chapter finder and the source books. Each subject also has a Library tab.
- **Practice** offers short quizzes, timed mocks, past papers and recent results.
- **Revise** holds flashcards, mistakes, bookmarks, your notes and the current affairs notebook.
- **Progress** tracks lesson completion, accuracy and weekly activity. The seven-day accuracy view uses submitted quizzes from the last 30 saved reports. All-time accuracy includes daily questions and practice answers.
- **Settings → Progress backup** lets you export and import a backup. Progress stays in the current browser on this device.
- **Reset progress** is available at the bottom of **Progress** and in **Settings**. It clears study history, reading positions, checkpoints, streaks, quiz results, review schedules and open sessions. Your notes, bookmarks, personal cards, daily goals and settings stay saved. Select **Export backup** before confirming if you want to restore your progress later.

## Economics in pictures

Open [Economics in pictures](https://curcu100.github.io/recall-ssc-cgl-2027/#economics) from Subjects → Economics. Tap an illustration to read three key ideas, reveal a recall answer or open the full theory chapter. The **Try it** labels mark interactive examples.

- Change the price of mangoes to move along a demand curve. Adjust a tea stall’s output to see how fixed costs affect the cost per cup.
- Change the price of flour to see why the value added along a supply chain still totals the price of the loaf.
- Explore inflation, budget deficits, the rupee cost of an import and income distribution on a Lorenz curve.

These examples use illustrative numbers. All pictures and activities work offline once the app has cached its files. The gallery and sliders leave study progress unchanged. The browser checks in `scripts/check_polity_visuals.py` cover both illustrated subjects.

## Polity in pictures

Open [Polity in pictures](https://curcu100.github.io/recall-ssc-cgl-2027/#polity) from Indian Polity, or tap the illustration in a lesson, Ultimate Theory chapter, Master Notes lecture or Theory vault entry. Each of the 25 illustrations opens a short explanation, three points and a question with a hidden answer. Thirty lessons have their own explanations and questions alongside the chapter illustrations. Browsing the gallery does not change study progress. The paintings are illustrative scenes, including artistic interpretations of historical settings.

Try the vote slider under the recall question in **The amendment vote** to see how Article 368 works. The [national symbols lesson](https://curcu100.github.io/recall-ssc-cgl-2027/#lesson/388) includes a diagram of the flag’s proportions and Ashoka Chakra.

The same pictures appear on Polity mind maps in Study mode. The PWA caches all 25 WebPs for offline use and the single-file edition embeds them. The build checks the chapter order and course links in `polity/`. Run `python3 scripts/check_polity_visuals.py` after building for the browser checks.

## Flashcards

Open [Revise](https://curcu100.github.io/recall-ssc-cgl-2027/#revision) for a mixed set, due cards, saved facts or a subject round. Try to answer before tapping the card. The back shows the explanation and a link to the lesson when available.

- **Again** keeps a card due today. **Good** advances through 1, 3, 7, 14 and 30 days. **Easy** skips one step. The buttons show the next interval. Swipe left for Again or right for Good. On a keyboard, press Space to reveal and 1, 2 or 3 to rate.
- Use **Undo** to correct the last rating during the session. At the end of a round, retry just the cards you marked Again.

### Polity articles

Open [Constitution articles](https://curcu100.github.io/recall-ssc-cgl-2027/#articles) from **Revise** or **Subjects → Indian Polity**. The deck has 449 selected articles. It keeps its own bookmarks, review schedule and place in an unfinished round. Both decks count towards the daily flashcard goal.

1. Start with the 50 core articles or choose a topic, saved cards or due cards. Pick a round of 5, 10, 20 or 50. Due cards come first, followed by unseen cards.
2. Choose **Find number** to recall an article from its meaning, **Explain** for the reverse or **Both** to alternate. Optionally type a number like `21A` and select **Check**. When another article in the deck matches your guess, the answer shows what that article covers. Your rating sets the review date.
3. Use the article index to search by number or keyword, save an article, practise it alone or open related theory. The deck works offline and travels with your progress backup. Resetting progress keeps your saved articles.

## Theory vault

Open [Today → Theory vault](https://curcu100.github.io/recall-ssc-cgl-2027/#vault) or select **Vault** on desktop. Use the books icon in a textbook chapter or Master Notes lecture to bring that reading into the workspace.

- **Files** groups 2,087 readings by subject and book. There are 43 Ultimate Theory chapters for Polity and Economics, 130 Master Notes lectures across Polity, Economics, Ancient History, Biology, Physics and Chemistry, 719 lessons across all eight subjects and 1,195 reference pages. Expand a subject to find its GS Theory sections and source books. Select **Show all** for the full chapter or lecture list.
- **Search** opens from the phone toolbar or with **Ctrl / Cmd + K** or **/**. Search titles, text and personal notes. Use the arrow keys and Enter to select a result. Reference texts load on demand from the offline library.
- **Outline** jumps to a section or question set. Use the star to save a file. Switch between up to eight open tabs using the numbered button on phones or the tab strip on desktop. Use the corner arrows to focus on one reading.
- **Graph** shows nearby files connected by units, citations and your own links. Tap a node to follow it. The list below the expanded graph has every connection. Open **Related study material** at the end of a reading to reach its study units, mind maps and revision sheets.
- **Note** adds a personal annotation. Use the file picker or type a title inside double brackets, such as `[[Making of the Constituent Assembly]]`, to create a link and a backlink. Lesson annotations also appear under **Revise**. The course text stays intact.
- **Mark read** updates the roadmap. Browsing a lesson in the vault leaves your study queue alone until you choose **Study lesson**. Your open tabs, reading positions, recent files, stars and annotations stay on this device and travel with **Settings → Progress backup**.

The vault runs inside Recall and works offline after installation. It does not require the Obsidian app, an account or an external sync service.

## Study roadmap

Open [Today → Roadmap](https://curcu100.github.io/recall-ssc-cgl-2027/#roadmap) or use **Progress → Study roadmap**. The plan covers all eight General Awareness subjects in the app. It uses your saved progress on this device.

1. **Set a daily pace in My week.** The default is 4 lessons, 15 questions and 10 flashcards. Try 2 lessons on busy days or 6 when you have more time. The next seven study days adjust as you finish lessons. Time estimates cover the lessons alone.
2. **Open the first unit.** Read the goal, preview a map or read the relevant section of Ultimate Theory. Use Master Notes for extra examples. Use **Line by line** to recall each fact, then select **Complete & take quiz**. On your next visit, start from **Today** to resume unfinished work and review due cards.
3. **Finish one unit at a time.** Draw its map from memory and check the branches in Recall mode. Work through any linked revision sheets. Take the unit quiz, explain mistakes in your own words and review the flashcards. Every lesson has a **Study unit** link back to its guide.
4. **Use [12 stages](https://curcu100.github.io/recall-ssc-cgl-2027/#roadmap/stages) to see the full sequence.** The 99 units cover 719 lessons, starting with 24 foundation lessons. Each stage ends with a 15-question checkpoint. Aim for 12 correct. A lower score appears in **Exam prep** for a retry and you can keep studying. The best score is saved.
5. **Check the Reading list for deeper study.** It tracks 43 Ultimate Theory chapters and 130 Master Notes lectures separately from lessons. Mark a reading once, even if it appears in several units. The unit guides also link all 425 chapter maps, 147 revision sheets and the lesson and lecture maps.
6. **Use [Exam prep](https://curcu100.github.io/recall-ssc-cgl-2027/#roadmap/exam) from week one.** Every week, revisit errors, study past questions, add dated events with sources to the current affairs notebook and pick a weak subject using Progress. In your final weeks, repeat the seven-day cycle of weak-topic revision, timed Tier I and II General Awareness mocks, corrections and light recall.

## Mind maps

Open **Today → Mind maps** or **Subjects → Mind maps**. Search for a topic or fact, or choose a subject. The library covers 425 Chapter finder entries, 130 Master Notes lectures and 719 lessons. Current Affairs goes directly to its 10 dated lessons.

### Revision sheets

Open **Mind maps → Revision sheets** or select **Sheets** inside a subject. This collection follows the page order and layouts of the English *The Repeaters* mind maps by Anil Yadav. It includes [40 Polity sheets](https://curcu100.github.io/recall-ssc-cgl-2027/#maps/0/sheets), [49 History sheets](https://curcu100.github.io/recall-ssc-cgl-2027/#maps/1/sheets), [28 Economics sheets](https://curcu100.github.io/recall-ssc-cgl-2027/#maps/3/sheets) and [30 Indian Geography sheets](https://curcu100.github.io/recall-ssc-cgl-2027/#maps/2/sheets). Figures and exam references reflect the supplied editions.

Use **+** and **−** to zoom, drag to pan, and tap the percentage to fit the sheet. Tap a box for the corresponding reading section. The text, 261 tables and 26 geographic illustrations are available offline. Search from the mind map library or use **Jump to section** on a sheet. Tap **Explore the ideas** below the sheet for a short explanation and links to its guided chapter maps.

In **History → Sheets**, jump to Ancient (1–17), Medieval (18–30) or Modern (31–49). Each sheet keeps its three original columns, branch order and highlighted facts. Use **Explore the ideas** to pick a guided topic, or **Practise this table** below any of the 105 tables in reading view. The two sheets without tables have timelines. These 107 topics add 642 ungraded recall prompts to existing History maps. Open a fact in Study mode to return to the source sheet. The sheets link to 124 chapters across GS Theory and History notes and appear in 20 roadmap units.

The History edition includes selected corrections to dates, names and attributions, including the Mature Harappan phase, the move to Adyar and the distinction between the 3 June Plan and earlier proposals. See `HISTORY_EDITS` in the importer. For just the History volume, run `python3 scripts/import_sheet_maps.py pdfs --book history`. Each entry in `sheet_maps/history_topics.json` gives the page title, related chapter IDs and a list of map destinations and titles in table order. The two timelines include their own term and clue pairs.

The normal build reads structured text, layout coordinates and WebP figures from `sheet_maps/`. To regenerate these files locally, install PyMuPDF and Pillow and run `python3 scripts/import_sheet_maps.py pdfs` with the four original English editions in the ignored `pdfs/` directory. The import uses edition-specific layout checks. After building, run `python3 scripts/check_revision_sheets.py` with Playwright and Chromium to test navigation, offline images, tables and text at three viewport sizes.

### Interactive chapter and lesson maps

Each of the 425 chapter overviews opens with a short explanation. Its facts are grouped into two to four named branches, with 1,441 branches across the course. On a phone, select a branch or tap **Show all** to see the whole tree. Wide screens open the full tree. Use the arrows, topic picker or **Explore this map** list to browse 1,183 additional topics across the 425 chapters. For example, the Inflation chapter walks through a price index, and the Constituent Assembly chapter has five more topics covering dates, people, membership and committees.

- **Topics** folds each branch down to its key term. Tap to unfold the explanation.
- **Study** shows the connections. Tap a fact to see its explanation, then use **Compare with…** to check another fact alongside it. Course facts retain their bookmarks and links to the source lessons.
- **Guide me** walks through a topic one fact at a time. Start from the selected branch and follow the arrows. Quick checks ask you to match a clue with a term when the map has distinct pairs. Compare your choice with the correct answer and retry missed matches at the end. Close the guide to explore the same map, then tap **Resume guide** to continue. Changing topics or reloading clears this ungraded walkthrough.
- **Try it** appears on selected maps. Change the rate in [Inflation](https://curcu100.github.io/recall-ssc-cgl-2027/#map/chapter/6-5), move a runner in [Motion](https://curcu100.github.io/recall-ssc-cgl-2027/#map/chapter/7-1), or step through the [Constituent Assembly timeline](https://curcu100.github.io/recall-ssc-cgl-2027/#map/chapter/4-1). Other examples cover waves, resistance, solar time and food chains.
- **Topics and examples** follow the course material. Lesson maps include key ideas and 152 worked examples across the course. The first topic of each Master Notes lecture includes its summary and exam traps. The picker covers all **315** tables, including **217** from individual pages.
- **Recall** hides the terms, study notes and memory cues. Use the clues to answer, then tap to reveal. **Practise facts** quizzes the selected topic’s lesson cards. Supplementary explanations and comparisons use ungraded recall and leave lesson progress unchanged.
- **.vmind** downloads the entire map with named overview branches and separate sheets for its topics, including worked examples and study notes. Slider demonstrations and quick checks run in the PWA. Downloads follow the Nice Mind v3 text format. The PWA works offline without the Android app.

The three JSON files in `map_guides/` are keyed by chapter route. Each entry pairs the opening explanation with an array of branches. Each branch starts with a label followed by the course card IDs or supplementary terms it covers. The compiler requires every overview fact exactly once and resolves its position at build time. The interactive examples in `src/map-labs.js` also use permanent card IDs.

Chapter selections live in `map_topics.txt` in Chapter finder order. A bare lesson ID selects all its cards. For example, `0:0,3,5` selects the first, fourth and sixth facts of lesson 0. Extra `term = clue` fields supply context. After ` | + `, list additional lessons (the compiler skips cards already selected), or give a topic title followed by ` | term = clue` fields. Numerical problems keep their givens on a separate sheet. `map_lesson_topics.txt` adds background concepts to the ten dated Current Affairs lesson maps.

After building, run `python3 scripts/check_mind_maps.py` for optional browser checks with Python Playwright and Chromium. The standard build still needs only Python.

## Current Content & Design (v7.10.0)
- **Economics in pictures (v7.10.0)** adds 18 chapter illustrations, 47 lesson-specific guides and seven interactive examples to Economics. Its 72 lessons, 14 Master Notes lectures, 18 theory chapters, Vault entries and 126 study maps use the new artwork.
- **Polity in pictures (v7.9.0)** adds illustrations to 25 theory chapters, 23 Master Notes lectures, 90 lessons and their Vault entries, with 55 guided explanations and 167 illustrated study maps.
- **Static GK Complete Master Notes (v7.8.0):** Integrated the 116-page Jan 2027 *PYQ-Based Static GK (Theory) — English* edition into `deep_notes/static_gk.json` (**`32` chapters, `111` pure content pages, `321` exact vector-grid reconstructed tables, `51` SSC PYQ callouts, `128` quick-recall MCQs, `33,650+` words**) plus `deep_notes/static_gk_extra_lessons.json` (**`12` extra lessons, IDs `719–730`, `s=5`**), linked across all 19 Static GK roadmap units and Theory Vault, watermark-free and offline searchable. Verified 2025–2026 updates applied cleanly: **BRICS 2026** (`11` full members incl. Saudi Arabia & Indonesia + `10` partner countries, India Chair / 18th Summit New Delhi), **20th Asian Games Aichi-Nagoya 2026** (India 4th, `85` medals: `21G / 27S / 37B`), **Glasgow CWG 2026** (India 4th, `39` medals: `13G / 17S / 9B`), **2026 Men’s T20 WC** (India beat NZ by `96` runs, back-to-back titles `2024 & 2026`), **2025 Women’s ODI WC** (India maiden title vs SA), **NVS-02** (`29 Jan 2025`, GSLV-F15) & **NISAR** (`30 Jul 2025`, GSLV-F16), **New START** expired `5 Feb 2026`, **VB–G RAM G Act 2025** (`125` days from `1 Jul 2026`), **2026 Nobel Laureates**, and **26th RBI Governor Sanjay Malhotra** (`11 Dec 2024`).
- **General Science Complete Master Notes (v7.7.0):** Integrated the 397-page *Science (Final Destination) — English* NCERT Class 6–12 edition into three modular offline packs under **General Science → Library** (`deep_notes/{biology,physics,chemistry}.json`, `deep_notes/science_figs/`, bundled as one lazy-loaded `data/sci-figs.js` precached in `sw.js` and inlined in the standalone HTML): **Biology** (`38` ch, `169` pp., `215` tbl, `85` fig, `10` MCQs, `12` extra lessons IDs `689–700`), **Physics** (`28` ch, `115` pp., `136` tbl, `256` fig, `89` MCQs, `10` extra lessons IDs `701–710`), and **Chemistry** (`15` ch, `104` pp., `110` tbl, `142` fig, `34` MCQs, `8` extra lessons IDs `711–718`) — **`81` chapters, `388` pure content pages, `461` tables, `483` watermark-free vector diagrams (`3.75 MB` WebP, tap-to-enlarge), `133` parsed practice MCQs, `30` extra lessons**, linked into Science roadmap units and Theory Vault (verified `IUPAC 118` elements ending at Oganesson, 2026 Science Nobels: Physics Francis Halzen [IceCube], Chemistry Henri B. Kagan & Kenso Soai, Medicine Karl Deisseroth, Peter Hegemann & Georg Nagel [optogenetics]).
- **Indian Economics Ultimate Theory (v7.1.0):** Synthesized **all 4 Economics sources** — *GS Theory 2026–27* (Book 0, `pp. 462–521`), *Indian Economics Notes* (Book 6, `pp. 3–90`), *Parmar Economics Complete Notes* (`14/14` lectures, `119` pure pp.), and *The Repeaters Revision Sheets* (`28/28` sheets) — with **zero orphans** into **18 unified textbook chapters** (`theory/economics.json`, `src/theory.js`): **155 tables** (all mnemonics inside tables), **55 unique inline SVG diagrams**, **108 interactive MCQs**, **46,570 prose/table/MCQ words**, zero lazy duplication, zero backticks/HTML/emojis/watermarks/meta-notes. Audited against live Dec 2026 ground truth (RBI 64th MPC 4 Dec 2026 Repo `6.00%` / SDF `5.75%` / MSF `6.25%` / Gov. Sanjay Malhotra, CPI `2024 = 100` [Food & Beverages `36.75%`], WPI/PPI `2022–23` [`957` items], GDP `2022–23` [FY26 PE `7.7%`], IIP & **Nine Core Industries** [`20 Jul 2026`, Iron Ore `4.9%`], IMF WEO Oct 2026 [`$4.06T` 6th nominal / 3rd PPP], Budget `2026–27` [FD `4.3%`, Income-Tax Act `2025`], 16th FC [`41%` + `10%` GDP], GST `2.0` [`0/5/18/40%`], Angel Tax abolished, NITI Aayog VC **Dr. Ashok Kumar Lahiri** & CEO **Anurag Jain**, **15th Maharatna IRFC** [`10 Dec 2026`] & **28 Navratnas**, MSME `1 Apr 2025` limits, **India–EU FTA** [`16 Dec 2026`], **BRICS 2026** [`11` members, India Chair], **UNDP HDR 2026** [`127/193`, HDI `0.700` High], **GHI 2026** [`100/122`, `24.1`], **WHR 2026** [`116/147`, `4.536`], **World Bank Oct 2026** [`$3/day 2.6%`, Gini `23.0`], **RBI FI-Index `70.0`** [launched Aug `2021`], **VB–G RAM G Act `2025`** [`125` days], **Economics Nobel 2026** [Hall & Woodford], SIDBI CMD Manoj Mittal, SAT Presiding Officer Justice P. S. Dinesh Kumar, MSP `2026–27` / `2027–28`). Open via **Subjects → Library → Ultimate Theory** or **Economics → Library → Ultimate Theory**.
- **Indian Polity Ultimate Theory (v6.8.0):** Synthesized **all 4 Polity sources** — *GS Theory 2026–27* (Book 0, `61/61` pp.), *Indian Polity Notes* (Book 4, `42/42` pp.), *Parmar Polity Complete Notes* (`23/23` lectures, `169` pp.), and *The Repeaters Revision Sheets* (`40/40` sheets) — with **zero orphans** into **25 unified textbook chapters** (`theory/polity.json`, `src/theory.js`): **285 tables** (all mnemonics inside tables), **32 inline SVG diagrams**, **146 interactive MCQs**, **~97,472 words**, zero lazy duplication, zero watermarks/emojis/meta-notes. Audited against live Dec 2026 ground truth (107th CA eff. 12 Dec 2026, 106th CA eff. 16 Apr 2026, *Kerala → Keralam* Act 2026, *Harish Rana v. UoI* 2026 INSC 222, *Dr. Balram Singh v. UoI* 2024 INSC 893, *ADR* 15 Feb 2024, SC 38 judges / 53rd CJI Surya Kant, 15th VP C. P. Radhakrishnan, 16th FC 41% + 10% GDP, 26th CEC Gyanesh Kumar, 15th CAG K. Sanjay Murthy, 16th AG R. Venkataramani, NHRC J. V. Ramasubramanian, Lokpal J. A. M. Khanwilkar, CIC Raj Kumar Goyal, CVC interim A. S. Rajeev, 23rd Law Comm. J. Dinesh Maheshwari, Manipur 11× President's Rule, 11 Classical Languages, enacted BNS/BNSS/BSA mappings, DPDP Act 2023 + Rules 2025). Open via **Subjects → Library → Ultimate Theory** or **Indian Polity → Library → Ultimate Theory**.
- **Ancient History Full Audit, Tables & Diagrams (v6.7.0):** Audited all **122** original PDF pages (`scripts/polish_ancient_history_v66.py`) against `ancient_history.json` (`95` pure pages; confirmed skipped `p.8–9` maps preserved in a new table on `p.7`, promo/divider/dup `p.113` correctly skipped). Added **14 handcrafted inline SVG page diagrams** (`100 → 114` total: `pg_a02_stone_timeline`, `pg_a12_ivc_compass`, `pg_a22_vedas_tree`, `pg_a32_tirthankaras`, `pg_a36_buddha_triratna`, `pg_a44_mahajanapadas`, `pg_a56_mauryan_provinces`, `pg_a70_tamilakam_map`, `pg_a71_sangam_lit`, `pg_a98_nagara_arch`, `pg_a100_kalinga_deula`, `pg_a104_pancha_rathas`, `pg_a112_tripartite`, `pg_a120_chola_sabha`), rebuilt/added **tables across `a01`, `a04`, `a06`, `a08`, `a10` & `a11`** (`64 → 73` Ancient History tables / **`315`** total — incl. previously missing **6 Mudras of Buddha** with Vitarka corrected, all **7 Reasons** on `p.32`, **TRICK `PCS TWO C`**, **Chera/Chola/Pandya**, **Kalinga Temples**, **Maru-Gurjara**, **Pallava/Chola/Nayaka**, **Chalukya/Pattadakal/Ellora**, **Post-Rashtrakuta Dynasties**), restored missing facts (`p.13, 25, 27, 33, 37, 62, 63, 78, 118` incl. `Rajendra I` heading & Aditya I / Parantaka I fix), removed **all** `[CORRECTED]`/`[NOTE:]` meta-notes, stranded photo captions, leaked cross-page lines & typos (`Dholaviro`, `Mary - Gurjara`, `uniqu apical`, `Prantaka I`, `Pallav`), widened `cols-2` table key column (`36% → 40%`) so long titles like `Samsthadhyaksha` stay intact on Nord 5, and framed **Adam Smith** (`Economics p.3`) in its own titled table (`128` Economics tables).
- **Revision Sheets (v6.6.0):** Added 98 zoomable offline Polity (40), Economics (28) & Indian Geography (30) revision sheets (`sheet_maps/`, `src/sheets.js`, 156 tables, 26 WebP geographic figures).
- **Economics Single-Source-of-Truth & Diagrams (v6.5.0):** Audited all **119** Economics pages (`scripts/dedup_economics_v65.py`) to eliminate **every table↔prose duplication, SVG↔table duplication, and raw PDF tree/table dump** (59 tabled pages with repeated echoes → **0** raw dumps, **0** broken formulas/typos/glitches, byte-identical idempotency). Added **10 new inline SVG page diagrams** + **4 new tables**, fixed **CPI Base Year 2024 (HCES 2023–24, Food 36.75%)** & **WPI/PPI 2022–23 (Jun 2026 launch, 957 items)**, un-scrambled `LERMS`/`Green Revolution`/`Hindu Rate of Growth`.
- **Economics Full-Fidelity Restoration (v6.4.0):** Compared every single one of the **147** original PDF pages word-for-word against `economics.json` — restored unabridged PDF text on **69** previously condensed pages, removed the stray Lecture-10 cover poster (`p.109`), added **6 inline SVG page diagrams**, plus **5 extra tables**, keeping verified Dec 2026 facts.
- **Economics Exhaustive Audit (v6.3.0):** Added **15 inline SVG diagrams** (PPC, Isoquant/Budget/Demand, 4 Elasticity Curves, Income/Cross-Price Curves, Diminishing Returns/Returns to Scale, Laffer Curve, Union Budget 2026–27 donuts, Shrinkflation, Disinflation, RBI Board 21 members, Banking Hierarchy, Liquidity Trap, BoP Structure, NIP ₹111L Cr), fixed every blank/broken formula (`MRT`, `GDP Deflator × 100`, `Per Capita Income`, `Green GDP`, `CDR`, `MM = 1÷CRR`, `CRAR`, `Leverage Ratio`, `HCR`, `M_s`), converted raw text tables (**GST Slabs**, **Demand-Pull vs Cost-Push**, **Demonetization 1978 vs 2016**, **Basel I/II/III**), fixed all stranded headings, and updated **IMF WEO Oct 2026 (India 6th nominal $4.06T / proj. 4th 2027 / 3rd PPP)**, **Sabka Bima Act 100% insurance FDI**, and **SFB PSL 60% FY26**.
- **Polity Subject-Wise Deep Polish (v5.4.0–v5.4.2):** Re-audited **48** Indian Polity PDF pages directly against the original 216-page PDF — fixed **12 scrambled multi-column Article-ordering pages**, put **every PDF trick/mnemonic inside structured tables**, added **9 inline SVG page diagrams**, removed all stray emojis/dingbats and `"typo corrected"` meta-notes (`0` hits), fixed **Art 246A(2)**, **Art 96(2)**, **Bombay HC** (`p.154`), **Central Govt** water tribunals (`p.174`), `p.213` **1909/1919** heading split, and 16th FC (**T. Rabi Sankar**). Upgraded `sw.js` to network-first navigation + `cache: 'reload'` precache + auto-reload once on updates.
- **Offline design** with original SVG artwork and two locally bundled variable fonts, [Manrope](src/fonts/manrope-OFL.txt) and [Lora](src/fonts/lora-OFL.txt). The Latin font files come from Fontsource packages @fontsource-variable/manrope 6.0.0 and @fontsource-variable/lora 6.0.1. The standalone HTML includes both fonts and their SIL Open Font licences.
- **731 active-recall lessons** · **6,039 recall facts** · **1,195 indexed book pages** · **162 Master Note lectures** · **1,097 structured tables** · **114 SVG diagrams + 483 Science WebP diagrams**
- **Indian Polity Complete Master Notes** — Full 216-page PDF integrated (23 lectures, 169 cleaned pages, 69 reconstructed in-page tables / 114 total tables, 23 unique ch + 9 inline page diagrams = 32 visuals, 10 extra lessons IDs `661–670`, watermark-free, Dec 2026 updates including 107th Amendment, SC 38 judges, CJI Surya Kant, 15th VP C. P. Radhakrishnan, 16th FC w/ T. Rabi Sankar, Art 246A(2) & p.213 1909/1919 fixes)
- **Indian Economics Complete Master Notes** — Full 147-page PDF integrated (14 lectures, 119 pure content pages — cover p.109 & promo p.121 removed, single-source-of-truth with **0** table↔prose dumps, **99** reconstructed in-page tables / **128** total tables incl. Adam Smith table on `p.3`, **15** ch + **41** unique inline SVG visuals [43 slots] = **56** unique visuals, 8 extra lessons IDs `671–678`, watermark-free, Dec 2026 updates including RBI Repo `6.00%` / SDF `5.75%` / MSF `6.25%`, FI-Index `70.0` Mar 2026, SFB PSL `60%`, IMF Oct 2026 `6th nominal / 3rd PPP`, Sabka Bima Act `100%` insurance FDI, GST 2.0, CPI base `2024` [Food `36.75%`], GDP/WPI/IIP/PPI `2022–23`, SEBI Chair Tuhin Kanta Pandey, VB–G RAM G `125 days`)
- **Ancient History Complete Master Notes** — Full 122-page PDF integrated (12 lectures, 95 cleaned pages, duplicate p.113 removed, **49** reconstructed in-page tables / **73** total tables, **12** ch + **14** inline SVG page visuals = **26** unique visuals, 10 extra lessons IDs `679–688`, watermark-free, zero meta-notes/typos, verified corrections: Barabar = Ajivikas, Kharavela = Kalinganagara, Parantaka I `Maduraikonda`, Great Living Chola Temples 1987/2004, Dholavira UN Tourism Best Tourism Village 2026, Pali/Prakrit Classical Languages Oct 2024)

## Build & Deploy (Local / Codex / Antigravity)
```bash
python3 build_pwa.py        # generates dist/ and Recall-SSC-CGL-2027-AMOLED.html
python3 build_pwa.py --zip  # also generates Recall-PWA-Nord5.zip
```
After building, run the optional Playwright checks with Chromium installed.

```bash
python3 scripts/check_study_ui.py
python3 scripts/check_flashcards.py
python3 scripts/check_roadmap.py
python3 scripts/check_vault.py
python3 scripts/check_mind_maps.py
python3 scripts/check_revision_sheets.py
```

See [`AGENTS.md`](AGENTS.md) for the full architecture, invariants, and step-by-step instructions for integrating new subject PDFs. Pushing source changes to `main` triggers automatic GitHub Pages deployment via GitHub Actions.

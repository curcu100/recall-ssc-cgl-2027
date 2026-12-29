# Recall · SSC CGL 2027 (AMOLED Dark Offline PWA)

Offline-first General Awareness study companion built for the **OnePlus Nord 5** (true `#000000` **AMOLED Atlas Dark** by default, plus a 1-tap toggle to **Warm Paper Atlas Light** inspired by handcrafted Indian heritage atlases).

## Live App (GitHub Pages)
https://curcu100.github.io/recall-ssc-cgl-2027/

## Install on OnePlus Nord 5 (Android)
1. Open the live URL above in **Google Chrome** while online.
2. Wait ~2 seconds for the Service Worker (`recall-cgl27-v6.6.0`) to precache offline assets.
3. Tap **⋮ → Install app** (or the in-app **Install Recall** banner). After that, it runs fullscreen with **zero internet required**.

## Mind maps

Open **Today → Mind maps** or **Subjects → Mind maps**. Search for a topic or fact, or choose a subject. The library covers 425 Chapter finder entries, 49 Master Notes lectures and 689 lessons. Current Affairs goes directly to its 10 dated lessons.

### Revision sheets

Open **Mind maps → Revision sheets** or select **Sheets** inside a subject. This collection follows the page order and layouts of the English *The Repeaters* mind maps by Anil Yadav. It includes [40 Polity sheets](https://curcu100.github.io/recall-ssc-cgl-2027/#maps/0/sheets), [28 Economics sheets](https://curcu100.github.io/recall-ssc-cgl-2027/#maps/3/sheets) and [30 Indian Geography sheets](https://curcu100.github.io/recall-ssc-cgl-2027/#maps/2/sheets). Figures and exam references reflect the supplied editions.

Use **+** and **−** to zoom, drag to pan, and tap the percentage to fit the sheet. Tap a box for the corresponding reading section. The text, 156 tables and 26 geographic illustrations are available offline. Search from the mind map library or use **Jump to section** on a sheet. Each sheet links back to related chapter maps for practice.

The normal build reads structured text, layout coordinates and WebP figures from `sheet_maps/`. To regenerate these files locally, install PyMuPDF and Pillow and run `python3 scripts/import_sheet_maps.py pdfs` with the three original English editions in the ignored `pdfs/` directory. The import uses edition-specific layout checks. After building, run `python3 scripts/check_revision_sheets.py` with Playwright and Chromium to test navigation, offline images, tables and text at three viewport sizes.

### Interactive chapter and lesson maps

Each chapter starts with at least eight overview branches. Use the arrows, topic picker or **Explore this map** list to browse 1,076 additional topics across the 425 chapters. For example, the Inflation chapter walks through a price index, and the Constituent Assembly chapter has five more topics covering dates, people, membership and committees.

- **Topics** folds each branch down to its key term. Tap to unfold the explanation.
- **Study** shows the connections. Tap a course fact for its source and explanation. Lesson maps include key ideas and 152 worked examples across the course. The first topic of each Master Notes lecture includes its summary and exam traps. The picker covers all **305** tables, including **207** from individual pages.
- **Recall** hides the terms, study notes and memory cues. Use the clues to answer, then tap to reveal. **Practise facts** quizzes the selected topic’s lesson cards. Supplementary explanations and comparisons use ungraded recall and leave lesson progress unchanged.
- **.vmind** downloads the entire map with separate sheets for its topics, including worked examples and study notes. Downloads follow the Nice Mind v3 text format. The PWA works offline without the Android app.

Chapter selections live in `map_topics.txt` in Chapter finder order. A bare lesson ID selects all its cards. For example, `0:0,3,5` selects the first, fourth and sixth facts of lesson 0. Extra `term = clue` fields supply context. After ` | + `, list additional lessons (the compiler skips cards already selected), or give a topic title followed by ` | term = clue` fields. Numerical problems keep their givens on a separate sheet. `map_lesson_topics.txt` adds background concepts to the ten dated Current Affairs lesson maps.

After building, run `python3 scripts/check_mind_maps.py` for optional browser checks with Python Playwright and Chromium. The standard build still needs only Python.

## Current Content & Design (v6.6.0 · Dec 2026)
- **Economics Single-Source-of-Truth & Diagrams (v6.5.0):** Audited all **119** Economics pages (`scripts/dedup_economics_v65.py`) to eliminate **every table↔prose duplication, SVG↔table duplication, and raw PDF tree/table dump** (59 tabled pages with repeated echoes → **0** raw dumps, **0** broken formulas/typos/glitches, byte-identical idempotency). Added **10 new inline SVG page diagrams** (`100` total: `pg_e02_branches`, `pg_e03_systems_tree`, `pg_e05_three_sectors`, `pg_e07_sector_share`, `pg_e15_demand_shift`, `pg_e45_budget_tree`, `pg_e69_rbi_timeline`, `pg_e87_money_aggregates`, `pg_e91_balance_sheet`, `pg_e94_laf_corridor`) + **4 new tables** (`p.2` Animal Spirits quotes, `p.78` Apex Institutions, `p.87` NPA Norms, `p.126` Navratna/Miniratna CPSEs → **127** Economics / **305** total after removing SVG-duplicated tables on `p.69` & `p.91`), fixed **CPI Base Year 2024 (HCES 2023–24, Food 34.77%)** & **WPI/PPI 2022–23 (Jun 2026 launch, 957 items)**, un-scrambled `LERMS`/`Green Revolution`/`Hindu Rate of Growth`, and verified 100% factual-anchor retention & `0` watermarks/emojis/meta-notes.
- **Economics Full-Fidelity Restoration (v6.4.0):** Compared every single one of the **147** original PDF pages word-for-word against `economics.json` — restored unabridged PDF text on **69** previously condensed pages, removed the stray Lecture-10 cover poster (`p.109`), added **6 inline SVG page diagrams** (`pg_e12_mp_mc`, `pg_e71_mint_currency`, `pg_e79_mudra`, `pg_e83_bank_balance`, `pg_e113_poverty_wave`, `pg_e118_sez_wheel`), plus **5 extra tables**, keeping verified Dec 2026 facts.
- **Economics Exhaustive Audit (v6.3.0):** Added **15 inline SVG diagrams** (PPC, Isoquant/Budget/Demand, 4 Elasticity Curves, Income/Cross-Price Curves, Diminishing Returns/Returns to Scale, Laffer Curve, Union Budget 2026–27 donuts, Shrinkflation, Disinflation, RBI Board 21 members, Banking Hierarchy, Liquidity Trap, BoP Structure, NIP ₹111L Cr), fixed every blank/broken formula (`MRT`, `GDP Deflator × 100`, `Per Capita Income`, `Green GDP`, `CDR`, `MM = 1÷CRR`, `CRAR`, `Leverage Ratio`, `HCR`, `M_s`), converted raw text tables (**GST Slabs**, **Demand-Pull vs Cost-Push**, **Demonetization 1978 vs 2016**, **Basel I/II/III**), fixed all stranded headings, and updated **IMF WEO Oct 2026 (India 6th nominal $4.06T / proj. 4th 2027 / 3rd PPP)**, **Sabka Bima Act 100% insurance FDI**, and **SFB PSL 60% FY26**.
- **Polity Subject-Wise Deep Polish (v5.4.0–v5.4.2):** Re-audited **48** Indian Polity PDF pages directly against the original 216-page PDF — fixed **12 scrambled multi-column Article-ordering pages**, put **every PDF trick/mnemonic inside structured tables**, added **9 inline SVG page diagrams**, removed all stray emojis/dingbats and `"typo corrected"` meta-notes (`0` hits), fixed **Art 246A(2)**, **Art 96(2)**, **Bombay HC** (`p.154`), **Central Govt** water tribunals (`p.174`), `p.213` **1909/1919** heading split, and 16th FC (**T. Rabi Sankar**). Upgraded `sw.js` to network-first navigation + `cache: 'reload'` precache + auto-reload once on updates.
- **Heritage Atlas UI:** Deep forest India Gate sunset hero + gold CTA, 8 bespoke multi-color monument subject tiles, illustrated Master Notes shelf, 7-day study calendar strip, dedicated **Progress** tab (`7 days / All time` accuracy + 7-day bar chart + per-subject mastery), distraction-free quiz sheet with circular `A/B/C/D` badges, warm gold streak pill, and 1-tap Sun/Moon theme toggle.
- **689 active-recall lessons** · **5,838 recall questions** · **1,195 indexed book pages** · **49 Master Note lectures** · **305 structured tables** · **100 SVG diagrams**
- **Indian Polity Complete Master Notes** — Full 216-page PDF integrated (23 lectures, 169 cleaned pages, 69 reconstructed in-page tables / 114 total tables, 23 unique ch + 9 inline page diagrams = 32 visuals, 10 extra lessons IDs `661–670`, watermark-free, Dec 2026 updates including 107th Amendment, SC 38 judges, CJI Surya Kant, 15th VP C. P. Radhakrishnan, 16th FC w/ T. Rabi Sankar, Art 246A(2) & p.213 1909/1919 fixes)
- **Indian Economics Complete Master Notes** — Full 147-page PDF integrated (14 lectures, 119 pure content pages — cover p.109 & promo p.121 removed, single-source-of-truth with **0** table↔prose dumps, **98** reconstructed in-page tables / **127** total tables, **15** ch + **41** unique inline SVG visuals [43 slots] = **56** unique visuals, 8 extra lessons IDs `671–678`, watermark-free, Dec 2026 updates including RBI Repo `6.00%` / SDF `5.75%` / MSF `6.25%`, FI-Index `70.0` Mar 2026, SFB PSL `60%`, IMF Oct 2026 `6th nominal / 3rd PPP`, Sabka Bima Act `100%` insurance FDI, GST 2.0, CPI base `2024` [Food `34.77%`], GDP/WPI/IIP/PPI `2022–23`, SEBI Chair Tuhin Kanta Pandey, VB–G RAM G `125 days`)
- **Ancient History Complete Master Notes** — Full 122-page PDF integrated (12 lectures, 95 cleaned pages, duplicate p.113 removed, 40 reconstructed in-page tables / 64 total tables, 12 unique diagrams, 10 extra lessons IDs `679–688`, watermark-free, verified corrections: Barabar = Ajivikas, Kharavela = Kalinganagara, Parantaka I `Maduraikonda`, Great Living Chola Temples 1987/2004, Dholavira UN Tourism Best Tourism Village 2026, Pali/Prakrit Classical Languages Oct 2024)

## Build & Deploy (Local / Codex / Antigravity)
```bash
python3 build_pwa.py        # generates dist/ and Recall-SSC-CGL-2027-AMOLED.html
python3 build_pwa.py --zip  # also generates Recall-PWA-Nord5.zip
```
See [`AGENTS.md`](AGENTS.md) for the full architecture, invariants, and step-by-step instructions for integrating new subject PDFs. Pushing source changes to `main` triggers automatic GitHub Pages deployment via GitHub Actions.

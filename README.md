# Recall · SSC CGL 2027 (AMOLED Dark Offline PWA)

Offline-first General Awareness study companion built for the **OnePlus Nord 5** (true `#000000` **AMOLED Atlas Dark** by default, plus a 1-tap toggle to **Warm Paper Atlas Light** inspired by handcrafted Indian heritage atlases).

## Live App (GitHub Pages)
https://curcu100.github.io/recall-ssc-cgl-2027/

## Install on OnePlus Nord 5 (Android)
1. Open the live URL above in **Google Chrome** while online.
2. Wait ~2 seconds for the Service Worker (`recall-cgl27-v6.3.0`) to precache offline assets.
3. Tap **⋮ → Install app** (or the in-app **Install Recall** banner). After that, it runs fullscreen with **zero internet required**.

## Mind maps

Open **Today → Mind maps** or **Subjects → Mind maps**. Search for a topic or fact, or choose a subject. The library covers 425 Chapter finder entries, 49 Master Notes lectures and 689 lessons. Current Affairs goes directly to its 10 dated lessons.

Each chapter starts with at least eight overview branches. Use the arrows, topic picker or **Explore this map** list to browse 1,076 additional topics across the 425 chapters. For example, the Inflation chapter walks through a price index, and the Constituent Assembly chapter has five more topics covering dates, people, membership and committees.

- **Topics** folds each branch down to its key term. Tap to unfold the explanation.
- **Study** shows the connections. Tap a course fact for its source and explanation. Lesson maps include key ideas and 152 worked examples across the course. The first topic of each Master Notes lecture includes its summary and exam traps. The picker covers all **300** tables, including **202** from individual pages.
- **Recall** hides the terms, study notes and memory cues. Use the clues to answer, then tap to reveal. **Practise facts** quizzes the selected topic’s lesson cards. Supplementary explanations and comparisons use ungraded recall and leave lesson progress unchanged.
- **.vmind** downloads the entire map with separate sheets for its topics, including worked examples and study notes. Downloads follow the Nice Mind v3 text format. The PWA works offline without the Android app.

Chapter selections live in `map_topics.txt` in Chapter finder order. A bare lesson ID selects all its cards. For example, `0:0,3,5` selects the first, fourth and sixth facts of lesson 0. Extra `term = clue` fields supply context. After ` | + `, list additional lessons (the compiler skips cards already selected), or give a topic title followed by ` | term = clue` fields. Numerical problems keep their givens on a separate sheet. `map_lesson_topics.txt` adds background concepts to the ten dated Current Affairs lesson maps.

After building, run `python3 scripts/check_mind_maps.py` for optional browser checks with Python Playwright and Chromium. The standard build still needs only Python.

## Current Content & Design (v6.3.0 · Dec 2026)
- **Economics Exhaustive Audit (v6.3.0):** Completed forensic pass across **all 120** Indian Economics pages against the 147-page PDF (building on v6.2.0's 25-page pass) — added **15 new inline SVG diagrams** (`84` total; fixed undefined `--dg-green-soft`/`--dg-gold-soft` tokens on 4 v6.2 visuals), fixed **every** blank/broken formula (`MRT`, `GDP Deflator × 100`, `Per Capita Income`, `Income Elasticity`, `Green GDP`, `CDR`, `Money Multiplier 1÷CRR`, `CRAR`, `Leverage Ratio`, `HCR`, `M_s`), converted raw text tables (**GST Slabs**, **Demand-Pull vs Cost-Push**, **Demonetization 1978 vs 2016**, **Basel I/II/III**) + added **16th FC horizontal weights**, **17 UN SDGs**, **National MPI 12 indicators & weights**, **NIP ₹111L Cr**, **PSL/UCB dual regulation**, **Exchange Rate Evolution**, **Banking History**, **IPR 1948**, fixed **all** stranded headings (`p.34, 59, 73, 124, 134, 136, 137, 139`), typos (`NSO Office`, `PAL→PSL`, `drown→drawn`, `Difinition`, `Prathama`, `10 health indicators`), and updated verified 2026 facts (**IMF WEO Oct 2026: India 6th nominal $4.06T / proj. 4th 2027 / 3rd PPP**, **Sabka Bima Act 100% insurance FDI Feb 2026**, **SFB PSL 60% FY26**).
- **Polity Subject-Wise Deep Polish (v5.4.0–v5.4.2):** Re-audited **48** Indian Polity PDF pages directly against the original 216-page PDF — fixed **12 scrambled multi-column Article-ordering pages**, put **every PDF trick/mnemonic inside structured tables**, added **9 inline SVG page diagrams**, removed all stray emojis/dingbats and `"typo corrected"` meta-notes (`0` hits), fixed **Art 246A(2)**, **Art 96(2)**, **Bombay HC** (`p.154`), **Central Govt** water tribunals (`p.174`), `p.213` **1909/1919** heading split, and 16th FC (**T. Rabi Sankar**). Upgraded `sw.js` to network-first navigation + `cache: 'reload'` precache + auto-reload once on updates.
- **Heritage Atlas UI:** Deep forest India Gate sunset hero + gold CTA, 8 bespoke multi-color monument subject tiles, illustrated Master Notes shelf, 7-day study calendar strip, dedicated **Progress** tab (`7 days / All time` accuracy + 7-day bar chart + per-subject mastery), distraction-free quiz sheet with circular `A/B/C/D` badges, warm gold streak pill, and 1-tap Sun/Moon theme toggle.
- **689 active-recall lessons** · **5,838 recall questions** · **1,195 indexed book pages** · **49 Master Note lectures** · **300 structured tables** · **84 SVG diagrams**
- **Indian Polity Complete Master Notes** — Full 216-page PDF integrated (23 lectures, 169 cleaned pages, 69 reconstructed in-page tables / 114 total tables, 23 unique ch + 9 inline page diagrams = 32 visuals, 10 extra lessons IDs `661–670`, watermark-free, Dec 2026 updates including 107th Amendment, SC 38 judges, CJI Surya Kant, 15th VP C. P. Radhakrishnan, 16th FC w/ T. Rabi Sankar, Art 246A(2) & p.213 1909/1919 fixes)
- **Indian Economics Complete Master Notes** — Full 147-page PDF integrated (14 lectures, 120 cleaned pages — leaked promo p.121 removed, 93 reconstructed in-page tables / 122 total tables, 14 unique ch + 25 unique inline SVG visuals [27 slots] = 39 unique visuals, 8 extra lessons IDs `671–678`, watermark-free, Dec 2026 updates including RBI Repo `6.00%` / SDF `5.75%` / MSF `6.25%`, FI-Index `70.0` Mar 2026, SFB PSL `60%`, IMF Oct 2026 `6th nominal / 3rd PPP`, Sabka Bima Act `100%` insurance FDI, GST 2.0, CPI base `2024`, GDP/WPI/IIP `2022–23`, SEBI Chair Tuhin Kanta Pandey, VB–G RAM G `125 days`)
- **Ancient History Complete Master Notes** — Full 122-page PDF integrated (12 lectures, 95 cleaned pages, duplicate p.113 removed, 40 reconstructed in-page tables / 64 total tables, 12 unique diagrams, 10 extra lessons IDs `679–688`, watermark-free, verified corrections: Barabar = Ajivikas, Kharavela = Kalinganagara, Parantaka I `Maduraikonda`, Great Living Chola Temples 1987/2004, Dholavira UN Tourism Best Tourism Village 2026, Pali/Prakrit Classical Languages Oct 2024)

## Build & Deploy (Local / Codex / Antigravity)
```bash
python3 build_pwa.py        # generates dist/ and Recall-SSC-CGL-2027-AMOLED.html
python3 build_pwa.py --zip  # also generates Recall-PWA-Nord5.zip
```
See [`AGENTS.md`](AGENTS.md) for the full architecture, invariants, and step-by-step instructions for integrating new subject PDFs. Pushing source changes to `main` triggers automatic GitHub Pages deployment via GitHub Actions.

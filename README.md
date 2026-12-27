# Recall · SSC CGL 2027 (AMOLED Dark Offline PWA)

Offline-first General Awareness study companion built for the **OnePlus Nord 5** (true `#000000` **AMOLED Atlas Dark** by default, plus a 1-tap toggle to **Warm Paper Atlas Light** inspired by handcrafted Indian heritage atlases).

## Live App (GitHub Pages)
https://curcu100.github.io/recall-ssc-cgl-2027/

## Install on OnePlus Nord 5 (Android)
1. Open the live URL above in **Google Chrome** while online.
2. Wait ~2 seconds for the Service Worker (`recall-cgl27-v5.4.1`) to precache offline assets.
3. Tap **⋮ → Install app** (or the in-app **Install Recall** banner). After that, it runs fullscreen with **zero internet required**.

## Current Content & Design (v5.4.0 · Dec 2026)
- **Polity Subject-Wise Deep Polish (v5.4.0):** Re-audited 30 Indian Polity PDF pages directly against the original 216-page PDF — put **every PDF trick/mnemonic inside structured tables** (`p.14` `ATM without Money`, `p.18` `TEARS OF OLD PM`, `p.25` `ISS/SIS`, `p.32` `AAM GUNAH HAI…`, `p.34` `N-A-M-A-A-S-M-A-G-K`, `p.68` `LDC goes to PHC`, `p.78` FDs `(a)–(k)`, `p.88` `PrEEM TReQing…`, `p.123` `PDS DAF`, `p.149` `SC ne SAARC…`, `p.155` `NHRC AAO REST karo`, `p.166` `243–243O`), added **9 new inline SVG page diagrams** (`59` total — 3-tier Govt, State Formation order, Art 26, PRI 3-tier, Art `243E` dissolution timeline, Centre–State pillars, Zonal Councils schematic India map, FC vertical/horizontal devolution, 1919 Dyarchy), removed all stray emojis/dingbats and `"typo corrected"` meta-notes (`0` hits), fixed **Art 246A(2)** (inter-state GST is exclusive to Parliament), restored the dropped **Indian Councils Act, 1909 (contd.)** heading on `p.213`, and updated 16th FC members (`T. Rabi Sankar` part-time member, Jun 2025). Total: **239 structured tables** (`98` ch + `141` in-page across `101` pages) + **59 SVG diagrams**.
- **Heritage Atlas UI:** Deep forest India Gate sunset hero + gold CTA, 8 bespoke multi-color monument subject tiles, illustrated Master Notes shelf, 7-day study calendar strip, dedicated **Progress** tab (`7 days / All time` accuracy + 7-day bar chart + per-subject mastery), distraction-free quiz sheet with circular `A/B/C/D` badges, warm gold streak pill, and 1-tap Sun/Moon theme toggle.
- **689 active-recall lessons** · **5,838 recall questions** · **1,195 indexed book pages** · **49 Master Note lectures**
- **Indian Polity Complete Master Notes** — Full 216-page PDF integrated (23 lectures, 169 cleaned pages, 69 reconstructed in-page tables / 114 total tables, 23 unique ch + 9 inline page diagrams = 32 visuals, 10 extra lessons IDs `661–670`, watermark-free, Dec 2026 updates including 107th Amendment, SC 38 judges, CJI Surya Kant, 15th VP C. P. Radhakrishnan, 16th FC w/ T. Rabi Sankar, Art 246A(2) & p.213 1909/1919 fixes)
- **Indian Economics Complete Master Notes** — Full 147-page PDF integrated (14 lectures, 120 cleaned pages — leaked promo p.121 removed, 32 reconstructed in-page tables / 61 total tables, 14 unique diagrams, 8 extra lessons IDs `671–678`, watermark-free, Dec 2026 updates including RBI Repo `6.00%` / SDF `5.75%` / MSF `6.25%`, GST 2.0, CPI base `2024`, GDP/WPI/IIP `2022–23`, SEBI Chair Tuhin Kanta Pandey, VB–G RAM G `125 days`)
- **Ancient History Complete Master Notes** — Full 122-page PDF integrated (12 lectures, 95 cleaned pages, duplicate p.113 removed, 40 reconstructed in-page tables / 64 total tables, 12 unique diagrams, 10 extra lessons IDs `679–688`, watermark-free, verified corrections: Barabar = Ajivikas, Kharavela = Kalinganagara, Parantaka I `Maduraikonda`, Great Living Chola Temples 1987/2004, Dholavira UN Tourism Best Tourism Village 2026, Pali/Prakrit Classical Languages Oct 2024)

## Build & Deploy (Local / Codex / Antigravity)
```bash
python3 build_pwa.py        # generates dist/ and Recall-SSC-CGL-2027-AMOLED.html
python3 build_pwa.py --zip  # also generates Recall-PWA-Nord5.zip
```
See [`AGENTS.md`](AGENTS.md) for the full architecture, invariants, and step-by-step instructions for integrating new subject PDFs. Pushing source changes to `main` triggers automatic GitHub Pages deployment via GitHub Actions.

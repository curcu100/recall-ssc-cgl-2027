# Recall · SSC CGL 2027 (AMOLED Dark Offline PWA)

Offline-first General Awareness study companion built for the **OnePlus Nord 5** (true `#000000` **AMOLED Atlas Dark** by default, plus a 1-tap toggle to **Warm Paper Atlas Light** inspired by handcrafted Indian heritage atlases).

## Live App (GitHub Pages)
https://curcu100.github.io/recall-ssc-cgl-2027/

## Install on OnePlus Nord 5 (Android)
1. Open the live URL above in **Google Chrome** while online.
2. Wait ~2 seconds for the Service Worker (`recall-cgl27-v5.3.0`) to precache offline assets.
3. Tap **⋮ → Install app** (or the in-app **Install Recall** banner). After that, it runs fullscreen with **zero internet required**.

## Current Content & Design (v5.3.0 · Dec 2026)
- **Complete Page-by-Page Table Pass & 49/49 Unique Diagrams (v5.3.0):** Completed a full forensic audit across all **384 cleaned PDF pages** — reconstructed **53 additional pages** (`+2` cleaned formula pages; `87` PDF pages with tables total, **121** in-page multi-column tables + **98** chapter tables = **219 structured tables**, plus **424** automatic 2-column Key–Value grids) covering Art `371–371J`, FRs vs DPSPs, Budget Stages & 3 Funds, 15th vs 16th FC weights, FRBM targets, Budget 4-quadrant matrix, RLEGP vs MGNREGA, Fixed vs Floating Exchange Rate, 4 Buddhist Councils, Jain Terms, 10 Stupas, Gandhara vs Mathura Art, Gupta Officers/Taxes, and more (plus corrected the PDF p.213 `1909 vs 1919` Separate Electorate mix-up). Added **16 new bespoke SVG diagrams** (`50` total — e.g., **Buddhist Stupa cross-section**, **12 Schedules grid**, **Basel III capital stack**, **12 Five-Year Plans**, **Chola admin pyramid**, **State Art 371**, **High/Subordinate Courts**) so **every single one of the 49/49 chapters has its own unique dedicated visual diagram**.
- **Heritage Atlas UI:** Deep forest India Gate sunset hero + gold CTA, 8 bespoke multi-color monument subject tiles, illustrated Master Notes shelf, 7-day study calendar strip, dedicated **Progress** tab (`7 days / All time` accuracy + 7-day bar chart + per-subject mastery), distraction-free quiz sheet with circular `A/B/C/D` badges, warm gold streak pill, and 1-tap Sun/Moon theme toggle.
- **689 active-recall lessons** · **5,838 recall questions** · **1,195 indexed book pages** · **49 Master Note lectures**
- **Indian Polity Complete Master Notes** — Full 216-page PDF integrated (23 lectures, 169 cleaned pages, 49 reconstructed in-page tables / 94 total tables, 23 unique diagrams, 10 extra lessons IDs `661–670`, watermark-free, Dec 2026 updates including 107th Amendment, SC 38 judges, CJI Surya Kant, 15th VP C. P. Radhakrishnan, 16th FC, p.213 1909/1919 fix)
- **Indian Economics Complete Master Notes** — Full 147-page PDF integrated (14 lectures, 120 cleaned pages — leaked promo p.121 removed, 32 reconstructed in-page tables / 61 total tables, 14 unique diagrams, 8 extra lessons IDs `671–678`, watermark-free, Dec 2026 updates including RBI Repo `6.00%` / SDF `5.75%` / MSF `6.25%`, GST 2.0, CPI base `2024`, GDP/WPI/IIP `2022–23`, SEBI Chair Tuhin Kanta Pandey, VB–G RAM G `125 days`)
- **Ancient History Complete Master Notes** — Full 122-page PDF integrated (12 lectures, 95 cleaned pages, duplicate p.113 removed, 40 reconstructed in-page tables / 64 total tables, 12 unique diagrams, 10 extra lessons IDs `679–688`, watermark-free, verified corrections: Barabar = Ajivikas, Kharavela = Kalinganagara, Parantaka I `Maduraikonda`, Great Living Chola Temples 1987/2004, Dholavira UN Tourism Best Tourism Village 2026, Pali/Prakrit Classical Languages Oct 2024)

## Build & Deploy (Local / Codex / Antigravity)
```bash
python3 build_pwa.py        # generates dist/ and Recall-SSC-CGL-2027-AMOLED.html
python3 build_pwa.py --zip  # also generates Recall-PWA-Nord5.zip
```
See [`AGENTS.md`](AGENTS.md) for the full architecture, invariants, and step-by-step instructions for integrating new subject PDFs. Pushing source changes to `main` triggers automatic GitHub Pages deployment via GitHub Actions.

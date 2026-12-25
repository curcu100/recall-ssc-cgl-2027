# Recall · SSC CGL 2027 (AMOLED Dark Offline PWA)

Offline-first General Awareness study companion built for the **OnePlus Nord 5** (true `#000000` **AMOLED Atlas Dark** by default, plus a 1-tap toggle to **Warm Paper Atlas Light** inspired by handcrafted Indian heritage atlases).

## Live App (GitHub Pages)
https://curcu100.github.io/recall-ssc-cgl-2027/

## Install on OnePlus Nord 5 (Android)
1. Open the live URL above in **Google Chrome** while online.
2. Wait ~2 seconds for the Service Worker (`recall-cgl27-v5.1.0`) to precache offline assets.
3. Tap **⋮ → Install app** (or the in-app **Install Recall** banner). After that, it runs fullscreen with **zero internet required**.

## Current Content & Design (v5.1.0 · Dec 2026)
- **Visual Study Diagrams & Complete Tables (v5.1.0):** All **49/49 Master Note lectures** now include **98 structured comparison tables** (sticky first column + zebra striping) plus **20 handcrafted, theme-aware inline SVG diagrams & schematic maps** (tap-to-zoom modal; covers IVC/Ashokan Edicts/Mahajanapadas/Sangam–Tripartite maps, Nagara/Dravida/Vesara temple cross-section, Demand/Supply, GDP bridge, Lorenz/Phillips/Laffer/Kuznets curves, M0–M4 money supply, RBI LAF corridor, 5 Writs, Parliament bills, Judiciary pyramid, 73rd/74th PR, Emergencies), plus a quick-jump section bar and Key–Value formatting in the raw Reference Library.
- **Heritage Atlas UI:** Deep forest India Gate sunset hero + gold CTA, 8 bespoke multi-color monument subject tiles, illustrated Master Notes shelf, 7-day study calendar strip, dedicated **Progress** tab (`7 days / All time` accuracy + 7-day bar chart + per-subject mastery), distraction-free quiz sheet with circular `A/B/C/D` badges, warm gold streak pill, and 1-tap Sun/Moon theme toggle.
- **689 active-recall lessons** · **5,838 recall questions** · **1,195 indexed book pages** · **49 Master Note lectures**
- **Indian Polity Complete Master Notes** — Full 216-page PDF integrated (23 lectures, 169 cleaned pages, 10 extra lessons IDs `661–670`, watermark-free, offline searchable, Dec 2026 updates including 107th Amendment, SC 38 judges, CJI Surya Kant, 15th VP C. P. Radhakrishnan, 16th Finance Commission)
- **Indian Economics Complete Master Notes** — Full 147-page PDF integrated (14 lectures, 121 cleaned pages, 8 extra lessons IDs `671–678`, watermark-free, offline searchable, Dec 2026 updates including RBI Repo `6.00%` / SDF `5.75%` / MSF `6.25%`, GST 2.0, CPI base `2024` correcting p.62, GDP/WPI/IIP `2022–23`, SEBI Chair Tuhin Kanta Pandey, VB–G RAM G `125 days`)
- **Ancient History Complete Master Notes** — Full 122-page PDF integrated (12 lectures, 95 cleaned pages, duplicate p.113 removed, 10 extra lessons IDs `679–688`, watermark-free, offline searchable, verified corrections: Barabar = Ajivikas, Kharavela = Kalinganagara, Parantaka I `Maduraikonda`, Great Living Chola Temples 1987/2004, Dholavira UN Tourism Best Tourism Village 2026, Pali/Prakrit Classical Languages Oct 2024)

## Build & Deploy (Local / Codex / Antigravity)
```bash
python3 build_pwa.py        # generates dist/ and Recall-SSC-CGL-2027-AMOLED.html
python3 build_pwa.py --zip  # also generates Recall-PWA-Nord5.zip
```
See [`AGENTS.md`](AGENTS.md) for the full architecture, invariants, and step-by-step instructions for integrating new subject PDFs. Pushing source changes to `main` triggers automatic GitHub Pages deployment via GitHub Actions.

# AGENTS.md — Recall · SSC CGL 2027 (AMOLED Dark Offline PWA)

This repository is the **single shared source of truth** for both **OpenAI Codex** (Web or CLI) and **Antigravity**.
Every push to `main` (source branch) runs GitHub Actions (`.github/workflows/deploy-pages.yml`) to run `python3 build_pwa.py` and auto-deploy `dist/` to GitHub Pages:

- **Live PWA:** https://curcu100.github.io/recall-ssc-cgl-2027/
- **Target device:** OnePlus Nord 5 (`424×933` CSS viewport, Heritage Atlas dual themes: true `#000000` AMOLED Atlas Dark default + `#faf8f1` Warm Paper Atlas Light via 1-tap header toggle or Settings).

## Repository Layout

- `src/` — PWA source shell and UI (`index.html`, `styles.css`, `art.js`, `diagrams.js`, `guide.js`, `path.js`, `papers.js`, `notes.js`, `theory.js`, `vmind.js`, `sheets.js`, `maps.js`, `app.js`, `manifest.webmanifest`, `sw.js`, `icons/` including `icon.svg`, `icon-192.png`, `icon-512.png`, `icon-maskable-512.png`). Navigation has 5 tabs: **Today · Subjects · Practice · Revise · Progress**.
- `theory/` — Unified **Ultimate Theory** textbooks combining all sources per subject:
  - `polity.json`: 25 chapters, 285 tables, 32 SVG diagrams, 146 MCQs, ~97,472 words synthesizing Book 0 `61/61` pp. + Book 4 `42/42` pp. + Parmar `23/23` lectures + Repeaters `40/40` sheets, zero orphans (`scripts/extract_polity_sources.py`, `scripts/audit_polity_theory.py`, `scripts/build_polity_theory.py`).
  - `economics.json`: 18 chapters, 155 tables, 55 unique SVG diagrams, 108 MCQs, ~46,570 words synthesizing Book 0 `pp. 462–521` + Book 6 `pp. 3–90` + Parmar `14/14` lectures (`119` pure pp.) + Repeaters `28/28` sheets, zero orphans (`scripts/extract_economics_sources.py`, `scripts/audit_economics_theory.py`, `scripts/build_economics_theory.py`).
- `deep_notes/` — Integrated subject-PDF Master Notes packs + active-recall extra lessons (**162** lectures, **882** pure PDF pages, **1,097** structured tables, **114** SVG diagrams + **483** watermark-free Science vector WebP diagrams):
  - `polity.json` (23 lectures, 45 ch + 69 pg tables = 114, 23 unique ch + 9 inline page diagrams, 169 cleaned pages, zero emojis / zero typo meta-notes / all tricks in tables) + `polity_extra_lessons.json` (10 lessons, IDs `661–670`, `s=0`)
  - `economics.json` (14 lectures, 29 ch + 99 pg tables = 128 incl. `p.3` Adam Smith table, 15 ch + 41 unique inline page diagrams [43 slots], 119 pure content pages — promo p.121 & cover p.109 removed, **single-source-of-truth: 0 table↔prose dumps**, zero broken formulas/glitches/stranded headings/emojis/meta-notes) + `economics_extra_lessons.json` (8 lessons, IDs `671–678`, `s=3`)
  - `ancient_history.json` (12 lectures, 24 ch + 49 pg tables = 73, 12 ch + 14 inline page diagrams = 26 unique visuals, 95 cleaned pages, zero meta-notes/typos/dupes, `PCS TWO C` trick table & 6 Mudras included) + `ancient_history_extra_lessons.json` (10 lessons, IDs `679–688`, `s=1`)
  - `biology.json` (38 ch, 169 pp., 215 tbl, 85 WebP fig, 10 MCQs) + `biology_extra_lessons.json` (12 lessons, IDs `689–700`, `s=4`)
  - `physics.json` (28 ch, 115 pp., 136 tbl, 256 WebP fig, 89 MCQs) + `physics_extra_lessons.json` (10 lessons, IDs `701–710`, `s=4`)
  - `chemistry.json` (15 ch, 104 pp., 110 tbl, 142 WebP fig, 34 MCQs) + `chemistry_extra_lessons.json` (8 lessons, IDs `711–718`, `s=4`)
  - `static_gk.json` (32 ch, 111 pure pp., 321 tbl, 51 SSC PYQ callouts, 128 MCQs, verified 2025–2026 updates) + `static_gk_extra_lessons.json` (12 lessons, IDs `719–730`, `s=5`)
  - `science_figs/` (483 watermark-free vector diagram WebPs totaling `3.75 MB`, bundled into one lazy-loaded `dist/data/sci-figs.js` precached in `sw.js` and inlined into standalone HTML)
- `base_data/` — Original verified course text files, `audit/` unseen shift checks, `snapshots.json`, `expand_lists.py`, and `assess.py`. **Do not reorder or edit frozen lessons `0..660`.**
- `cache/` — `books.json` (8 reference books, 1,195 pages) and `guide_names.json` (18 parts, 425 entries).
- `scripts/` — Reference PDF compilers (`build_polity_notes.py`, `build_economics_notes.py`, `build_ancient_history_notes.py`, `build_science_notes.py`, `polish_science_notes.py`, `build_static_gk_notes.py`, `polish_static_gk_notes.py`), Ultimate Theory tooling (`extract_polity_sources.py`, `audit_polity_theory.py`, `build_polity_theory.py`, `extract_economics_sources.py`, `audit_economics_theory.py`, `build_economics_theory.py`), plus idempotent `reconstruct_pdf_tables.py`, `reconstruct_pdf_tables_pass2.py`, `enrich_tables_diagrams.py`, `polish_polity_pages.py` (v5.4.0–v5.4.2 Polity: 48 pages), `polish_economics_pages.py` (v6.2.0–v6.3.0 Economics tables & 25 SVGs), `restore_economics_full.py` (v6.4.0 — superseded on 65 pages by `dedup_economics_v65.py`), `dedup_economics_v65.py` (v6.5.0: single-source-of-truth Economics), and `polish_ancient_history_v66.py` (v6.7.0: 14 Ancient History SVGs → 114 total, tables across `a01/a04/a06/a08/a10/a11` → 73 AH / 315 total, zero meta-notes/typos, plus Economics `p.3` Adam Smith table).
- `sheet_maps/` — Structured revision sheets and geography diagrams (147 sheets, 261 tables, 26 figures). History adds 49 sheets with related chapter routes and guided topics in `history_topics.json`. The optional `scripts/import_sheet_maps.py` compiler uses local PDFs. Run the ordinary build without PDFs or extra dependencies.
- `map_topics.txt` — Chapter finder selections for mind maps. The reader uses permanent card IDs, supplementary chapter facts and additional topics. Lesson and Master Notes maps follow course data, with extra lesson concepts in `map_lesson_topics.txt`.
- `build_pwa.py` — Deterministic compiler (uses only Python stdlib + relative paths). Builds `dist/`, `Recall-SSC-CGL-2027-AMOLED.html`, and (with `--zip`) `Recall-PWA-Nord5.zip`.

## Non-Negotiable Invariants

1. **Preserve lesson IDs `0..660`:** `build_pwa.py` checks exact SHA-256 hashes against `base_data/audit/snapshots.json` for snapshots `648` and `661` plus all 6 unseen shift scores. Never insert, delete, or reorder lessons before index `661`.
2. **Keep `pack_order` append-only in `build_pwa.py`:**
   ```python
   pack_order = ['polity', 'economics', 'ancient_history', 'biology', 'physics', 'chemistry', 'static_gk']  # Append new packs at the END only!
   ```
   Existing users' `localStorage` progress maps by numeric lesson index (`661–670` Polity, `671–678` Economics, `679–688` Ancient History, `689–700` Biology, `701–710` Physics, `711–718` Chemistry, `719–730` Static GK). When adding a new subject PDF, append it to the END of `pack_order` so its lessons get IDs `731+`.
3. **Never commit raw PDFs (>100 MB or copyrighted):** Keep source PDFs locally (ignored by `.gitignore` under `pdfs/` and `*.pdf`) and commit only the cleaned `deep_notes/<slug>.json`, `deep_notes/<slug>_extra_lessons.json`, and compiler script in `scripts/`.
4. **Always bump `CACHE_NAME` in `src/sw.js`:** Increment `recall-cgl27-v7.8.0` → `v7.8.1` / `v7.9.0` (etc.) on every release so Chrome on the OnePlus Nord 5 discards the old precache and serves the new bundle.
5. **Subject-pack purity & zero watermarks:** Strip coaching watermarks, phone numbers, Telegram handles, batch banners, and poster/divider cover pages from `fullPages`. Verify `0` hits after compiling.
6. **Verify time-sensitive SSC CGL facts online before patching:** Cross-check dates, officeholders, rates, amendments, and base years against official sources (PIB, RBI, ECI, SCI, MoSPI, Digital Sansad). Preserve historical context when noting a replaced rule/person.
7. **Icons stay in `src/icons/`:** Keep `icon-192.png`, `icon-512.png`, `icon-maskable-512.png`, and `icon.svg` inside `src/icons/`.
8. **Avoid parallel conflicting edits:** When switching between Codex and Antigravity, pull the latest `main` first (`git pull origin main`) or work on a feature branch / PR.

## How to Integrate a New Subject PDF

1. Install PyMuPDF locally if extracting PDF text: `pip install pymupdf` (do not commit the raw PDF or `cache/<slug>_pdf/`).
2. Map lecture boundaries (skip poster/divider/promo pages), clean watermarks, merge broken mid-sentence wraps, and apply verified inline errata patches (see `scripts/build_economics_notes.py`).
3. Create `deep_notes/<slug>.json` matching this schema:
   ```json
   {
     "id": "geography",
     "subjectIndex": 2,
     "title": "Indian & World Geography · Complete Master Notes",
     "badge": "Full XXX-Page PDF Integrated",
     "subtitle": "...",
     "note": "...",
     "pdfIntegrated": true,
     "chapters": [
       {
         "id": "g01-slug",
         "num": "01",
         "pdfRange": "PDF pp. 2–10",
         "title": "...",
         "tag": "Lecture 01 · ...",
         "summary": "...",
         "mnemonic": "...",
         "traps": ["..."],
         "tables": [{"caption": "...", "headers": ["A", "B"], "rows": [["1", "2"]]}],
         "checks": [{"q": "...?", "opts": ["A", "B", "C", "D"], "ans": 0, "why": "..."}],
         "fullPages": [{"p": 2, "lines": ["..."]}]
       }
     ]
   }
   ```
   `subjectIndex` mapping: `0` Indian Polity · `1` History · `2` Geography · `3` Economics · `4` General Science · `5` Static GK · `6` Environment · `7` Current Affairs.
4. Create `deep_notes/<slug>_extra_lessons.json` with high-yield active-recall lessons (`s` = `subjectIndex`, `len(f) >= 4`, `q` ends with `?`, `after` = anchor lesson index in `0..660`).
5. Append `'<slug>'` to the end of `pack_order` in `build_pwa.py`.
6. Update `src/sw.js` `CACHE_NAME` (bump version) and update `about()` in `src/app.js` (and optionally `src/manifest.webmanifest` shortcuts — keep ≤4). Note: `notes.js`, `path.js`, `directory()`, and `search()` automatically render all packs in `deepNotes`.
7. Run `python3 build_pwa.py --zip` and confirm:
   - `Verified snapshot 648: OK`
   - `Verified snapshot 661: OK`
   - `Verified all 6 unseen shift scores: OK`
   - New pack + extra lessons loaded cleanly with expected counts.
8. Verify in a headless browser at `424×933` (`device_scale_factor=2`, dark mode): `<=1px` horizontal overflow across all lectures, `0` console/page errors, inline MCQs work, Search auto-filter + `<mark>` highlight work, offline SW reload works, and `Recall-SSC-CGL-2027-AMOLED.html` opens cleanly via `file://`.
9. Commit and push to `main` (never commit `pdfs/` or `dist/`). GitHub Actions builds and deploys `dist/` to GitHub Pages automatically.

## Build & Local Verification Commands

```bash
python3 build_pwa.py         # builds dist/ and Recall-SSC-CGL-2027-AMOLED.html
python3 build_pwa.py --zip   # also builds Recall-PWA-Nord5.zip
python3 -m http.server 8080 -d dist
```

No Node build step or npm dependencies are required. The PWA uses vanilla ES modules/scripts, CSS custom properties, `<dialog>`, and a cache-first Service Worker (`src/sw.js`).

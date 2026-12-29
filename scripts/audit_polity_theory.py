#!/usr/bin/env python3
"""Strict cross-source accuracy, coverage, purity, and schema auditor for
Polity Ultimate Theory chapter JSONs."""
import json, re, sys
from pathlib import Path

REPO = Path('/home/antigravity/recall-repo')
SRC_DIR = Path('/home/antigravity/.gemini/jetski/brain/v1/default/jetski_remote_agents_3p_devbox/2fd23775-d010-4b7a-8c00-ffcc2838d84c/scratch/polity_theory_src')
OUT_DIR = Path('/home/antigravity/.gemini/jetski/brain/v1/default/jetski_remote_agents_3p_devbox/2fd23775-d010-4b7a-8c00-ffcc2838d84c/scratch/polity_theory_out')

VALID_CALLOUT_KINDS = {'trap', 'update', 'trick', 'compare', 'case'}
FORBIDDEN_WORDS = [
    r'parmar', r'anil yadav', r'the repeaters', r'telegram', r'youtube', r'instagram',
    r'whatsapp', r'\+91\s*\d{5}', r'\b\d{10}\b', r'typo corrected', r'spelling corrected',
    r'\[corrected\]', r'\[note:', r'pdf had a', r'source error', r't\.me/',
]
HTML_RE = re.compile(r'<\s*/?\s*(b|i|br|div|span|p|ul|li|table|tr|td|th|h[1-6]|script|style)\b', re.I)
EMOJI_RE = re.compile(r'[\U0001F300-\U0001FAFF\u2600-\u27BF]')
ART_RE = re.compile(r'\bArt(?:icle)?s?\.?\s*(\d{1,3}[A-Z]?(?:\(\d+\))?)', re.I)
AMEND_RE = re.compile(r'\b(\d{1,3})(?:st|nd|rd|th)\s+(?:Constitutional\s+)?Amendment', re.I)
YEAR_RE = re.compile(r'\b(17\d{2}|18\d{2}|19\d{2}|20[0-2]\d)\b')

def load_diagram_ids():
    js = (REPO / 'src/diagrams.js').read_text(encoding='utf-8')
    return set(re.findall(r'^\s{2}([a-zA-Z0-9_]+):\s*\{', js, re.M))

def flatten_text(ch):
    parts = [ch.get('title',''), ch.get('tagline',''), ch.get('bigIdea','')]
    parts.extend(ch.get('anchors', []))
    for sec in ch.get('sections', []):
        parts.append(sec.get('heading', ''))
        for b in sec.get('blocks', []):
            t = b.get('type')
            if t == 'p':
                parts.append(b.get('text', ''))
            elif t == 'ul':
                parts.extend(b.get('items', []))
            elif t == 'table':
                parts.append(b.get('caption', ''))
                parts.extend(str(h) for h in b.get('headers', []))
                for r in b.get('rows', []):
                    parts.extend(str(c) for c in r)
            elif t == 'callout':
                parts.append(b.get('title', ''))
                parts.append(b.get('text', ''))
    parts.extend(ch.get('traps', []))
    parts.extend(ch.get('factsChecklist', []))
    for q in ch.get('checks', []):
        parts.append(q.get('q', ''))
        parts.extend(q.get('opts', []))
        parts.append(q.get('why', ''))
    return '\n'.join(parts)

def audit_chapter(num, diag_ids, cmap_by_num):
    p = OUT_DIR / f'ch{num}.json'
    src_p = SRC_DIR / f'ch{num}.txt'
    if not p.exists():
        return [f'ch{num}: MISSING OUTPUT FILE'], []
    errors, warnings = [], []
    try:
        ch = json.loads(p.read_text(encoding='utf-8'))
    except Exception as e:
        return [f'ch{num}: INVALID JSON ({e})'], []

    meta = cmap_by_num[num]
    for k in ('id', 'num', 'title', 'tagline', 'readMin', 'weightage', 'sources', 'bigIdea', 'anchors', 'sections', 'traps', 'factsChecklist', 'checks'):
        if k not in ch or ch[k] in (None, '', []):
            errors.append(f'missing/empty field: {k}')
    if ch.get('id') != meta['id']:
        errors.append(f'id mismatch: {ch.get("id")} != {meta["id"]}')
    if ch.get('num') != num:
        errors.append(f'num mismatch: {ch.get("num")} != {num}')

    used_diags = set()
    tbl_count = 0
    for si, sec in enumerate(ch.get('sections', []), 1):
        if not sec.get('id') or not sec.get('heading') or not sec.get('blocks'):
            errors.append(f'sec {si} missing id/heading/blocks')
        for bi, b in enumerate(sec.get('blocks', []), 1):
            t = b.get('type')
            if t == 'p':
                if not b.get('text', '').strip():
                    errors.append(f's{si}.b{bi}: empty p')
            elif t == 'ul':
                if not b.get('items') or any(not str(x).strip() for x in b['items']):
                    errors.append(f's{si}.b{bi}: empty ul item')
            elif t == 'table':
                tbl_count += 1
                hdrs, rows = b.get('headers', []), b.get('rows', [])
                if not b.get('caption') or len(hdrs) < 2 or not rows:
                    errors.append(f's{si}.b{bi}: invalid table meta')
                for ri, r in enumerate(rows, 1):
                    if len(r) != len(hdrs):
                        errors.append(f's{si}.b{bi}.r{ri}: col count {len(r)} != {len(hdrs)}')
                    if any(str(c).strip() == '' for c in r):
                        errors.append(f's{si}.b{bi}.r{ri}: empty cell')
            elif t == 'diagram':
                did = b.get('id', '')
                if did not in diag_ids:
                    errors.append(f's{si}.b{bi}: unknown diagram id {did!r}')
                used_diags.add(did)
            elif t == 'callout':
                if b.get('kind') not in VALID_CALLOUT_KINDS or not b.get('title') or not b.get('text'):
                    errors.append(f's{si}.b{bi}: invalid callout')
            else:
                errors.append(f's{si}.b{bi}: unknown block type {t!r}')

    missing_diags = set(meta.get('diagrams', [])) - used_diags
    if missing_diags:
        warnings.append(f'unused assigned diagrams: {sorted(missing_diags)}')

    if len(ch.get('checks', [])) < 4:
        warnings.append(f'only {len(ch.get("checks", []))} MCQs')
    for qi, q in enumerate(ch.get('checks', []), 1):
        if not q.get('q','').strip().endswith('?'):
            warnings.append(f'q{qi} does not end with ?')
        if len(q.get('opts', [])) != 4 or len(set(q.get('opts', []))) != 4:
            errors.append(f'q{qi} opts invalid/duplicate')
        if q.get('ans') not in (0, 1, 2, 3):
            errors.append(f'q{qi} ans invalid')

    text = flatten_text(ch)
    if HTML_RE.search(text):
        errors.append(f'raw HTML detected: {HTML_RE.search(text).group(0)}')
    em = EMOJI_RE.findall(text)
    if em:
        errors.append(f'emoji detected: {em[:5]}')
    low = text.lower()
    for pat in FORBIDDEN_WORDS:
        m = re.search(pat, low)
        if m:
            errors.append(f'forbidden pattern {pat!r}: {m.group(0)!r}')

    # Cross-source Article & Amendment numeric coverage check
    src_txt = src_p.read_text(encoding='utf-8')
    out_arts = {re.match(r'\d+', a).group(0) for a in ART_RE.findall(text)}
    src_arts = {re.match(r'\d+', a).group(0) for a in ART_RE.findall(src_txt) if 1 <= int(re.match(r'\d+', a).group(0)) <= 395}
    miss_arts = sorted(src_arts - out_arts, key=lambda x: int(x))
    # Only flag missing Articles as warnings (some are out-of-scope refs on shared pages)
    if len(miss_arts) > 0:
        warnings.append(f'missing src Art numbers ({len(miss_arts)}): {miss_arts[:18]}{"..." if len(miss_arts)>18 else ""}')

    out_amends = {int(a) for a in AMEND_RE.findall(text)}
    src_amends = {int(a) for a in AMEND_RE.findall(src_txt) if 1 <= int(a) <= 107}
    miss_amends = sorted(src_amends - out_amends)
    if miss_amends:
        warnings.append(f'missing src Amendments ({len(miss_amends)}): {miss_amends[:15]}{"..." if len(miss_amends)>15 else ""}')

    # Outdated-fact tripwires
    if '26 october 1948' in low or '26 oct 1948' in low:
        errors.append('OUTDATED: J&K Instrument of Accession is 26 Oct 1947, not 1948')
    if 'maharashtra high court' in low:
        errors.append('ERROR: use Bombay High Court, not Maharashtra High Court')
    if re.search(r'\b34\s+judges\b', low) and '38' not in text:
        errors.append('OUTDATED: SC 34 judges mentioned without 38 judges Dec 2026 update')
    if 'dhankhar' in low and 'radhakrishnan' not in low:
        errors.append('OUTDATED: Dhankhar mentioned without 15th VP C. P. Radhakrishnan')

    # Intra-chapter duplicate long sentences
    seen_p = set()
    for sec in ch.get('sections', []):
        for b in sec.get('blocks', []):
            if b.get('type') == 'p':
                norm = re.sub(r'\s+', ' ', b['text'].strip().lower())
                if len(norm) > 60 and norm in seen_p:
                    warnings.append(f'duplicate paragraph: {norm[:60]}')
                seen_p.add(norm)

    words = len(text.split())
    print(f'ch{num} | {len(ch.get("sections",[])):2d} sec | {tbl_count:2d} tbl | {len(used_diags)} dg | {len(ch.get("checks",[]))} mcq | {words:5d} words | ERR={len(errors)} WARN={len(warnings)}')
    for e in errors:
        print(f'   [ERR]  {e}')
    for w in warnings:
        print(f'   [WARN] {w}')
    return errors, warnings

def main():
    diag_ids = load_diagram_ids()
    cmap = json.loads((SRC_DIR / 'chapter_map.json').read_text(encoding='utf-8'))
    cmap_by_num = {c['num']: c for c in cmap}
    nums = sys.argv[1:] if len(sys.argv) > 1 else [c['num'] for c in cmap if (OUT_DIR / f'ch{c["num"]}.json').exists()]
    tot_e = tot_w = 0
    for n in nums:
        e, w = audit_chapter(n.zfill(2), diag_ids, cmap_by_num)
        tot_e += len(e)
        tot_w += len(w)
    print(f'\nAUDIT SUMMARY ({len(nums)} chapters): {tot_e} ERRORS, {tot_w} WARNINGS')
    if tot_e:
        sys.exit(1)

if __name__ == '__main__':
    main()

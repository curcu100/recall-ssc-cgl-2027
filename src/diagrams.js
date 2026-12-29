// Handcrafted, theme-aware SVG visual diagrams & schematic maps for Master Notes (v6.6.0 · 114 diagrams: 50 chapter + 9 Polity + 41 Economics + 14 Ancient History page visuals).
// Adapts automatically to AMOLED Atlas Dark (#000000) and Warm Paper Atlas Light (#faf8f1).
const STUDY_DIAGRAMS = {
  // ===== POLITY (23 Chapter + 9 PDF Page Diagrams) =====
  polity_timeline_organs: {
    title: 'Making of the Constitution & Three Organs of Government',
    caption: 'Constitutional timeline (1946–1950) above the separation of powers across Legislature, Executive, and Judiciary.',
    svg: `<svg viewBox="0 0 680 350" class="dg-svg" role="img" aria-label="Constitutional timeline 1946 to 1950 and three organs of government">
      <rect width="680" height="350" rx="16" fill="var(--dg-bg)"/>
      <text x="24" y="30" class="dg-kicker">TIMELINE · 2 YRS 11 MONTHS 18 DAYS</text>
      <line x1="56" y1="78" x2="624" y2="78" stroke="var(--dg-green)" stroke-width="3" stroke-linecap="round"/>
      ${[
        [68, '9 Dec 1946', '1st Sitting', 'S. Sinha (temp.)'],
        [176, '11 Dec 1946', 'President', 'R. Prasad elected'],
        [284, '13 Dec 1946', 'Objectives Res.', 'J. L. Nehru'],
        [392, '29 Aug 1947', 'Drafting Comm.', 'B. R. Ambedkar'],
        [500, '26 Nov 1949', 'Adopted', '395 Art · 8 Sch'],
        [608, '26 Jan 1950', 'In Force', 'Republic Day']
      ].map(([x, dt, l1, l2], i) => `
        <circle cx="${x}" cy="78" r="9" fill="${i >= 4 ? 'var(--dg-gold)' : 'var(--dg-green)'}" stroke="var(--dg-bg)" stroke-width="2.5"/>
        <text x="${x}" y="58" text-anchor="middle" class="dg-label-bold">${dt}</text>
        <text x="${x}" y="102" text-anchor="middle" class="dg-sub-bold">${l1}</text>
        <text x="${x}" y="117" text-anchor="middle" class="dg-tiny">${l2}</text>
      `).join('')}
      <line x1="24" y1="140" x2="656" y2="140" stroke="var(--dg-line)" stroke-dasharray="4 4"/>
      <text x="24" y="166" class="dg-kicker">CONSTITUTIONAL ARCHITECTURE · SEPARATION OF POWERS</text>
      <rect x="245" y="178" width="190" height="36" rx="18" fill="var(--dg-forest)"/>
      <text x="340" y="201" text-anchor="middle" fill="#fffceb" font-size="12" font-weight="700">Constitution of India (Supreme)</text>
      <path d="M340 214v16M130 230h420M130 230v14M340 230v14M550 230v14" stroke="var(--dg-line-strong)" stroke-width="2" fill="none"/>
      <rect x="30" y="244" width="200" height="86" rx="14" fill="var(--dg-soft)" stroke="var(--dg-green)" stroke-width="1.4"/>
      <text x="130" y="268" text-anchor="middle" class="dg-head-g">LEGISLATURE</text>
      <text x="130" y="287" text-anchor="middle" class="dg-sub">Makes Laws</text>
      <text x="130" y="305" text-anchor="middle" class="dg-tiny">Parliament (LS + RS + Pres.)</text>
      <text x="130" y="320" text-anchor="middle" class="dg-tiny">&amp; State Legislatures</text>
      <rect x="240" y="244" width="200" height="86" rx="14" fill="var(--dg-cream)" stroke="var(--dg-gold)" stroke-width="1.4"/>
      <text x="340" y="268" text-anchor="middle" class="dg-head-y">EXECUTIVE</text>
      <text x="340" y="287" text-anchor="middle" class="dg-sub">Implements Laws</text>
      <text x="340" y="305" text-anchor="middle" class="dg-tiny">President · PM &amp; CoM · AG</text>
      <text x="340" y="320" text-anchor="middle" class="dg-tiny">Governor · CM &amp; State CoM</text>
      <rect x="450" y="244" width="200" height="86" rx="14" fill="var(--dg-blue-soft)" stroke="var(--dg-blue)" stroke-width="1.4"/>
      <text x="550" y="268" text-anchor="middle" class="dg-head-b">JUDICIARY</text>
      <text x="550" y="287" text-anchor="middle" class="dg-sub">Interprets &amp; Protects</text>
      <text x="550" y="305" text-anchor="middle" class="dg-tiny">Supreme Court (38 Judges)</text>
      <text x="550" y="320" text-anchor="middle" class="dg-tiny">25 High Courts · Sub. Courts</text>
    </svg>`
  },

  polity_writs: {
    title: 'Five Constitutional Writs (Art 32 & Art 226)',
    caption: 'Dr. Ambedkar called Article 32 the “Heart and Soul of the Constitution”. High Courts (Art 226) enjoy wider writ jurisdiction than the Supreme Court (Art 32).',
    svg: `<svg viewBox="0 0 680 356" class="dg-svg" role="img" aria-label="Five constitutional writs diagram under Articles 32 and 226">
      <rect width="680" height="356" rx="16" fill="var(--dg-bg)"/>
      <rect x="190" y="18" width="300" height="44" rx="22" fill="var(--dg-forest)"/>
      <text x="340" y="37" text-anchor="middle" fill="#ffcf66" font-size="11" font-weight="700" letter-spacing="1">WRIT JURISDICTION</text>
      <text x="340" y="53" text-anchor="middle" fill="#fffceb" font-size="11.5" font-weight="600">SC: Art 32 (FR only)  ·  HC: Art 226 (FR + Legal)</text>
      <path d="M340 62v18M82 80h516" stroke="var(--dg-line-strong)" stroke-width="2" fill="none"/>
      ${[
        [24, 96, '1', 'Habeas Corpus', '“To have the body”', 'Releases a person', 'illegally detained.', 'Public + Private', 'var(--dg-soft)', 'var(--dg-green)'],
        [152, 96, '2', 'Mandamus', '“We command”', 'Orders public official', 'to perform duty.', 'NOT vs Pres./Gov.', 'var(--dg-blue-soft)', 'var(--dg-blue)'],
        [280, 96, '3', 'Prohibition', '“To forbid”', 'Higher court stops', 'lower court mid-case.', 'Preventive (before)', 'var(--dg-cream)', 'var(--dg-gold)'],
        [408, 96, '4', 'Certiorari', '“To be certified”', 'Quashes an illegal', 'lower court order.', 'Curative (after)', 'var(--dg-pink)', 'var(--dg-bad)'],
        [536, 96, '5', 'Quo Warranto', '“By what authority”', 'Challenges illegal', 'holding of office.', 'Public office only', 'var(--dg-soft)', 'var(--dg-green)']
      ].map(([x, y, n, name, lit, d1, d2, note, bg, col]) => `
        <line x1="${x + 60}" y1="80" x2="${x + 60}" y2="${y}" stroke="${col}" stroke-width="2"/>
        <rect x="${x}" y="${y}" width="120" height="176" rx="14" fill="${bg}" stroke="${col}" stroke-width="1.4"/>
        <circle cx="${x + 60}" cy="${y + 26}" r="14" fill="${col}"/>
        <text x="${x + 60}" y="${y + 31}" text-anchor="middle" fill="var(--dg-on-solid)" font-size="12" font-weight="800">${n}</text>
        <text x="${x + 60}" y="${y + 58}" text-anchor="middle" class="dg-label-bold">${name}</text>
        <text x="${x + 60}" y="${y + 76}" text-anchor="middle" class="dg-tiny-italic">${lit}</text>
        <line x1="${x + 16}" y1="${y + 88}" x2="${x + 104}" y2="${y + 88}" stroke="var(--dg-line)" stroke-width="1"/>
        <text x="${x + 60}" y="${y + 109}" text-anchor="middle" class="dg-tiny">${d1}</text>
        <text x="${x + 60}" y="${y + 124}" text-anchor="middle" class="dg-tiny">${d2}</text>
        <rect x="${x + 10}" y="${y + 140}" width="100" height="24" rx="12" fill="var(--dg-card)"/>
        <text x="${x + 60}" y="${y + 156}" text-anchor="middle" class="dg-micro">${note}</text>
      `).join('')}
      <rect x="24" y="290" width="632" height="48" rx="12" fill="var(--dg-card)" stroke="var(--dg-line-strong)"/>
      <text x="42" y="311" class="dg-sub-bold">Exam Trap · Citizens-ONLY Fundamental Rights (NOT for foreigners):</text>
      <text x="42" y="328" class="dg-tiny">Articles 15, 16, 19, 29, 30  |  All other FRs (14, 20, 21, 21A, 22–28) apply to both citizens &amp; foreigners (except enemy aliens).</text>
    </svg>`
  },

  polity_parliament: {
    title: 'How a Bill Becomes Law: Ordinary vs Money Bill',
    caption: 'Lok Sabha Speaker certifies a Money Bill (Art 110). Rajya Sabha has only 14 days and there is NO joint sitting for Money or Amendment Bills.',
    svg: `<svg viewBox="0 0 680 342" class="dg-svg" role="img" aria-label="Parliament ordinary bill versus money bill flowchart">
      <rect width="680" height="342" rx="16" fill="var(--dg-bg)"/>
      <text x="24" y="28" class="dg-kicker">PATH A · ORDINARY BILL (ART 107) — JOINT SITTING ALLOWED (ART 108)</text>
      ${[
        [24, 44, 128, '1. Either House', 'LS or RS · 3 Readings'],
        [182, 44, 128, '2. Other House', 'May pass / amend / hold 6 mo'],
        [340, 44, 134, '3. Deadlock?', 'Joint Sitting (Pres. calls)\nSpeaker presides'],
        [504, 44, 152, '4. President (Art 111)', 'Assent · Withhold · Return once']
      ].map(([x, y, w, h, d], i) => `
        <rect x="${x}" y="${y}" width="${w}" height="68" rx="12" fill="${i === 3 ? 'var(--dg-cream)' : 'var(--dg-soft)'}" stroke="${i === 3 ? 'var(--dg-gold)' : 'var(--dg-green)'}" stroke-width="1.4"/>
        <text x="${x + w / 2}" y="${y + 26}" text-anchor="middle" class="dg-label-bold">${h}</text>
        ${d.split('\n').map((ln, k) => `<text x="${x + w / 2}" y="${y + 44 + k * 14}" text-anchor="middle" class="dg-tiny">${ln}</text>`).join('')}
        ${i < 3 ? `<path d="M${x + w} ${y + 34}h24m-6-5 6 5-6 5" stroke="var(--dg-green)" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"/>` : ''}
      `).join('')}
      <line x1="24" y1="136" x2="656" y2="136" stroke="var(--dg-line)" stroke-dasharray="4 4"/>
      <text x="24" y="162" class="dg-kicker">PATH B · MONEY BILL (ART 110) — NO JOINT SITTING · NO RETURN BY PRESIDENT</text>
      ${[
        [24, 178, 134, '1. Pres. Prior Rec.', 'Introduced in\nLok Sabha ONLY'],
        [188, 178, 134, '2. Speaker Certifies', 'Final decision;\nno judicial bypass'],
        [352, 178, 134, '3. Rajya Sabha', '14 DAYS max;\namendments advisory'],
        [516, 178, 140, '4. President Assent', 'Assent or Withhold\n(CANNOT return)']
      ].map(([x, y, w, h, d], i) => `
        <rect x="${x}" y="${y}" width="${w}" height="68" rx="12" fill="${i === 2 ? 'var(--dg-pink)' : 'var(--dg-blue-soft)'}" stroke="${i === 2 ? 'var(--dg-bad)' : 'var(--dg-blue)'}" stroke-width="1.4"/>
        <text x="${x + w / 2}" y="${y + 26}" text-anchor="middle" class="dg-label-bold">${h}</text>
        ${d.split('\n').map((ln, k) => `<text x="${x + w / 2}" y="${y + 44 + k * 14}" text-anchor="middle" class="dg-tiny">${ln}</text>`).join('')}
        ${i < 3 ? `<path d="M${x + w} ${y + 34}h24m-6-5 6 5-6 5" stroke="var(--dg-blue)" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"/>` : ''}
      `).join('')}
      <rect x="24" y="268" width="632" height="56" rx="12" fill="var(--dg-card)" stroke="var(--dg-line-strong)"/>
      <text x="42" y="291" class="dg-sub-bold">CONSTITUTIONAL AMENDMENT BILL (ART 368):</text>
      <text x="42" y="310" class="dg-tiny">Either House · No prior Pres. recommendation · NO Joint Sitting · Special majority (+½ states if federal) · President MUST assent (24th Amend, 1971).</text>
    </svg>`
  },

  polity_federal: {
    title: 'Seventh Schedule: Distribution of Legislative Powers',
    caption: 'Union, State, and Concurrent Lists plus Parliament’s residuary power under Article 248 (inspired by Canada).',
    svg: `<svg viewBox="0 0 680 300" class="dg-svg" role="img" aria-label="Seventh schedule Union State Concurrent lists diagram">
      <rect width="680" height="300" rx="16" fill="var(--dg-bg)"/>
      <text x="340" y="28" text-anchor="middle" class="dg-kicker">ARTICLE 246 · SEVENTH SCHEDULE (THREE LISTS)</text>
      <rect x="24" y="46" width="200" height="170" rx="16" fill="var(--dg-blue-soft)" stroke="var(--dg-blue)" stroke-width="1.6"/>
      <text x="124" y="72" text-anchor="middle" class="dg-head-b">UNION LIST</text>
      <text x="124" y="99" text-anchor="middle" class="dg-big-b">100</text>
      <text x="124" y="117" text-anchor="middle" class="dg-tiny">(98 numbered · orig. 97)</text>
      <line x1="48" y1="128" x2="200" y2="128" stroke="var(--dg-line)"/>
      <text x="124" y="148" text-anchor="middle" class="dg-tiny">Parliament makes laws</text>
      <text x="124" y="168" text-anchor="middle" class="dg-sub-bold">Defence · Railways</text>
      <text x="124" y="185" text-anchor="middle" class="dg-sub-bold">Banking · Atomic Energy</text>
      <text x="124" y="202" text-anchor="middle" class="dg-sub-bold">Foreign Affairs · Census</text>

      <rect x="240" y="46" width="200" height="170" rx="16" fill="var(--dg-cream)" stroke="var(--dg-gold)" stroke-width="1.6"/>
      <text x="340" y="72" text-anchor="middle" class="dg-head-y">CONCURRENT LIST</text>
      <text x="340" y="99" text-anchor="middle" class="dg-big-y">52</text>
      <text x="340" y="117" text-anchor="middle" class="dg-tiny">(orig. 47 · +5 by 42nd Amend)</text>
      <line x1="264" y1="128" x2="416" y2="128" stroke="var(--dg-line)"/>
      <text x="340" y="148" text-anchor="middle" class="dg-tiny">Both (Union prevails · Art 254)</text>
      <text x="340" y="168" text-anchor="middle" class="dg-sub-bold">Education · Forests</text>
      <text x="340" y="185" text-anchor="middle" class="dg-sub-bold">Wildlife · Weights</text>
      <text x="340" y="202" text-anchor="middle" class="dg-sub-bold">Criminal Law · Electricity</text>

      <rect x="456" y="46" width="200" height="170" rx="16" fill="var(--dg-soft)" stroke="var(--dg-green)" stroke-width="1.6"/>
      <text x="556" y="72" text-anchor="middle" class="dg-head-g">STATE LIST</text>
      <text x="556" y="99" text-anchor="middle" class="dg-big-g">61</text>
      <text x="556" y="117" text-anchor="middle" class="dg-tiny">(59 numbered · orig. 66)</text>
      <line x1="480" y1="128" x2="632" y2="128" stroke="var(--dg-line)"/>
      <text x="556" y="148" text-anchor="middle" class="dg-tiny">State Legislature normally</text>
      <text x="556" y="168" text-anchor="middle" class="dg-sub-bold">Police · Public Health</text>
      <text x="556" y="185" text-anchor="middle" class="dg-sub-bold">Agriculture · Prisons</text>
      <text x="556" y="202" text-anchor="middle" class="dg-sub-bold">Land · Local Govt</text>

      <rect x="24" y="232" width="632" height="50" rx="12" fill="var(--dg-card)" stroke="var(--dg-line-strong)"/>
      <text x="42" y="253" class="dg-sub-bold">RESIDUARY POWERS (Art 248) → Parliament ONLY</text>
      <text x="42" y="270" class="dg-tiny">Cyber law, space, AI, unlisted taxes. Note: 42nd Amend (1976) moved Education, Forests, Wildlife, Weights &amp; Admin. of Justice from State → Concurrent.</text>
    </svg>`
  },

  polity_judiciary: {
    title: 'Integrated Judicial Pyramid of India (Updated Dec 2026)',
    caption: 'Single unified judiciary: Supreme Court (full 38 judges on 22 Dec 2026) sits atop 25 High Courts and Subordinate Courts.',
    svg: `<svg viewBox="0 0 680 326" class="dg-svg" role="img" aria-label="Integrated Indian judicial pyramid diagram">
      <rect width="680" height="326" rx="16" fill="var(--dg-bg)"/>
      <polygon points="340,26 436,96 244,96" fill="var(--dg-forest)"/>
      <text x="340" y="70" text-anchor="middle" fill="#ffcf66" font-size="11" font-weight="800">SUPREME COURT</text>
      <text x="340" y="86" text-anchor="middle" fill="#fffceb" font-size="10.5" font-weight="600">Art 124 · 38 Judges</text>

      <polygon points="236,104 444,104 510,172 170,172" fill="var(--dg-soft)" stroke="var(--dg-green)" stroke-width="1.5"/>
      <text x="340" y="133" text-anchor="middle" class="dg-head-g">25 HIGH COURTS</text>
      <text x="340" y="151" text-anchor="middle" class="dg-sub">Art 214 · Ret. age 62 yrs · Writ Art 226</text>

      <polygon points="162,180 518,180 582,246 98,246" fill="var(--dg-cream)" stroke="var(--dg-gold)" stroke-width="1.5"/>
      <text x="340" y="209" text-anchor="middle" class="dg-head-y">DISTRICT &amp; SESSIONS COURTS</text>
      <text x="340" y="227" text-anchor="middle" class="dg-sub">Art 233 · Civil (District Judge) · Criminal (Sessions Judge)</text>

      <polygon points="90,254 590,254 646,306 34,306" fill="var(--dg-card)" stroke="var(--dg-line-strong)" stroke-width="1.5"/>
      <text x="340" y="278" text-anchor="middle" class="dg-label-bold">SUBORDINATE COURTS · LOK ADALATS · GRAM NYAYALAYAS</text>
      <text x="340" y="295" text-anchor="middle" class="dg-tiny">Munsiff / Civil Judge (Jr.) · Judicial Magistrate · Legal Services Act 1987 (Art 39A)</text>

      <text x="454" y="64" class="dg-tiny-bold">53rd CJI: Justice Surya Kant</text>
      <text x="454" y="79" class="dg-tiny">Ret. age 65 yrs · Seat: New Delhi</text>
      <text x="524" y="134" class="dg-tiny-bold">Oldest: Calcutta (1862)</text>
      <text x="524" y="149" class="dg-tiny">Newest: Andhra Pradesh (2019)</text>
    </svg>`
  },

  polity_local: {
    title: 'Local Self-Government: 73rd vs 74th Amendments (1992)',
    caption: '3-tier Panchayati Raj (rural, 11th Schedule) and Urban Local Bodies (urban, 12th Schedule). Compulsory Gram Sabha & ⅓ women’s quota.',
    svg: `<svg viewBox="0 0 680 310" class="dg-svg" role="img" aria-label="Panchayati Raj 73rd and Municipalities 74th three-tier diagram">
      <rect width="680" height="310" rx="16" fill="var(--dg-bg)"/>
      <rect x="24" y="22" width="302" height="266" rx="16" fill="var(--dg-soft)" stroke="var(--dg-green)" stroke-width="1.4"/>
      <text x="175" y="48" text-anchor="middle" class="dg-head-g">RURAL · 73rd AMEND (PART IX)</text>
      <text x="175" y="65" text-anchor="middle" class="dg-tiny">11th Schedule · 29 Subjects · 24 Apr 1993</text>
      <rect x="52" y="84" width="246" height="40" rx="10" fill="var(--dg-card)" stroke="var(--dg-green)"/>
      <text x="175" y="108" text-anchor="middle" class="dg-sub-bold">Zila Parishad (District)</text>
      <path d="M175 124v16" stroke="var(--dg-green)" stroke-width="2"/>
      <rect x="52" y="140" width="246" height="40" rx="10" fill="var(--dg-card)" stroke="var(--dg-green)"/>
      <text x="175" y="164" text-anchor="middle" class="dg-sub-bold">Panchayat Samiti (Block)*</text>
      <path d="M175 180v16" stroke="var(--dg-green)" stroke-width="2"/>
      <rect x="52" y="196" width="246" height="40" rx="10" fill="var(--dg-forest)"/>
      <text x="175" y="220" text-anchor="middle" fill="#ffcf66" font-size="12" font-weight="700">Gram Panchayat + Gram Sabha</text>
      <text x="175" y="256" text-anchor="middle" class="dg-tiny">*Optional if state pop. ≤ 20 lakh</text>
      <text x="175" y="272" text-anchor="middle" class="dg-tiny">1st state: Nagaur, Rajasthan (2 Oct 1959)</text>

      <rect x="354" y="22" width="302" height="266" rx="16" fill="var(--dg-cream)" stroke="var(--dg-gold)" stroke-width="1.4"/>
      <text x="505" y="48" text-anchor="middle" class="dg-head-y">URBAN · 74th AMEND (PART IXA)</text>
      <text x="505" y="65" text-anchor="middle" class="dg-tiny">12th Schedule · 18 Subjects · 1 Jun 1993</text>
      <rect x="382" y="84" width="246" height="40" rx="10" fill="var(--dg-card)" stroke="var(--dg-gold)"/>
      <text x="505" y="108" text-anchor="middle" class="dg-sub-bold">Municipal Corporation (Large City)</text>
      <path d="M505 124v16" stroke="var(--dg-gold)" stroke-width="2"/>
      <rect x="382" y="140" width="246" height="40" rx="10" fill="var(--dg-card)" stroke="var(--dg-gold)"/>
      <text x="505" y="164" text-anchor="middle" class="dg-sub-bold">Municipal Council (Smaller Town)</text>
      <path d="M505 180v16" stroke="var(--dg-gold)" stroke-width="2"/>
      <rect x="382" y="196" width="246" height="40" rx="10" fill="var(--dg-card)" stroke="var(--dg-gold)"/>
      <text x="505" y="220" text-anchor="middle" class="dg-sub-bold">Nagar Panchayat (Transition Area)</text>
      <text x="505" y="256" text-anchor="middle" class="dg-tiny">Min age to contest: 21 yrs · Term: 5 yrs</text>
      <text x="505" y="272" text-anchor="middle" class="dg-tiny">Election: State EC (Art 243K / 243ZA)</text>
    </svg>`
  },

  polity_emergencies: {
    title: 'Three Constitutional Emergencies (Part XVIII)',
    caption: 'Approval windows, majority needed, and max duration — one of SSC CGL’s highest-frequency comparison traps.',
    svg: `<svg viewBox="0 0 680 286" class="dg-svg" role="img" aria-label="Three constitutional emergencies Articles 352 356 and 360">
      <rect width="680" height="286" rx="16" fill="var(--dg-bg)"/>
      ${[
        [24, 'ART 352', 'National Emergency', 'War · Ext. Aggression\nor Armed Rebellion', '1 Month', 'Special Majority', 'Indefinite (6 mo renewal)', 'Art 20 &amp; 21 NEVER\nsuspended (44th Amend)', '3 times (1962, 71, 75)', 'var(--dg-pink)', 'var(--dg-bad)'],
        [240, 'ART 356', 'President’s Rule', 'Failure of Constitutional\nmachinery in a State', '2 Months', 'Simple Majority', 'Max 3 years\n(6 mo renewal)', 'No direct FR\nsuspension', 'Manipur / UP / J&amp;K\n(frequent)', 'var(--dg-cream)', 'var(--dg-gold)'],
        [456, 'ART 360', 'Financial Emergency', 'Threat to financial\nstability or credit', '2 Months', 'Simple Majority', 'Indefinite (NO repeated\nParliament renewal)', 'Govt/Judge salaries\nmay be reduced', 'NEVER declared\n(0 times)', 'var(--dg-blue-soft)', 'var(--dg-blue)']
      ].map(([x, art, nm, gr, win, maj, dur, fr, hist, bg, col]) => `
        <rect x="${x}" y="20" width="200" height="246" rx="16" fill="${bg}" stroke="${col}" stroke-width="1.5"/>
        <rect x="${x + 16}" y="34" width="76" height="22" rx="11" fill="${col}"/>
        <text x="${x + 54}" y="49" text-anchor="middle" fill="var(--dg-on-solid)" font-size="11" font-weight="800">${art}</text>
        <text x="${x + 16}" y="77" class="dg-label-bold">${nm}</text>
        ${gr.split('\n').map((l, k) => `<text x="${x + 16}" y="${96 + k * 14}" class="dg-tiny">${l}</text>`).join('')}
        <line x1="${x + 16}" y1="120" x2="${x + 184}" y2="120" stroke="var(--dg-line)"/>
        <text x="${x + 16}" y="139" class="dg-micro-k">APPROVAL WINDOW</text>
        <text x="${x + 16}" y="154" class="dg-sub-bold">${win} · ${maj}</text>
        <text x="${x + 16}" y="176" class="dg-micro-k">MAX DURATION</text>
        ${dur.split('\n').map((l, k) => `<text x="${x + 16}" y="${191 + k * 14}" class="dg-tiny">${l}</text>`).join('')}
        <text x="${x + 16}" y="220" class="dg-micro-k">IMPACT &amp; HISTORY</text>
        ${fr.split('\n').map((l, k) => `<text x="${x + 16}" y="${234 + k * 13}" class="dg-tiny">${l}</text>`).join('')}
        <text x="${x + 16}" y="256" class="dg-tiny-bold">${hist.split('\n')[0]}</text>
      `).join('')}
    </svg>`
  },

  // ===== ECONOMICS (6 Diagrams) =====
  econ_demand_supply: {
    title: 'Demand, Supply, Market Equilibrium & Price Elasticity',
    caption: 'Downward Demand intersects upward Supply at Equilibrium E. Price above E creates surplus; below E creates shortage.',
    svg: `<svg viewBox="0 0 680 300" class="dg-svg" role="img" aria-label="Demand and supply equilibrium curve and elasticity slopes">
      <rect width="680" height="300" rx="16" fill="var(--dg-bg)"/>
      <!-- Left: Equilibrium Graph -->
      <text x="36" y="28" class="dg-kicker">EQUILIBRIUM &amp; PRICE CONTROL</text>
      <line x1="58" y1="246" x2="328" y2="246" stroke="var(--dg-ink)" stroke-width="2"/>
      <line x1="58" y1="246" x2="58" y2="48" stroke="var(--dg-ink)" stroke-width="2"/>
      <text x="195" y="272" text-anchor="middle" class="dg-sub-bold">Quantity (Q)</text>
      <text x="28" y="146" text-anchor="middle" class="dg-sub-bold" transform="rotate(-90 28 146)">Price (P)</text>
      <!-- Curves -->
      <line x1="88" y1="68" x2="294" y2="224" stroke="var(--dg-bad)" stroke-width="3" stroke-linecap="round"/>
      <text x="296" y="220" class="dg-head-r">D</text>
      <line x1="88" y1="224" x2="294" y2="68" stroke="var(--dg-green)" stroke-width="3" stroke-linecap="round"/>
      <text x="296" y="72" class="dg-head-g">S</text>
      <!-- Equilibrium dashed -->
      <line x1="58" y1="146" x2="191" y2="146" stroke="var(--dg-line-strong)" stroke-dasharray="4 4"/>
      <line x1="191" y1="146" x2="191" y2="246" stroke="var(--dg-line-strong)" stroke-dasharray="4 4"/>
      <circle cx="191" cy="146" r="7" fill="var(--dg-gold)" stroke="var(--dg-bg)" stroke-width="2"/>
      <text x="206" y="143" class="dg-label-bold">E (P*, Q*)</text>
      <text x="44" y="150" text-anchor="end" class="dg-tiny-bold">P*</text>
      <text x="191" y="260" text-anchor="middle" class="dg-tiny-bold">Q*</text>
      <rect x="135" y="84" width="112" height="22" rx="11" fill="var(--dg-blue-soft)"/>
      <text x="191" y="99" text-anchor="middle" class="dg-micro">Above P*: Surplus (S&gt;D)</text>
      <rect x="130" y="192" width="122" height="22" rx="11" fill="var(--dg-pink)"/>
      <text x="191" y="207" text-anchor="middle" class="dg-micro">Below P*: Shortage (D&gt;S)</text>

      <!-- Right: 5 Elasticity Slopes -->
      <line x1="354" y1="24" x2="354" y2="274" stroke="var(--dg-line)" stroke-dasharray="4 4"/>
      <text x="378" y="28" class="dg-kicker">PRICE ELASTICITY (Ed = |%ΔQ / %ΔP|)</text>
      ${[
        [384, 52, 'Ed = 0', 'Perfectly Inelastic', 'Insulin / Salt', 'M22 66V18'],
        [528, 52, 'Ed = ∞', 'Perfectly Elastic', 'Ideal Commodity', 'M8 42H48'],
        [384, 134, 'Ed < 1', 'Inelastic (Steep)', 'Essential goods', 'M14 16L36 68'],
        [528, 134, 'Ed > 1', 'Elastic (Flat)', 'Luxury goods', 'M10 26L50 56'],
        [384, 214, 'Ed = 1', 'Unitary Elastic', 'Rectangular hyperbola', 'M10 18Q20 56 48 64']
      ].map(([x, y, lbl, nm, ex, path]) => `
        <rect x="${x}" y="${y}" width="${lbl === 'Ed = 1' ? '266' : '128'}" height="68" rx="12" fill="var(--dg-card)" stroke="var(--dg-line-strong)"/>
        <svg x="${x + 6}" y="${y + 4}" width="54" height="60" viewBox="0 0 58 76">
          <path d="M8 10V68H52" fill="none" stroke="var(--dg-low)" stroke-width="1.5"/>
          <path d="${path}" fill="none" stroke="var(--dg-green)" stroke-width="2.6" stroke-linecap="round"/>
        </svg>
        <text x="${x + 64}" y="${y + 24}" class="dg-label-bold">${lbl}</text>
        <text x="${x + 64}" y="${y + 40}" class="dg-tiny">${nm}</text>
        <text x="${x + 64}" y="${y + 55}" class="dg-micro">${ex}</text>
      `).join('')}
    </svg>`
  },

  econ_markets: {
    title: 'Market Structures Spectrum (Competition → Monopoly)',
    caption: 'As the number of sellers drops left-to-right, firm pricing power increases and product differentiation or barriers rise.',
    svg: `<svg viewBox="0 0 680 266" class="dg-svg" role="img" aria-label="Four market structures spectrum diagram">
      <rect width="680" height="266" rx="16" fill="var(--dg-bg)"/>
      <defs>
        <linearGradient id="dgPow" x1="0" x2="1"><stop stop-color="#34d399"/><stop offset=".5" stop-color="#ffcf66"/><stop offset="1" stop-color="#f4886b"/></linearGradient>
      </defs>
      <text x="24" y="28" class="dg-kicker">PRICING POWER &amp; ENTRY BARRIERS (LOW → HIGH)</text>
      <rect x="24" y="40" width="632" height="10" rx="5" fill="url(#dgPow)"/>
      <text x="24" y="64" class="dg-micro">Price Taker (AR = MR = P)</text>
      <text x="656" y="64" text-anchor="end" class="dg-micro">Price Maker (AR &gt; MR)</text>
      ${[
        [24, 'Perfect Comp.', 'Infinite', 'Identical', 'None', 'Agri (wheat/rice)', 'var(--dg-soft)', 'var(--dg-green)'],
        [186, 'Monopolistic', 'Many', 'Differentiated', 'Low', 'Soaps · Toothpaste', 'var(--dg-blue-soft)', 'var(--dg-blue)'],
        [348, 'Oligopoly', 'Few big', 'Same / Diff.', 'High', 'Telecom · Airlines', 'var(--dg-cream)', 'var(--dg-gold)'],
        [510, 'Monopoly', 'Single (1)', 'No close sub.', 'Very High', 'Railways (hist.)', 'var(--dg-pink)', 'var(--dg-bad)']
      ].map(([x, t, s, pr, b, ex, bg, col]) => `
        <rect x="${x}" y="82" width="146" height="160" rx="14" fill="${bg}" stroke="${col}" stroke-width="1.5"/>
        <text x="${x + 73}" y="108" text-anchor="middle" class="dg-label-bold">${t}</text>
        <line x1="${x + 14}" y1="118" x2="${x + 132}" y2="118" stroke="var(--dg-line)"/>
        <text x="${x + 14}" y="138" class="dg-micro-k">SELLERS</text>
        <text x="${x + 14}" y="153" class="dg-sub-bold">${s}</text>
        <text x="${x + 14}" y="175" class="dg-micro-k">PRODUCT / BARRIER</text>
        <text x="${x + 14}" y="190" class="dg-tiny">${pr} · ${b}</text>
        <text x="${x + 14}" y="213" class="dg-micro-k">EXAMPLE</text>
        <text x="${x + 14}" y="228" class="dg-tiny-bold">${ex}</text>
      `).join('')}
    </svg>`
  },

  econ_gdp_bridge: {
    title: 'National Income Bridge & Circular Flow (GDP ↔ NNP_FC)',
    caption: 'Master the 3 conversion switches: Depreciation (Gross ↔ Net), NFIA (Domestic ↔ National), and Net Indirect Taxes (MP ↔ FC).',
    svg: `<svg viewBox="0 0 680 308" class="dg-svg" role="img" aria-label="GDP to GNP NDP NNP at factor cost conversion bridge">
      <rect width="680" height="308" rx="16" fill="var(--dg-bg)"/>
      <text x="24" y="28" class="dg-kicker">THE 3 SWITCHES OF NATIONAL INCOME</text>
      <rect x="24" y="54" width="122" height="58" rx="14" fill="var(--dg-forest)"/>
      <text x="85" y="80" text-anchor="middle" fill="#ffcf66" font-size="14" font-weight="800">GDP_MP</text>
      <text x="85" y="97" text-anchor="middle" fill="#fffceb" font-size="10">Base yr: 2022–23</text>

      <path d="M146 83h44m-6-5 6 5-6 5" stroke="var(--dg-green)" stroke-width="2.2" fill="none"/>
      <text x="168" y="72" text-anchor="middle" class="dg-micro-g">+ NFIA</text>
      <rect x="192" y="54" width="122" height="58" rx="14" fill="var(--dg-blue-soft)" stroke="var(--dg-blue)" stroke-width="1.5"/>
      <text x="253" y="80" text-anchor="middle" class="dg-head-b">GNP_MP</text>
      <text x="253" y="97" text-anchor="middle" class="dg-tiny">Residents globally</text>

      <path d="M314 83h44m-6-5 6 5-6 5" stroke="var(--dg-gold)" stroke-width="2.2" fill="none"/>
      <text x="336" y="72" text-anchor="middle" class="dg-micro-y">− Depr.</text>
      <rect x="360" y="54" width="122" height="58" rx="14" fill="var(--dg-cream)" stroke="var(--dg-gold)" stroke-width="1.5"/>
      <text x="421" y="80" text-anchor="middle" class="dg-head-y">NNP_MP</text>
      <text x="421" y="97" text-anchor="middle" class="dg-tiny">Net National @ MP</text>

      <path d="M482 83h44m-6-5 6 5-6 5" stroke="var(--dg-bad)" stroke-width="2.2" fill="none"/>
      <text x="504" y="72" text-anchor="middle" class="dg-micro-r">− NIT</text>
      <rect x="528" y="54" width="128" height="58" rx="14" fill="var(--dg-soft)" stroke="var(--dg-green)" stroke-width="1.8"/>
      <text x="592" y="80" text-anchor="middle" class="dg-head-g">NNP_FC</text>
      <text x="592" y="97" text-anchor="middle" class="dg-tiny-bold">= National Income</text>

      <rect x="24" y="130" width="632" height="44" rx="12" fill="var(--dg-card)" stroke="var(--dg-line-strong)"/>
      <text x="340" y="149" text-anchor="middle" class="dg-sub-bold">NIT (Net Indirect Tax) = Indirect Taxes − Subsidies   |   NFIA = Income from Abroad − Income to Abroad</text>
      <text x="340" y="165" text-anchor="middle" class="dg-tiny">Real GDP = Nominal GDP ÷ (GDP Deflator / 100)   ·   Since 2015, India reports GDP at Market Prices (MP) &amp; GVA at Basic Prices.</text>

      <text x="24" y="200" class="dg-kicker">TWO-SECTOR CIRCULAR FLOW OF INCOME</text>
      <rect x="44" y="218" width="170" height="62" rx="14" fill="var(--dg-soft)" stroke="var(--dg-green)" stroke-width="1.5"/>
      <text x="129" y="246" text-anchor="middle" class="dg-label-bold">HOUSEHOLDS</text>
      <text x="129" y="264" text-anchor="middle" class="dg-tiny">Own Land, Labour, Capital</text>
      <rect x="466" y="218" width="170" height="62" rx="14" fill="var(--dg-cream)" stroke="var(--dg-gold)" stroke-width="1.5"/>
      <text x="551" y="246" text-anchor="middle" class="dg-label-bold">FIRMS</text>
      <text x="551" y="264" text-anchor="middle" class="dg-tiny">Produce Goods &amp; Services</text>
      <path d="M214 234h246m-7-5 7 5-7 5" stroke="var(--dg-green)" stroke-width="2" fill="none"/>
      <text x="340" y="227" text-anchor="middle" class="dg-tiny-bold">Factors / Spending on Goods (→)</text>
      <path d="M466 264H220m7-5-7 5 7 5" stroke="var(--dg-gold)" stroke-width="2" fill="none"/>
      <text x="340" y="281" text-anchor="middle" class="dg-tiny-bold">Rent · Wages · Interest · Profit (←)</text>
    </svg>`
  },

  econ_curves: {
    title: 'Four Classic SSC CGL Economics Curves',
    caption: 'Lorenz (inequality/Gini), Phillips (inflation vs unemployment), Laffer (tax rate vs revenue), and Kuznets (growth vs inequality).',
    svg: `<svg viewBox="0 0 680 318" class="dg-svg" role="img" aria-label="Lorenz, Phillips, Laffer and Kuznets curves grid">
      <rect width="680" height="318" rx="16" fill="var(--dg-bg)"/>
      ${[
        [20, 18, '1. LORENZ CURVE', 'Inequality &amp; Gini (0 → 1)', 'Pop. %', 'Income %', '<line x1="28" y1="88" x2="108" y2="18" stroke="var(--dg-low)" stroke-dasharray="3 3"/><path d="M28 88Q86 84 108 18" fill="none" stroke="var(--dg-green)" stroke-width="2.8"/><text x="64" y="64" class="dg-micro">Gini</text>', 'Closer to diagonal = more equal'],
        [348, 18, '2. PHILLIPS CURVE', 'Inflation vs Unemployment', 'Unemp. %', 'Infl. %', '<path d="M36 20Q46 72 110 82" fill="none" stroke="var(--dg-bad)" stroke-width="2.8"/>', 'Short-run inverse trade-off'],
        [20, 166, '3. LAFFER CURVE', 'Tax Rate vs Tax Revenue', 'Tax Rate', 'Revenue', '<path d="M28 86Q68 4 108 86" fill="none" stroke="var(--dg-gold)" stroke-width="2.8"/>', 'Too high tax rate lowers revenue'],
        [348, 166, '4. KUZNETS CURVE', 'Development vs Inequality', 'Per Cap. GDP', 'Ineq.', '<path d="M28 84Q68 2 108 84" fill="none" stroke="var(--dg-blue)" stroke-width="2.8"/>', 'Inverted-U: rises then falls']
      ].map(([x, y, tag, sub, xl, yl, plot, note]) => `
        <rect x="${x}" y="${y}" width="312" height="134" rx="14" fill="var(--dg-card)" stroke="var(--dg-line-strong)"/>
        <svg x="${x + 12}" y="${y + 20}" width="128" height="104" viewBox="0 0 128 104">
          <path d="M26 12V88H116" fill="none" stroke="var(--dg-ink-2)" stroke-width="1.6"/>
          ${plot}
          <text x="72" y="100" text-anchor="middle" font-size="8.5" fill="var(--dg-low)">${xl}</text>
          <text x="14" y="52" text-anchor="middle" font-size="8.5" fill="var(--dg-low)" transform="rotate(-90 14 52)">${yl}</text>
        </svg>
        <text x="${x + 148}" y="${y + 42}" class="dg-kicker-sm">${tag}</text>
        <text x="${x + 148}" y="${y + 64}" class="dg-sub-bold">${sub}</text>
        <text x="${x + 148}" y="${y + 92}" class="dg-tiny">${note}</text>
      `).join('')}
    </svg>`
  },

  econ_money_supply: {
    title: 'Money Supply Measures Nested (M0 → M1 → M2 → M3 → M4)',
    caption: 'Liquidity decreases outward (M1 is most liquid “Narrow Money”; M3 is “Broad Money” tracked by RBI).',
    svg: `<svg viewBox="0 0 680 280" class="dg-svg" role="img" aria-label="Nested M0 M1 M2 M3 M4 money supply diagram">
      <rect width="680" height="280" rx="16" fill="var(--dg-bg)"/>
      <rect x="24" y="24" width="380" height="232" rx="22" fill="var(--dg-blue-soft)" stroke="var(--dg-blue)" stroke-width="1.4"/>
      <text x="40" y="47" class="dg-head-b">M4</text><text x="72" y="47" class="dg-tiny">M3 + Total Post Office Deposits (excl. NSC)</text>
      <rect x="44" y="58" width="340" height="184" rx="18" fill="var(--dg-cream)" stroke="var(--dg-gold)" stroke-width="1.4"/>
      <text x="60" y="81" class="dg-head-y">M3 (Broad Money)</text><text x="190" y="81" class="dg-tiny">M1 + Time Deposits (FD)</text>
      <rect x="64" y="92" width="300" height="136" rx="16" fill="var(--dg-soft)" stroke="var(--dg-green)" stroke-width="1.4"/>
      <text x="80" y="115" class="dg-head-g">M2</text><text x="110" y="115" class="dg-tiny">M1 + Post Office Savings Deposits</text>
      <rect x="84" y="128" width="260" height="86" rx="14" fill="var(--dg-forest)"/>
      <text x="214" y="158" text-anchor="middle" fill="#ffcf66" font-size="14" font-weight="800">M1 (Narrow Money)</text>
      <text x="214" y="179" text-anchor="middle" fill="#fffceb" font-size="11">Currency + Demand Deposits + Other RBI</text>
      <text x="214" y="198" text-anchor="middle" fill="#a7e3c8" font-size="10.5">MOST LIQUID</text>

      <rect x="424" y="24" width="232" height="114" rx="16" fill="var(--dg-card)" stroke="var(--dg-green)" stroke-width="1.6"/>
      <text x="442" y="50" class="dg-head-g">M0 (Reserve / High-Powered)</text>
      <text x="442" y="72" class="dg-sub">Currency in circulation</text>
      <text x="442" y="90" class="dg-sub">+ Bankers’ deposits with RBI</text>
      <text x="442" y="108" class="dg-sub">+ Other deposits with RBI</text>
      <text x="442" y="126" class="dg-tiny-bold">Money Multiplier = M3 ÷ M0</text>

      <rect x="424" y="154" width="232" height="102" rx="16" fill="var(--dg-card)" stroke="var(--dg-line-strong)"/>
      <text x="442" y="178" class="dg-kicker-sm">KEY LIQUIDITY ORDER</text>
      <text x="442" y="202" class="dg-label-bold">M1 &gt; M2 &gt; M3 &gt; M4</text>
      <text x="442" y="224" class="dg-tiny">NSC (National Savings Cert.)</text>
      <text x="442" y="240" class="dg-tiny">is EXCLUDED from M4!</text>
    </svg>`
  },

  econ_rbi_policy: {
    title: 'RBI Monetary Policy & LAF Corridor (4 Dec 2026 MPC)',
    caption: '64th MPC meeting (4 Dec 2026) hiked Repo +50 bps to 6.00% (calibrated tightening). Raising rates absorbs liquidity & fights inflation.',
    svg: `<svg viewBox="0 0 680 286" class="dg-svg" role="img" aria-label="RBI monetary policy LAF corridor December 2026 diagram">
      <rect width="680" height="286" rx="16" fill="var(--dg-bg)"/>
      <text x="24" y="28" class="dg-kicker">LAF CORRIDOR · DEC 2026</text>
      <rect x="24" y="46" width="278" height="214" rx="16" fill="var(--dg-card)" stroke="var(--dg-line-strong)"/>
      <!-- Ceiling -->
      <line x1="48" y1="86" x2="278" y2="86" stroke="var(--dg-bad)" stroke-width="3"/>
      <text x="48" y="76" class="dg-micro-r">CEILING · MSF &amp; BANK RATE</text>
      <text x="278" y="76" text-anchor="end" class="dg-head-r">6.25%</text>
      <!-- Repo -->
      <line x1="48" y1="150" x2="278" y2="150" stroke="var(--dg-gold)" stroke-width="4"/>
      <circle cx="62" cy="150" r="6" fill="var(--dg-gold)"/>
      <text x="76" y="140" class="dg-micro-y">POLICY REPO RATE</text>
      <text x="278" y="140" text-anchor="end" class="dg-head-y">6.00%</text>
      <!-- Floor -->
      <line x1="48" y1="214" x2="278" y2="214" stroke="var(--dg-green)" stroke-width="3"/>
      <text x="48" y="233" class="dg-micro-g">FLOOR · SDF (no collateral)</text>
      <text x="278" y="233" text-anchor="end" class="dg-head-g">5.75%</text>
      <text x="270" y="118" text-anchor="end" class="dg-micro">+25 bps</text>
      <text x="270" y="182" text-anchor="end" class="dg-micro">−25 bps</text>

      <!-- Transmission Flow -->
      <text x="328" y="28" class="dg-kicker">INFLATION TRANSMISSION (HAWKISH)</text>
      ${[
        [328, 48, 'MPC (6 Members)', '3 RBI (Gov. S. Malhotra) + 3 Govt · Target 4%±2%', 'var(--dg-forest)', '#ffcf66', '#fffceb'],
        [328, 120, 'RBI Raises Rates &amp; Sells Bonds', 'Repo ↑ 6.00% · CRR 3% (₹0 int.) · SLR 18%', 'var(--dg-cream)', 'var(--dg-gold-ink)', 'var(--dg-ink)'],
        [328, 192, 'Banks Lend Less → Inflation Cools', 'Higher EMI &amp; loan cost ↓ Demand ↓ Prices', 'var(--dg-soft)', 'var(--dg-green)', 'var(--dg-ink)']
      ].map(([x, y, t, d, bg, hc, tc], i) => `
        <rect x="${x}" y="${y}" width="328" height="54" rx="14" fill="${bg}" stroke="${i === 0 ? 'var(--dg-gold)' : 'var(--dg-line-strong)'}"/>
        <text x="${x + 18}" y="${y + 23}" fill="${hc}" font-size="12.5" font-weight="800">${t}</text>
        <text x="${x + 18}" y="${y + 42}" fill="${tc}" font-size="10.5">${d}</text>
        ${i < 2 ? `<path d="M492 ${y + 54}v18m-5-5 5 5 5-5" stroke="var(--dg-green)" stroke-width="2.2" fill="none"/>` : ''}
      `).join('')}
    </svg>`
  },

  // ===== ANCIENT HISTORY (7 Diagrams & Schematic Maps) =====
  hist_stone_timeline: {
    title: 'Prehistory to Urban Bronze Age Timeline',
    caption: 'Evolution of tools, subsistence, and hallmark Indian sites across Palaeolithic, Mesolithic, Neolithic, Chalcolithic, and IVC.',
    svg: `<svg viewBox="0 0 680 264" class="dg-svg" role="img" aria-label="Stone Age to Indus Valley timeline">
      <rect width="680" height="264" rx="16" fill="var(--dg-bg)"/>
      <line x1="56" y1="88" x2="624" y2="88" stroke="var(--dg-gold)" stroke-width="4" stroke-linecap="round"/>
      ${[
        [80, 'Palaeolithic', '2.5M–10k BCE', 'Rough Quartzite', 'Bhimbetka\nHunsgi · Kurnool', 'Hunter-Gatherer'],
        [208, 'Mesolithic', '10k–6k BCE', 'Microliths', 'Bagor (Raj.)\nAdamgarh (MP)', '1st Animal Herd'],
        [336, 'Neolithic', '7k–1.5k BCE', 'Polished Tools', 'Mehrgarh · Burzahom\nChirand · Daojali', 'Farming &amp; Wheel'],
        [464, 'Chalcolithic', '2.8k–700 BCE', 'Copper + Stone', 'Jorwe · Malwa\nAhar-Banas', 'Painted Pottery'],
        [592, 'IVC (Bronze)', '2600–1900 BCE', 'Bronze + Seals', 'Harappa · Lothal\nDholavira', '1st Urbanization']
      ].map(([x, nm, yrs, tl, st, sub], i) => `
        <circle cx="${x}" cy="88" r="10" fill="${i === 4 ? 'var(--dg-green)' : 'var(--dg-gold)'}" stroke="var(--dg-bg)" stroke-width="2.5"/>
        <text x="${x}" y="44" text-anchor="middle" class="dg-label-bold">${nm}</text>
        <text x="${x}" y="61" text-anchor="middle" class="dg-micro">${yrs}</text>
        <rect x="${x - 56}" y="110" width="112" height="122" rx="12" fill="${i === 4 ? 'var(--dg-soft)' : 'var(--dg-card)'}" stroke="${i === 4 ? 'var(--dg-green)' : 'var(--dg-line-strong)'}"/>
        <text x="${x}" y="132" text-anchor="middle" class="dg-tiny-bold">${tl}</text>
        <line x1="${x - 40}" y1="142" x2="${x + 40}" y2="142" stroke="var(--dg-line)"/>
        ${st.split('\n').map((l, k) => `<text x="${x}" y="${162 + k * 15}" text-anchor="middle" class="dg-tiny">${l}</text>`).join('')}
        <rect x="${x - 46}" y="196" width="92" height="22" rx="11" fill="var(--dg-cream)"/>
        <text x="${x}" y="211" text-anchor="middle" class="dg-micro">${sub}</text>
      `).join('')}
    </svg>`
  },

  hist_ivc_map: {
    title: 'Indus Valley Civilisation — Schematic Map & 4 Extremes',
    caption: 'Relative geographical layout of N/S/E/W boundaries and major river-valley cities (schematic exam memory map, not to scale).',
    svg: `<svg viewBox="0 0 680 370" class="dg-svg" role="img" aria-label="Schematic map of Indus Valley Civilisation sites and extremes">
      <rect width="680" height="370" rx="16" fill="var(--dg-bg)"/>
      <!-- Schematic Northwest India/Indus Coastline -->
      <path d="M90 120 Q140 50 280 38 Q390 48 452 128 L478 212 Q450 278 360 326 L264 316 Q216 250 184 220 Q120 218 82 178 Z" fill="var(--dg-soft)" stroke="var(--dg-green)" stroke-width="1.6" opacity="0.65"/>
      <!-- Rivers -->
      <path d="M294 56 Q268 122 232 162 Q196 206 168 232" fill="none" stroke="var(--dg-blue)" stroke-width="2.5" opacity="0.8"/>
      <text x="242" y="135" class="dg-micro-b" transform="rotate(-38 242 135)">Indus</text>
      <path d="M326 98 Q298 124 274 148" fill="none" stroke="var(--dg-blue)" stroke-width="1.7" opacity="0.7"/>
      <path d="M376 112 Q358 148 338 176" fill="none" stroke="var(--dg-blue)" stroke-width="1.6" stroke-dasharray="3 2" opacity="0.7"/>

      <!-- 4 Extreme Compass Markers -->
      <circle cx="302" cy="54" r="6" fill="var(--dg-gold)"/>
      <text x="314" y="52" class="dg-tiny-bold">N: Manda (J&amp;K · Chenab)</text>

      <circle cx="96" cy="186" r="6" fill="var(--dg-gold)"/>
      <text x="36" y="212" class="dg-tiny-bold">W: Sutkagendor</text>
      <text x="36" y="226" class="dg-micro">(Baluchistan · Dasht)</text>

      <circle cx="424" cy="148" r="6" fill="var(--dg-gold)"/>
      <text x="436" y="146" class="dg-tiny-bold">E: Alamgirpur</text>
      <text x="436" y="160" class="dg-micro">(UP · Hindon)</text>

      <circle cx="352" cy="306" r="6" fill="var(--dg-gold)"/>
      <text x="364" y="308" class="dg-tiny-bold">S: Daimabad</text>
      <text x="364" y="322" class="dg-micro">(MH · Pravara)</text>

      <!-- Major Cities -->
      ${[
        [292, 108, 'Harappa (Ravi)', 302, 102, 'start'],
        [214, 178, 'Mohenjo-daro', 202, 175, 'end'],
        [232, 198, 'Chanhudaro', 243, 202, 'start'],
        [330, 134, 'Kalibangan', 340, 132, 'start'],
        [362, 118, 'Rakhigarhi / Banawali', 372, 112, 'start'],
        [234, 244, 'Dholavira (UNESCO)', 222, 249, 'end'],
        [278, 256, 'Lothal (Dockyard)', 290, 260, 'start'],
        [324, 272, 'Surkotada', 336, 274, 'start']
      ].map(([cx, cy, lbl, tx, ty, anc]) => `
        <circle cx="${cx}" cy="${cy}" r="4.5" fill="var(--dg-bad)" stroke="var(--dg-bg)" stroke-width="1.5"/>
        <text x="${tx}" y="${ty}" text-anchor="${anc}" class="dg-micro-dark">${lbl}</text>
      `).join('')}

      <!-- Legend Box -->
      <rect x="466" y="218" width="194" height="126" rx="14" fill="var(--dg-card)" stroke="var(--dg-line-strong)"/>
      <text x="482" y="242" class="dg-kicker-sm">HIGH-YIELD IVC CLUES</text>
      <text x="482" y="262" class="dg-tiny">• 4 extremes: Manda · Alamgirpur</text>
      <text x="482" y="276" class="dg-tiny">  Daimabad · Sutkagendor</text>
      <text x="482" y="294" class="dg-tiny">• Dholavira: 3-tier + water tanks</text>
      <text x="482" y="309" class="dg-tiny">  (UN Tourism Village 2026)</text>
      <text x="482" y="326" class="dg-tiny">• Lothal: Dockyard + Rice husk</text>
      <text x="24" y="352" class="dg-micro">Schematic orientation map (relative N/S/E/W layout for exam recall; not to geographic scale).</text>
    </svg>`
  },

  hist_vedic_buddhism: {
    title: 'Vedic Literature Tree & Buddhist Councils Chain',
    caption: 'Shruti (revealed) vs Smriti (remembered) Vedic texts above the 4 Buddhist Councils timeline (483 BCE → 72 CE).',
    svg: `<svg viewBox="0 0 680 326" class="dg-svg" role="img" aria-label="Vedic literature tree and four Buddhist councils diagram">
      <rect width="680" height="326" rx="16" fill="var(--dg-bg)"/>
      <text x="24" y="28" class="dg-kicker">VEDIC LITERATURE CLASSIFICATION</text>
      <rect x="240" y="38" width="200" height="32" rx="16" fill="var(--dg-forest)"/>
      <text x="340" y="59" text-anchor="middle" fill="#fffceb" font-size="11.5" font-weight="700">Vedic Texts</text>
      <path d="M340 70v14M176 84h328M176 84v12M504 84v12" stroke="var(--dg-line-strong)" stroke-width="2" fill="none"/>
      <rect x="34" y="96" width="284" height="84" rx="14" fill="var(--dg-soft)" stroke="var(--dg-green)" stroke-width="1.4"/>
      <text x="176" y="118" text-anchor="middle" class="dg-head-g">SHRUTI (“Heard” / Revealed)</text>
      <text x="176" y="138" text-anchor="middle" class="dg-tiny-bold">4 Vedas (Samhitas) → Brahmanas</text>
      <text x="176" y="155" text-anchor="middle" class="dg-tiny">→ Aranyakas → Upanishads (Vedanta · 108)</text>
      <text x="176" y="170" text-anchor="middle" class="dg-micro">Rig · Sama · Yajur · Atharva</text>

      <rect x="362" y="96" width="284" height="84" rx="14" fill="var(--dg-cream)" stroke="var(--dg-gold)" stroke-width="1.4"/>
      <text x="504" y="118" text-anchor="middle" class="dg-head-y">SMRITI (“Remembered”)</text>
      <text x="504" y="138" text-anchor="middle" class="dg-tiny-bold">6 Vedangas · 4 Upavedas · Epics</text>
      <text x="504" y="155" text-anchor="middle" class="dg-tiny">Puranas (18) · Dharmashastras · Darshanas</text>
      <text x="504" y="170" text-anchor="middle" class="dg-micro">Ramayana · Mahabharata · Manusmriti</text>

      <line x1="24" y1="198" x2="656" y2="198" stroke="var(--dg-line)" stroke-dasharray="4 4"/>
      <text x="24" y="222" class="dg-kicker">FOUR BUDDHIST COUNCILS (PATRON · PLACE · CHAIR)</text>
      ${[
        [24, '1st · 483 BCE', 'Rajgriha', 'Ajatashatru', 'Mahakassapa', 'Vinaya &amp; Sutta'],
        [186, '2nd · 383 BCE', 'Vaishali', 'Kalasoka', 'Sabbakami', '1st split'],
        [348, '3rd · 250 BCE', 'Pataliputra', 'Ashoka', 'Moggaliputta Tissa', 'Abhidhamma'],
        [510, '4th · 72 CE', 'Kashmir', 'Kanishka', 'Vasumitra', 'Hina / Mahayana']
      ].map(([x, yr, pl, king, ch, out], i) => `
        <rect x="${x}" y="234" width="146" height="74" rx="12" fill="var(--dg-card)" stroke="${i === 3 ? 'var(--dg-gold)' : 'var(--dg-green)'}" stroke-width="1.4"/>
        <text x="${x + 73}" y="253" text-anchor="middle" class="dg-tiny-bold">${yr} · ${pl}</text>
        <text x="${x + 73}" y="270" text-anchor="middle" class="dg-micro">${king} · ${ch}</text>
        <text x="${x + 73}" y="291" text-anchor="middle" class="dg-micro-g">${out}</text>
        ${i < 3 ? `<path d="M${x + 146} 271h16" stroke="var(--dg-gold)" stroke-width="2"/>` : ''}
      `).join('')}
    </svg>`
  },

  hist_mahajanapadas: {
    title: '16 Mahajanapadas Regions & Rise of Magadha',
    caption: 'Regional cluster of all 16 Mahajanapadas (Assaka = ONLY one in South India) and the 3 pre-Mauryan Magadha dynasties.',
    svg: `<svg viewBox="0 0 680 318" class="dg-svg" role="img" aria-label="16 Mahajanapadas clusters and Magadha dynasty ladder">
      <rect width="680" height="318" rx="16" fill="var(--dg-bg)"/>
      <text x="24" y="28" class="dg-kicker">REGIONAL CLUSTERS OF THE 16 MAHAJANAPADAS (6TH C. BCE)</text>
      <rect x="24" y="42" width="188" height="106" rx="14" fill="var(--dg-blue-soft)" stroke="var(--dg-blue)"/>
      <text x="38" y="64" class="dg-head-b">NORTH-WEST (2)</text>
      <text x="38" y="86" class="dg-tiny-bold">• Gandhara → Taxila</text>
      <text x="38" y="106" class="dg-tiny-bold">• Kamboja → Poonch/Rajauri</text>
      <text x="38" y="129" class="dg-micro">Gateway to Central Asia</text>

      <rect x="226" y="42" width="218" height="156" rx="14" fill="var(--dg-soft)" stroke="var(--dg-green)"/>
      <text x="240" y="64" class="dg-head-g">GANGETIC / EASTERN (10)</text>
      <text x="240" y="84" class="dg-tiny">• Kuru (Indraprastha) · Panchala</text>
      <text x="240" y="101" class="dg-tiny">• Surasena (Mathura) · Kosala (Sravasti)</text>
      <text x="240" y="118" class="dg-tiny">• Kasi (Varanasi) · Vatsa (Kaushambi)</text>
      <text x="240" y="135" class="dg-tiny">• Malla (Kushinagar) · Vajji* (Vaishali)</text>
      <text x="240" y="152" class="dg-tiny">• Anga (Champa)</text>
      <text x="240" y="172" class="dg-tiny-bold">• MAGADHA → Rajgriha / Pataliputra</text>
      <text x="240" y="188" class="dg-micro">*Vajji &amp; Malla were Republics (Ganas)</text>

      <rect x="24" y="162" width="188" height="132" rx="14" fill="var(--dg-cream)" stroke="var(--dg-gold)"/>
      <text x="38" y="184" class="dg-head-y">CENTRAL / WEST (3)</text>
      <text x="38" y="206" class="dg-tiny">• Matsya → Viratanagara</text>
      <text x="38" y="224" class="dg-tiny">• Chedi → Shuktimati</text>
      <text x="38" y="242" class="dg-tiny-bold">• Avanti → Ujjayini / Mahishmati</text>
      <text x="38" y="268" class="dg-micro">Iron-rich rivals to Magadha</text>

      <rect x="226" y="212" width="218" height="82" rx="14" fill="var(--dg-pink)" stroke="var(--dg-bad)"/>
      <text x="240" y="236" class="dg-head-r">DECCAN / SOUTH (1 ONLY!)</text>
      <text x="240" y="259" class="dg-label-bold">• Assaka (Asmaka) → Potana</text>
      <text x="240" y="278" class="dg-tiny">Bank of River Godavari (Telangana/MH)</text>

      <!-- Magadha Ladder -->
      <text x="466" y="28" class="dg-kicker">RISE OF MAGADHA</text>
      ${[
        [466, 42, '1. Haryanka (544–413 BCE)', 'Bimbisara · Ajatashatru · Udayin', 'var(--dg-card)'],
        [466, 108, '2. Shishunaga (413–345 BCE)', 'Shishunaga · Kalasoka (2nd Council)', 'var(--dg-card)'],
        [466, 174, '3. Nanda (345–321 BCE)', 'Mahapadma Nanda · Dhana Nanda', 'var(--dg-cream)'],
        [466, 240, '→ Mauryan Empire (321 BCE)', 'Chandragupta Maurya + Chanakya', 'var(--dg-forest)']
      ].map(([x, y, t, s, bg], i) => `
        <rect x="${x}" y="${y}" width="190" height="54" rx="12" fill="${bg}" stroke="${i === 3 ? 'var(--dg-gold)' : 'var(--dg-line-strong)'}"/>
        <text x="${x + 12}" y="${y + 23}" fill="${i === 3 ? '#ffcf66' : 'var(--dg-ink)'}" font-size="11.5" font-weight="700">${t}</text>
        <text x="${x + 12}" y="${y + 41}" fill="${i === 3 ? '#fffceb' : 'var(--dg-muted)'}" font-size="10">${s}</text>
        ${i < 3 ? `<path d="M561 ${y + 54}v12" stroke="var(--dg-gold)" stroke-width="2"/>` : ''}
      `).join('')}
    </svg>`
  },

  hist_maurya_edicts: {
    title: 'Mauryan Empire & Key Ashokan Edict Sites (Schematic)',
    caption: 'Scripts by region: Kharosthi in NW (Shahbazgarhi/Mansehra), Greek/Aramaic in Afghanistan, Brahmi across mainland India.',
    svg: `<svg viewBox="0 0 680 358" class="dg-svg" role="img" aria-label="Mauryan Empire and Ashokan edict sites schematic map">
      <rect width="680" height="358" rx="16" fill="var(--dg-bg)"/>
      <!-- Schematic India / Mauryan Extent -->
      <path d="M110 100 Q210 30 310 42 Q405 68 450 142 Q420 232 356 266 Q296 310 264 316 Q216 250 184 202 Q132 184 96 154 Z" fill="var(--dg-cream)" stroke="var(--dg-gold)" stroke-width="1.6" opacity="0.6"/>
      ${[
        [152, 92, 'Shahbazgarhi &amp; Mansehra', 'Kharosthi', 142, 69, 'middle'],
        [274, 86, 'Kalsi', 'Uttarakhand', 284, 84, 'start'],
        [338, 118, 'Lumbini (Rummindei)', 'Tax cut → ⅛', 350, 116, 'start'],
        [356, 146, 'Pataliputra (Capital)', 'Barabar=Ajivikas', 368, 148, 'start'],
        [324, 152, 'Sarnath', 'Lion Capital', 314, 166, 'end'],
        [164, 198, 'Girnar (Junagadh)', '14 Major Edicts', 152, 200, 'end'],
        [374, 208, 'Dhauli &amp; Jaugada', 'Kalinga (Odisha)', 386, 210, 'start'],
        [224, 232, 'Sopara', 'Maharashtra', 212, 236, 'end'],
        [264, 266, 'Maski', 'Names “Ashoka”!', 276, 270, 'start']
      ].map(([cx, cy, nm, sub, tx, ty, anc]) => `
        <circle cx="${cx}" cy="${cy}" r="5" fill="var(--dg-bad)" stroke="var(--dg-bg)" stroke-width="1.5"/>
        <text x="${tx}" y="${ty}" text-anchor="${anc}" class="dg-micro-dark">${nm}</text>
        <text x="${tx}" y="${ty + 12}" text-anchor="${anc}" class="dg-micro">${sub}</text>
      `).join('')}

      <rect x="466" y="34" width="194" height="288" rx="14" fill="var(--dg-card)" stroke="var(--dg-line-strong)"/>
      <text x="482" y="58" class="dg-kicker-sm">SCRIPT BY REGION</text>
      <text x="482" y="79" class="dg-tiny-bold">1. Brahmi (Left → Right)</text>
      <text x="482" y="94" class="dg-tiny">Most of India (mainland)</text>
      <text x="482" y="118" class="dg-tiny-bold">2. Kharosthi (Right → Left)</text>
      <text x="482" y="133" class="dg-tiny">Shahbazgarhi &amp; Mansehra</text>
      <text x="482" y="157" class="dg-tiny-bold">3. Greek &amp; Aramaic</text>
      <text x="482" y="172" class="dg-tiny">Kandahar / Afghanistan</text>
      <line x1="482" y1="188" x2="644" y2="188" stroke="var(--dg-line)"/>
      <text x="482" y="210" class="dg-kicker-sm">“ASHOKA” NAME FOUND AT</text>
      <text x="482" y="230" class="dg-tiny">Maski · Gujarra · Nittur · Udegolam</text>
      <text x="482" y="256" class="dg-kicker-sm">EXAM CORRECTION (p.55)</text>
      <text x="482" y="275" class="dg-tiny">Barabar &amp; Nagarjuni caves</text>
      <text x="482" y="290" class="dg-tiny-bold">→ AJIVIKA monks</text>
      <text x="482" y="305" class="dg-tiny">(NOT Buddhist monks)</text>
      <text x="24" y="344" class="dg-micro">Deciphered by James Prinsep (1837). Schematic orientation map — not to scale.</text>
    </svg>`
  },

  hist_temple_styles: {
    title: 'Indian Temple Architecture: Nagara vs Dravida vs Vesara',
    caption: 'Compare the curved Rekha-Prasada Shikhara (North) against the stepped pyramidal Vimana & towering Gopuram (South).',
    svg: `<svg viewBox="0 0 680 304" class="dg-svg" role="img" aria-label="Nagara versus Dravida versus Vesara temple architecture cross-section">
      <rect width="680" height="304" rx="16" fill="var(--dg-bg)"/>
      <!-- NAGARA (North) -->
      <rect x="20" y="20" width="204" height="264" rx="16" fill="var(--dg-cream)" stroke="var(--dg-gold)" stroke-width="1.4"/>
      <text x="122" y="44" text-anchor="middle" class="dg-head-y">NAGARA (NORTH)</text>
      <!-- Plinth -->
      <rect x="44" y="212" width="156" height="14" rx="2" fill="var(--dg-ink-2)" opacity="0.5"/>
      <!-- Garbhagriha + Mandapa -->
      <rect x="86" y="156" width="72" height="56" fill="#d99058" stroke="#8c5037" stroke-width="1.2"/>
      <rect x="108" y="176" width="28" height="36" rx="2" fill="#5e3422"/>
      <!-- Curved Shikhara -->
      <path d="M84 156 Q86 98 112 72 H132 Q158 98 160 156 Z" fill="#e8b071" stroke="#8c5037" stroke-width="1.3"/>
      <!-- Amalaka & Kalasha -->
      <ellipse cx="122" cy="70" rx="16" ry="5.5" fill="#c4743c"/>
      <path d="M122 52 Q128 60 122 65 Q116 60 122 52 Z" fill="#b45309"/>
      <!-- Labels -->
      <text x="122" y="244" text-anchor="middle" class="dg-tiny-bold">Curved Shikhara · Amalaka · Kalasha</text>
      <text x="122" y="259" text-anchor="middle" class="dg-tiny">Raised platform · No boundary wall</text>
      <text x="122" y="274" text-anchor="middle" class="dg-micro">Khajuraho · Konark · Somnath</text>

      <!-- DRAVIDA (South) -->
      <rect x="238" y="20" width="204" height="264" rx="16" fill="var(--dg-soft)" stroke="var(--dg-green)" stroke-width="1.4"/>
      <text x="340" y="44" text-anchor="middle" class="dg-head-g">DRAVIDA (SOUTH)</text>
      <!-- Boundary wall & Gopuram -->
      <rect x="256" y="182" width="168" height="44" fill="none" stroke="var(--dg-green)" stroke-width="2" stroke-dasharray="4 2"/>
      <polygon points="264,224 270,136 298,136 304,224" fill="#3a8a73" stroke="#164c3f" stroke-width="1.2"/>
      <rect x="279" y="188" width="10" height="36" fill="#103d34"/>
      <text x="284" y="128" text-anchor="middle" class="dg-micro-g">Gopuram</text>
      <!-- Stepped Vimana -->
      <rect x="330" y="164" width="76" height="58" fill="#4f9d85" stroke="#164c3f" stroke-width="1.2"/>
      <rect x="338" y="142" width="60" height="22" fill="#3a8a73" stroke="#164c3f" stroke-width="1.1"/>
      <rect x="346" y="122" width="44" height="20" fill="#2c755f" stroke="#164c3f" stroke-width="1.1"/>
      <rect x="354" y="106" width="28" height="16" fill="#205f4c" stroke="#164c3f" stroke-width="1.1"/>
      <path d="M358 106 Q368 88 378 106 Z" fill="#ffcf66" stroke="#8a5813" stroke-width="1"/>
      <text x="368" y="84" text-anchor="middle" class="dg-micro-g">Vimana (Shikhara cap)</text>
      <text x="340" y="244" text-anchor="middle" class="dg-tiny-bold">Stepped Vimana · Gopuram · Tank</text>
      <text x="340" y="259" text-anchor="middle" class="dg-tiny">Compound wall · Water reservoir</text>
      <text x="340" y="274" text-anchor="middle" class="dg-micro">Brihadisvara (1987) · Meenakshi</text>

      <!-- VESARA (Deccan Hybrid) -->
      <rect x="456" y="20" width="204" height="264" rx="16" fill="var(--dg-blue-soft)" stroke="var(--dg-blue)" stroke-width="1.4"/>
      <text x="558" y="44" text-anchor="middle" class="dg-head-b">VESARA (DECCAN)</text>
      <!-- Stellate star base -->
      <rect x="490" y="206" width="136" height="18" rx="4" fill="#4c6f9b" opacity="0.65"/>
      <rect x="514" y="160" width="88" height="46" fill="#678bb8" stroke="#2c4469" stroke-width="1.2"/>
      <path d="M510 160 L524 134 L530 134 L540 108 L546 108 L558 84 L570 108 L576 108 L586 134 L592 134 L606 160 Z" fill="#89aad1" stroke="#2c4469" stroke-width="1.2"/>
      <circle cx="558" cy="79" r="5.5" fill="#ffcf66" stroke="#8a5813"/>
      <text x="558" y="244" text-anchor="middle" class="dg-tiny-bold">Hybrid (Nagara + Dravida)</text>
      <text x="558" y="259" text-anchor="middle" class="dg-tiny">Star-shaped (stellate) plan</text>
      <text x="558" y="274" text-anchor="middle" class="dg-micro">Badami Chalukya · Hoysala (UNESCO)</text>
    </svg>`
  },

  hist_sangam_tripartite: {
    title: 'Tripartite Struggle for Kannauj & Three Sangam Kingdoms',
    caption: 'Left: 8th–10th c. three-way battle over Kannauj. Right: Ancient Tamilakam — Chera, Chola & Pandya emblems and capitals.',
    svg: `<svg viewBox="0 0 680 304" class="dg-svg" role="img" aria-label="Tripartite struggle for Kannauj and three Sangam kingdoms map">
      <rect width="680" height="304" rx="16" fill="var(--dg-bg)"/>
      <!-- Left: Tripartite Struggle -->
      <rect x="20" y="20" width="314" height="264" rx="16" fill="var(--dg-card)" stroke="var(--dg-line-strong)"/>
      <text x="177" y="46" text-anchor="middle" class="dg-kicker">TRIPARTITE STRUGGLE (~780–910 CE)</text>
      <circle cx="177" cy="148" r="34" fill="var(--dg-forest)"/>
      <text x="177" y="145" text-anchor="middle" fill="#ffcf66" font-size="11.5" font-weight="800">KANNAUJ</text>
      <text x="177" y="160" text-anchor="middle" fill="#fffceb" font-size="9.5">Ganga Prize</text>

      <rect x="34" y="72" width="110" height="44" rx="10" fill="var(--dg-cream)" stroke="var(--dg-gold)"/>
      <text x="89" y="92" text-anchor="middle" class="dg-tiny-bold">Gurjara-Pratiharas</text>
      <text x="89" y="106" text-anchor="middle" class="dg-micro">West · Final winner</text>
      <path d="M128 116l22 14" stroke="var(--dg-gold)" stroke-width="2.2"/>

      <rect x="210" y="72" width="110" height="44" rx="10" fill="var(--dg-blue-soft)" stroke="var(--dg-blue)"/>
      <text x="265" y="92" text-anchor="middle" class="dg-tiny-bold">Palas (Bengal)</text>
      <text x="265" y="106" text-anchor="middle" class="dg-micro">East · Dharmapala</text>
      <path d="M226 116l-22 14" stroke="var(--dg-blue)" stroke-width="2.2"/>

      <rect x="112" y="214" width="130" height="48" rx="10" fill="var(--dg-pink)" stroke="var(--dg-bad)"/>
      <text x="177" y="235" text-anchor="middle" class="dg-tiny-bold">Rashtrakutas (Deccan)</text>
      <text x="177" y="250" text-anchor="middle" class="dg-micro">South · Dhruva · Govinda III</text>
      <path d="M177 214v-30" stroke="var(--dg-bad)" stroke-width="2.2"/>

      <!-- Right: Sangam Kingdoms -->
      <rect x="350" y="20" width="310" height="264" rx="16" fill="var(--dg-soft)" stroke="var(--dg-green)" opacity="0.9"/>
      <text x="505" y="46" text-anchor="middle" class="dg-kicker">SANGAM AGE · MUVENDAR (SOUTH INDIA)</text>
      <path d="M402 82 L606 82 L532 238 Q505 262 478 238 Z" fill="var(--dg-card)" stroke="var(--dg-green)" stroke-width="1.5"/>
      <!-- Chera West -->
      <circle cx="456" cy="176" r="24" fill="var(--dg-blue-soft)" stroke="var(--dg-blue)" stroke-width="1.5"/>
      <text x="456" y="174" text-anchor="middle" class="dg-tiny-bold">CHERA</text>
      <text x="456" y="187" text-anchor="middle" class="dg-micro">Bow</text>
      <text x="364" y="170" class="dg-micro-dark">Cap: Vanji</text>
      <text x="364" y="183" class="dg-micro">Port: Muziris</text>
      <!-- Chola East -->
      <circle cx="556" cy="138" r="24" fill="var(--dg-cream)" stroke="var(--dg-gold)" stroke-width="1.5"/>
      <text x="556" y="136" text-anchor="middle" class="dg-tiny-bold">CHOLA</text>
      <text x="556" y="149" text-anchor="middle" class="dg-micro">Tiger</text>
      <text x="590" y="132" class="dg-micro-dark">Uraiyur</text>
      <text x="590" y="145" class="dg-micro">Puhar port</text>
      <!-- Pandya South -->
      <circle cx="505" cy="218" r="24" fill="var(--dg-pink)" stroke="var(--dg-bad)" stroke-width="1.5"/>
      <text x="505" y="216" text-anchor="middle" class="dg-tiny-bold">PANDYA</text>
      <text x="505" y="229" text-anchor="middle" class="dg-micro">Fish</text>
      <text x="505" y="268" text-anchor="middle" class="dg-micro-dark">Cap: Madurai  ·  Port: Korkai</text>
    </svg>`
  },

  // ===== POLITY (+9 Diagrams → 100% Chapter Coverage) =====
  polity_preamble: {
    title: 'Architecture of the Preamble & 42nd Amendment',
    caption: 'Four structural pillars of the Preamble plus the three landmark cases and three words added once in 1976 (Socialist, Secular, Integrity).',
    svg: `<svg viewBox="0 0 680 318" class="dg-svg" role="img" aria-label="Preamble architecture and landmark cases">
      <rect width="680" height="318" rx="16" fill="var(--dg-bg)"/>
      <text x="24" y="28" class="dg-kicker">PREAMBLE · BASED ON OBJECTIVES RESOLUTION (13 DEC 1946)</text>
      <rect x="24" y="42" width="148" height="134" rx="14" fill="var(--dg-soft)" stroke="var(--dg-green)" stroke-width="1.4"/>
      <text x="98" y="65" text-anchor="middle" class="dg-head-g">1. SOURCE</text>
      <text x="98" y="92" text-anchor="middle" class="dg-label-bold">We, the People</text>
      <text x="98" y="109" text-anchor="middle" class="dg-label-bold">of India</text>
      <line x1="42" y1="122" x2="154" y2="122" stroke="var(--dg-line)"/>
      <text x="98" y="142" text-anchor="middle" class="dg-tiny">Ultimate authority</text>
      <text x="98" y="157" text-anchor="middle" class="dg-tiny">Date: 26 Nov 1949</text>

      <rect x="184" y="42" width="152" height="134" rx="14" fill="var(--dg-cream)" stroke="var(--dg-gold)" stroke-width="1.4"/>
      <text x="260" y="65" text-anchor="middle" class="dg-head-y">2. NATURE (5)</text>
      <text x="260" y="88" text-anchor="middle" class="dg-sub-bold">Sovereign</text>
      <text x="260" y="106" text-anchor="middle" class="dg-sub-bold">Socialist *</text>
      <text x="260" y="124" text-anchor="middle" class="dg-sub-bold">Secular *</text>
      <text x="260" y="142" text-anchor="middle" class="dg-sub-bold">Democratic</text>
      <text x="260" y="160" text-anchor="middle" class="dg-sub-bold">Republic</text>

      <rect x="348" y="42" width="152" height="134" rx="14" fill="var(--dg-blue-soft)" stroke="var(--dg-blue)" stroke-width="1.4"/>
      <text x="424" y="65" text-anchor="middle" class="dg-head-b">3. OBJECTIVES (4)</text>
      <text x="424" y="88" text-anchor="middle" class="dg-sub-bold">Justice (USSR)</text>
      <text x="424" y="103" text-anchor="middle" class="dg-micro">Social · Econ. · Political</text>
      <text x="424" y="123" text-anchor="middle" class="dg-sub-bold">Liberty · Equality</text>
      <text x="424" y="138" text-anchor="middle" class="dg-micro">French Revolution (1789)</text>
      <text x="424" y="158" text-anchor="middle" class="dg-sub-bold">Fraternity + Integrity*</text>

      <rect x="512" y="42" width="144" height="134" rx="14" fill="var(--dg-pink)" stroke="var(--dg-bad)" stroke-width="1.4"/>
      <text x="584" y="65" text-anchor="middle" class="dg-head-r">4. 42nd AMEND*</text>
      <text x="584" y="89" text-anchor="middle" class="dg-label-bold">1976 (Only Once)</text>
      <line x1="528" y1="100" x2="640" y2="100" stroke="var(--dg-line)"/>
      <text x="584" y="119" text-anchor="middle" class="dg-tiny-bold">+ Socialist</text>
      <text x="584" y="137" text-anchor="middle" class="dg-tiny-bold">+ Secular</text>
      <text x="584" y="155" text-anchor="middle" class="dg-tiny-bold">+ Integrity</text>

      <line x1="24" y1="198" x2="656" y2="198" stroke="var(--dg-line)" stroke-dasharray="4 4"/>
      <text x="24" y="221" class="dg-kicker">LANDMARK SUPREME COURT RULINGS · IS PREAMBLE PART OF CONSTITUTION?</text>
      <rect x="24" y="234" width="198" height="64" rx="12" fill="var(--dg-card)" stroke="var(--dg-bad)" stroke-width="1.3"/>
      <text x="123" y="255" text-anchor="middle" class="dg-label-bold">Berubari Union (1960)</text>
      <text x="123" y="273" text-anchor="middle" class="dg-micro-r">NOT a part of Constitution</text>
      <text x="123" y="287" text-anchor="middle" class="dg-micro">Can aid interpretation only</text>

      <path d="M222 266h18m-5-4 5 4-5 4" stroke="var(--dg-line-strong)" stroke-width="1.8" fill="none"/>
      <rect x="241" y="234" width="198" height="64" rx="12" fill="var(--dg-card)" stroke="var(--dg-green)" stroke-width="1.4"/>
      <text x="340" y="255" text-anchor="middle" class="dg-label-bold">Kesavananda (1973)</text>
      <text x="340" y="273" text-anchor="middle" class="dg-micro-g">YES — Integral Part (13-judge)</text>
      <text x="340" y="287" text-anchor="middle" class="dg-micro">Basic Structure untouchable</text>

      <path d="M439 266h18m-5-4 5 4-5 4" stroke="var(--dg-line-strong)" stroke-width="1.8" fill="none"/>
      <rect x="458" y="234" width="198" height="64" rx="12" fill="var(--dg-card)" stroke="var(--dg-blue)" stroke-width="1.3"/>
      <text x="557" y="255" text-anchor="middle" class="dg-label-bold">LIC of India (1995)</text>
      <text x="557" y="273" text-anchor="middle" class="dg-micro-b">Reaffirmed: Integral Part</text>
      <text x="557" y="287" text-anchor="middle" class="dg-micro">Non-justiciable · Amendable</text>
    </svg>`
  },

  polity_union_states: {
    title: 'Part I (Art 1–4) & State Reorganisation Timeline',
    caption: 'How Parliament admits external territories (Art 2) or alters internal state boundaries by simple majority (Art 3–4), from 1948 Dhar Commission to 28 States + 8 UTs.',
    svg: `<svg viewBox="0 0 680 308" class="dg-svg" role="img" aria-label="Part I articles and state reorganisation timeline">
      <rect width="680" height="308" rx="16" fill="var(--dg-bg)"/>
      <text x="24" y="28" class="dg-kicker">PART I · UNION &amp; ITS TERRITORY (NOT ART 368 — SIMPLE MAJORITY)</text>
      ${[
        [24, 'Art 1', 'Name & Polity', '“India, that is Bharat”\nUnion of States', 'var(--dg-soft)', 'var(--dg-green)'],
        [186, 'Art 2', 'External Entry', 'Admit / establish\nNEW states (Sikkim)', 'var(--dg-blue-soft)', 'var(--dg-blue)'],
        [348, 'Art 3', 'Internal Change', 'Form, split, rename\nexisting states', 'var(--dg-cream)', 'var(--dg-gold)'],
        [510, 'Art 4', 'Schedule Link', 'Auto-amends 1st &amp;\n4th Schedules', 'var(--dg-card)', 'var(--dg-line-strong)']
      ].map(([x, art, h, d, bg, col]) => `
        <rect x="${x}" y="42" width="146" height="86" rx="12" fill="${bg}" stroke="${col}" stroke-width="1.4"/>
        <text x="${x + 73}" y="63" text-anchor="middle" class="dg-head-g" style="fill:${col === 'var(--dg-line-strong)' ? 'var(--dg-ink)' : col}">${art}</text>
        <text x="${x + 73}" y="81" text-anchor="middle" class="dg-tiny-bold">${h}</text>
        ${d.split('\n').map((ln, k) => `<text x="${x + 73}" y="${99 + k * 14}" text-anchor="middle" class="dg-tiny">${ln}</text>`).join('')}
      `).join('')}
      <line x1="24" y1="152" x2="656" y2="152" stroke="var(--dg-line)" stroke-dasharray="4 4"/>
      <text x="24" y="176" class="dg-kicker">LINGUISTIC &amp; MODERN REORGANISATION TIMELINE</text>
      <line x1="56" y1="220" x2="624" y2="220" stroke="var(--dg-green)" stroke-width="3" stroke-linecap="round"/>
      ${[
        [68, '1948', 'Dhar Comm.', 'Rejected lang.'],
        [176, '1948–49', 'JVP Comm.', 'Rejected lang.'],
        [284, '1953', 'Andhra', '1st linguistic'],
        [392, '1956', '7th Amend', '14 States + 6 UTs'],
        [500, '2014', 'Telangana', '2 Jun 2014'],
        [608, '2019–26', '28 S + 8 UT', 'J&amp;K + Ladakh']
      ].map(([x, yr, l1, l2], i) => `
        <circle cx="${x}" cy="220" r="8.5" fill="${i >= 3 ? 'var(--dg-gold)' : 'var(--dg-green)'}" stroke="var(--dg-bg)" stroke-width="2.5"/>
        <text x="${x}" y="201" text-anchor="middle" class="dg-label-bold">${yr}</text>
        <text x="${x}" y="244" text-anchor="middle" class="dg-sub-bold">${l1}</text>
        <text x="${x}" y="259" text-anchor="middle" class="dg-tiny">${l2}</text>
      `).join('')}
      <rect x="24" y="274" width="632" height="24" rx="8" fill="var(--dg-card)" stroke="var(--dg-line)"/>
      <text x="340" y="290" text-anchor="middle" class="dg-micro-dark">DNH &amp; Daman and Diu merged (26 Jan 2020)  ·  Note: Parliament can cede Indian territory only via Art 368 (9th Amend, Berubari).</text>
    </svg>`
  },

  polity_citizenship: {
    title: 'Citizenship (Part II · Art 5–11) & 1955 Act Paths',
    caption: 'Single citizenship (UK model): five ways to acquire Indian citizenship (BRDRN) versus three ways to lose it (RTD).',
    svg: `<svg viewBox="0 0 680 306" class="dg-svg" role="img" aria-label="Citizenship Act 1955 acquire and lose diagram">
      <rect width="680" height="306" rx="16" fill="var(--dg-bg)"/>
      <text x="24" y="28" class="dg-kicker">CITIZENSHIP ACT, 1955 · ACQUIRE (5) vs LOSE (3)</text>
      <rect x="24" y="42" width="320" height="190" rx="14" fill="var(--dg-soft)" stroke="var(--dg-green)" stroke-width="1.4"/>
      <text x="184" y="66" text-anchor="middle" class="dg-head-g">ACQUIRE · Mnemonic: BRDRN</text>
      ${[
        ['1. Birth (jus soli → parents)', '1987 / 2004 rules tighten'],
        ['2. Descent', 'Born abroad to Indian parent'],
        ['3. Registration', 'PIO / spouse (7 yrs residency)'],
        ['4. Naturalisation', 'Foreigner (11 of 14 yrs stay)'],
        ['5. Incorporation of Territory', 'e.g., Goa (1962), Sikkim (1975)']
      ].map(([k, v], i) => `
        <rect x="38" y="${78 + i * 29}" width="292" height="24" rx="7" fill="var(--dg-card)"/>
        <text x="48" y="${94 + i * 29}" class="dg-tiny-bold">${k}</text>
        <text x="320" y="${94 + i * 29}" text-anchor="end" class="dg-micro">${v}</text>
      `).join('')}

      <rect x="360" y="42" width="296" height="142" rx="14" fill="var(--dg-pink)" stroke="var(--dg-bad)" stroke-width="1.4"/>
      <text x="508" y="66" text-anchor="middle" class="dg-head-r">LOSE · Mnemonic: RTD</text>
      ${[
        ['1. Renunciation', 'Voluntary surrender declaration'],
        ['2. Termination', 'Auto-ends on foreign citizenship'],
        ['3. Deprivation', 'Compulsory (fraud / disloyalty)']
      ].map(([k, v], i) => `
        <rect x="374" y="${80 + i * 32}" width="268" height="26" rx="7" fill="var(--dg-card)"/>
        <text x="384" y="${97 + i * 32}" class="dg-tiny-bold">${k}</text>
        <text x="632" y="${97 + i * 32}" text-anchor="end" class="dg-micro">${v}</text>
      `).join('')}

      <rect x="360" y="194" width="296" height="38" rx="10" fill="var(--dg-cream)" stroke="var(--dg-gold)" stroke-width="1.3"/>
      <text x="508" y="210" text-anchor="middle" class="dg-tiny-bold">SINGLE CITIZENSHIP (UK Model)</text>
      <text x="508" y="224" text-anchor="middle" class="dg-micro">OCI ≠ Voting / Public office / Agri. land</text>

      <rect x="24" y="246" width="632" height="46" rx="12" fill="var(--dg-card)" stroke="var(--dg-line-strong)"/>
      <text x="40" y="266" class="dg-sub-bold">Constitutional Articles (Part II, 26 Jan 1950):</text>
      <text x="40" y="282" class="dg-tiny">Art 5 Domicile · Art 6 From Pak · Art 7 To/Back Pak · Art 8 PIO abroad · Art 9 Foreign = Lost · Art 10 Continuance · Art 11 Parliament Law Power</text>
    </svg>`
  },

  polity_art19: {
    title: 'Right to Freedom: Six Freedoms (Art 19) + Art 20 & 21',
    caption: 'Art 19 applies to citizens only (19(1)(f) Property moved to Art 300A in 1978). Articles 20 & 21 can NEVER be suspended during Emergency.',
    svg: `<svg viewBox="0 0 680 318" class="dg-svg" role="img" aria-label="Article 19 freedoms and Articles 20 and 21 diagram">
      <rect width="680" height="318" rx="16" fill="var(--dg-bg)"/>
      <text x="24" y="28" class="dg-kicker">ARTICLE 19(1) · 6 FREEDOMS (CITIZENS ONLY · SUSPENDED IN WAR ART 352)</text>
      ${[
        [24, 42, '(a)', 'Speech &amp; Expr.', 'Incl. Press &amp; RTI'],
        [236, 42, '(b)', 'Peaceful Assembly', 'Without arms'],
        [448, 42, '(c)', 'Associations', 'Unions &amp; Co-ops*'],
        [24, 108, '(d)', 'Move Freely', 'Anywhere in India'],
        [236, 108, '(e)', 'Reside &amp; Settle', 'Subject to ST areas'],
        [448, 108, '(g)', 'Profession / Trade', 'Any lawful work']
      ].map(([x, y, code, h, d]) => `
        <rect x="${x}" y="${y}" width="208" height="54" rx="11" fill="var(--dg-soft)" stroke="var(--dg-green)" stroke-width="1.3"/>
        <rect x="${x + 10}" y="${y + 13}" width="32" height="28" rx="8" fill="var(--dg-forest)"/>
        <text x="${x + 26}" y="${y + 31}" text-anchor="middle" fill="#ffcf66" font-size="11" font-weight="800">${code}</text>
        <text x="${x + 52}" y="${y + 25}" class="dg-label-bold">${h}</text>
        <text x="${x + 52}" y="${y + 41}" class="dg-micro">${d}</text>
      `).join('')}
      <rect x="24" y="172" width="632" height="28" rx="8" fill="var(--dg-pink)" stroke="var(--dg-bad)" stroke-width="1"/>
      <text x="340" y="190" text-anchor="middle" class="dg-micro-r">Note: 19(1)(f) Right to Property OMITTED by 44th Amend (1978) → Legal Right under Art 300A  ·  *Co-ops added by 97th Amend (2011)</text>

      <line x1="24" y1="214" x2="656" y2="214" stroke="var(--dg-line)" stroke-dasharray="4 4"/>
      <text x="24" y="236" class="dg-kicker">UNBREAKABLE SHIELD · NEVER SUSPENDED (44th AMEND, 1978)</text>
      <rect x="24" y="248" width="202" height="56" rx="11" fill="var(--dg-cream)" stroke="var(--dg-gold)" stroke-width="1.4"/>
      <text x="125" y="268" text-anchor="middle" class="dg-head-y">Art 20 · Conviction</text>
      <text x="125" y="284" text-anchor="middle" class="dg-micro">No ex-post facto · No double</text>
      <text x="125" y="297" text-anchor="middle" class="dg-micro">jeopardy · No self-incrimination</text>

      <rect x="239" y="248" width="202" height="56" rx="11" fill="var(--dg-blue-soft)" stroke="var(--dg-blue)" stroke-width="1.4"/>
      <text x="340" y="268" text-anchor="middle" class="dg-head-b">Art 21 · Life &amp; Liberty</text>
      <text x="340" y="284" text-anchor="middle" class="dg-micro">Maneka Gandhi (Due Process)</text>
      <text x="340" y="297" text-anchor="middle" class="dg-micro">Puttaswamy (Privacy, 2017)</text>

      <rect x="454" y="248" width="202" height="56" rx="11" fill="var(--dg-card)" stroke="var(--dg-green)" stroke-width="1.4"/>
      <text x="555" y="268" text-anchor="middle" class="dg-head-g">Art 21A · Education</text>
      <text x="555" y="284" text-anchor="middle" class="dg-micro">Free &amp; compulsory (6–14 yrs)</text>
      <text x="555" y="297" text-anchor="middle" class="dg-micro">86th Amend (2002) · RTE 2009</text>
    </svg>`
  },

  polity_dpsp: {
    title: 'DPSP (Part IV · Art 36–51) & Basic Structure Evolution',
    caption: 'Non-justiciable directives borrowed from Ireland grouped into three streams (*39A, 43A, 48A added by 42nd Amend; 43B by 97th Amend), above the Basic Structure timeline.',
    svg: `<svg viewBox="0 0 680 318" class="dg-svg" role="img" aria-label="DPSP three streams and basic structure timeline">
      <rect width="680" height="318" rx="16" fill="var(--dg-bg)"/>
      <text x="24" y="28" class="dg-kicker">DIRECTIVE PRINCIPLES (IRELAND) · NON-JUSTICIABLE (ART 37)</text>
      <rect x="24" y="42" width="202" height="132" rx="13" fill="var(--dg-soft)" stroke="var(--dg-green)" stroke-width="1.4"/>
      <text x="125" y="65" text-anchor="middle" class="dg-head-g">SOCIALISTIC</text>
      <text x="125" y="88" text-anchor="middle" class="dg-tiny">Art 38 · Welfare State</text>
      <text x="125" y="106" text-anchor="middle" class="dg-tiny">Art 39(d) · Equal pay</text>
      <text x="125" y="124" text-anchor="middle" class="dg-tiny">Art 39A · Free legal aid*</text>
      <text x="125" y="142" text-anchor="middle" class="dg-tiny">Art 42 · Maternity relief</text>
      <text x="125" y="160" text-anchor="middle" class="dg-tiny">Art 43A · Workers in mgmt*</text>

      <rect x="239" y="42" width="202" height="132" rx="13" fill="var(--dg-cream)" stroke="var(--dg-gold)" stroke-width="1.4"/>
      <text x="340" y="65" text-anchor="middle" class="dg-head-y">GANDHIAN</text>
      <text x="340" y="88" text-anchor="middle" class="dg-tiny">Art 40 · Village Panchayats</text>
      <text x="340" y="106" text-anchor="middle" class="dg-tiny">Art 43 · Cottage industries</text>
      <text x="340" y="124" text-anchor="middle" class="dg-tiny">Art 43B · Co-op societies*</text>
      <text x="340" y="142" text-anchor="middle" class="dg-tiny">Art 46 · SC / ST / Weaker</text>
      <text x="340" y="160" text-anchor="middle" class="dg-tiny">Art 47 · Prohibition · 48 Cows</text>

      <rect x="454" y="42" width="202" height="132" rx="13" fill="var(--dg-blue-soft)" stroke="var(--dg-blue)" stroke-width="1.4"/>
      <text x="555" y="65" text-anchor="middle" class="dg-head-b">LIBERAL-INTELLECTUAL</text>
      <text x="555" y="88" text-anchor="middle" class="dg-tiny">Art 44 · Uniform Civil Code</text>
      <text x="555" y="106" text-anchor="middle" class="dg-tiny">Art 45 · Early child (0–6 yrs)</text>
      <text x="555" y="124" text-anchor="middle" class="dg-tiny">Art 48A · Environment*</text>
      <text x="555" y="142" text-anchor="middle" class="dg-tiny">Art 49 · Monuments · 50 Sep.</text>
      <text x="555" y="160" text-anchor="middle" class="dg-tiny">Art 51 · International peace</text>

      <line x1="24" y1="192" x2="656" y2="192" stroke="var(--dg-line)" stroke-dasharray="4 4"/>
      <text x="24" y="216" class="dg-kicker">FR vs PARLIAMENT · EVOLUTION OF BASIC STRUCTURE DOCTRINE</text>
      <line x1="70" y1="256" x2="610" y2="256" stroke="var(--dg-gold)" stroke-width="3" stroke-linecap="round"/>
      ${[
        [96, '1951', 'Shankari Prasad', 'Parl. CAN amend FR'],
        [258, '1967', 'Golaknath', 'CANNOT amend FR'],
        [420, '1973', 'Kesavananda', 'Basic Structure born'],
        [582, '1980', 'Minerva Mills', 'FR–DPSP balance']
      ].map(([x, yr, c, res], i) => `
        <circle cx="${x}" cy="256" r="9" fill="${i >= 2 ? 'var(--dg-green)' : 'var(--dg-bad)'}" stroke="var(--dg-bg)" stroke-width="2.5"/>
        <text x="${x}" y="238" text-anchor="middle" class="dg-label-bold">${yr}</text>
        <text x="${x}" y="280" text-anchor="middle" class="dg-sub-bold">${c}</text>
        <text x="${x}" y="295" text-anchor="middle" class="dg-micro">${res}</text>
      `).join('')}
    </svg>`
  },

  polity_amendments: {
    title: 'Article 368 Amendment Paths, Duties (51A) & Key Amendments',
    caption: 'Three ways to amend the Constitution (South Africa model), plus landmark amendments through the 107th Amendment (12 Dec 2026).',
    svg: `<svg viewBox="0 0 680 326" class="dg-svg" role="img" aria-label="Article 368 amendment paths and landmark amendments">
      <rect width="680" height="326" rx="16" fill="var(--dg-bg)"/>
      <text x="24" y="28" class="dg-kicker">THREE TYPES OF AMENDMENTS (PART XX · ART 368 · NO JOINT SITTING)</text>
      <rect x="24" y="42" width="202" height="106" rx="13" fill="var(--dg-soft)" stroke="var(--dg-green)" stroke-width="1.4"/>
      <text x="125" y="64" text-anchor="middle" class="dg-head-g">1. Simple Majority</text>
      <text x="125" y="83" text-anchor="middle" class="dg-tiny-bold">NOT under Art 368</text>
      <text x="125" y="102" text-anchor="middle" class="dg-micro">&gt;50% present &amp; voting</text>
      <text x="125" y="118" text-anchor="middle" class="dg-micro">New states (Art 2–3),</text>
      <text x="125" y="133" text-anchor="middle" class="dg-micro">Citizenship, 5th/6th Sch.</text>

      <rect x="239" y="42" width="202" height="106" rx="13" fill="var(--dg-cream)" stroke="var(--dg-gold)" stroke-width="1.4"/>
      <text x="340" y="64" text-anchor="middle" class="dg-head-y">2. Special Majority</text>
      <text x="340" y="83" text-anchor="middle" class="dg-tiny-bold">Under Art 368 (Each House)</text>
      <text x="340" y="102" text-anchor="middle" class="dg-micro">≥⅔ P&amp;V AND &gt;50% total</text>
      <text x="340" y="118" text-anchor="middle" class="dg-micro">Fundamental Rights, DPSP,</text>
      <text x="340" y="133" text-anchor="middle" class="dg-micro">most provisions</text>

      <rect x="454" y="42" width="202" height="106" rx="13" fill="var(--dg-blue-soft)" stroke="var(--dg-blue)" stroke-width="1.4"/>
      <text x="555" y="64" text-anchor="middle" class="dg-head-b">3. Special + ½ States</text>
      <text x="555" y="83" text-anchor="middle" class="dg-tiny-bold">Federal Provisions</text>
      <text x="555" y="102" text-anchor="middle" class="dg-micro">Special Maj. + ≥14 States</text>
      <text x="555" y="118" text-anchor="middle" class="dg-micro">Pres. election, SC/HC, GST,</text>
      <text x="555" y="133" text-anchor="middle" class="dg-micro">7th Sch., Art 368 itself</text>

      <line x1="24" y1="164" x2="656" y2="164" stroke="var(--dg-line)" stroke-dasharray="4 4"/>
      <text x="24" y="186" class="dg-kicker">MUST-MEMORISE LANDMARK AMENDMENTS (1951 → DEC 2026)</text>
      ${[
        [24, 198, '1st (1951)', '9th Sch · Land ref.'],
        [152, 198, '42nd (1976)', 'Mini-Const · 10 FD'],
        [280, 198, '44th (1978)', 'Prop.→300A · 20/21'],
        [408, 198, '52nd (1985)', '10th Sch · Anti-def.'],
        [536, 198, '73rd/74th', 'PRIs &amp; Urban (1992)'],
        [24, 248, '86th (2002)', '21A + 11th FD'],
        [152, 248, '101st (2016)', 'GST · Art 279A'],
        [280, 248, '104th (2020)', 'Anglo-Ind. ended'],
        [408, 248, '106th (2023)', '33% Women Res.'],
        [536, 248, '107th (2026)', 'LS 850 · VS 650']
      ].map(([x, y, a, b], i) => `
        <rect x="${x}" y="${y}" width="120" height="40" rx="9" fill="${i === 9 ? 'var(--dg-cream)' : 'var(--dg-card)'}" stroke="${i === 9 ? 'var(--dg-gold)' : 'var(--dg-line-strong)'}" stroke-width="${i === 9 ? '1.5' : '1'}"/>
        <text x="${x + 60}" y="${y + 16}" text-anchor="middle" class="dg-micro-dark">${a}</text>
        <text x="${x + 60}" y="${y + 31}" text-anchor="middle" class="dg-micro">${b}</text>
      `).join('')}
      <text x="340" y="309" text-anchor="middle" class="dg-tiny">Part IVA (Art 51A): 11 Fundamental Duties (USSR · Swaran Singh Comm.) · 10 by 42nd (1976) + 11th (51A(k) education) by 86th (2002).</text>
    </svg>`
  },

  polity_pres_vp: {
    title: 'Union Executive: President, VP, PM–CoM & Attorney General',
    caption: 'Part V Executive (Art 52–78) side-by-side: note how the Electoral College differs between President and Vice-President, plus the 107th Amend & 15th VP.',
    svg: `<svg viewBox="0 0 680 326" class="dg-svg" role="img" aria-label="Union executive President VP PM and Attorney General comparison">
      <rect width="680" height="326" rx="16" fill="var(--dg-bg)"/>
      <text x="24" y="28" class="dg-kicker">PART V · UNION EXECUTIVE (ART 52–78) — COMPARISON MATRIX</text>
      ${[
        [24, 'PRESIDENT', 'Art 52–62, 72', 'var(--dg-cream)', 'var(--dg-gold)', [
          'Min. Age: 35 yrs (LS qual.)',
          'Electors: Elected LS+RS+VS',
          '+ Delhi, Puducherry, J&amp;K*',
          'Term: 5 yrs · Oath: CJI',
          'Remove: Art 61 (⅔ Total)',
          'Veto: Abs · Susp · Pocket',
          'Ord: Art 123 · Pardon: 72'
        ]],
        [240, 'VICE-PRESIDENT', 'Art 63–71', 'var(--dg-blue-soft)', 'var(--dg-blue)', [
          'Min. Age: 35 yrs (RS qual.)',
          'Electors: ALL LS + RS MPs',
          '(incl. Nominated; NO VS!)',
          'Ex-officio RS Chairman',
          'Remove: RS eff. maj. + LS',
          'No veto / pardon powers',
          '15th VP: C.P. Radhakrishnan'
        ]],
        [456, 'PM · CoM · AG', 'Art 74–78', 'var(--dg-soft)', 'var(--dg-green)', [
          'PM: Real executive head',
          'Min. Age: 25 (LS) / 30 (RS)',
          'CoM cap: 15% LS (91st Am.)',
          'Resp.: Collectively to LS',
          'Art 78: PM briefs President',
          'AG (Art 76): 1st Law Officer',
          'AG sits in Parl. · NO vote'
        ]]
      ].map(([x, title, art, bg, col, lines]) => `
        <rect x="${x}" y="42" width="200" height="232" rx="14" fill="${bg}" stroke="${col}" stroke-width="1.4"/>
        <text x="${x + 100}" y="66" text-anchor="middle" class="dg-head-g" style="fill:${col === 'var(--dg-gold)' ? 'var(--dg-gold-ink)' : col}">${title}</text>
        <text x="${x + 100}" y="82" text-anchor="middle" class="dg-micro-dark">${art}</text>
        <line x1="${x + 16}" y1="92" x2="${x + 184}" y2="92" stroke="var(--dg-line-strong)"/>
        ${lines.map((ln, k) => `<text x="${x + 14}" y="${113 + k * 23}" class="dg-tiny">${ln}</text>`).join('')}
      `).join('')}
      <rect x="24" y="286" width="632" height="26" rx="8" fill="var(--dg-card)" stroke="var(--dg-line)"/>
      <text x="340" y="303" text-anchor="middle" class="dg-micro-dark">*107th Amend (12 Dec 2026) adds J&amp;K to Art 54  ·  Disputes of Pres./VP election decided ONLY by Supreme Court (Art 71).</text>
    </svg>`
  },

  polity_motions_state: {
    title: 'Parliament Hours & Motions + Union–State Parallel Structure',
    caption: 'Daily parliamentary timeline and key motions above the mirror structure between Union (Part V) and State (Part VI) governments.',
    svg: `<svg viewBox="0 0 680 318" class="dg-svg" role="img" aria-label="Parliament motions and Union vs State parallel architecture">
      <rect width="680" height="318" rx="16" fill="var(--dg-bg)"/>
      <text x="24" y="28" class="dg-kicker">PARLIAMENT DAY &amp; KEY MOTIONS (LOK SABHA RULES)</text>
      <rect x="24" y="42" width="144" height="58" rx="11" fill="var(--dg-soft)" stroke="var(--dg-green)" stroke-width="1.3"/>
      <text x="96" y="63" text-anchor="middle" class="dg-label-bold">11 AM · Q. Hour</text>
      <text x="96" y="78" text-anchor="middle" class="dg-micro">Starred (Oral) · Unstarred</text>
      <text x="96" y="91" text-anchor="middle" class="dg-micro">(Written) · Short Notice</text>

      <rect x="180" y="42" width="124" height="58" rx="11" fill="var(--dg-cream)" stroke="var(--dg-gold)" stroke-width="1.3"/>
      <text x="242" y="63" text-anchor="middle" class="dg-label-bold">12 PM · Zero Hr</text>
      <text x="242" y="78" text-anchor="middle" class="dg-micro">Indian innovation</text>
      <text x="242" y="91" text-anchor="middle" class="dg-micro">(1962 · Not in Rules)</text>

      <rect x="316" y="42" width="166" height="58" rx="11" fill="var(--dg-pink)" stroke="var(--dg-bad)" stroke-width="1.3"/>
      <text x="399" y="63" text-anchor="middle" class="dg-label-bold">No-Confidence (LS)</text>
      <text x="399" y="78" text-anchor="middle" class="dg-micro">Art 75 · 50 MPs support</text>
      <text x="399" y="91" text-anchor="middle" class="dg-micro">CoM MUST resign if passed</text>

      <rect x="494" y="42" width="162" height="58" rx="11" fill="var(--dg-blue-soft)" stroke="var(--dg-blue)" stroke-width="1.3"/>
      <text x="575" y="63" text-anchor="middle" class="dg-label-bold">Other Key Motions</text>
      <text x="575" y="78" text-anchor="middle" class="dg-micro">Adjournment (50 MPs)</text>
      <text x="575" y="91" text-anchor="middle" class="dg-micro">Censure · Cut Motions (3)</text>

      <line x1="24" y1="120" x2="656" y2="120" stroke="var(--dg-line)" stroke-dasharray="4 4"/>
      <text x="24" y="143" class="dg-kicker">MIRROR ARCHITECTURE · UNION (PART V) vs STATE (PART VI)</text>
      ${[
        [24, 'Union Executive', 'President (Art 52)', 'PM &amp; CoM (74–75)', 'Att. General (76)', 'var(--dg-soft)', 'var(--dg-green)'],
        [239, 'State Executive', 'Governor (Art 153)', 'CM &amp; CoM (163–164)', 'Adv. General (165)', 'var(--dg-cream)', 'var(--dg-gold)'],
        [454, 'Legislatures', 'LS 543 (cap 850*)', 'RS 245 (⅓ every 2y)', 'VS cap 650* · 6 VCs', 'var(--dg-blue-soft)', 'var(--dg-blue)']
      ].map(([x, h, r1, r2, r3, bg, col]) => `
        <rect x="${x}" y="156" width="202" height="114" rx="13" fill="${bg}" stroke="${col}" stroke-width="1.3"/>
        <text x="${x + 101}" y="179" text-anchor="middle" class="dg-head-g" style="fill:${col === 'var(--dg-gold)' ? 'var(--dg-gold-ink)' : col}">${h}</text>
        <text x="${x + 101}" y="203" text-anchor="middle" class="dg-tiny-bold">${r1}</text>
        <text x="${x + 101}" y="226" text-anchor="middle" class="dg-tiny-bold">${r2}</text>
        <text x="${x + 101}" y="249" text-anchor="middle" class="dg-tiny">${r3}</text>
      `).join('')}
      <rect x="24" y="280" width="632" height="26" rx="8" fill="var(--dg-card)" stroke="var(--dg-line)"/>
      <text x="340" y="297" text-anchor="middle" class="dg-micro-dark">6 Bicameral States (KUMBAT): Karnataka · UP · Maharashtra · Bihar · Andhra Pradesh · Telangana  |  *107th Amend (Dec 2026).</text>
    </svg>`
  },

  polity_bodies_acts: {
    title: 'Three Types of Bodies + Historical Acts (1773–1947)',
    caption: 'Distinguish Constitutional, Statutory, and Executive bodies — above the colonial constitutional evolution from Regulating Act 1773 to Independence Act 1947.',
    svg: `<svg viewBox="0 0 680 326" class="dg-svg" role="img" aria-label="Constitutional statutory executive bodies and historical acts timeline">
      <rect width="680" height="326" rx="16" fill="var(--dg-bg)"/>
      <text x="24" y="28" class="dg-kicker">CLASSIFICATION OF BODIES IN INDIA (HIGH-FREQUENCY SSC QUESTION)</text>
      <rect x="24" y="42" width="202" height="122" rx="13" fill="var(--dg-soft)" stroke="var(--dg-green)" stroke-width="1.4"/>
      <text x="125" y="64" text-anchor="middle" class="dg-head-g">CONSTITUTIONAL</text>
      <text x="125" y="80" text-anchor="middle" class="dg-micro">Named in an Article</text>
      <text x="125" y="99" text-anchor="middle" class="dg-tiny">ECI (324) · CAG (148)</text>
      <text x="125" y="116" text-anchor="middle" class="dg-tiny">UPSC/SPSC (315) · AG (76)</text>
      <text x="125" y="133" text-anchor="middle" class="dg-tiny">Finance Comm. (280)</text>
      <text x="125" y="150" text-anchor="middle" class="dg-micro-g">16th FC (2026–31): 41%</text>

      <rect x="239" y="42" width="202" height="122" rx="13" fill="var(--dg-blue-soft)" stroke="var(--dg-blue)" stroke-width="1.4"/>
      <text x="340" y="64" text-anchor="middle" class="dg-head-b">STATUTORY</text>
      <text x="340" y="80" text-anchor="middle" class="dg-micro">By Act of Parliament</text>
      <text x="340" y="99" text-anchor="middle" class="dg-tiny">NHRC (1993) · CVC (2003)</text>
      <text x="340" y="116" text-anchor="middle" class="dg-tiny">Lokpal (2013) · CIC (2005)</text>
      <text x="340" y="133" text-anchor="middle" class="dg-tiny">SEBI (1992) · RBI (1934)</text>
      <text x="340" y="150" text-anchor="middle" class="dg-micro-b">NCW · NCM · UIDAI</text>

      <rect x="454" y="42" width="202" height="122" rx="13" fill="var(--dg-cream)" stroke="var(--dg-gold)" stroke-width="1.4"/>
      <text x="555" y="64" text-anchor="middle" class="dg-head-y">EXECUTIVE</text>
      <text x="555" y="80" text-anchor="middle" class="dg-micro">Cabinet Resolution only</text>
      <text x="555" y="102" text-anchor="middle" class="dg-tiny-bold">NITI Aayog (1 Jan 2015)</text>
      <text x="555" y="120" text-anchor="middle" class="dg-tiny">Replaced Planning Comm.</text>
      <text x="555" y="138" text-anchor="middle" class="dg-tiny">Law Commission (exec.)</text>
      <text x="555" y="154" text-anchor="middle" class="dg-micro-y">Neither Art nor Act!</text>

      <line x1="24" y1="184" x2="656" y2="184" stroke="var(--dg-line)" stroke-dasharray="4 4"/>
      <text x="24" y="207" class="dg-kicker">HISTORICAL ACTS TIMELINE (1773 → 1947)</text>
      <line x1="48" y1="252" x2="632" y2="252" stroke="var(--dg-green)" stroke-width="3" stroke-linecap="round"/>
      ${[
        [56, '1773', 'Regulating', 'GG Bengal · SC Cal'],
        [150, '1833', 'Charter Act', 'GG of India'],
        [244, '1858', 'GOI Act', 'Viceroy · Crown'],
        [338, '1909', 'Morley-Minto', 'Sep. electorate'],
        [432, '1919', 'Mont-Ford', 'Prov. dyarchy'],
        [526, '1935', 'GOI Act', 'Fed. · RBI · PSC'],
        [620, '1947', 'Indep. Act', '2 Dominions']
      ].map(([x, yr, l1, l2], i) => `
        <circle cx="${x}" cy="252" r="8" fill="${i >= 5 ? 'var(--dg-gold)' : 'var(--dg-green)'}" stroke="var(--dg-bg)" stroke-width="2.2"/>
        <text x="${x}" y="233" text-anchor="middle" class="dg-label-bold">${yr}</text>
        <text x="${x}" y="275" text-anchor="middle" class="dg-micro-dark">${l1}</text>
        <text x="${x}" y="290" text-anchor="middle" class="dg-micro">${l2}</text>
      `).join('')}
      <text x="340" y="311" text-anchor="middle" class="dg-tiny">Key trap: Dyarchy in Provinces = 1919 Act · Abolished in Provinces &amp; put at Centre = 1935 Act (Blueprint of Indian Constitution).</text>
    </svg>`
  },

  // ===== ECONOMICS (+3 Diagrams → 100% Chapter Coverage) =====
  econ_intro_sectors: {
    title: 'Economic Systems, Sectors & India’s Planning Evolution',
    caption: 'Compare Capitalist, Mixed, and Socialist models, the three production sectors, and the shift from Five-Year Plans to NITI Aayog and VB–G RAM G.',
    svg: `<svg viewBox="0 0 680 318" class="dg-svg" role="img" aria-label="Economic systems sectors and planning evolution">
      <rect width="680" height="318" rx="16" fill="var(--dg-bg)"/>
      <text x="24" y="28" class="dg-kicker">THREE ECONOMIC SYSTEMS · WHO DECIDES WHAT, HOW &amp; FOR WHOM?</text>
      <rect x="24" y="42" width="202" height="90" rx="12" fill="var(--dg-blue-soft)" stroke="var(--dg-blue)" stroke-width="1.3"/>
      <text x="125" y="64" text-anchor="middle" class="dg-head-b">CAPITALIST</text>
      <text x="125" y="83" text-anchor="middle" class="dg-tiny">Market · Profit motive</text>
      <text x="125" y="100" text-anchor="middle" class="dg-micro">Adam Smith (1776 · Laissez-faire)</text>
      <text x="125" y="117" text-anchor="middle" class="dg-micro-b">e.g., USA · UK</text>

      <rect x="239" y="42" width="202" height="90" rx="12" fill="var(--dg-soft)" stroke="var(--dg-green)" stroke-width="1.6"/>
      <text x="340" y="64" text-anchor="middle" class="dg-head-g">MIXED (INDIA)</text>
      <text x="340" y="83" text-anchor="middle" class="dg-tiny">Public + Private co-exist</text>
      <text x="340" y="100" text-anchor="middle" class="dg-micro">J. M. Keynes (1936)</text>
      <text x="340" y="117" text-anchor="middle" class="dg-micro-g">Growth + Social Welfare</text>

      <rect x="454" y="42" width="202" height="90" rx="12" fill="var(--dg-pink)" stroke="var(--dg-bad)" stroke-width="1.3"/>
      <text x="555" y="64" text-anchor="middle" class="dg-head-r">SOCIALIST</text>
      <text x="555" y="83" text-anchor="middle" class="dg-tiny">State controls resources</text>
      <text x="555" y="100" text-anchor="middle" class="dg-micro">Karl Marx (Central plan)</text>
      <text x="555" y="117" text-anchor="middle" class="dg-micro-r">e.g., Former USSR · Cuba</text>

      <text x="24" y="156" class="dg-kicker">SECTORS OF ECONOMY</text>
      <rect x="24" y="168" width="150" height="44" rx="10" fill="var(--dg-cream)" stroke="var(--dg-gold)"/>
      <text x="99" y="187" text-anchor="middle" class="dg-tiny-bold">Primary (Red-collar)</text>
      <text x="99" y="202" text-anchor="middle" class="dg-micro">Agri · Mining · Fishing</text>

      <rect x="186" y="168" width="150" height="44" rx="10" fill="var(--dg-blue-soft)" stroke="var(--dg-blue)"/>
      <text x="261" y="187" text-anchor="middle" class="dg-tiny-bold">Secondary (Blue)</text>
      <text x="261" y="202" text-anchor="middle" class="dg-micro">Manufacturing · Power</text>

      <rect x="348" y="168" width="150" height="44" rx="10" fill="var(--dg-soft)" stroke="var(--dg-green)"/>
      <text x="423" y="187" text-anchor="middle" class="dg-tiny-bold">Tertiary (White)</text>
      <text x="423" y="202" text-anchor="middle" class="dg-micro">IT · Banking · Largest GDP</text>

      <rect x="510" y="168" width="146" height="44" rx="10" fill="var(--dg-card)" stroke="var(--dg-line-strong)"/>
      <text x="583" y="187" text-anchor="middle" class="dg-tiny-bold">Quaternary / Quin.</text>
      <text x="583" y="202" text-anchor="middle" class="dg-micro">R&amp;D · Gold-collar execs</text>

      <line x1="24" y1="228" x2="656" y2="228" stroke="var(--dg-line)" stroke-dasharray="4 4"/>
      <text x="24" y="249" class="dg-kicker">PLANNING &amp; WELFARE EVOLUTION (1951 → 2026)</text>
      ${[
        [24, 260, '1951–56 · 1st FYP', 'Harrod-Domar (Agri)'],
        [186, 260, '1956–61 · 2nd FYP', 'Mahalanobis (Ind.)'],
        [348, 260, '1 Jan 2015 · NITI', 'Think Tank (no grants)'],
        [510, 260, '1 Jul 2026 · Rural', 'VB–G RAM G · 125 days']
      ].map(([x, y, h, d], i) => `
        <rect x="${x}" y="${y}" width="146" height="42" rx="9" fill="${i >= 2 ? 'var(--dg-soft)' : 'var(--dg-card)'}" stroke="${i >= 2 ? 'var(--dg-green)' : 'var(--dg-line-strong)'}"/>
        <text x="${x + 73}" y="${y + 18}" text-anchor="middle" class="dg-micro-dark">${h}</text>
        <text x="${x + 73}" y="${y + 33}" text-anchor="middle" class="dg-micro">${d}</text>
        ${i < 3 ? `<path d="M${x + 146} ${y + 21}h12" stroke="var(--dg-green)" stroke-width="1.6"/>` : ''}
      `).join('')}
    </svg>`
  },

  econ_budget_inflation: {
    title: 'Union Budget 2026–27, GST 2.0 & Banking Timeline',
    caption: 'Art 112 Budget structure, key deficit equations, GST 2.0 four-slab architecture (22 Sep 2025), and India’s RBI/nationalisation timeline with updated base years.',
    svg: `<svg viewBox="0 0 680 328" class="dg-svg" role="img" aria-label="Union Budget structure GST 2.0 and banking timeline">
      <rect width="680" height="328" rx="16" fill="var(--dg-bg)"/>
      <text x="24" y="28" class="dg-kicker">ANNUAL FINANCIAL STATEMENT (ART 112) · BUDGET 2026–27</text>
      <rect x="24" y="42" width="198" height="106" rx="13" fill="var(--dg-soft)" stroke="var(--dg-green)" stroke-width="1.3"/>
      <text x="123" y="64" text-anchor="middle" class="dg-head-g">REVENUE ACCOUNT</text>
      <text x="123" y="81" text-anchor="middle" class="dg-micro">Recurring · No asset change</text>
      <text x="123" y="102" text-anchor="middle" class="dg-tiny">Receipts: Direct + Indirect Tax</text>
      <text x="123" y="119" text-anchor="middle" class="dg-tiny">Exp.: Interest · Salaries · Sub.</text>
      <text x="123" y="137" text-anchor="middle" class="dg-micro-g">RD = Rev. Exp − Rev. Rec.</text>

      <rect x="236" y="42" width="198" height="106" rx="13" fill="var(--dg-blue-soft)" stroke="var(--dg-blue)" stroke-width="1.3"/>
      <text x="335" y="64" text-anchor="middle" class="dg-head-b">CAPITAL ACCOUNT</text>
      <text x="335" y="81" text-anchor="middle" class="dg-micro">Creates assets / cuts debt</text>
      <text x="335" y="102" text-anchor="middle" class="dg-tiny">Receipts: Loans · Disinvest.</text>
      <text x="335" y="119" text-anchor="middle" class="dg-tiny">Exp.: Roads · Rail · Defence</text>
      <text x="335" y="137" text-anchor="middle" class="dg-micro-b">Borrowing = Fiscal Deficit</text>

      <rect x="448" y="42" width="208" height="106" rx="13" fill="var(--dg-cream)" stroke="var(--dg-gold)" stroke-width="1.4"/>
      <text x="552" y="64" text-anchor="middle" class="dg-head-y">KEY DEFICITS &amp; GST 2.0</text>
      <text x="552" y="85" text-anchor="middle" class="dg-tiny-bold">FD ≈ 4.3% GDP (2026–27)</text>
      <text x="552" y="102" text-anchor="middle" class="dg-tiny">Primary = FD − Interest Paid</text>
      <line x1="464" y1="112" x2="640" y2="112" stroke="var(--dg-line)"/>
      <text x="552" y="129" text-anchor="middle" class="dg-micro-dark">GST 2.0: 0% · 5% · 18% · 40%</text>
      <text x="552" y="142" text-anchor="middle" class="dg-micro">Eff. 22 Sep 2025 (101st Am.)</text>

      <line x1="24" y1="168" x2="656" y2="168" stroke="var(--dg-line)" stroke-dasharray="4 4"/>
      <text x="24" y="191" class="dg-kicker">INDIAN BANKING TIMELINE (RBI ACT 1934 → 2026)</text>
      <line x1="56" y1="234" x2="624" y2="234" stroke="var(--dg-blue)" stroke-width="3" stroke-linecap="round"/>
      ${[
        [68, '1935', 'RBI Born', 'Hilton Young'],
        [176, '1949', 'Nationalised', '1 Jan 1949'],
        [284, '1955', 'SBI Act', 'Ex-Imperial'],
        [392, '1969', '14 Banks', '₹50 cr+ dep.'],
        [500, '1980', '6 Banks', '₹200 cr+ dep.'],
        [608, '2026', '12 PSBs', 'S. Malhotra Gov.']
      ].map(([x, yr, l1, l2], i) => `
        <circle cx="${x}" cy="234" r="8" fill="${i === 5 ? 'var(--dg-gold)' : 'var(--dg-blue)'}" stroke="var(--dg-bg)" stroke-width="2.2"/>
        <text x="${x}" y="216" text-anchor="middle" class="dg-label-bold">${yr}</text>
        <text x="${x}" y="257" text-anchor="middle" class="dg-sub-bold">${l1}</text>
        <text x="${x}" y="272" text-anchor="middle" class="dg-micro">${l2}</text>
      `).join('')}
      <rect x="24" y="286" width="632" height="28" rx="8" fill="var(--dg-card)" stroke="var(--dg-line-strong)"/>
      <text x="340" y="304" text-anchor="middle" class="dg-micro-dark">2026 Base Years:  CPI = 2024 (corrected)   ·   GDP = 2022–23   ·   WPI = 2022–23   ·   IIP = 2022–23   ·   16th FC (2026–31): 41%</text>
    </svg>`
  },

  econ_bop_lpg: {
    title: 'Balance of Payments (BoP), 1991 LPG Reforms & SEBI / Basel III',
    caption: 'Every international transaction balances to zero across Current + Capital/Financial + Forex Reserve accounts. Below: the 1991 LPG reforms and market regulators.',
    svg: `<svg viewBox="0 0 680 318" class="dg-svg" role="img" aria-label="Balance of payments structure and 1991 LPG reforms">
      <rect width="680" height="318" rx="16" fill="var(--dg-bg)"/>
      <text x="24" y="28" class="dg-kicker">BALANCE OF PAYMENTS (BoP) = CURRENT + CAPITAL + FOREX RESERVES ≡ 0</text>
      <rect x="24" y="42" width="212" height="122" rx="13" fill="var(--dg-soft)" stroke="var(--dg-green)" stroke-width="1.4"/>
      <text x="130" y="64" text-anchor="middle" class="dg-head-g">CURRENT A/c</text>
      <text x="130" y="84" text-anchor="middle" class="dg-tiny">Visible: Goods (Trade Bal.)</text>
      <text x="130" y="102" text-anchor="middle" class="dg-tiny">Invisible: IT Services · Tourism</text>
      <text x="130" y="120" text-anchor="middle" class="dg-tiny">Transfers: Remittances (#1!)</text>
      <text x="130" y="138" text-anchor="middle" class="dg-tiny">Income: Interest · Dividends</text>
      <text x="130" y="155" text-anchor="middle" class="dg-micro-g">No debt / asset change</text>

      <rect x="248" y="42" width="212" height="122" rx="13" fill="var(--dg-blue-soft)" stroke="var(--dg-blue)" stroke-width="1.4"/>
      <text x="354" y="64" text-anchor="middle" class="dg-head-b">CAPITAL / FINANCIAL A/c</text>
      <text x="354" y="84" text-anchor="middle" class="dg-tiny">FDI: Long-term (≥10% stake)</text>
      <text x="354" y="102" text-anchor="middle" class="dg-tiny">FPI: Hot money (stocks/bonds)</text>
      <text x="354" y="120" text-anchor="middle" class="dg-tiny">ECB · External Loans</text>
      <text x="354" y="138" text-anchor="middle" class="dg-tiny">NRI Deposits · Banking Cap.</text>
      <text x="354" y="155" text-anchor="middle" class="dg-micro-b">Changes assets / liabilities</text>

      <rect x="472" y="42" width="184" height="122" rx="13" fill="var(--dg-cream)" stroke="var(--dg-gold)" stroke-width="1.4"/>
      <text x="564" y="64" text-anchor="middle" class="dg-head-y">FOREX RESERVES</text>
      <text x="564" y="84" text-anchor="middle" class="dg-tiny">1. Foreign Currency (FCA)</text>
      <text x="564" y="102" text-anchor="middle" class="dg-tiny">2. Gold Reserves</text>
      <text x="564" y="120" text-anchor="middle" class="dg-tiny">3. SDRs (IMF Paper Gold)</text>
      <text x="564" y="138" text-anchor="middle" class="dg-tiny">4. Reserve Tranche (RTP)</text>
      <text x="564" y="155" text-anchor="middle" class="dg-micro-y">Custodian: RBI</text>

      <line x1="24" y1="184" x2="656" y2="184" stroke="var(--dg-line)" stroke-dasharray="4 4"/>
      <text x="24" y="207" class="dg-kicker">1991 LPG REFORMS (PVN RAO · DR. MANMOHAN SINGH) · BASEL III · SEBI</text>
      <rect x="24" y="220" width="198" height="82" rx="12" fill="var(--dg-card)" stroke="var(--dg-green)" stroke-width="1.3"/>
      <text x="123" y="242" text-anchor="middle" class="dg-head-g">L · P · G (1991)</text>
      <text x="123" y="261" text-anchor="middle" class="dg-tiny">L: Ended Licence Raj</text>
      <text x="123" y="276" text-anchor="middle" class="dg-tiny">P: Disinvestment of PSUs</text>
      <text x="123" y="291" text-anchor="middle" class="dg-tiny">G: Lower tariffs · WTO (1995)</text>

      <rect x="236" y="220" width="208" height="82" rx="12" fill="var(--dg-card)" stroke="var(--dg-blue)" stroke-width="1.3"/>
      <text x="340" y="242" text-anchor="middle" class="dg-head-b">BASEL III NORMS</text>
      <text x="340" y="261" text-anchor="middle" class="dg-tiny">Min. CAR (CRAR): 8% (9% India)</text>
      <text x="340" y="276" text-anchor="middle" class="dg-tiny">+2.5% CCB Buffer = 10.5%</text>
      <text x="340" y="291" text-anchor="middle" class="dg-micro">3 Pillars: Capital · Review · Disc.</text>

      <rect x="458" y="220" width="198" height="82" rx="12" fill="var(--dg-card)" stroke="var(--dg-gold)" stroke-width="1.3"/>
      <text x="557" y="242" text-anchor="middle" class="dg-head-y">SEBI (HQ: MUMBAI)</text>
      <text x="557" y="261" text-anchor="middle" class="dg-tiny">Est. 1988 · Stat. Act 1992</text>
      <text x="557" y="276" text-anchor="middle" class="dg-tiny">Regulates Capital Markets</text>
      <text x="557" y="291" text-anchor="middle" class="dg-micro-dark">Chair: Tuhin Kanta Pandey</text>
    </svg>`
  },

  // ===== ANCIENT HISTORY (+2 Diagrams → 100% Chapter Coverage) =====
  hist_post_maurya: {
    title: 'Post-Mauryan India: Native vs Central Asian Dynasties',
    caption: 'Parallel timeline (185 BCE – 250 CE) separating Magadha/Deccan native successors from the four northwest Central Asian waves.',
    svg: `<svg viewBox="0 0 680 306" class="dg-svg" role="img" aria-label="Post-Mauryan native and Central Asian dynasties parallel timeline">
      <rect width="680" height="306" rx="16" fill="var(--dg-bg)"/>
      <text x="24" y="28" class="dg-kicker">TRACK A · NATIVE SUCCESSORS (MAGADHA · KALINGA · DECCAN)</text>
      ${[
        [24, 42, 146, 'Shunga (185 BCE)', 'Pushyamitra · Patanjali', 'var(--dg-soft)', 'var(--dg-green)'],
        [186, 42, 146, 'Kanva (73 BCE)', 'Vasudeva · Short rule', 'var(--dg-card)', 'var(--dg-line-strong)'],
        [348, 42, 146, 'Chedi · Kalinga', 'Kharavela (Hathigumpha)', 'var(--dg-cream)', 'var(--dg-gold)'],
        [510, 42, 146, 'Satavahana', 'Simuka · Gautamiputra', 'var(--dg-blue-soft)', 'var(--dg-blue)']
      ].map(([x, y, w, h, d, bg, col], i) => `
        <rect x="${x}" y="${y}" width="${w}" height="68" rx="12" fill="${bg}" stroke="${col}" stroke-width="1.3"/>
        <text x="${x + w / 2}" y="${y + 25}" text-anchor="middle" class="dg-label-bold">${h}</text>
        <text x="${x + w / 2}" y="${y + 44}" text-anchor="middle" class="dg-micro">${d}</text>
        <text x="${x + w / 2}" y="${y + 58}" text-anchor="middle" class="dg-micro-dark">${i === 2 ? 'Cap: Kalinganagara*' : i === 3 ? 'Cap: Pratishthana' : i === 0 ? 'Bharhut · Sanchi rail' : 'Ended by Satavahana'}</text>
        ${i < 3 ? `<path d="M${x + w} ${y + 34}h16" stroke="var(--dg-line-strong)" stroke-width="1.6"/>` : ''}
      `).join('')}

      <line x1="24" y1="130" x2="656" y2="130" stroke="var(--dg-line)" stroke-dasharray="4 4"/>
      <text x="24" y="153" class="dg-kicker">TRACK B · CENTRAL ASIAN INVASION SEQUENCE (MNEMONIC: I-S-P-K)</text>
      ${[
        [24, 168, 146, '1. Indo-Greeks', 'Menander (Milinda)', '1st Gold Coins · Gandhara'],
        [186, 168, 146, '2. Sakas (Scyth.)', 'Rudradaman I', 'Junagadh (1st Sanskrit)'],
        [348, 168, 146, '3. Parthians', 'Gondophernes', 'St. Thomas visited'],
        [510, 168, 146, '4. Kushanas', 'Kanishka (78 CE)', 'Saka Era · 4th Council']
      ].map(([x, y, w, h, d, note], i) => `
        <rect x="${x}" y="${y}" width="${w}" height="74" rx="12" fill="${i === 3 ? 'var(--dg-cream)' : 'var(--dg-pink)'}" stroke="${i === 3 ? 'var(--dg-gold)' : 'var(--dg-bad)'}" stroke-width="1.4"/>
        <text x="${x + w / 2}" y="${y + 24}" text-anchor="middle" class="dg-label-bold">${h}</text>
        <text x="${x + w / 2}" y="${y + 43}" text-anchor="middle" class="dg-tiny-bold">${d}</text>
        <text x="${x + w / 2}" y="${y + 60}" text-anchor="middle" class="dg-micro">${note}</text>
        ${i < 3 ? `<path d="M${x + w} ${y + 37}h16m-5-4 5 4-5 4" stroke="var(--dg-bad)" stroke-width="1.8" fill="none"/>` : ''}
      `).join('')}

      <rect x="24" y="256" width="632" height="36" rx="10" fill="var(--dg-card)" stroke="var(--dg-line-strong)"/>
      <text x="340" y="272" text-anchor="middle" class="dg-micro-dark">Silk Route + Purest Gold Coins: Kushanas (Mathura &amp; Gandhara art schools)  ·  First ruler to issue gold coins: Indo-Greeks</text>
      <text x="340" y="286" text-anchor="middle" class="dg-micro">*Corrected: Kharavela’s capital was Kalinganagara (Sisupalgarh), not Pataliputra  ·  Satavahanas used lead coins &amp; matronymics.</text>
    </svg>`
  },

  hist_gupta_post: {
    title: 'Gupta Golden Age & Post-Gupta / Deccan Powers (320–973 CE)',
    caption: 'Imperial Gupta succession and cultural zenith above Harshavardhana (North) and the three major Deccan/South contemporaries.',
    svg: `<svg viewBox="0 0 680 318" class="dg-svg" role="img" aria-label="Gupta empire rulers and post-Gupta Deccan powers">
      <rect width="680" height="318" rx="16" fill="var(--dg-bg)"/>
      <text x="24" y="28" class="dg-kicker">GUPTA EMPIRE · GOLDEN AGE (c. 320–550 CE · CAP: PATALIPUTRA)</text>
      <line x1="56" y1="74" x2="624" y2="74" stroke="var(--dg-gold)" stroke-width="3" stroke-linecap="round"/>
      ${[
        [68, 'Srigupta', 'Founder', '~240 CE'],
        [176, 'Chandragupta I', 'Maharajadhiraja', '319 CE Era'],
        [284, 'Samudragupta', 'Prayag Prashasti', 'Napoleon (Smith)'],
        [392, 'Chandragupta II', 'Vikramaditya', '9 Navratnas · Faxian'],
        [500, 'Kumaragupta I', 'Nalanda Univ.', 'Bhilsad insc.'],
        [608, 'Skandagupta', 'Beat Hunas', 'Bhitari pillar']
      ].map(([x, r, l1, l2], i) => `
        <circle cx="${x}" cy="74" r="9" fill="${i === 2 || i === 3 ? 'var(--dg-gold)' : 'var(--dg-green)'}" stroke="var(--dg-bg)" stroke-width="2.4"/>
        <text x="${x}" y="53" text-anchor="middle" class="dg-micro-dark">${r}</text>
        <text x="${x}" y="98" text-anchor="middle" class="dg-tiny-bold">${l1}</text>
        <text x="${x}" y="113" text-anchor="middle" class="dg-micro">${l2}</text>
      `).join('')}
      <rect x="24" y="128" width="632" height="30" rx="8" fill="var(--dg-cream)" stroke="var(--dg-gold)" stroke-width="1"/>
      <text x="340" y="147" text-anchor="middle" class="dg-micro-dark">Key Gems: Kalidasa (Abhijnanashakuntalam) · Aryabhata (0 &amp; π) · Varahamihira · Sushruta/Charaka · Ajanta Caves · Mehrauli Iron Pillar</text>

      <line x1="24" y1="176" x2="656" y2="176" stroke="var(--dg-line)" stroke-dasharray="4 4"/>
      <text x="24" y="199" class="dg-kicker">POST-GUPTA NORTH &amp; DECCAN / SOUTH CONTEMPORARIES (600–973 CE)</text>
      ${[
        [24, 'Harshavardhana', 'Pushyabhuti · North', 'Kannauj · Xuanzang\nBanabhatta (Harshacharita)\nLost Narmada battle', 'var(--dg-soft)', 'var(--dg-green)'],
        [186, 'Badami Chalukyas', 'Karnataka · Vesara', 'Pulakeshin II (Aihole)\nBeat Harsha (618 CE)\nPattadakal (UNESCO)', 'var(--dg-blue-soft)', 'var(--dg-blue)'],
        [348, 'Pallavas', 'Kanchipuram · TN', 'Narasimhavarman I\nMahabalipuram Rathas\nShore Temple (UNESCO)', 'var(--dg-cream)', 'var(--dg-gold)'],
        [510, 'Rashtrakutas', 'Manyakheta · Deccan', 'Dantidurga (founder)\nKrishna I: Ellora Kailasa\nAmoghavarsha (Kaviraj)', 'var(--dg-pink)', 'var(--dg-bad)']
      ].map(([x, h, sub, body, bg, col]) => `
        <rect x="${x}" y="212" width="146" height="92" rx="12" fill="${bg}" stroke="${col}" stroke-width="1.3"/>
        <text x="${x + 73}" y="232" text-anchor="middle" class="dg-label-bold">${h}</text>
        <text x="${x + 73}" y="246" text-anchor="middle" class="dg-micro-dark">${sub}</text>
        ${body.split('\n').map((ln, k) => `<text x="${x + 73}" y="${264 + k * 13}" text-anchor="middle" class="dg-micro">${ln}</text>`).join('')}
      `).join('')}
    </svg>`
  },

  // ===== v5.3.0 DEDICATED CHAPTER DIAGRAMS (+16 → 50 total, 49/49 unique!) =====

  polity_schedules_sources: {
    title: 'All 12 Schedules Grid & Top Borrowed Sources',
    caption: 'Quick visual matrix of the 12 Schedules (originally 8) above the 8 primary constitutional sources — trick: TEARS OF OLD PM.',
    svg: `<svg viewBox="0 0 680 340" class="dg-svg" role="img" aria-label="12 Schedules grid and top borrowed sources">
      <rect width="680" height="340" rx="16" fill="var(--dg-bg)"/>
      <text x="24" y="27" class="dg-kicker">ALL 12 SCHEDULES · MNEMONIC: T-E-A-R-S  O-F  O-L-D  P-M</text>
      ${[
        [24, 40, '1st · T', 'Territories', '28 S + 8 UT', 'var(--dg-soft)', 'var(--dg-green)'],
        [185, 40, '2nd · E', 'Emoluments', 'Salaries', 'var(--dg-soft)', 'var(--dg-green)'],
        [346, 40, '3rd · A', 'Affirmations', 'Oaths (not P/VP/G)', 'var(--dg-soft)', 'var(--dg-green)'],
        [507, 40, '4th · R', 'Rajya Sabha', 'Seat allocation', 'var(--dg-soft)', 'var(--dg-green)'],
        [24, 96, '5th · S', 'Scheduled Areas', '10 States', 'var(--dg-blue-soft)', 'var(--dg-blue)'],
        [185, 96, '6th · O', 'Other Tribal', 'AMTM (4 NE)', 'var(--dg-blue-soft)', 'var(--dg-blue)'],
        [346, 96, '7th · F', 'Federal Lists', '100 · 61 · 52', 'var(--dg-blue-soft)', 'var(--dg-blue)'],
        [507, 96, '8th · O', 'Official Lang.', '22 (orig. 14)', 'var(--dg-blue-soft)', 'var(--dg-blue)'],
        [24, 152, '9th · L', 'Land Reforms', '1st Am. (1951)', 'var(--dg-cream)', 'var(--dg-gold)'],
        [185, 152, '10th · D', 'Defection', '52nd Am. (1985)', 'var(--dg-cream)', 'var(--dg-gold)'],
        [346, 152, '11th · P', 'Panchayats', '73rd · 29 items', 'var(--dg-cream)', 'var(--dg-gold)'],
        [507, 152, '12th · M', 'Municipalities', '74th · 18 items', 'var(--dg-cream)', 'var(--dg-gold)']
      ].map(([x, y, s, t, d, bg, col]) => `
        <rect x="${x}" y="${y}" width="149" height="46" rx="9" fill="${bg}" stroke="${col}" stroke-width="1.2"/>
        <text x="${x + 10}" y="${y + 18}" class="dg-micro-dark">${s}</text>
        <text x="${x + 139}" y="${y + 18}" text-anchor="end" class="dg-micro">${t}</text>
        <text x="${x + 74}" y="${y + 36}" text-anchor="middle" class="dg-tiny-bold">${d}</text>
      `).join('')}
      <line x1="24" y1="214" x2="656" y2="214" stroke="var(--dg-line)" stroke-dasharray="4 4"/>
      <text x="24" y="236" class="dg-kicker">TOP 8 BORROWED SOURCES</text>
      ${[
        [24, 248, 'GOI Act 1935', 'Fed. · Gov · PSC'],
        [185, 248, 'UK', 'Parl. · Writs · CAG'],
        [346, 248, 'USA', 'FR · JR · Pres. Imp.'],
        [507, 248, 'Ireland', 'DPSP · RS nom.'],
        [24, 290, 'Canada', 'Strong Centre'],
        [185, 290, 'Australia', 'Concurrent · Art 108'],
        [346, 290, 'USSR / Germany', 'FD (51A) / Emerg.'],
        [507, 290, 'S. Africa / Japan', 'Art 368 / Art 21']
      ].map(([x, y, c, d]) => `
        <rect x="${x}" y="${y}" width="149" height="35" rx="8" fill="var(--dg-card)" stroke="var(--dg-line-strong)"/>
        <text x="${x + 74}" y="${y + 15}" text-anchor="middle" class="dg-micro-dark">${c}</text>
        <text x="${x + 74}" y="${y + 28}" text-anchor="middle" class="dg-micro">${d}</text>
      `).join('')}
    </svg>`
  },

  polity_fr_overview: {
    title: 'Fundamental Rights Map (Part III · Art 12–35)',
    caption: 'Six Fundamental Rights groups (originally seven before 44th Amend removed Art 31 Property), highlighting the 5 Articles exclusive to citizens.',
    svg: `<svg viewBox="0 0 680 318" class="dg-svg" role="img" aria-label="Six Fundamental Rights overview Articles 12 to 35">
      <rect width="680" height="318" rx="16" fill="var(--dg-bg)"/>
      <text x="24" y="28" class="dg-kicker">MAGNA CARTA OF INDIA · PART III (USA MODEL · JUSTICIABLE)</text>
      <rect x="24" y="42" width="306" height="38" rx="10" fill="var(--dg-card)" stroke="var(--dg-line-strong)"/>
      <text x="177" y="65" text-anchor="middle" class="dg-tiny-bold">Art 12: Definition of “State”</text>
      <rect x="350" y="42" width="306" height="38" rx="10" fill="var(--dg-card)" stroke="var(--dg-line-strong)"/>
      <text x="503" y="65" text-anchor="middle" class="dg-tiny-bold">Art 13: Laws vs FR Void (Judicial Review)</text>

      ${[
        [24, 92, '1. Equality', 'Art 14–18', 'Law eq. · No disc. (15*)\nJobs (16*) · Untouch. (17)\nTitles abolished (18)', 'var(--dg-soft)', 'var(--dg-green)'],
        [239, 92, '2. Freedom', 'Art 19–22', '6 Freedoms (19*)\nConviction (20) · Life (21)\nEdu. (21A) · Arrest (22)', 'var(--dg-blue-soft)', 'var(--dg-blue)'],
        [454, 92, '3. Exploitation', 'Art 23–24', 'No trafficking / begar (23)\nNo child labour &lt;14 yrs\nin factories/mines (24)', 'var(--dg-cream)', 'var(--dg-gold)'],
        [24, 184, '4. Religion', 'Art 25–28', 'Conscience (25) · Manage\naffairs (26) · No relig. tax\n(27) · Instruction (28)', 'var(--dg-cream)', 'var(--dg-gold)'],
        [239, 184, '5. Culture &amp; Edu.', 'Art 29–30', 'Minority lang./script (29*)\nMinority institutions (30*)\n(Art 31 → 300A in 1978)', 'var(--dg-pink)', 'var(--dg-bad)'],
        [454, 184, '6. Remedies', 'Art 32–35', '5 Writs in SC (Art 32)\n“Heart &amp; Soul” — Ambedkar\nArmed forces (33) · Martial (34)', 'var(--dg-soft)', 'var(--dg-green)']
      ].map(([x, y, h, art, body, bg, col]) => `
        <rect x="${x}" y="${y}" width="202" height="80" rx="12" fill="${bg}" stroke="${col}" stroke-width="1.3"/>
        <text x="${x + 12}" y="${y + 21}" class="dg-label-bold">${h}</text>
        <text x="${x + 190}" y="${y + 21}" text-anchor="end" class="dg-micro-dark">${art}</text>
        ${body.split('\n').map((ln, k) => `<text x="${x + 12}" y="${y + 40 + k * 14}" class="dg-micro">${ln}</text>`).join('')}
      `).join('')}

      <rect x="24" y="278" width="632" height="26" rx="8" fill="var(--dg-forest)"/>
      <text x="340" y="295" text-anchor="middle" fill="#ffcf66" font-size="10.5" font-weight="700">* Citizens ONLY: Articles 15, 16, 19, 29, 30   ·   Absolute (never suspended): Art 20 &amp; Art 21</text>
    </svg>`
  },

  polity_pm_com_ag: {
    title: 'PM, Council of Ministers & Attorney General (Art 74–78)',
    caption: 'How real executive authority flows from the nominal President through the PM and 3-tier Council of Ministers (15% cap, 91st Amend) plus India’s first law officer.',
    svg: `<svg viewBox="0 0 680 310" class="dg-svg" role="img" aria-label="Prime Minister Council of Ministers and Attorney General hierarchy">
      <rect width="680" height="310" rx="16" fill="var(--dg-bg)"/>
      <text x="24" y="28" class="dg-kicker">REAL vs NOMINAL EXECUTIVE (PART V · ART 74–78)</text>
      <rect x="24" y="46" width="166" height="68" rx="12" fill="var(--dg-cream)" stroke="var(--dg-gold)" stroke-width="1.4"/>
      <text x="107" y="70" text-anchor="middle" class="dg-head-y">PRESIDENT (De jure)</text>
      <text x="107" y="88" text-anchor="middle" class="dg-micro">Acts on CoM advice (Art 74)</text>
      <text x="107" y="102" text-anchor="middle" class="dg-micro">May return once (44th Am.)</text>

      <path d="M190 80h26m-5-4 5 4-5 4" stroke="var(--dg-green)" stroke-width="2" fill="none"/>
      <rect x="218" y="46" width="214" height="68" rx="12" fill="var(--dg-soft)" stroke="var(--dg-green)" stroke-width="1.6"/>
      <text x="325" y="70" text-anchor="middle" class="dg-head-g">PRIME MINISTER (De facto)</text>
      <text x="325" y="88" text-anchor="middle" class="dg-micro">Art 75: Appointed by Pres.</text>
      <text x="325" y="102" text-anchor="middle" class="dg-micro">Art 78: Channel to President</text>

      <path d="M432 80h26" stroke="var(--dg-blue)" stroke-width="2" stroke-dasharray="4 3"/>
      <rect x="460" y="46" width="196" height="68" rx="12" fill="var(--dg-blue-soft)" stroke="var(--dg-blue)" stroke-width="1.4"/>
      <text x="558" y="70" text-anchor="middle" class="dg-head-b">ATTORNEY GEN. (Art 76)</text>
      <text x="558" y="88" text-anchor="middle" class="dg-micro">1st Law Officer · SC judge qual.</text>
      <text x="558" y="102" text-anchor="middle" class="dg-micro">Speaks in Parl. · NO vote</text>

      <line x1="325" y1="114" x2="325" y2="140" stroke="var(--dg-green)" stroke-width="2"/>
      <rect x="24" y="140" width="632" height="106" rx="14" fill="var(--dg-card)" stroke="var(--dg-line-strong)"/>
      <text x="340" y="162" text-anchor="middle" class="dg-kicker">3-TIER COUNCIL OF MINISTERS · CAP: 15% OF LOK SABHA (91st AMEND, 2003)</text>
      ${[
        [44, 'Cabinet Ministers', 'Inner core · Top ministries\n(Only “Cabinet” in Art 352*)', 'var(--dg-soft)', 'var(--dg-green)'],
        [244, 'Ministers of State', 'Independent charge OR\nattached to Cabinet min.', 'var(--dg-cream)', 'var(--dg-gold)'],
        [444, 'Deputy Ministers', 'Assist Cabinet / MoS\n(no independent charge)', 'var(--dg-blue-soft)', 'var(--dg-blue)']
      ].map(([x, h, d, bg, col]) => `
        <rect x="${x}" y="176" width="192" height="58" rx="10" fill="${bg}" stroke="${col}" stroke-width="1.2"/>
        <text x="${x + 96}" y="196" text-anchor="middle" class="dg-label-bold">${h}</text>
        ${d.split('\n').map((ln, k) => `<text x="${x + 96}" y="${212 + k * 13}" text-anchor="middle" class="dg-micro">${ln}</text>`).join('')}
      `).join('')}

      <rect x="24" y="260" width="632" height="36" rx="10" fill="var(--dg-pink)" stroke="var(--dg-bad)" stroke-width="1"/>
      <text x="340" y="276" text-anchor="middle" class="dg-micro-r">Collective Resp. (Art 75(3)): To LOK SABHA only — swim &amp; sink together!  ·  Individual Resp. (Art 75(2)): Pleasure of President.</text>
      <text x="340" y="290" text-anchor="middle" class="dg-micro">*Word “Cabinet” added once in Art 352 by 44th Amend (1978)  ·  Non-MP minister must get elected within 6 months.</text>
    </svg>`
  },

  polity_budget_stages: {
    title: '6 Budget Stages (PDS DAF), 3 Funds & 3 Cut Motions',
    caption: 'Complete enactment flow of the Annual Financial Statement (Art 112), India’s three constitutional funds, and parliamentary cut motions.',
    svg: `<svg viewBox="0 0 680 326" class="dg-svg" role="img" aria-label="Six stages of budget enactment three funds and cut motions">
      <rect width="680" height="326" rx="16" fill="var(--dg-bg)"/>
      <text x="24" y="28" class="dg-kicker">6 STAGES OF BUDGET ENACTMENT (ART 112) · TRICK: P-D-S  D-A-F</text>
      ${[
        [24, '1 · P', 'Presentation', 'FM in LS'],
        [130, '2 · D', 'Discussion', 'General (no vote)'],
        [236, '3 · S', 'Scrutiny', 'Dept. Comm.'],
        [342, '4 · D', 'Demands', 'Vote (LS only)'],
        [448, '5 · A', 'Appropriation', 'Art 114 (draw)'],
        [554, '6 · F', 'Finance Bill', 'Tax changes']
      ].map(([x, s, h, d], i) => `
        <rect x="${x}" y="42" width="102" height="66" rx="11" fill="${i >= 3 ? 'var(--dg-cream)' : 'var(--dg-soft)'}" stroke="${i >= 3 ? 'var(--dg-gold)' : 'var(--dg-green)'}" stroke-width="1.3"/>
        <text x="${x + 51}" y="62" text-anchor="middle" class="dg-micro-dark">${s}</text>
        <text x="${x + 51}" y="79" text-anchor="middle" class="dg-tiny-bold">${h}</text>
        <text x="${x + 51}" y="95" text-anchor="middle" class="dg-micro">${d}</text>
        ${i < 5 ? `<path d="M${x + 102} 75h4" stroke="var(--dg-green)" stroke-width="1.8"/>` : ''}
      `).join('')}

      <line x1="24" y1="126" x2="656" y2="126" stroke="var(--dg-line)" stroke-dasharray="4 4"/>
      <text x="24" y="149" class="dg-kicker">THREE CONSTITUTIONAL FUNDS OF INDIA</text>
      ${[
        [24, 'Consolidated Fund', 'Art 266(1)', 'All taxes, loans &amp; repayments\nLargest fund · Needs\nAppropriation Act', 'var(--dg-soft)', 'var(--dg-green)'],
        [239, 'Public Account', 'Art 266(2)', 'Govt as trustee (PF, deposits,\nsmall savings) · NO Parl.\napproval needed', 'var(--dg-blue-soft)', 'var(--dg-blue)'],
        [454, 'Contingency Fund', 'Art 267', 'Emergency corpus · Held by\nPresident (Fin. Secretary)\nPost-facto Parl. approval', 'var(--dg-pink)', 'var(--dg-bad)']
      ].map(([x, h, art, b, bg, col]) => `
        <rect x="${x}" y="162" width="202" height="78" rx="12" fill="${bg}" stroke="${col}" stroke-width="1.3"/>
        <text x="${x + 101}" y="182" text-anchor="middle" class="dg-label-bold">${h}</text>
        <text x="${x + 101}" y="196" text-anchor="middle" class="dg-micro-dark">${art}</text>
        ${b.split('\n').map((ln, k) => `<text x="${x + 101}" y="${210 + k * 12}" text-anchor="middle" class="dg-micro">${ln}</text>`).join('')}
      `).join('')}

      <text x="24" y="262" class="dg-kicker">THREE CUT MOTIONS (MOVED DURING DEMANDS FOR GRANTS — LS ONLY)</text>
      <rect x="24" y="272" width="202" height="40" rx="9" fill="var(--dg-card)" stroke="var(--dg-bad)"/>
      <text x="125" y="289" text-anchor="middle" class="dg-tiny-bold">Policy Cut → ₹1</text>
      <text x="125" y="303" text-anchor="middle" class="dg-micro">Disapproves govt policy</text>
      <rect x="239" y="272" width="202" height="40" rx="9" fill="var(--dg-card)" stroke="var(--dg-gold)"/>
      <text x="340" y="289" text-anchor="middle" class="dg-tiny-bold">Economy Cut → Fixed Amt</text>
      <text x="340" y="303" text-anchor="middle" class="dg-micro">Suggests spending savings</text>
      <rect x="454" y="272" width="202" height="40" rx="9" fill="var(--dg-card)" stroke="var(--dg-blue)"/>
      <text x="555" y="289" text-anchor="middle" class="dg-tiny-bold">Token Cut → −₹100</text>
      <text x="555" y="303" text-anchor="middle" class="dg-micro">Raises specific grievance</text>
    </svg>`
  },

  polity_state_gov: {
    title: 'Part VI: State Executive, Legislature & Art 371–371J Map',
    caption: 'Governor, CM & State Legislature (VS cap 650 per 107th Amend, 6 bicameral states) plus the N-A-M-A-A-S-M-A-G-K mnemonic for special state provisions.',
    svg: `<svg viewBox="0 0 680 326" class="dg-svg" role="img" aria-label="Part VI State Executive Legislature and Article 371 special provisions">
      <rect width="680" height="326" rx="16" fill="var(--dg-bg)"/>
      <text x="24" y="28" class="dg-kicker">PART VI · STATE GOVERNMENT ARCHITECTURE (ART 152–213)</text>
      <rect x="24" y="42" width="202" height="114" rx="12" fill="var(--dg-cream)" stroke="var(--dg-gold)" stroke-width="1.4"/>
      <text x="125" y="64" text-anchor="middle" class="dg-head-y">GOVERNOR (Art 153–162)</text>
      <text x="125" y="83" text-anchor="middle" class="dg-micro">Appt: President · Min. 35 yrs</text>
      <text x="125" y="99" text-anchor="middle" class="dg-micro">Oath: HC Chief Justice</text>
      <text x="125" y="115" text-anchor="middle" class="dg-micro">Ord: Art 213 · Pardon: Art 161</text>
      <text x="125" y="131" text-anchor="middle" class="dg-micro">(No death sentence pardon!)</text>
      <text x="125" y="146" text-anchor="middle" class="dg-micro-dark">Reserves bill: Art 200 / 201</text>

      <rect x="239" y="42" width="202" height="114" rx="12" fill="var(--dg-soft)" stroke="var(--dg-green)" stroke-width="1.4"/>
      <text x="340" y="64" text-anchor="middle" class="dg-head-g">CM · CoM · AG (163–167)</text>
      <text x="340" y="83" text-anchor="middle" class="dg-micro">Real head · Resp. to VS</text>
      <text x="340" y="99" text-anchor="middle" class="dg-micro">CoM cap: 15% VS (min. 12)</text>
      <text x="340" y="115" text-anchor="middle" class="dg-micro">Advocate Gen. (Art 165)</text>
      <text x="340" y="131" text-anchor="middle" class="dg-micro">1st Law Officer of State</text>
      <text x="340" y="146" text-anchor="middle" class="dg-micro-dark">No vote in Legislature</text>

      <rect x="454" y="42" width="202" height="114" rx="12" fill="var(--dg-blue-soft)" stroke="var(--dg-blue)" stroke-width="1.4"/>
      <text x="555" y="64" text-anchor="middle" class="dg-head-b">LEGISLATURE (168–212)</text>
      <text x="555" y="83" text-anchor="middle" class="dg-micro">VS: 60–650* (107th Amend)</text>
      <text x="555" y="99" text-anchor="middle" class="dg-micro">Exceptions: GA/AR/SK 30</text>
      <text x="555" y="115" text-anchor="middle" class="dg-micro">Top: UP 403 · WB 294 · MH 288</text>
      <text x="555" y="131" text-anchor="middle" class="dg-micro">VC: 6 States (Art 169 simple)</text>
      <text x="555" y="146" text-anchor="middle" class="dg-micro-dark">UTs w/ VS: DL · PY · J&amp;K</text>

      <line x1="24" y1="172" x2="656" y2="172" stroke="var(--dg-line)" stroke-dasharray="4 4"/>
      <text x="24" y="195" class="dg-kicker">SPECIAL STATE PROVISIONS (ART 371–371J) · MNEMONIC: N-A-M-A-A-S-M-A-G-K</text>
      ${[
        [24, 208, '371', 'MH &amp; GJ'],
        [130, 208, '371-A', 'Nagaland'],
        [236, 208, '371-B', 'Assam'],
        [342, 208, '371-C', 'Manipur'],
        [448, 208, '371-D', 'AP &amp; TG'],
        [554, 208, '371-E', 'AP Univ.'],
        [24, 256, '371-F', 'Sikkim'],
        [130, 256, '371-G', 'Mizoram'],
        [236, 256, '371-H', 'Arunachal'],
        [342, 256, '371-I', 'Goa (30+)'],
        [448, 256, '371-J', 'Karnataka'],
        [554, 256, 'KUMBAT', '6 VCs']
      ].map(([x, y, a, st], i) => `
        <rect x="${x}" y="${y}" width="102" height="40" rx="8" fill="${i === 11 ? 'var(--dg-cream)' : 'var(--dg-card)'}" stroke="${i === 11 ? 'var(--dg-gold)' : 'var(--dg-line-strong)'}"/>
        <text x="${x + 51}" y="${y + 17}" text-anchor="middle" class="dg-micro-dark">${a}</text>
        <text x="${x + 51}" y="${y + 32}" text-anchor="middle" class="dg-micro">${st}</text>
      `).join('')}
      <text x="340" y="313" text-anchor="middle" class="dg-tiny">*107th Amend (12 Dec 2026) raised max Vidhan Sabha strength from 500 → 650 (effective post-delimitation).</text>
    </svg>`
  },

  polity_high_sub_courts: {
    title: 'High Courts (Art 214–226), Subordinate Courts & Lok Adalat',
    caption: 'State-level judicial ladder from District Courts & Gram Nyayalayas up to 25 High Courts, plus the NHRC AAO REST mnemonic for Articles 214–222.',
    svg: `<svg viewBox="0 0 680 318" class="dg-svg" role="img" aria-label="High Courts Articles 214 to 226 and Subordinate Courts">
      <rect width="680" height="318" rx="16" fill="var(--dg-bg)"/>
      <text x="24" y="28" class="dg-kicker">25 HIGH COURTS (ART 214–226) · TRICK: “NHRC AAO REST KARO”</text>
      ${[
        [24, '214', 'H · High Court'],
        [94, '215', 'R · Record Ct'],
        [164, '216', 'C · Constit.'],
        [234, '217', 'A · Appt.'],
        [304, '218', 'A · SC Rules'],
        [374, '219', 'O · Oath (Gov)'],
        [444, '220', 'R · Restrict.'],
        [514, '221', 'S · Salary'],
        [584, '222', 'T · Transfer']
      ].map(([x, art, lbl]) => `
        <rect x="${x}" y="42" width="66" height="54" rx="9" fill="var(--dg-blue-soft)" stroke="var(--dg-blue)" stroke-width="1.2"/>
        <text x="${x + 33}" y="63" text-anchor="middle" class="dg-label-bold">${art}</text>
        <text x="${x + 33}" y="82" text-anchor="middle" class="dg-micro" font-size="8.2">${lbl}</text>
      `).join('')}

      <line x1="24" y1="114" x2="656" y2="114" stroke="var(--dg-line)" stroke-dasharray="4 4"/>
      <text x="24" y="137" class="dg-kicker">WRIT POWER: SUPREME COURT (ART 32) vs HIGH COURT (ART 226)</text>
      <rect x="24" y="148" width="306" height="62" rx="11" fill="var(--dg-soft)" stroke="var(--dg-green)" stroke-width="1.3"/>
      <text x="177" y="169" text-anchor="middle" class="dg-head-g">Supreme Court (Art 32)</text>
      <text x="177" y="186" text-anchor="middle" class="dg-micro">FRs ONLY · Cannot refuse (itself a FR)</text>
      <text x="177" y="200" text-anchor="middle" class="dg-micro">Pan-India territorial reach · Ret. age: 65 yrs</text>

      <rect x="350" y="148" width="306" height="62" rx="11" fill="var(--dg-cream)" stroke="var(--dg-gold)" stroke-width="1.4"/>
      <text x="503" y="169" text-anchor="middle" class="dg-head-y">High Court (Art 226 — Wider!)</text>
      <text x="503" y="186" text-anchor="middle" class="dg-micro">FRs + Ordinary Legal Rights · Discretionary</text>
      <text x="503" y="200" text-anchor="middle" class="dg-micro">State / cause of action · Ret. age: 62 yrs</text>

      <text x="24" y="232" class="dg-kicker">SUBORDINATE &amp; ALTERNATIVE JUSTICE (ART 233–237)</text>
      <rect x="24" y="244" width="202" height="58" rx="11" fill="var(--dg-card)" stroke="var(--dg-line-strong)"/>
      <text x="125" y="264" text-anchor="middle" class="dg-tiny-bold">District / Sessions Judge</text>
      <text x="125" y="279" text-anchor="middle" class="dg-micro">Art 233 · Appt by Governor + HC</text>
      <text x="125" y="293" text-anchor="middle" class="dg-micro">7 yrs advocate (direct entry)</text>

      <rect x="239" y="244" width="202" height="58" rx="11" fill="var(--dg-card)" stroke="var(--dg-line-strong)"/>
      <text x="340" y="264" text-anchor="middle" class="dg-tiny-bold">Lok Adalat (NALSA 1987)</text>
      <text x="340" y="279" text-anchor="middle" class="dg-micro">No court fee · Final binding award</text>
      <text x="340" y="293" text-anchor="middle" class="dg-micro">NO appeal · Art 39A free aid</text>

      <rect x="454" y="244" width="202" height="58" rx="11" fill="var(--dg-card)" stroke="var(--dg-line-strong)"/>
      <text x="555" y="264" text-anchor="middle" class="dg-tiny-bold">Gram Nyayalaya (2008)</text>
      <text x="555" y="279" text-anchor="middle" class="dg-micro">Eff. 2 Oct 2009 · Mobile rural ct</text>
      <text x="555" y="293" text-anchor="middle" class="dg-micro">Head: Nyayadhikari (formal)</text>
    </svg>`
  },

  polity_historical_acts: {
    title: 'British Colonial Acts: Company Rule vs Crown Rule (1773–1947)',
    caption: 'Clear separation between East India Company Rule (1773–1853) and British Crown Rule (1858–1947), spotlighting the classic 1909 vs 1919 vs 1935 exam traps.',
    svg: `<svg viewBox="0 0 680 324" class="dg-svg" role="img" aria-label="Company Rule 1773-1853 versus Crown Rule 1858-1947 acts timeline">
      <rect width="680" height="324" rx="16" fill="var(--dg-bg)"/>
      <text x="24" y="28" class="dg-kicker">PHASE 1 · COMPANY RULE (1773–1853)</text>
      <line x1="56" y1="68" x2="624" y2="68" stroke="var(--dg-green)" stroke-width="3" stroke-linecap="round"/>
      ${[
        [76, '1773', 'Regulating Act', 'GG Bengal (Hastings)\nSC Calcutta (1774)'],
        [208, '1784', 'Pitt’s India Act', 'Board of Control\n(Dual govt system)'],
        [340, '1813', 'Charter Act', 'Trade monopoly ended\n(exc. Tea &amp; China)'],
        [472, '1833', 'Charter Act', 'GG of India (Bentinck)\nAll monopoly ended'],
        [604, '1853', 'Charter Act', 'Open ICS exam\nLegis. ≠ Exec.']
      ].map(([x, yr, h, d]) => `
        <circle cx="${x}" cy="68" r="8" fill="var(--dg-green)" stroke="var(--dg-bg)" stroke-width="2.2"/>
        <text x="${x}" y="50" text-anchor="middle" class="dg-label-bold">${yr}</text>
        <text x="${x}" y="90" text-anchor="middle" class="dg-micro-dark">${h}</text>
        ${d.split('\n').map((ln, k) => `<text x="${x}" y="${104 + k * 12}" text-anchor="middle" class="dg-micro">${ln}</text>`).join('')}
      `).join('')}

      <line x1="24" y1="132" x2="656" y2="132" stroke="var(--dg-line)" stroke-dasharray="4 4"/>
      <text x="24" y="156" class="dg-kicker">PHASE 2 · BRITISH CROWN RULE (1858–1947)</text>
      <line x1="56" y1="196" x2="624" y2="196" stroke="var(--dg-gold)" stroke-width="3" stroke-linecap="round"/>
      ${[
        [76, '1858', 'GOI Act', 'Viceroy (Canning)\nSec. of State'],
        [208, '1909', 'Morley-Minto*', 'Muslim Sep. Elect.\nS.P. Sinha (Exec.)'],
        [340, '1919', 'Montagu-Chelms.', 'Prov. Dyarchy\nBicameralism · PSC'],
        [472, '1935', 'GOI Act', 'Fed. · Centre Dyarchy\nRBI · Fed. Court'],
        [604, '1947', 'Indep. Act', '2 Dominions\n15 Aug 1947']
      ].map(([x, yr, h, d], i) => `
        <circle cx="${x}" cy="196" r="8.5" fill="${i === 3 ? 'var(--dg-blue)' : 'var(--dg-gold)'}" stroke="var(--dg-bg)" stroke-width="2.2"/>
        <text x="${x}" y="178" text-anchor="middle" class="dg-label-bold">${yr}</text>
        <text x="${x}" y="218" text-anchor="middle" class="dg-micro-dark">${h}</text>
        ${d.split('\n').map((ln, k) => `<text x="${x}" y="${232 + k * 12}" text-anchor="middle" class="dg-micro">${ln}</text>`).join('')}
      `).join('')}

      <rect x="24" y="262" width="632" height="46" rx="11" fill="var(--dg-card)" stroke="var(--dg-line-strong)"/>
      <text x="40" y="281" class="dg-tiny-bold">High-Frequency Exam Distinction (1909 vs 1919 vs 1935):</text>
      <text x="40" y="297" class="dg-micro">1909 = Separate electorate for Muslims (Minto)  ·  1919 = Extended to Sikhs, Christians, Anglo-Indians, Europeans  ·  1935 = Blueprint of Constitution.</text>
    </svg>`
  },

  econ_gdp_methods: {
    title: 'Three Methods to Calculate GDP & GVA Chain',
    caption: 'Value-Added (Cotton → Shirt), Income, and Expenditure methods all yield the same GDP identity. Bottom: Real vs Nominal GDP & GDP Deflator.',
    svg: `<svg viewBox="0 0 680 318" class="dg-svg" role="img" aria-label="Three GDP calculation methods and cotton to shirt GVA chain">
      <rect width="680" height="318" rx="16" fill="var(--dg-bg)"/>
      <text x="24" y="28" class="dg-kicker">THREE EQUIVALENT GDP METHODS (BASE YEAR: 2022–23)</text>
      <rect x="24" y="42" width="202" height="86" rx="12" fill="var(--dg-soft)" stroke="var(--dg-green)" stroke-width="1.4"/>
      <text x="125" y="64" text-anchor="middle" class="dg-head-g">1. VALUE ADDED (GVA)</text>
      <text x="125" y="83" text-anchor="middle" class="dg-micro">Σ (Output − Interm. Input)</text>
      <text x="125" y="99" text-anchor="middle" class="dg-micro">Avoids double counting</text>
      <text x="125" y="114" text-anchor="middle" class="dg-micro-g">Adopted by CSO in 2015</text>

      <rect x="239" y="42" width="202" height="86" rx="12" fill="var(--dg-blue-soft)" stroke="var(--dg-blue)" stroke-width="1.4"/>
      <text x="340" y="64" text-anchor="middle" class="dg-head-b">2. INCOME METHOD</text>
      <text x="340" y="83" text-anchor="middle" class="dg-micro">Wages + Rent + Interest + Profit</text>
      <text x="340" y="99" text-anchor="middle" class="dg-micro">CoE + Operating Surplus</text>
      <text x="340" y="114" text-anchor="middle" class="dg-micro-b">+ Mixed Income (self-emp.)</text>

      <rect x="454" y="42" width="202" height="86" rx="12" fill="var(--dg-cream)" stroke="var(--dg-gold)" stroke-width="1.4"/>
      <text x="555" y="64" text-anchor="middle" class="dg-head-y">3. EXPENDITURE</text>
      <text x="555" y="85" text-anchor="middle" class="dg-label-bold">C + I + G + (X − M)</text>
      <text x="555" y="102" text-anchor="middle" class="dg-micro">Household + Inv. + Govt</text>
      <text x="555" y="116" text-anchor="middle" class="dg-micro-dark">+ Net Exports</text>

      <line x1="24" y1="146" x2="656" y2="146" stroke="var(--dg-line)" stroke-dasharray="4 4"/>
      <text x="24" y="169" class="dg-kicker">NO DOUBLE COUNTING · COTTON → SHIRT GVA EXAMPLE</text>
      ${[
        [24, 'Cotton', 'Out ₹100', 'VA: +₹100'],
        [156, 'Yarn', 'Out ₹200', 'VA: +₹100'],
        [288, 'Fabric', 'Out ₹400', 'VA: +₹200'],
        [420, 'Shirt', 'Out ₹800', 'VA: +₹400'],
        [552, 'GDP = ₹800', 'NOT ₹1,500!', 'Σ VA = 800']
      ].map(([x, h, l1, l2], i) => `
        <rect x="${x}" y="182" width="106" height="58" rx="10" fill="${i === 4 ? 'var(--dg-forest)' : 'var(--dg-card)'}" stroke="${i === 4 ? 'var(--dg-gold)' : 'var(--dg-green)'}" stroke-width="1.3"/>
        <text x="${x + 53}" y="201" text-anchor="middle" fill="${i === 4 ? '#ffcf66' : 'var(--dg-ink)'}" font-size="10.5" font-weight="800">${h}</text>
        <text x="${x + 53}" y="216" text-anchor="middle" fill="${i === 4 ? '#fffceb' : 'var(--dg-muted)'}" font-size="9">${l1}</text>
        <text x="${x + 53}" y="231" text-anchor="middle" fill="${i === 4 ? '#8ef5c0' : 'var(--dg-green)'}" font-size="9.5" font-weight="700">${l2}</text>
        ${i < 4 ? `<path d="M${x + 106} 211h26m-5-4 5 4-5 4" stroke="var(--dg-green)" stroke-width="1.8" fill="none"/>` : ''}
      `).join('')}

      <rect x="24" y="256" width="632" height="46" rx="11" fill="var(--dg-card)" stroke="var(--dg-line-strong)"/>
      <text x="340" y="275" text-anchor="middle" class="dg-tiny-bold">Real GDP (Constant Base Prices — inflation adjusted)   vs   Nominal GDP (Current Prices)</text>
      <text x="340" y="292" text-anchor="middle" class="dg-micro">GDP Deflator = (Nominal GDP ÷ Real GDP) × 100   ·   Equal ONLY in the Base Year (2022–23)</text>
    </svg>`
  },

  econ_banking_rbi: {
    title: 'RBI Structure, RRB Ownership (50/35/15) & Coin Mint Marks',
    caption: 'Complete banking institution snapshot: RBI timeline (1926 → 2026), NABARD & RRB ownership shares, and the 4 Indian mint marks below coin years.',
    svg: `<svg viewBox="0 0 680 318" class="dg-svg" role="img" aria-label="RBI timeline RRB ownership split and Indian coin mint marks">
      <rect width="680" height="318" rx="16" fill="var(--dg-bg)"/>
      <text x="24" y="28" class="dg-kicker">RESERVE BANK OF INDIA · “FATHER OF ALL BANKS”</text>
      <line x1="56" y1="70" x2="624" y2="70" stroke="var(--dg-blue)" stroke-width="3" stroke-linecap="round"/>
      ${[
        [68, '1926', 'Hilton Young', 'Recommended'],
        [176, '1934', 'RBI Act', 'Passed'],
        [284, '1935', '1 Apr Ops', 'Calcutta'],
        [392, '1937', 'HQ Moved', 'to Mumbai'],
        [500, '1949', 'Nationalised', '1 Jan 1949'],
        [608, '2026', '26th Gov.', 'S. Malhotra']
      ].map(([x, yr, l1, l2], i) => `
        <circle cx="${x}" cy="70" r="8.5" fill="${i === 5 ? 'var(--dg-gold)' : 'var(--dg-blue)'}" stroke="var(--dg-bg)" stroke-width="2.2"/>
        <text x="${x}" y="51" text-anchor="middle" class="dg-label-bold">${yr}</text>
        <text x="${x}" y="94" text-anchor="middle" class="dg-sub-bold">${l1}</text>
        <text x="${x}" y="109" text-anchor="middle" class="dg-micro">${l2}</text>
      `).join('')}

      <line x1="24" y1="128" x2="656" y2="128" stroke="var(--dg-line)" stroke-dasharray="4 4"/>
      <!-- Left: RRB Ownership Bar -->
      <rect x="24" y="142" width="320" height="156" rx="13" fill="var(--dg-card)" stroke="var(--dg-line-strong)"/>
      <text x="184" y="165" text-anchor="middle" class="dg-kicker">RRB OWNERSHIP SPLIT (NARASIMHAM COMM.)</text>
      <rect x="44" y="182" width="140" height="34" rx="6" fill="var(--dg-forest)"/>
      <text x="114" y="204" text-anchor="middle" fill="#fffceb" font-size="11" font-weight="800">50% Centre</text>
      <rect x="186" y="182" width="98" height="34" rx="6" fill="var(--dg-blue)"/>
      <text x="235" y="204" text-anchor="middle" fill="#fff" font-size="10.5" font-weight="800">35% Sponsor</text>
      <rect x="286" y="182" width="42" height="34" rx="6" fill="var(--dg-gold)"/>
      <text x="307" y="204" text-anchor="middle" fill="#1b1400" font-size="10" font-weight="800">15%</text>
      <text x="307" y="230" text-anchor="middle" class="dg-micro">State</text>
      <line x1="44" y1="242" x2="324" y2="242" stroke="var(--dg-line)"/>
      <text x="184" y="262" text-anchor="middle" class="dg-tiny-bold">NABARD: 12 Jul 1982 · Mumbai</text>
      <text x="184" y="278" text-anchor="middle" class="dg-micro">B. Sivaraman Comm. · Supervises RRBs</text>

      <!-- Right: Mint Marks -->
      <rect x="360" y="142" width="296" height="156" rx="13" fill="var(--dg-card)" stroke="var(--dg-line-strong)"/>
      <text x="508" y="165" text-anchor="middle" class="dg-kicker">COIN MINT MARKS (BELOW YEAR)</text>
      ${[
        [378, 180, '◆', 'Mumbai', 'Diamond'],
        [516, 180, '★', 'Hyderabad', 'Star'],
        [378, 236, '○', 'Kolkata', 'No mark'],
        [516, 236, '●', 'Noida', 'Solid dot']
      ].map(([x, y, sym, city, desc]) => `
        <rect x="${x}" y="${y}" width="124" height="46" rx="9" fill="var(--dg-soft)" stroke="var(--dg-green)" stroke-width="1.1"/>
        <text x="${x + 22}" y="${y + 29}" text-anchor="middle" fill="var(--dg-green)" font-size="16" font-weight="800">${sym}</text>
        <text x="${x + 42}" y="${y + 21}" class="dg-label-bold">${city}</text>
        <text x="${x + 42}" y="${y + 36}" class="dg-micro">${desc}</text>
      `).join('')}
    </svg>`
  },

  econ_poverty_indices: {
    title: 'Poverty Committees, Unemployment Types & SDGs (2030)',
    caption: 'Evolution of India’s poverty line methodology (Lakdawala → Tendulkar → Rangarajan), 4 major unemployment types, and global HDI / SDG milestones.',
    svg: `<svg viewBox="0 0 680 318" class="dg-svg" role="img" aria-label="Poverty committees unemployment types and SDG 2030">
      <rect width="680" height="318" rx="16" fill="var(--dg-bg)"/>
      <text x="24" y="28" class="dg-kicker">INDIA’S POVERTY ESTIMATION COMMITTEES (2011–12 LINES)</text>
      ${[
        [24, 'Lakdawala (1993)', 'Calorie-based · URP\nCPI-IW &amp; CPI-AL\nState-specific lines', 'var(--dg-card)', 'var(--dg-line-strong)'],
        [239, 'Tendulkar (2005/09)', 'MRP · +Health &amp; Edu.\nRural ₹816 · Urban ₹1,000\n21.9% overall BPL', 'var(--dg-cream)', 'var(--dg-gold)'],
        [454, 'Rangarajan (2012/14)', 'MMRP · +Protein &amp; Fat\nRural ₹972 · Urban ₹1,407\n(Not officially adopted)', 'var(--dg-soft)', 'var(--dg-green)']
      ].map(([x, h, b, bg, col], i) => `
        <rect x="${x}" y="42" width="202" height="84" rx="12" fill="${bg}" stroke="${col}" stroke-width="1.4"/>
        <text x="${x + 101}" y="64" text-anchor="middle" class="dg-label-bold">${h}</text>
        ${b.split('\n').map((ln, k) => `<text x="${x + 101}" y="${83 + k * 14}" text-anchor="middle" class="dg-micro">${ln}</text>`).join('')}
        ${i < 2 ? `<path d="M${x + 202} 84h13m-4-4 4 4-4 4" stroke="var(--dg-line-strong)" stroke-width="1.8" fill="none"/>` : ''}
      `).join('')}

      <line x1="24" y1="142" x2="656" y2="142" stroke="var(--dg-line)" stroke-dasharray="4 4"/>
      <text x="24" y="164" class="dg-kicker">KEY TYPES OF UNEMPLOYMENT (FREQUENTLY MATCHED IN SSC)</text>
      ${[
        [24, 'Disguised', 'MP = 0 · Excess farm labour'],
        [185, 'Seasonal', 'Crop / tourism off-season'],
        [346, 'Structural', 'Skill mismatch w/ tech'],
        [507, 'Frictional / Cycl.', 'Job switch / Recession']
      ].map(([x, h, d]) => `
        <rect x="${x}" y="176" width="149" height="48" rx="10" fill="var(--dg-blue-soft)" stroke="var(--dg-blue)" stroke-width="1.2"/>
        <text x="${x + 74}" y="196" text-anchor="middle" class="dg-tiny-bold">${h}</text>
        <text x="${x + 74}" y="212" text-anchor="middle" class="dg-micro">${d}</text>
      `).join('')}

      <rect x="24" y="240" width="306" height="62" rx="11" fill="var(--dg-soft)" stroke="var(--dg-green)" stroke-width="1.3"/>
      <text x="177" y="261" text-anchor="middle" class="dg-head-g">HDI (1990 · UNDP)</text>
      <text x="177" y="278" text-anchor="middle" class="dg-micro">Mahbub ul Haq &amp; Amartya Sen (Nobel 1998)</text>
      <text x="177" y="292" text-anchor="middle" class="dg-micro">Health · Education · Standard of Living (GNI)</text>

      <rect x="350" y="240" width="306" height="62" rx="11" fill="var(--dg-cream)" stroke="var(--dg-gold)" stroke-width="1.3"/>
      <text x="503" y="261" text-anchor="middle" class="dg-head-y">UN SDGs (2016–2030)</text>
      <text x="503" y="278" text-anchor="middle" class="dg-micro">Adopted 2015 (replaced MDGs)</text>
      <text x="503" y="292" text-anchor="middle" class="dg-micro">17 Goals · 169 Targets · Target Year: 2030</text>
    </svg>`
  },

  econ_basel_sebi: {
    title: 'Basel III Capital Stack, SEBI & 1991 LPG Reforms',
    caption: 'Visual breakdown of Basel III minimum capital buffers (India requires 9% CRAR vs 8% global base), SEBI statutory setup, and the 1991 New Economic Policy.',
    svg: `<svg viewBox="0 0 680 318" class="dg-svg" role="img" aria-label="Basel III capital stack SEBI and 1991 LPG reforms">
      <rect width="680" height="318" rx="16" fill="var(--dg-bg)"/>
      <!-- Left: Basel III Capital Stack -->
      <rect x="24" y="22" width="290" height="274" rx="14" fill="var(--dg-card)" stroke="var(--dg-line-strong)"/>
      <text x="169" y="45" text-anchor="middle" class="dg-kicker">BASEL III CAPITAL STACK (% RWA)</text>
      <rect x="52" y="64" width="234" height="44" rx="8" fill="var(--dg-cream)" stroke="var(--dg-gold)" stroke-width="1.3"/>
      <text x="169" y="84" text-anchor="middle" class="dg-tiny-bold">CCB Buffer · 2.5%</text>
      <text x="169" y="99" text-anchor="middle" class="dg-micro">Capital Conservation Buffer</text>

      <rect x="52" y="114" width="234" height="44" rx="8" fill="var(--dg-blue-soft)" stroke="var(--dg-blue)" stroke-width="1.3"/>
      <text x="169" y="134" text-anchor="middle" class="dg-tiny-bold">Tier 2 Capital · 2.0%</text>
      <text x="169" y="149" text-anchor="middle" class="dg-micro">Subordinated debt · Reval. reserves</text>

      <rect x="52" y="164" width="234" height="38" rx="8" fill="var(--dg-pink)" stroke="var(--dg-bad)" stroke-width="1.3"/>
      <text x="169" y="187" text-anchor="middle" class="dg-tiny-bold">AT1 (Tier 1 Add.) · 1.5%</text>

      <rect x="52" y="208" width="234" height="50" rx="8" fill="var(--dg-soft)" stroke="var(--dg-green)" stroke-width="1.5"/>
      <text x="169" y="230" text-anchor="middle" class="dg-label-bold">CET1 Core · 4.5%</text>
      <text x="169" y="246" text-anchor="middle" class="dg-micro">Common Equity (highest quality)</text>

      <text x="169" y="279" text-anchor="middle" class="dg-micro-dark">Global min: 8% (10.5% w/ CCB)  ·  India: 9% (+2.5% = 11.5%)</text>

      <!-- Right Top: SEBI -->
      <rect x="332" y="22" width="324" height="128" rx="14" fill="var(--dg-blue-soft)" stroke="var(--dg-blue)" stroke-width="1.4"/>
      <text x="494" y="46" text-anchor="middle" class="dg-head-b">SEBI · CAPITAL MARKET REGULATOR</text>
      <text x="494" y="68" text-anchor="middle" class="dg-tiny">Est. 1988 (non-stat.) → Statutory: SEBI Act 1992</text>
      <text x="494" y="86" text-anchor="middle" class="dg-tiny">HQ: Mumbai · Protects investors · Regulates NSE/BSE</text>
      <text x="494" y="104" text-anchor="middle" class="dg-tiny">Primary Market (IPO) vs Secondary Market (Trading)</text>
      <rect x="366" y="114" width="256" height="24" rx="12" fill="var(--dg-card)"/>
      <text x="494" y="130" text-anchor="middle" class="dg-micro-dark">Chair (2025–26): Tuhin Kanta Pandey</text>

      <!-- Right Bottom: 1991 LPG -->
      <rect x="332" y="166" width="324" height="130" rx="14" fill="var(--dg-soft)" stroke="var(--dg-green)" stroke-width="1.4"/>
      <text x="494" y="190" text-anchor="middle" class="dg-head-g">1991 LPG REFORMS (BoP CRISIS)</text>
      <text x="494" y="207" text-anchor="middle" class="dg-micro">PM P.V. Narasimha Rao · FM Dr. Manmohan Singh</text>
      <rect x="348" y="218" width="90" height="62" rx="9" fill="var(--dg-card)"/>
      <text x="393" y="238" text-anchor="middle" class="dg-label-bold">L</text>
      <text x="393" y="253" text-anchor="middle" class="dg-micro-dark">Liberalisation</text>
      <text x="393" y="268" text-anchor="middle" class="dg-micro">End Licence Raj</text>
      <rect x="449" y="218" width="90" height="62" rx="9" fill="var(--dg-card)"/>
      <text x="494" y="238" text-anchor="middle" class="dg-label-bold">P</text>
      <text x="494" y="253" text-anchor="middle" class="dg-micro-dark">Privatisation</text>
      <text x="494" y="268" text-anchor="middle" class="dg-micro">Disinvestment</text>
      <rect x="550" y="218" width="90" height="62" rx="9" fill="var(--dg-card)"/>
      <text x="595" y="238" text-anchor="middle" class="dg-label-bold">G</text>
      <text x="595" y="253" text-anchor="middle" class="dg-micro-dark">Globalisation</text>
      <text x="595" y="268" text-anchor="middle" class="dg-micro">Open FDI / Trade</text>
    </svg>`
  },

  econ_planning_fyp: {
    title: 'All 12 Five-Year Plans Roadmap (1951–2017) → NITI Aayog',
    caption: 'Compact timeline of all 12 FYPs with plan holidays, models, and the transition to NITI Aayog (2015) and VB–G RAM G Act (125 days, 1 Jul 2026).',
    svg: `<svg viewBox="0 0 680 326" class="dg-svg" role="img" aria-label="12 Five-Year Plans roadmap to NITI Aayog and VB-G RAM G">
      <rect width="680" height="326" rx="16" fill="var(--dg-bg)"/>
      <text x="24" y="27" class="dg-kicker">PLANNING COMMISSION ERA (1951–2017) · 12 FIVE-YEAR PLANS</text>
      ${[
        [24, 40, '1st · 1951–56', 'Harrod-Domar', 'Agri &amp; Dams'],
        [185, 40, '2nd · 1956–61', 'Mahalanobis', 'Heavy Industry'],
        [346, 40, '3rd · 1961–66', 'Gadgil Yojna', 'Wars &amp; Drought'],
        [507, 40, '4th · 1969–74', 'Gadgil Formula', '14 Banks Nat.'],
        [24, 102, '5th · 1974–78', 'D.P. Dhar', 'Garibi Hatao'],
        [185, 102, '6th · 1980–85', 'NABARD (1982)', 'RLEGP · IRDP'],
        [346, 102, '7th · 1985–90', 'Food &amp; Work', 'Productivity'],
        [507, 102, '8th · 1992–97', 'Rao-Manmohan', 'LPG · Human Dev.'],
        [24, 164, '9th · 1997–02', 'Equity Growth', 'Social Justice'],
        [185, 164, '10th · 2002–07', '8% Target', 'MGNREGA (2006)'],
        [346, 164, '11th · 2007–12', 'Faster &amp; Incl.', '9% → 7.9%'],
        [507, 164, '12th · 2012–17', 'Sustainable', 'Last FYP!']
      ].map(([x, y, h, l1, l2], i) => `
        <rect x="${x}" y="${y}" width="149" height="52" rx="9" fill="${i < 4 ? 'var(--dg-soft)' : i < 8 ? 'var(--dg-blue-soft)' : 'var(--dg-cream)'}" stroke="${i < 4 ? 'var(--dg-green)' : i < 8 ? 'var(--dg-blue)' : 'var(--dg-gold)'}" stroke-width="1.2"/>
        <text x="${x + 74}" y="${y + 18}" text-anchor="middle" class="dg-micro-dark">${h}</text>
        <text x="${x + 74}" y="${y + 33}" text-anchor="middle" class="dg-tiny-bold">${l1}</text>
        <text x="${x + 74}" y="${y + 46}" text-anchor="middle" class="dg-micro">${l2}</text>
      `).join('')}

      <rect x="24" y="226" width="632" height="24" rx="7" fill="var(--dg-pink)" stroke="var(--dg-bad)" stroke-width="1"/>
      <text x="340" y="242" text-anchor="middle" class="dg-micro-r">Gaps: Plan Holiday (1966–69)  ·  Rolling Plan (1978–80, Janata Govt)  ·  Annual Plans (1990–92, BoP Crisis)</text>

      <rect x="24" y="260" width="306" height="48" rx="11" fill="var(--dg-soft)" stroke="var(--dg-green)" stroke-width="1.4"/>
      <text x="177" y="280" text-anchor="middle" class="dg-head-g">NITI Aayog (1 Jan 2015)</text>
      <text x="177" y="296" text-anchor="middle" class="dg-micro">Bottom-up Think Tank · No fund-grant power · Chair: PM</text>

      <rect x="350" y="260" width="306" height="48" rx="11" fill="var(--dg-cream)" stroke="var(--dg-gold)" stroke-width="1.4"/>
      <text x="503" y="280" text-anchor="middle" class="dg-head-y">VB–G RAM G Act (1 Jul 2026)</text>
      <text x="503" y="296" text-anchor="middle" class="dg-micro">Replaced MGNREGA · 125 days/yr rural household</text>
    </svg>`
  },

  hist_vedic_structure: {
    title: 'Vedic Texts Hierarchy & Early vs Later Vedic Shift',
    caption: 'How each of the 4 Vedas divides into 4 layers (Samhita → Upanishads), above the political and social shift from Rigvedic pastoralism to Later Vedic kingdoms.',
    svg: `<svg viewBox="0 0 680 318" class="dg-svg" role="img" aria-label="Vedic literature hierarchy and Early vs Later Vedic shift">
      <rect width="680" height="318" rx="16" fill="var(--dg-bg)"/>
      <text x="24" y="28" class="dg-kicker">FOUR VEDAS · SHRUTI (“HEARD”) · APAURUSHEYA</text>
      ${[
        [24, 'Rigveda', '1028 Hymns · 10 Mand.\nGayatri (3rd) · Purusha (10th)\nPriest: Hotri', 'var(--dg-soft)', 'var(--dg-green)'],
        [185, 'Yajurveda', 'Sacrificial formulas\nShukla &amp; Krishna\nPriest: Adhvaryu', 'var(--dg-cream)', 'var(--dg-gold)'],
        [346, 'Samaveda', 'Origin of Indian music\nMelodies (7 swaras)\nPriest: Udgatri', 'var(--dg-blue-soft)', 'var(--dg-blue)'],
        [507, 'Atharvaveda', 'Magic, spells &amp; healing\nDaily life &amp; Ayurveda\nPriest: Brahma', 'var(--dg-pink)', 'var(--dg-bad)']
      ].map(([x, h, b, bg, col]) => `
        <rect x="${x}" y="42" width="149" height="82" rx="11" fill="${bg}" stroke="${col}" stroke-width="1.3"/>
        <text x="${x + 74}" y="62" text-anchor="middle" class="dg-label-bold">${h}</text>
        ${b.split('\n').map((ln, k) => `<text x="${x + 74}" y="${80 + k * 14}" text-anchor="middle" class="dg-micro">${ln}</text>`).join('')}
      `).join('')}

      <text x="24" y="146" class="dg-kicker">FOUR SUB-DIVISIONS INSIDE EACH VEDA (IN ORDER)</text>
      ${[
        [24, '1. Samhita', 'Hymns &amp; mantras'],
        [185, '2. Brahmanas', 'Rituals &amp; sacrifices'],
        [346, '3. Aranyakas', 'Forest books (hermits)'],
        [507, '4. Upanishads', 'Philosophy (Vedanta)']
      ].map(([x, h, d], i) => `
        <rect x="${x}" y="158" width="149" height="44" rx="9" fill="var(--dg-card)" stroke="var(--dg-line-strong)"/>
        <text x="${x + 74}" y="177" text-anchor="middle" class="dg-tiny-bold">${h}</text>
        <text x="${x + 74}" y="192" text-anchor="middle" class="dg-micro">${d}</text>
        ${i < 3 ? `<path d="M${x + 149} 180h12m-4-3 4 3-4 3" stroke="var(--dg-gold)" stroke-width="1.6" fill="none"/>` : ''}
      `).join('')}

      <line x1="24" y1="216" x2="656" y2="216" stroke="var(--dg-line)" stroke-dasharray="4 4"/>
      <text x="24" y="238" class="dg-kicker">EARLY VEDIC (1500–1000 BCE)  →  LATER VEDIC (1000–600 BCE)</text>
      <rect x="24" y="248" width="306" height="56" rx="11" fill="var(--dg-soft)" stroke="var(--dg-green)" stroke-width="1.2"/>
      <text x="177" y="268" text-anchor="middle" class="dg-tiny-bold">Early Vedic · Rigvedic</text>
      <text x="177" y="283" text-anchor="middle" class="dg-micro">Pastoral (cows) · Indra/Agni/Varuna</text>
      <text x="177" y="296" text-anchor="middle" class="dg-micro">Karma-based Varna · Sabha, Samiti, Vidatha</text>

      <rect x="350" y="248" width="306" height="56" rx="11" fill="var(--dg-cream)" stroke="var(--dg-gold)" stroke-width="1.2"/>
      <text x="503" y="268" text-anchor="middle" class="dg-tiny-bold">Later Vedic · Iron (Shyama Ayas)</text>
      <text x="503" y="283" text-anchor="middle" class="dg-micro">Settled Agri · Prajapati/Vishnu/Rudra</text>
      <text x="503" y="296" text-anchor="middle" class="dg-micro">Birth-based Varna · Ashvamedha/Rajasuya</text>
    </svg>`
  },

  hist_buddhism_stupa: {
    title: 'Annotated Buddhist Stupa Cross-Section & 4 Councils',
    caption: 'Parts of a classical stupa (e.g., Sanchi): Torana, Vedika, Medhi, Pradakshina Patha, Anda, Harmika & Chhatri — above the 4 Buddhist Councils.',
    svg: `<svg viewBox="0 0 680 332" class="dg-svg" role="img" aria-label="Annotated cross section of a Buddhist stupa and four Buddhist councils">
      <rect width="680" height="332" rx="16" fill="var(--dg-bg)"/>
      <text x="24" y="27" class="dg-kicker">ANATOMY OF A BUDDHIST STUPA (e.g., SANCHI STUPA, MP)</text>
      <!-- Ground & Card -->
      <rect x="24" y="38" width="632" height="170" rx="14" fill="var(--dg-card)" stroke="var(--dg-line-strong)"/>
      <line x1="90" y1="186" x2="590" y2="186" stroke="var(--dg-line-strong)" stroke-width="2"/>
      <!-- Pradakshina Patha -->
      <rect x="150" y="176" width="380" height="10" rx="2" fill="var(--dg-blue-soft)" stroke="var(--dg-blue)" stroke-width="1"/>
      <!-- Medhi terrace -->
      <rect x="200" y="154" width="280" height="22" rx="3" fill="var(--dg-cream)" stroke="var(--dg-gold)" stroke-width="1.3"/>
      <!-- Anda dome -->
      <path d="M220 154 A120 82 0 0 1 460 154 Z" fill="var(--dg-soft)" stroke="var(--dg-green)" stroke-width="1.8"/>
      <!-- Harmika -->
      <rect x="318" y="61" width="44" height="14" rx="2" fill="var(--dg-cream)" stroke="var(--dg-gold)" stroke-width="1.3"/>
      <!-- Yashti + 3 Chhatris -->
      <line x1="340" y1="43" x2="340" y2="61" stroke="var(--dg-ink)" stroke-width="2"/>
      <line x1="322" y1="46" x2="358" y2="46" stroke="var(--dg-gold)" stroke-width="3" stroke-linecap="round"/>
      <line x1="326" y1="52" x2="354" y2="52" stroke="var(--dg-gold)" stroke-width="2.5" stroke-linecap="round"/>
      <!-- Vedika railing left/right -->
      <rect x="152" y="148" width="40" height="28" fill="none" stroke="var(--dg-bad)" stroke-width="1.6"/>
      <path d="M162 148v28M172 148v28M182 148v28M152 162h40" stroke="var(--dg-bad)" stroke-width="1"/>
      <!-- Torana Gateway right -->
      <rect x="514" y="116" width="8" height="70" fill="var(--dg-gold)"/>
      <rect x="546" y="116" width="8" height="70" fill="var(--dg-gold)"/>
      <rect x="506" y="118" width="56" height="6" rx="2" fill="var(--dg-forest)"/>
      <rect x="508" y="130" width="52" height="5" rx="2" fill="var(--dg-forest)"/>
      <rect x="510" y="142" width="48" height="5" rx="2" fill="var(--dg-forest)"/>
      <!-- Callouts -->
      <text x="415" y="53" class="dg-micro-dark">← Chhatri (3 umbrellas)</text>
      <text x="415" y="70" class="dg-micro">← Harmika (sacred square box)</text>
      <text x="340" y="122" text-anchor="middle" class="dg-label-bold">ANDA</text>
      <text x="340" y="137" text-anchor="middle" class="dg-micro">(Hemispherical relic dome)</text>
      <text x="340" y="169" text-anchor="middle" class="dg-micro-dark">MEDHI (Elevated circular terrace)</text>
      <text x="42" y="156" class="dg-micro-dark">Vedika</text>
      <text x="42" y="169" class="dg-micro">(Railing)</text>
      <line x1="88" y1="158" x2="148" y2="158" stroke="var(--dg-bad)" stroke-dasharray="3 2"/>
      <text x="572" y="127" class="dg-micro-dark">Torana</text>
      <text x="572" y="140" class="dg-micro">(Gateway)</text>
      <text x="340" y="201" text-anchor="middle" class="dg-micro-b">Pradakshina Patha (Circumambulatory walkway)</text>

      <!-- 4 Councils bar -->
      <text x="24" y="229" class="dg-kicker">FOUR BUDDHIST COUNCILS (CHRONOLOGICAL)</text>
      ${[
        [24, '1st · 483 BCE', 'Rajgriha · Ajatashatru', 'Pres: Mahakasyapa'],
        [185, '2nd · 383 BCE', 'Vaishali · Kalashoka', 'Pres: Sabakami'],
        [346, '3rd · 250 BCE', 'Pataliputra · Ashoka', 'Moggaliputta Tissa'],
        [507, '4th · 72 CE', 'Kundalvana · Kanishka', 'Vasumitra (Hina/Maha)']
      ].map(([x, h, l1, l2], i) => `
        <rect x="${x}" y="241" width="149" height="54" rx="10" fill="${i === 2 ? 'var(--dg-soft)' : i === 3 ? 'var(--dg-cream)' : 'var(--dg-card)'}" stroke="${i === 2 ? 'var(--dg-green)' : i === 3 ? 'var(--dg-gold)' : 'var(--dg-line-strong)'}"/>
        <text x="${x + 74}" y="259" text-anchor="middle" class="dg-micro-dark">${h}</text>
        <text x="${x + 74}" y="274" text-anchor="middle" class="dg-micro">${l1}</text>
        <text x="${x + 74}" y="287" text-anchor="middle" class="dg-micro">${l2}</text>
      `).join('')}
      <text x="340" y="315" text-anchor="middle" class="dg-tiny">Sanchi: Ashoka (brick) → Shungas (stone/vedika) → Satavahanas (4 cardinal toranas)  ·  Jain Councils: 1st Pataliputra · 2nd Vallabhi.</text>
    </svg>`
  },

  hist_deccan_post_gupta: {
    title: 'Post-Gupta & Deccan Powers Schematic Map (600–973 CE)',
    caption: 'Spatial map placing Harshavardhana (North), Vakatakas/Maitrakas, Badami Chalukyas, Rashtrakutas, Pallavas, and Eastern Chalukyas across peninsular India.',
    svg: `<svg viewBox="0 0 680 314" class="dg-svg" role="img" aria-label="Post-Gupta and Deccan kingdoms schematic map">
      <rect width="680" height="314" rx="16" fill="var(--dg-bg)"/>
      <text x="24" y="28" class="dg-kicker">REGIONAL KINGDOMS AFTER THE GUPTAS (SCHEMATIC MAP)</text>
      <!-- Stylized India Outline -->
      <path d="M180 62 L390 66 L435 128 L385 186 L345 276 Q320 296 296 276 L246 196 L186 150 L132 132 Z" fill="var(--dg-card)" stroke="var(--dg-line-strong)" stroke-width="1.8"/>
      <!-- Narmada divider -->
      <line x1="186" y1="150" x2="388" y2="150" stroke="var(--dg-blue)" stroke-width="2" stroke-dasharray="5 3"/>
      <text x="292" y="144" text-anchor="middle" class="dg-micro-b">Narmada R. (Harsha vs Pulakeshin II, 618 CE)</text>

      <!-- North: Pushyabhuti -->
      <circle cx="285" cy="96" r="24" fill="var(--dg-soft)" stroke="var(--dg-green)" stroke-width="1.6"/>
      <text x="285" y="94" text-anchor="middle" class="dg-tiny-bold">Harsha</text>
      <text x="285" y="106" text-anchor="middle" class="dg-micro">Kannauj</text>
      <text x="462" y="78" class="dg-label-bold">Pushyabhuti (606–647 CE)</text>
      <text x="462" y="93" class="dg-micro">Thanesar → Kannauj · Xuanzang</text>
      <text x="462" y="106" class="dg-micro">Banabhatta: Harshacharita</text>

      <!-- West Deccan: Rashtrakuta -->
      <circle cx="255" cy="186" r="21" fill="var(--dg-pink)" stroke="var(--dg-bad)" stroke-width="1.5"/>
      <text x="255" y="185" text-anchor="middle" class="dg-micro-dark">Rashtr.</text>
      <text x="255" y="197" text-anchor="middle" class="dg-micro">Ellora</text>
      <text x="34" y="182" class="dg-label-bold">Rashtrakutas</text>
      <text x="34" y="196" class="dg-micro">Cap: Manyakheta</text>
      <text x="34" y="209" class="dg-micro">Krishna I: Kailasa Temple</text>

      <!-- Karnataka: Badami Chalukya -->
      <circle cx="280" cy="230" r="20" fill="var(--dg-blue-soft)" stroke="var(--dg-blue)" stroke-width="1.5"/>
      <text x="280" y="229" text-anchor="middle" class="dg-micro-dark">Chaluk.</text>
      <text x="280" y="241" text-anchor="middle" class="dg-micro">Badami</text>
      <text x="34" y="240" class="dg-label-bold">Badami Chalukyas</text>
      <text x="34" y="254" class="dg-micro">Aihole insc. (Ravikirti)</text>
      <text x="34" y="267" class="dg-micro">Pattadakal (UNESCO · Vesara)</text>

      <!-- Pallavas SE -->
      <circle cx="348" cy="236" r="20" fill="var(--dg-cream)" stroke="var(--dg-gold)" stroke-width="1.5"/>
      <text x="348" y="235" text-anchor="middle" class="dg-micro-dark">Pallava</text>
      <text x="348" y="247" text-anchor="middle" class="dg-micro">Kanchi</text>
      <text x="462" y="228" class="dg-label-bold">Pallavas (Kanchipuram)</text>
      <text x="462" y="243" class="dg-micro">Narasimhavarman I (Vatapikonda)</text>
      <text x="462" y="256" class="dg-micro">Mahabalipuram Rathas · Shore</text>

      <!-- Vengi / Ikshvaku East -->
      <text x="462" y="158" class="dg-label-bold">Eastern Deccan / East</text>
      <text x="462" y="173" class="dg-micro">Ikshvakus (Vijayapuri / Nagarjunakonda)</text>
      <text x="462" y="186" class="dg-micro">Eastern Chalukyas (Vengi)</text>

      <!-- West Gujarat Maitraka -->
      <text x="34" y="96" class="dg-label-bold">Maitrakas (Valabhi)</text>
      <text x="34" y="110" class="dg-micro">Gujarat · 2nd Jain Council</text>
      <text x="34" y="123" class="dg-micro">Important learning centre</text>
    </svg>`
  },

  hist_chola_tripartite: {
    title: 'Imperial Chola Admin Pyramid & Great Living Temples',
    caption: 'Decentralised Chola hierarchy (Uttiramerur Kudavolai ballot elections), Tripartite Struggle over Kannauj, and the 3 UNESCO Great Living Chola Temples.',
    svg: `<svg viewBox="0 0 680 318" class="dg-svg" role="img" aria-label="Imperial Chola administration pyramid and UNESCO temples">
      <rect width="680" height="318" rx="16" fill="var(--dg-bg)"/>
      <text x="24" y="28" class="dg-kicker">IMPERIAL CHOLA ADMINISTRATION PYRAMID (9th–13th c. CE)</text>
      <!-- Pyramid tiers -->
      <polygon points="184,48 258,84 110,84" fill="var(--dg-forest)"/>
      <text x="184" y="76" text-anchor="middle" fill="#ffcf66" font-size="9.5" font-weight="800">KING</text>
      <polygon points="104,90 264,90 288,126 80,126" fill="var(--dg-cream)" stroke="var(--dg-gold)"/>
      <text x="184" y="112" text-anchor="middle" class="dg-tiny-bold">Mandalam (Province)</text>
      <polygon points="74,132 294,132 316,168 52,168" fill="var(--dg-blue-soft)" stroke="var(--dg-blue)"/>
      <text x="184" y="154" text-anchor="middle" class="dg-tiny-bold">Valanadu (Division)</text>
      <polygon points="46,174 322,174 342,210 26,210" fill="var(--dg-soft)" stroke="var(--dg-green)"/>
      <text x="184" y="196" text-anchor="middle" class="dg-tiny-bold">Nadu (District · Assembly: Nattar)</text>
      <rect x="24" y="216" width="320" height="40" rx="9" fill="var(--dg-card)" stroke="var(--dg-line-strong)"/>
      <text x="184" y="233" text-anchor="middle" class="dg-micro-dark">Village: Ur (non-Brahmin) · Sabha (Brahmin) · Nagaram (Trade)</text>
      <text x="184" y="247" text-anchor="middle" class="dg-micro">Uttiramerur Insc. · Kudavolai lottery · 3-yr term</text>

      <!-- Right: Temples & Rulers -->
      <rect x="364" y="42" width="292" height="122" rx="13" fill="var(--dg-cream)" stroke="var(--dg-gold)" stroke-width="1.4"/>
      <text x="510" y="64" text-anchor="middle" class="dg-head-y">GREAT LIVING CHOLA TEMPLES</text>
      <text x="510" y="80" text-anchor="middle" class="dg-micro">UNESCO (1987 · extended 2004)</text>
      <text x="510" y="100" text-anchor="middle" class="dg-tiny-bold">1. Brihadisvara, Thanjavur (Rajaraja I)</text>
      <text x="510" y="118" text-anchor="middle" class="dg-tiny-bold">2. Gangaikonda Cholapuram (Rajendra I)</text>
      <text x="510" y="136" text-anchor="middle" class="dg-tiny-bold">3. Airavatesvara, Darasuram (Rajaraja II)</text>
      <text x="510" y="153" text-anchor="middle" class="dg-micro">Bronze Nataraja (Ananda Tandava)</text>

      <rect x="364" y="176" width="292" height="80" rx="13" fill="var(--dg-blue-soft)" stroke="var(--dg-blue)" stroke-width="1.3"/>
      <text x="510" y="198" text-anchor="middle" class="dg-head-b">TRIPARTITE &amp; LAND GRANTS</text>
      <text x="510" y="216" text-anchor="middle" class="dg-micro">Kannauj: Palas · Pratiharas · Rashtrakutas</text>
      <text x="510" y="232" text-anchor="middle" class="dg-micro">Brahmadeya (Brahmin) · Devadana (Temple)</text>
      <text x="510" y="246" text-anchor="middle" class="dg-micro">Vellanvagi (Peasant) · Shalabhoga (School)</text>

      <rect x="24" y="268" width="632" height="34" rx="9" fill="var(--dg-card)" stroke="var(--dg-line-strong)"/>
      <text x="340" y="289" text-anchor="middle" class="dg-micro-dark">Parantaka I = “Maduraikonda” (corr. p.118!)  ·  Taxes: Vetti (forced labour) &amp; Kadamai (land revenue)  ·  Pala Univs: Odantapuri · Vikramashila · Somapura</text>
    </svg>`
  },

  // ===== v5.4.0 POLITY IN-PAGE VISUAL DIAGRAMS (+9 → 59 total) =====

  pg_p12_three_tier: {
    title: 'Three-Tier Federal Government in India (PDF p.12)',
    caption: 'Federalism with a unitary bias (borrowed from Canada): states and local bodies derive authority directly from the Constitution.',
    svg: `<svg viewBox="0 0 680 182" class="dg-svg" role="img" aria-label="Three tier government structure in India">
      <rect width="680" height="182" rx="16" fill="var(--dg-bg)"/>
      <rect x="210" y="16" width="260" height="32" rx="16" fill="var(--dg-forest)"/>
      <text x="340" y="37" text-anchor="middle" fill="#ffcf66" font-size="11" font-weight="800">THREE-TIER GOVERNMENT IN INDIA</text>
      <path d="M340 48v18M124 66h432M124 66v16M340 66v16M556 66v16" stroke="var(--dg-line-strong)" stroke-width="2" fill="none"/>
      <rect x="28" y="82" width="192" height="80" rx="12" fill="var(--dg-soft)" stroke="var(--dg-green)" stroke-width="1.4"/>
      <text x="124" y="108" text-anchor="middle" class="dg-head-g">1. UNION / CENTRE</text>
      <text x="124" y="128" text-anchor="middle" class="dg-tiny-bold">Parliament &amp; Union Exec.</text>
      <text x="124" y="145" text-anchor="middle" class="dg-micro">Part V · Strong Centre (Canada)</text>
      <rect x="244" y="82" width="192" height="80" rx="12" fill="var(--dg-cream)" stroke="var(--dg-gold)" stroke-width="1.4"/>
      <text x="340" y="108" text-anchor="middle" class="dg-head-y">2. STATES (28)</text>
      <text x="340" y="128" text-anchor="middle" class="dg-tiny-bold">State Legis. &amp; State Exec.</text>
      <text x="340" y="145" text-anchor="middle" class="dg-micro">Part VI · Autonomous sphere</text>
      <rect x="460" y="82" width="192" height="80" rx="12" fill="var(--dg-blue-soft)" stroke="var(--dg-blue)" stroke-width="1.4"/>
      <text x="556" y="108" text-anchor="middle" class="dg-head-b">3. LOCAL BODIES</text>
      <text x="556" y="128" text-anchor="middle" class="dg-tiny-bold">Panchayat &amp; Nagar Nigam</text>
      <text x="556" y="145" text-anchor="middle" class="dg-micro">Parts IX &amp; IX-A (73rd / 74th)</text>
    </svg>`
  },

  pg_p32_state_order: {
    title: 'Chronological Order of State Formation (PDF p.32)',
    caption: 'Trick: AAM GUNAH HAI MAIM TUSSI GAO AUR MOJ LO (1956–1987). Note: 1st November is Formation Day of 7 States (PB, HR, MP, CG, KA, KL, AP) & 2 UTs (Lakshadweep, Puducherry).',
    svg: `<svg viewBox="0 0 680 302" class="dg-svg" role="img" aria-label="13 states chronological formation order mnemonic diagram">
      <rect width="680" height="302" rx="16" fill="var(--dg-bg)"/>
      <text x="340" y="25" text-anchor="middle" class="dg-kicker">TRICK: AAM GUNAH HAI MAIM TUSSI GAO AUR MOJ LO</text>
      ${[
        [20, 40, 102, '1 · Aa', 'Andhra Pr.', '1 Nov 1956', 'var(--dg-soft)', 'var(--dg-green)'],
        [128, 40, 102, '2 · M', 'Maharashtra', '1 May 1960', 'var(--dg-cream)', 'var(--dg-gold)'],
        [236, 40, 102, '3 · Gu', 'Gujarat', '1 May 1960', 'var(--dg-blue-soft)', 'var(--dg-blue)'],
        [344, 40, 102, '4 · Na', 'Nagaland', '1963', 'var(--dg-pink)', 'var(--dg-bad)'],
        [452, 40, 102, '5 · H', 'Haryana', '1966 (CHD UT)', 'var(--dg-soft)', 'var(--dg-green)'],
        [560, 40, 100, '6 · Hai', 'Himachal Pr.', '1971', 'var(--dg-cream)', 'var(--dg-gold)'],
        [20, 114, 86, '7 · Mai', 'Meghalaya', '21 Jan 1972', 'var(--dg-blue-soft)', 'var(--dg-blue)'],
        [112, 114, 86, '8 · M', 'Manipur', '21 Jan 1972', 'var(--dg-soft)', 'var(--dg-green)'],
        [204, 114, 86, '9 · Tu', 'Tripura', '21 Jan 1972', 'var(--dg-cream)', 'var(--dg-gold)'],
        [296, 114, 86, '10 · SSi', 'Sikkim', '16 May 1975', 'var(--dg-pink)', 'var(--dg-bad)'],
        [388, 114, 86, '11 · Gao', 'Goa (56th)', '30 May 1987', 'var(--dg-cream)', 'var(--dg-gold)'],
        [480, 114, 88, '12 · Aur', 'Arunachal', '20 Feb 1987', 'var(--dg-blue-soft)', 'var(--dg-blue)'],
        [574, 114, 86, '13 · Moj Lo', 'Mizoram', '20 Feb 1987', 'var(--dg-soft)', 'var(--dg-green)']
      ].map(([x, y, w, cue, st, dt, bg, col]) => `
        <rect x="${x}" y="${y}" width="${w}" height="62" rx="10" fill="${bg}" stroke="${col}" stroke-width="1.2"/>
        <text x="${x + w / 2}" y="${y + 18}" text-anchor="middle" class="dg-micro-dark">${cue}</text>
        <text x="${x + w / 2}" y="${y + 36}" text-anchor="middle" class="dg-tiny-bold">${st}</text>
        <text x="${x + w / 2}" y="${y + 52}" text-anchor="middle" class="dg-micro">${dt}</text>
      `).join('')}
      <rect x="20" y="192" width="640" height="36" rx="10" fill="var(--dg-card)" stroke="var(--dg-line-strong)"/>
      <text x="340" y="214" text-anchor="middle" class="dg-micro-dark">2000 Trio: Chhattisgarh (1 Nov) · Uttarakhand (9 Nov) · Jharkhand (15 Nov)   |   2014: Telangana (2 Jun 2014)</text>
      <rect x="20" y="240" width="640" height="46" rx="11" fill="var(--dg-forest)"/>
      <text x="340" y="260" text-anchor="middle" fill="#ffcf66" font-size="10.5" font-weight="800">1st NOVEMBER — FORMATION DAY OF 7 STATES &amp; 2 UTs</text>
      <text x="340" y="276" text-anchor="middle" fill="#fffceb" font-size="9.5">1956: AP · KA · KL · MP · Lakshadweep   ·   1966: Haryana · Punjab   ·   2000: Chhattisgarh   ·   1954: Puducherry</text>
    </svg>`
  },

  pg_p60_art26: {
    title: 'Article 26 — Four Rights of Religious Denominations (PDF p.60)',
    caption: 'Every religious denomination (or section thereof) holds four collective rights under Article 26, subject to public order, morality, and health.',
    svg: `<svg viewBox="0 0 680 184" class="dg-svg" role="img" aria-label="Article 26 four clauses diagram">
      <rect width="680" height="184" rx="16" fill="var(--dg-bg)"/>
      <rect x="176" y="16" width="328" height="32" rx="16" fill="var(--dg-forest)"/>
      <text x="340" y="37" text-anchor="middle" fill="#ffcf66" font-size="10.5" font-weight="800">ARTICLE 26 · MANAGE RELIGIOUS AFFAIRS</text>
      <path d="M340 48v16M98 64h484M98 64v14M259 64v14M421 64v14M582 64v14" stroke="var(--dg-line-strong)" stroke-width="2" fill="none"/>
      ${[
        [24, '(a)', 'Establish &amp; maintain\nreligious &amp; charitable\ninstitutions', 'var(--dg-soft)', 'var(--dg-green)'],
        [185, '(b)', 'Manage its own\naffairs in matters\nof religion (ERP)', 'var(--dg-cream)', 'var(--dg-gold)'],
        [346, '(c)', 'Own &amp; acquire\nmovable and\nimmovable property', 'var(--dg-blue-soft)', 'var(--dg-blue)'],
        [507, '(d)', 'Administer such\nproperty in accord\nwith law', 'var(--dg-pink)', 'var(--dg-bad)']
      ].map(([x, code, txt, bg, col]) => `
        <rect x="${x}" y="78" width="149" height="86" rx="12" fill="${bg}" stroke="${col}" stroke-width="1.3"/>
        <text x="${x + 74}" y="100" text-anchor="middle" class="dg-label-bold">${code}</text>
        ${txt.split('\n').map((ln, k) => `<text x="${x + 74}" y="${120 + k * 15}" text-anchor="middle" class="dg-micro">${ln}</text>`).join('')}
      `).join('')}
    </svg>`
  },

  pg_p163_pri_3tier: {
    title: 'Three-Tier Panchayati Raj System (PDF p.163)',
    caption: 'Balwant Rai Mehta 3-tier structure implemented by the 73rd Amendment Act (1992): Gram Panchayat → Panchayat Samiti → Zila Parishad.',
    svg: `<svg viewBox="0 0 680 236" class="dg-svg" role="img" aria-label="Three tier Panchayati Raj flowchart">
      <rect width="680" height="236" rx="16" fill="var(--dg-bg)"/>
      <rect x="240" y="16" width="200" height="32" rx="16" fill="var(--dg-forest)"/>
      <text x="340" y="37" text-anchor="middle" fill="#ffcf66" font-size="11" font-weight="800">3-TIER PANCHAYATI RAJ</text>
      <path d="M340 48v16M134 64h412M134 64v16M340 64v16M546 64v16" stroke="var(--dg-line-strong)" stroke-width="2" fill="none"/>

      <rect x="28" y="80" width="212" height="46" rx="11" fill="var(--dg-soft)" stroke="var(--dg-green)" stroke-width="1.4"/>
      <text x="134" y="99" text-anchor="middle" class="dg-micro-dark">VILLAGE LEVEL</text>
      <text x="134" y="116" text-anchor="middle" class="dg-tiny-bold">Gram Panchayat</text>

      <rect x="256" y="80" width="168" height="46" rx="11" fill="var(--dg-cream)" stroke="var(--dg-gold)" stroke-width="1.4"/>
      <text x="340" y="99" text-anchor="middle" class="dg-micro-dark">BLOCK (INTERMEDIATE)</text>
      <text x="340" y="116" text-anchor="middle" class="dg-tiny-bold">Panchayat Samiti</text>

      <rect x="440" y="80" width="212" height="46" rx="11" fill="var(--dg-blue-soft)" stroke="var(--dg-blue)" stroke-width="1.4"/>
      <text x="546" y="99" text-anchor="middle" class="dg-micro-dark">DISTRICT LEVEL</text>
      <text x="546" y="116" text-anchor="middle" class="dg-tiny-bold">Zila Parishad</text>

      <path d="M134 126v18M68 144h184M68 144v14M160 144v14M252 144v14" stroke="var(--dg-green)" stroke-width="1.8" fill="none"/>
      <rect x="24" y="158" width="88" height="40" rx="8" fill="var(--dg-card)" stroke="var(--dg-green)"/>
      <text x="68" y="182" text-anchor="middle" class="dg-micro-dark">Gram Sabha</text>
      <rect x="116" y="158" width="88" height="40" rx="8" fill="var(--dg-card)" stroke="var(--dg-green)"/>
      <text x="160" y="176" text-anchor="middle" class="dg-micro-dark">Gram</text>
      <text x="160" y="189" text-anchor="middle" class="dg-micro-dark">Panchayat</text>
      <rect x="208" y="158" width="88" height="40" rx="8" fill="var(--dg-card)" stroke="var(--dg-green)"/>
      <text x="252" y="176" text-anchor="middle" class="dg-micro-dark">Nyaya</text>
      <text x="252" y="189" text-anchor="middle" class="dg-micro-dark">Panchayat</text>

      <rect x="316" y="158" width="336" height="40" rx="8" fill="var(--dg-card)" stroke="var(--dg-line-strong)"/>
      <text x="484" y="175" text-anchor="middle" class="dg-micro-dark">Chairpersons: Village = per State law · Block &amp; District = Indirect</text>
      <text x="484" y="189" text-anchor="middle" class="dg-micro">Art 243D: SC/ST prop. to pop. · ≥ ⅓rd Women reservation</text>
      <text x="340" y="220" text-anchor="middle" class="dg-micro">Note: Intermediate tier optional in states with population ≤ 20 lakh (Art 243B).</text>
    </svg>`
  },

  pg_p164_243e_example: {
    title: 'Article 243E — Premature Dissolution Rule Example (PDF p.164)',
    caption: 'A Panchayat serves a 5-year term; if dissolved early by the State Government, election is mandatory within 6 months ONLY when >6 months remain.',
    svg: `<svg viewBox="0 0 680 212" class="dg-svg" role="img" aria-label="Article 243E Panchayat premature dissolution 6-month timeline example">
      <rect width="680" height="212" rx="16" fill="var(--dg-bg)"/>
      <line x1="60" y1="36" x2="620" y2="36" stroke="var(--dg-green)" stroke-width="3"/>
      <circle cx="60" cy="36" r="7" fill="var(--dg-gold)"/>
      <circle cx="620" cy="36" r="7" fill="var(--dg-gold)"/>
      <text x="60" y="22" text-anchor="middle" class="dg-tiny-bold">1 Jan 2020</text>
      <text x="620" y="22" text-anchor="middle" class="dg-tiny-bold">1 Jan 2025 (5-yr end)</text>

      <!-- Case 1: <6 months -->
      <path d="M90 36v38h36" stroke="var(--dg-bad)" stroke-width="1.8" fill="none"/>
      <rect x="128" y="54" width="164" height="40" rx="9" fill="var(--dg-pink)" stroke="var(--dg-bad)"/>
      <text x="210" y="71" text-anchor="middle" class="dg-micro-dark">Dissolved: 20 Nov 2024</text>
      <text x="210" y="85" text-anchor="middle" class="dg-micro">&lt; 6 months left</text>
      <path d="M292 74h28m-5-4 5 4-5 4" stroke="var(--dg-bad)" stroke-width="1.6" fill="none"/>
      <rect x="322" y="54" width="320" height="40" rx="9" fill="var(--dg-card)" stroke="var(--dg-bad)"/>
      <text x="482" y="78" text-anchor="middle" class="dg-tiny-bold">Mid-term election NOT mandatory</text>

      <!-- Case 2: >6 months -->
      <path d="M90 74v58h36" stroke="var(--dg-green)" stroke-width="1.8" fill="none"/>
      <rect x="128" y="112" width="164" height="42" rx="9" fill="var(--dg-soft)" stroke="var(--dg-green)"/>
      <text x="210" y="129" text-anchor="middle" class="dg-micro-dark">Dissolved: 1 Jan 2024</text>
      <text x="210" y="144" text-anchor="middle" class="dg-micro">&gt; 6 months left</text>
      <path d="M292 133h28m-5-4 5 4-5 4" stroke="var(--dg-green)" stroke-width="1.6" fill="none"/>
      <rect x="322" y="112" width="320" height="42" rx="9" fill="var(--dg-card)" stroke="var(--dg-green)"/>
      <text x="482" y="129" text-anchor="middle" class="dg-tiny-bold">Election within 6 months</text>
      <text x="482" y="144" text-anchor="middle" class="dg-micro">Serves REMAINDER of term only (1 yr here)</text>

      <rect x="128" y="168" width="514" height="28" rx="8" fill="var(--dg-cream)" stroke="var(--dg-gold)"/>
      <text x="385" y="186" text-anchor="middle" class="dg-micro-dark">Power to dissolve Panchayat: State Government   ·   Min. age to contest (Art 243F): 21 years</text>
    </svg>`
  },

  pg_p171_centre_state: {
    title: 'Three Pillars of Centre–State Relations (PDF p.171)',
    caption: 'Parts XI & XII split Centre–State relations across Legislative (245–255), Administrative (256–263), and Financial (268–293) spheres.',
    svg: `<svg viewBox="0 0 680 182" class="dg-svg" role="img" aria-label="Three pillars of Centre-State relations">
      <rect width="680" height="182" rx="16" fill="var(--dg-bg)"/>
      <rect x="176" y="16" width="328" height="32" rx="16" fill="var(--dg-forest)"/>
      <text x="340" y="37" text-anchor="middle" fill="#ffcf66" font-size="10.5" font-weight="800">CENTRE–STATE RELATIONS (CANADA MODEL)</text>
      <path d="M340 48v16M125 64h430M125 64v14M340 64v14M555 64v14" stroke="var(--dg-line-strong)" stroke-width="2" fill="none"/>
      <rect x="24" y="78" width="202" height="86" rx="12" fill="var(--dg-soft)" stroke="var(--dg-green)" stroke-width="1.4"/>
      <text x="125" y="99" text-anchor="middle" class="dg-micro-dark">PART XI</text>
      <text x="125" y="117" text-anchor="middle" class="dg-head-g">Legislative (245–255)</text>
      <text x="125" y="136" text-anchor="middle" class="dg-micro">3 Lists · 7th Schedule</text>
      <text x="125" y="150" text-anchor="middle" class="dg-micro">Art 246A(2): Parl. Inter-state GST</text>
      <rect x="239" y="78" width="202" height="86" rx="12" fill="var(--dg-blue-soft)" stroke="var(--dg-blue)" stroke-width="1.4"/>
      <text x="340" y="99" text-anchor="middle" class="dg-micro-dark">PART XI</text>
      <text x="340" y="117" text-anchor="middle" class="dg-head-b">Admin. (256–263)</text>
      <text x="340" y="136" text-anchor="middle" class="dg-micro">Centre directions · Coordination</text>
      <text x="340" y="150" text-anchor="middle" class="dg-micro">Art 263: Inter-State Council</text>
      <rect x="454" y="78" width="202" height="86" rx="12" fill="var(--dg-cream)" stroke="var(--dg-gold)" stroke-width="1.4"/>
      <text x="555" y="99" text-anchor="middle" class="dg-micro-dark">PART XII</text>
      <text x="555" y="117" text-anchor="middle" class="dg-head-y">Financial (268–293)</text>
      <text x="555" y="136" text-anchor="middle" class="dg-micro">Taxes · Grants-in-aid</text>
      <text x="555" y="150" text-anchor="middle" class="dg-micro">Art 280: Finance Commission</text>
    </svg>`
  },

  pg_p178_zonal_map: {
    title: 'All 5 Zonal Councils + North Eastern Council Map (PDF p.178)',
    caption: 'Statutory bodies under States Reorganisation Act 1956 (+ NEC Act 1971). Chairman: Union Home Minister; Vice-Chairman: CMs by 1-year rotation.',
    svg: `<svg viewBox="0 0 680 318" class="dg-svg" role="img" aria-label="Schematic India map of 5 Zonal Councils and North Eastern Council">
      <rect width="680" height="318" rx="16" fill="var(--dg-bg)"/>
      <text x="340" y="25" text-anchor="middle" class="dg-kicker">STATUTORY ZONAL COUNCILS (1956 ACT) + NEC (1971 ACT)</text>
      <!-- Stylized India Outline -->
      <path d="M295 44 L340 52 L364 98 L412 126 L448 112 L462 134 L424 152 L386 196 L354 274 Q332 292 316 274 L286 206 L246 160 L264 120 L278 72 Z" fill="var(--dg-card)" stroke="var(--dg-line-strong)" stroke-width="1.7"/>
      <!-- Zone Dots -->
      <circle cx="308" cy="86" r="10" fill="var(--dg-blue)"/>
      <text x="308" y="90" text-anchor="middle" fill="#fff" font-size="9.5" font-weight="800">1</text>
      <circle cx="328" cy="240" r="10" fill="var(--dg-green)"/>
      <text x="328" y="244" text-anchor="middle" fill="#fff" font-size="9.5" font-weight="800">2</text>
      <circle cx="344" cy="134" r="10" fill="var(--dg-gold)"/>
      <text x="344" y="138" text-anchor="middle" fill="#1a1200" font-size="9.5" font-weight="800">3</text>
      <circle cx="394" cy="154" r="10" fill="var(--dg-bad)"/>
      <text x="394" y="158" text-anchor="middle" fill="#fff" font-size="9.5" font-weight="800">4</text>
      <circle cx="272" cy="176" r="10" fill="#8b63e8"/>
      <text x="272" y="180" text-anchor="middle" fill="#fff" font-size="9.5" font-weight="800">5</text>
      <circle cx="436" cy="130" r="10" fill="var(--dg-forest)" stroke="var(--dg-gold)" stroke-width="1.4"/>
      <text x="436" y="134" text-anchor="middle" fill="#ffcf66" font-size="8.5" font-weight="800">NE</text>

      <!-- Left Cards -->
      <rect x="20" y="46" width="204" height="62" rx="11" fill="var(--dg-blue-soft)" stroke="var(--dg-blue)"/>
      <text x="34" y="67" class="dg-label-bold">1. Northern Zone</text>
      <text x="34" y="83" class="dg-micro-dark">HQ: New Delhi</text>
      <text x="34" y="97" class="dg-micro">HR · HP · PB · RJ · CHD · DL · J&amp;K · LA</text>
      <line x1="224" y1="77" x2="298" y2="86" stroke="var(--dg-blue)" stroke-width="1.5"/>

      <rect x="20" y="136" width="204" height="62" rx="11" fill="var(--dg-card)" stroke="#8b63e8" stroke-width="1.3"/>
      <text x="34" y="157" class="dg-label-bold">5. Western Zone</text>
      <text x="34" y="173" class="dg-micro-dark">HQ: Mumbai</text>
      <text x="34" y="187" class="dg-micro">Goa · Gujarat · MH · DNH &amp; DD</text>
      <line x1="224" y1="168" x2="262" y2="176" stroke="#8b63e8" stroke-width="1.5"/>

      <rect x="20" y="226" width="204" height="66" rx="11" fill="var(--dg-soft)" stroke="var(--dg-green)"/>
      <text x="34" y="247" class="dg-label-bold">2. Southern Zone</text>
      <text x="34" y="263" class="dg-micro-dark">HQ: Chennai</text>
      <text x="34" y="277" class="dg-micro">AP · KA · KL · TN · TG · A&amp;N · LD · PY</text>
      <line x1="224" y1="256" x2="318" y2="242" stroke="var(--dg-green)" stroke-width="1.5"/>

      <!-- Right Cards -->
      <rect x="464" y="46" width="196" height="62" rx="11" fill="var(--dg-cream)" stroke="var(--dg-gold)"/>
      <text x="478" y="67" class="dg-label-bold">3. Central Zone</text>
      <text x="478" y="83" class="dg-micro-dark">HQ: Prayagraj</text>
      <text x="478" y="97" class="dg-micro">CG · MP · UP · Uttarakhand</text>
      <line x1="464" y1="84" x2="354" y2="132" stroke="var(--dg-gold)" stroke-width="1.5"/>

      <rect x="464" y="128" width="196" height="66" rx="11" fill="var(--dg-card)" stroke="var(--dg-forest)" stroke-width="1.4"/>
      <text x="478" y="149" class="dg-label-bold">North Eastern Council</text>
      <text x="478" y="165" class="dg-micro-dark">HQ: Shillong (1971 Act)</text>
      <text x="478" y="179" class="dg-micro">7 Sisters + Sikkim (8 States)</text>
      <line x1="464" y1="146" x2="444" y2="136" stroke="var(--dg-forest)" stroke-width="1.5"/>

      <rect x="464" y="216" width="196" height="66" rx="11" fill="var(--dg-pink)" stroke="var(--dg-bad)"/>
      <text x="478" y="237" class="dg-label-bold">4. Eastern Zone</text>
      <text x="478" y="253" class="dg-micro-dark">HQ: Kolkata</text>
      <text x="478" y="267" class="dg-micro">BR · JH · OD · WB (not Sikkim!)</text>
      <line x1="464" y1="234" x2="402" y2="162" stroke="var(--dg-bad)" stroke-width="1.5"/>

      <text x="340" y="305" text-anchor="middle" class="dg-micro">Note: Chairman = Union Home Minister  ·  Vice-Chairman = CMs by rotation (1 year each)</text>
    </svg>`
  },

  pg_p186_fc_devolution: {
    title: 'Finance Commission Tax Devolution Flow (Art 280–281)',
    caption: 'Vertical Devolution divides the Divisible Tax Pool between Centre (59%) and States (41% in 15th & 16th FC), then Horizontal Devolution splits States’ share among the 28 states.',
    svg: `<svg viewBox="0 0 680 184" class="dg-svg" role="img" aria-label="Finance Commission vertical and horizontal tax devolution diagram">
      <rect width="680" height="184" rx="16" fill="var(--dg-bg)"/>
      <rect x="24" y="54" width="144" height="72" rx="12" fill="var(--dg-forest)"/>
      <text x="96" y="83" text-anchor="middle" fill="#ffcf66" font-size="11" font-weight="800">DIVISIBLE POOL</text>
      <text x="96" y="100" text-anchor="middle" fill="#fffceb" font-size="9.5">Net Union Taxes</text>
      <text x="96" y="114" text-anchor="middle" fill="#8ef5c0" font-size="9">100%</text>

      <path d="M168 90h34m-5-4 5 4-5 4" stroke="var(--dg-green)" stroke-width="2" fill="none"/>
      <rect x="204" y="30" width="194" height="122" rx="12" fill="var(--dg-card)" stroke="var(--dg-line-strong)"/>
      <text x="301" y="52" text-anchor="middle" class="dg-micro-dark">VERTICAL DEVOLUTION</text>
      <rect x="220" y="64" width="162" height="32" rx="7" fill="var(--dg-blue-soft)" stroke="var(--dg-blue)"/>
      <text x="301" y="84" text-anchor="middle" class="dg-tiny-bold">Centre retains · 59%</text>
      <rect x="220" y="104" width="162" height="34" rx="7" fill="var(--dg-soft)" stroke="var(--dg-green)" stroke-width="1.4"/>
      <text x="301" y="125" text-anchor="middle" class="dg-tiny-bold">All 28 States · 41%*</text>

      <path d="M398 121h36m-5-4 5 4-5 4" stroke="var(--dg-gold)" stroke-width="2" fill="none"/>
      <rect x="436" y="30" width="220" height="122" rx="12" fill="var(--dg-cream)" stroke="var(--dg-gold)" stroke-width="1.4"/>
      <text x="546" y="52" text-anchor="middle" class="dg-micro-dark">HORIZONTAL (16th FC · 2026–31)</text>
      <text x="452" y="74" class="dg-micro">• Income Distance: 42.5%</text>
      <text x="452" y="90" class="dg-micro">• Population (2011): 17.5%</text>
      <text x="452" y="106" class="dg-micro">• Demog. Perf. · Area · Forest: 10% ea.</text>
      <text x="452" y="122" class="dg-micro-dark">• GDP Contribution (NEW): 10%</text>
      <text x="452" y="138" class="dg-micro">• Fiscal Effort: Removed</text>

      <text x="340" y="172" text-anchor="middle" class="dg-micro">*Reduced from 42% (14th FC) to 41% (15th &amp; 16th FC) after J&amp;K &amp; Ladakh became UTs  ·  Report → President (Art 281, non-binding)</text>
    </svg>`
  },

  pg_p213_dyarchy: {
    title: 'GOI Act 1919 — Provincial Dyarchy Split (PDF p.213)',
    caption: 'Provincial subjects split into Transferred (accountable to elected council) and Reserved (controlled solely by Governor & Executive Council).',
    svg: `<svg viewBox="0 0 680 182" class="dg-svg" role="img" aria-label="GOI Act 1919 Transferred vs Reserved subjects diagram">
      <rect width="680" height="182" rx="16" fill="var(--dg-bg)"/>
      <rect x="190" y="16" width="300" height="30" rx="15" fill="var(--dg-forest)"/>
      <text x="340" y="36" text-anchor="middle" fill="#ffcf66" font-size="10.5" font-weight="800">PROVINCIAL SUBJECTS (DYARCHY · 1919)</text>
      <path d="M340 46v14M182 60h316M182 60v14M498 60v14" stroke="var(--dg-line-strong)" stroke-width="2" fill="none"/>

      <rect x="24" y="74" width="304" height="90" rx="12" fill="var(--dg-soft)" stroke="var(--dg-green)" stroke-width="1.4"/>
      <text x="176" y="96" text-anchor="middle" class="dg-head-g">TRANSFERRED SUBJECTS</text>
      <text x="176" y="114" text-anchor="middle" class="dg-tiny-bold">Governor + Indian Ministers</text>
      <text x="176" y="131" text-anchor="middle" class="dg-micro-g">ANSWERABLE to Provincial Legis. Council</text>
      <text x="176" y="150" text-anchor="middle" class="dg-micro">Public health · Education · Local Self-Govt · Agri.</text>

      <rect x="352" y="74" width="304" height="90" rx="12" fill="var(--dg-pink)" stroke="var(--dg-bad)" stroke-width="1.4"/>
      <text x="504" y="96" text-anchor="middle" class="dg-head-r">RESERVED SUBJECTS</text>
      <text x="504" y="114" text-anchor="middle" class="dg-tiny-bold">Governor + Executive Council</text>
      <text x="504" y="131" text-anchor="middle" class="dg-micro-r">NOT answerable to Provincial Legis. Council</text>
      <text x="504" y="150" text-anchor="middle" class="dg-micro">Police · Justice · Prison · Land Revenue · Finance</text>
    </svg>`
  },

  // ===== v6.2.0–v6.4.0 ECONOMICS IN-PAGE VISUAL DIAGRAMS (+31 → 90 total) =====

  pg_e11_ppc: {
    title: 'Production Possibility Curve (PPC / PPF) & MRT (PDF p.11)',
    caption: 'Points A, B, C on the curve are efficient; X (inside) is inefficient/underutilized; Y (outside) is unattainable with current resources & technology.',
    svg: `<svg viewBox="0 0 680 218" class="dg-svg" role="img" aria-label="Production Possibility Curve showing A B C efficient, X inefficient, Y unattainable, outward shift, and MRT formula">
      <rect width="680" height="218" rx="16" fill="var(--dg-bg)"/>
      <text x="190" y="24" text-anchor="middle" class="dg-kicker">PPC / PPF · SHOES VS JEANS (₹6,000)</text>
      <line x1="78" y1="36" x2="78" y2="180" stroke="var(--dg-line-strong)" stroke-width="1.8"/>
      <line x1="78" y1="180" x2="300" y2="180" stroke="var(--dg-line-strong)" stroke-width="1.8"/>
      <path d="M78 44 Q248 48 286 180" fill="none" stroke="var(--dg-gold)" stroke-width="1.8" stroke-dasharray="5 3"/>
      <path d="M78 66 Q216 70 256 180" fill="var(--dg-soft)" fill-opacity="0.45" stroke="var(--dg-green)" stroke-width="2.5"/>
      <line x1="142" y1="75" x2="142" y2="180" stroke="var(--dg-line)" stroke-dasharray="3 3"/>
      <line x1="78" y1="75" x2="142" y2="75" stroke="var(--dg-line)" stroke-dasharray="3 3"/>
      <line x1="192" y1="96" x2="192" y2="180" stroke="var(--dg-line)" stroke-dasharray="3 3"/>
      <line x1="230" y1="131" x2="230" y2="180" stroke="var(--dg-line)" stroke-dasharray="3 3"/>
      <line x1="78" y1="131" x2="230" y2="131" stroke="var(--dg-line)" stroke-dasharray="3 3"/>
      <circle cx="142" cy="75" r="4.5" fill="var(--dg-green)"/>
      <text x="142" y="65" text-anchor="middle" class="dg-micro-b">A</text>
      <circle cx="192" cy="96" r="4.5" fill="var(--dg-green)"/>
      <text x="200" y="92" class="dg-micro-b">B</text>
      <circle cx="230" cy="131" r="4.5" fill="var(--dg-green)"/>
      <text x="242" y="131" class="dg-micro-b">C</text>
      <circle cx="142" cy="138" r="5" fill="var(--dg-blue)"/>
      <text x="128" y="142" text-anchor="end" class="dg-micro-b">X</text>
      <circle cx="234" cy="72" r="5" fill="var(--dg-bad)"/>
      <text x="245" y="75" class="dg-micro-b">Y</text>
      <path d="M126 53 l10-12" stroke="var(--dg-gold)" stroke-width="1.5"/>
      <text x="142" y="42" class="dg-micro-y">Shift outward</text>
      <text x="188" y="199" text-anchor="middle" class="dg-micro">Product B: Jeans</text>
      <text x="58" y="110" text-anchor="middle" class="dg-micro" transform="rotate(-90 58 110)">Product A: Shoes</text>
      <rect x="330" y="34" width="328" height="154" rx="12" fill="var(--dg-card)" stroke="var(--dg-line-strong)"/>
      <text x="494" y="56" text-anchor="middle" class="dg-head-g">MARGINAL RATE OF TRANSFORMATION</text>
      <rect x="348" y="66" width="292" height="44" rx="9" fill="var(--dg-soft)" stroke="var(--dg-green)" stroke-width="1.3"/>
      <text x="494" y="84" text-anchor="middle" class="dg-micro-b">MRT = Δ Units Sacrificed (Good Y)</text>
      <line x1="398" y1="90" x2="590" y2="90" stroke="var(--dg-green)" stroke-width="1.3"/>
      <text x="494" y="103" text-anchor="middle" class="dg-micro-b">Δ Unit Gained (Good X)</text>
      <text x="350" y="130" class="dg-micro">• A, B, C (on PPC) — Full &amp; efficient use</text>
      <text x="350" y="147" class="dg-micro">• X (inside) — Inefficient / idle resources</text>
      <text x="350" y="164" class="dg-micro">• Y (outside) — Unattainable right now</text>
      <text x="350" y="180" class="dg-micro">• Dashed curve — Tech / resource growth</text>
    </svg>`
  },

  pg_e14_iso_budget_demand: {
    title: 'Isoquant, Budget Line & Law of Demand Curves (PDF p.14)',
    caption: 'Isoquant slope = MRTS (same output); Budget Line P–V = fixed-income limit; Demand Curve slopes downward (inverse P–Q, ceteris paribus).',
    svg: `<svg viewBox="0 0 680 212" class="dg-svg" role="img" aria-label="Isoquant curves, budget line P to V, and downward sloping demand curve">
      <rect width="680" height="212" rx="16" fill="var(--dg-bg)"/>
      <rect x="16" y="20" width="208" height="174" rx="12" fill="var(--dg-card)" stroke="var(--dg-line-strong)"/>
      <text x="120" y="40" text-anchor="middle" class="dg-kicker">ISOQUANT (MRTS)</text>
      <line x1="48" y1="54" x2="48" y2="152" stroke="var(--dg-line-strong)" stroke-width="1.6"/>
      <line x1="48" y1="152" x2="196" y2="152" stroke="var(--dg-line-strong)" stroke-width="1.6"/>
      <path d="M58 76 Q88 134 148 140" fill="none" stroke="var(--dg-bad)" stroke-width="2"/>
      <path d="M72 64 Q102 122 172 128" fill="none" stroke="var(--dg-green)" stroke-width="2"/>
      <path d="M88 54 Q118 110 184 114" fill="none" stroke="var(--dg-blue)" stroke-width="2"/>
      <text x="150" y="144" class="dg-micro">q=275</text>
      <text x="173" y="131" class="dg-micro">q=375</text>
      <text x="184" y="110" text-anchor="end" class="dg-micro">q=450</text>
      <text x="122" y="169" text-anchor="middle" class="dg-micro">Labor per year</text>
      <text x="33" y="103" text-anchor="middle" class="dg-micro" transform="rotate(-90 33 103)">Capital</text>
      <text x="120" y="185" text-anchor="middle" class="dg-micro-b">iso = same · quant = qty</text>

      <rect x="236" y="20" width="208" height="174" rx="12" fill="var(--dg-card)" stroke="var(--dg-line-strong)"/>
      <text x="340" y="40" text-anchor="middle" class="dg-kicker">BUDGET LINE (P → V)</text>
      <line x1="270" y1="54" x2="270" y2="152" stroke="var(--dg-line-strong)" stroke-width="1.6"/>
      <line x1="270" y1="152" x2="416" y2="152" stroke="var(--dg-line-strong)" stroke-width="1.6"/>
      <line x1="270" y1="62" x2="404" y2="152" stroke="var(--dg-bad)" stroke-width="2.2"/>
      ${[[270,62],[292,77],[315,92],[337,107],[359,122],[382,137],[404,152]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="3" fill="var(--dg-ink)"/>`).join('')}
      <text x="278" y="61" class="dg-micro-b">P (0,12)</text>
      <text x="342" y="99" class="dg-micro">R, S, T</text>
      <text x="372" y="148" text-anchor="end" class="dg-micro-b">V (6,0)</text>
      <text x="343" y="169" text-anchor="middle" class="dg-micro">Commodity B (0–6)</text>
      <text x="255" y="103" text-anchor="middle" class="dg-micro" transform="rotate(-90 255 103)">Good A (0–12)</text>
      <text x="340" y="185" text-anchor="middle" class="dg-micro-b">Fixed income constraint</text>

      <rect x="456" y="20" width="208" height="174" rx="12" fill="var(--dg-card)" stroke="var(--dg-line-strong)"/>
      <text x="560" y="40" text-anchor="middle" class="dg-kicker">LAW OF DEMAND (D₀)</text>
      <line x1="490" y1="54" x2="490" y2="152" stroke="var(--dg-line-strong)" stroke-width="1.6"/>
      <line x1="490" y1="152" x2="638" y2="152" stroke="var(--dg-line-strong)" stroke-width="1.6"/>
      <line x1="510" y1="62" x2="622" y2="144" stroke="var(--dg-green)" stroke-width="2.3"/>
      <line x1="490" y1="81" x2="536" y2="81" stroke="var(--dg-line)" stroke-dasharray="3 3"/>
      <line x1="536" y1="81" x2="536" y2="152" stroke="var(--dg-line)" stroke-dasharray="3 3"/>
      <line x1="490" y1="125" x2="596" y2="125" stroke="var(--dg-line)" stroke-dasharray="3 3"/>
      <line x1="596" y1="125" x2="596" y2="152" stroke="var(--dg-line)" stroke-dasharray="3 3"/>
      <circle cx="536" cy="81" r="4" fill="var(--dg-gold)"/>
      <text x="544" y="79" class="dg-micro-b">A ($20, 100)</text>
      <circle cx="596" cy="125" r="4" fill="var(--dg-gold)"/>
      <text x="602" y="110" text-anchor="middle" class="dg-micro-b">B ($10, 200)</text>
      <text x="628" y="148" class="dg-micro-b">D₀</text>
      <text x="564" y="169" text-anchor="middle" class="dg-micro">Quantity Demanded</text>
      <text x="475" y="103" text-anchor="middle" class="dg-micro" transform="rotate(-90 475 103)">Price ($)</text>
      <text x="560" y="185" text-anchor="middle" class="dg-micro-b">Ceteris paribus (inverse)</text>
    </svg>`
  },

  pg_e17_elasticity: {
    title: 'Four Price Elasticity of Demand Curves (PDF p.17)',
    caption: 'Flatter curve = more elastic (e_d > 1); steeper = inelastic (e_d < 1); vertical = perfectly inelastic (e_d = 0); rectangular hyperbola = unitary (e_d = 1, max TR).',
    svg: `<svg viewBox="0 0 680 288" class="dg-svg" role="img" aria-label="Four price elasticity of demand curves: elastic, inelastic, perfectly inelastic, and unitary">
      <rect width="680" height="288" rx="16" fill="var(--dg-bg)"/>
      <text x="340" y="22" text-anchor="middle" class="dg-kicker">PRICE ELASTICITY OF DEMAND (e_d = %ΔQ ÷ %ΔP)</text>

      <rect x="20" y="34" width="310" height="116" rx="12" fill="var(--dg-card)" stroke="var(--dg-green)" stroke-width="1.4"/>
      <line x1="56" y1="50" x2="56" y2="128" stroke="var(--dg-line-strong)" stroke-width="1.5"/>
      <line x1="56" y1="128" x2="188" y2="128" stroke="var(--dg-line-strong)" stroke-width="1.5"/>
      <line x1="66" y1="68" x2="180" y2="108" stroke="var(--dg-green)" stroke-width="2.4"/>
      <rect x="56" y="79" width="44" height="49" fill="none" stroke="var(--dg-line)" stroke-dasharray="3 2"/>
      <rect x="56" y="96" width="91" height="32" fill="none" stroke="var(--dg-line)" stroke-dasharray="3 2"/>
      <text x="122" y="143" text-anchor="middle" class="dg-micro">Qty (big ΔQ)</text>
      <text x="202" y="64" class="dg-head-g">e_d &gt; 1</text>
      <text x="202" y="83" class="dg-micro-b">Relatively Elastic</text>
      <text x="202" y="100" class="dg-micro">Small ΔP → large ΔQ</text>
      <text x="202" y="116" class="dg-micro">Flatter demand curve</text>

      <rect x="350" y="34" width="310" height="116" rx="12" fill="var(--dg-card)" stroke="var(--dg-gold)" stroke-width="1.4"/>
      <line x1="386" y1="50" x2="386" y2="128" stroke="var(--dg-line-strong)" stroke-width="1.5"/>
      <line x1="386" y1="128" x2="518" y2="128" stroke="var(--dg-line-strong)" stroke-width="1.5"/>
      <line x1="406" y1="54" x2="466" y2="124" stroke="var(--dg-gold)" stroke-width="2.4"/>
      <rect x="386" y="68" width="32" height="60" fill="none" stroke="var(--dg-line)" stroke-dasharray="3 2"/>
      <rect x="386" y="101" width="60" height="27" fill="none" stroke="var(--dg-line)" stroke-dasharray="3 2"/>
      <text x="452" y="143" text-anchor="middle" class="dg-micro">Qty (small ΔQ)</text>
      <text x="530" y="64" class="dg-head-y">e_d &lt; 1</text>
      <text x="530" y="83" class="dg-micro-b">Relatively Inelastic</text>
      <text x="530" y="100" class="dg-micro">Big ΔP → small ΔQ</text>
      <text x="530" y="116" class="dg-micro">Steeper demand curve</text>

      <rect x="20" y="160" width="310" height="116" rx="12" fill="var(--dg-card)" stroke="var(--dg-bad)" stroke-width="1.4"/>
      <line x1="56" y1="176" x2="56" y2="254" stroke="var(--dg-line-strong)" stroke-width="1.5"/>
      <line x1="56" y1="254" x2="188" y2="254" stroke="var(--dg-line-strong)" stroke-width="1.5"/>
      <line x1="112" y1="182" x2="112" y2="254" stroke="var(--dg-bad)" stroke-width="2.6"/>
      <text x="122" y="269" text-anchor="middle" class="dg-micro">Fixed Qty (Q)</text>
      <text x="202" y="190" class="dg-head-r">e_d = 0</text>
      <text x="202" y="209" class="dg-micro-b">Perfectly Inelastic</text>
      <text x="202" y="226" class="dg-micro">Vertical line (ΔQ = 0)</text>
      <text x="202" y="242" class="dg-micro">Water, insulin, salt</text>

      <rect x="350" y="160" width="310" height="116" rx="12" fill="var(--dg-card)" stroke="var(--dg-blue)" stroke-width="1.4"/>
      <line x1="386" y1="176" x2="386" y2="254" stroke="var(--dg-line-strong)" stroke-width="1.5"/>
      <line x1="386" y1="254" x2="518" y2="254" stroke="var(--dg-line-strong)" stroke-width="1.5"/>
      <path d="M402 182 Q420 236 510 246" fill="none" stroke="var(--dg-blue)" stroke-width="2.5"/>
      <text x="452" y="269" text-anchor="middle" class="dg-micro">Rectangular hyperbola</text>
      <text x="530" y="190" class="dg-head-b">e_d = 1</text>
      <text x="530" y="209" class="dg-micro-b">Unitary Elastic</text>
      <text x="530" y="226" class="dg-micro">%ΔQ = %ΔP</text>
      <text x="530" y="242" class="dg-micro">Total Revenue = max</text>
    </svg>`
  },

  pg_e18_income_cross: {
    title: 'Income Elasticity & Cross-Price Elasticity Curves (PDF p.18)',
    caption: 'Income Elasticity = %ΔQd ÷ %ΔY. Luxury (e_Y > 1), Necessity (0 < e_Y < 1), Inferior (e_Y < 0). Cross-price < 0 = complements, > 0 = substitutes.',
    svg: `<svg viewBox="0 0 680 194" class="dg-svg" role="img" aria-label="Three income elasticity curves and one cross-price elasticity curve">
      <rect width="680" height="194" rx="16" fill="var(--dg-bg)"/>
      <text x="340" y="22" text-anchor="middle" class="dg-kicker">INCOME ELASTICITY (%ΔQd ÷ %ΔY) &amp; CROSS-PRICE CURVE</text>

      <rect x="14" y="34" width="154" height="146" rx="11" fill="var(--dg-card)" stroke="var(--dg-green)" stroke-width="1.3"/>
      <line x1="34" y1="54" x2="34" y2="136" stroke="var(--dg-line-strong)" stroke-width="1.4"/>
      <line x1="34" y1="136" x2="150" y2="136" stroke="var(--dg-line-strong)" stroke-width="1.4"/>
      <path d="M36 134 Q108 128 144 58" fill="none" stroke="var(--dg-green)" stroke-width="2.4"/>
      <text x="91" y="154" text-anchor="middle" class="dg-micro-b">Income Elastic</text>
      <text x="91" y="169" text-anchor="middle" class="dg-micro">Luxury (e_Y &gt; 1)</text>

      <rect x="180" y="34" width="154" height="146" rx="11" fill="var(--dg-card)" stroke="var(--dg-blue)" stroke-width="1.3"/>
      <line x1="200" y1="54" x2="200" y2="136" stroke="var(--dg-line-strong)" stroke-width="1.4"/>
      <line x1="200" y1="136" x2="316" y2="136" stroke="var(--dg-line-strong)" stroke-width="1.4"/>
      <path d="M202 134 Q226 68 310 60" fill="none" stroke="var(--dg-blue)" stroke-width="2.4"/>
      <text x="257" y="154" text-anchor="middle" class="dg-micro-b">Income Inelastic</text>
      <text x="257" y="169" text-anchor="middle" class="dg-micro">Necessity (0–1)</text>

      <rect x="346" y="34" width="154" height="146" rx="11" fill="var(--dg-card)" stroke="var(--dg-gold)" stroke-width="1.3"/>
      <line x1="366" y1="54" x2="366" y2="136" stroke="var(--dg-line-strong)" stroke-width="1.4"/>
      <line x1="366" y1="136" x2="482" y2="136" stroke="var(--dg-line-strong)" stroke-width="1.4"/>
      <path d="M368 134 Q422 44 476 112" fill="none" stroke="var(--dg-gold)" stroke-width="2.4"/>
      <line x1="422" y1="68" x2="422" y2="136" stroke="var(--dg-line)" stroke-dasharray="3 2"/>
      <text x="398" y="128" text-anchor="middle" class="dg-micro">+ve</text>
      <text x="448" y="128" text-anchor="middle" class="dg-micro">−ve</text>
      <text x="423" y="154" text-anchor="middle" class="dg-micro-b">Normal → Inferior</text>
      <text x="423" y="169" text-anchor="middle" class="dg-micro">Falls if e_Y &lt; 0</text>

      <rect x="512" y="34" width="154" height="146" rx="11" fill="var(--dg-card)" stroke="var(--dg-bad)" stroke-width="1.3"/>
      <line x1="532" y1="54" x2="532" y2="136" stroke="var(--dg-line-strong)" stroke-width="1.4"/>
      <line x1="532" y1="136" x2="648" y2="136" stroke="var(--dg-line-strong)" stroke-width="1.4"/>
      <line x1="544" y1="66" x2="638" y2="128" stroke="var(--dg-blue)" stroke-width="2.2"/>
      <line x1="544" y1="128" x2="638" y2="66" stroke="var(--dg-bad)" stroke-width="2.2"/>
      <text x="590" y="154" text-anchor="middle" class="dg-micro-b">Cross-Price (P_Y vs Q_X)</text>
      <text x="590" y="169" text-anchor="middle" class="dg-micro">Red: Sub. · Blue: Comp.</text>
    </svg>`
  },

  pg_e23_returns: {
    title: 'Diminishing Returns (Short Run) & Returns to Scale (Long Run) (PDF p.23)',
    caption: 'Short run: Total Output peaks after diminishing returns set in. Long run: Marginal Product rises (0–3), holds constant (3–6), then falls (6–10).',
    svg: `<svg viewBox="0 0 680 214" class="dg-svg" role="img" aria-label="Law of Diminishing Returns and Returns to Scale curves side by side">
      <rect width="680" height="214" rx="16" fill="var(--dg-bg)"/>
      <rect x="18" y="18" width="314" height="178" rx="12" fill="var(--dg-card)" stroke="var(--dg-line-strong)"/>
      <text x="175" y="38" text-anchor="middle" class="dg-kicker">LAW OF DIMINISHING RETURNS (SHORT RUN)</text>
      <line x1="52" y1="56" x2="52" y2="162" stroke="var(--dg-line-strong)" stroke-width="1.6"/>
      <line x1="52" y1="162" x2="310" y2="162" stroke="var(--dg-line-strong)" stroke-width="1.6"/>
      <rect x="52" y="132" width="84" height="30" fill="var(--dg-soft)"/>
      <rect x="136" y="132" width="84" height="30" fill="var(--dg-cream)"/>
      <rect x="220" y="132" width="82" height="30" fill="var(--dg-pink)"/>
      <path d="M52 162 Q100 100 136 86 Q180 68 220 72 Q264 76 298 110" fill="none" stroke="var(--dg-blue)" stroke-width="2.5"/>
      <line x1="136" y1="86" x2="136" y2="162" stroke="var(--dg-line-strong)" stroke-dasharray="3 2"/>
      <line x1="220" y1="72" x2="220" y2="162" stroke="var(--dg-line-strong)" stroke-dasharray="3 2"/>
      <circle cx="136" cy="86" r="4" fill="var(--dg-bad)"/>
      <circle cx="220" cy="72" r="4" fill="var(--dg-bad)"/>
      <text x="136" y="62" text-anchor="middle" class="dg-micro">Pt. of Dim.</text>
      <text x="136" y="73" text-anchor="middle" class="dg-micro">Returns</text>
      <text x="220" y="59" text-anchor="middle" class="dg-micro-b">Max Yield</text>
      <text x="94" y="151" text-anchor="middle" class="dg-micro">Most Prod.</text>
      <text x="178" y="151" text-anchor="middle" class="dg-micro">Diminishing</text>
      <text x="261" y="151" text-anchor="middle" class="dg-micro">Negative</text>
      <text x="180" y="182" text-anchor="middle" class="dg-micro">Total Input (1+ factor fixed)</text>
      <text x="36" y="110" text-anchor="middle" class="dg-micro" transform="rotate(-90 36 110)">Total Output</text>

      <rect x="348" y="18" width="314" height="178" rx="12" fill="var(--dg-card)" stroke="var(--dg-line-strong)"/>
      <text x="505" y="38" text-anchor="middle" class="dg-kicker">RETURNS TO SCALE (LONG RUN)</text>
      <line x1="382" y1="56" x2="382" y2="162" stroke="var(--dg-line-strong)" stroke-width="1.6"/>
      <line x1="382" y1="162" x2="640" y2="162" stroke="var(--dg-line-strong)" stroke-width="1.6"/>
      <line x1="398" y1="152" x2="462" y2="78" stroke="var(--dg-blue)" stroke-width="2.5"/>
      <line x1="462" y1="78" x2="542" y2="78" stroke="var(--dg-gold)" stroke-width="2.8"/>
      <line x1="542" y1="78" x2="626" y2="146" stroke="var(--dg-green)" stroke-width="2.5"/>
      <line x1="462" y1="78" x2="462" y2="162" stroke="var(--dg-line-strong)" stroke-dasharray="3 2"/>
      <line x1="542" y1="78" x2="542" y2="162" stroke="var(--dg-line-strong)" stroke-dasharray="3 2"/>
      <text x="415" y="102" text-anchor="middle" class="dg-micro-b" transform="rotate(-48 415 102)">Increasing</text>
      <text x="502" y="69" text-anchor="middle" class="dg-micro-b">Constant</text>
      <text x="594" y="100" text-anchor="middle" class="dg-micro-b" transform="rotate(38 594 100)">Diminishing</text>
      <text x="398" y="174" text-anchor="middle" class="dg-micro">0</text>
      <text x="462" y="174" text-anchor="middle" class="dg-micro">3</text>
      <text x="542" y="174" text-anchor="middle" class="dg-micro">6</text>
      <text x="626" y="174" text-anchor="middle" class="dg-micro">10</text>
      <text x="510" y="187" text-anchor="middle" class="dg-micro">Scale of Inputs (all factors variable)</text>
      <text x="366" y="110" text-anchor="middle" class="dg-micro" transform="rotate(-90 366 110)">Marginal Prod.</text>
    </svg>`
  },

  pg_e48_laffer: {
    title: 'Laffer Curve: Tax Rate vs Tax Revenue (PDF p.48)',
    caption: 'Bell-shaped curve: at 0% and 100% tax rates, tax revenue is zero. Revenue peaks at optimal tax rate t*.',
    svg: `<svg viewBox="0 0 680 176" class="dg-svg" role="img" aria-label="Bell-shaped Laffer Curve showing tax rate versus tax revenue peaking at t star">
      <rect width="680" height="176" rx="16" fill="var(--dg-bg)"/>
      <line x1="88" y1="26" x2="88" y2="146" stroke="var(--dg-line-strong)" stroke-width="1.8"/>
      <line x1="88" y1="146" x2="318" y2="146" stroke="var(--dg-line-strong)" stroke-width="1.8"/>
      <path d="M92 146 Q202 -20 312 146" fill="var(--dg-blue-soft)" stroke="var(--dg-blue)" stroke-width="2.6"/>
      <line x1="202" y1="63" x2="202" y2="146" stroke="var(--dg-bad)" stroke-width="1.8" stroke-dasharray="4 3"/>
      <circle cx="202" cy="63" r="5" fill="var(--dg-bad)"/>
      <text x="202" y="51" text-anchor="middle" class="dg-micro-b">Max Revenue</text>
      <text x="202" y="162" text-anchor="middle" class="dg-micro-b">t* (Optimal)</text>
      <text x="92" y="162" text-anchor="middle" class="dg-micro">0%</text>
      <text x="312" y="162" text-anchor="middle" class="dg-micro">100%</text>
      <text x="66" y="88" text-anchor="middle" class="dg-micro" transform="rotate(-90 66 88)">Tax Revenue</text>
      <rect x="356" y="30" width="302" height="118" rx="12" fill="var(--dg-card)" stroke="var(--dg-line-strong)"/>
      <text x="507" y="54" text-anchor="middle" class="dg-head-b">LAFFER CURVE INSIGHT</text>
      <text x="374" y="79" class="dg-micro">• 0% rate → ₹0 revenue (no tax collected)</text>
      <text x="374" y="98" class="dg-micro">• 100% rate → ₹0 (zero incentive to work)</text>
      <text x="374" y="117" class="dg-micro">• Optimal t* maximizes government revenue</text>
      <text x="374" y="135" class="dg-micro">• Above t*: tax cuts can boost revenue</text>
    </svg>`
  },

  pg_e49_rupee_in: {
    title: 'Rupee Comes From — Union Budget 2026–27 (PDF p.49)',
    caption: 'Sources of every ₹1 received by the Union Government (BE 2026–27): Borrowings (24%), Income Tax (21%), Corp Tax (18%), GST (15%).',
    svg: `<svg viewBox="0 0 680 212" class="dg-svg" role="img" aria-label="Union Budget 2026-27 Rupee Comes From donut chart summing to 100 percent">
      <rect width="680" height="212" rx="16" fill="var(--dg-bg)"/>
      <text x="340" y="24" text-anchor="middle" class="dg-kicker">UNION BUDGET 2026–27 · RUPEE COMES FROM (100%)</text><path d="M 126.0 40.0 A 74 74 0 0 1 199.9 109.4 L 165.9 111.5 A 40 40 0 0 0 126.0 74.0 Z" fill="#4ec494" stroke="var(--dg-bg)" stroke-width="1.6"/><path d="M 199.9 109.4 A 74 74 0 0 1 148.9 184.4 L 138.4 152.0 A 40 40 0 0 0 165.9 111.5 Z" fill="#ffcf66" stroke="var(--dg-bg)" stroke-width="1.6"/><path d="M 148.9 184.4 A 74 74 0 0 1 72.1 164.7 L 96.8 141.4 A 40 40 0 0 0 138.4 152.0 Z" fill="#7cb4f5" stroke="var(--dg-bg)" stroke-width="1.6"/><path d="M 72.1 164.7 A 74 74 0 0 1 53.3 100.1 L 86.7 106.5 A 40 40 0 0 0 96.8 141.4 Z" fill="#f4886b" stroke="var(--dg-bg)" stroke-width="1.6"/><path d="M 53.3 100.1 A 74 74 0 0 1 75.3 60.1 L 98.6 84.8 A 40 40 0 0 0 86.7 106.5 Z" fill="#3a9b78" stroke="var(--dg-bg)" stroke-width="1.6"/><path d="M 75.3 60.1 A 74 74 0 0 1 98.8 45.2 L 111.3 76.8 A 40 40 0 0 0 98.6 84.8 Z" fill="#d49726" stroke="var(--dg-bg)" stroke-width="1.6"/><path d="M 98.8 45.2 A 74 74 0 0 1 116.7 40.6 L 121.0 74.3 A 40 40 0 0 0 111.3 76.8 Z" fill="#5b82b8" stroke="var(--dg-bg)" stroke-width="1.6"/><path d="M 116.7 40.6 A 74 74 0 0 1 126.0 40.0 L 126.0 74.0 A 40 40 0 0 0 121.0 74.3 Z" fill="#9b7ec8" stroke="var(--dg-bg)" stroke-width="1.6"/><circle cx="126" cy="114" r="38" fill="var(--dg-card)"/><text x="126" y="123" text-anchor="middle" font-size="26" font-weight="800" fill="var(--dg-ink)">₹</text><text x="126" y="134" text-anchor="middle" font-size="8.2" fill="var(--dg-muted)">BE 2026–27</text><rect x="236" y="47" width="11" height="11" rx="3" fill="#4ec494"/><text x="253" y="56" class="dg-micro-b">Borrowings & Liab.</text><text x="434" y="56" text-anchor="end" class="dg-tiny-bold">24%</text><rect x="448" y="47" width="11" height="11" rx="3" fill="#ffcf66"/><text x="465" y="56" class="dg-micro-b">Income Tax</text><text x="646" y="56" text-anchor="end" class="dg-tiny-bold">21%</text><rect x="236" y="79" width="11" height="11" rx="3" fill="#7cb4f5"/><text x="253" y="88" class="dg-micro-b">Corporation Tax</text><text x="434" y="88" text-anchor="end" class="dg-tiny-bold">18%</text><rect x="448" y="79" width="11" height="11" rx="3" fill="#f4886b"/><text x="465" y="88" class="dg-micro-b">GST & Other Taxes</text><text x="646" y="88" text-anchor="end" class="dg-tiny-bold">15%</text><rect x="236" y="111" width="11" height="11" rx="3" fill="#3a9b78"/><text x="253" y="120" class="dg-micro-b">Non-Tax Revenue</text><text x="434" y="120" text-anchor="end" class="dg-tiny-bold">10%</text><rect x="448" y="111" width="11" height="11" rx="3" fill="#d49726"/><text x="465" y="120" class="dg-micro-b">Union Excise Duties</text><text x="646" y="120" text-anchor="end" class="dg-tiny-bold">6%</text><rect x="236" y="143" width="11" height="11" rx="3" fill="#5b82b8"/><text x="253" y="152" class="dg-micro-b">Customs</text><text x="434" y="152" text-anchor="end" class="dg-tiny-bold">4%</text><rect x="448" y="143" width="11" height="11" rx="3" fill="#9b7ec8"/><text x="465" y="152" class="dg-micro-b">Non-Debt Cap. Rcpt.</text><text x="646" y="152" text-anchor="end" class="dg-tiny-bold">2%</text>
    </svg>`
  },

  pg_e50_rupee_out: {
    title: 'Rupee Goes To — Union Budget 2026–27 (PDF p.50)',
    caption: 'Allocation of every ₹1 spent by the Union Government (BE 2026–27): States Share (22%), Interest (20%), Central Sector (17%), Defence (11%).',
    svg: `<svg viewBox="0 0 680 220" class="dg-svg" role="img" aria-label="Union Budget 2026-27 Rupee Goes To donut chart summing to 100 percent">
      <rect width="680" height="220" rx="16" fill="var(--dg-bg)"/>
      <text x="340" y="24" text-anchor="middle" class="dg-kicker">UNION BUDGET 2026–27 · RUPEE GOES TO (100%)</text><path d="M 126.0 40.0 A 74 74 0 0 1 198.7 100.1 L 165.3 106.5 A 40 40 0 0 0 126.0 74.0 Z" fill="#4ec494" stroke="var(--dg-bg)" stroke-width="1.6"/><path d="M 198.7 100.1 A 74 74 0 0 1 161.6 178.8 L 145.3 149.1 A 40 40 0 0 0 165.3 106.5 Z" fill="#f4886b" stroke="var(--dg-bg)" stroke-width="1.6"/><path d="M 161.6 178.8 A 74 74 0 0 1 86.3 176.5 L 104.6 147.8 A 40 40 0 0 0 145.3 149.1 Z" fill="#ffcf66" stroke="var(--dg-bg)" stroke-width="1.6"/><path d="M 86.3 176.5 A 74 74 0 0 1 55.6 136.9 L 88.0 126.4 A 40 40 0 0 0 104.6 147.8 Z" fill="#7cb4f5" stroke="var(--dg-bg)" stroke-width="1.6"/><path d="M 55.6 136.9 A 74 74 0 0 1 53.3 100.1 L 86.7 106.5 A 40 40 0 0 0 88.0 126.4 Z" fill="#3a9b78" stroke="var(--dg-bg)" stroke-width="1.6"/><path d="M 53.3 100.1 A 74 74 0 0 1 66.1 70.5 L 93.6 90.5 A 40 40 0 0 0 86.7 106.5 Z" fill="#d49726" stroke="var(--dg-bg)" stroke-width="1.6"/><path d="M 66.1 70.5 A 74 74 0 0 1 90.4 49.2 L 106.7 78.9 A 40 40 0 0 0 93.6 90.5 Z" fill="#9b7ec8" stroke="var(--dg-bg)" stroke-width="1.6"/><path d="M 90.4 49.2 A 74 74 0 0 1 116.7 40.6 L 121.0 74.3 A 40 40 0 0 0 106.7 78.9 Z" fill="#5b82b8" stroke="var(--dg-bg)" stroke-width="1.6"/><path d="M 116.7 40.6 A 74 74 0 0 1 126.0 40.0 L 126.0 74.0 A 40 40 0 0 0 121.0 74.3 Z" fill="#8aa195" stroke="var(--dg-bg)" stroke-width="1.6"/><circle cx="126" cy="114" r="38" fill="var(--dg-card)"/><text x="126" y="123" text-anchor="middle" font-size="26" font-weight="800" fill="var(--dg-ink)">₹</text><text x="126" y="134" text-anchor="middle" font-size="8.2" fill="var(--dg-muted)">BE 2026–27</text><rect x="236" y="47" width="11" height="11" rx="3" fill="#4ec494"/><text x="253" y="56" class="dg-micro-b">States Share (Taxes)</text><text x="434" y="56" text-anchor="end" class="dg-tiny-bold">22%</text><rect x="448" y="47" width="11" height="11" rx="3" fill="#f4886b"/><text x="465" y="56" class="dg-micro-b">Interest Payments</text><text x="646" y="56" text-anchor="end" class="dg-tiny-bold">20%</text><rect x="236" y="79" width="11" height="11" rx="3" fill="#ffcf66"/><text x="253" y="88" class="dg-micro-b">Central Sector Sch.</text><text x="434" y="88" text-anchor="end" class="dg-tiny-bold">17%</text><rect x="448" y="79" width="11" height="11" rx="3" fill="#7cb4f5"/><text x="465" y="88" class="dg-micro-b">Defence</text><text x="646" y="88" text-anchor="end" class="dg-tiny-bold">11%</text><rect x="236" y="111" width="11" height="11" rx="3" fill="#3a9b78"/><text x="253" y="120" class="dg-micro-b">CSS Schemes</text><text x="434" y="120" text-anchor="end" class="dg-tiny-bold">8%</text><rect x="448" y="111" width="11" height="11" rx="3" fill="#d49726"/><text x="465" y="120" class="dg-micro-b">FC & Other Transf.</text><text x="646" y="120" text-anchor="end" class="dg-tiny-bold">7%</text><rect x="236" y="143" width="11" height="11" rx="3" fill="#9b7ec8"/><text x="253" y="152" class="dg-micro-b">Other Expenditure</text><text x="434" y="152" text-anchor="end" class="dg-tiny-bold">7%</text><rect x="448" y="143" width="11" height="11" rx="3" fill="#5b82b8"/><text x="465" y="152" class="dg-micro-b">Major Subsidies</text><text x="646" y="152" text-anchor="end" class="dg-tiny-bold">6%</text><rect x="236" y="175" width="11" height="11" rx="3" fill="#8aa195"/><text x="253" y="184" class="dg-micro-b">Civil Pensions</text><text x="434" y="184" text-anchor="end" class="dg-tiny-bold">2%</text>
    </svg>`
  },

  pg_e59_shrinkflation: {
    title: 'Shrinkflation Visual Example (PDF p.59)',
    caption: 'Sticker price stays identical ($5) while package size shrinks (2.0 L → 1.75 L), raising effective cost per litre by ~14%.',
    svg: `<svg viewBox="0 0 680 156" class="dg-svg" role="img" aria-label="Shrinkflation showing 2 litre bottle for 5 dollars shrinking to 1.75 litre bottle for 5 dollars">
      <rect width="680" height="156" rx="16" fill="var(--dg-bg)"/>
      <text x="340" y="22" text-anchor="middle" class="dg-kicker">SHRINKFLATION · HIDDEN PER-UNIT PRICE HIKE</text>
      <rect x="132" y="34" width="110" height="106" rx="12" fill="var(--dg-soft)" stroke="var(--dg-green)" stroke-width="1.4"/>
      <path d="M179 44 h16 v12 l10 14 v46 h-36 v-46 l10-14 z" fill="var(--dg-green)" fill-opacity="0.8"/>
      <text x="187" y="97" text-anchor="middle" fill="#fffceb" font-size="11" font-weight="800">2.0 L</text>
      <text x="187" y="132" text-anchor="middle" class="dg-micro-b">$5 · $2.50 / L</text>

      <path d="M262 84 h140" stroke="var(--dg-gold)" stroke-width="3"/>
      <path d="M394 76 l14 8 -14 8" fill="none" stroke="var(--dg-gold)" stroke-width="3"/>
      <text x="334" y="72" text-anchor="middle" class="dg-micro-b">Same Price ($5)</text>
      <text x="334" y="102" text-anchor="middle" class="dg-micro">−12.5% quantity (+14.3% / L)</text>

      <rect x="430" y="34" width="110" height="106" rx="12" fill="var(--dg-pink)" stroke="var(--dg-bad)" stroke-width="1.4"/>
      <path d="M477 56 h16 v10 l8 12 v38 h-32 v-38 l8-12 z" fill="var(--dg-bad)" fill-opacity="0.85"/>
      <text x="485" y="101" text-anchor="middle" fill="#fffceb" font-size="10.5" font-weight="800">1.75 L</text>
      <text x="485" y="132" text-anchor="middle" class="dg-micro-b">$5 · $2.86 / L</text>
    </svg>`
  },

  pg_e60_disinflation: {
    title: 'Disinflation: Slowing Inflation Rate Over Years (PDF p.60)',
    caption: 'In disinflation, inflation stays positive (prices still rise), just slower each year (10% → 8% → 7% → 5%). Deflation begins only below 0%.',
    svg: `<svg viewBox="0 0 680 166" class="dg-svg" role="img" aria-label="Disinflation curve falling from 10 percent to 8 percent to 7 percent to 5 percent above zero">
      <rect width="680" height="166" rx="16" fill="var(--dg-bg)"/>
      <text x="340" y="22" text-anchor="middle" class="dg-kicker">DISINFLATION VS DEFLATION</text>
      <line x1="78" y1="118" x2="430" y2="118" stroke="var(--dg-bad)" stroke-width="1.5" stroke-dasharray="5 3"/>
      <text x="438" y="122" class="dg-micro">0% (below = Deflation)</text>
      <line x1="78" y1="36" x2="78" y2="146" stroke="var(--dg-line-strong)" stroke-width="1.6"/>
      <path d="M116 48 Q166 72 216 64 Q266 86 316 74 Q366 96 408 86" fill="none" stroke="var(--dg-green)" stroke-width="2.6"/>
      ${[[116,48,'10%','Yr 1'],[216,64,'8%','Yr 2'],[316,74,'7%','Yr 3'],[408,86,'5%','Yr 4']].map(([x,y,p,yr])=>`
        <circle cx="${x}" cy="${y}" r="5" fill="var(--dg-gold)"/>
        <text x="${x}" y="${y-10}" text-anchor="middle" class="dg-tiny-bold">${p}</text>
        <text x="${x}" y="138" text-anchor="middle" class="dg-micro">${yr}</text>
      `).join('')}
      <rect x="448" y="38" width="212" height="68" rx="10" fill="var(--dg-soft)" stroke="var(--dg-green)" stroke-width="1.3"/>
      <text x="554" y="60" text-anchor="middle" class="dg-micro-b">Still Positive (+)</text>
      <text x="554" y="77" text-anchor="middle" class="dg-micro">Prices rise, pace slows</text>
      <text x="554" y="93" text-anchor="middle" class="dg-micro">Tight monetary policy</text>
      <text x="254" y="156" text-anchor="middle" class="dg-micro">Deflation zone (&lt; 0%): prices actually fall</text>
    </svg>`
  },

  pg_e70_rbi_board: {
    title: 'RBI Central Board of Directors — 21 Members (PDF p.70)',
    caption: 'Constituted under the RBI Act, 1934 (appointed by GOI for 4-year terms): 1 Governor + 4 Deputy Governors + 10 Non-Official + 2 MoF + 4 Local Board Directors.',
    svg: `<svg viewBox="0 0 680 164" class="dg-svg" role="img" aria-label="RBI Central Board of Directors 21 members breakdown">
      <rect width="680" height="164" rx="16" fill="var(--dg-bg)"/>
      <rect x="170" y="14" width="340" height="32" rx="16" fill="var(--dg-forest)"/>
      <text x="340" y="34" text-anchor="middle" fill="#fffceb" font-size="11.5" font-weight="700">RBI CENTRAL BOARD · 21 MEMBERS TOTAL</text>
      <path d="M340 46v14M82 60h516M82 60v12M211 60v12M340 60v12M469 60v12M598 60v12" stroke="var(--dg-line-strong)" stroke-width="1.8" fill="none"/>
      ${[
        [22, '1', 'Governor', 'Chairperson', 'var(--dg-cream)', 'var(--dg-gold)'],
        [151, '4', 'Deputy Govs', 'Full-time', 'var(--dg-blue-soft)', 'var(--dg-blue)'],
        [280, '10', 'Non-Official', 'Various fields', 'var(--dg-soft)', 'var(--dg-green)'],
        [409, '2', 'Govt. Officials', 'Min. of Finance', 'var(--dg-card)', 'var(--dg-line-strong)'],
        [538, '4', 'Local Boards', '4 regional zones', 'var(--dg-pink)', 'var(--dg-bad)']
      ].map(([x, n, t1, t2, bg, br]) => `
        <rect x="${x}" y="72" width="120" height="76" rx="11" fill="${bg}" stroke="${br}" stroke-width="1.5"/>
        <text x="${x+60}" y="102" text-anchor="middle" font-size="22" font-weight="800" fill="var(--dg-ink)">${n}</text>
        <text x="${x+60}" y="121" text-anchor="middle" class="dg-micro-b">${t1}</text>
        <text x="${x+60}" y="136" text-anchor="middle" class="dg-micro">${t2}</text>
      `).join('')}
    </svg>`
  },

  pg_e76_banking_tree: {
    title: 'Indian Banking System Classification (RBI Act, 1934) (PDF p.76)',
    caption: 'Second Schedule banks are Scheduled Banks (Commercial: profit-making; Cooperative: non-profit, depositors are owners). India currently has 12 PSBs.',
    svg: `<svg viewBox="0 0 680 218" class="dg-svg" role="img" aria-label="RBI Act 1934 banking system hierarchy">
      <rect width="680" height="218" rx="16" fill="var(--dg-bg)"/>
      <rect x="200" y="12" width="280" height="30" rx="15" fill="var(--dg-forest)"/>
      <text x="340" y="31" text-anchor="middle" fill="#fffceb" font-size="11.5" font-weight="700">RBI ACT, 1934 · BANKING SYSTEM</text>
      <path d="M340 42v12M200 54h280M200 54v12M480 54v12" stroke="var(--dg-line-strong)" stroke-width="1.8" fill="none"/>
      <rect x="96" y="66" width="208" height="28" rx="8" fill="var(--dg-cream)" stroke="var(--dg-gold)" stroke-width="1.5"/>
      <text x="200" y="84" text-anchor="middle" class="dg-micro-b">Scheduled Banks (2nd Sch.)</text>
      <rect x="376" y="66" width="208" height="28" rx="8" fill="var(--dg-blue-soft)" stroke="var(--dg-blue)" stroke-width="1.5"/>
      <text x="480" y="84" text-anchor="middle" class="dg-micro-b">Non-Scheduled Banks</text>

      <path d="M200 94v12M480 94v12" stroke="var(--dg-line-strong)" stroke-width="1.6"/>
      <rect x="108" y="106" width="184" height="26" rx="8" fill="var(--dg-card)" stroke="var(--dg-line-strong)"/>
      <text x="200" y="123" text-anchor="middle" class="dg-micro-b">Commercial Banks · Profit</text>
      <rect x="388" y="106" width="184" height="26" rx="8" fill="var(--dg-card)" stroke="var(--dg-line-strong)"/>
      <text x="480" y="123" text-anchor="middle" class="dg-micro-b">Cooperative Banks · Non-Profit</text>

      <path d="M200 132v14M100 146h210M100 146v12M205 146v12M310 146v12M480 132v26" stroke="var(--dg-line-strong)" stroke-width="1.6" fill="none"/>
      <rect x="28" y="158" width="136" height="48" rx="10" fill="var(--dg-soft)" stroke="var(--dg-green)" stroke-width="1.4"/>
      <text x="96" y="177" text-anchor="middle" class="dg-micro-b">Public Sector</text>
      <text x="96" y="194" text-anchor="middle" class="dg-micro">12 Nationalised PSBs</text>

      <rect x="172" y="158" width="96" height="48" rx="10" fill="var(--dg-blue-soft)" stroke="var(--dg-blue)" stroke-width="1.4"/>
      <text x="220" y="177" text-anchor="middle" class="dg-micro-b">Private (IN)</text>
      <text x="220" y="194" text-anchor="middle" class="dg-micro">HDFC, Kotak</text>

      <rect x="276" y="158" width="96" height="48" rx="10" fill="var(--dg-pink)" stroke="var(--dg-bad)" stroke-width="1.4"/>
      <text x="324" y="177" text-anchor="middle" class="dg-micro-b">Foreign</text>
      <text x="324" y="194" text-anchor="middle" class="dg-micro">Citi, HSBC</text>

      <rect x="394" y="158" width="172" height="48" rx="10" fill="var(--dg-cream)" stroke="var(--dg-gold)" stroke-width="1.4"/>
      <text x="480" y="177" text-anchor="middle" class="dg-micro-b">Depositors = Owners</text>
      <text x="480" y="194" text-anchor="middle" class="dg-micro">Urban (UCB) · Rural Coop</text>
    </svg>`
  },

  pg_e85_liquidity_trap: {
    title: 'Keynesian Liquidity Trap Curve (PDF p.85)',
    caption: 'At very low interest rate (r_min), the speculative money demand curve turns horizontal (infinite elasticity) — extra cash is hoarded, making monetary policy ineffective.',
    svg: `<svg viewBox="0 0 680 186" class="dg-svg" role="img" aria-label="Liquidity preference curve flattening horizontally at r min showing liquidity trap">
      <rect width="680" height="186" rx="16" fill="var(--dg-bg)"/>
      <line x1="88" y1="24" x2="88" y2="152" stroke="var(--dg-line-strong)" stroke-width="1.8"/>
      <line x1="88" y1="152" x2="328" y2="152" stroke="var(--dg-line-strong)" stroke-width="1.8"/>
      <line x1="88" y1="126" x2="322" y2="126" stroke="var(--dg-line-strong)" stroke-dasharray="4 3"/>
      <path d="M98 38 Q126 122 214 126 L316 126" fill="none" stroke="var(--dg-bad)" stroke-width="2.6"/>
      <text x="80" y="42" text-anchor="end" class="dg-micro-b">r_max</text>
      <text x="80" y="130" text-anchor="end" class="dg-micro-b">r_min</text>
      <text x="262" y="116" text-anchor="middle" class="dg-micro-b">Liquidity Trap</text>
      <text x="262" y="141" text-anchor="middle" class="dg-micro">Horizontal (∞ elastic)</text>
      <text x="208" y="170" text-anchor="middle" class="dg-micro">Speculative Demand for Money (M_s)</text>
      <text x="48" y="88" text-anchor="middle" class="dg-micro" transform="rotate(-90 48 88)">Interest Rate (r)</text>

      <rect x="358" y="28" width="302" height="128" rx="12" fill="var(--dg-card)" stroke="var(--dg-line-strong)"/>
      <text x="509" y="52" text-anchor="middle" class="dg-head-r">KEYNESIAN FORMULA</text>
      <rect x="380" y="62" width="258" height="36" rx="8" fill="var(--dg-pink)" stroke="var(--dg-bad)" stroke-width="1.3"/>
      <text x="509" y="84" text-anchor="middle" class="dg-tiny-bold">M_s = (r_max − r) ÷ (r − r_min)</text>
      <text x="376" y="116" class="dg-micro">• As r → r_min, M_s → ∞ (cash hoarding)</text>
      <text x="376" y="133" class="dg-micro">• Monetary policy becomes ineffective</text>
      <text x="376" y="149" class="dg-micro">• Fiscal stimulus needed to lift demand</text>
    </svg>`
  },

  pg_e99_bop: {
    title: 'Balance of Payments (BoP) Structure (PDF p.99)',
    caption: 'BoP records every economic transaction between a country and the rest of the world via the Current Account and Capital Account.',
    svg: `<svg viewBox="0 0 680 188" class="dg-svg" role="img" aria-label="Balance of Payments tree split into Current Account and Capital Account">
      <rect width="680" height="188" rx="16" fill="var(--dg-bg)"/>
      <rect x="210" y="12" width="260" height="32" rx="16" fill="var(--dg-forest)"/>
      <text x="340" y="32" text-anchor="middle" fill="#fffceb" font-size="11.5" font-weight="700">BALANCE OF PAYMENTS (BoP)</text>
      <path d="M340 44v14M176 58h328M176 58v12M504 58v12" stroke="var(--dg-line-strong)" stroke-width="1.8" fill="none"/>

      <rect x="26" y="70" width="300" height="104" rx="12" fill="var(--dg-pink)" stroke="var(--dg-bad)" stroke-width="1.5"/>
      <text x="176" y="92" text-anchor="middle" class="dg-head-r">CURRENT ACCOUNT</text>
      <text x="46" y="115" class="dg-micro-b">1. Trade in Goods (Visible / Merchandise)</text>
      <text x="46" y="136" class="dg-micro-b">2. Trade in Services (Invisible + Income)</text>
      <text x="46" y="157" class="dg-micro-b">3. Transfers (Remittances, Grants, Gifts)</text>

      <rect x="354" y="70" width="300" height="104" rx="12" fill="var(--dg-blue-soft)" stroke="var(--dg-blue)" stroke-width="1.5"/>
      <text x="504" y="92" text-anchor="middle" class="dg-head-b">CAPITAL ACCOUNT</text>
      <text x="374" y="115" class="dg-micro-b">1. Foreign Investment (FDI &amp; FPI / FII)</text>
      <text x="374" y="136" class="dg-micro-b">2. External Assistance, ECB &amp; NRI Deposits</text>
      <text x="374" y="157" class="dg-micro-b">3. Other Capital Flows &amp; Forex Reserves</text>
    </svg>`
  },

  pg_e119_nip: {
    title: 'National Infrastructure Pipeline (NIP 2020–25 · ₹111 Lakh Cr) (PDF p.119)',
    caption: 'Funding share: Centre 39%, States 39%, Private Sector 22%. Energy (₹25L Cr) and Roads (₹20L Cr) lead sectoral allocations.',
    svg: `<svg viewBox="0 0 680 226" class="dg-svg" role="img" aria-label="NIP 2020-25 funding share bar and sectoral investment bars in lakh crore rupees">
      <rect width="680" height="226" rx="16" fill="var(--dg-bg)"/>
      <text x="340" y="22" text-anchor="middle" class="dg-kicker">NIP FUNDING SHARE (2020–25 · ₹111 LAKH CR)</text>
      <rect x="44" y="32" width="231" height="24" rx="6" fill="var(--dg-bad)"/>
      <text x="159" y="48" text-anchor="middle" fill="#fffceb" font-size="11" font-weight="700">Centre · 39%</text>
      <rect x="279" y="32" width="231" height="24" rx="6" fill="var(--dg-blue)"/>
      <text x="394" y="48" text-anchor="middle" fill="#fffceb" font-size="11" font-weight="700">State · 39%</text>
      <rect x="514" y="32" width="122" height="24" rx="6" fill="var(--dg-green)"/>
      <text x="575" y="48" text-anchor="middle" fill="#fffceb" font-size="11" font-weight="700">Private · 22%</text>

      <text x="340" y="76" text-anchor="middle" class="dg-kicker">MAJOR SECTORS (₹ LAKH CRORE)</text>
      ${[
        ['Energy', 25, 'var(--dg-gold)'],
        ['Roads', 20, 'var(--dg-green)'],
        ['Irrigation / Rural / Agri', 16, 'var(--dg-blue)'],
        ['Mobility (Urban)', 16, 'var(--dg-blue)'],
        ['Railways', 14, 'var(--dg-bad)'],
        ['Digital Infrastructure', 3.2, 'var(--dg-green)'],
        ['Ports & Airports', 2.5, 'var(--dg-gold)']
      ].map(([lbl, val, col], i) => `
        <text x="200" y="${98 + i * 18}" text-anchor="end" class="dg-micro-b">${lbl}</text>
        <rect x="210" y="${88 + i * 18}" width="${Math.max(12, Math.round(val * 15.2))}" height="12" rx="4" fill="${col}"/>
        <text x="${216 + Math.max(12, Math.round(val * 15.2))}" y="${98 + i * 18}" class="dg-micro-b">₹${val} L Cr</text>
      `).join('')}
    </svg>`
  },

  pg_e12_mp_mc: {
    title: 'Marginal Product (MP) vs Marginal Cost (MC) Mirror Curves (PDF p.12)',
    caption: 'MP rises to a peak then falls (diminishing returns); MC is its mirror image — falling to a minimum right where MP peaks, then rising.',
    svg: `<svg viewBox="0 0 680 218" class="dg-svg" role="img" aria-label="Stacked mirror curves showing Marginal Product peaking where Marginal Cost reaches its minimum">
      <rect width="680" height="218" rx="16" fill="var(--dg-bg)"/>
      <text x="340" y="22" text-anchor="middle" class="dg-kicker">MIRROR RELATIONSHIP · MP PEAK = MC MINIMUM</text>
      <line x1="150" y1="36" x2="150" y2="104" stroke="var(--dg-line-strong)" stroke-width="1.6"/>
      <line x1="150" y1="104" x2="540" y2="104" stroke="var(--dg-line-strong)" stroke-width="1.6"/>
      <path d="M180 86 Q280 20 390 104 Q410 118 426 124" fill="none" stroke="var(--dg-bad)" stroke-width="2.6"/>
      <text x="140" y="54" text-anchor="end" class="dg-micro-b">Graph (a)</text>
      <text x="140" y="68" text-anchor="end" class="dg-micro">Marginal Prod.</text>
      <text x="536" y="96" text-anchor="end" class="dg-micro">Labour (L)</text>
      <text x="434" y="100" class="dg-micro-b">MP</text>

      <line x1="150" y1="122" x2="150" y2="196" stroke="var(--dg-line-strong)" stroke-width="1.6"/>
      <line x1="150" y1="196" x2="540" y2="196" stroke="var(--dg-line-strong)" stroke-width="1.6"/>
      <path d="M180 144 Q280 222 440 130" fill="none" stroke="var(--dg-blue)" stroke-width="2.6"/>
      <text x="140" y="152" text-anchor="end" class="dg-micro-b">Graph (b)</text>
      <text x="140" y="166" text-anchor="end" class="dg-micro">Marginal Cost</text>
      <text x="536" y="188" text-anchor="end" class="dg-micro">Quantity (Q)</text>
      <text x="448" y="133" class="dg-micro-b">MC</text>

      <line x1="286" y1="42" x2="286" y2="196" stroke="var(--dg-gold)" stroke-width="1.8" stroke-dasharray="4 3"/>
      <circle cx="286" cy="54" r="4.5" fill="var(--dg-bad)"/>
      <circle cx="286" cy="182" r="4.5" fill="var(--dg-blue)"/>
      <text x="296" y="48" class="dg-micro-y">MP Peak</text>
      <text x="296" y="188" class="dg-micro-y">MC Min</text>
    </svg>`
  },

  pg_e71_mint_currency: {
    title: 'Currency Printing Presses & Coin Mint Marks in India (PDF p.71)',
    caption: 'Four banknote printing presses (Nasik, Dewas, Mysore, Salboni) and four coin mints identified by the mark stamped beneath the year.',
    svg: `<svg viewBox="0 0 680 186" class="dg-svg" role="img" aria-label="India currency printing presses and four coin minting marks">
      <rect width="680" height="186" rx="16" fill="var(--dg-bg)"/>
      <rect x="20" y="18" width="310" height="150" rx="12" fill="var(--dg-card)" stroke="var(--dg-green)" stroke-width="1.4"/>
      <text x="175" y="40" text-anchor="middle" class="dg-head-g">CURRENCY PRINTING PRESSES (4)</text>
      <text x="175" y="56" text-anchor="middle" class="dg-micro">Banknotes (100% cotton) · RBI except ₹1 note</text>
      ${[
        [34, 72, 'Nasik', 'Maharashtra (GOI)'],
        [182, 72, 'Dewas', 'Madhya Pradesh (GOI)'],
        [34, 118, 'Mysore', 'Karnataka (BRBNMPL)'],
        [182, 118, 'Salboni', 'West Bengal (BRBNMPL)']
      ].map(([x, y, c, s]) => `
        <rect x="${x}" y="${y}" width="134" height="38" rx="8" fill="var(--dg-soft)" stroke="var(--dg-green)" stroke-width="1"/>
        <text x="${x+67}" y="${y+16}" text-anchor="middle" class="dg-tiny-bold">${c}</text>
        <text x="${x+67}" y="${y+30}" text-anchor="middle" class="dg-micro">${s}</text>
      `).join('')}

      <rect x="350" y="18" width="310" height="150" rx="12" fill="var(--dg-card)" stroke="var(--dg-gold)" stroke-width="1.4"/>
      <text x="505" y="40" text-anchor="middle" class="dg-head-y">COIN MINTS &amp; MARKS (4)</text>
      <text x="505" y="56" text-anchor="middle" class="dg-micro">Check tiny mark below the year on coin</text>
      ${[
        [364, 72, '◆', 'Mumbai', 'Diamond mark'],
        [512, 72, '★', 'Hyderabad', 'Star mark'],
        [364, 118, '—', 'Kolkata', 'No mark'],
        [512, 118, '●', 'Noida', 'Round dot mark']
      ].map(([x, y, sym, c, s]) => `
        <rect x="${x}" y="${y}" width="134" height="38" rx="8" fill="var(--dg-cream)" stroke="var(--dg-gold)" stroke-width="1"/>
        <text x="${x+24}" y="${y+24}" text-anchor="middle" font-size="16" font-weight="800" fill="var(--dg-gold-ink)">${sym}</text>
        <text x="${x+82}" y="${y+16}" text-anchor="middle" class="dg-tiny-bold">${c}</text>
        <text x="${x+82}" y="${y+30}" text-anchor="middle" class="dg-micro">${s}</text>
      `).join('')}
    </svg>`
  },

  pg_e79_mudra: {
    title: 'PMMY (MUDRA) Loan Categories — 4 Tiers (PDF p.79)',
    caption: 'Pradhan Mantri Mudra Yojana (8 April 2015, 100% funded by SIDBI) provides collateral-free micro-enterprise loans up to ₹20 lakh.',
    svg: `<svg viewBox="0 0 680 156" class="dg-svg" role="img" aria-label="PMMY MUDRA four loan categories: Shishu, Kishor, Tarun, and Tarun Plus">
      <rect width="680" height="156" rx="16" fill="var(--dg-bg)"/>
      <rect x="190" y="14" width="300" height="30" rx="15" fill="var(--dg-forest)"/>
      <text x="340" y="33" text-anchor="middle" fill="#fffceb" font-size="11.5" font-weight="700">MUDRA LOANS · 4 CATEGORIES</text>
      ${[
        [20, 'SHISHU', 'Up to ₹50,000', 'New micro units', 'var(--dg-cream)', 'var(--dg-gold)'],
        [182, 'KISHOR', '₹50K – ₹5 Lakh', 'Growing units', 'var(--dg-blue-soft)', 'var(--dg-blue)'],
        [344, 'TARUN', '₹5 – ₹10 Lakh', 'Expanding units', 'var(--dg-soft)', 'var(--dg-green)'],
        [506, 'TARUN PLUS', '₹10 – ₹20 Lakh', 'Repaid Tarun tier', 'var(--dg-pink)', 'var(--dg-bad)']
      ].map(([x, t, amt, sub, bg, br], i) => `
        <rect x="${x}" y="58" width="154" height="82" rx="12" fill="${bg}" stroke="${br}" stroke-width="1.5"/>
        <text x="${x+77}" y="80" text-anchor="middle" class="dg-kicker">${t}</text>
        <text x="${x+77}" y="105" text-anchor="middle" font-size="14" font-weight="800" fill="var(--dg-ink)">${amt}</text>
        <text x="${x+77}" y="126" text-anchor="middle" class="dg-micro">${sub}</text>
        ${i < 3 ? `<path d="M${x+156} 99 h6" stroke="var(--dg-line-strong)" stroke-width="2"/>` : ''}
      `).join('')}
    </svg>`
  },

  pg_e83_bank_balance: {
    title: 'How Banks Work: Liability vs Asset & Liquidity Order (PDF p.83)',
    caption: 'Deposits must be returned to customers (Bank’s Liability); Loans earn interest income (Bank’s Asset). Spread = Lending Rate − Deposit Rate.',
    svg: `<svg viewBox="0 0 680 198" class="dg-svg" role="img" aria-label="How banks work with deposits as liabilities, loans as assets, and liquidity order">
      <rect width="680" height="198" rx="16" fill="var(--dg-bg)"/>
      <text x="340" y="22" text-anchor="middle" class="dg-kicker">LIQUIDITY ORDER:  CASH  &gt;  GOLD  &gt;  CHEQUE  &gt;  BOND</text>
      <rect x="24" y="38" width="212" height="142" rx="12" fill="var(--dg-cream)" stroke="var(--dg-gold)" stroke-width="1.5"/>
      <text x="130" y="60" text-anchor="middle" class="dg-head-y">BANK’S LIABILITY</text>
      <text x="130" y="77" text-anchor="middle" class="dg-micro-b">Customer Deposits (must repay)</text>
      <rect x="40" y="88" width="180" height="36" rx="8" fill="var(--dg-card)" stroke="var(--dg-line-strong)"/>
      <text x="130" y="104" text-anchor="middle" class="dg-micro-b">Savings A/c · 3–4% int.</text>
      <text x="130" y="117" text-anchor="middle" class="dg-micro">Demand Deposit (liquid)</text>
      <rect x="40" y="132" width="180" height="36" rx="8" fill="var(--dg-card)" stroke="var(--dg-line-strong)"/>
      <text x="130" y="148" text-anchor="middle" class="dg-micro-b">Fixed Deposit (FD) · 6–7%</text>
      <text x="130" y="161" text-anchor="middle" class="dg-micro">Time / Term Deposit</text>

      <path d="M238 108 h34 m-6-5 6 5 -6 5" stroke="var(--dg-gold)" stroke-width="2.2" fill="none"/>
      <rect x="276" y="66" width="128" height="84" rx="14" fill="var(--dg-forest)"/>
      <text x="340" y="96" text-anchor="middle" fill="#ffcf66" font-size="11" font-weight="700">BANK</text>
      <text x="340" y="115" text-anchor="middle" fill="#fffceb" font-size="11" font-weight="700">Spread =</text>
      <text x="340" y="131" text-anchor="middle" fill="#fffceb" font-size="10">Loan % − Dep %</text>
      <path d="M406 108 h34 m-6-5 6 5 -6 5" stroke="var(--dg-green)" stroke-width="2.2" fill="none"/>

      <rect x="444" y="38" width="212" height="142" rx="12" fill="var(--dg-soft)" stroke="var(--dg-green)" stroke-width="1.5"/>
      <text x="550" y="60" text-anchor="middle" class="dg-head-g">BANK’S ASSET</text>
      <text x="550" y="77" text-anchor="middle" class="dg-micro-b">Loans Given (earns interest)</text>
      <rect x="460" y="92" width="180" height="72" rx="8" fill="var(--dg-card)" stroke="var(--dg-line-strong)"/>
      <text x="550" y="114" text-anchor="middle" class="dg-micro-b">Example Spread:</text>
      <text x="550" y="132" text-anchor="middle" class="dg-tiny-bold">9% (loan) − 4% (deposit)</text>
      <text x="550" y="150" text-anchor="middle" class="dg-micro-g">= 5% Net Interest Spread</text>
    </svg>`
  },

  pg_e113_poverty_wave: {
    title: 'Three Types of Poverty Relative to the Poverty Line (PDF p.113)',
    caption: 'Usually Poor stay below the line; Churning Poor move in and out; Occasionally Poor stay above most of the time.',
    svg: `<svg viewBox="0 0 680 176" class="dg-svg" role="img" aria-label="Wave diagram comparing Usually Poor, Churning Poor, and Occasionally Poor relative to the poverty line">
      <rect width="680" height="176" rx="16" fill="var(--dg-bg)"/>
      <line x1="28" y1="86" x2="652" y2="86" stroke="var(--dg-ink)" stroke-width="1.8" stroke-dasharray="6 4"/>
      <text x="34" y="77" class="dg-micro-b">POVERTY LINE</text>
      <path d="M28 96 Q110 156 196 86 Q240 42 292 86 Q340 132 390 86 Q430 58 470 54 Q525 22 586 58 Q620 74 652 50" fill="none" stroke="var(--dg-gold)" stroke-width="3.2"/>
      <circle cx="110" cy="126" r="6" fill="var(--dg-bad)"/>
      <circle cx="340" cy="108" r="6" fill="var(--dg-blue)"/>
      <circle cx="525" cy="40" r="6" fill="var(--dg-green)"/>
      <text x="116" y="150" text-anchor="middle" class="dg-tiny-bold" fill="var(--dg-bad)">USUALLY POOR</text>
      <text x="116" y="164" text-anchor="middle" class="dg-micro">Normally below line</text>
      <text x="340" y="150" text-anchor="middle" class="dg-tiny-bold" fill="var(--dg-blue)">CHURNING POOR</text>
      <text x="340" y="164" text-anchor="middle" class="dg-micro">Move in &amp; out of line</text>
      <text x="546" y="150" text-anchor="middle" class="dg-tiny-bold" fill="var(--dg-green)">OCCASIONALLY POOR</text>
      <text x="546" y="164" text-anchor="middle" class="dg-micro">Normally above line</text>
    </svg>`
  },

  pg_e118_sez_wheel: {
    title: 'Six Objectives of Special Economic Zones (SEZs) (PDF p.118)',
    caption: 'SEZ Policy 2000 · SEZ Act 2005 · Asia’s first EPZ set up at Kandla, Gujarat (1965). Note MAT & Section 10AA sunset (1 Apr 2020).',
    svg: `<svg viewBox="0 0 680 172" class="dg-svg" role="img" aria-label="Six objectives of Special Economic Zones: exports, promotion, investment, jobs, forex, infrastructure">
      <rect width="680" height="172" rx="16" fill="var(--dg-bg)"/>
      <text x="340" y="22" text-anchor="middle" class="dg-kicker">SEZ · SIX CORE OBJECTIVES (POLICY 2000 · ACT 2005)</text>
      ${[
        [24, 36, '01', 'Increase Exports', 'var(--dg-pink)', 'var(--dg-bad)'],
        [236, 36, '02', 'Promote Trade & Industry', 'var(--dg-cream)', 'var(--dg-gold)'],
        [448, 36, '03', 'Attract Investment (FDI)', 'var(--dg-blue-soft)', 'var(--dg-blue)'],
        [24, 102, '04', 'Employment Generation', 'var(--dg-soft)', 'var(--dg-green)'],
        [236, 102, '05', 'Earn Foreign Exchange', 'var(--dg-blue-soft)', 'var(--dg-blue)'],
        [448, 102, '06', 'Infrastructure Development', 'var(--dg-cream)', 'var(--dg-gold)']
      ].map(([x, y, n, lbl, bg, br]) => `
        <rect x="${x}" y="${y}" width="204" height="52" rx="11" fill="${bg}" stroke="${br}" stroke-width="1.4"/>
        <circle cx="${x+28}" cy="${y+26}" r="14" fill="var(--dg-forest)"/>
        <text x="${x+28}" y="${y+30}" text-anchor="middle" fill="#fffceb" font-size="11" font-weight="800">${n}</text>
        <text x="${x+122}" y="${y+30}" text-anchor="middle" class="dg-micro-b">${lbl}</text>
      `).join('')}
    </svg>`
  },

  pg_e13_indifference: {
    title: 'Indifference Curve — Chai & Samosa (PDF p.13)',
    caption: 'Convex to the origin (diminishing MRS): moving from A→B→C→D, the consumer sacrifices fewer Samosas (6 → 2 → 1) for each extra Chai.',
    svg: `<svg viewBox="0 0 680 184" class="dg-svg" role="img" aria-label="Indifference curve plotting Chai vs Samosa combinations A, B, C, and D">
      <line x1="92" y1="24" x2="92" y2="152" stroke="var(--dg-line-strong)" stroke-width="1.8"/>
      <line x1="92" y1="152" x2="360" y2="152" stroke="var(--dg-line-strong)" stroke-width="1.8"/>
      <text x="72" y="90" text-anchor="middle" class="dg-tiny-bold" transform="rotate(-90 72 90)">Samosa</text>
      <text x="226" y="172" text-anchor="middle" class="dg-tiny-bold">Chai (cups)</text>
      <path d="M126 34 C150 96 208 118 334 134" fill="none" stroke="var(--dg-green)" stroke-width="2.6"/>
      <text x="342" y="138" class="dg-tiny-bold" fill="var(--dg-green)">IC</text>
      <line x1="92" y1="40" x2="128" y2="40" stroke="var(--dg-line)" stroke-dasharray="3 3"/>
      <line x1="128" y1="40" x2="128" y2="152" stroke="var(--dg-line)" stroke-dasharray="3 3"/>
      <line x1="92" y1="90" x2="176" y2="90" stroke="var(--dg-line)" stroke-dasharray="3 3"/>
      <line x1="176" y1="90" x2="176" y2="152" stroke="var(--dg-line)" stroke-dasharray="3 3"/>
      <line x1="92" y1="112" x2="232" y2="112" stroke="var(--dg-line)" stroke-dasharray="3 3"/>
      <line x1="232" y1="112" x2="232" y2="152" stroke="var(--dg-line)" stroke-dasharray="3 3"/>
      <line x1="92" y1="124" x2="288" y2="124" stroke="var(--dg-line)" stroke-dasharray="3 3"/>
      <line x1="288" y1="124" x2="288" y2="152" stroke="var(--dg-line)" stroke-dasharray="3 3"/>
      <circle cx="128" cy="40" r="4.5" fill="var(--dg-gold)"/>
      <circle cx="176" cy="90" r="4.5" fill="var(--dg-gold)"/>
      <circle cx="232" cy="112" r="4.5" fill="var(--dg-gold)"/>
      <circle cx="288" cy="124" r="4.5" fill="var(--dg-gold)"/>
      <text x="142" y="42" class="dg-micro-b">A (1, 12)</text>
      <text x="190" y="88" class="dg-micro-b">B (2, 6)</text>
      <text x="242" y="106" class="dg-micro-b">C (3, 4)</text>
      <text x="292" y="118" class="dg-micro-b">D (4, 3)</text>
      <rect x="404" y="34" width="248" height="114" rx="12" fill="var(--dg-card)" stroke="var(--dg-line-strong)"/>
      <text x="528" y="60" text-anchor="middle" class="dg-head-g">IC KEY PROPERTIES</text>
      <text x="528" y="80" text-anchor="middle" class="dg-tiny-bold">MRS = Δ Sacrifice ÷ Δ Gain</text>
      <text x="528" y="102" text-anchor="middle" class="dg-micro">Convex to origin (diminishing MRS)</text>
      <text x="528" y="119" text-anchor="middle" class="dg-micro">Two ICs NEVER intersect</text>
      <text x="528" y="136" text-anchor="middle" class="dg-micro">Higher IC = Higher satisfaction</text>
    </svg>`
  },

  pg_e16_curves: {
    title: 'Supply, Equilibrium & Perfectly Elastic Demand (PDF p.16)',
    caption: 'Positive-sloping Supply Curve (Price ↑ → Supply ↑), Market Clearing Equilibrium (Qd = Qs), and Horizontal Perfectly Elastic Demand (e = ∞).',
    svg: `<svg viewBox="0 0 680 176" class="dg-svg" role="img" aria-label="Three curves: Supply, Equilibrium, and Perfectly Elastic Demand">
      <rect x="18" y="18" width="202" height="140" rx="12" fill="var(--dg-card)" stroke="var(--dg-line-strong)"/>
      <text x="119" y="38" text-anchor="middle" class="dg-head-g">SUPPLY CURVE</text>
      <line x1="50" y1="50" x2="50" y2="128" stroke="var(--dg-line-strong)" stroke-width="1.5"/>
      <line x1="50" y1="128" x2="194" y2="128" stroke="var(--dg-line-strong)" stroke-width="1.5"/>
      <path d="M62 118 Q128 96 184 56" fill="none" stroke="var(--dg-green)" stroke-width="2.4"/>
      <text x="160" y="64" class="dg-micro-b" fill="var(--dg-green)">S</text>
      <text x="119" y="145" text-anchor="middle" class="dg-micro">Price ↑ → Supply ↑ (Direct)</text>

      <rect x="239" y="18" width="202" height="140" rx="12" fill="var(--dg-card)" stroke="var(--dg-line-strong)"/>
      <text x="340" y="38" text-anchor="middle" class="dg-head-y">EQUILIBRIUM</text>
      <line x1="271" y1="50" x2="271" y2="128" stroke="var(--dg-line-strong)" stroke-width="1.5"/>
      <line x1="271" y1="128" x2="415" y2="128" stroke="var(--dg-line-strong)" stroke-width="1.5"/>
      <line x1="286" y1="58" x2="400" y2="118" stroke="var(--dg-bad)" stroke-width="2.2"/>
      <line x1="286" y1="118" x2="400" y2="58" stroke="var(--dg-green)" stroke-width="2.2"/>
      <circle cx="343" cy="88" r="4.5" fill="var(--dg-gold)"/>
      <text x="356" y="88" class="dg-micro-b">E</text>
      <text x="340" y="145" text-anchor="middle" class="dg-micro">Qd = Qs (Market Clearing)</text>

      <rect x="460" y="18" width="202" height="140" rx="12" fill="var(--dg-card)" stroke="var(--dg-line-strong)"/>
      <text x="561" y="38" text-anchor="middle" class="dg-head-b">PERFECTLY ELASTIC</text>
      <line x1="492" y1="50" x2="492" y2="128" stroke="var(--dg-line-strong)" stroke-width="1.5"/>
      <line x1="492" y1="128" x2="636" y2="128" stroke="var(--dg-line-strong)" stroke-width="1.5"/>
      <line x1="492" y1="86" x2="626" y2="86" stroke="var(--dg-blue)" stroke-width="2.6"/>
      <text x="559" y="76" text-anchor="middle" class="dg-tiny-bold" fill="var(--dg-blue)">e = ∞ (Horizontal)</text>
      <text x="561" y="145" text-anchor="middle" class="dg-micro">Tiny P ↑ → Demand drops to 0</text>
    </svg>`
  },

  pg_e21_cross_mp_mc: {
    title: 'Cross-Price, Marginal Product & Marginal Cost (PDF p.21)',
    caption: 'Complementary goods show negative cross-price elasticity (P of Y ↑ → Qty of X ↓); MP peaks then falls, while MC is U-shaped.',
    svg: `<svg viewBox="0 0 680 176" class="dg-svg" role="img" aria-label="Three curves: Cross-Price Elasticity, Marginal Product, and Marginal Cost">
      <rect x="18" y="18" width="202" height="140" rx="12" fill="var(--dg-card)" stroke="var(--dg-line-strong)"/>
      <text x="119" y="38" text-anchor="middle" class="dg-head-b">CROSS-PRICE (COMP.)</text>
      <line x1="50" y1="50" x2="50" y2="126" stroke="var(--dg-line-strong)" stroke-width="1.5"/>
      <line x1="50" y1="126" x2="194" y2="126" stroke="var(--dg-line-strong)" stroke-width="1.5"/>
      <line x1="66" y1="58" x2="182" y2="116" stroke="var(--dg-blue)" stroke-width="2.4"/>
      <text x="119" y="144" text-anchor="middle" class="dg-micro">Negative: P(Y) ↑ → Q(X) ↓</text>

      <rect x="239" y="18" width="202" height="140" rx="12" fill="var(--dg-card)" stroke="var(--dg-line-strong)"/>
      <text x="340" y="38" text-anchor="middle" class="dg-head-r">MARGINAL PRODUCT</text>
      <line x1="271" y1="50" x2="271" y2="126" stroke="var(--dg-line-strong)" stroke-width="1.5"/>
      <line x1="271" y1="108" x2="415" y2="108" stroke="var(--dg-line-strong)" stroke-width="1.4"/>
      <path d="M280 94 Q326 42 388 122" fill="none" stroke="var(--dg-bad)" stroke-width="2.4"/>
      <text x="340" y="144" text-anchor="middle" class="dg-micro">Rises → peaks → turns negative</text>

      <rect x="460" y="18" width="202" height="140" rx="12" fill="var(--dg-card)" stroke="var(--dg-line-strong)"/>
      <text x="561" y="38" text-anchor="middle" class="dg-head-g">MARGINAL COST (MC)</text>
      <line x1="492" y1="50" x2="492" y2="126" stroke="var(--dg-line-strong)" stroke-width="1.5"/>
      <line x1="492" y1="126" x2="636" y2="126" stroke="var(--dg-line-strong)" stroke-width="1.5"/>
      <path d="M502 90 Q540 138 622 58" fill="none" stroke="var(--dg-green)" stroke-width="2.4"/>
      <text x="561" y="144" text-anchor="middle" class="dg-micro">U-shaped short-run MC curve</text>
    </svg>`
  },

  pg_e22_afc_avc: {
    title: 'AFC (Rectangular Hyperbola) vs AVC (U-Shaped) (PDF p.22)',
    caption: 'AFC falls continuously as fixed cost is spread over more units (never hits zero); AVC falls then rises (U-shaped). ATC = AVC + AFC.',
    svg: `<svg viewBox="0 0 680 172" class="dg-svg" role="img" aria-label="AFC rectangular hyperbola and AVC U-shaped curves">
      <rect x="28" y="18" width="298" height="136" rx="12" fill="var(--dg-card)" stroke="var(--dg-line-strong)"/>
      <text x="177" y="40" text-anchor="middle" class="dg-head-r">AVERAGE FIXED COST (AFC)</text>
      <line x1="74" y1="52" x2="74" y2="124" stroke="var(--dg-line-strong)" stroke-width="1.6"/>
      <line x1="74" y1="124" x2="292" y2="124" stroke="var(--dg-line-strong)" stroke-width="1.6"/>
      <path d="M90 56 Q108 104 282 114" fill="none" stroke="var(--dg-bad)" stroke-width="2.5"/>
      <text x="272" y="106" class="dg-micro-b" fill="var(--dg-bad)">AFC</text>
      <text x="177" y="142" text-anchor="middle" class="dg-micro">TFC ÷ Output · Rectangular Hyperbola</text>

      <rect x="354" y="18" width="298" height="136" rx="12" fill="var(--dg-card)" stroke="var(--dg-line-strong)"/>
      <text x="503" y="40" text-anchor="middle" class="dg-head-y">AVERAGE VARIABLE COST (AVC)</text>
      <line x1="400" y1="52" x2="400" y2="124" stroke="var(--dg-line-strong)" stroke-width="1.6"/>
      <line x1="400" y1="124" x2="618" y2="124" stroke="var(--dg-line-strong)" stroke-width="1.6"/>
      <path d="M416 74 Q500 132 606 66" fill="none" stroke="var(--dg-gold)" stroke-width="2.5"/>
      <text x="602" y="60" class="dg-micro-b" fill="var(--dg-gold)">AVC</text>
      <text x="503" y="142" text-anchor="middle" class="dg-micro">TVC ÷ Output · U-Shaped · ATC = AVC + AFC</text>
    </svg>`
  },

  pg_e28_circular_flow: {
    title: 'Circular Flow of Income — Two-Sector Model (PDF p.28)',
    caption: 'Households supply factors (Land, Labour, Capital, Entrepreneur) to Firms for payments (Rent, Wages, Interest, Profit), then spend it back on goods & services.',
    svg: `<svg viewBox="0 0 680 182" class="dg-svg" role="img" aria-label="Circular flow of income between Households and Firms">
      <text x="340" y="24" text-anchor="middle" class="dg-kicker">PRODUCT METHOD · EXPENDITURE METHOD · INCOME METHOD</text>
      <rect x="44" y="64" width="160" height="62" rx="12" fill="var(--dg-soft)" stroke="var(--dg-green)" stroke-width="1.7"/>
      <text x="124" y="92" text-anchor="middle" class="dg-head-g">HOUSEHOLDS</text>
      <text x="124" y="109" text-anchor="middle" class="dg-micro">Own factors · Consume goods</text>
      <rect x="476" y="64" width="160" height="62" rx="12" fill="var(--dg-blue-soft)" stroke="var(--dg-blue)" stroke-width="1.7"/>
      <text x="556" y="92" text-anchor="middle" class="dg-head-b">FIRMS</text>
      <text x="556" y="109" text-anchor="middle" class="dg-micro">Produce goods · Pay incomes</text>
      <path d="M204 74 Q340 34 476 74" fill="none" stroke="var(--dg-gold)" stroke-width="2.2"/>
      <path d="M469 68 L477 74 L468 78" fill="none" stroke="var(--dg-gold)" stroke-width="2"/>
      <text x="340" y="47" text-anchor="middle" class="dg-micro-b">Consumer Expenditure (₹)  →  Goods &amp; Services</text>
      <path d="M476 116 Q340 156 204 116" fill="none" stroke="var(--dg-green)" stroke-width="2.2"/>
      <path d="M211 111 L203 116 L212 121" fill="none" stroke="var(--dg-green)" stroke-width="2"/>
      <text x="340" y="148" text-anchor="middle" class="dg-micro-b">← Wages, Rent, Interest, Profit  |  Factors of Production →</text>
      <rect x="148" y="158" width="384" height="18" rx="6" fill="var(--dg-card)" stroke="var(--dg-line)"/>
      <text x="340" y="170" text-anchor="middle" class="dg-micro">Leakages (money leaving flow): Savings · Taxes · Imports</text>
    </svg>`
  },

  pg_e61_phillips_stag: {
    title: 'Phillips Curve vs Stagflation (PDF p.61)',
    caption: 'Phillips Curve shows an inverse Inflation–Unemployment trade-off; Stagflation defies it (GDP ↓, Demand ↓, Unemployment ↑, Inflation ↑).',
    svg: `<svg viewBox="0 0 680 182" class="dg-svg" role="img" aria-label="Phillips curve and stagflation comparison">
      <rect x="20" y="18" width="346" height="146" rx="12" fill="var(--dg-card)" stroke="var(--dg-line-strong)"/>
      <text x="193" y="39" text-anchor="middle" class="dg-head-b">PHILLIPS CURVE (INVERSE)</text>
      <line x1="66" y1="50" x2="66" y2="132" stroke="var(--dg-line-strong)" stroke-width="1.6"/>
      <line x1="66" y1="132" x2="338" y2="132" stroke="var(--dg-line-strong)" stroke-width="1.6"/>
      <path d="M88 54 Q132 118 320 124" fill="none" stroke="var(--dg-blue)" stroke-width="2.5"/>
      <circle cx="116" cy="79" r="4.5" fill="var(--dg-bad)"/>
      <circle cx="216" cy="116" r="4.5" fill="var(--dg-green)"/>
      <text x="128" y="75" class="dg-micro-b">B: High Infl · Low Unemp</text>
      <text x="224" y="108" class="dg-micro-b">A: Low Infl · High Unemp</text>
      <text x="193" y="150" text-anchor="middle" class="dg-micro">Unemployment Rate % (horizontal) vs Inflation % (vertical)</text>

      <rect x="386" y="18" width="274" height="146" rx="12" fill="var(--dg-pink)" stroke="var(--dg-bad)" stroke-width="1.5"/>
      <text x="523" y="42" text-anchor="middle" class="dg-head-r">STAGFLATION (DEFIES CURVE)</text>
      <text x="523" y="61" text-anchor="middle" class="dg-micro">Stagnation + Inflation</text>
      <rect x="408" y="76" width="106" height="32" rx="8" fill="var(--dg-card)" stroke="var(--dg-bad)"/>
      <text x="461" y="96" text-anchor="middle" class="dg-tiny-bold">GDP ↓</text>
      <rect x="532" y="76" width="106" height="32" rx="8" fill="var(--dg-card)" stroke="var(--dg-bad)"/>
      <text x="585" y="96" text-anchor="middle" class="dg-tiny-bold">Demand ↓</text>
      <rect x="408" y="118" width="106" height="32" rx="8" fill="var(--dg-card)" stroke="var(--dg-gold)"/>
      <text x="461" y="138" text-anchor="middle" class="dg-tiny-bold">Unemployment ↑</text>
      <rect x="532" y="118" width="106" height="32" rx="8" fill="var(--dg-card)" stroke="var(--dg-gold)"/>
      <text x="585" y="138" text-anchor="middle" class="dg-tiny-bold">Inflation ↑</text>
    </svg>`
  },

  pg_e107_laundering: {
    title: 'Three Stages of Money Laundering (PDF p.107)',
    caption: 'Illegal proceeds enter the financial system (Placement), are disguised through complex transfers (Layering), and re-enter legally (Integration).',
    svg: `<svg viewBox="0 0 680 148" class="dg-svg" role="img" aria-label="Three stages of money laundering: Placement, Layering, Integration">
      <rect x="26" y="34" width="184" height="84" rx="14" fill="var(--dg-pink)" stroke="var(--dg-bad)" stroke-width="1.6"/>
      <text x="118" y="60" text-anchor="middle" class="dg-head-r">1. PLACEMENT</text>
      <text x="118" y="81" text-anchor="middle" class="dg-micro">Illegal cash enters</text>
      <text x="118" y="96" text-anchor="middle" class="dg-micro">the financial system</text>
      <path d="M214 76h28m-6-5 6 5-6 5" stroke="var(--dg-gold)" stroke-width="2.2" fill="none"/>
      <rect x="248" y="34" width="184" height="84" rx="14" fill="var(--dg-cream)" stroke="var(--dg-gold)" stroke-width="1.6"/>
      <text x="340" y="60" text-anchor="middle" class="dg-head-y">2. LAYERING</text>
      <text x="340" y="81" text-anchor="middle" class="dg-micro">Complex transfers hide</text>
      <text x="340" y="96" text-anchor="middle" class="dg-micro">origin from source</text>
      <path d="M436 76h28m-6-5 6 5-6 5" stroke="var(--dg-gold)" stroke-width="2.2" fill="none"/>
      <rect x="470" y="34" width="184" height="84" rx="14" fill="var(--dg-blue-soft)" stroke="var(--dg-blue)" stroke-width="1.6"/>
      <text x="562" y="60" text-anchor="middle" class="dg-head-b">3. INTEGRATION</text>
      <text x="562" y="81" text-anchor="middle" class="dg-micro">Funds re-enter economy</text>
      <text x="562" y="96" text-anchor="middle" class="dg-micro">appearing legitimate</text>
    </svg>`
  },

  pg_e115_epi_mvi: {
    title: 'Export Preparedness Index (EPI) 4 Pillars & MVI (PDF p.115)',
    caption: 'NITI Aayog EPI splits weight across Policy (20%), Business Ecosystem (40%), Export Ecosystem (20%), and Export Performance (20%).',
    svg: `<svg viewBox="0 0 680 184" class="dg-svg" role="img" aria-label="Export Preparedness Index 4 pillars with weights and UNGA MVI dimensions">
      <text x="340" y="24" text-anchor="middle" class="dg-kicker">NITI AAYOG · EXPORT PREPAREDNESS INDEX (EPI — 100%)</text>
      ${[
        [20, 'POLICY (20%)', 'Export Promo. (10%)', 'Institutional (10%)', '—', 'var(--dg-soft)', 'var(--dg-green)'],
        [182, 'BUSINESS ECO. (40%)', 'Business Env. (15%)', 'Infrastructure (10%)', 'Transport Conn. (15%)', 'var(--dg-cream)', 'var(--dg-gold)'],
        [344, 'EXPORT ECO. (20%)', 'Export Infra. (5%)', 'Trade Support (10%)', 'R&D Infra. (5%)', 'var(--dg-blue-soft)', 'var(--dg-blue)'],
        [506, 'PERFORMANCE (20%)', 'Growth & Orient. (10%)', 'Diversification (10%)', '—', 'var(--dg-pink)', 'var(--dg-bad)']
      ].map(([x, h, a, b, c, bg, br]) => `
        <rect x="${x}" y="36" width="154" height="90" rx="11" fill="${bg}" stroke="${br}" stroke-width="1.5"/>
        <text x="${x + 77}" y="58" text-anchor="middle" class="dg-micro-b">${h}</text>
        <text x="${x + 77}" y="78" text-anchor="middle" class="dg-micro">${a}</text>
        <text x="${x + 77}" y="94" text-anchor="middle" class="dg-micro">${b}</text>
        ${c !== '—' ? `<text x="${x + 77}" y="110" text-anchor="middle" class="dg-micro">${c}</text>` : ''}
      `).join('')}
      <rect x="20" y="138" width="640" height="32" rx="10" fill="var(--dg-card)" stroke="var(--dg-line-strong)"/>
      <text x="340" y="158" text-anchor="middle" class="dg-micro-b">UNGA MVI:  Vulnerability (Social · Economic · Environmental)  +  Resilience (Social · Economic · Environmental)</text>
    </svg>`
  },

  pg_e120_lorenz: {
    title: 'Lorenz Curve & Gini Coefficient (PDF p.120 / p.146)',
    caption: 'Gini = A ÷ (A + B), where A is the gap between the 45° Line of Perfect Equality and the Lorenz Curve. Range: 0 (equality) to 1 (inequality).',
    svg: `<svg viewBox="0 0 680 182" class="dg-svg" role="img" aria-label="Lorenz curve showing Line of Perfect Equality, area A, and area B">
      <line x1="120" y1="24" x2="120" y2="148" stroke="var(--dg-line-strong)" stroke-width="1.8"/>
      <line x1="120" y1="148" x2="310" y2="148" stroke="var(--dg-line-strong)" stroke-width="1.8"/>
      <polygon points="120,148 310,24 310,148" fill="var(--dg-bad)" fill-opacity="0.22"/>
      <path d="M120 148 Q242 138 310 24 Z" fill="var(--dg-green)" fill-opacity="0.28" stroke="var(--dg-green)" stroke-width="2.4"/>
      <line x1="120" y1="148" x2="310" y2="24" stroke="var(--dg-gold)" stroke-width="2" stroke-dasharray="5 3"/>
      <text x="208" y="102" class="dg-tiny-bold" fill="var(--dg-green)">A</text>
      <text x="266" y="128" class="dg-tiny-bold" fill="var(--dg-bad)">B</text>
      <text x="190" y="68" class="dg-micro-b" transform="rotate(-33 190 68)">45° Perfect Equality</text>
      <text x="215" y="166" text-anchor="middle" class="dg-micro">Cumulative % of Population (low → high)</text>
      <text x="96" y="86" text-anchor="middle" class="dg-micro" transform="rotate(-90 96 86)">% of Income</text>
      <rect x="378" y="34" width="268" height="114" rx="12" fill="var(--dg-card)" stroke="var(--dg-line-strong)"/>
      <text x="512" y="60" text-anchor="middle" class="dg-head-g">GINI COEFFICIENT</text>
      <text x="512" y="84" text-anchor="middle" class="dg-tiny-bold">Gini = A ÷ (A + B)</text>
      <text x="512" y="106" text-anchor="middle" class="dg-micro">0 = Perfect Equality (equal income)</text>
      <text x="512" y="123" text-anchor="middle" class="dg-micro">1 = Perfect Inequality (1 person holds all)</text>
      <text x="512" y="139" text-anchor="middle" class="dg-micro">Farther curve from 45° → higher inequality</text>
    </svg>`
  },

  pg_e145_hdi: {
    title: 'Human Development Index (HDI) Framework (PDF p.145)',
    caption: 'UNDP HDI (created 1990 by Mahbub ul Haq & Amartya Sen) combines 3 equal dimensions. HDR 2025: India ranked 130/193 (HDI 0.685).',
    svg: `<svg viewBox="0 0 680 182" class="dg-svg" role="img" aria-label="HDI framework with 3 dimensions feeding into HDI score">
      ${[
        [24, '1. LONG & HEALTHY LIFE', 'Life expectancy at birth', 'Life Expectancy Index', 'var(--dg-soft)', 'var(--dg-green)'],
        [78, '2. KNOWLEDGE', 'Expected + Mean yrs schooling', 'Education Index', 'var(--dg-blue-soft)', 'var(--dg-blue)'],
        [132, '3. STANDARD OF LIVING', 'GNI per capita (PPP $)', 'GNI Index', 'var(--dg-cream)', 'var(--dg-gold)']
      ].map(([y, d, ind, ix, bg, br]) => `
        <rect x="26" y="${y}" width="188" height="40" rx="10" fill="${bg}" stroke="${br}" stroke-width="1.5"/>
        <text x="120" y="${y + 24}" text-anchor="middle" class="dg-micro-b">${d}</text>
        <path d="M214 ${y + 20}h20" stroke="var(--dg-line-strong)" stroke-width="1.8"/>
        <rect x="234" y="${y}" width="204" height="40" rx="10" fill="var(--dg-card)" stroke="var(--dg-line-strong)"/>
        <text x="336" y="${y + 18}" text-anchor="middle" class="dg-micro-b">${ind}</text>
        <text x="336" y="${y + 32}" text-anchor="middle" class="dg-micro">${ix}</text>
        <path d="M438 ${y + 20}h24" stroke="var(--dg-gold)" stroke-width="1.8"/>
      `).join('')}
      <line x1="462" y1="44" x2="462" y2="152" stroke="var(--dg-gold)" stroke-width="2"/>
      <path d="M462 98h26m-5-5 5 5-5 5" stroke="var(--dg-gold)" stroke-width="2" fill="none"/>
      <rect x="492" y="48" width="162" height="100" rx="14" fill="var(--dg-soft)" stroke="var(--dg-green)" stroke-width="1.8"/>
      <text x="573" y="79" text-anchor="middle" class="dg-head-g">HDI SCORE</text>
      <text x="573" y="101" text-anchor="middle" class="dg-tiny-bold">India: 0.685 (130/193)</text>
      <text x="573" y="118" text-anchor="middle" class="dg-micro">Top: Iceland (0.972)</text>
      <text x="573" y="133" text-anchor="middle" class="dg-micro">193rd: S. Sudan (0.388)</text>
    </svg>`
  },

  pg_e02_branches: {
    title: 'Branches of Economics: Micro vs Macro (PDF p.2)',
    caption: 'Scarcity (limited resources vs unlimited wants — Lionel Robbins) splits economics into Microeconomics (bottom-up) and Macroeconomics (top-down).',
    svg: `<svg viewBox="0 0 680 218" class="dg-svg" role="img" aria-label="Branches of Economics tree splitting into Microeconomics and Macroeconomics">
      <rect width="680" height="218" rx="16" fill="var(--dg-bg)"/>
      <rect x="200" y="16" width="280" height="44" rx="22" fill="var(--dg-forest)"/>
      <text x="340" y="34" text-anchor="middle" fill="#ffcf66" font-size="10.5" font-weight="800" letter-spacing="0.9">ECONOMICS</text>
      <text x="340" y="50" text-anchor="middle" fill="#fffceb" font-size="10.5" font-weight="600">Limited Resources  ↔  Unlimited Wants</text>
      <path d="M340 60v18M174 78h332M174 78v16M506 78v16" stroke="var(--dg-line-strong)" stroke-width="2" fill="none"/>
      <rect x="28" y="94" width="292" height="106" rx="14" fill="var(--dg-soft)" stroke="var(--dg-green)" stroke-width="1.5"/>
      <text x="174" y="118" text-anchor="middle" class="dg-head-g">MICROECONOMICS</text>
      <rect x="114" y="126" width="120" height="20" rx="10" fill="var(--dg-card)" stroke="var(--dg-green)" stroke-width="1"/>
      <text x="174" y="140" text-anchor="middle" class="dg-micro-g">Bottom-Up · Small Scale</text>
      <text x="174" y="162" text-anchor="middle" class="dg-tiny-bold">Consumers · Firms · Single Markets</text>
      <text x="174" y="178" text-anchor="middle" class="dg-tiny">Demand, supply, price, competition</text>
      <text x="174" y="192" text-anchor="middle" class="dg-micro">Adam Smith (1776) · Alfred Marshall (1890)</text>
      <rect x="360" y="94" width="292" height="106" rx="14" fill="var(--dg-blue-soft)" stroke="var(--dg-blue)" stroke-width="1.5"/>
      <text x="506" y="118" text-anchor="middle" class="dg-head-b">MACROECONOMICS</text>
      <rect x="446" y="126" width="120" height="20" rx="10" fill="var(--dg-card)" stroke="var(--dg-blue)" stroke-width="1"/>
      <text x="506" y="140" text-anchor="middle" class="dg-micro-b">Top-Down · Entire Economy</text>
      <text x="506" y="162" text-anchor="middle" class="dg-tiny-bold">GDP · Inflation · Policy · Jobs</text>
      <text x="506" y="178" text-anchor="middle" class="dg-tiny">Aggregate demand/supply, fiscal &amp; monetary</text>
      <text x="506" y="192" text-anchor="middle" class="dg-micro">J. M. Keynes · General Theory (1936)</text>
    </svg>`
  },

  pg_e03_systems_tree: {
    title: 'Classification of Economic Systems (PDF p.3)',
    caption: 'Every economic system is classified along three axes — Ownership, Motive, and Government Role — producing Capitalist, Socialist, or Mixed economies.',
    svg: `<svg viewBox="0 0 680 222" class="dg-svg" role="img" aria-label="Classification tree of economic systems into Capitalist, Socialist, and Mixed economies">
      <rect width="680" height="222" rx="16" fill="var(--dg-bg)"/>
      <rect x="170" y="16" width="340" height="44" rx="22" fill="var(--dg-forest)"/>
      <text x="340" y="34" text-anchor="middle" fill="#ffcf66" font-size="10.5" font-weight="800" letter-spacing="0.9">ECONOMIC SYSTEM</text>
      <text x="340" y="50" text-anchor="middle" fill="#fffceb" font-size="10.5" font-weight="600">Classified by:  Ownership · Motive · Govt Role</text>
      <path d="M340 60v18M124 78h432M124 78v18M340 78v18M556 78v18" stroke="var(--dg-line-strong)" stroke-width="2" fill="none"/>
      ${[
        [24, '1. CAPITALIST', 'Market Economy', 'Private ownership', 'Profit motive', 'Minimal govt (laissez-faire)', 'e.g. USA', 'var(--dg-cream)', 'var(--dg-gold)', 'dg-head-y'],
        [240, '2. SOCIALIST', 'Centrally Planned', 'State / public ownership', 'Social welfare', 'Complete state control', 'e.g. USSR, N. Korea', 'var(--dg-pink)', 'var(--dg-bad)', 'dg-head-r'],
        [456, '3. MIXED', 'Dual Economy', 'Public + Private', 'Profit + Welfare', 'Limited / regulatory govt', 'e.g. India', 'var(--dg-soft)', 'var(--dg-green)', 'dg-head-g']
      ].map(([x, h, sub, l1, l2, l3, ex, bg, br, hc]) => `
        <rect x="${x}" y="96" width="200" height="108" rx="14" fill="${bg}" stroke="${br}" stroke-width="1.5"/>
        <text x="${x + 100}" y="118" text-anchor="middle" class="${hc}">${h}</text>
        <text x="${x + 100}" y="133" text-anchor="middle" class="dg-tiny-italic">${sub}</text>
        <line x1="${x + 20}" y1="142" x2="${x + 180}" y2="142" stroke="var(--dg-line)"/>
        <text x="${x + 100}" y="158" text-anchor="middle" class="dg-micro-dark">${l1}</text>
        <text x="${x + 100}" y="172" text-anchor="middle" class="dg-micro">${l2}</text>
        <text x="${x + 100}" y="186" text-anchor="middle" class="dg-micro">${l3}</text>
        <rect x="${x + 30}" y="191" width="140" height="10" rx="5" fill="none"/>
        <text x="${x + 100}" y="199" text-anchor="middle" class="dg-micro-b">${ex}</text>
      `).join('')}
    </svg>`
  },

  pg_e05_three_sectors: {
    title: 'Three Sectors of the Economy by Activity (PDF p.5)',
    caption: 'Raw extraction (Primary) feeds manufacturing & utilities (Secondary), which rely on distribution & services (Tertiary).',
    svg: `<svg viewBox="0 0 680 206" class="dg-svg" role="img" aria-label="Three sectors of economy: Primary, Secondary, and Tertiary with five examples each">
      <rect width="680" height="206" rx="16" fill="var(--dg-bg)"/>
      <text x="340" y="24" text-anchor="middle" class="dg-kicker">SECTORS BY NATURE OF ECONOMIC ACTIVITY</text>
      ${[
        [24, '1. PRIMARY', 'Red Collar · Extraction', ['Agriculture', 'Mining', 'Fishing', 'Livestock', 'Forestry'], 'var(--dg-soft)', 'var(--dg-green)', 'dg-head-g'],
        [242, '2. SECONDARY', 'Blue Collar · Value Added', ['Construction', 'Manufacturing', 'Water Supply', 'Solar Power', 'Electricity'], 'var(--dg-cream)', 'var(--dg-gold)', 'dg-head-y'],
        [460, '3. TERTIARY', 'White Collar · Services', ['Healthcare', 'Trade & Logistics', 'Communications', 'Banking', 'Transport'], 'var(--dg-blue-soft)', 'var(--dg-blue)', 'dg-head-b']
      ].map(([x, h, sub, items, bg, br, hc], idx) => `
        <rect x="${x}" y="38" width="196" height="150" rx="14" fill="${bg}" stroke="${br}" stroke-width="1.5"/>
        <text x="${x + 98}" y="60" text-anchor="middle" class="${hc}">${h}</text>
        <text x="${x + 98}" y="75" text-anchor="middle" class="dg-micro">${sub}</text>
        <line x1="${x + 16}" y1="84" x2="${x + 180}" y2="84" stroke="var(--dg-line)"/>
        ${items.map((it, j) => `
          <rect x="${x + 18}" y="${92 + j * 18}" width="160" height="15" rx="6" fill="var(--dg-card)"/>
          <text x="${x + 98}" y="${103 + j * 18}" text-anchor="middle" class="dg-micro-dark">${it}</text>
        `).join('')}
        ${idx < 2 ? `<path d="M${x + 198} 113 h18 m-5 -4 5 4 -5 4" stroke="var(--dg-line-strong)" stroke-width="2" fill="none"/>` : ''}
      `).join('')}
    </svg>`
  },

  pg_e07_sector_share: {
    title: 'Census 2011: Workforce Share vs GDP Share by Sector (PDF p.7)',
    caption: 'Structural mismatch in India: Primary employs the most workers (54.6%) but adds the least GDP (14.39%); Tertiary leads GDP (54.15%) with 21.1% workforce.',
    svg: `<svg viewBox="0 0 680 218" class="dg-svg" role="img" aria-label="Paired horizontal bar chart comparing workforce share and GDP share across Primary, Secondary, and Tertiary sectors">
      <rect width="680" height="218" rx="16" fill="var(--dg-bg)"/>
      <text x="26" y="26" class="dg-kicker">CENSUS 2011 · EMPLOYMENT VS OUTPUT SHARE (%)</text>
      <rect x="430" y="14" width="12" height="12" rx="3" fill="var(--dg-gold)"/>
      <text x="448" y="24" class="dg-micro-dark">Workforce (LFPR)</text>
      <rect x="556" y="14" width="12" height="12" rx="3" fill="var(--dg-green)"/>
      <text x="574" y="24" class="dg-micro-dark">% Share in GDP</text>
      ${[
        [52, 'Primary', 'Agriculture', 54.6, 14.39],
        [106, 'Secondary', 'Industry', 24.3, 31.46],
        [160, 'Tertiary', 'Services', 21.1, 54.15]
      ].map(([y, lbl, sub, emp, gdp]) => `
        <text x="26" y="${y + 15}" class="dg-sub-bold">${lbl}</text>
        <text x="26" y="${y + 29}" class="dg-micro">${sub}</text>
        <rect x="116" y="${y}" width="470" height="16" rx="5" fill="var(--dg-card)" stroke="var(--dg-line)"/>
        <rect x="116" y="${y}" width="${(emp / 60 * 470).toFixed(1)}" height="16" rx="5" fill="var(--dg-gold)"/>
        <text x="${(116 + emp / 60 * 470 + 8).toFixed(1)}" y="${y + 12}" class="dg-micro-y">${emp.toFixed(1)}%</text>
        <rect x="116" y="${y + 21}" width="470" height="16" rx="5" fill="var(--dg-card)" stroke="var(--dg-line)"/>
        <rect x="116" y="${y + 21}" width="${(gdp / 60 * 470).toFixed(1)}" height="16" rx="5" fill="var(--dg-green)"/>
        <text x="${(116 + gdp / 60 * 470 + 8).toFixed(1)}" y="${y + 33}" class="dg-micro-g">${gdp.toFixed(2)}%</text>
      `).join('')}
      <text x="351" y="210" text-anchor="middle" class="dg-tiny">Female share in Primary (2011–12): 62.8%  vs  Men: 43.6%</text>
    </svg>`
  },

  pg_e15_demand_shift: {
    title: 'Movement Along vs Shift in Demand Curve (PDF p.15)',
    caption: 'Own-price changes move you along D₀. Non-price changes (income, tastes, related goods) shift the entire curve right (increase) or left (decrease).',
    svg: `<svg viewBox="0 0 680 186" class="dg-svg" role="img" aria-label="Two panels showing rightward shift for increase in demand and leftward shift for decrease in demand">
      <rect width="680" height="186" rx="16" fill="var(--dg-bg)"/>
      <text x="176" y="24" text-anchor="middle" class="dg-head-g">RIGHTWARD SHIFT (+)</text>
      <line x1="78" y1="36" x2="78" y2="142" stroke="var(--dg-line-strong)" stroke-width="1.8"/>
      <line x1="78" y1="142" x2="280" y2="142" stroke="var(--dg-line-strong)" stroke-width="1.8"/>
      <line x1="108" y1="48" x2="220" y2="130" stroke="var(--dg-muted)" stroke-width="2.2"/>
      <line x1="148" y1="48" x2="260" y2="130" stroke="var(--dg-green)" stroke-width="2.6"/>
      <path d="M168 89 h30 m-6 -5 6 5 -6 5" stroke="var(--dg-green)" stroke-width="2.2" fill="none"/>
      <text x="116" y="64" class="dg-micro">D₀</text>
      <text x="266" y="132" class="dg-micro-g">D₁</text>
      <text x="64" y="88" text-anchor="middle" class="dg-micro" transform="rotate(-90 64 88)">Price</text>
      <text x="179" y="158" text-anchor="middle" class="dg-micro-dark">Quantity Demanded ↑</text>
      <text x="179" y="173" text-anchor="middle" class="dg-tiny">Income ↑ · Preference ↑</text>

      <line x1="340" y1="22" x2="340" y2="170" stroke="var(--dg-line)" stroke-dasharray="4 4"/>

      <text x="504" y="24" text-anchor="middle" class="dg-head-r">LEFTWARD SHIFT (−)</text>
      <line x1="406" y1="36" x2="406" y2="142" stroke="var(--dg-line-strong)" stroke-width="1.8"/>
      <line x1="406" y1="142" x2="608" y2="142" stroke="var(--dg-line-strong)" stroke-width="1.8"/>
      <line x1="476" y1="48" x2="588" y2="130" stroke="var(--dg-muted)" stroke-width="2.2"/>
      <line x1="436" y1="48" x2="548" y2="130" stroke="var(--dg-bad)" stroke-width="2.6"/>
      <path d="M524 89 h-30 m6 -5 -6 5 6 5" stroke="var(--dg-bad)" stroke-width="2.2" fill="none"/>
      <text x="594" y="132" class="dg-micro">D₀</text>
      <text x="444" y="64" class="dg-micro-r">D₂</text>
      <text x="392" y="88" text-anchor="middle" class="dg-micro" transform="rotate(-90 392 88)">Price</text>
      <text x="507" y="158" text-anchor="middle" class="dg-micro-dark">Quantity Demanded ↓</text>
      <text x="507" y="173" text-anchor="middle" class="dg-tiny">Income ↓ · Demand Falls</text>
    </svg>`
  },

  pg_e45_budget_tree: {
    title: 'Government Budget Tree: Revenue vs Capital (PDF p.45)',
    caption: 'Revenue items are recurring with NO change in assets/liabilities. Capital items are rare/one-off and ALWAYS change assets or liabilities.',
    svg: `<svg viewBox="0 0 680 264" class="dg-svg" role="img" aria-label="Government Budget tree splitting into Revenue and Capital, each split into Receipts and Expenditure">
      <rect width="680" height="264" rx="16" fill="var(--dg-bg)"/>
      <rect x="215" y="14" width="250" height="36" rx="18" fill="var(--dg-forest)"/>
      <text x="340" y="37" text-anchor="middle" fill="#fffceb" font-size="11.5" font-weight="800">GOVERNMENT BUDGET</text>
      <path d="M340 50v14M176 64h328M176 64v14M504 64v14" stroke="var(--dg-line-strong)" stroke-width="2" fill="none"/>

      <rect x="36" y="78" width="280" height="44" rx="12" fill="var(--dg-soft)" stroke="var(--dg-green)" stroke-width="1.5"/>
      <text x="176" y="96" text-anchor="middle" class="dg-head-g">1. REVENUE BUDGET</text>
      <text x="176" y="112" text-anchor="middle" class="dg-micro">Recurring · No change in Assets or Liabilities</text>

      <rect x="364" y="78" width="280" height="44" rx="12" fill="var(--dg-cream)" stroke="var(--dg-gold)" stroke-width="1.5"/>
      <text x="504" y="96" text-anchor="middle" class="dg-head-y">2. CAPITAL BUDGET</text>
      <text x="504" y="112" text-anchor="middle" class="dg-micro">Rare / One-off · Changes Assets or Liabilities</text>

      <path d="M176 122v12M96 134h160M96 134v12M256 134v12" stroke="var(--dg-green)" stroke-width="1.6" fill="none"/>
      <path d="M504 122v12M424 134h160M424 134v12M584 134v12" stroke="var(--dg-gold)" stroke-width="1.6" fill="none"/>

      ${[
        [20, 'A. Rev. Receipts', 'var(--dg-green)', ['Tax: Direct &amp; Indirect', 'Non-Tax: Interest', 'Profit / Dividend', 'Fees &amp; Fines']],
        [180, 'B. Rev. Expend.', 'var(--dg-green)', ['Salaries / Wages', 'Pensions &amp; Subsidies', 'Interest Paid', 'Grants &amp; Fin. Aid']],
        [348, 'A. Cap. Receipts', 'var(--dg-gold)', ['↓ Assets: Asset sale', '↑ Liab.: Borrowings', 'Disinvestment', 'Loan recoveries']],
        [508, 'B. Cap. Expend.', 'var(--dg-gold)', ['↑ Assets: Roads, PSUs', 'Colleges &amp; Dev. work', '↓ Liab.: Loan repay', 'Giving loans']]
      ].map(([x, h, col, items]) => `
        <rect x="${x}" y="146" width="152" height="104" rx="11" fill="var(--dg-card)" stroke="${col}" stroke-width="1.3"/>
        <text x="${x + 76}" y="165" text-anchor="middle" class="dg-tiny-bold">${h}</text>
        <line x1="${x + 12}" y1="173" x2="${x + 140}" y2="173" stroke="var(--dg-line)"/>
        ${items.map((it, j) => `<text x="${x + 76}" y="${191 + j * 16}" text-anchor="middle" class="dg-micro">${it}</text>`).join('')}
      `).join('')}
    </svg>`
  },

  pg_e69_rbi_timeline: {
    title: 'Reserve Bank of India (RBI) Founding Timeline (PDF p.69)',
    caption: 'Hilton Young Commission (1926) → RBI Act (1934) → Operations (1 Apr 1935, Calcutta) → HQ Mumbai (1937) → Nationalisation (1 Jan 1949).',
    svg: `<svg viewBox="0 0 680 156" class="dg-svg" role="img" aria-label="RBI founding timeline from 1926 to 1949">
      <rect width="680" height="156" rx="16" fill="var(--dg-bg)"/>
      <text x="340" y="24" text-anchor="middle" class="dg-kicker">RBI EVOLUTION · 1926 TO 1949</text>
      <line x1="68" y1="68" x2="612" y2="68" stroke="var(--dg-green)" stroke-width="3" stroke-linecap="round"/>
      ${[
        [72, '1926', 'Hilton Young', 'Commission', 'var(--dg-blue)'],
        [206, '1934', 'RBI Act', 'Passed', 'var(--dg-green)'],
        [340, '1935', 'Operations Start', '1 Apr (Calcutta)', 'var(--dg-gold)'],
        [474, '1937', 'HQ Shifted', 'to Mumbai', 'var(--dg-green)'],
        [608, '1949', 'Nationalised', '1 Jan (Act 1948)', 'var(--dg-gold)']
      ].map(([x, yr, l1, l2, col]) => `
        <circle cx="${x}" cy="68" r="10" fill="${col}" stroke="var(--dg-bg)" stroke-width="2.5"/>
        <text x="${x}" y="48" text-anchor="middle" class="dg-label-bold">${yr}</text>
        <rect x="${x - 56}" y="88" width="112" height="48" rx="10" fill="var(--dg-card)" stroke="var(--dg-line-strong)"/>
        <text x="${x}" y="109" text-anchor="middle" class="dg-micro-dark">${l1}</text>
        <text x="${x}" y="125" text-anchor="middle" class="dg-micro">${l2}</text>
      `).join('')}
    </svg>`
  },

  pg_e87_money_aggregates: {
    title: 'RBI Money Supply Aggregates: M0 to M4 (PDF p.87)',
    caption: 'Liquidity decreases as you move from M1 (Narrow) to M4 (Broadest). M0 = High-Powered / Reserve Money; M3 = Broad Money (AMR).',
    svg: `<svg viewBox="0 0 680 198" class="dg-svg" role="img" aria-label="Nested boxes showing RBI money supply aggregates M1, M2, M3, M4 and M0 Reserve Money">
      <rect width="680" height="198" rx="16" fill="var(--dg-bg)"/>
      <rect x="20" y="20" width="144" height="158" rx="14" fill="var(--dg-cream)" stroke="var(--dg-gold)" stroke-width="1.6"/>
      <text x="92" y="44" text-anchor="middle" class="dg-head-y">M0</text>
      <text x="92" y="60" text-anchor="middle" class="dg-micro-y">Base / High-Powered</text>
      <text x="92" y="75" text-anchor="middle" class="dg-micro-y">Reserve Money</text>
      <line x1="36" y1="86" x2="148" y2="86" stroke="var(--dg-line)"/>
      <text x="92" y="105" text-anchor="middle" class="dg-micro-dark">Currency in circulation</text>
      <text x="92" y="122" text-anchor="middle" class="dg-micro">+ Bankers’ dep. w/ RBI</text>
      <text x="92" y="139" text-anchor="middle" class="dg-micro">+ Other dep. w/ RBI</text>
      <text x="92" y="162" text-anchor="middle" class="dg-micro-b">Total printed by RBI</text>

      <rect x="182" y="20" width="478" height="158" rx="14" fill="var(--dg-blue-soft)" stroke="var(--dg-blue)" stroke-width="1.5"/>
      <text x="644" y="40" text-anchor="end" class="dg-micro-b">M4 = M3 + Total Post Office Deposits</text>
      <rect x="198" y="48" width="446" height="118" rx="12" fill="var(--dg-soft)" stroke="var(--dg-green)" stroke-width="1.5"/>
      <text x="630" y="67" text-anchor="end" class="dg-micro-g">M3 (Broad Money / AMR) = M1 + Net Time Deposits of Banks</text>
      <rect x="214" y="76" width="330" height="78" rx="11" fill="var(--dg-card)" stroke="var(--dg-line-strong)" stroke-width="1.3"/>
      <text x="530" y="94" text-anchor="end" class="dg-micro-dark">M2 = M1 + Post Office Savings</text>
      <rect x="228" y="102" width="218" height="42" rx="9" fill="var(--dg-forest)"/>
      <text x="337" y="120" text-anchor="middle" fill="#ffcf66" font-size="10.5" font-weight="800">M1 · NARROW MONEY</text>
      <text x="337" y="135" text-anchor="middle" fill="#fffceb" font-size="9">Currency + Demand Dep. + Other RBI Dep.</text>
      <text x="488" y="130" text-anchor="middle" class="dg-micro">Most Liquid →</text>
    </svg>`
  },

  pg_e91_balance_sheet: {
    title: 'Commercial Bank Balance Sheet & NDTL (PDF p.91)',
    caption: 'Deposits (Demand + Time) form NDTL on the Liabilities side; RBI reserves (CRR & SLR) plus loans granted sit on the Assets side.',
    svg: `<svg viewBox="0 0 680 202" class="dg-svg" role="img" aria-label="Commercial bank balance sheet showing Liabilities deposits versus Assets loans and reserves">
      <rect width="680" height="202" rx="16" fill="var(--dg-bg)"/>
      <text x="340" y="23" text-anchor="middle" class="dg-kicker">COMMERCIAL BANK BALANCE SHEET  ·  ASSETS = LIABILITIES</text>
      <rect x="24" y="36" width="302" height="148" rx="14" fill="var(--dg-cream)" stroke="var(--dg-gold)" stroke-width="1.5"/>
      <text x="175" y="58" text-anchor="middle" class="dg-head-y">LIABILITIES (DEPOSITS · NDTL)</text>
      <rect x="40" y="70" width="270" height="46" rx="9" fill="var(--dg-card)" stroke="var(--dg-line-strong)"/>
      <text x="175" y="88" text-anchor="middle" class="dg-tiny-bold">Demand Deposits (payable on demand)</text>
      <text x="175" y="105" text-anchor="middle" class="dg-micro">Savings Accounts (SA)  ·  Current Accounts (CA)</text>
      <rect x="40" y="124" width="270" height="46" rx="9" fill="var(--dg-card)" stroke="var(--dg-line-strong)"/>
      <text x="175" y="142" text-anchor="middle" class="dg-tiny-bold">Time / Term Deposits (fixed maturity)</text>
      <text x="175" y="159" text-anchor="middle" class="dg-micro">Fixed Deposits (FDs)  ·  Recurring Deposits (RDs)</text>

      <rect x="354" y="36" width="302" height="148" rx="14" fill="var(--dg-soft)" stroke="var(--dg-green)" stroke-width="1.5"/>
      <text x="505" y="58" text-anchor="middle" class="dg-head-g">ASSETS (RESERVES &amp; LOANS)</text>
      <rect x="370" y="70" width="270" height="46" rx="9" fill="var(--dg-card)" stroke="var(--dg-line-strong)"/>
      <text x="505" y="88" text-anchor="middle" class="dg-tiny-bold">Loans &amp; Advances Granted</text>
      <text x="505" y="105" text-anchor="middle" class="dg-micro">Retail · Corporate · Priority Sector (PSL)</text>
      <rect x="370" y="124" width="130" height="46" rx="9" fill="var(--dg-blue-soft)" stroke="var(--dg-blue)" stroke-width="1.1"/>
      <text x="435" y="142" text-anchor="middle" class="dg-micro-b">CRR (3.00%)</text>
      <text x="435" y="158" text-anchor="middle" class="dg-micro">Cash w/ RBI · 0%</text>
      <rect x="510" y="124" width="130" height="46" rx="9" fill="var(--dg-pink)" stroke="var(--dg-bad)" stroke-width="1.1"/>
      <text x="575" y="142" text-anchor="middle" class="dg-micro-r">SLR (18.00%)</text>
      <text x="575" y="158" text-anchor="middle" class="dg-micro">Cash / Gold / G-Sec</text>
    </svg>`
  },

  pg_e94_laf_corridor: {
    title: 'RBI Liquidity Adjustment Facility (LAF) Corridor (PDF p.94)',
    caption: 'Policy rates after 64th MPC Meeting (4 Dec 2026): SDF forms the floor (5.75%), Repo is the operating target (6.00%), and MSF is the ceiling (6.25%).',
    svg: `<svg viewBox="0 0 680 176" class="dg-svg" role="img" aria-label="RBI LAF interest rate corridor showing SDF floor at 5.75%, Repo rate at 6.00%, and MSF ceiling at 6.25%">
      <rect width="680" height="176" rx="16" fill="var(--dg-bg)"/>
      <text x="340" y="24" text-anchor="middle" class="dg-kicker">RBI LAF CORRIDOR  ·  64TH MPC (4 DEC 2026)</text>
      <line x1="90" y1="88" x2="590" y2="88" stroke="var(--dg-line-strong)" stroke-width="3" stroke-linecap="round"/>
      <rect x="34" y="42" width="184" height="94" rx="14" fill="var(--dg-blue-soft)" stroke="var(--dg-blue)" stroke-width="1.6"/>
      <text x="126" y="64" text-anchor="middle" class="dg-micro-b">CORRIDOR FLOOR</text>
      <text x="126" y="90" text-anchor="middle" class="dg-big-b">5.75%</text>
      <text x="126" y="110" text-anchor="middle" class="dg-tiny-bold">SDF Rate</text>
      <text x="126" y="125" text-anchor="middle" class="dg-micro">Replaced Reverse Repo (2022)</text>

      <rect x="248" y="36" width="184" height="106" rx="14" fill="var(--dg-soft)" stroke="var(--dg-green)" stroke-width="2"/>
      <text x="340" y="59" text-anchor="middle" class="dg-micro-g">OPERATING TARGET</text>
      <text x="340" y="88" text-anchor="middle" class="dg-big-g">6.00%</text>
      <text x="340" y="110" text-anchor="middle" class="dg-tiny-bold">Repo Rate</text>
      <text x="340" y="126" text-anchor="middle" class="dg-micro">Governor: Sanjay Malhotra</text>

      <rect x="462" y="42" width="184" height="94" rx="14" fill="var(--dg-cream)" stroke="var(--dg-gold)" stroke-width="1.6"/>
      <text x="554" y="64" text-anchor="middle" class="dg-micro-y">CORRIDOR CEILING</text>
      <text x="554" y="90" text-anchor="middle" class="dg-big-y">6.25%</text>
      <text x="554" y="110" text-anchor="middle" class="dg-tiny-bold">MSF Rate</text>
      <text x="554" y="125" text-anchor="middle" class="dg-micro">Emergency · max 2% NDTL</text>

      <text x="340" y="160" text-anchor="middle" class="dg-tiny">Symmetric width: ±25 bps around Repo  ·  Call Money (1d) · Notice (2–14d) · Term (&gt;14d)</text>
    </svg>`
  },

  // ===== ANCIENT HISTORY (14 PDF Page Diagrams) =====
  pg_a02_stone_timeline: {
    title: 'Division of History & Prehistoric Ages (PDF p.2)',
    caption: 'C. J. Thomsen’s Three-Age System divides Pre-history (Stone), Proto-history (Bronze/Copper), and History (Iron + deciphered writing).',
    svg: `<svg viewBox="0 0 680 184" class="dg-svg" role="img" aria-label="Timeline showing Pre-history Stone Age, Proto-history Bronze Age, and History Iron Age">
      <rect width="680" height="184" rx="16" fill="var(--dg-bg)"/>
      <text x="340" y="23" text-anchor="middle" class="dg-kicker">C. J. THOMSEN’S THREE-AGE SYSTEM  ·  BCE COUNTS DOWNWARD</text>
      <line x1="60" y1="62" x2="620" y2="62" stroke="var(--dg-green)" stroke-width="3" stroke-linecap="round"/>
      ${[
        [118, '1. STONE AGE', 'Pre-History', 'No written records', 'Excavation · Stone tools', 'Paleo → Meso → Neo', 'var(--dg-soft)', 'var(--dg-green)', 'dg-head-g'],
        [340, '2. BRONZE AGE', 'Proto-History', 'Script undeciphered', 'Copper + Bronze (IVC)', '2500–1750 BCE', 'var(--dg-cream)', 'var(--dg-gold)', 'dg-head-y'],
        [562, '3. IRON AGE', 'History', 'Deciphered writing', 'Vedic → Empires', '1500 BCE onwards', 'var(--dg-blue-soft)', 'var(--dg-blue)', 'dg-head-b']
      ].map(([x, h, tag, l1, l2, l3, bg, br, hc]) => `
        <circle cx="${x}" cy="62" r="9" fill="${br}" stroke="var(--dg-bg)" stroke-width="2.5"/>
        <rect x="${x - 94}" y="78" width="188" height="90" rx="12" fill="${bg}" stroke="${br}" stroke-width="1.4"/>
        <text x="${x}" y="99" text-anchor="middle" class="${hc}">${h}</text>
        <text x="${x}" y="114" text-anchor="middle" class="dg-micro-dark">${tag}</text>
        <text x="${x}" y="131" text-anchor="middle" class="dg-micro">${l1}</text>
        <text x="${x}" y="145" text-anchor="middle" class="dg-micro">${l2}</text>
        <text x="${x}" y="159" text-anchor="middle" class="dg-micro-b">${l3}</text>
      `).join('')}
      <text x="340" y="45" text-anchor="middle" class="dg-micro">8th c. BCE = 800–700 BCE  →  3rd c. CE = 200–300 CE  ·  Earth ≈ 4.5B yrs</text>
    </svg>`
  },

  pg_a12_ivc_compass: {
    title: 'IVC Cardinal Boundaries & Three Harappan Phases (PDF p.12)',
    caption: 'Compass extremes of the Indus Valley Civilisation (2500–1750 BCE) alongside the Early, Mature, and Late Harappan phases.',
    svg: `<svg viewBox="0 0 680 228" class="dg-svg" role="img" aria-label="IVC compass boundaries map with Manda North, Daimabad South, Alamgirpur East, Sutkagendor West">
      <rect width="680" height="228" rx="16" fill="var(--dg-bg)"/>
      <text x="200" y="23" text-anchor="middle" class="dg-kicker">FOUR CARDINAL BOUNDARIES</text>
      <line x1="200" y1="62" x2="200" y2="178" stroke="var(--dg-gold)" stroke-width="2.5"/>
      <line x1="94" y1="120" x2="306" y2="120" stroke="var(--dg-gold)" stroke-width="2.5"/>
      <rect x="164" y="103" width="72" height="34" rx="8" fill="var(--dg-forest)"/>
      <text x="200" y="124" text-anchor="middle" fill="#ffcf66" font-size="11.5" font-weight="800">IVC</text>

      <circle cx="200" cy="60" r="6" fill="var(--dg-green)"/>
      <text x="200" y="41" text-anchor="middle" class="dg-tiny-bold">Manda (J&amp;K)</text>
      <text x="200" y="52" text-anchor="middle" class="dg-micro-g">NORTH · Chenab</text>

      <circle cx="200" cy="180" r="6" fill="var(--dg-bad)"/>
      <text x="200" y="198" text-anchor="middle" class="dg-tiny-bold">Daimabad (MH)</text>
      <text x="200" y="211" text-anchor="middle" class="dg-micro-r">SOUTH · Pravara</text>

      <circle cx="92" cy="120" r="6" fill="var(--dg-blue)"/>
      <text x="80" y="108" text-anchor="end" class="dg-micro-dark">Sutkagendor</text>
      <text x="80" y="121" text-anchor="end" class="dg-micro-b">WEST · Dasht</text>
      <text x="80" y="133" text-anchor="end" class="dg-micro">Balochistan</text>

      <circle cx="308" cy="120" r="6" fill="var(--dg-gold)"/>
      <text x="318" y="108" text-anchor="start" class="dg-micro-dark">Alamgirpur</text>
      <text x="318" y="121" text-anchor="start" class="dg-micro-y">EAST · Hindon</text>
      <text x="318" y="133" text-anchor="start" class="dg-micro">Uttar Pradesh</text>

      <line x1="406" y1="20" x2="406" y2="210" stroke="var(--dg-line)" stroke-dasharray="4 4"/>
      <text x="540" y="23" text-anchor="middle" class="dg-kicker">THREE HARAPPAN PHASES</text>
      ${[
        [38, '1. Early Harappan', '3000–2600 BCE', 'Kot Diji · Amri-Nal · Siswal', 'var(--dg-blue-soft)', 'var(--dg-blue)'],
        [98, '2. Mature Harappan', '2600–1900 BCE', 'Harappa · Mohenjodaro · Dholavira', 'var(--dg-soft)', 'var(--dg-green)'],
        [158, '3. Late Harappan', '1900–1700 BCE', 'Rangpur · Daimabad · Mitathal', 'var(--dg-cream)', 'var(--dg-gold)']
      ].map(([y, h, dt, sites, bg, br]) => `
        <rect x="424" y="${y}" width="234" height="50" rx="11" fill="${bg}" stroke="${br}" stroke-width="1.4"/>
        <text x="438" y="${y + 19}" class="dg-tiny-bold">${h}</text>
        <text x="646" y="${y + 19}" text-anchor="end" class="dg-micro-b">${dt}</text>
        <text x="438" y="${y + 37}" class="dg-micro">${sites}</text>
      `).join('')}
    </svg>`
  },

  pg_a22_vedas_tree: {
    title: 'Four Vedas & Four Sub-Divisions (PDF p.22)',
    caption: 'Rigveda belongs to the Early Vedic Age (1500–1000 BCE); Sama, Yajur & Atharva belong to the Later Vedic Age (1000–600 BCE).',
    svg: `<svg viewBox="0 0 680 212" class="dg-svg" role="img" aria-label="Tree of the four Vedas and their four sub-divisions Samhita, Brahmanas, Aranyakas, Upanishads">
      <rect width="680" height="212" rx="16" fill="var(--dg-bg)"/>
      <rect x="200" y="14" width="280" height="36" rx="18" fill="var(--dg-forest)"/>
      <text x="340" y="37" text-anchor="middle" fill="#fffceb" font-size="11.5" font-weight="800">VEDAS  (“Vid” = to know · Shruti)</text>
      <path d="M340 50v12M94 62h492M94 62v12M258 62v12M422 62v12M586 62v12" stroke="var(--dg-line-strong)" stroke-width="1.8" fill="none"/>
      ${[
        [20, 'Rigveda', 'Early Vedic · Hymns', 'var(--dg-soft)', 'var(--dg-green)'],
        [184, 'Samaveda', 'Later · Music/Chants', 'var(--dg-cream)', 'var(--dg-gold)'],
        [348, 'Yajurveda', 'Later · Rituals', 'var(--dg-blue-soft)', 'var(--dg-blue)'],
        [512, 'Atharvaveda', 'Later · Spells/Med.', 'var(--dg-pink)', 'var(--dg-bad)']
      ].map(([x, h, sub, bg, br]) => `
        <rect x="${x}" y="74" width="148" height="44" rx="10" fill="${bg}" stroke="${br}" stroke-width="1.4"/>
        <text x="${x + 74}" y="93" text-anchor="middle" class="dg-tiny-bold">${h}</text>
        <text x="${x + 74}" y="108" text-anchor="middle" class="dg-micro">${sub}</text>
      `).join('')}
      <line x1="20" y1="131" x2="660" y2="131" stroke="var(--dg-line)" stroke-dasharray="4 4"/>
      <text x="340" y="148" text-anchor="middle" class="dg-kicker">FOUR SUB-DIVISIONS OF EACH VEDA</text>
      ${[
        [20, '1. Samhita', 'Hymns (Sukta)'],
        [184, '2. Brahmanas', 'Sacrifices &amp; Rituals'],
        [348, '3. Aranyakas', 'Forest / Hermit texts'],
        [512, '4. Upanishads', 'Philosophy / Vedanta']
      ].map(([x, h, sub]) => `
        <rect x="${x}" y="157" width="148" height="42" rx="10" fill="var(--dg-card)" stroke="var(--dg-line-strong)"/>
        <text x="${x + 74}" y="175" text-anchor="middle" class="dg-micro-dark">${h}</text>
        <text x="${x + 74}" y="190" text-anchor="middle" class="dg-micro">${sub}</text>
      `).join('')}
    </svg>`
  },

  pg_a32_tirthankaras: {
    title: 'Four Key Jain Tirthankaras & Symbols (PDF pp.32–33)',
    caption: 'Out of 24 Tirthankaras, Rigveda mentions only Rishabhadev (1st) and Arishtanemi (22nd).',
    svg: `<svg viewBox="0 0 680 156" class="dg-svg" role="img" aria-label="Four key Jain Tirthankaras with birthplaces and emblems">
      <rect width="680" height="156" rx="16" fill="var(--dg-bg)"/>
      <text x="340" y="23" text-anchor="middle" class="dg-kicker">JAINISM · 24 TIRTHANKARAS  (MOST EXAM-ASKED FOUR)</text>
      ${[
        [20, '1st', 'Rishabhadev', 'Ayodhya', 'Symbol: Bull', 'var(--dg-soft)', 'var(--dg-green)'],
        [184, '22nd', 'Arishtanemi', 'Sauripura', 'Symbol: Shankh', 'var(--dg-blue-soft)', 'var(--dg-blue)'],
        [348, '23rd', 'Parshvanath', 'Varanasi', 'Symbol: Serpent', 'var(--dg-cream)', 'var(--dg-gold)'],
        [512, '24th', 'Mahavira', 'Kundagram', 'Symbol: Lion', 'var(--dg-pink)', 'var(--dg-bad)']
      ].map(([x, n, nm, pl, sym, bg, br], i) => `
        <rect x="${x}" y="36" width="148" height="104" rx="12" fill="${bg}" stroke="${br}" stroke-width="1.4"/>
        <circle cx="${x + 74}" cy="58" r="14" fill="${br}"/>
        <text x="${x + 74}" y="62" text-anchor="middle" fill="var(--dg-on-solid)" font-size="9.5" font-weight="800">${n}</text>
        <text x="${x + 74}" y="86" text-anchor="middle" class="dg-tiny-bold">${nm}</text>
        <text x="${x + 74}" y="102" text-anchor="middle" class="dg-micro">${pl}</text>
        <rect x="${x + 20}" y="111" width="108" height="20" rx="10" fill="var(--dg-card)"/>
        <text x="${x + 74}" y="124" text-anchor="middle" class="dg-micro-dark">${sym}</text>
        ${i < 3 ? `<path d="M${x + 150} 88 h12 m-4-4 4 4-4 4" stroke="var(--dg-line-strong)" stroke-width="1.8" fill="none"/>` : ''}
      `).join('')}
    </svg>`
  },

  pg_a36_buddha_triratna: {
    title: 'Three Jewels of Buddhism (Triratna) & Four Noble Truths (PDF p.36)',
    caption: 'Buddha (teacher), Dhamma (teachings/wheel), and Sangha (monastic community) anchor Buddhist practice.',
    svg: `<svg viewBox="0 0 680 182" class="dg-svg" role="img" aria-label="Three Jewels of Buddhism Triratna and Four Noble Truths">
      <rect width="680" height="182" rx="16" fill="var(--dg-bg)"/>
      <text x="340" y="23" text-anchor="middle" class="dg-kicker">TRIRATNA  ·  THREE JEWELS OF BUDDHISM</text>
      <path d="M214 67h38M428 67h38" stroke="var(--dg-gold)" stroke-width="2.5" stroke-linecap="round"/>
      ${[
        [126, 'BUDDHA', 'Enlightened One', 'var(--dg-cream)', 'var(--dg-gold)', 'dg-head-y'],
        [340, 'DHAMMA', 'Teachings · Wheel', 'var(--dg-soft)', 'var(--dg-green)', 'dg-head-g'],
        [554, 'SANGHA', 'Monastic Order', 'var(--dg-blue-soft)', 'var(--dg-blue)', 'dg-head-b']
      ].map(([cx, h, sub, bg, br, hc]) => `
        <rect x="${cx - 88}" y="38" width="176" height="58" rx="29" fill="${bg}" stroke="${br}" stroke-width="1.6"/>
        <text x="${cx}" y="64" text-anchor="middle" class="${hc}">${h}</text>
        <text x="${cx}" y="81" text-anchor="middle" class="dg-micro-dark">${sub}</text>
      `).join('')}
      <text x="340" y="118" text-anchor="middle" class="dg-kicker">FOUR NOBLE TRUTHS  (CHATVARI ARYASATYANI)</text>
      ${[
        [20, '1. Dukkha', 'Life has suffering'],
        [184, '2. Samudaya', 'Cause is desire'],
        [348, '3. Nirodha', 'Suffering can end'],
        [512, '4. Magga', 'Eightfold Path']
      ].map(([x, h, sub]) => `
        <rect x="${x}" y="128" width="148" height="40" rx="10" fill="var(--dg-card)" stroke="var(--dg-line-strong)"/>
        <text x="${x + 74}" y="145" text-anchor="middle" class="dg-micro-g">${h}</text>
        <text x="${x + 74}" y="159" text-anchor="middle" class="dg-micro">${sub}</text>
      `).join('')}
    </svg>`
  },

  pg_a56_mauryan_provinces: {
    title: 'Five Mauryan Provinces & Administrative Layout (PDF p.56)',
    caption: 'Central imperial capital at Pataliputra (Prachi) governed four frontier provinces under royal princes (Kumaras).',
    svg: `<svg viewBox="0 0 680 212" class="dg-svg" role="img" aria-label="Compass layout of five Mauryan provinces and capitals centered on Pataliputra">
      <rect width="680" height="212" rx="16" fill="var(--dg-bg)"/>
      <text x="340" y="23" text-anchor="middle" class="dg-kicker">FIVE PROVINCES OF THE MAURYAN EMPIRE</text>
      <path d="M340 78V88M340 144V158M212 116H248M432 116H468" stroke="var(--dg-line-strong)" stroke-width="2" stroke-dasharray="4 3"/>
      <rect x="248" y="88" width="184" height="56" rx="14" fill="var(--dg-forest)"/>
      <text x="340" y="110" text-anchor="middle" fill="#ffcf66" font-size="11" font-weight="800">PRACHI (CENTRAL)</text>
      <text x="340" y="128" text-anchor="middle" fill="#fffceb" font-size="10">Pataliputra (UP + Bihar)</text>
      ${[
        [248, 34, 'UTTARAPATHA (N)', 'Capital: Taxila', 'var(--dg-blue-soft)', 'var(--dg-blue)'],
        [248, 158, 'DAKSHINAPATHA (S)', 'Capital: Suvarnagiri', 'var(--dg-soft)', 'var(--dg-green)'],
        [28, 88, 'AVANTIPATHA (W)', 'Capital: Ujjain', 'var(--dg-cream)', 'var(--dg-gold)'],
        [468, 88, 'PRACHYAPATHA (E)', 'Capital: Tosali', 'var(--dg-pink)', 'var(--dg-bad)']
      ].map(([x, y, h, cap, bg, br]) => `
        <rect x="${x}" y="${y}" width="184" height="44" rx="11" fill="${bg}" stroke="${br}" stroke-width="1.4"/>
        <text x="${x + 92}" y="${y + 19}" text-anchor="middle" class="dg-micro-dark">${h}</text>
        <text x="${x + 92}" y="${y + 34}" text-anchor="middle" class="dg-micro-b">${cap}</text>
      `).join('')}
    </svg>`
  },

  pg_a70_tamilakam_map: {
    title: 'Ancient Tamilakam: Muvendar — The Three Crowned Kings (PDF p.70)',
    caption: 'Cheras (west coast), Cholas (Kaveri delta), and Pandyas (southern tip) dominated Sangam-era South India.',
    svg: `<svg viewBox="0 0 680 182" class="dg-svg" role="img" aria-label="Three crowned kings of Ancient Tamilakam: Cheras, Cholas, and Pandyas with capitals, ports, and emblems">
      <rect width="680" height="182" rx="16" fill="var(--dg-bg)"/>
      <text x="340" y="23" text-anchor="middle" class="dg-kicker">MUVENDAR  ·  SOUTH OF KRISHNA–TUNGABHADRA</text>
      ${[
        [24, 'CHERAS', 'West · Kerala / TN', 'Emblem: Bow &amp; Arrow', 'Capital: Vanchi / Karur', 'Port: Muziris, Tondi', 'Senguttuvan (Red Chera)', 'var(--dg-blue-soft)', 'var(--dg-blue)', 'dg-head-b'],
        [240, 'CHOLAS', 'East · Kaveri Delta', 'Emblem: Tiger', 'Capital: Uraiyur / Puhar', 'Port: Kaveripattinam', 'Karikala (Battle of Venni)', 'var(--dg-cream)', 'var(--dg-gold)', 'dg-head-y'],
        [456, 'PANDYAS', 'South · Vaigai Basin', 'Emblem: Fish', 'Capital: Madurai', 'Port: Korkai (Pearls)', 'Patron of all 3 Sangams', 'var(--dg-soft)', 'var(--dg-green)', 'dg-head-g']
      ].map(([x, h, reg, emb, cap, port, key, bg, br, hc]) => `
        <rect x="${x}" y="38" width="200" height="128" rx="14" fill="${bg}" stroke="${br}" stroke-width="1.5"/>
        <text x="${x + 100}" y="60" text-anchor="middle" class="${hc}">${h}</text>
        <text x="${x + 100}" y="75" text-anchor="middle" class="dg-micro">${reg}</text>
        <line x1="${x + 16}" y1="84" x2="${x + 184}" y2="84" stroke="var(--dg-line)"/>
        <text x="${x + 100}" y="102" text-anchor="middle" class="dg-micro-dark">${emb}</text>
        <text x="${x + 100}" y="118" text-anchor="middle" class="dg-micro">${cap}</text>
        <text x="${x + 100}" y="134" text-anchor="middle" class="dg-micro">${port}</text>
        <text x="${x + 100}" y="152" text-anchor="middle" class="dg-micro-b">${key}</text>
      `).join('')}
    </svg>`
  },

  pg_a71_sangam_lit: {
    title: 'Sangam Literature Classification Tree (PDF p.71)',
    caption: 'Surviving Tamil corpus splits into Melkannakku (18 major narrative works) and Kilkanakku (18 minor didactic Akam/Puram works).',
    svg: `<svg viewBox="0 0 680 198" class="dg-svg" role="img" aria-label="Sangam literature classification tree splitting into Melkannakku and Kilkanakku">
      <rect width="680" height="198" rx="16" fill="var(--dg-bg)"/>
      <rect x="190" y="14" width="300" height="36" rx="18" fill="var(--dg-forest)"/>
      <text x="340" y="37" text-anchor="middle" fill="#fffceb" font-size="11.5" font-weight="800">SANGAM LITERATURE (TAMIL)</text>
      <path d="M340 50v14M176 64h328M176 64v12M504 64v12" stroke="var(--dg-line-strong)" stroke-width="2" fill="none"/>
      <rect x="28" y="76" width="296" height="108" rx="14" fill="var(--dg-soft)" stroke="var(--dg-green)" stroke-width="1.5"/>
      <text x="176" y="98" text-anchor="middle" class="dg-head-g">1. MELKANNAKKU (18 Major)</text>
      <text x="176" y="113" text-anchor="middle" class="dg-micro">Narrative (Story) · Oldest surviving poems</text>
      <rect x="44" y="124" width="128" height="46" rx="9" fill="var(--dg-card)" stroke="var(--dg-green)" stroke-width="1"/>
      <text x="108" y="143" text-anchor="middle" class="dg-tiny-bold">Ettuthokai</text>
      <text x="108" y="159" text-anchor="middle" class="dg-micro">8 anthologies (short)</text>
      <rect x="180" y="124" width="128" height="46" rx="9" fill="var(--dg-card)" stroke="var(--dg-green)" stroke-width="1"/>
      <text x="244" y="143" text-anchor="middle" class="dg-tiny-bold">Pattuppattu</text>
      <text x="244" y="159" text-anchor="middle" class="dg-micro">10 long narrative songs</text>

      <rect x="356" y="76" width="296" height="108" rx="14" fill="var(--dg-cream)" stroke="var(--dg-gold)" stroke-width="1.5"/>
      <text x="504" y="98" text-anchor="middle" class="dg-head-y">2. KILKANAKKU (18 Minor)</text>
      <text x="504" y="113" text-anchor="middle" class="dg-micro">Didactic (Poetic) · Akam (Love) &amp; Puram (War)</text>
      <rect x="372" y="124" width="264" height="46" rx="9" fill="var(--dg-card)" stroke="var(--dg-gold)" stroke-width="1"/>
      <text x="504" y="143" text-anchor="middle" class="dg-tiny-bold">Tirukkural · Naladiyar · Inna Narpathu</text>
      <text x="504" y="159" text-anchor="middle" class="dg-micro">Grammar: Tolkappiyam (2nd Sangam)</text>
    </svg>`
  },

  pg_a98_nagara_arch: {
    title: 'Nagara Temple Architecture — Cross-Section (PDF p.98)',
    caption: 'Key North Indian Nagara components: raised plinth (Jagati), curvilinear spire (Shikhara + Urushringas), Amalaka, Kalasha, and axial halls.',
    svg: `<svg viewBox="0 0 680 226" class="dg-svg" role="img" aria-label="Cross-section schematic of a Nagara temple labeling Kalasha, Amalaka, Shikhara, Urushringa, Garbhagriha, Antarala, Mandapa, Jagati">
      <rect width="680" height="226" rx="16" fill="var(--dg-bg)"/>
      <text x="340" y="21" text-anchor="middle" class="dg-kicker">NAGARA STYLE · ELEVATION SCHEMATIC (5TH C. CE ONWARDS)</text>
      <rect x="92" y="182" width="496" height="16" rx="4" fill="var(--dg-cream)" stroke="var(--dg-gold)" stroke-width="1.3"/>
      <rect x="116" y="168" width="448" height="14" rx="2" fill="var(--dg-card)" stroke="var(--dg-line-strong)"/>
      <!-- Entrance steps -->
      <path d="M564 182 h24 v16 h-24 z M564 176 h14 v6 h-14 z" fill="var(--dg-line-strong)"/>
      <!-- Main Shikhara -->
      <path d="M150 168 L150 118 Q162 56 210 56 Q258 56 270 118 L270 168 Z" fill="var(--dg-soft)" stroke="var(--dg-green)" stroke-width="1.8"/>
      <!-- Urushringas -->
      <path d="M138 168 L138 128 Q148 92 162 98 L162 168 Z" fill="var(--dg-soft)" stroke="var(--dg-green)" stroke-width="1.1"/>
      <path d="M258 168 L258 100 Q272 92 282 128 L282 168 Z" fill="var(--dg-soft)" stroke="var(--dg-green)" stroke-width="1.1"/>
      <!-- Garbhagriha -->
      <rect x="180" y="126" width="60" height="42" rx="4" fill="var(--dg-card)" stroke="var(--dg-green)" stroke-width="1.5"/>
      <text x="210" y="151" text-anchor="middle" class="dg-micro-g">Deity</text>
      <!-- Amalaka & Kalasha -->
      <ellipse cx="210" cy="52" rx="22" ry="7" fill="var(--dg-cream)" stroke="var(--dg-gold)" stroke-width="1.5"/>
      <path d="M203 45 L210 30 L217 45 Z" fill="var(--dg-gold)"/>
      <!-- Antarala -->
      <rect x="282" y="132" width="40" height="36" fill="var(--dg-blue-soft)" stroke="var(--dg-blue)" stroke-width="1.2"/>
      <!-- Maha Mandapa -->
      <path d="M322 168 L322 120 L382 88 L442 120 L442 168 Z" fill="var(--dg-blue-soft)" stroke="var(--dg-blue)" stroke-width="1.4"/>
      <!-- Mandapa -->
      <path d="M442 168 L442 132 L482 110 L522 132 L522 168 Z" fill="var(--dg-blue-soft)" stroke="var(--dg-blue)" stroke-width="1.3"/>
      <!-- Ardha Mandapa -->
      <path d="M522 168 L522 140 L544 126 L564 140 L564 168 Z" fill="var(--dg-blue-soft)" stroke="var(--dg-blue)" stroke-width="1.2"/>

      <line x1="210" y1="30" x2="292" y2="30" stroke="var(--dg-line-strong)"/>
      <text x="298" y="34" class="dg-micro-dark">Kalasha (Finial)</text>
      <line x1="232" y1="52" x2="292" y2="52" stroke="var(--dg-line-strong)"/>
      <text x="298" y="56" class="dg-micro-dark">Amalaka (Ribbed Disc)</text>
      <line x1="166" y1="78" x2="108" y2="66" stroke="var(--dg-line-strong)"/>
      <text x="104" y="69" text-anchor="end" class="dg-micro-dark">Shikhara</text>
      <line x1="142" y1="112" x2="96" y2="108" stroke="var(--dg-line-strong)"/>
      <text x="92" y="112" text-anchor="end" class="dg-micro">Urushringa</text>
      <text x="210" y="214" text-anchor="middle" class="dg-micro-g">Garbhagriha (Sanctum)</text>
      <text x="86" y="194" text-anchor="end" class="dg-micro-y">Jagati</text>
      <text x="108" y="178" text-anchor="end" class="dg-micro">Adhisthana</text>
      <text x="302" y="124" text-anchor="middle" class="dg-micro">Antarala</text>
      <text x="382" y="80" text-anchor="middle" class="dg-micro-b">Maha Mandapa</text>
      <text x="482" y="102" text-anchor="middle" class="dg-micro-b">Mandapa</text>
      <text x="546" y="118" text-anchor="middle" class="dg-micro">Ardha Mandapa</text>
      <text x="598" y="194" text-anchor="start" class="dg-micro">Steps</text>
    </svg>`
  },

  pg_a100_kalinga_deula: {
    title: 'Kalinga Architecture: Three Deula Types & Axial Plan (PDF p.100)',
    caption: 'Odisha’s Kalinga school distinguishes Rekha (curvilinear), Pidha (stepped pyramid), and Khakhara (barrel-vaulted Devi shrine) towers.',
    svg: `<svg viewBox="0 0 680 202" class="dg-svg" role="img" aria-label="Three Kalinga Deula tower types Rekha, Pidha, Khakhara and four axial chambers">
      <rect width="680" height="202" rx="16" fill="var(--dg-bg)"/>
      <text x="340" y="22" text-anchor="middle" class="dg-kicker">KALINGA STYLE  ·  THREE DEULA (TOWER) TYPES</text>
      ${[
        [24, 'REKHA DEULA', 'Curvilinear inward spire', 'Lingaraja · Jagannath', 'var(--dg-soft)', 'var(--dg-green)'],
        [240, 'PIDHA DEULA', 'Stepped pyramid roof', 'Assembly hall (Jagamohana)', 'var(--dg-cream)', 'var(--dg-gold)'],
        [456, 'KHAKHARA DEULA', 'Barrel-vaulted roof', 'Devi shrines (Vaital Deula)', 'var(--dg-pink)', 'var(--dg-bad)']
      ].map(([x, h, d1, ex, bg, br], i) => `
        <rect x="${x}" y="34" width="200" height="96" rx="12" fill="${bg}" stroke="${br}" stroke-width="1.4"/>
        ${i === 0 ? `<path d="M${x+80} 76 L${x+80} 54 Q${x+92} 41 ${x+100} 41 Q${x+108} 41 ${x+120} 54 L${x+120} 76 Z" fill="var(--dg-card)" stroke="${br}" stroke-width="1.4"/>`
        : i === 1 ? `<path d="M${x+64} 76 L${x+76} 66 L${x+81} 66 L${x+89} 55 L${x+94} 55 L${x+100} 44 L${x+106} 55 L${x+111} 55 L${x+119} 66 L${x+124} 66 L${x+136} 76 Z" fill="var(--dg-card)" stroke="${br}" stroke-width="1.4"/>`
        : `<path d="M${x+68} 76 L${x+68} 58 Q${x+100} 39 ${x+132} 58 L${x+132} 76 Z" fill="var(--dg-card)" stroke="${br}" stroke-width="1.4"/>`}
        <text x="${x + 100}" y="92" text-anchor="middle" class="dg-micro-dark">${h}</text>
        <text x="${x + 100}" y="106" text-anchor="middle" class="dg-micro">${d1}</text>
        <text x="${x + 100}" y="120" text-anchor="middle" class="dg-micro-b">${ex}</text>
      `).join('')}
      <text x="340" y="150" text-anchor="middle" class="dg-kicker">FOUR AXIAL CHAMBERS (INNER TO OUTER)</text>
      ${[
        [24, '1. Deula / Vimana', 'Sanctum (Garbhagriha)'],
        [188, '2. Jagamohana', 'Assembly Hall'],
        [352, '3. Natamandira', 'Dance / Festival Hall'],
        [516, '4. Bhogamandapa', 'Food Offering Hall']
      ].map(([x, h, sub], i) => `
        <rect x="${x}" y="158" width="140" height="32" rx="8" fill="var(--dg-card)" stroke="var(--dg-line-strong)"/>
        <text x="${x + 70}" y="172" text-anchor="middle" class="dg-micro-dark">${h}</text>
        <text x="${x + 70}" y="184" text-anchor="middle" class="dg-micro">${sub}</text>
        ${i < 3 ? `<path d="M${x + 142} 174 h20 m-5-4 5 4-5 4" stroke="var(--dg-gold)" stroke-width="1.6" fill="none"/>` : ''}
      `).join('')}
    </svg>`
  },

  pg_a104_pancha_rathas: {
    title: 'Pancha Rathas of Mahabalipuram — Architectural Plans (PDF p.104)',
    caption: 'Monolithic 7th c. CE granite chariots carved top-to-bottom under Pallava King Narasimhavarman I (UNESCO 1984).',
    svg: `<svg viewBox="0 0 680 156" class="dg-svg" role="img" aria-label="Five Pancha Rathas of Mahabalipuram showing Draupadi, Arjuna, Bhima, Dharmaraja, and Nakula-Sahadeva plans">
      <rect width="680" height="156" rx="16" fill="var(--dg-bg)"/>
      <text x="340" y="22" text-anchor="middle" class="dg-kicker">FIVE MONOLITHIC CHARIOT TEMPLES  ·  PROTOTYPES OF DRAVIDA STYLE</text>
      ${[
        [18, '1. Draupadi', 'Smallest · Hut roof', 'Durga shrine', 'Square plan', 'var(--dg-pink)', 'var(--dg-bad)'],
        [149, '2. Arjuna', 'Two-tiered', 'Square Vimana', 'Square plan', 'var(--dg-soft)', 'var(--dg-green)'],
        [280, '3. Bhima', 'Barrel-vaulted', 'Inspired Gopuram', 'Oblong plan', 'var(--dg-blue-soft)', 'var(--dg-blue)'],
        [411, '4. Dharmaraja', 'Largest &amp; tallest', '3-storey Vimana', 'Stepped square', 'var(--dg-cream)', 'var(--dg-gold)'],
        [542, '5. Nakula-Sah.', 'Elephant-back', 'Stone elephant', 'Apsidal plan', 'var(--dg-pink)', 'var(--dg-bad)']
      ].map(([x, nm, l1, l2, pl, bg, br]) => `
        <rect x="${x}" y="36" width="120" height="106" rx="12" fill="${bg}" stroke="${br}" stroke-width="1.4"/>
        <text x="${x + 60}" y="58" text-anchor="middle" class="dg-micro-dark">${nm}</text>
        <line x1="${x + 12}" y1="66" x2="${x + 108}" y2="66" stroke="var(--dg-line)"/>
        <text x="${x + 60}" y="84" text-anchor="middle" class="dg-micro">${l1}</text>
        <text x="${x + 60}" y="99" text-anchor="middle" class="dg-micro">${l2}</text>
        <rect x="${x + 12}" y="112" width="96" height="20" rx="10" fill="var(--dg-card)"/>
        <text x="${x + 60}" y="125" text-anchor="middle" class="dg-micro-b">${pl}</text>
      `).join('')}
    </svg>`
  },

  pg_a112_tripartite: {
    title: 'Tripartite Struggle for Kannauj (8th–10th c. CE, PDF p.112)',
    caption: 'Three rival powers — Palas (East), Gurjara-Pratiharas (West/Central), and Rashtrakutas (Deccan) — fought over Kannauj.',
    svg: `<svg viewBox="0 0 680 186" class="dg-svg" role="img" aria-label="Triangle diagram showing Palas, Gurjara-Pratiharas, and Rashtrakutas contesting Kannauj">
      <rect width="680" height="186" rx="16" fill="var(--dg-bg)"/>
      <text x="340" y="22" text-anchor="middle" class="dg-kicker">THREE-WAY IMPERIAL CONTEST  ·  8TH–10TH CENTURY CE</text>
      <path d="M218 87H258M422 87H462M340 110V128" stroke="var(--dg-gold)" stroke-width="2.4" fill="none" stroke-linecap="round"/>
      <rect x="258" y="64" width="164" height="46" rx="23" fill="var(--dg-forest)"/>
      <text x="340" y="85" text-anchor="middle" fill="#ffcf66" font-size="11.5" font-weight="800">KANNAUJ</text>
      <text x="340" y="100" text-anchor="middle" fill="#fffceb" font-size="9">Symbol of Imperial Power</text>

      <rect x="24" y="54" width="194" height="68" rx="13" fill="var(--dg-blue-soft)" stroke="var(--dg-blue)" stroke-width="1.5"/>
      <text x="121" y="76" text-anchor="middle" class="dg-head-b">PRATIHARAS</text>
      <text x="121" y="93" text-anchor="middle" class="dg-micro-dark">West &amp; Central India</text>
      <text x="121" y="108" text-anchor="middle" class="dg-micro">Rajasthan · MP · Gujarat</text>

      <rect x="462" y="54" width="194" height="68" rx="13" fill="var(--dg-soft)" stroke="var(--dg-green)" stroke-width="1.5"/>
      <text x="559" y="76" text-anchor="middle" class="dg-head-g">PALAS</text>
      <text x="559" y="93" text-anchor="middle" class="dg-micro-dark">East India · Mahayana</text>
      <text x="559" y="108" text-anchor="middle" class="dg-micro">Bengal &amp; Bihar</text>

      <rect x="220" y="128" width="240" height="46" rx="13" fill="var(--dg-cream)" stroke="var(--dg-gold)" stroke-width="1.5"/>
      <text x="340" y="149" text-anchor="middle" class="dg-head-y">RASHTRAKUTAS (Deccan)</text>
      <text x="340" y="164" text-anchor="middle" class="dg-micro">Maharashtra &amp; Karnataka</text>
    </svg>`
  },

  pg_a120_chola_sabha: {
    title: 'Chola Sabha Committees & Post-Chola Kingdoms (PDF p.120)',
    caption: 'Uttiramerur inscriptions record Kudavolai (lottery) elections to 4 key Sabha Variyams (3-year term; property/land mandatory).',
    svg: `<svg viewBox="0 0 680 186" class="dg-svg" role="img" aria-label="Four Chola Sabha committees and three kingdoms emerging after Chola rule">
      <rect width="680" height="186" rx="16" fill="var(--dg-bg)"/>
      <text x="340" y="22" text-anchor="middle" class="dg-kicker">CHOLA VILLAGE ASSEMBLY (SABHA)  ·  KUDAVOLAI LOTTERY</text>
      ${[
        [20, 'Eri Variyam', 'Tank &amp; irrigation', 'var(--dg-blue-soft)', 'var(--dg-blue)'],
        [184, 'Tottavariyam', 'Gardens &amp; orchards', 'var(--dg-soft)', 'var(--dg-green)'],
        [348, 'Pon Variyam', 'Gold &amp; finance', 'var(--dg-cream)', 'var(--dg-gold)'],
        [512, 'Nyaya Variyam', 'Justice &amp; disputes', 'var(--dg-pink)', 'var(--dg-bad)']
      ].map(([x, h, sub, bg, br]) => `
        <rect x="${x}" y="34" width="148" height="54" rx="11" fill="${bg}" stroke="${br}" stroke-width="1.4"/>
        <text x="${x + 74}" y="57" text-anchor="middle" class="dg-tiny-bold">${h}</text>
        <text x="${x + 74}" y="74" text-anchor="middle" class="dg-micro">${sub}</text>
      `).join('')}
      <line x1="20" y1="104" x2="660" y2="104" stroke="var(--dg-line)" stroke-dasharray="4 4"/>
      <text x="340" y="122" text-anchor="middle" class="dg-kicker">KINGDOMS EMERGING AFTER CHOLA RULE</text>
      ${[
        [24, 'Yadavas', 'Capital: Devagiri (MH)', 'Seuna dynasty'],
        [240, 'Hoysalas', 'Capital: Halebidu (KA)', 'Star-shaped temples'],
        [456, 'Kakatiyas', 'Capital: Warangal (TS)', 'Famous Toranas']
      ].map(([x, h, cap, note]) => `
        <rect x="${x}" y="132" width="200" height="42" rx="11" fill="var(--dg-card)" stroke="var(--dg-line-strong)"/>
        <text x="${x + 100}" y="150" text-anchor="middle" class="dg-tiny-bold">${h}</text>
        <text x="${x + 100}" y="165" text-anchor="middle" class="dg-micro">${cap} · ${note}</text>
      `).join('')}
    </svg>`
  },

  pg_a44_mahajanapadas: {
    title: 'Seven Factors Behind the Rise of Mahajanapadas (PDF p.44)',
    caption: 'Iron tools, fertile Ganga plains, trade routes, and permanent armies transformed tribal Janas into territorial empires (Magadha supreme).',
    svg: `<svg viewBox="0 0 680 154" class="dg-svg" role="img" aria-label="Seven factors behind the rise of Mahajanapadas leading to Magadha supremacy">
      <rect width="680" height="154" rx="16" fill="var(--dg-bg)"/>
      <text x="340" y="22" text-anchor="middle" class="dg-kicker">RISE OF TERRITORIAL STATES  ·  KASI → KOSALA → MAGADHA</text>
      ${[
        [20, 36, '1. Iron Tools', 'Higher farm yield', 'var(--dg-soft)', 'var(--dg-green)'],
        [184, 36, '2. Urbanisation', 'Rajgir · Ujjain · Taxila', 'var(--dg-blue-soft)', 'var(--dg-blue)'],
        [348, 36, '3. Trade Routes', 'Merchant control', 'var(--dg-cream)', 'var(--dg-gold)'],
        [512, 36, '4. Fixed Borders', 'End of tribal polity', 'var(--dg-pink)', 'var(--dg-bad)'],
        [72, 92, '5. Organised Army', 'Fertile-land wars', 'var(--dg-cream)', 'var(--dg-gold)'],
        [266, 92, '6. Varna Hierarchy', 'Kshatriya rulers', 'var(--dg-blue-soft)', 'var(--dg-blue)'],
        [460, 92, '7. Ganga Alluvium', 'Rich agrarian base', 'var(--dg-soft)', 'var(--dg-green)']
      ].map(([x, y, h, sub, bg, br]) => `
        <rect x="${x}" y="${y}" width="148" height="46" rx="11" fill="${bg}" stroke="${br}" stroke-width="1.4"/>
        <text x="${x + 74}" y="${y + 20}" text-anchor="middle" class="dg-micro-dark">${h}</text>
        <text x="${x + 74}" y="${y + 35}" text-anchor="middle" class="dg-micro">${sub}</text>
      `).join('')}
    </svg>`
  }
};

function renderDiagram(id) {
  const d = STUDY_DIAGRAMS[id];
  if (!d) return '';
  return '<figure class="dg-card" id="dg-' + esc(id) + '">' +
    '<div class="between dg-head"><div class="row" style="gap:8px;min-width:0"><span class="dg-badge">' + I('layers', 14) + '</span><b class="grow">' + esc(d.title) + '</b></div>' +
    '<button type="button" class="link dg-zoom" data-do="viewdiagram:' + esc(id) + '" aria-label="Enlarge diagram ' + esc(d.title) + '">Zoom' + I('arrowne', 13) + '</button></div>' +
    '<div class="dg-frame" role="button" tabindex="0" data-do="viewdiagram:' + esc(id) + '" aria-label="Tap to enlarge ' + esc(d.title) + '">' + d.svg + '</div>' +
    '<figcaption class="dg-cap">' + esc(d.caption) + '</figcaption>' +
  '</figure>';
}

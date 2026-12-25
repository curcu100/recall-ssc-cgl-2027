// Handcrafted, theme-aware SVG visual diagrams & schematic maps for Master Notes (v5.2.0 · 34 diagrams, 49/49 chapters).
// Adapts automatically to AMOLED Atlas Dark (#000000) and Warm Paper Atlas Light (#faf8f1).
const STUDY_DIAGRAMS = {
  // ===== POLITY (16 Diagrams) =====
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

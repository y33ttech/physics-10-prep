/* ============================================================
   Physics Visual SVG Illustrations (window.PHYS_FIGURES):
     - lessons[lessonId]:   Visual scene on the dark Lesson stage
                            during Step 1 (predict) — illustrates
                            the exact scenario WITHOUT spoiling!
     - worked["mod-idx"]:   Visual diagram for every Worked Example
                            in all 3 modules (12 diagrams).
     - question(q):         Dynamic/schematic SVG illustration for
                            practice & exam questions (works even
                            for randomized variant questions!).
   All SVGs use direction:ltr so arrows, axes & units never flip.
   ============================================================ */
window.PHYS_FIGURES = (function () {
  const DEFS = `<defs>
    <marker id="pf-b" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto"><path d="M0 0L10 5L0 10z" fill="#60a5fa"/></marker>
    <marker id="pf-p" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto"><path d="M0 0L10 5L0 10z" fill="#f472b6"/></marker>
    <marker id="pf-g" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto"><path d="M0 0L10 5L0 10z" fill="#34d399"/></marker>
    <marker id="pf-y" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto"><path d="M0 0L10 5L0 10z" fill="#ffd84d"/></marker>
    <marker id="pf-o" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto"><path d="M0 0L10 5L0 10z" fill="#fb923c"/></marker>
    <marker id="pf-r" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto"><path d="M0 0L10 5L0 10z" fill="#f87171"/></marker>
  </defs>`;

  const LDEFS = `<defs>
    <marker id="pl-b" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto"><path d="M0 0L10 5L0 10z" fill="var(--vecA)"/></marker>
    <marker id="pl-p" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto"><path d="M0 0L10 5L0 10z" fill="var(--vecB)"/></marker>
    <marker id="pl-g" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto"><path d="M0 0L10 5L0 10z" fill="var(--res)"/></marker>
    <marker id="pl-v" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto"><path d="M0 0L10 5L0 10z" fill="var(--vel)"/></marker>
    <marker id="pl-a" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto"><path d="M0 0L10 5L0 10z" fill="var(--acc)"/></marker>
    <marker id="pl-r" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto"><path d="M0 0L10 5L0 10z" fill="var(--bad)"/></marker>
  </defs>`;

  /* ============================================================
     1. LESSON STAGE ILLUSTRATIONS (Dark board, 12 lessons)
     ============================================================ */
  const lessons = {
    "vec-L1": `<svg class="stage-svg" viewBox="0 0 360 175" role="img" aria-label="איור: דנה הולכת 3 מטר ימינה ו-4 מטר קדימה">
      ${DEFS}
      <!-- Grid hint -->
      <line x1="70" y1="140" x2="210" y2="140" stroke="#60a5fa" stroke-width="4" stroke-linecap="round" marker-end="url(#pf-b)"/>
      <line x1="210" y1="140" x2="210" y2="34" stroke="#f472b6" stroke-width="4" stroke-linecap="round" marker-end="url(#pf-p)"/>
      <path d="M 196 140 V 126 H 210" fill="none" stroke="#94a3b8" stroke-width="1.8"/>
      <!-- Dashed straight rope "?" -->
      <line x1="70" y1="140" x2="206" y2="38" stroke="#ffd84d" stroke-width="3.2" stroke-dasharray="7 5" marker-end="url(#pf-y)"/>
      <circle cx="70" cy="140" r="5" fill="#fff"/>
      <circle cx="210" cy="34" r="5" fill="#ffd84d"/>
      <g font-family="JetBrains Mono, monospace" font-size="13" font-weight="700" text-anchor="middle">
        <text x="140" y="162" fill="#60a5fa">3 m</text>
        <text x="234" y="92" fill="#f472b6">4 m</text>
        <text x="108" y="66" fill="#ffd84d" font-size="14">R = ?</text>
        <text x="58" y="160" fill="#cbd5e1" font-size="11">התחלה</text>
      </g>
    </svg>`,

    "vec-L2": `<svg class="stage-svg" viewBox="0 0 360 175" role="img" aria-label="איור: סירה חוצה נהר ב-4 מטר לשנייה עם זרם הצידה של 3 מטר לשנייה">
      ${DEFS}
      <!-- River water -->
      <rect x="20" y="28" width="320" height="120" rx="10" fill="#0ea5e9" fill-opacity="0.16" stroke="#38bdf8" stroke-opacity="0.35" stroke-width="1.5"/>
      <line x1="20" y1="28" x2="340" y2="28" stroke="#34d399" stroke-width="3"/>
      <line x1="20" y1="148" x2="340" y2="148" stroke="#34d399" stroke-width="3"/>
      <!-- Boat -->
      <polygon points="105,134 125,134 115,112" fill="#fff"/>
      <!-- Engine arrow up, Current arrow right, Resultant dashed -->
      <line x1="115" y1="126" x2="115" y2="46" stroke="#60a5fa" stroke-width="3.8" marker-end="url(#pf-b)"/>
      <line x1="115" y1="126" x2="215" y2="126" stroke="#f472b6" stroke-width="3.8" marker-end="url(#pf-p)"/>
      <line x1="115" y1="126" x2="210" y2="48" stroke="#ffd84d" stroke-width="3.2" stroke-dasharray="7 5" marker-end="url(#pf-y)"/>
      <g font-family="JetBrains Mono, monospace" font-size="12.5" font-weight="700">
        <text x="104" y="84" fill="#60a5fa" text-anchor="end">מנוע 4 m/s</text>
        <text x="172" y="143" fill="#f472b6" text-anchor="middle">זרם 3 m/s</text>
        <text x="196" y="72" fill="#ffd84d">לאן? כמה?</text>
      </g>
    </svg>`,

    "vec-L3": `<svg class="stage-svg" viewBox="0 0 360 175" role="img" aria-label="איור: 3 צעדים ימינה וביטול 2 צעדים למעלה">
      ${DEFS}
      <circle cx="84" cy="94" r="5" fill="#fff"/>
      <line x1="84" y1="94" x2="204" y2="94" stroke="#60a5fa" stroke-width="4" marker-end="url(#pf-b)"/>
      <!-- Original B (up) faded & crossed -->
      <line x1="204" y1="94" x2="204" y2="34" stroke="#f472b6" stroke-width="3" stroke-dasharray="5 4" opacity="0.45" marker-end="url(#pf-p)"/>
      <line x1="194" y1="54" x2="214" y2="74" stroke="#f87171" stroke-width="2.5"/>
      <line x1="214" y1="54" x2="194" y2="74" stroke="#f87171" stroke-width="2.5"/>
      <!-- Question downward/result -->
      <line x1="204" y1="94" x2="204" y2="150" stroke="#ffd84d" stroke-width="3.5" stroke-dasharray="6 4" marker-end="url(#pf-y)"/>
      <g font-family="JetBrains Mono, monospace" font-size="12.5" font-weight="700">
        <text x="144" y="82" fill="#60a5fa" text-anchor="middle">A = 3 ימינה</text>
        <text x="220" y="58" fill="#f472b6" opacity="0.7">B = 2 למעלה (לבטל!)</text>
        <text x="220" y="132" fill="#ffd84d">-B = ?</text>
      </g>
    </svg>`,

    "vec-L4": `<svg class="stage-svg" viewBox="0 0 360 175" role="img" aria-label="איור: משיכת מזוודה בכוח 20 ניוטון בזווית 30 מעלות">
      ${DEFS}
      <!-- Floor -->
      <line x1="30" y1="142" x2="330" y2="142" stroke="#64748b" stroke-width="2.5"/>
      <!-- Suitcase -->
      <rect x="64" y="88" width="66" height="44" rx="6" fill="#334155" stroke="#94a3b8" stroke-width="2"/>
      <circle cx="78" cy="136" r="6" fill="#cbd5e1"/><circle cx="116" cy="136" r="6" fill="#cbd5e1"/>
      <!-- Pull force F=20N at 30 deg -->
      <line x1="130" y1="100" x2="268" y2="38" stroke="#ffd84d" stroke-width="4" marker-end="url(#pf-y)"/>
      <!-- Dashed Fx and Fy -->
      <line x1="130" y1="100" x2="268" y2="100" stroke="#60a5fa" stroke-width="2.8" stroke-dasharray="6 4" marker-end="url(#pf-b)"/>
      <line x1="268" y1="100" x2="268" y2="42" stroke="#f472b6" stroke-width="2.8" stroke-dasharray="6 4" marker-end="url(#pf-p)"/>
      <path d="M 168 100 A 38 38 0 0 0 164 84" fill="none" stroke="#fff" stroke-width="2"/>
      <g font-family="JetBrains Mono, monospace" font-size="12.5" font-weight="700">
        <text x="192" y="56" fill="#ffd84d" text-anchor="middle">F = 20 N</text>
        <text x="184" y="94" fill="#fff" font-size="11.5">30°</text>
        <text x="200" y="122" fill="#60a5fa" text-anchor="middle">קדימה (Fx) = ?</text>
        <text x="278" y="74" fill="#f472b6">למעלה (Fy)</text>
      </g>
    </svg>`,

    "cv-L1": `<svg class="stage-svg" viewBox="0 0 360 155" role="img" aria-label="איור: מכונית ב-x=10 מטר נוסעת ב-5 מטר לשנייה במשך 4 שניות">
      ${DEFS}
      <!-- Road axis -->
      <line x1="30" y1="108" x2="330" y2="108" stroke="#94a3b8" stroke-width="2.5"/>
      <line x1="76" y1="100" x2="76" y2="116" stroke="#fff" stroke-width="2.5"/>
      <!-- Car at x=10 -->
      <rect x="58" y="76" width="38" height="20" rx="5" fill="#60a5fa"/>
      <circle cx="68" cy="99" r="5" fill="#e2e8f0"/><circle cx="86" cy="99" r="5" fill="#e2e8f0"/>
      <!-- Velocity arrow -->
      <line x1="102" y1="86" x2="188" y2="86" stroke="#ffd84d" stroke-width="3.5" marker-end="url(#pf-y)"/>
      <!-- Future ghost car at t=4s -->
      <rect x="246" y="76" width="38" height="20" rx="5" fill="none" stroke="#34d399" stroke-width="2.2" stroke-dasharray="5 3"/>
      <g font-family="JetBrains Mono, monospace" font-size="12.5" font-weight="700" text-anchor="middle">
        <text x="76" y="134" fill="#fff">x₀ = 10 m</text>
        <text x="76" y="66" fill="#94a3b8" font-size="11">t = 0</text>
        <text x="148" y="74" fill="#ffd84d">v = 5 m/s</text>
        <text x="265" y="66" fill="#34d399" font-size="11">t = 4 s</text>
        <text x="265" y="134" fill="#34d399">x = ?</text>
      </g>
    </svg>`,

    "cv-L2": `<svg class="stage-svg" viewBox="0 0 360 155" role="img" aria-label="איור: השוואת רץ ב-10 מטר לשנייה מול רוכב ב-10 קמ״ש">
      ${DEFS}
      <!-- Top lane: 10 m/s -->
      <rect x="24" y="24" width="312" height="46" rx="10" fill="#60a5fa" fill-opacity="0.14" stroke="#60a5fa" stroke-width="1.5"/>
      <line x1="50" y1="47" x2="210" y2="47" stroke="#60a5fa" stroke-width="4" marker-end="url(#pf-b)"/>
      <text x="320" y="52" font-family="JetBrains Mono, monospace" font-size="14" font-weight="700" fill="#60a5fa" text-anchor="end">10 m/s</text>
      <!-- Bottom lane: 10 km/h -->
      <rect x="24" y="88" width="312" height="46" rx="10" fill="#fb923c" fill-opacity="0.14" stroke="#fb923c" stroke-width="1.5"/>
      <line x1="50" y1="111" x2="115" y2="111" stroke="#fb923c" stroke-width="4" marker-end="url(#pf-o)"/>
      <text x="320" y="116" font-family="JetBrains Mono, monospace" font-size="14" font-weight="700" fill="#fb923c" text-anchor="end">10 km/h</text>
      <text x="180" y="150" font-family="Rubik, sans-serif" font-size="12" font-weight="700" fill="#ffd84d" text-anchor="middle">אותו מספר (10) – מי באמת מהיר יותר?</text>
    </svg>`,

    "cv-L3": `<svg class="stage-svg" viewBox="0 0 360 175" role="img" aria-label="איור: גרף מקום-זמן x(t) עם קו ישר יורד מ-40 ל-0">
      ${DEFS}
      <!-- Axes -->
      <line x1="64" y1="142" x2="310" y2="142" stroke="#cbd5e1" stroke-width="2.2"/>
      <line x1="64" y1="142" x2="64" y2="24" stroke="#cbd5e1" stroke-width="2.2"/>
      <!-- Downward straight line -->
      <line x1="64" y1="40" x2="270" y2="142" stroke="#ffd84d" stroke-width="4" stroke-linecap="round"/>
      <circle cx="64" cy="40" r="5" fill="#ffd84d"/>
      <circle cx="270" cy="142" r="5" fill="#34d399"/>
      <g font-family="JetBrains Mono, monospace" font-size="12.5" font-weight="700">
        <text x="54" y="44" fill="#ffd84d" text-anchor="end">40 m</text>
        <text x="54" y="146" fill="#cbd5e1" text-anchor="end">0</text>
        <text x="64" y="18" fill="#cbd5e1" text-anchor="middle">x (m)</text>
        <text x="318" y="146" fill="#cbd5e1">t (s)</text>
        <text x="190" y="78" fill="#ffd84d">קו ישר יורד = ?</text>
        <text x="270" y="162" fill="#34d399" text-anchor="middle">בית (x=0)</text>
      </g>
    </svg>`,

    "cv-L4": `<svg class="stage-svg" viewBox="0 0 360 155" role="img" aria-label="איור: שני חברים יוצאים זה לקראת זה משני קצות שביל באורך 80 מטר">
      ${DEFS}
      <line x1="40" y1="102" x2="320" y2="102" stroke="#94a3b8" stroke-width="2.5"/>
      <!-- Friend A -->
      <circle cx="48" cy="78" r="10" fill="#60a5fa"/>
      <line x1="62" y1="78" x2="144" y2="78" stroke="#60a5fa" stroke-width="3.8" marker-end="url(#pf-b)"/>
      <!-- Friend B -->
      <circle cx="312" cy="78" r="10" fill="#f472b6"/>
      <line x1="298" y1="78" x2="238" y2="78" stroke="#f472b6" stroke-width="3.8" marker-end="url(#pf-p)"/>
      <!-- Meeting question -->
      <line x1="180" y1="92" x2="180" y2="112" stroke="#ffd84d" stroke-width="2.5" stroke-dasharray="3 2"/>
      <g font-family="JetBrains Mono, monospace" font-size="12.5" font-weight="700" text-anchor="middle">
        <text x="48" y="58" fill="#60a5fa">A (6 m/s)</text>
        <text x="312" y="58" fill="#f472b6">B (4 m/s)</text>
        <text x="48" y="126" fill="#cbd5e1">x = 0</text>
        <text x="180" y="130" fill="#ffd84d">מפגש = ?</text>
        <text x="312" y="126" fill="#cbd5e1">x = 80 m</text>
      </g>
    </svg>`,

    "ca-L1": `<svg class="stage-svg" viewBox="0 0 360 155" role="img" aria-label="איור: מכונית מאיצה ממנוחה ומוסיפה 3 מטר לשנייה בכל שנייה">
      ${DEFS}
      <line x1="24" y1="112" x2="336" y2="112" stroke="#94a3b8" stroke-width="2.2"/>
      <!-- Time steps t=0..4 with growing speed arrows -->
      <circle cx="42" cy="86" r="6" fill="#cbd5e1"/>
      <circle cx="102" cy="86" r="6" fill="#60a5fa"/><line x1="108" y1="86" x2="128" y2="86" stroke="#60a5fa" stroke-width="3" marker-end="url(#pf-b)"/>
      <circle cx="170" cy="86" r="6" fill="#60a5fa"/><line x1="176" y1="86" x2="210" y2="86" stroke="#60a5fa" stroke-width="3" marker-end="url(#pf-b)"/>
      <circle cx="242" cy="86" r="6" fill="#60a5fa"/><line x1="248" y1="86" x2="294" y2="86" stroke="#60a5fa" stroke-width="3" marker-end="url(#pf-b)"/>
      <circle cx="316" cy="86" r="8" fill="#ffd84d"/>
      <g font-family="JetBrains Mono, monospace" font-size="11.5" font-weight="700" text-anchor="middle">
        <text x="42" y="132" fill="#cbd5e1">t=0</text><text x="42" y="68" fill="#cbd5e1">0</text>
        <text x="102" y="132" fill="#cbd5e1">1s</text><text x="115" y="68" fill="#60a5fa">+3</text>
        <text x="170" y="132" fill="#cbd5e1">2s</text><text x="188" y="68" fill="#60a5fa">+3</text>
        <text x="242" y="132" fill="#cbd5e1">3s</text><text x="262" y="68" fill="#60a5fa">+3</text>
        <text x="316" y="132" fill="#ffd84d">4s</text><text x="316" y="64" fill="#ffd84d" font-size="14">v = ?</text>
      </g>
    </svg>`,

    "ca-L2": `<svg class="stage-svg" viewBox="0 0 360 155" role="img" aria-label="איור: אופניים נוסעים שמאלה ורוח גב דוחפת גם שמאלה">
      ${DEFS}
      <line x1="30" y1="114" x2="330" y2="114" stroke="#94a3b8" stroke-width="2.2"/>
      <text x="322" y="134" font-family="JetBrains Mono, monospace" font-size="12" fill="#94a3b8" text-anchor="end">+ ימינה</text>
      <text x="38" y="134" font-family="JetBrains Mono, monospace" font-size="12" fill="#94a3b8">− שמאלה</text>
      <!-- Rider moving LEFT -->
      <circle cx="222" cy="90" r="11" fill="#60a5fa"/>
      <!-- Velocity arrow LEFT -->
      <line x1="205" y1="82" x2="108" y2="82" stroke="#60a5fa" stroke-width="4" marker-end="url(#pf-b)"/>
      <!-- Wind acceleration arrow LEFT -->
      <line x1="296" y1="54" x2="210" y2="54" stroke="#fb923c" stroke-width="4" marker-end="url(#pf-o)"/>
      <g font-family="JetBrains Mono, monospace" font-size="12.5" font-weight="700" text-anchor="middle">
        <text x="150" y="72" fill="#60a5fa">v = −6 m/s</text>
        <text x="256" y="42" fill="#fb923c">רוח: a = −2 m/s²</text>
        <text x="180" y="148" fill="#ffd84d" font-family="Rubik, sans-serif">שניהם באותו כיוון – מאיץ או מאט?</text>
      </g>
    </svg>`,

    "ca-L3": `<svg class="stage-svg" viewBox="0 0 360 155" role="img" aria-label="איור: מכונית ב-12 מטר לשנייה בולמת לקראת מעבר חציה במרחק 24 מטר">
      ${DEFS}
      <line x1="24" y1="108" x2="336" y2="108" stroke="#94a3b8" stroke-width="2.5"/>
      <!-- Crosswalk stripes at x=24m -->
      <g fill="#fff" opacity="0.85">
        <rect x="218" y="96" width="8" height="12"/><rect x="230" y="96" width="8" height="12"/><rect x="242" y="96" width="8" height="12"/>
      </g>
      <!-- Car -->
      <rect x="44" y="76" width="42" height="22" rx="5" fill="#60a5fa"/>
      <circle cx="55" cy="100" r="5" fill="#e2e8f0"/><circle cx="75" cy="100" r="5" fill="#e2e8f0"/>
      <!-- v0 right, a left -->
      <line x1="92" y1="84" x2="162" y2="84" stroke="#60a5fa" stroke-width="3.5" marker-end="url(#pf-b)"/>
      <line x1="86" y1="56" x2="40" y2="56" stroke="#f87171" stroke-width="3.5" marker-end="url(#pf-r)"/>
      <g font-family="JetBrains Mono, monospace" font-size="12" font-weight="700" text-anchor="middle">
        <text x="128" y="74" fill="#60a5fa">v₀ = 12 m/s</text>
        <text x="64" y="44" fill="#f87171">a = −2 m/s²</text>
        <text x="234" y="130" fill="#ffd84d">מעבר חציה (24 m)</text>
        <text x="296" y="80" fill="#ffd84d">עוצר לפני או אחרי?</text>
      </g>
    </svg>`,

    "ca-L4": `<svg class="stage-svg" viewBox="0 0 360 175" role="img" aria-label="איור: גרף מהירות-זמן עם מלבן בגובה 10 וברוחב 4 ושטח 40">
      ${DEFS}
      <!-- Shaded rectangle area -->
      <rect x="74" y="48" width="184" height="92" fill="#ffd84d" fill-opacity="0.24" stroke="#ffd84d" stroke-width="2"/>
      <line x1="74" y1="48" x2="258" y2="48" stroke="#ffd84d" stroke-width="4"/>
      <!-- Axes -->
      <line x1="74" y1="140" x2="310" y2="140" stroke="#cbd5e1" stroke-width="2.2"/>
      <line x1="74" y1="140" x2="74" y2="24" stroke="#cbd5e1" stroke-width="2.2"/>
      <g font-family="JetBrains Mono, monospace" font-size="12.5" font-weight="700">
        <text x="62" y="53" fill="#ffd84d" text-anchor="end">10</text>
        <text x="74" y="18" fill="#cbd5e1" text-anchor="middle">v (m/s)</text>
        <text x="258" y="158" fill="#cbd5e1" text-anchor="middle">t = 4 s</text>
        <text x="166" y="98" fill="#ffd84d" text-anchor="middle" font-size="14">שטח = 10 × 4 = 40</text>
      </g>
    </svg>`
  };

  /* ============================================================
     2. WORKED EXAMPLES ILLUSTRATIONS (12 examples, light/dark CSS vars)
     ============================================================ */
  const worked = {
    "vectors-0": `<svg class="ex-svg" viewBox="0 0 250 135" role="img" aria-label="3 מטר מזרחה ו-4 מטר צפונה">
      ${LDEFS}
      <line x1="48" y1="108" x2="150" y2="108" stroke="var(--vecA)" stroke-width="3.2" marker-end="url(#pl-b)"/>
      <line x1="150" y1="108" x2="150" y2="24" stroke="var(--vecB)" stroke-width="3.2" marker-end="url(#pl-p)"/>
      <line x1="48" y1="108" x2="147" y2="27" stroke="var(--res)" stroke-width="3.4" marker-end="url(#pl-g)"/>
      <path d="M 138 108 V 96 H 150" fill="none" stroke="var(--text-dim)" stroke-width="1.6"/>
      <g font-family="JetBrains Mono, monospace" font-size="12" font-weight="700" text-anchor="middle">
        <text x="100" y="125" fill="var(--vecA)">3 m</text>
        <text x="178" y="70" fill="var(--vecB)">4 m</text>
        <text x="84" y="58" fill="var(--res)">R = 5 m</text>
      </g>
    </svg>`,

    "vectors-1": `<svg class="ex-svg" viewBox="0 0 250 140" role="img" aria-label="וקטורים A=(4,3) ו-B=(1,-5) על מערכת צירים">
      ${LDEFS}
      <line x1="30" y1="68" x2="220" y2="68" stroke="var(--line)" stroke-width="1.8"/>
      <line x1="88" y1="14" x2="88" y2="128" stroke="var(--line)" stroke-width="1.8"/>
      <line x1="88" y1="68" x2="168" y2="24" stroke="var(--vecA)" stroke-width="3.2" marker-end="url(#pl-b)"/>
      <line x1="88" y1="68" x2="108" y2="122" stroke="var(--vecB)" stroke-width="3.2" marker-end="url(#pl-p)"/>
      <g font-family="JetBrains Mono, monospace" font-size="11.5" font-weight="700">
        <text x="174" y="26" fill="var(--vecA)">A(4,3)</text>
        <text x="116" y="124" fill="var(--vecB)">B(1,-5)</text>
      </g>
    </svg>`,

    "vectors-2": `<svg class="ex-svg" viewBox="0 0 250 130" role="img" aria-label="פירוק וקטור 10 בזווית 30 מעלות">
      ${LDEFS}
      <line x1="38" y1="104" x2="196" y2="104" stroke="var(--vel)" stroke-width="3" stroke-dasharray="5 3" marker-end="url(#pl-v)"/>
      <line x1="196" y1="104" x2="196" y2="36" stroke="var(--acc)" stroke-width="3" stroke-dasharray="5 3" marker-end="url(#pl-a)"/>
      <line x1="38" y1="104" x2="194" y2="38" stroke="var(--vecA)" stroke-width="3.4" marker-end="url(#pl-b)"/>
      <path d="M 74 104 A 36 36 0 0 0 70 90" fill="none" stroke="var(--ink)" stroke-width="1.8"/>
      <g font-family="JetBrains Mono, monospace" font-size="11.5" font-weight="700">
        <text x="106" y="58" fill="var(--vecA)">A = 10</text>
        <text x="82" y="98" fill="var(--ink)">30°</text>
        <text x="118" y="122" fill="var(--vel)" text-anchor="middle">Ax = 10·cos30°</text>
        <text x="204" y="74" fill="var(--acc)">Ay</text>
      </g>
    </svg>`,

    "vectors-3": `<svg class="ex-svg" viewBox="0 0 280 110" role="img" aria-label="שני כוחות 6N ו-8N: אותו כיוון, הפוכים וניצבים">
      ${LDEFS}
      <!-- Same dir -->
      <line x1="16" y1="42" x2="54" y2="42" stroke="var(--vecA)" stroke-width="3" marker-end="url(#pl-b)"/>
      <line x1="56" y1="42" x2="96" y2="42" stroke="var(--vecB)" stroke-width="3" marker-end="url(#pl-p)"/>
      <text x="56" y="70" font-family="JetBrains Mono, monospace" font-size="11" font-weight="700" fill="var(--res)" text-anchor="middle">6+8 = 14 N</text>
      <!-- Opposite -->
      <line x1="152" y1="34" x2="118" y2="34" stroke="var(--vecA)" stroke-width="3" marker-end="url(#pl-b)"/>
      <line x1="126" y1="48" x2="174" y2="48" stroke="var(--vecB)" stroke-width="3" marker-end="url(#pl-p)"/>
      <text x="148" y="70" font-family="JetBrains Mono, monospace" font-size="11" font-weight="700" fill="var(--bad)" text-anchor="middle">8−6 = 2 N</text>
      <!-- Perpendicular -->
      <line x1="208" y1="54" x2="256" y2="54" stroke="var(--vecB)" stroke-width="3" marker-end="url(#pl-p)"/>
      <line x1="208" y1="54" x2="208" y2="20" stroke="var(--vecA)" stroke-width="3" marker-end="url(#pl-b)"/>
      <text x="234" y="74" font-family="JetBrains Mono, monospace" font-size="11" font-weight="700" fill="var(--ink)" text-anchor="middle">90° → 10 N</text>
    </svg>`,

    "velocity-0": `<svg class="ex-svg" viewBox="0 0 260 95" role="img" aria-label="מכונית ב-72 קמ״ש (20 מטר לשנייה) למשך 15 שניות">
      ${LDEFS}
      <line x1="20" y1="68" x2="240" y2="68" stroke="var(--ink)" stroke-width="2"/>
      <rect x="28" y="42" width="38" height="18" rx="4" fill="var(--vecA)"/>
      <line x1="72" y1="51" x2="188" y2="51" stroke="var(--vel)" stroke-width="3.2" marker-end="url(#pl-v)"/>
      <g font-family="JetBrains Mono, monospace" font-size="11.5" font-weight="700" text-anchor="middle">
        <text x="130" y="38" fill="var(--vel)">72 km/h = 20 m/s</text>
        <text x="130" y="86" fill="var(--text-dim)">t = 15 s → Δx = 300 m</text>
      </g>
    </svg>`,

    "velocity-1": `<svg class="ex-svg" viewBox="0 0 270 105" role="img" aria-label="מפגש מכונית A ב-20 מטר לשנייה ומכונית B ב-10 מטר לשנייה שמאלה מ-600 מטר">
      ${LDEFS}
      <line x1="22" y1="74" x2="248" y2="74" stroke="var(--ink)" stroke-width="2"/>
      <circle cx="32" cy="54" r="7" fill="var(--vecA)"/><line x1="42" y1="54" x2="112" y2="54" stroke="var(--vecA)" stroke-width="3.2" marker-end="url(#pl-b)"/>
      <circle cx="238" cy="54" r="7" fill="var(--vecB)"/><line x1="228" y1="54" x2="180" y2="54" stroke="var(--vecB)" stroke-width="3.2" marker-end="url(#pl-p)"/>
      <g font-family="JetBrains Mono, monospace" font-size="11" font-weight="700" text-anchor="middle">
        <text x="72" y="38" fill="var(--vecA)">A: +20 m/s</text>
        <text x="206" y="38" fill="var(--vecB)">B: −10 m/s</text>
        <text x="32" y="92" fill="var(--ink)">0</text>
        <text x="238" y="92" fill="var(--ink)">600 m</text>
      </g>
    </svg>`,

    "velocity-2": `<svg class="ex-svg" viewBox="0 0 270 105" role="img" aria-label="מרדף: A ב-25 מטר לשנייה אחרי B שנמצאת 100 מטר לפניה ב-15 מטר לשנייה">
      ${LDEFS}
      <line x1="22" y1="74" x2="248" y2="74" stroke="var(--ink)" stroke-width="2"/>
      <circle cx="34" cy="54" r="7" fill="var(--vecA)"/><line x1="44" y1="54" x2="116" y2="54" stroke="var(--vecA)" stroke-width="3.2" marker-end="url(#pl-b)"/>
      <circle cx="144" cy="54" r="7" fill="var(--vecB)"/><line x1="154" y1="54" x2="206" y2="54" stroke="var(--vecB)" stroke-width="3.2" marker-end="url(#pl-p)"/>
      <g font-family="JetBrains Mono, monospace" font-size="11" font-weight="700" text-anchor="middle">
        <text x="74" y="38" fill="var(--vecA)">A: 25 m/s</text>
        <text x="178" y="38" fill="var(--vecB)">B: 15 m/s</text>
        <text x="34" y="92" fill="var(--ink)">0</text>
        <text x="144" y="92" fill="var(--ink)">100 m</text>
      </g>
    </svg>`,

    "velocity-3": `<svg class="ex-svg" viewBox="0 0 270 105" role="img" aria-label="הליכה 40 מטר מזרחה ואז 10 מטר מערבה">
      ${LDEFS}
      <line x1="28" y1="74" x2="242" y2="74" stroke="var(--ink)" stroke-width="2"/>
      <line x1="36" y1="50" x2="220" y2="50" stroke="var(--vecA)" stroke-width="3.2" marker-end="url(#pl-b)"/>
      <line x1="220" y1="34" x2="174" y2="34" stroke="var(--bad)" stroke-width="3.2" marker-end="url(#pl-r)"/>
      <g font-family="JetBrains Mono, monospace" font-size="11" font-weight="700" text-anchor="middle">
        <text x="128" y="66" fill="var(--vecA)">+40 m</text>
        <text x="197" y="24" fill="var(--bad)">−10 m</text>
        <text x="36" y="92" fill="var(--ink)">0</text>
        <text x="174" y="92" fill="var(--res)">30 m (העתק)</text>
      </g>
    </svg>`,

    "acceleration-0": `<svg class="ex-svg" viewBox="0 0 260 95" role="img" aria-label="האצה ממנוחה בתאוצה 3 מטר לשנייה בריבוע למשך 6 שניות">
      ${LDEFS}
      <line x1="24" y1="68" x2="236" y2="68" stroke="var(--ink)" stroke-width="2"/>
      <circle cx="36" cy="52" r="5" fill="var(--text-dim)"/>
      <circle cx="62" cy="52" r="5" fill="var(--vecA)"/>
      <circle cx="104" cy="52" r="5" fill="var(--vecA)"/>
      <circle cx="164" cy="52" r="5" fill="var(--vecA)"/>
      <line x1="44" y1="32" x2="160" y2="32" stroke="var(--acc)" stroke-width="3" marker-end="url(#pl-a)"/>
      <text x="102" y="22" font-family="JetBrains Mono, monospace" font-size="11.5" font-weight="700" fill="var(--acc)" text-anchor="middle">v₀=0 , a=3 m/s² , t=6s</text>
      <text x="130" y="86" font-family="JetBrains Mono, monospace" font-size="11" fill="var(--text-dim)" text-anchor="middle">המרווחים גדלים בכל שנייה</text>
    </svg>`,

    "acceleration-1": `<svg class="ex-svg" viewBox="0 0 260 95" role="img" aria-label="בלימה מ-90 קמ״ש (25 מטר לשנייה) עד לעצירה ב-5 שניות">
      ${LDEFS}
      <line x1="24" y1="68" x2="236" y2="68" stroke="var(--ink)" stroke-width="2"/>
      <line x1="34" y1="50" x2="112" y2="50" stroke="var(--vel)" stroke-width="3.2" marker-end="url(#pl-v)"/>
      <line x1="112" y1="30" x2="54" y2="30" stroke="var(--bad)" stroke-width="3.2" marker-end="url(#pl-r)"/>
      <circle cx="212" cy="50" r="6" fill="var(--res)"/>
      <g font-family="JetBrains Mono, monospace" font-size="11" font-weight="700" text-anchor="middle">
        <text x="74" y="64" fill="var(--vel)">v₀=25 m/s</text>
        <text x="84" y="20" fill="var(--bad)">בלימה (a&lt;0)</text>
        <text x="212" y="38" fill="var(--res)">v = 0 (t=5s)</text>
      </g>
    </svg>`,

    "acceleration-2": `<svg class="ex-svg" viewBox="0 0 260 100" role="img" aria-label="האטה עד עצירה ב-t=5s ואז היפוך כיוון">
      ${LDEFS}
      <path d="M 32 62 H 214 C 228 62 228 36 214 36 H 136" fill="none" stroke="var(--vecA)" stroke-width="3" marker-end="url(#pl-b)"/>
      <circle cx="224" cy="49" r="5" fill="var(--bad)"/>
      <g font-family="JetBrains Mono, monospace" font-size="11" font-weight="700" text-anchor="middle">
        <text x="118" y="80" fill="var(--vecA)">הלוך: 25 m (t=0..5s)</text>
        <text x="216" y="20" fill="var(--bad)">עצירה (v=0)</text>
        <text x="174" y="30" fill="var(--acc)">חזור: 9 m</text>
      </g>
    </svg>`,

    "acceleration-3": `<svg class="ex-svg" viewBox="0 0 260 120" role="img" aria-label="גרף מהירות-זמן בצורת טרפז">
      ${LDEFS}
      <polygon points="36,96 96,30 186,30 216,96" fill="var(--vecA)" fill-opacity="0.18" stroke="var(--vecA)" stroke-width="2.6"/>
      <line x1="36" y1="96" x2="240" y2="96" stroke="var(--ink)" stroke-width="2"/>
      <line x1="36" y1="96" x2="36" y2="16" stroke="var(--ink)" stroke-width="2"/>
      <g font-family="JetBrains Mono, monospace" font-size="11" font-weight="700" text-anchor="middle">
        <text x="24" y="34" fill="var(--vecA)">12</text>
        <text x="96" y="112" fill="var(--text-dim)">4</text>
        <text x="186" y="112" fill="var(--text-dim)">10</text>
        <text x="216" y="112" fill="var(--text-dim)">12 s</text>
        <text x="140" y="70" fill="var(--ink)">שטח טרפז = Δx</text>
      </g>
    </svg>`
  };

  /* ============================================================
     3. QUESTION ILLUSTRATIONS (supports static & variant questions!)
     ============================================================ */
  function question(q) {
    if (!q || q.figure || q.type === "vector") return "";
    const p = q.params || {};

    switch (q.id) {
      case "vec-03":
        return `<svg class="ex-svg" viewBox="0 0 220 125" role="img" aria-label="שני כוחות ניצבים 6N ו-8N">
          ${LDEFS}
          <circle cx="56" cy="96" r="6" fill="var(--ink)"/>
          <line x1="56" y1="96" x2="168" y2="96" stroke="var(--vecA)" stroke-width="3.2" marker-end="url(#pl-b)"/>
          <line x1="56" y1="96" x2="56" y2="24" stroke="var(--vecB)" stroke-width="3.2" marker-end="url(#pl-p)"/>
          <path d="M 56 84 H 68 V 96" fill="none" stroke="var(--text-dim)" stroke-width="1.8"/>
          <line x1="56" y1="96" x2="164" y2="28" stroke="var(--res)" stroke-width="2.6" stroke-dasharray="5 4" marker-end="url(#pl-g)"/>
          <g font-family="JetBrains Mono, monospace" font-size="12" font-weight="700">
            <text x="114" y="116" fill="var(--vecA)" text-anchor="middle">8 N</text>
            <text x="38" y="62" fill="var(--vecB)" text-anchor="end">6 N</text>
            <text x="106" y="42" fill="var(--res)">R = ?</text>
          </g>
        </svg>`;

      case "vec-04":
        return `<svg class="ex-svg" viewBox="0 0 240 86" role="img" aria-label="5 מטר מזרחה ו-3 מטר מערבה">
          ${LDEFS}
          <line x1="40" y1="34" x2="196" y2="34" stroke="var(--vecA)" stroke-width="3.4" marker-end="url(#pl-b)"/>
          <line x1="196" y1="58" x2="104" y2="58" stroke="var(--vecB)" stroke-width="3.4" marker-end="url(#pl-p)"/>
          <g font-family="JetBrains Mono, monospace" font-size="11.5" font-weight="700" text-anchor="middle">
            <text x="118" y="22" fill="var(--vecA)">A = 5 m מזרחה</text>
            <text x="150" y="76" fill="var(--vecB)">B = 3 m מערבה</text>
          </g>
        </svg>`;

      case "vec-08":
        return `<svg class="ex-svg" viewBox="0 0 240 125" role="img" aria-label="וקטור בגודל 20 בזווית 30 מעלות">
          ${LDEFS}
          <line x1="36" y1="100" x2="190" y2="100" stroke="var(--vel)" stroke-width="2.6" stroke-dasharray="5 3"/>
          <line x1="190" y1="100" x2="190" y2="34" stroke="var(--acc)" stroke-width="3" stroke-dasharray="5 3" marker-end="url(#pl-a)"/>
          <line x1="36" y1="100" x2="188" y2="36" stroke="var(--vecA)" stroke-width="3.4" marker-end="url(#pl-b)"/>
          <path d="M 70 100 A 34 34 0 0 0 66 87" fill="none" stroke="var(--ink)" stroke-width="1.8"/>
          <g font-family="JetBrains Mono, monospace" font-size="12" font-weight="700">
            <text x="102" y="54" fill="var(--vecA)">A = 20</text>
            <text x="78" y="94" fill="var(--ink)">30°</text>
            <text x="198" y="70" fill="var(--acc)">Ay = ?</text>
          </g>
        </svg>`;

      case "vec-09":
        return `<svg class="ex-svg" viewBox="0 0 240 130" role="img" aria-label="מטייל: 30 מטר מזרחה, 40 מטר דרומה, 10 מטר מערבה">
          ${LDEFS}
          <line x1="48" y1="24" x2="186" y2="24" stroke="var(--vecA)" stroke-width="3.2" marker-end="url(#pl-b)"/>
          <line x1="186" y1="24" x2="186" y2="106" stroke="var(--vecB)" stroke-width="3.2" marker-end="url(#pl-p)"/>
          <line x1="186" y1="106" x2="140" y2="106" stroke="var(--acc)" stroke-width="3.2" marker-end="url(#pl-a)"/>
          <line x1="48" y1="24" x2="136" y2="103" stroke="var(--res)" stroke-width="2.6" stroke-dasharray="5 4" marker-end="url(#pl-g)"/>
          <g font-family="JetBrains Mono, monospace" font-size="11" font-weight="700" text-anchor="middle">
            <text x="118" y="16" fill="var(--vecA)">30 m →</text>
            <text x="210" y="68" fill="var(--vecB)">40 m ↓</text>
            <text x="163" y="124" fill="var(--acc)">← 10 m</text>
            <text x="76" y="76" fill="var(--res)">R = ?</text>
          </g>
        </svg>`;

      case "vec-10":
        return `<svg class="ex-svg" viewBox="0 0 210 130" role="img" aria-label="הוקטור R=(-3,3) ברביע השני">
          ${LDEFS}
          <line x1="20" y1="76" x2="190" y2="76" stroke="var(--ink)" stroke-width="1.8"/>
          <line x1="112" y1="14" x2="112" y2="120" stroke="var(--ink)" stroke-width="1.8"/>
          <line x1="112" y1="76" x2="62" y2="26" stroke="var(--vecA)" stroke-width="3.4" marker-end="url(#pl-b)"/>
          <path d="M 138 76 A 26 26 0 0 0 94 58" fill="none" stroke="var(--bad)" stroke-width="2.2"/>
          <g font-family="JetBrains Mono, monospace" font-size="11" font-weight="700">
            <text x="54" y="22" fill="var(--vecA)" text-anchor="middle">(-3, 3)</text>
            <text x="130" y="48" fill="var(--bad)">θ = ?</text>
          </g>
        </svg>`;

      case "cv-07":
      case "cv-08": {
        const vA = p.vA || 15, vB = p.vB || 10, xB = p.xB || 300;
        return `<svg class="ex-svg" viewBox="0 0 270 100" role="img" aria-label="שני רוכבים יוצאים זה לקראת זה">
          ${LDEFS}
          <line x1="22" y1="68" x2="248" y2="68" stroke="var(--ink)" stroke-width="2"/>
          <circle cx="32" cy="48" r="7" fill="var(--vecA)"/><line x1="42" y1="48" x2="108" y2="48" stroke="var(--vecA)" stroke-width="3.2" marker-end="url(#pl-b)"/>
          <circle cx="238" cy="48" r="7" fill="var(--vecB)"/><line x1="228" y1="48" x2="176" y2="48" stroke="var(--vecB)" stroke-width="3.2" marker-end="url(#pl-p)"/>
          <g font-family="JetBrains Mono, monospace" font-size="11" font-weight="700" text-anchor="middle">
            <text x="72" y="32" fill="var(--vecA)">A: ${vA} m/s →</text>
            <text x="204" y="32" fill="var(--vecB)">← B: ${vB} m/s</text>
            <text x="32" y="86" fill="var(--ink)">x = 0</text>
            <text x="238" y="86" fill="var(--ink)">x = ${xB} m</text>
          </g>
        </svg>`;
      }

      case "ca-02": {
        const v0 = p.v0 || 20, dec = p.dec || 4;
        return `<svg class="ex-svg" viewBox="0 0 260 92" role="img" aria-label="מכונית בולמת עד לעצירה">
          ${LDEFS}
          <line x1="22" y1="66" x2="238" y2="66" stroke="var(--ink)" stroke-width="2"/>
          <line x1="34" y1="48" x2="108" y2="48" stroke="var(--vel)" stroke-width="3.2" marker-end="url(#pl-v)"/>
          <line x1="108" y1="28" x2="56" y2="28" stroke="var(--bad)" stroke-width="3" marker-end="url(#pl-r)"/>
          <circle cx="212" cy="48" r="6" fill="var(--res)"/>
          <g font-family="JetBrains Mono, monospace" font-size="11" font-weight="700" text-anchor="middle">
            <text x="72" y="62" fill="var(--vel)">v₀=${v0} m/s</text>
            <text x="82" y="18" fill="var(--bad)">a=−${dec} m/s²</text>
            <text x="212" y="36" fill="var(--res)">v = 0</text>
            <text x="128" y="84" fill="var(--ink)">Δx = ?</text>
          </g>
        </svg>`;
      }

      case "ca-10":
        return `<svg class="ex-svg" viewBox="0 0 260 100" role="img" aria-label="מכונית A מאיצה מרמזור אחרי מכונית B שנוסעת במהירות קבועה">
          ${LDEFS}
          <line x1="22" y1="74" x2="238" y2="74" stroke="var(--ink)" stroke-width="2"/>
          <circle cx="38" cy="40" r="6" fill="var(--vecA)"/><line x1="48" y1="40" x2="112" y2="40" stroke="var(--acc)" stroke-width="3" marker-end="url(#pl-a)"/>
          <circle cx="38" cy="60" r="6" fill="var(--vecB)"/><line x1="48" y1="60" x2="132" y2="60" stroke="var(--vel)" stroke-width="3" marker-end="url(#pl-v)"/>
          <g font-family="JetBrains Mono, monospace" font-size="11" font-weight="700">
            <text x="120" y="44" fill="var(--acc)">A: v₀=0, a=2 m/s²</text>
            <text x="140" y="64" fill="var(--vel)">B: v=10 m/s</text>
          </g>
        </svg>`;

      case "ca-11":
        return `<svg class="ex-svg" viewBox="0 0 230 120" role="img" aria-label="פרבולה עצובה בגרף מקום-זמן עם קודקוד ב-t=3s">
          ${LDEFS}
          <line x1="34" y1="98" x2="206" y2="98" stroke="var(--ink)" stroke-width="1.8"/>
          <line x1="34" y1="98" x2="34" y2="16" stroke="var(--ink)" stroke-width="1.8"/>
          <path d="M 46 92 Q 116 4 186 92" fill="none" stroke="var(--vecA)" stroke-width="3.2"/>
          <circle cx="116" cy="48" r="4.5" fill="var(--bad)"/>
          <line x1="116" y1="48" x2="116" y2="98" stroke="var(--bad)" stroke-width="1.5" stroke-dasharray="4 3"/>
          <g font-family="JetBrains Mono, monospace" font-size="11" font-weight="700" text-anchor="middle">
            <text x="22" y="24" fill="var(--ink)">x</text>
            <text x="210" y="102" fill="var(--ink)">t</text>
            <text x="116" y="114" fill="var(--bad)">t = 3 s (קודקוד)</text>
          </g>
        </svg>`;

      case "ca-14":
        return `<svg class="ex-svg" viewBox="0 0 260 90" role="img" aria-label="מכונית ב-20 מטר לשנייה נעצרת תוך 4 שניות">
          ${LDEFS}
          <line x1="22" y1="64" x2="238" y2="64" stroke="var(--ink)" stroke-width="2"/>
          <line x1="34" y1="46" x2="110" y2="46" stroke="var(--vel)" stroke-width="3.2" marker-end="url(#pl-v)"/>
          <circle cx="212" cy="46" r="6" fill="var(--res)"/>
          <g font-family="JetBrains Mono, monospace" font-size="11" font-weight="700" text-anchor="middle">
            <text x="72" y="34" fill="var(--vel)">v₀ = 20 m/s</text>
            <text x="212" y="34" fill="var(--res)">v = 0 (t=4s)</text>
            <text x="128" y="82" fill="var(--text-dim)">a = ? · Δx = ?</text>
          </g>
        </svg>`;

      default:
        return "";
    }
  }

  return { lessons, worked, question };
})();

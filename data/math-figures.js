/* ============================================================
   Visual SVG illustrations for Math Exercises (Grades 1–10)
   Mapped by exercise ID so math-view.js renders them cleanly
   above the answer controls. Uses theme CSS tokens so every
   diagram works cleanly in both light and dark modes.
   ============================================================ */
window.MATH_FIGURES = {
  /* ==================== GRADE 1 ==================== */
  "g1-s1": `<svg class="ex-svg" viewBox="0 0 220 140" role="img" aria-label="ריבוע מסובב ב-45 מעלות על קודקוד">
    <g transform="translate(110,70) rotate(45)">
      <rect x="-40" y="-40" width="80" height="80" fill="var(--vecA)" fill-opacity="0.16" stroke="var(--ink)" stroke-width="2.6"/>
      <path d="M -30 -40 V -30 H -40 M 30 -40 V -30 H 40 M 30 40 V 30 H 40 M -30 40 V 30 H -40" fill="none" stroke="var(--res)" stroke-width="2"/>
      <line x1="0" y1="-45" x2="0" y2="-35" stroke="var(--vecB)" stroke-width="2.5"/>
      <line x1="0" y1="35" x2="0" y2="45" stroke="var(--vecB)" stroke-width="2.5"/>
      <line x1="-45" y1="0" x2="-35" y2="0" stroke="var(--vecB)" stroke-width="2.5"/>
      <line x1="35" y1="0" x2="45" y2="0" stroke="var(--vecB)" stroke-width="2.5"/>
    </g>
  </svg>`,

  "g1-s2": `<svg class="ex-svg" viewBox="0 0 340 115" role="img" aria-label="עיפרון על סרגל מ-2 עד 9 סנטימטרים">
    <!-- Pencil from x=2 (76) to x=9 (286) -->
    <polygon points="76,22 266,22 286,32 266,42 76,42" fill="var(--marker)" stroke="var(--ink)" stroke-width="2"/>
    <rect x="76" y="22" width="14" height="20" fill="var(--vecB)" fill-opacity="0.6" stroke="var(--ink)" stroke-width="1.8"/>
    <polygon points="278,28 286,32 278,36" fill="var(--ink)"/>
    <!-- Dashed alignment guides -->
    <line x1="76" y1="42" x2="76" y2="62" stroke="var(--bad)" stroke-width="1.8" stroke-dasharray="3 3"/>
    <line x1="286" y1="42" x2="286" y2="62" stroke="var(--bad)" stroke-width="1.8" stroke-dasharray="3 3"/>
    <!-- Ruler 0..10 cm -->
    <rect x="6" y="62" width="324" height="38" rx="4" fill="var(--paper)" stroke="var(--ink)" stroke-width="2"/>
    <g stroke="var(--ink)" stroke-width="1.6" font-family="JetBrains Mono, monospace" font-size="11" fill="var(--ink)" text-anchor="middle">
      <line x1="16" y1="62" x2="16" y2="76"/><text x="16" y="92">0</text>
      <line x1="46" y1="62" x2="46" y2="74"/><text x="46" y="92">1</text>
      <line x1="76" y1="62" x2="76" y2="78" stroke="var(--bad)" stroke-width="2.2"/><text x="76" y="92" fill="var(--bad)" font-weight="700">2</text>
      <line x1="106" y1="62" x2="106" y2="74"/><text x="106" y="92">3</text>
      <line x1="136" y1="62" x2="136" y2="74"/><text x="136" y="92">4</text>
      <line x1="166" y1="62" x2="166" y2="74"/><text x="166" y="92">5</text>
      <line x1="196" y1="62" x2="196" y2="74"/><text x="196" y="92">6</text>
      <line x1="226" y1="62" x2="226" y2="74"/><text x="226" y="92">7</text>
      <line x1="256" y1="62" x2="256" y2="74"/><text x="256" y="92">8</text>
      <line x1="286" y1="62" x2="286" y2="78" stroke="var(--bad)" stroke-width="2.2"/><text x="286" y="92" fill="var(--bad)" font-weight="700">9</text>
      <line x1="316" y1="62" x2="316" y2="74"/><text x="316" y="92">10</text>
    </g>
  </svg>`,

  "g1-s3": `<svg class="ex-svg" viewBox="0 0 260 135" role="img" aria-label="מלבן חתוך באלכסון מפינה לפינה שמולה">
    <polygon points="35,24 225,24 35,112" fill="var(--vecA)" fill-opacity="0.14"/>
    <polygon points="225,24 225,112 35,112" fill="var(--marker)" fill-opacity="0.28"/>
    <rect x="35" y="24" width="190" height="88" fill="none" stroke="var(--ink)" stroke-width="2.8" stroke-linejoin="round"/>
    <line x1="35" y1="112" x2="225" y2="24" stroke="var(--bad)" stroke-width="2.6" stroke-dasharray="7 5"/>
    <circle cx="35" cy="112" r="4" fill="var(--bad)"/>
    <circle cx="225" cy="24" r="4" fill="var(--bad)"/>
  </svg>`,

  /* ==================== GRADE 2 ==================== */
  "g2-s1": `<svg class="ex-svg" viewBox="0 0 180 130" role="img" aria-label="ריבוע למציאת צירי סימטריה">
    <rect x="45" y="20" width="90" height="90" fill="var(--vecA)" fill-opacity="0.14" stroke="var(--ink)" stroke-width="2.8"/>
    <path d="M 57 20 V 32 H 45 M 123 20 V 32 H 135 M 123 110 V 98 H 135 M 57 110 V 98 H 45" fill="none" stroke="var(--res)" stroke-width="2"/>
  </svg>`,

  "g2-s2": `<svg class="ex-svg" viewBox="0 0 280 135" role="img" aria-label="דיאגרמת עמודות של סקר ספורט">
    <line x1="34" y1="104" x2="255" y2="104" stroke="var(--ink)" stroke-width="2"/>
    <rect x="52" y="26" width="44" height="78" rx="4" fill="var(--vecA)" fill-opacity="0.78"/>
    <rect x="122" y="54" width="44" height="50" rx="4" fill="var(--acc)" fill-opacity="0.78"/>
    <rect x="192" y="61" width="44" height="43" rx="4" fill="var(--vel)" fill-opacity="0.78"/>
    <g font-family="Rubik, sans-serif" font-size="12" fill="var(--ink)" text-anchor="middle" font-weight="700">
      <text x="74" y="20">11</text><text x="144" y="48">7</text><text x="214" y="55">6</text>
      <text x="74" y="122" font-weight="500">כדורגל</text><text x="144" y="122" font-weight="500">כדורסל</text><text x="214" y="122" font-weight="500">שחייה</text>
    </g>
  </svg>`,

  "g2-s3": `<svg class="ex-svg" viewBox="0 0 280 135" role="img" aria-label="השוואה בין עמודת כדורגל לעמודת שחייה">
    <line x1="34" y1="104" x2="255" y2="104" stroke="var(--ink)" stroke-width="2"/>
    <rect x="52" y="26" width="44" height="78" rx="4" fill="var(--vecA)" fill-opacity="0.82"/>
    <rect x="122" y="54" width="44" height="50" rx="4" fill="var(--line)"/>
    <rect x="192" y="61" width="44" height="43" rx="4" fill="var(--vel)" fill-opacity="0.82"/>
    <g font-family="Rubik, sans-serif" font-size="12" fill="var(--ink)" text-anchor="middle" font-weight="700">
      <text x="74" y="20">11</text><text x="144" y="48" opacity="0.5">7</text><text x="214" y="55">6</text>
      <text x="74" y="122" font-weight="500">כדורגל</text><text x="144" y="122" opacity="0.5" font-weight="500">כדורסל</text><text x="214" y="122" font-weight="500">שחייה</text>
    </g>
  </svg>`,

  /* ==================== GRADE 3 ==================== */
  "g3-r3": `<svg class="ex-svg" viewBox="0 0 180 150" role="img" aria-label="שעון אנלוגי המורה על השעה 4:00">
    <circle cx="90" cy="75" r="60" fill="var(--paper)" stroke="var(--ink)" stroke-width="2.8"/>
    <path d="M 90 75 L 90 48 A 27 27 0 0 1 113.4 88.5 Z" fill="var(--acc)" fill-opacity="0.28"/>
    <line x1="90" y1="75" x2="90" y2="28" stroke="var(--ink)" stroke-width="3" stroke-linecap="round"/>
    <line x1="90" y1="75" x2="124" y2="95" stroke="var(--bad)" stroke-width="3.8" stroke-linecap="round"/>
    <circle cx="90" cy="75" r="4" fill="var(--ink)"/>
    <g font-family="JetBrains Mono, monospace" font-size="11" font-weight="700" fill="var(--ink)" text-anchor="middle">
      <text x="90" y="27">12</text><text x="139" y="79">3</text><text x="132" y="103" fill="var(--bad)">4</text>
      <text x="90" y="129">6</text><text x="41" y="79">9</text>
    </g>
  </svg>`,

  /* ==================== GRADE 4 ==================== */
  "g4-a1": `<svg class="ex-svg" viewBox="0 0 260 135" role="img" aria-label="מלבן באורך 7 ס״מ וברוחב 4 ס״מ">
    <rect x="48" y="26" width="168" height="96" fill="var(--vecA)" fill-opacity="0.14" stroke="var(--ink)" stroke-width="2.6"/>
    <g stroke="var(--grid-strong)" stroke-width="0.9" opacity="0.45">
      <line x1="72" y1="26" x2="72" y2="122"/><line x1="96" y1="26" x2="96" y2="122"/><line x1="120" y1="26" x2="120" y2="122"/>
      <line x1="144" y1="26" x2="144" y2="122"/><line x1="168" y1="26" x2="168" y2="122"/><line x1="192" y1="26" x2="192" y2="122"/>
      <line x1="48" y1="50" x2="216" y2="50"/><line x1="48" y1="74" x2="216" y2="74"/><line x1="48" y1="98" x2="216" y2="98"/>
    </g>
    <g font-family="JetBrains Mono, monospace" font-size="13" font-weight="700" fill="var(--ink)" text-anchor="middle">
      <text x="132" y="18">7 cm</text><text x="23" y="78">4 cm</text>
    </g>
  </svg>`,

  "g4-a2": `<svg class="ex-svg" viewBox="0 0 200 130" role="img" aria-label="ריבוע שהיקפו 24 ס״מ">
    <rect x="55" y="20" width="90" height="90" fill="var(--res)" fill-opacity="0.14" stroke="var(--ink)" stroke-width="2.6"/>
    <g font-family="JetBrains Mono, monospace" font-size="13" font-weight="700" fill="var(--ink)" text-anchor="middle">
      <text x="100" y="70">P = 24 cm</text>
      <text x="100" y="14" fill="var(--bad)">?</text><text x="43" y="70" fill="var(--bad)">?</text>
    </g>
  </svg>`,

  "g4-a3": `<svg class="ex-svg" viewBox="0 0 250 130" role="img" aria-label="מלבן ששטחו 45 סמ״ר ואחת מצלעותיו 5 ס״מ">
    <rect x="46" y="24" width="166" height="84" fill="var(--vel)" fill-opacity="0.14" stroke="var(--ink)" stroke-width="2.6"/>
    <g font-family="JetBrains Mono, monospace" font-size="13" font-weight="700" fill="var(--ink)" text-anchor="middle">
      <text x="129" y="70">S = 45 cm²</text>
      <text x="129" y="16" fill="var(--bad)">?</text>
      <text x="22" y="70">5 cm</text>
    </g>
  </svg>`,

  /* ==================== GRADE 5 ==================== */
  "g5-a1": `<svg class="ex-svg" viewBox="0 0 260 135" role="img" aria-label="משולש עם בסיס 10 ס״מ וגובה 6 ס״מ">
    <polygon points="34,108 226,108 156,22" fill="var(--acc)" fill-opacity="0.16" stroke="var(--ink)" stroke-width="2.6" stroke-linejoin="round"/>
    <line x1="156" y1="22" x2="156" y2="108" stroke="var(--bad)" stroke-width="2.2" stroke-dasharray="5 4"/>
    <path d="M 156 97 H 167 V 108" fill="none" stroke="var(--bad)" stroke-width="1.8"/>
    <g font-family="JetBrains Mono, monospace" font-size="13" font-weight="700" fill="var(--ink)" text-anchor="middle">
      <text x="130" y="126">10 cm</text>
      <text x="184" y="70" fill="var(--bad)">h = 6</text>
    </g>
  </svg>`,

  "g5-a2": `<svg class="ex-svg" viewBox="0 0 270 135" role="img" aria-label="מקבילית עם בסיס 8, צלע משופעת 5 וגובה 4">
    <polygon points="62,28 226,28 192,108 28,108" fill="var(--vel)" fill-opacity="0.15" stroke="var(--ink)" stroke-width="2.6" stroke-linejoin="round"/>
    <line x1="62" y1="28" x2="62" y2="108" stroke="var(--res)" stroke-width="2.2" stroke-dasharray="5 4"/>
    <path d="M 62 97 H 73 V 108" fill="none" stroke="var(--res)" stroke-width="1.8"/>
    <g font-family="JetBrains Mono, monospace" font-size="13" font-weight="700" fill="var(--ink)" text-anchor="middle">
      <text x="112" y="126">8 cm</text>
      <text x="32" y="66" fill="var(--text-dim)">5</text>
      <text x="86" y="72" fill="var(--res)">h = 4</text>
    </g>
  </svg>`,

  "g5-a3": `<svg class="ex-svg" viewBox="0 0 260 135" role="img" aria-label="טרפז עם בסיסים 6 ו-10 וגובה 5">
    <polygon points="74,28 186,28 224,108 36,108" fill="var(--vecB)" fill-opacity="0.14" stroke="var(--ink)" stroke-width="2.6" stroke-linejoin="round"/>
    <line x1="74" y1="28" x2="74" y2="108" stroke="var(--res)" stroke-width="2.2" stroke-dasharray="5 4"/>
    <path d="M 74 97 H 85 V 108" fill="none" stroke="var(--res)" stroke-width="1.8"/>
    <g font-family="JetBrains Mono, monospace" font-size="13" font-weight="700" fill="var(--ink)" text-anchor="middle">
      <text x="130" y="20">6 cm</text>
      <text x="130" y="126">10 cm</text>
      <text x="98" y="72" fill="var(--res)">h = 5</text>
    </g>
  </svg>`,

  /* ==================== GRADE 6 ==================== */
  "g6-c1": `<svg class="ex-svg" viewBox="0 0 180 135" role="img" aria-label="מעגל שרדיוסו 5 ס״מ">
    <circle cx="90" cy="68" r="52" fill="var(--vecA)" fill-opacity="0.14" stroke="var(--ink)" stroke-width="2.6"/>
    <line x1="90" y1="68" x2="142" y2="68" stroke="var(--bad)" stroke-width="2.5"/>
    <circle cx="90" cy="68" r="3.5" fill="var(--ink)"/>
    <text x="116" y="60" font-family="JetBrains Mono, monospace" font-size="13" font-weight="700" fill="var(--bad)" text-anchor="middle">r = 5</text>
  </svg>`,

  "g6-c2": `<svg class="ex-svg" viewBox="0 0 190 135" role="img" aria-label="פיצה עגולה שקוטרה 20 ס״מ">
    <circle cx="95" cy="68" r="52" fill="var(--marker)" fill-opacity="0.32" stroke="var(--ink)" stroke-width="2.6"/>
    <line x1="43" y1="68" x2="147" y2="68" stroke="var(--bad)" stroke-width="2.5"/>
    <circle cx="95" cy="68" r="3.5" fill="var(--ink)"/>
    <text x="95" y="59" font-family="JetBrains Mono, monospace" font-size="13" font-weight="700" fill="var(--bad)" text-anchor="middle">d = 20 cm</text>
  </svg>`,

  "g6-v1": `<svg class="ex-svg" viewBox="0 0 240 135" role="img" aria-label="תיבה במידות 50 על 20 על 30 ס״מ">
    <polygon points="40,48 164,48 164,112 40,112" fill="var(--vel)" fill-opacity="0.16" stroke="var(--ink)" stroke-width="2.4"/>
    <polygon points="40,48 76,22 200,22 164,48" fill="var(--vel)" fill-opacity="0.28" stroke="var(--ink)" stroke-width="2.4"/>
    <polygon points="164,48 200,22 200,86 164,112" fill="var(--vel)" fill-opacity="0.22" stroke="var(--ink)" stroke-width="2.4"/>
    <g font-family="JetBrains Mono, monospace" font-size="12" font-weight="700" fill="var(--ink)" text-anchor="middle">
      <text x="102" y="128">50</text><text x="195" y="108">20</text><text x="24" y="84">30</text>
    </g>
  </svg>`,

  "g6-sa3": `<svg class="ex-svg" viewBox="0 0 200 140" role="img" aria-label="גליל ברדיוס 2 וגובה 10">
    <path d="M 55 34 V 110 A 45 14 0 0 0 145 110 V 34" fill="var(--res)" fill-opacity="0.15" stroke="var(--ink)" stroke-width="2.4"/>
    <ellipse cx="100" cy="34" rx="45" ry="14" fill="var(--res)" fill-opacity="0.28" stroke="var(--ink)" stroke-width="2.4"/>
    <line x1="100" y1="34" x2="145" y2="34" stroke="var(--bad)" stroke-width="2.2"/>
    <circle cx="100" cy="34" r="3" fill="var(--ink)"/>
    <g font-family="JetBrains Mono, monospace" font-size="12" font-weight="700" fill="var(--ink)">
      <text x="122" y="29" fill="var(--bad)" text-anchor="middle">r=2</text>
      <text x="155" y="76">h=10</text>
    </g>
  </svg>`,

  /* ==================== GRADE 7 ==================== */
  "g7-g1": `<svg class="ex-svg" viewBox="0 0 240 130" role="img" aria-label="משולש עם זוויות 55 מעלות, 75 מעלות וזווית חסרה">
    <polygon points="36,108 204,108 134,20" fill="var(--vel)" fill-opacity="0.14" stroke="var(--ink)" stroke-width="2.6" stroke-linejoin="round"/>
    <g font-family="JetBrains Mono, monospace" font-size="12" font-weight="700" fill="var(--ink)">
      <text x="64" y="100">55°</text><text x="158" y="100">75°</text><text x="130" y="45" fill="var(--bad)">?</text>
    </g>
  </svg>`,

  "g7-g2": `<svg class="ex-svg" viewBox="0 0 260 130" role="img" aria-label="שני ישרים מקבילים עם זוויות חד-צדדיות 3x ו-x+20">
    <line x1="24" y1="36" x2="236" y2="36" stroke="var(--ink)" stroke-width="2.4"/>
    <line x1="24" y1="96" x2="236" y2="96" stroke="var(--ink)" stroke-width="2.4"/>
    <line x1="88" y1="12" x2="162" y2="120" stroke="var(--vecA)" stroke-width="2.4"/>
    <g font-family="JetBrains Mono, monospace" font-size="12" font-weight="700" fill="var(--bad)">
      <text x="122" y="54">3x</text><text x="148" y="88">x + 20°</text>
    </g>
  </svg>`,

  "g7-g3": `<svg class="ex-svg" viewBox="0 0 200 135" role="img" aria-label="משולש שווה שוקיים עם זווית ראש 40 מעלות">
    <polygon points="100,18 46,114 154,114" fill="var(--acc)" fill-opacity="0.14" stroke="var(--ink)" stroke-width="2.6" stroke-linejoin="round"/>
    <line x1="68" y1="64" x2="78" y2="70" stroke="var(--vecB)" stroke-width="2.6"/>
    <line x1="132" y1="64" x2="122" y2="70" stroke="var(--vecB)" stroke-width="2.6"/>
    <g font-family="JetBrains Mono, monospace" font-size="12" font-weight="700" fill="var(--ink)" text-anchor="middle">
      <text x="100" y="46">40°</text><text x="64" y="106" fill="var(--bad)">?</text><text x="136" y="106" fill="var(--bad)">?</text>
    </g>
  </svg>`,

  "g7-r2": `<svg class="ex-svg" viewBox="0 0 210 135" role="img" aria-label="מערכת צירים עם ארבעה רביעים">
    <line x1="20" y1="68" x2="190" y2="68" stroke="var(--ink)" stroke-width="2"/>
    <line x1="105" y1="12" x2="105" y2="124" stroke="var(--ink)" stroke-width="2"/>
    <g font-family="JetBrains Mono, monospace" font-size="12" font-weight="700" fill="var(--text-dim)" text-anchor="middle">
      <text x="148" y="42">I (+,+)</text><text x="62" y="42">II (-,+)</text>
      <text x="62" y="100">III (-,-)</text><text x="148" y="100">IV (+,-)</text>
      <text x="184" y="62" fill="var(--ink)">x</text><text x="115" y="22" fill="var(--ink)">y</text>
    </g>
  </svg>`,

  /* ==================== GRADE 8 ==================== */
  "g8-p1": `<svg class="ex-svg" viewBox="0 0 220 130" role="img" aria-label="משולש ישר זווית עם ניצבים 6 ו-8">
    <polygon points="48,106 176,106 48,26" fill="var(--vecA)" fill-opacity="0.14" stroke="var(--ink)" stroke-width="2.6" stroke-linejoin="round"/>
    <path d="M 48 94 H 60 V 106" fill="none" stroke="var(--res)" stroke-width="2"/>
    <g font-family="JetBrains Mono, monospace" font-size="13" font-weight="700" fill="var(--ink)" text-anchor="middle">
      <text x="34" y="70">6</text><text x="112" y="123">8</text><text x="126" y="58" fill="var(--bad)">c = ?</text>
    </g>
  </svg>`,

  "g8-p2": `<svg class="ex-svg" viewBox="0 0 220 130" role="img" aria-label="משולש ישר זווית עם יתר 13 וניצב 5">
    <polygon points="48,106 180,106 48,30" fill="var(--acc)" fill-opacity="0.14" stroke="var(--ink)" stroke-width="2.6" stroke-linejoin="round"/>
    <path d="M 48 94 H 60 V 106" fill="none" stroke="var(--res)" stroke-width="2"/>
    <g font-family="JetBrains Mono, monospace" font-size="13" font-weight="700" fill="var(--ink)" text-anchor="middle">
      <text x="34" y="72">5</text><text x="114" y="123" fill="var(--bad)">b = ?</text><text x="128" y="60">13</text>
    </g>
  </svg>`,

  "g8-p3": `<svg class="ex-svg" viewBox="0 0 230 135" role="img" aria-label="סולם באורך 5 מטר הנשען על קיר במרחק 3 מטר">
    <line x1="60" y1="18" x2="60" y2="112" stroke="var(--ink)" stroke-width="3.5"/>
    <line x1="40" y1="112" x2="195" y2="112" stroke="var(--ink)" stroke-width="2.6"/>
    <line x1="60" y1="28" x2="146" y2="112" stroke="var(--acc)" stroke-width="4" stroke-linecap="round"/>
    <path d="M 60 100 H 72 V 112" fill="none" stroke="var(--res)" stroke-width="2"/>
    <g font-family="JetBrains Mono, monospace" font-size="13" font-weight="700" fill="var(--ink)" text-anchor="middle">
      <text x="120" y="62" fill="var(--acc)">5 m</text>
      <text x="103" y="128">3 m</text>
      <text x="42" y="72" fill="var(--bad)">h=?</text>
    </g>
  </svg>`,

  "g8-m3": `<svg class="ex-svg" viewBox="0 0 240 140" role="img" aria-label="משולש ABC עם קטע DE המקביל לבסיס BC">
    <polygon points="120,16 36,120 204,120" fill="var(--vel)" fill-opacity="0.12" stroke="var(--ink)" stroke-width="2.5" stroke-linejoin="round"/>
    <line x1="64" y1="85" x2="176" y2="85" stroke="var(--bad)" stroke-width="2.5"/>
    <g font-family="Rubik, sans-serif" font-size="12" font-weight="700" fill="var(--ink)">
      <text x="116" y="12">A</text><text x="22" y="124">B</text><text x="208" y="124">C</text>
      <text x="48" y="88" fill="var(--bad)">D</text><text x="180" y="88" fill="var(--bad)">E</text>
      <text x="76" y="54">4</text><text x="38" y="106">2</text>
      <text x="114" y="79" fill="var(--bad)">?</text><text x="116" y="135">9</text>
    </g>
  </svg>`,

  /* ==================== GRADE 9 ==================== */
  "g9-cg1": `<svg class="ex-svg" viewBox="0 0 190 140" role="img" aria-label="מעגל עם זווית מרכזית 110 מעלות וזווית היקפית">
    <circle cx="95" cy="72" r="56" fill="var(--vecA)" fill-opacity="0.09" stroke="var(--ink)" stroke-width="2.4"/>
    <polyline points="50,104 95,72 140,104" fill="none" stroke="var(--vecA)" stroke-width="2.4"/>
    <polyline points="50,104 95,16 140,104" fill="none" stroke="var(--bad)" stroke-width="2.2"/>
    <circle cx="95" cy="72" r="3.5" fill="var(--ink)"/>
    <g font-family="JetBrains Mono, monospace" font-size="12" font-weight="700" text-anchor="middle">
      <text x="95" y="94" fill="var(--vecA)">110°</text><text x="95" y="42" fill="var(--bad)">?</text>
    </g>
  </svg>`,

  "g9-cg2": `<svg class="ex-svg" viewBox="0 0 190 140" role="img" aria-label="משולש חסום במעגל על קוטר AB עם זווית 32 מעלות">
    <circle cx="95" cy="72" r="56" fill="var(--res)" fill-opacity="0.09" stroke="var(--ink)" stroke-width="2.4"/>
    <polygon points="39,72 151,72 118,21" fill="var(--res)" fill-opacity="0.16" stroke="var(--ink)" stroke-width="2.2" stroke-linejoin="round"/>
    <circle cx="95" cy="72" r="3.5" fill="var(--ink)"/>
    <g font-family="JetBrains Mono, monospace" font-size="11" font-weight="700" fill="var(--ink)">
      <text x="26" y="76">A</text><text x="156" y="76">B</text><text x="122" y="18">C</text>
      <text x="58" y="66">32°</text><text x="126" y="66" fill="var(--bad)">?</text>
    </g>
  </svg>`,

  "g9-cg3": `<svg class="ex-svg" viewBox="0 0 190 140" role="img" aria-label="זווית היקפית 40 מעלות ומשולש שווה שוקיים OAB">
    <circle cx="95" cy="72" r="56" fill="var(--acc)" fill-opacity="0.09" stroke="var(--ink)" stroke-width="2.4"/>
    <polygon points="55,110 135,110 95,72" fill="var(--acc)" fill-opacity="0.2" stroke="var(--ink)" stroke-width="2.2"/>
    <polyline points="55,110 95,16 135,110" fill="none" stroke="var(--vecA)" stroke-width="2"/>
    <circle cx="95" cy="72" r="3.5" fill="var(--ink)"/>
    <g font-family="JetBrains Mono, monospace" font-size="11" font-weight="700" fill="var(--ink)">
      <text x="95" y="42" fill="var(--vecA)" text-anchor="middle">40°</text>
      <text x="95" y="66" text-anchor="middle">O</text>
      <text x="42" y="116">A</text><text x="139" y="116">B</text>
      <text x="68" y="106" fill="var(--bad)">?</text>
    </g>
  </svg>`,

  /* ==================== GRADE 10 ==================== */
  "g10-g1": `<svg class="ex-svg" viewBox="0 0 240 130" role="img" aria-label="תיכון CE המחולק במפגש התיכונים G ביחס 2:1">
    <line x1="30" y1="68" x2="210" y2="68" stroke="var(--ink)" stroke-width="3"/>
    <circle cx="30" cy="68" r="5" fill="var(--ink)"/>
    <circle cx="90" cy="68" r="5.5" fill="var(--bad)"/>
    <circle cx="210" cy="68" r="5" fill="var(--vecA)"/>
    <g font-family="Rubik, sans-serif" font-size="12" font-weight="700" fill="var(--ink)" text-anchor="middle">
      <text x="30" y="54">E (אמצע)</text><text x="90" y="54" fill="var(--bad)">G</text><text x="210" y="54" fill="var(--vecA)">C (קודקוד)</text>
      <text x="60" y="90">x</text><text x="150" y="90" fill="var(--bad)">2x = ?</text>
      <text x="120" y="114" fill="var(--text-dim)">CE = 18 cm</text>
    </g>
  </svg>`,

  "g10-g2": `<svg class="ex-svg" viewBox="0 0 280 120" role="img" aria-label="האלכסון EC עם הנקודות E, G, O, C">
    <line x1="26" y1="58" x2="254" y2="58" stroke="var(--ink)" stroke-width="3"/>
    <circle cx="26" cy="58" r="4.5" fill="var(--ink)"/>
    <circle cx="102" cy="58" r="5" fill="var(--bad)"/>
    <circle cx="140" cy="58" r="5" fill="var(--res)"/>
    <circle cx="254" cy="58" r="4.5" fill="var(--ink)"/>
    <g font-family="JetBrains Mono, monospace" font-size="12" font-weight="700" fill="var(--ink)" text-anchor="middle">
      <text x="26" y="42">E</text><text x="102" y="42" fill="var(--bad)">G</text><text x="140" y="42" fill="var(--res)">O</text><text x="254" y="42">C</text>
      <text x="64" y="80">x</text><text x="121" y="80" fill="var(--bad)">0.5x</text><text x="197" y="80" fill="var(--res)">1.5x</text>
    </g>
  </svg>`,

  "g10-g3": `<svg class="ex-svg" viewBox="0 0 280 135" role="img" aria-label="משולשים KEG ו-KOC עם קודקוד משותף K ובסיסים על EC">
    <polygon points="150,20 28,110 104,110" fill="var(--vecA)" fill-opacity="0.18" stroke="var(--vecA)" stroke-width="2"/>
    <polygon points="150,20 142,110 256,110" fill="var(--res)" fill-opacity="0.18" stroke="var(--res)" stroke-width="2"/>
    <line x1="28" y1="110" x2="256" y2="110" stroke="var(--ink)" stroke-width="2.6"/>
    <line x1="150" y1="20" x2="150" y2="110" stroke="var(--bad)" stroke-width="1.8" stroke-dasharray="4 4"/>
    <g font-family="JetBrains Mono, monospace" font-size="12" font-weight="700" fill="var(--ink)" text-anchor="middle">
      <text x="150" y="14">K</text><text x="28" y="126">E</text><text x="104" y="126">G</text><text x="142" y="126">O</text><text x="256" y="126">C</text>
      <text x="66" y="126" fill="var(--vecA)">x</text><text x="199" y="126" fill="var(--res)">1.5x</text><text x="160" y="70" fill="var(--bad)">h</text>
    </g>
  </svg>`,

  "g10-t3": `<svg class="ex-svg" viewBox="0 0 230 130" role="img" aria-label="משולש ישר זווית עם יתר 16 וזווית 30 מעלות">
    <polygon points="36,108 196,108 196,26" fill="var(--vecB)" fill-opacity="0.14" stroke="var(--ink)" stroke-width="2.6" stroke-linejoin="round"/>
    <path d="M 184 108 V 96 H 196" fill="none" stroke="var(--res)" stroke-width="2"/>
    <g font-family="JetBrains Mono, monospace" font-size="12" font-weight="700" fill="var(--ink)" text-anchor="middle">
      <text x="72" y="101">30°</text><text x="106" y="56">16 cm</text><text x="212" y="72" fill="var(--bad)">?</text>
    </g>
  </svg>`,

  "g10-t4": `<svg class="ex-svg" viewBox="0 0 240 135" role="img" aria-label="משולש כללי (לא ישר זווית) עם צלעות 5 ו-8 וזווית כלואה 60 מעלות">
    <polygon points="46,110 206,110 96,24" fill="var(--acc)" fill-opacity="0.14" stroke="var(--ink)" stroke-width="2.6" stroke-linejoin="round"/>
    <path d="M 70 110 A 24 24 0 0 0 61 91" fill="none" stroke="var(--vecA)" stroke-width="2.2"/>
    <g font-family="JetBrains Mono, monospace" font-size="12" font-weight="700" fill="var(--ink)" text-anchor="middle">
      <text x="80" y="102" fill="var(--vecA)">60°</text>
      <text x="56" y="62">a = 5</text>
      <text x="126" y="126">b = 8</text>
      <text x="166" y="58" fill="var(--bad)">c = ?</text>
    </g>
  </svg>`
};

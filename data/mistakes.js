/* ============================================================
   Spot the Mistake (אתר את הטעות!) – Detective Mini-Game Data
   Includes authentic student mistakes from real Grade 10 exams
   (derivative of kx^2, parallelogram diagonals justification,
   GO:OC vs GO:GC ratio, polynomial graph sign) plus classic
   traps from Grades 4–10 (including (x-1)/(1-x) = -1).
   Rule: keep Hebrew strictly outside $...$ / $$...$$ math blocks.
   ============================================================ */
window.MISTAKES_DATA = (function () {
  const R = String.raw;

  // Clean inline SVG diagrams for exam-based geometry & graph cases
  const SVG_TRAPEZOID = `<svg class="case-svg" viewBox="0 0 320 185" role="img" aria-label="טרפז ABCD עם קטע אמצעים EF, אלכסון AC, נקודות K, N, G, O">
    <polygon points="75,28 205,28 282,154 28,154" fill="none" stroke="currentColor" stroke-width="2.2"/>
    <line x1="51.5" y1="91" x2="243.5" y2="91" stroke="var(--vel)" stroke-width="2.2"/>
    <line x1="75" y1="28" x2="282" y2="154" stroke="currentColor" stroke-width="1.6" stroke-dasharray="5 3"/>
    <line x1="51.5" y1="91" x2="282" y2="154" stroke="var(--vecA)" stroke-width="2.4"/>
    <line x1="28" y1="154" x2="178.5" y2="91" stroke="var(--acc)" stroke-width="2"/>
    <line x1="178.5" y1="91" x2="155" y2="154" stroke="var(--res)" stroke-width="1.8" stroke-dasharray="4 3"/>
    <line x1="51.5" y1="91" x2="155" y2="154" stroke="currentColor" stroke-width="1.4" opacity="0.5"/>
    <circle cx="178.5" cy="91" r="3.5" fill="var(--ink)"/>
    <circle cx="128.3" cy="112" r="4" fill="var(--bad)"/>
    <circle cx="166.7" cy="122.5" r="4" fill="var(--res)"/>
    <circle cx="155" cy="154" r="3.5" fill="var(--ink)"/>
    <g font-family="Rubik, sans-serif" font-size="13" font-weight="700" fill="currentColor">
      <text x="64" y="22">A</text><text x="208" y="22">D</text>
      <text x="14" y="160">B</text><text x="288" y="160">C</text>
      <text x="35" y="94" fill="var(--vel)">E</text><text x="250" y="94" fill="var(--vel)">F</text>
      <text x="176" y="83">K</text><text x="150" y="172">N</text>
      <text x="122" y="131" fill="var(--bad)">G</text>
      <text x="171" y="136" fill="var(--res)">O</text>
    </g>
  </svg>`;

  const SVG_POLY_Q2B = `<svg class="case-svg" viewBox="0 0 300 155" role="img" aria-label="גרף פולינום החוצה ב-3 ומשיק מלמטה ב-6">
    <line x1="20" y1="62" x2="285" y2="62" stroke="currentColor" stroke-width="1.6"/>
    <path d="M280,58 L287,62 L280,66" fill="none" stroke="currentColor" stroke-width="1.5"/>
    <text x="275" y="52" font-family="JetBrains Mono, monospace" font-size="13" fill="currentColor">x</text>
    <path d="M 48,18 C 68,26 82,44 96,62 C 118,92 142,132 168,124 C 194,116 204,62 222,62 C 240,62 248,96 258,142" fill="none" stroke="var(--vecA)" stroke-width="3" stroke-linecap="round"/>
    <circle cx="96" cy="62" r="4" fill="var(--bad)"/>
    <circle cx="222" cy="62" r="4" fill="var(--res)"/>
    <text x="92" y="49" font-family="JetBrains Mono, monospace" font-size="13" font-weight="700" fill="currentColor">3</text>
    <text x="218" y="49" font-family="JetBrains Mono, monospace" font-size="13" font-weight="700" fill="currentColor">6</text>
  </svg>`;

  return [
    /* ================== REAL EXAM MISTAKES (GRADE 10) ================== */
    {
      id: "m-exam-deriv-k",
      realExam: true,
      grade: 10, gradeLabel: "כיתה י'", stage: "high",
      topicId: "g10-calc", topicLabel: "נגזרת ומשיק",
      difficulty: 2,
      title: "הנגזרת של פרמטר: לאן נעלם ה-2?",
      problem: R`<strong>משאלה 1ג במבחן אמיתי:</strong> נתונה הפונקציה $g(x) = x^3 + kx^2$ ($k$ פרמטר). המשיק לגרף $g(x)$ בנקודה שבה $x = 1$ מקביל לישר $y = x - 9$ (שיפועו $m = 1$). מצאו את $k$.`,
      lines: [
        { text: R`נתון: $g(x) = x^3 + kx^2$, בנקודה $x = 1$ השיפוע הוא $m = 1$.` },
        { text: R`נגזור את הפונקציה: $g'(x) = 3x^2 + kx$` },
        { text: R`נציב $x = 1$ ונשווה לשיפוע: $g'(1) = 3 + k = 1$` },
        { text: R`נפתור עבור $k$: $\;k = 1 - 3 = -2$` }
      ],
      mistakeLine: 1,
      teacherMark: R`שכחת להוריד את החזקה $2$! $(kx^2)' = 2kx$`,
      whyQuestion: R`מה בדיוק השתבש בגזירה של $kx^2$?`,
      whyOptions: [
        R`התלמיד התייחס אל $k$ כמשתנה במקום כמספר קבוע`,
        R`בגזירה של $kx^2$ התלמיד הוריד את החזקה מ-$2$ ל-$1$, אבל שכח <strong>להכפיל ב-$2$</strong> ($2kx$)`,
        R`הנגזרת של $x^3$ היא $3x$ ולא $3x^2$`
      ],
      whyCorrectIndex: 1,
      correction: R`$g'(x) = 3x^2 + 2kx \;\Rightarrow\; g'(1) = 3 + 2k = 1 \;\Rightarrow\; 2k = -2 \;\Rightarrow\; k = -1$.`,
      explanation: R`זו אחת הטעויות הכי נפוצות במבחני כיתה י' (והיא עלתה לתלמיד $30\%$ מהשאלה!). כשהמקדם הוא מספר כמו $5x^2$, כולם כותבים $10x$ – אבל כשמופיעה האות $k$, העין מתבלבלת ושוכחת להכפיל במעריך $2$. זכרו: $k$ מתנהג בדיוק כמו מספר רגיל!`
    },
    {
      id: "m-exam-para-diag",
      realExam: true,
      grade: 10, gradeLabel: "כיתה י'", stage: "high",
      topicId: "g9-powers-quad", topicLabel: "מרובעים ומקבילית",
      difficulty: 2,
      title: "הנימוק שהוריד נקודות במקבילית",
      problem: R`<strong>משאלה 3ג במבחן אמיתי:</strong> הוכחנו שהמרובע $CNEK$ הוא מקבילית, והנקודה $O$ היא נקודת מפגש האלכסונים שלו ($EC$ ו-$KN$). התלמיד צריך להסיק ש-$EO = OC$.`,
      svg: SVG_TRAPEZOID,
      lines: [
        { text: R`<strong>טענה:</strong> $O$ נקודת מפגש האלכסונים במקבילית $CNEK$. <strong>נימוק:</strong> נתון.` },
        { text: R`<strong>טענה:</strong> $EO = OC$. <strong>נימוק:</strong> "במקבילית האלכסונים חוצים <em>ושווים</em> זה לזה."` },
        { text: R`<strong>מסקנה:</strong> האלכסון $EC$ מתחלק לשני חצאים שווים בנקודה $O$.` }
      ],
      mistakeLine: 1,
      teacherMark: R`לא נכון! במקבילית האלכסונים חוצים זה את זה, אך אינם שווים!`,
      whyQuestion: R`הטענה $EO = OC$ עצמה נכונה – אז למה המורה הורידה נקודות על שורה 2?`,
      whyOptions: [
        R`כי במקבילית האלכסונים בכלל לא חוצים זה את זה`,
        R`כי במקבילית האלכסונים <strong>אינם שווים זה לזה</strong> (זה נכון רק במלבן ובריבוע!) – והוספת תכונה שגויה לנימוק פוסלת חלק מהניקוד`,
        R`כי $EO$ ו-$OC$ הם בכלל צלעות של הטרפז ולא חלקי אלכסון`
      ],
      whyCorrectIndex: 1,
      correction: R`<strong>נימוק מדויק:</strong> "במקבילית האלכסונים חוצים זה את זה" (בלי המילה "ושווים"!).`,
      explanation: R`במבחן אמיתי המורה הקיפה את המילה "ושווים" בעיגול וכתבה "לא נכון! $-4\%$". דמיינו מקבילית מעוכה מאוד: אלכסון אחד שלה ארוך מאוד והשני קצרצר – שניהם חוצים זה את זה, אבל הם ממש לא שווים! אל תוסיפו למשפט תכונה ששייכת למלבן.`
    },
    {
      id: "m-exam-ratio",
      realExam: true,
      grade: 10, gradeLabel: "כיתה י'", stage: "high",
      topicId: "g10-geom", topicLabel: "יחסי קטעים ומפגש תיכונים",
      difficulty: 3,
      title: "הכל היה נכון – עד השורה האחרונה! ($1:4$ מול $1:3$)",
      problem: R`<strong>משאלה 3ג במבחן אמיתי:</strong> על האלכסון $EC$ נמצאות הנקודות $G$ (מפגש תיכונים: $2EG = GC$) ו-$O$ (אמצע $EC$). מצאו את היחס <strong>$GO : OC$</strong>.`,
      svg: SVG_TRAPEZOID,
      lines: [
        { text: R`נסמן $EG = x$. מ-$2EG = GC$ נקבל $GC = 2x$.` },
        { text: R`לכן אורך האלכסון כולו: $EC = EG + GC = x + 2x = 3x$.` },
        { text: R`כי $O$ חוצה את האלכסון $EC$, נקבל $EO = OC = \frac{3x}{2} = 1.5x$.` },
        { text: R`מחיסור קטעים: $GO = EO - EG = 1.5x - x = 0.5x$.` },
        { text: R`לכן היחס $GO : OC$ הוא $0.5x : 2x = 1 : 4$.` }
      ],
      mistakeLine: 4,
      teacherMark: R`השתמשת ב-$GC=2x$ במקום ב-$OC=1.5x$! היחס הוא $1:3$`,
      whyQuestion: R`כל החישובים בשורות 1–4 מושלמים! מה קרה בשורה 5?`,
      whyOptions: [
        R`טעות בחיסור: $1.5x - x$ שווה $0.25x$`,
        R`התלמיד הציב $2x$ (שהוא <strong>$GC$</strong>) במקום $1.5x$ (שהוא <strong>$OC$</strong>) – וחישב בטעות את $GO:GC$ במקום $GO:OC$`,
        R`אי אפשר לחלק $0.5x$ ב-$1.5x$`
      ],
      whyCorrectIndex: 1,
      correction: R`$GO : OC = 0.5x : 1.5x = 1 : 3$.`,
      explanation: R`במבחן האמיתי התלמיד עשה עבודה אלגברית נהדרת ב-9 שורות, אבל בשורה האחרונה הסתכל בטעות על שורה 1 ($GC = 2x$) במקום על שורה 3 ($OC = 1.5x$) ואיבד $20\%$! <strong>הרגל זהב:</strong> לפני שכותבים תשובה סופית, קוראים שוב את האותיות המדויקות שהשאלה ביקשה ומסמנים אותן בציור.`
    },
    {
      id: "m-exam-poly-sign",
      realExam: true,
      grade: 10, gradeLabel: "כיתה י'", stage: "high",
      topicId: "g10-poly", topicLabel: "סקיצת פולינומים",
      difficulty: 2,
      title: "הפולינום שהתהפך על הראש!",
      problem: R`<strong>בהשראת שאלה 2ב מהמבחן:</strong> נתון גרף של פולינום החוצה את ציר $x$ ב-$x = 3$, משיק לציר מלמטה ב-$x = 6$, ויורד כלפי מטה ($y < 0$) עבור $x > 6$. כתבו תבנית אלגברית אפשרית.`,
      svg: SVG_POLY_Q2B,
      lines: [
        { text: R`הגרף חוצה את ציר $x$ ב-$x = 3$ ⇐ גורם בחזקה אי-זוגית: $(x - 3)$.` },
        { text: R`הגרף משיק לציר $x$ ב-$x = 6$ (בלי לחצות) ⇐ גורם בחזקה זוגית: $(x - 6)^2$.` },
        { text: R`נחבר את הגורמים לתבנית: $f(x) = (x - 3)(x - 6)^2$.` }
      ],
      mistakeLine: 2,
      teacherMark: R`בדקו סימן ב-$x=7$: יצא חיובי במקום שלילי! חסר מינוס מקדימה`,
      whyQuestion: R`שני הגורמים $(x-3)$ ו-$(x-6)^2$ נכונים לגמרי. למה הנוסחה בשורה 3 לא מתאימה לגרף?`,
      whyOptions: [
        R`כי בשביל $x > 6$ (למשל $x=7$), הנוסחה נותנת $(7-3)(7-6)^2 = +4 > 0$, אבל הגרף נמצא <strong>מתחת לציר $x$</strong> – חסר מקדם שלילי!`,
        R`כי היה צריך לכתוב $(x + 3)(x + 6)^2$`,
        R`כי פולינום חייב להיות ממעלה זוגית`
      ],
      whyCorrectIndex: 0,
      correction: R`$f(x) = -(x - 3)(x - 6)^2$ (או כל מקדם שלילי אחר, כמו $-2$).`,
      explanation: R`אחרי שבונים פולינום מהאפסים שלו, <strong>תמיד בודקים נקודת מבחן אחת</strong>! הצבה של $x=7$ לוקחת $3$ שניות ומגלה מיד אם צריך לשים מינוס מקדימה כדי להפוך את הגרף.`
    },
    {
      id: "m-tangent-y",
      realExam: true,
      grade: 10, gradeLabel: "כיתה י'", stage: "high",
      topicId: "g10-calc", topicLabel: "נגזרת ומשיק",
      difficulty: 1,
      title: "הצבה בפונקציה הלא נכונה!",
      problem: R`<strong>בהשראת שאלה 1א מהמבחן:</strong> נתונה $f(x) = x^2 - 5x$. מצאו את משוואת המשיק לגרף בנקודה $A$ שבה $x = 3$.`,
      lines: [
        { text: R`נגזור: $f'(x) = 2x - 5$.` },
        { text: R`שיפוע המשיק ב-$x=3$: $\;m = f'(3) = 2(3) - 5 = 1$.` },
        { text: R`מכיוון שקיבלנו $1$, נקודת ההשקה היא $A(3, 1)$.` },
        { text: R`משוואת המשיק: $y - 1 = 1(x - 3) \Rightarrow y = x - 2$.` }
      ],
      mistakeLine: 2,
      teacherMark: R`$1$ הוא השיפוע $m$, לא שיעור ה-$y$! ל-$y$ מציבים ב-$f(3)$`,
      whyQuestion: R`מה הטעות בשורה 3?`,
      whyOptions: [
        R`התלמיד שכח לחלק ב-$2$`,
        R`התלמיד לקח את הערך של ה<strong>נגזרת</strong> ($m=1$) בתור שיעור ה-$y$ של הנקודה, במקום להציב $x=3$ בפונקציה המקורית $f(x)$!`,
        R`הנוסחה למשוואת ישר היא $y + y_1 = m(x + x_1)$`
      ],
      whyCorrectIndex: 1,
      correction: R`$y_1 = f(3) = 3^2 - 5(3) = 9 - 15 = -6 \;\Rightarrow\; A(3,-6) \;\Rightarrow\; y + 6 = 1(x - 3) \;\Rightarrow\; y = x - 9$.`,
      explanation: R`הפונקציה $f(x)$ אומרת <strong>איפה</strong> הנקודה נמצאת (הגובה $y$). הנגזרת $f'(x)$ אומרת <strong>כמה תלול</strong> הגרף שם (השיפוע $m$). לא מערבבים בין המיקום לבין השיפוע!`
    },
    {
      id: "m-stat-shift",
      realExam: false,
      grade: 10, gradeLabel: "כיתה י'", stage: "high",
      topicId: "g10-stat-spread", topicLabel: "סטיית תקן ומדדי פיזור",
      difficulty: 2,
      title: "הפקטור שלא מזיז את סטיית התקן!",
      problem: R`במבחן במתמטיקה הממוצע היה $75$ וסטיית התקן הייתה $9$. המורה החליטה לתת לכל תלמיד פקטור של $+5$ נקודות. מהם הממוצע וסטיית התקן החדשים?`,
      lines: [
        { text: R`לכל תלמיד נוספו $5$ נקודות, לכן הממוצע החדש עולה ב-$5$: $\;\bar{x}_{\text{new}} = 75 + 5 = 80$.` },
        { text: R`מכיוון שכל הציונים עלו ב-$5$, גם סטיית התקן עולה ב-$5$: $\;S_{\text{new}} = 9 + 5 = 14$.` }
      ],
      mistakeLine: 1,
      teacherMark: R`הוספת קבוע לא משנה פיזור! סטיית התקן נשארת $9$`,
      whyQuestion: R`למה שורה 2 שגויה?`,
      whyOptions: [
        R`סטיית תקן מודדת <strong>מרחקים</strong> בין הציונים לממוצע – כשכולם זזים יחד ב-$+5$, המרחקים ביניהם לא משתנים ולכן סטיית התקן נשארת $9$!`,
        R`הממוצע לא עולה ב-$5$`,
        R`סטיית התקן דווקא יורדת ב-$5$`
      ],
      whyCorrectIndex: 0,
      correction: R`הממוצע החדש הוא $80$, וסטיית התקן החדשה <strong>נשארת $9$</strong>.`,
      explanation: R`זוהי אחת השאלות הכי אהובות בתוכנית החדשה לתשפ״ז (4 יח״ל)! הוספת קבוע מזיזה מדדי מרכז (ממוצע, חציון, שכיח), אך <strong>לא</strong> משנה מדדי פיזור (טווח, סטיית תקן).`
    },
    {
      id: "m-pre-pos-inc",
      realExam: false,
      grade: 9, gradeLabel: "כיתה ט'–י'", stage: "middle",
      topicId: "g9-pre-analysis", topicLabel: "קדם אנליזה",
      difficulty: 2,
      title: "מתחת לציר x ≠ פונקציה יורדת!",
      problem: R`לפרבולה $f(x) = x^2 - 4$ יש קודקוד מינימום ב-$(0, -4)$ וחיתוכים עם ציר $x$ ב-$(-2,0)$ וב-$(2,0)$. קבעו אם בתחום $0 < x < 2$ הפונקציה עולה או יורדת.`,
      lines: [
        { text: R`נבחר נקודת בדיקה בתחום, למשל $x = 1$, ונציב: $f(1) = 1^2 - 4 = -3$.` },
        { text: R`מכיוון שקיבלנו ערך שלילי ($f(1) < 0$), הגרף נמצא מתחת לציר $x$.` },
        { text: R`לכן בתחום $0 < x < 2$ הפונקציה יורדת.` }
      ],
      mistakeLine: 2,
      teacherMark: R`$f(x)<0$ אומר שלילית, לא יורדת! מ-$x=0$ ל-$x=2$ היא מטפסת מ-$-4$ ל-$0$ (עולה!)`,
      whyQuestion: R`למה המסקנה בשורה 3 שגויה?`,
      whyOptions: [
        R`כי $f(1) = -5$`,
        R`כי התלמיד בלבל בין <strong>שליליות</strong> ($y < 0$, מתחת לציר $x$) לבין <strong>ירידה</strong>! בתחום $0<x<2$ הערכים מטפסים מ-$-4$ ל-$0$, כלומר הפונקציה <strong>עולה</strong>`,
        R`כי לפרבולה אין תחומי עלייה`
      ],
      whyCorrectIndex: 1,
      correction: R`בתחום $0 < x < 2$ הפונקציה <strong>שלילית ועולה</strong>.`,
      explanation: R`בלבול בין חיוביות/שליליות לבין עלייה/ירידה הוא המלכודת מספר 1 בקדם אנליזה ובחדו״א! תמיד בודקים בנפרד: האם הגובה $y$ מעל/מתחת לאפס, והאם כשאני הולך ימינה הגובה גדל או קטן.`
    },

    /* ================== GRADE 9 CLASSIC TRAPS ================== */
    {
      id: "m-frac-neg",
      realExam: false,
      grade: 9, gradeLabel: "כיתה ט'", stage: "middle",
      topicId: "g9-alg-frac", topicLabel: "שברים אלגבריים",
      difficulty: 1,
      title: "המלכודת הקלאסית: $\\frac{x-1}{1-x}$",
      problem: R`פשטו את הביטוי $\dfrac{x - 1}{1 - x}$ (עבור $x \neq 1$).`,
      lines: [
        { text: R`תחום הגדרה: המכנה לא יכול להיות $0$, לכן $1 - x \neq 0 \Rightarrow x \neq 1$.` },
        { text: R`במונה יש $x$ ו-$1$, ובמכנה יש $1$ ו-$x$ – אלה אותם שני איברים בסדר הפוך.` },
        { text: R`לכן הם שווים, מצטמצמים, ומתקבל $\dfrac{x - 1}{1 - x} = 1$.` }
      ],
      mistakeLine: 2,
      teacherMark: R`בחיסור הפיכת סדר הופכת סימן! $1-x = -(x-1) \Rightarrow -1$`,
      whyQuestion: R`למה $\frac{x-1}{1-x}$ לא שווה ל-$1$?`,
      whyOptions: [
        R`כי חיסור אינו מקיים חוק חילוף! $1-x = -(x-1)$, ולכן אחרי הצמצום נשאר $\frac{1}{-1} = -1$`,
        R`כי אי אפשר בכלל לצמצם שבר עם $x$`,
        R`כי התשובה היא $0$`
      ],
      whyCorrectIndex: 0,
      correction: R`$\dfrac{x-1}{1-x} = \dfrac{x-1}{-(x-1)} = -1$ (לכל $x \neq 1$).`,
      explanation: R`בדיקה של $2$ שניות תציל אתכם תמיד: הציבו $x=5$! מקבלים $\frac{5-1}{1-5} = \frac{4}{-4} = -1$. אם זה היה $+$, הסדר לא היה משנה ($\frac{x+1}{1+x}=1$), אבל עם <strong>מינוס</strong> – הסדר הופך את הסימן!`
    },
    {
      id: "m-cancel-sum",
      realExam: false,
      grade: 9, gradeLabel: "כיתה ט'", stage: "middle",
      topicId: "g9-alg-frac", topicLabel: "שברים אלגבריים",
      difficulty: 1,
      title: "צמצום אסור בתוך חיבור!",
      problem: R`פשטו את הביטוי $\dfrac{x + 6}{2}$.`,
      lines: [
        { text: R`אנחנו רואים $6$ במונה ו-$2$ במכנה.` },
        { text: R`מצמצמים את $6$ ו-$2$ ב-$2$ (כי $6 \div 2 = 3$).` },
        { text: R`מקבלים את הביטוי המפושט: $x + 3$.` }
      ],
      mistakeLine: 1,
      teacherMark: R`אסור לצמצם מחובר אחד בלבד! קו השבר מחלק גם את $x$`,
      whyQuestion: R`איך רואים מיד ששורה 2–3 שגויות?`,
      whyOptions: [
        R`מותר לצמצם רק <strong>גורמים בכפל</strong> (אחרי הוצאת גורם משותף) – כי קו השבר מחלק את <em>כל</em> המונה ($\frac{x}{2}+3$)!`,
        R`כי $6 \div 2 = 4$`,
        R`כי היה צריך להכפיל ב-$2$ במקום לחלק`
      ],
      whyCorrectIndex: 0,
      correction: R`אי אפשר לצמצם ככה; אפשר רק לפרק לשני שברים: $\dfrac{x+6}{2} = \dfrac{x}{2} + 3$.`,
      explanation: R`בדיקה מהירה עם $x=4$: $\frac{4+6}{2} = \frac{10}{2} = 5$, אבל $4 + 3 = 7 \neq 5$! כשרוצים לצמצם ב-$2$, כל איבר במונה חייב להתחלק ב-$2$ (כמו $\frac{2x+6}{2} = \frac{2(x+3)}{2} = x+3$).`
    },
    {
      id: "m-sq-sum",
      realExam: false,
      grade: 9, gradeLabel: "כיתה ט'", stage: "middle",
      topicId: "g9-factor", topicLabel: "כפל מקוצר",
      difficulty: 1,
      title: "האמצע שנעלם: $(x+3)^2$",
      problem: R`פתחו סוגריים ופשטו: $(x + 3)^2 - x^2$.`,
      lines: [
        { text: R`פותחים את הריבוע: $(x + 3)^2 = x^2 + 3^2 = x^2 + 9$.` },
        { text: R`מציבים בחזרה בביטוי: $(x^2 + 9) - x^2$.` },
        { text: R`$x^2$ מתבטל עם $-x^2$, ונשאר $9$.` }
      ],
      mistakeLine: 0,
      teacherMark: R`שכחת את ה-$2ab$! $(x+3)^2 = x^2 + 6x + 9$`,
      whyQuestion: R`מה חסר בפתיחת הסוגריים בשורה 1?`,
      whyOptions: [
        R`$(x+3)^2 = (x+3)(x+3) = x^2 + 6x + 9$ – חסר האיבר האמצעי $2\cdot 3\cdot x = 6x$!`,
        R`$3^2$ שווה $6$ ולא $9$`,
        R`אי אפשר לבטל $x^2$ עם $-x^2$`
      ],
      whyCorrectIndex: 0,
      correction: R`$(x^2 + 6x + 9) - x^2 = 6x + 9$.`,
      explanation: R`חזקה <strong>לא</strong> מתפלגת על חיבור! בדקו עם $x=1$: $(1+3)^2 - 1^2 = 16 - 1 = 15$, לא $9$! זכרו תמיד את שני המלבנים $ab+ab=2ab$.`
    },
    {
      id: "m-fake-sq",
      realExam: false,
      grade: 9, gradeLabel: "כיתה ט'", stage: "middle",
      topicId: "g9-factor", topicLabel: "זיהוי כפל מקוצר",
      difficulty: 2,
      title: "כפל מקוצר מזויף! ($x^2 - 6x + 9$ מול $x^2 + 8x + 9$)",
      problem: R`פרקו לגורמים את הביטוי $x^2 + 8x + 9$ (בדקו אם זה כפל מקוצר!).`,
      lines: [
        { text: R`אנחנו רואים $x^2$ בהתחלה ו-$9$ בסוף, והשורש של $9$ הוא $\sqrt{9} = 3$.` },
        { text: R`לכן הביטוי הוא כפל מקוצר מהצורה $(x + 3)^2$.` }
      ],
      mistakeLine: 1,
      teacherMark: R`שכחת לבדוק את האמצע! $\frac{8}{2}=4 \neq \sqrt{9}=3$ – זה לא $(x+3)^2$!`,
      whyQuestion: R`למה שורה 2 שגויה?`,
      whyOptions: [
        R`כי בבדיקת כפל מקוצר צריך ש<strong>גם</strong> שורש האחרון ($\sqrt{9}=3$) <strong>וגם</strong> חצי מהאמצעי ($\frac{8}{2}=4$) יתנו את <em>אותו מספר</em>! $(x+3)^2$ נותן $x^2+6x+9$, לא $8x$!`,
        R`כי $\sqrt{9} = 4.5$`,
        R`כי היה צריך לכתוב $(x - 3)^2$`
      ],
      whyCorrectIndex: 0,
      correction: R`$(x + 3)^2 = x^2 + 6x + 9 \neq x^2 + 8x + 9$ (כדי שיהיה כפל מקוצר עם $8x$ היה צריך $+16$ בסוף, כי $4^2=16$!).`,
      explanation: R`<strong>בדיקת ה-2 שניות לזיהוי כפל מקוצר:</strong> שורש למספר החופשי ($\sqrt{9}=3$) וחילוק ב-$2$ של מקדם $x$ ($\frac{8}{2}=4$). רק כשמקבלים את <em>אותו מספר</em> $b$, זה כפל מקוצר $(x\pm b)^2$!`
    },
    {
      id: "m-div-x",
      realExam: false,
      grade: 9, gradeLabel: "כיתה ט'", stage: "middle",
      topicId: "g9-quad", topicLabel: "משוואה ריבועית",
      difficulty: 2,
      title: "הפתרון האבוד: חילוק ב-$x$!",
      problem: R`מצאו את <strong>כל</strong> הפתרונות של המשוואה $x^2 = 5x$.`,
      lines: [
        { text: R`נתונה המשוואה $x^2 = 5x$.` },
        { text: R`נחלק את שני האגפים ב-$x$: $\;\dfrac{x^2}{x} = \dfrac{5x}{x}$.` },
        { text: R`נקבל פתרון יחיד: $x = 5$.` }
      ],
      mistakeLine: 1,
      teacherMark: R`אסור לחלק ב-$x$! אולי $x=0$ – ואיבדת פתרון!`,
      whyQuestion: R`למה החילוק ב-$x$ בשורה 2 הוא טעות חמורה?`,
      whyOptions: [
        R`כי $x^2 \div x = 2x$`,
        R`כי אסור לחלק ב-$0$ – ו-$x=0$ הוא פתרון אמיתי של המשוואה ($0^2 = 5\cdot 0$) שנמחק כשחילקנו ב-$x$!`,
        R`כי $5$ אינו פתרון של המשוואה`
      ],
      whyCorrectIndex: 1,
      correction: R`מעבירים אגף ומוציאים גורם משותף: $x^2 - 5x = 0 \Rightarrow x(x-5)=0 \Rightarrow x=0$ או $x=5$.`,
      explanation: R`במשוואות אף פעם לא מחלקים בנעלם שיכול להתאפס! במקום לחלק, מעבירים הכל לצד אחד ומפרקים לגורמים – כך אף פתרון לא הולך לאיבוד.`
    },
    {
      id: "m-quad-sign",
      realExam: false,
      grade: 9, gradeLabel: "כיתה ט'", stage: "middle",
      topicId: "g9-quad", topicLabel: "נוסחת השורשים",
      difficulty: 2,
      title: "המינוס הכפול בנוסחת השורשים",
      problem: R`פתרו את המשוואה $x^2 - 5x + 6 = 0$ בעזרת נוסחת השורשים.`,
      lines: [
        { text: R`מזהים את המקדמים: $a = 1,\; b = -5,\; c = 6$.` },
        { text: R`מציבים בנוסחה $x_{1,2} = \dfrac{-b \pm \sqrt{b^2-4ac}}{2a}$:` },
        { text: R`$x_{1,2} = \dfrac{-5 \pm \sqrt{(-5)^2 - 4\cdot 1\cdot 6}}{2\cdot 1} = \dfrac{-5 \pm 1}{2}$` },
        { text: R`הפתרונות הם $x_1 = -2$ ו-$x_2 = -3$.` }
      ],
      mistakeLine: 2,
      teacherMark: R`$-b = -(-5) = +5$, לא $-5$!`,
      whyQuestion: R`מה קרה בהצבה בשורה 3?`,
      whyOptions: [
        R`בגלל ש-$b = -5$ כבר שלילי, $-b$ הוא <strong>$-(-5) = +5$</strong>! התלמיד כתב $-5$ במקום $+5$`,
        R`$(-5)^2$ שווה $-25$ ולא $+25$`,
        R`$4\cdot 1\cdot 6$ שווה $20$`
      ],
      whyCorrectIndex: 0,
      correction: R`$x_{1,2} = \dfrac{+5 \pm 1}{2} \;\Rightarrow\; x_1 = 3,\; x_2 = 2$.`,
      explanation: R`המינוס בנוסחת השורשים ($-b$) אומר "הפכו את הסימן של $b$". אם $b$ שלילי ($-5$), אז $-b$ חייב להיות חיובי ($+5$)! בדיקה של $2$ שניות: $(-2)^2 - 5(-2) + 6 = 4 + 10 + 6 = 20 \neq 0$ – מיד רואים שמשהו לא בסדר!`
    },
    {
      id: "m-neg-power",
      realExam: false,
      grade: 9, gradeLabel: "כיתה ט'", stage: "middle",
      topicId: "g9-powers-quad", topicLabel: "חוקי חזקות",
      difficulty: 1,
      title: "$-3^2$ מול $(-3)^2$",
      problem: R`חשבו את הערך של הביטוי $-3^2 + 5$.`,
      lines: [
        { text: R`נחשב קודם את החזקה: $-3^2 = (-3)\cdot(-3) = +9$.` },
        { text: R`נוסיף $5$: $\;9 + 5 = 14$.` }
      ],
      mistakeLine: 0,
      teacherMark: R`בלי סוגריים, החזקה פועלת רק על $3$: $-3^2 = -(3^2) = -9$`,
      whyQuestion: R`למה שורה 1 שגויה?`,
      whyOptions: [
        R`לפי סדר פעולות חשבון, חזקה קודמת למינוס – לכן $-3^2 = -(3\cdot 3) = -9$, בלי סוגריים המינוס נשאר בחוץ!`,
        R`$(-3)\cdot(-3)$ שווה $-9$`,
        R`היה צריך לעשות קודם $3 + 5$`
      ],
      whyCorrectIndex: 0,
      correction: R`$-3^2 + 5 = -9 + 5 = -4$.`,
      explanation: R`הסוגריים עושים את כל ההבדל: $(-3)^2 = +9$, אבל $-3^2 = -9$! המחשבון המדעי שלכם גם ייתן $-9$ אם תקלידו <code>-3^2</code> בלי סוגריים.`
    },

    /* ================== GRADES 7–8 TRAPS ================== */
    {
      id: "m-slope-order",
      realExam: false,
      grade: 8, gradeLabel: "כיתה ח'", stage: "middle",
      topicId: "g8-linear", topicLabel: "פונקציה קווית ושיפוע",
      difficulty: 2,
      title: "שיפוע שהפך כיוון!",
      problem: R`מצאו את השיפוע של הישר העובר דרך הנקודות $A(2, 5)$ ו-$B(4, 1)$.`,
      lines: [
        { text: R`נשתמש בנוסחת השיפוע: $m = \dfrac{y_2 - y_1}{x_2 - x_1}$.` },
        { text: R`נציב: $m = \dfrac{5 - 1}{4 - 2} = \dfrac{4}{2}$.` },
        { text: R`השיפוע הוא $m = 2$.` }
      ],
      mistakeLine: 1,
      teacherMark: R`למעלה עשית $A - B$ ולמטה $B - A$! הסדר חייב להיות זהה`,
      whyQuestion: R`מה הטעות בהצבה בשורה 2?`,
      whyOptions: [
        R`התלמיד הפך את הסדר בין המונה למכנה: במונה חיסר $y_A - y_B$ ($5-1$), אבל במכנה חיסר $x_B - x_A$ ($4-2$)!`,
        R`היה צריך לשים את ה-$x$-ים למעלה`,
        R`$\frac{4}{2}$ שווה $0.5$`
      ],
      whyCorrectIndex: 0,
      correction: R`$m = \dfrac{1 - 5}{4 - 2} = \dfrac{-4}{2} = -2$ (או $\dfrac{5 - 1}{2 - 4} = \dfrac{4}{-2} = -2$).`,
      explanation: R`בדיקת אינטואיציה של שנייה אחת: כש-$x$ זז ימינה מ-$2$ ל-$4$, הגובה $y$ <strong>יורד</strong> מ-$5$ ל-$1$! ישר יורד חייב להיות בעל שיפוע <strong>שלילי</strong>!`
    },
    {
      id: "m-pyth-leg",
      realExam: false,
      grade: 8, gradeLabel: "כיתה ח'", stage: "middle",
      topicId: "g8-pyth", topicLabel: "משפט פיתגורס",
      difficulty: 1,
      title: "הניצב שגדול יותר מהיתר?!",
      problem: R`במשולש ישר-זווית אורך ה<strong>יתר</strong> הוא $10\text{ cm}$ ואורך אחד הניצבים הוא $6\text{ cm}$. מצאו את אורך הניצב השני $a$.`,
      lines: [
        { text: R`לפי משפט פיתגורס: $a^2 = 10^2 + 6^2$.` },
        { text: R`$a^2 = 100 + 36 = 136$.` },
        { text: R`$a = \sqrt{136} \approx 11.66\text{ cm}$.` }
      ],
      mistakeLine: 0,
      teacherMark: R`$10$ הוא היתר! לניצב מחסרים: $a^2 = 10^2 - 6^2$`,
      whyQuestion: R`איך רואים מיד שמשהו פה בלתי אפשרי – ומה הטעות בשורה 1?`,
      whyOptions: [
        R`היתר הוא תמיד הצלע הארוכה ביותר, ולכן הוא יושב לבד בצד ימין ($a^2 + 6^2 = 10^2$)! התלמיד חיבר במקום לחסר וקיבל ניצב ארוך מהיתר`,
        R`$10^2$ שווה $20$`,
        R`משפט פיתגורס עובד רק במשולש שווה-צלעות`
      ],
      whyCorrectIndex: 0,
      correction: R`$a^2 + 6^2 = 10^2 \;\Rightarrow\; a^2 = 100 - 36 = 64 \;\Rightarrow\; a = 8\text{ cm}$.`,
      explanation: R`במשולש ישר-זווית היתר הוא תמיד הכי ארוך. אם יצא לכם ניצב באורך $11.66$ כשהיתר הוא $10$ – עצרו מיד! נורת אזהרה אדומה!`
    },
    {
      id: "m-neg-dist",
      realExam: false,
      grade: 7, gradeLabel: "כיתה ז'", stage: "middle",
      topicId: "g7-alg", topicLabel: "פתיחת סוגריים ומשוואות",
      difficulty: 1,
      title: "המינוס שנתקע בדרך לסוגריים",
      problem: R`פתרו את המשוואה: $5 - 2(x - 3) = 7$.`,
      lines: [
        { text: R`נפתח סוגריים: $5 - 2x - 6 = 7$.` },
        { text: R`נכנס איברים: $-2x - 1 = 7$.` },
        { text: R`נעביר אגף: $-2x = 8 \Rightarrow x = -4$.` }
      ],
      mistakeLine: 0,
      teacherMark: R`$(-2)\cdot(-3) = +6$, לא $-6$!`,
      whyQuestion: R`מה השתבש בפתיחת הסוגריים בשורה 1?`,
      whyOptions: [
        R`היה צריך לעשות קודם $5 - 2 = 3$`,
        R`התלמיד כפל $-2$ ב-$x$ נכון, אבל שכח ש-$(-2)\cdot(-3) = +6$ (מינוס כפול מינוס = פלוס)!`,
        R`$-2x = 8$ נותן $x = +4$`
      ],
      whyCorrectIndex: 1,
      correction: R`$5 - 2x + 6 = 7 \;\Rightarrow\; 11 - 2x = 7 \;\Rightarrow\; -2x = -4 \;\Rightarrow\; x = 2$.`,
      explanation: R`הסימן שלפני ה-$2$ שייך אליו! כופלים את <em>כל</em> ה-$(-2)$ בכל איבר שבתוך הסוגריים. בדיקה מהירה עם $x=2$: $5 - 2(2-3) = 5 - 2(-1) = 5 + 2 = 7$ ✓!`
    },
    {
      id: "m-neg-sub",
      realExam: false,
      grade: 7, gradeLabel: "כיתה ז'", stage: "middle",
      topicId: "g7-neg", topicLabel: "מספרים מכוונים",
      difficulty: 1,
      title: "חוב שמבטלים אותו!",
      problem: R`חשבו: $-4 - (-6) + 2$.`,
      lines: [
        { text: R`נחשב קודם את שני המספרים הראשונים: $-4 - (-6) = -10$.` },
        { text: R`נוסיף $2$: $\;-10 + 2 = -8$.` }
      ],
      mistakeLine: 0,
      teacherMark: R`$-4 - (-6) = -4 + 6 = +2$!`,
      whyQuestion: R`למה שורה 1 שגויה?`,
      whyOptions: [
        R`חיסור של מספר שלילי הוא <strong>חיבור</strong> (ביטול חוב = רווח): $-4 - (-6) = -4 + 6 = +2$`,
        R`$-4 - 6$ שווה $-2$`,
        R`היה צריך להוסיף $2$ קודם`
      ],
      whyCorrectIndex: 0,
      correction: R`$-4 + 6 + 2 = 4$.`,
      explanation: R`שני סימני מינוס צמודים (עם סוגריים ביניהם) הופכים לפלוס: להוריד חוב של $6$ שקלים משמעותו להרוויח $6$ שקלים.`
    },
    {
      id: "m-ineq-flip",
      realExam: false,
      grade: 8, gradeLabel: "כיתה ח'", stage: "middle",
      topicId: "g8-ineq", topicLabel: "אי-שוויונות קוויים",
      difficulty: 1,
      title: "האי-שוויון ששכח להתהפך!",
      problem: R`פתרו את האי-שוויון: $10 - 2x > 4$.`,
      lines: [
        { text: R`נחסר $10$ משני האגפים: $\;-2x > -6$.` },
        { text: R`נחלק את שני האגפים ב-$(-2)$: $\;x > 3$.` }
      ],
      mistakeLine: 1,
      teacherMark: R`חילקת במספר שלילי ($-2$) – חייבים להפוך את הסימן ל-$x < 3$!`,
      whyQuestion: R`איך רואים מיד ש-$x > 3$ לא נכון, ומה הטעות בשורה 2?`,
      whyOptions: [
        R`כשמחלקים (או כופלים) אי-שוויון במספר <strong>שלילי</strong>, סדר המספרים מתהפך כמו במראה – לכן $>$ חייב להפוך ל-$<$! (בדיקה: $x=5$ נותן $10-10=0$, שלא גדול מ-$4$!)`,
        R`$-6 \div (-2) = -3$`,
        R`אסור לחסר $10$ באי-שוויון`
      ],
      whyCorrectIndex: 0,
      correction: R`$-2x > -6 \;\xrightarrow{\;\div(-2)\;}\; x < 3$.`,
      explanation: R`בדיקת הצבה של מספר אחד (למשל $x=0$ או $x=5$) לוקחת שנייה אחת ומגלה מיד אם הסימן פונה לכיוון הנכון!`
    },
    {
      id: "m-sqrt-sum",
      realExam: false,
      grade: 7, gradeLabel: "כיתה ז'–ח'", stage: "middle",
      topicId: "g7-roots-coord", topicLabel: "שורש ריבועי",
      difficulty: 1,
      title: "פיצול אסור של שורש על חיבור!",
      problem: R`חשבו את הערך של $\sqrt{9 + 16}$.`,
      lines: [
        { text: R`נפצל את השורש לשני שורשים: $\sqrt{9 + 16} = \sqrt{9} + \sqrt{16}$.` },
        { text: R`נחשב כל שורש בנפרד: $\;3 + 4 = 7$.` }
      ],
      mistakeLine: 0,
      teacherMark: R`אסור לפצל שורש על חיבור! קודם מחברים: $\sqrt{25} = 5$`,
      whyQuestion: R`למה שורה 1 שגויה?`,
      whyOptions: [
        R`שורש מתפלג רק על <strong>כפל וחילוק</strong>, אף פעם לא על חיבור וחיסור! קודם מחברים מתחת לשורש: $9+16=25$, ואז $\sqrt{25}=5$`,
        R`$\sqrt{16}$ שווה $8$`,
        R`אי אפשר להוציא שורש ל-$25$`
      ],
      whyCorrectIndex: 0,
      correction: R`$\sqrt{9 + 16} = \sqrt{25} = 5$.`,
      explanation: R`במשפט פיתגורס תלמידים רבים נופלים בזה וכותבים $\sqrt{3^2+4^2} = 3+4 = 7$ במקום $\sqrt{9+16} = 5$! זכרו: גג השורש פועל כמו <strong>סוגריים</strong> – קודם מחשבים מה שבפנים!`
    },

    /* ================== ELEMENTARY TRAPS (GRADES 4–6) ================== */
    {
      id: "m-percent-trap",
      realExam: false,
      grade: 6, gradeLabel: "כיתה ו'", stage: "elementary",
      topicId: "g6-percent", topicLabel: "אחוזים",
      difficulty: 2,
      title: "המבצע שלא מחזיר להתחלה!",
      problem: R`מחיר אוזניות הוא $200$ ש״ח. בחודש שעבר המחיר עלה ב-$20\%$, והחודש הורידו אותו ב-$20\%$. מה המחיר עכשיו?`,
      lines: [
        { text: R`אחרי עלייה של $20\%$: $\;20\%$ מ-$200$ הם $40$ ש״ח, לכן המחיר עלה ל-$240$ ש״ח.` },
        { text: R`החודש המחיר ירד ב-$20\%$, כלומר ירד בחזרה באותם $40$ ש״ח.` },
        { text: R`לכן המחיר חזר להיות $240 - 40 = 200$ ש״ח.` }
      ],
      mistakeLine: 1,
      teacherMark: R`$20\%$ מהמחיר החדש ($240$) הם $48$ ש״ח, לא $40$!`,
      whyQuestion: R`למה שורה 2 שגויה?`,
      whyOptions: [
        R`$20\%$ מ-$200$ הם $20$ ש״ח`,
        R`הירידה של $20\%$ מחושבת מתוך המחיר <strong>החדש</strong> ($240$ ש״ח), לא מ-$200$ – ו-$20\%$ מ-$240$ הם $48$ ש״ח!`,
        R`אחרי עלייה של $20\%$ המחיר הוא $220$ ש״ח`
      ],
      whyCorrectIndex: 1,
      correction: R`$20\%$ מ-$240$ הם $48$ ש״ח ⇐ המחיר הסופי הוא $240 - 48 = 192$ ש״ח.`,
      explanation: R`אחוזים תמיד תלויים ב<strong>שלם</strong> שממנו מחשבים אותם! העלייה הייתה מ-$200$, אבל הירידה הייתה ממחיר גדול יותר ($240$) – ולכן הירידה בשקלים גדולה יותר מהעלייה!`
    },
    {
      id: "m-frac-add",
      realExam: false,
      grade: 4, gradeLabel: "כיתה ד'", stage: "elementary",
      topicId: "g4-frac-eq", topicLabel: "חיבור שברים",
      difficulty: 1,
      title: "חצי פיצה ועוד שליש = פחות מחצי?!",
      problem: R`חשבו: $\dfrac{1}{2} + \dfrac{1}{3}$.`,
      lines: [
        { text: R`מחברים את המונים למעלה: $1 + 1 = 2$.` },
        { text: R`מחברים את המכנים למטה: $2 + 3 = 5$.` },
        { text: R`לכן $\dfrac{1}{2} + \dfrac{1}{3} = \dfrac{2}{5}$.` }
      ],
      mistakeLine: 0,
      teacherMark: R`לא מחברים מונה למונה ומכנה למכנה! קודם מכנה משותף ($6$)`,
      whyQuestion: R`איך יודעים ש-$\frac{2}{5}$ לא יכול להיות נכון?`,
      whyOptions: [
        R`אי אפשר לחבר פרוסות בגדלים שונים בלי מכנה משותף – ו-$\frac{2}{5}$ בכלל קטן מחצי!`,
        R`$2 + 3$ שווה $6$`,
        R`היה צריך להכפיל את המונים`
      ],
      whyCorrectIndex: 0,
      correction: R`מכנה משותף $6$: $\;\dfrac{3}{6} + \dfrac{2}{6} = \dfrac{5}{6}$.`,
      explanation: R`המכנה אומר מה <em>גודל</em> הפרוסה. אי אפשר לחבר חצאים ושלישים לפני שהופכים את שניהם לשישיות!`
    },
    {
      id: "m-pemdas",
      realExam: false,
      grade: 4, gradeLabel: "כיתה ד'", stage: "elementary",
      topicId: "g4-pemdas", topicLabel: "סדר פעולות חשבון",
      difficulty: 1,
      title: "קודם חיבור או קודם כפל?",
      problem: R`חשבו: $2 + 3 \times 4$.`,
      lines: [
        { text: R`עובדים משמאל לימין: $2 + 3 = 5$.` },
        { text: R`כופלים ב-$4$: $\;5 \times 4 = 20$.` }
      ],
      mistakeLine: 0,
      teacherMark: R`כפל קודם לחיבור! קודם $3\times 4 = 12$`,
      whyQuestion: R`למה אסור לעשות $2+3$ קודם?`,
      whyOptions: [
        R`כי $3 \times 4$ הוא קבוצה סגורה אחת ($4+4+4$) – כפל תמיד קודם לחיבור (אלא אם יש סוגריים)`,
        R`כי תמיד עובדים מימין לשמאל`,
        R`כי $5 \times 4 = 25$`
      ],
      whyCorrectIndex: 0,
      correction: R`$2 + (3 \times 4) = 2 + 12 = 14$.`,
      explanation: R`רק אם היו כותבים $(2+3)\times 4$ היינו מחברים קודם. בלי סוגריים, כפל וחילוק תמיד קודמים לחיבור וחיסור.`
    },
    {
      id: "m-div3-last",
      realExam: false,
      grade: 4, gradeLabel: "כיתה ד'", stage: "elementary",
      topicId: "g4-primes", topicLabel: "סימני התחלקות וראשוניים",
      difficulty: 1,
      title: "האם $23$ מתחלק ב-$3$ כי הוא נגמר ב-$3$?!",
      problem: R`בדקו האם המספר $133$ מתחלק ב-$3$ בלי שארית.`,
      lines: [
        { text: R`כמו שבודקים התחלקות ב-$2$ וב-$5$, נסתכל על ספרת האחדות של $133$.` },
        { text: R`ספרת האחדות היא $3$, ו-$3$ מתחלק ב-$3$.` },
        { text: R`לכן גם $133$ מתחלק ב-$3$ בלי שארית.` }
      ],
      mistakeLine: 0,
      teacherMark: R`סימן הספרה האחרונה עובד רק ל-$2, 5, 10$! ב-$3$ בודקים את סכום הספרות`,
      whyQuestion: R`למה סימן הספרה האחרונה לא עובד עבור $3$ (ו-$9$)?`,
      whyOptions: [
        R`כי $10$ אינו מתחלק ב-$3$ (משאיר שארית $1$), ולכן בהתחלקות ב-$3$ חייבים לבדוק את <strong>סכום הספרות</strong> ($1+3+3=7$, לא מתחלק!)`,
        R`כי $133$ הוא מספר זוגי`,
        R`כי צריך לבדוק רק את ספרת המאות`
      ],
      whyCorrectIndex: 0,
      correction: R`סכום הספרות של $133$ הוא $1+3+3=7$, שאינו מתחלק ב-$3$ ⇐ $133$ <strong>לא</strong> מתחלק ב-$3$ ($133 = 3\cdot 44 + 1$).`,
      explanation: R`רק ב-$2, 5, 10$ מסתכלים על הספרה האחרונה, כי $10$ מתחלק בהם. ב-$3$ וב-$9$, כל עשרת ומאה משאירות שארית $1$ – ולכן סכום הספרות הוא שקובע!`
    },
    {
      id: "m-rect-sym",
      realExam: false,
      grade: 3, gradeLabel: "כיתה ב'–ג'", stage: "elementary",
      topicId: "g2-data-sym", topicLabel: "סימטריה ושיקוף",
      difficulty: 1,
      title: "האלכסון המתעתע של המלבן!",
      problem: R`כמה צירי סימטריה יש למלבן שצלעותיו $8\text{ cm}$ ו-$4\text{ cm}$?`,
      lines: [
        { text: R`קו אחד חוצה את המלבן לרוחב באמצע – ציר סימטריה $1$.` },
        { text: R`קו שני חוצה את המלבן לאורך באמצע – ציר סימטריה $2$.` },
        { text: R`שני האלכסונים חוצים את המלבן לשני משולשים שווים, ולכן גם הם צירי סימטריה ⇐ סה״כ $4$.` }
      ],
      mistakeLine: 2,
      teacherMark: R`שני משולשים שווים ≠ שיקוף! אם מקפלים על האלכסון הפינות לא נופלות זו על זו`,
      whyQuestion: R`למה האלכסון של מלבן (שאינו ריבוע) אינו ציר סימטריה, למרות שהוא מחלק אותו ל-$2$ משולשים חופפים?`,
      whyOptions: [
        R`כי כשמקפלים את המלבן על האלכסון, הצלע הארוכה ($8$) מתקפלת על הצלע הקצרה ($4$) והפינות בולטות החוצה!`,
        R`כי למלבן אין בכלל אלכסונים`,
        R`כי גם לריבוע יש רק $2$ צירי סימטריה`
      ],
      whyCorrectIndex: 0,
      correction: R`למלבן שאינו ריבוע יש בדיוק <strong>$2$ צירי סימטריה</strong> בלבד (לריבוע יש $4$).`,
      explanation: R`חלוקה לשני חלקים שווים לא מבטיחה סימטריית שיקוף! קחו דף נייר מלבני ונסו לקפל אותו מפינה לפינה נגדית – תראו בעיניים שהפינות לא מתלכדות!`
    }
  ];
})();

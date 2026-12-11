/* ============================================================
   Level Mini-Games Covering Grades 1–9:
     - make10    (כיתות א'–ב'): קפיצה ל-10, זוגי/אי-זוגי ומבנה עשרוני
     - mult      (כיתות ג'–ד'): שובר מלבנים – כפל, פילוג וסדר פעולות
     - fractions (כיתות ד'–ו'): קרב השברים והאחוזים
     - signed    (כיתה ז'):     זירת הסימנים והמאזניים (מכוונים ומשוואות)
     - geometry  (כיתות ז'–ט'): אתגר הזוויות, פיתגורס והמעגל
   All share one clean HUD, 3 difficulty levels, visual SVG figures,
   diagnostic feedback on classic traps, and localStorage persistence.
   ============================================================ */
window.PHYS = window.PHYS || {};

(function () {
  const PHYS = window.PHYS;
  const I = () => PHYS.icon;
  const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
  const randInt = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  const shuffle = (arr) => {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  };
  const letters = ["א", "ב", "ג", "ד"];

  function makeStore(key) {
    function load() {
      try {
        const d = JSON.parse(localStorage.getItem(key));
        if (d && typeof d.solved === "number") return d;
      } catch (e) {}
      return { level: 1, solved: 0, streak: 0, points: 0 };
    }
    let st = load();
    return {
      get: () => st,
      save() { try { localStorage.setItem(key, JSON.stringify(st)); } catch (e) {} },
      reset() {
        st = { level: 1, solved: 0, streak: 0, points: 0 };
        try { localStorage.removeItem(key); } catch (e) {}
      }
    };
  }

  function rankOf(n) {
    if (n >= 20) return "אלוף על";
    if (n >= 12) return "מומחה";
    if (n >= 6) return "כוכב עולה";
    if (n >= 2) return "מתקדם";
    return "מתחיל";
  }

  /* ---------- Visual SVG helpers ---------- */
  function tenFrameSvg(a, b) {
    const fill1 = Math.min(10, a);
    const need = 10 - fill1;
    const rem = Math.max(0, b - need);
    const drawFrame = (ox, countA, countB, label) => {
      let cells = "";
      for (let i = 0; i < 10; i++) {
        const col = i % 5, row = Math.floor(i / 5);
        const x = ox + col * 28, y = 26 + row * 28;
        cells += `<rect x="${x}" y="${y}" width="26" height="26" rx="5" fill="var(--card)" stroke="var(--line)" stroke-width="1.5"/>`;
        if (i < countA) cells += `<circle cx="${x + 13}" cy="${y + 13}" r="8" fill="var(--vecA)"/>`;
        else if (i < countA + countB) cells += `<circle cx="${x + 13}" cy="${y + 13}" r="8" fill="var(--acc)"/>`;
      }
      return cells + `<text x="${ox + 70}" y="16" font-size="11.5" font-weight="700" font-family="Rubik, sans-serif" fill="var(--text-dim)" text-anchor="middle">${label}</text>`;
    };
    return `<svg class="ex-svg" viewBox="0 0 320 94" role="img" aria-label="תבנית עשר עבור ${a} ועוד ${b}">
      ${drawFrame(12, fill1, Math.min(b, need), `משלימים ל-10 (${a}+${Math.min(b, need)})`)}
      ${drawFrame(168, 0, rem, `והשארית (+${rem})`)}
    </svg>`;
  }

  function splitRectSvg(rows, leftCols, rightCols) {
    const total = leftCols + rightCols;
    const w1 = Math.round((leftCols / total) * 200);
    const w2 = 200 - w1;
    return `<svg class="ex-svg" viewBox="0 0 280 120" role="img" aria-label="פיצול מלבן ${rows} על ${total} לשני חלקים">
      <rect x="46" y="28" width="${w1}" height="64" fill="var(--vecA)" fill-opacity="0.18" stroke="var(--vecA)" stroke-width="2.2"/>
      <rect x="${46 + w1}" y="28" width="${w2}" height="64" fill="var(--acc)" fill-opacity="0.2" stroke="var(--acc)" stroke-width="2.2"/>
      <g font-family="JetBrains Mono, monospace" font-size="13" font-weight="700" text-anchor="middle">
        <text x="28" y="65" fill="var(--ink)">${rows}</text>
        <text x="${46 + w1 / 2}" y="20" fill="var(--vecA)">${leftCols}</text>
        <text x="${46 + w1 + w2 / 2}" y="20" fill="var(--acc)">${rightCols}</text>
        <text x="${46 + w1 / 2}" y="65" fill="var(--vecA)">${rows}×${leftCols}</text>
        <text x="${46 + w1 + w2 / 2}" y="65" fill="var(--acc)">${rows}×${rightCols}</text>
        <text x="146" y="110" fill="var(--text-dim)">סה״כ רוחב = ${total}</text>
      </g>
    </svg>`;
  }

  function fracBarsSvg(n1, d1, n2, d2) {
    const bar = (y, n, d, col, label) => {
      const W = 210, x0 = 56, seg = W / d;
      let s = `<text x="26" y="${y + 18}" font-size="13" font-weight="700" font-family="JetBrains Mono, monospace" fill="${col}" text-anchor="middle">${label}</text>`;
      for (let i = 0; i < d; i++) {
        s += `<rect x="${(x0 + i * seg).toFixed(1)}" y="${y}" width="${seg.toFixed(1)}" height="26" fill="${i < n ? col : "var(--card)"}" fill-opacity="${i < n ? 0.32 : 1}" stroke="var(--ink)" stroke-width="1.4"/>`;
      }
      return s;
    };
    return `<svg class="ex-svg" viewBox="0 0 285 90" role="img" aria-label="השוואת שברים ${n1}/${d1} ו-${n2}/${d2}">
      ${bar(14, n1, d1, "var(--vecA)", `${n1}/${d1}`)}
      ${bar(52, n2, d2, "var(--acc)", `${n2}/${d2}`)}
    </svg>`;
  }

  function scaleSvg(leftLabel, rightLabel) {
    return `<svg class="ex-svg" viewBox="0 0 280 112" role="img" aria-label="מאזניים מאוזנים: ${leftLabel} שווה ל-${rightLabel}">
      <polygon points="140,74 124,102 156,102" fill="var(--ink)"/>
      <line x1="38" y1="68" x2="242" y2="68" stroke="var(--ink)" stroke-width="4" stroke-linecap="round"/>
      <rect x="34" y="34" width="90" height="30" rx="8" fill="var(--vecA)" fill-opacity="0.16" stroke="var(--vecA)" stroke-width="2"/>
      <rect x="156" y="34" width="90" height="30" rx="8" fill="var(--res)" fill-opacity="0.16" stroke="var(--res)" stroke-width="2"/>
      <text x="79" y="54" font-size="13.5" font-weight="700" font-family="JetBrains Mono, monospace" fill="var(--ink)" text-anchor="middle">${leftLabel}</text>
      <text x="201" y="54" font-size="13.5" font-weight="700" font-family="JetBrains Mono, monospace" fill="var(--ink)" text-anchor="middle">${rightLabel}</text>
      <text x="140" y="54" font-size="16" font-weight="800" font-family="JetBrains Mono, monospace" fill="var(--ink)" text-anchor="middle">=</text>
    </svg>`;
  }

  function pythSvg(aLbl, bLbl, cLbl) {
    return `<svg class="ex-svg" viewBox="0 0 230 130" role="img" aria-label="משולש ישר-זווית">
      <polygon points="48,106 184,106 48,26" fill="var(--vecA)" fill-opacity="0.14" stroke="var(--ink)" stroke-width="2.6" stroke-linejoin="round"/>
      <path d="M 48 94 H 60 V 106" fill="none" stroke="var(--res)" stroke-width="2.2"/>
      <g font-family="JetBrains Mono, monospace" font-size="13" font-weight="700" fill="var(--ink)" text-anchor="middle">
        <text x="30" y="70">${aLbl}</text>
        <text x="116" y="123">${bLbl}</text>
        <text x="132" y="58" fill="var(--bad)">${cLbl}</text>
      </g>
    </svg>`;
  }

  function circleAngleSvg(central, inscr, askCentral) {
    return `<svg class="ex-svg" viewBox="0 0 200 136" role="img" aria-label="מעגל עם זווית מרכזית והיקפית">
      <circle cx="100" cy="70" r="54" fill="var(--vecA)" fill-opacity="0.08" stroke="var(--ink)" stroke-width="2.3"/>
      <polyline points="56,102 100,70 144,102" fill="none" stroke="var(--vecA)" stroke-width="2.4"/>
      <polyline points="56,102 100,16 144,102" fill="none" stroke="var(--bad)" stroke-width="2.2"/>
      <circle cx="100" cy="70" r="3.5" fill="var(--ink)"/>
      <g font-family="JetBrains Mono, monospace" font-size="12.5" font-weight="700" text-anchor="middle">
        <text x="100" y="94" fill="var(--vecA)">${askCentral ? "?" : central + "°"}</text>
        <text x="100" y="42" fill="var(--bad)">${askCentral ? inscr + "°" : "?"}</text>
      </g>
    </svg>`;
  }

  /* ============================================================
     GAME DEFINITIONS (5 GRADE GAMES)
     ============================================================ */
  const GAMES = {
    make10: {
      id: "make10",
      store: makeStore("bagruyot-g-make10-v1"),
      shortTitle: "קפיצה ל-10 ומבנה עשרוני",
      eyebrow: "משחק יסודי · כיתות א'–ב'",
      titleHtml: 'קפיצה <span class="marker">ל-10</span> ומבנה עשרוני!',
      subtitle: "משלימים ל-10 תוך שנייה, מפצחים זוגי ואי-זוגי, ומבינים מה באמת שווה כל ספרה במספר!",
      topicHref: "#math/topic/g1-add10",
      topicLabel: "חזרה לשיעור השלמה ל-10",
      levels: [
        { id: 1, name: "רמה 1 · השלמה ל-10", desc: "פירוק חיבור עד 20 בעזרת תבנית 10 ויזואלית!" },
        { id: 2, name: "רמה 2 · זוגי, אי-זוגי ונעלם", desc: "חוקיות זוגי/אי-זוגי ומציאת מספר חסר." },
        { id: 3, name: "רמה 3 · ערך ספרה וחיבור עד 100", desc: "מבנה עשרוני ו'לזכור 1' במאונך!" }
      ],
      generate(lv) {
        if (lv === 1) {
          const a = randInt(6, 9);
          const b = randInt(11 - a, 9);
          const ans = a + b;
          const need = 10 - a;
          return {
            mode: "numeric",
            kicker: "קפיצה דרך 10",
            svg: tenFrameSvg(a, b),
            prompt: `חשבו בראש בעזרת השלמה ל-$10$:`,
            displayTex: `${a} + ${b} = \\;?`,
            answer: ans,
            mistakes: [
              { value: ans - 1, msg: `קרוב! מ-$${a}$ ל-$10$ צריך $${need}$, ונשארים עוד $${b - need}$ ⇐ $10 + ${b - need} = ${ans}$.` },
              { value: ans + 1, msg: `קרוב ב-$1$! פרקו את $${b}$ ל-$${need} + ${b - need}$.` }
            ],
            hint: `כמה חסר ל-$${a}$ כדי להגיע ל-$10$? בדיוק $${need}$! קחו $${need}$ מתוך $${b}$, ותוסיפו את השארית ל-$10$.`,
            solution: `${a} + ${b} = (${a} + ${need}) + ${b - need} = 10 + ${b - need} = ${ans}`
          };
        }
        if (lv === 2) {
          if (Math.random() < 0.5) {
            const a = randInt(4, 11);
            const ans = randInt(4, 9);
            const sum = a + ans;
            return {
              mode: "numeric",
              kicker: "הקשר ההפוך (חיסור)",
              prompt: `איזה מספר חסר במשוואה?`,
              displayTex: `${a} + \\square = ${sum}`,
              answer: ans,
              mistakes: [{ value: a + sum, msg: `חיברת את $${a}$ ו-$${sum}$! כדי למצוא חלק חסר, <strong>מחסרים</strong> מהשלם: $${sum} - ${a}$.` }],
              hint: `שאלו: כמה צריך לקפוץ מ-$${a}$ כדי להגיע ל-$${sum}$?`,
              solution: `${sum} - ${a} = ${ans}`
            };
          }
          const q = pick([
            { p: "מספר <strong>אי-זוגי</strong> ועוד מספר <strong>אי-זוגי</strong> (למשל $7 + 9$) – התוצאה היא תמיד:", ans: "זוגי!", wrong: ["אי-זוגי", "אי אפשר לדעת"], why: "לכל אי-זוגי יש 'בודד' אחד – ושני הבודדים מתחברים לזוג חדש! לכן תמיד זוגי!" },
            { p: "מספר <strong>זוגי</strong> ועוד מספר <strong>אי-זוגי</strong> (למשל $8 + 5$) – התוצאה היא תמיד:", ans: "אי-זוגי!", wrong: ["זוגי", "תמיד גדולה מ-20"], why: "הבודד מהאי-זוגי נשאר לבד בלי בן זוג ⇐ התוצאה תמיד אי-זוגית!" },
            { p: "המספר <strong>$0$</strong> הוא מספר:", ans: "זוגי! (מתחלק ל-2 בלי שארית)", wrong: ["אי-זוגי", "לא מספר בכלל"], why: "אפס מתחלק שווה בשווה בין שני ילדים ($0$ לכל אחד, בלי שארית!), והוא יושב בין $-1$ ל-$1$ – לכן הוא זוגי!" }
          ]);
          return {
            mode: "mcq",
            kicker: "סוד הזוגות",
            prompt: q.p,
            options: shuffle([{ label: q.ans, ok: true }, ...q.wrong.map((w) => ({ label: w, msg: q.why }))]),
            hint: "נסו דוגמה קטנה בראש (כמו $3 + 5 = 8$ או $2 + 3 = 5$)!",
            solutionText: q.why
          };
        }
        // Level 3: Place value or 2-digit carry addition
        if (Math.random() < 0.5) {
          const h = randInt(1, 7), t = randInt(2, 9), u = randInt(1, 8);
          const num = h * 100 + t * 10 + u;
          const askTens = Math.random() < 0.5;
          const digit = askTens ? t : h;
          const ans = askTens ? t * 10 : h * 100;
          return {
            mode: "numeric",
            kicker: "מבנה עשרוני",
            prompt: `מה הערך האמיתי של הספרה <strong>$${digit}$</strong> בתוך המספר $${num}$?`,
            displayTex: `${num}`,
            answer: ans,
            mistakes: [{ value: digit, msg: `$${digit}$ זו רק הספרה! היא יושבת במקום ה${askTens ? "עשרות" : "מאות"}, ולכן הערך שלה הוא $${ans}$!` }],
            hint: `בדקו באיזה "חדר" יושבת הספרה $${digit}$: אחדות, עשרות או מאות?`,
            solution: `${num} = ${h * 100} + ${t * 10} + ${u} \\implies ${ans}`
          };
        }
        const a = randInt(25, 58), b = randInt(16, 39);
        const ans = a + b;
        return {
          mode: "numeric",
          kicker: "חיבור עם המרה ('לזכור 1')",
          prompt: `חשבו (זכרו: $10$ אחדות הופכות לעשרת אחת!):`,
          displayTex: `${a} + ${b} = \\;?`,
          answer: ans,
          mistakes: [{ value: ans - 10, msg: `שכחת להוסיף את ה-'1' (העשרת החדשה) שנוצרה מחיבור האחדות!` }],
          hint: `חברו עשרות לחוד ואחדות לחוד: $(${Math.floor(a / 10) * 10} + ${Math.floor(b / 10) * 10}) + (${a % 10} + ${b % 10})$.`,
          solution: `${a} + ${b} = ${ans}`
        };
      }
    },

    mult: {
      id: "mult",
      store: makeStore("bagruyot-g-mult-v1"),
      shortTitle: "שובר מלבנים: כפל וסדר פעולות",
      eyebrow: "משחק יסודי · כיתות ג'–ד'",
      titleHtml: 'שובר מלבנים: <span class="marker">כפל, פילוג</span> וסדר פעולות!',
      subtitle: "מפצלים תרגילי כפל למלבנים קלים, עוקפים מלכודות סדר פעולות, ומזהים התחלקות בשנייה!",
      topicHref: "#math/topic/g3-dist",
      topicLabel: "חזרה לשיעור חוק הפילוג",
      levels: [
        { id: 1, name: "רמה 1 · חוק הפילוג (מלבן)", desc: "פיצול כפל קשה לשני מלבנים קלים!" },
        { id: 2, name: "רמה 2 · סדר פעולות חשבון", desc: "כפל/חילוק לפני חיבור/חיסור, וסוגריים קודם לכל!" },
        { id: 3, name: "רמה 3 · סימני התחלקות וראשוניים", desc: "התחלקות ב-$2, 3, 5, 9, 10$ וזיהוי מספרים ראשוניים!" }
      ],
      generate(lv) {
        if (lv === 1) {
          const r = randInt(4, 9);
          const c1 = pick([5, 10]);
          const c2 = randInt(2, 4);
          const total = c1 + c2;
          const ans = r * total;
          return {
            mode: "numeric",
            kicker: "חוק הפילוג בראש",
            svg: splitRectSvg(r, c1, c2),
            prompt: `פצלו את $${r} \\times ${total}$ לשני מלבנים קלים ($${r}\\times ${c1} + ${r}\\times ${c2}$) ומצאו את המכפלה:`,
            displayTex: `${r} \\times ${total} = \\;?`,
            answer: ans,
            mistakes: [{ value: r * c1 + c2, msg: `שכחת לכפול גם את $${c2}$ ב-$${r}$! חוק הפילוג כופל את <em>שני</em> החלקים.` }],
            hint: `חשבו $${r}\\times ${c1} = ${r * c1}$ ועוד $${r}\\times ${c2} = ${r * c2}$.`,
            solution: `${r}\\cdot ${total} = ${r}\\cdot ${c1} + ${r}\\cdot ${c2} = ${r * c1} + ${r * c2} = ${ans}`
          };
        }
        if (lv === 2) {
          const a = randInt(2, 9), b = randInt(2, 6), c = randInt(2, 6);
          if (Math.random() < 0.65) {
            const ans = a + b * c;
            return {
              mode: "numeric",
              kicker: "מלכודת סדר פעולות!",
              prompt: `חשבו בדיוק לפי סדר פעולות חשבון:`,
              displayTex: `${a} + ${b} \\times ${c} = \\;?`,
              answer: ans,
              mistakes: [{ value: (a + b) * c, msg: `חיברת קודם ($${a}+${b}=${a + b}$)! זכרו: <strong>כפל קודם לחיבור</strong>! קודם $${b}\\times ${c} = ${b * c}$, ורק אחר כך $+ ${a}$.` }],
              hint: `עושים קודם את הכפל $${b} \\times ${c}$, ורק בסוף מחברים $${a}$!`,
              solution: `${a} + (${b}\\times ${c}) = ${a} + ${b * c} = ${ans}`
            };
          }
          const ans = (a + b) * c;
          return {
            mode: "numeric",
            kicker: "כוחם של הסוגריים!",
            prompt: `כאן יש סוגריים — חשבו:`,
            displayTex: `(${a} + ${b}) \\times ${c} = \\;?`,
            answer: ans,
            mistakes: [{ value: a + b * c, msg: `התעלמת מהסוגריים! סוגריים תמיד קודמים לכפל: קודם $${a}+${b}=${a + b}$.` }],
            hint: `פותרים קודם את מה שבתוך הסוגריים ($${a}+${b}$), ואז כופלים ב-$${c}$.`,
            solution: `(${a}+${b})\\times ${c} = ${a + b}\\times ${c} = ${ans}`
          };
        }
        // Level 3: Divisibility by 3/9 or primes
        const q = pick([
          { p: "איזה מהמספרים הבאים <strong>מתחלק ב-$3$</strong> בלי שארית? (זכרו את טריק סכום הספרות!)", ok: "417", bad: ["233", "502", "134"], why: "סכום הספרות של $417$ הוא $4+1+7=12$ שמתחלק ב-$3$! בשאר סכום הספרות לא מתחלק ב-$3$." },
          { p: "איזה מהמספרים הבאים <strong>מתחלק ב-$9$</strong> בלי שארית?", ok: "738", bad: ["519", "624", "809"], why: "סכום הספרות של $738$ הוא $7+3+8=18$ (מתחלק ב-$9$!). המספר $519$ נגמר ב-$9$ אבל $5+1+9=15$ לא מתחלק ב-$9$!" },
          { p: "איזה מהמספרים הבאים הוא <strong>מספר ראשוני</strong>?", ok: "17", bad: ["1 (יחידה)", "21", "27"], why: "$17$ מתחלק רק ב-$1$ ובעצמו! ($1$ אינו ראשוני כי יש לו רק מחלק אחד, $21=3\\times 7$, $27=3\\times 9$.)" },
          { p: "מהו המספר ה<strong>זוגי היחיד</strong> שהוא גם ראשוני?", ok: "2", bad: ["0", "4", "אין כזה"], why: "$2$ מתחלק רק ב-$1$ וב-$2$! כל זוגי אחר גדול מ-$2$ מתחלק ב-$2$ ולכן הוא פריק." }
        ]);
        return {
          mode: "mcq",
          kicker: "סימני התחלקות וראשוניים",
          prompt: q.p,
          options: shuffle([{ label: q.ok, ok: true }, ...q.bad.map((x) => ({ label: x, msg: q.why }))]),
          hint: "ל-$3$ ול-$9$ מחברים את הספרות; ראשוני יש לו בדיוק $2$ מחלקים שונים ($1$ ועצמו)!",
          solutionText: q.why
        };
      }
    },

    fractions: {
      id: "fractions",
      store: makeStore("bagruyot-g-frac-v1"),
      shortTitle: "קרב השברים והאחוזים",
      eyebrow: "משחק יסודי · כיתות ד'–ו'",
      titleHtml: 'קרב <span class="marker">השברים</span> והאחוזים!',
      subtitle: "רואים בעיניים איזה שבר גדול יותר, מחברים שברים בלי ליפול במלכודת המכנה, ומפצחים אחוזים!",
      topicHref: "#math/topic/g4-frac-eq",
      topicLabel: "חזרה לשיעור שברים",
      levels: [
        { id: 1, name: "רמה 1 · השוואת שברים", desc: "למה $\\frac{1}{3}$ גדול מ-$\\frac{1}{4}$? כולל סרגלי שברים ויזואליים!" },
        { id: 2, name: "רמה 2 · חיבור וחילוק שברים", desc: "מכנה משותף ו'למה הופכים וכופלים'!" },
        { id: 3, name: "רמה 3 · אחוזים ועשרוניים", desc: "אחוז ממספר, שבר↔אחוז, ומלכודת $+20\\%$ ואז $-20\\%$!" }
      ],
      generate(lv) {
        if (lv === 1) {
          const pairs = [[1, 3, 1, 4], [2, 3, 3, 5], [3, 4, 5, 8], [2, 5, 1, 2], [3, 5, 4, 7]];
          const [n1, d1, n2, d2] = pick(pairs);
          const v1 = n1 / d1, v2 = n2 / d2;
          const big = v1 > v2 ? `\\frac{${n1}}{${d1}}` : `\\frac{${n2}}{${d2}}`;
          const small = v1 > v2 ? `\\frac{${n2}}{${d2}}` : `\\frac{${n1}}{${d1}}`;
          return {
            mode: "mcq",
            kicker: "מי גדול יותר?",
            svg: fracBarsSvg(n1, d1, n2, d2),
            prompt: `הסתכלו על סרגלי השברים: איזה שבר <strong>גדול יותר</strong>?`,
            options: shuffle([
              { tex: big, ok: true },
              { tex: small, msg: `הסתכלו שוב על האורך הצבוע בסרגל! $${big}$ ארוך יותר מ-$${small}$ (מכנה גדול יותר מחלק ליותר חתיכות <em>קטנות</em>!).` },
              { label: "הם שווים בדיוק", msg: `אחד הסרגלים צבוע יותר מהשני — הם לא שווים!` }
            ]),
            hint: "השוו בעיניים את האורך הצבוע של שני הסרגלים (או הביאו למכנה משותף)!",
            solution: `${big} > ${small}`
          };
        }
        if (lv === 2) {
          const items = [
            { expr: "\\frac{1}{2} + \\frac{1}{3}", ok: "\\frac{5}{6}", bad: [{ tex: "\\frac{2}{5}", msg: "המלכודת הקלאסית! אסור לחבר מונה+מונה ומכנה+מכנה ($\\frac{2}{5}$ קטן אפילו מחצי!). מכנה משותף הוא $6$: $\\frac{3}{6}+\\frac{2}{6}=\\frac{5}{6}$." }, { tex: "\\frac{2}{6}", msg: "שכחת להרחיב את המונים! $\\frac{1}{2}=\\frac{3}{6}$ ו-$\\frac{1}{3}=\\frac{2}{6}$." }], hint: "הפכו את שניהם לשישיות: $\\frac{3}{6} + \\frac{2}{6}$." },
            { expr: "\\frac{1}{2} + \\frac{1}{4}", ok: "\\frac{3}{4}", bad: [{ tex: "\\frac{2}{6}", msg: "לא מחברים מכנים! חצי הוא $\\frac{2}{4}$, ועוד $\\frac{1}{4}$ זה $\\frac{3}{4}$." }, { tex: "\\frac{1}{6}", msg: "שני רבעים ועוד רבע אחד = שלושה רבעים!" }], hint: "כמה רבעים יש בחצי? בדיוק $\\frac{2}{4}$!" },
            { expr: "2 \\div \\frac{1}{4}", ok: "8", bad: [{ tex: "\\frac{1}{2}", msg: "כפלת במקום לחלק! השאלה היא: כמה רבעים נכנסים בתוך $2$ שלמים? ב-$1$ יש $4$ רבעים, אז ב-$2$ יש $8$!" }, { tex: "4", msg: "ב-$1$ שלם יש $4$ רבעים — וכאן יש $2$ שלמים!" }], hint: "שאלו בעברית: כמה רבעי פיצה נכנסים ב-$2$ פיצות שלמות?" },
            { expr: "\\frac{3}{4} \\times \\frac{2}{3}", ok: "\\frac{1}{2}", bad: [{ tex: "\\frac{5}{7}", msg: "בכפל שברים <strong>כופלים</strong> מונה במונה ומכנה במכנה: $\\frac{6}{12} = \\frac{1}{2}$!" }, { tex: "\\frac{9}{8}", msg: "הפכת את השבר השני — הופכים רק ב<strong>חילוק</strong>, לא בכפל!" }], hint: "כפלו $3\\cdot 2$ למעלה ו-$4\\cdot 3$ למטה, ואז צמצמו!" }
          ];
          const it = pick(items);
          return {
            mode: "mcq",
            kicker: "פעולות בשברים",
            prompt: `חשבו את התוצאה המדויקת:`,
            displayTex: `${it.expr} = \\;?`,
            options: shuffle([{ tex: it.ok, ok: true }, ...it.bad]),
            hint: it.hint,
            solution: `${it.expr} = ${it.ok}`
          };
        }
        // Level 3: Percentages
        const pct = pick([10, 20, 25, 50]);
        const base = pick([80, 120, 160, 200, 240]);
        const ans = (pct / 100) * base;
        return {
          mode: "numeric",
          kicker: "אחוזים מהירים",
          prompt: `כמה הם <strong>$${pct}\\%$</strong> מתוך $${base}$?`,
          displayTex: `${pct}\\% \\text{ of } ${base} = \\;?`,
          answer: ans,
          mistakes: [{ value: base - ans, msg: `חישבת את מה שנשאר אחרי הורדת $${pct}\\%$, לא את $${pct}\\%$ עצמם!` }],
          hint: `$${pct}\\%$ זה השבר $\\frac{${pct}}{100}$ (${pct === 25 ? "רבע" : pct === 50 ? "חצי" : pct === 20 ? "חמישית" : "עשירית"}) מתוך $${base}$!`,
          solution: `\\frac{${pct}}{100} \\cdot ${base} = ${ans}`
        };
      }
    },

    signed: {
      id: "signed",
      store: makeStore("bagruyot-g-signed-v1"),
      shortTitle: "זירת הסימנים והמאזניים",
      eyebrow: "משחק חטיבה · כיתה ז'",
      titleHtml: 'זירת <span class="marker">הסימנים</span> והמאזניים!',
      subtitle: "שולטים במספרים מכוונים (מינוס כפול מינוס!), כינוס איברים ומשוואות מאזניים בלי לטעות בסימן!",
      topicHref: "#math/topic/g7-neg",
      topicLabel: "חזרה למספרים מכוונים",
      levels: [
        { id: 1, name: "רמה 1 · מספרים מכוונים", desc: "חיסור מספר שלילי ($-(-)$) וכפל שליליים!" },
        { id: 2, name: "רמה 2 · ביטויים וסוגריים", desc: "כינוס איברים ופתיחת מינוס לפני סוגריים!" },
        { id: 3, name: "רמה 3 · משוואות מאזניים", desc: "למה 'העברת אגף' הופכת סימן — מאזניים מאוזנים!" }
      ],
      generate(lv) {
        if (lv === 1) {
          const kind = pick(["subNeg", "mulNeg", "powTrap"]);
          if (kind === "subNeg") {
            const a = randInt(-8, 4), b = randInt(2, 9);
            const ans = a + b;
            return {
              mode: "numeric",
              kicker: "ביטול חוב = רווח!",
              prompt: `חשבו (שימו לב לשני המינוסים הצמודים!):`,
              displayTex: `${a} - (-${b}) = \\;?`,
              answer: ans,
              mistakes: [{ value: a - b, msg: `חיסרת $${b}$ במקום להוסיף! להוריד חוב של $-${b}$ זה להרוויח $+${b}$: $${a} + ${b} = ${ans}$.` }],
              hint: `שני מינוסים צמודים ($-(-${b})$) הופכים לפלוס ($+${b}$)!`,
              solution: `${a} - (-${b}) = ${a} + ${b} = ${ans}`
            };
          }
          if (kind === "mulNeg") {
            const a = randInt(2, 8), b = randInt(2, 7);
            const ans = a * b;
            return {
              mode: "numeric",
              kicker: "מינוס כפול מינוס",
              prompt: `חשבו את המכפלה:`,
              displayTex: `(-${a}) \\cdot (-${b}) = \\;?`,
              answer: ans,
              mistakes: [{ value: -ans, msg: `מינוס כפול מינוס = <strong>פלוס</strong>! היפוך כיוון פעמיים מחזיר לכיוון החיובי ($+${ans}$).` }],
              hint: `שני סימנים זהים בכפל (שניהם מינוס) נותנים תוצאה <strong>חיובית</strong>!`,
              solution: `(-${a})\\cdot (-${b}) = +${ans}`
            };
          }
          const n = pick([2, 3, 4, 5]);
          const withPar = Math.random() < 0.5;
          const ans = withPar ? n * n : -n * n;
          return {
            mode: "numeric",
            kicker: "מלכודת הסוגריים בחזקה!",
            prompt: `שימו לב האם המינוס בתוך הסוגריים או בחוץ! חשבו:`,
            displayTex: withPar ? `(-${n})^2 = \\;?` : `-${n}^2 = \\;?`,
            answer: ans,
            mistakes: [{ value: -ans, msg: withPar ? `המינוס <em>בתוך</em> הסוגריים: $(-${n})\\cdot(-${n}) = +${n * n}$!` : `אין סוגריים! החזקה עובדת רק על $${n}$, והמינוס מחכה בחוץ: $-(${n}^2) = -${n * n}$!` }],
            hint: withPar ? `סוגריים כוללים את המינוס: $(-${n})\\cdot(-${n})$.` : `בלי סוגריים קודם מעלים בריבוע ($${n}^2=${n * n}$) ורק אז שמים את המינוס!`,
            solution: withPar ? `(-${n})^2 = (-${n})(-${n}) = ${ans}` : `-${n}^2 = -(${n * n}) = ${ans}`
          };
        }
        if (lv === 2) {
          const a = randInt(2, 6), b = randInt(2, 7);
          const ans = `${a}x - ${b}`;
          return {
            mode: "mcq",
            kicker: "מינוס לפני סוגריים!",
            prompt: `פתחו סוגריים וכנסו איברים:`,
            displayTex: `${a + 2}x - (2x + ${b})`,
            options: shuffle([
              { tex: ans, ok: true },
              { tex: `${a}x + ${b}`, msg: `המינוס לפני הסוגריים נכנס על <em>כל</em> איבר בפנים! גם $+${b}$ הופך ל-$-${b}$!` },
              { tex: `${a + 4}x - ${b}`, msg: `חיברת $2x$ במקום לחסר $2x$!` },
              { tex: `${a - b}x`, msg: `אסור לכנס $${a}x$ עם המספר החופשי $-${b}$ — אלה לא איברים דומים!` }
            ]),
            hint: `פתחו את המינוס על שני האיברים: $-2x - ${b}$, ואז כנסו את ה-$x$-ים!`,
            solution: `${a + 2}x - 2x - ${b} = ${ans}`
          };
        }
        // Level 3: Balance scale equation ax + b = c
        const a = randInt(2, 5);
        const x = randInt(-4, 7) || 3;
        const b = pick([-8, -5, -3, 4, 6, 9]);
        const rhs = a * x + b;
        const lhsStr = `${a}x ${b >= 0 ? "+ " + b : "- " + Math.abs(b)}`;
        return {
          mode: "numeric",
          kicker: "מאזניים מאוזנים",
          svg: scaleSvg(lhsStr, String(rhs)),
          prompt: `מצאו את $x$ ששומר על המאזניים מאוזנים:`,
          displayTex: `${lhsStr} = ${rhs}`,
          answer: x,
          mistakes: [{ value: (rhs + b) / a, msg: `הוספת/חיסרת באותו סימן במקום בפעולה ההפוכה! כדי לבטל $${b >= 0 ? "+" + b : b}$ עושים $${b >= 0 ? "-" + b : "+" + Math.abs(b)}$ בשני האגפים.` }],
          hint: `בצעו $${b >= 0 ? "-" + b : "+" + Math.abs(b)}$ בשני צידי המאזניים כדי לבודד את $${a}x$, ואז חלקו ב-$${a}$!`,
          solution: `${a}x = ${rhs - b} \\implies x = ${x}`
        };
      }
    },

    geometry: {
      id: "geometry",
      store: makeStore("bagruyot-g-geom-v1"),
      shortTitle: "אתגר הזוויות, פיתגורס והמעגל",
      eyebrow: "משחק גיאומטריה · כיתות ז'–ט'",
      titleHtml: 'אתגר <span class="marker">הגיאומטריה</span> ופיתגורס!',
      subtitle: "זוויות במשולש ($180^\\circ$), משפט פיתגורס (בלי להתבלבל בין יתר לניצב!), וזוויות במעגל!",
      topicHref: "#math/topic/g8-pyth",
      topicLabel: "חזרה למשפט פיתגורס",
      levels: [
        { id: 1, name: "רמה 1 · זוויות במשולש (180°)", desc: "סכום זוויות במשולש ושווה-שוקיים!" },
        { id: 2, name: "רמה 2 · משפט פיתגורס", desc: "מציאת יתר ($+$) מול מציאת ניצב ($-$)!" },
        { id: 3, name: "רמה 3 · זוויות במעגל", desc: "זווית היקפית = חצי מהמרכזית, והיקפית על קוטר = $90^\\circ$!" }
      ],
      generate(lv) {
        if (lv === 1) {
          const a = randInt(32, 78);
          const b = randInt(30, 140 - a);
          const ans = 180 - a - b;
          return {
            mode: "numeric",
            kicker: "סכום זוויות במשולש",
            prompt: `במשולש שתי זוויות הן $${a}^\\circ$ ו-$${b}^\\circ$. מה גודל הזווית השלישית (במעלות)?`,
            displayTex: `\\alpha = ${a}^\\circ,\\quad \\beta = ${b}^\\circ,\\quad \\gamma = \\;?`,
            answer: ans,
            mistakes: [{ value: a + b, msg: `$${a + b}^\\circ$ הוא סכום שתי הזוויות הנתונות — עכשיו חסרו מ-$180^\\circ$!` }],
            hint: `סכום שלוש זוויות בכל משולש הוא תמיד $180^\\circ$.`,
            solution: `180^\\circ - (${a}^\\circ + ${b}^\\circ) = 180^\\circ - ${a + b}^\\circ = ${ans}^\\circ`
          };
        }
        if (lv === 2) {
          const triples = [[3, 4, 5], [6, 8, 10], [5, 12, 13], [8, 15, 17], [9, 12, 15]];
          const [a, b, c] = pick(triples);
          const askHyp = Math.random() < 0.5;
          if (askHyp) {
            return {
              mode: "numeric",
              kicker: "פיתגורס · מציאת היתר",
              svg: pythSvg(String(a), String(b), "c = ?"),
              prompt: `במשולש ישר-זווית הניצבים הם $${a}$ ו-$${b}$. מה אורך ה<strong>יתר</strong> $c$?`,
              displayTex: `a = ${a},\\quad b = ${b} \\implies c = \\;?`,
              answer: c,
              mistakes: [
                { value: a + b, msg: `חיברת את האורכים ($${a}+${b}$)! בפיתגורס מחברים את ה<strong>ריבועים</strong> ומוציאים שורש.` },
                { value: c * c, msg: `$${c * c}$ זה $c^2$! שכחת להוציא שורש ($\\sqrt{${c * c}} = ${c}$).` }
              ],
              hint: `חשבו $\\sqrt{${a}^2 + ${b}^2} = \\sqrt{${a * a} + ${b * b}}$.`,
              solution: `c = \\sqrt{${a}^2 + ${b}^2} = \\sqrt{${c * c}} = ${c}`
            };
          }
          return {
            mode: "numeric",
            kicker: "מלכודת הניצב החסר!",
            svg: pythSvg(String(a), "b = ?", String(c)),
            prompt: `במשולש ישר-זווית ה<strong>יתר</strong> הוא $${c}$ וניצב אחד הוא $${a}$. מה אורך ה<strong>ניצב השני</strong> $b$?`,
            displayTex: `a = ${a},\\quad c = ${c} \\implies b = \\;?`,
            answer: b,
            mistakes: [
              { value: Math.round(Math.hypot(a, c) * 10) / 10, msg: `חיברת ריבועים! אבל $${c}$ הוא ה<strong>יתר</strong> — כשמחפשים ניצב חייבים <strong>לחסר</strong>: $b^2 = c^2 - a^2$!` },
              { value: b * b, msg: `$${b * b}$ זה $b^2$! אל תשכחו להוציא שורש.` }
            ],
            hint: `היתר הוא $${c}$ (הכי ארוך!), לכן מחסרים: $b = \\sqrt{${c}^2 - ${a}^2}$.`,
            solution: `b = \\sqrt{${c}^2 - ${a}^2} = \\sqrt{${c * c} - ${a * a}} = \\sqrt{${b * b}} = ${b}`
          };
        }
        // Level 3: Circle central vs inscribed angle
        const inscr = pick([24, 32, 35, 42, 48, 55, 64]);
        const central = inscr * 2;
        const askCentral = Math.random() < 0.5;
        return {
          mode: "numeric",
          kicker: "זווית היקפית מול מרכזית",
          svg: circleAngleSvg(central, inscr, askCentral),
          prompt: askCentral
            ? `הזווית ה<strong>היקפית</strong> הנשענת על הקשת היא $${inscr}^\\circ$. מה גודל הזווית ה<strong>מרכזית</strong> על אותה קשת?`
            : `הזווית ה<strong>מרכזית</strong> היא $${central}^\\circ$. מה גודל הזווית ה<strong>היקפית</strong> הנשענת על אותה קשת?`,
          displayTex: askCentral ? `\\angle_{\\text{inscr}} = ${inscr}^\\circ \\implies \\angle_{\\text{center}} = \\;?` : `\\angle_{\\text{center}} = ${central}^\\circ \\implies \\angle_{\\text{inscr}} = \\;?`,
          answer: askCentral ? central : inscr,
          mistakes: [{ value: askCentral ? inscr / 2 : central * 2, msg: `הפוך! הזווית ה<strong>מרכזית</strong> תמיד <em>גדולה פי 2</em> מההיקפית (וההיקפית היא <em>חצי</em> מהמרכזית).` }],
          hint: `זווית מרכזית = $2 \\times$ זווית היקפית על אותה קשת!`,
          solution: askCentral ? `2 \\cdot ${inscr}^\\circ = ${central}^\\circ` : `\\frac{${central}^\\circ}{2} = ${inscr}^\\circ`
        };
      }
    }
  };

  /* ---------- Shared renderer for all 5 grade games ---------- */
  function renderGradeGame(root, game) {
    const st = game.store.get();
    let prob = game.generate(st.level);
    let attempts = 0;
    let solvedThis = false;

    function draw() {
      const lv = game.levels.find((x) => x.id === st.level) || game.levels[0];
      root.innerHTML = `
        <nav class="crumbs" aria-label="מיקום באתר">
          <a href="#math">מתמטיקה א'–י'</a>
          <span aria-hidden="true">‹</span>
          <a href="#games">אולם המשחקים</a>
          <span aria-hidden="true">‹</span>
          <span>${game.shortTitle}</span>
        </nav>

        <section class="mistakes-hero">
          <div class="mistakes-hero-copy">
            <div class="eyebrow">${game.eyebrow}</div>
            <h1>${game.titleHtml}</h1>
            <p>${game.subtitle}</p>
          </div>
          <div class="detective-hud">
            <div class="hud-item"><span>דרגה</span><strong>${rankOf(st.solved)}</strong></div>
            <div class="hud-item"><span>פיצוחים</span><strong>${st.solved}</strong></div>
            <div class="hud-item"><span>רצף נוכחי</span><strong>${st.streak}</strong></div>
            <div class="hud-item"><span>ניקוד</span><strong>${st.points}</strong></div>
          </div>
        </section>

        <div class="tri-levels">
          <div class="seg" role="group" aria-label="בחירת רמת קושי">
            ${game.levels.map((x) => `<button type="button" data-glv="${x.id}" aria-pressed="${st.level === x.id}">${x.name}</button>`).join("")}
          </div>
          <a class="btn btn-sm" href="${game.topicHref}">${I()("book")} ${game.topicLabel}</a>
        </div>

        <section class="calc-game-stage">
          <div class="calc-stage-head">
            <span class="tag">${prob.kicker}</span>
            <span class="muted small">${lv.desc}</span>
          </div>

          <p class="calc-prompt">${prob.prompt}</p>
          ${prob.svg ? `<div class="ex-figure">${prob.svg}</div>` : ""}
          ${prob.displayTex ? `<div class="calc-display">$$${prob.displayTex}$$</div>` : ""}

          ${prob.mode === "numeric" ? `
            <form id="gg-form" class="sg-form" autocomplete="off">
              <label class="sg-input-row">
                <span>התשובה שלך:</span>
                <input type="text" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" id="gg-inp" class="num-input ltr" placeholder="-2, 0.5, 1/2" aria-label="תשובה מספרית">
                <button type="submit" class="btn btn-primary">${I()("check")} בדיקה</button>
              </label>
            </form>
          ` : `
            <div class="mcq calc-mcq">
              ${prob.options.map((o, k) => `<button type="button" data-gopt="${k}"><span class="opt-letter">${letters[k]}.</span><span>${o.label ? o.label : `$${o.tex}$`}</span></button>`).join("")}
            </div>
          `}

          <div class="btn-row" style="margin-top:14px">
            <button type="button" class="btn btn-sm" id="gg-hint-btn">${I()("bulb")} רמז</button>
            <button type="button" class="btn btn-sm btn-ghost" id="gg-next-btn">${I()("repeat")} תרגיל חדש</button>
          </div>

          <div class="hint-box" id="gg-hint" hidden><strong>רמז:</strong> ${prob.hint}</div>
          <div class="feedback" id="gg-fb" aria-live="polite"></div>
        </section>
      `;

      PHYS.renderMath(root);

      const fb = root.querySelector("#gg-fb");
      const hintBox = root.querySelector("#gg-hint");

      function onCorrect() {
        if (solvedThis) return;
        solvedThis = true;
        st.solved++;
        st.streak++;
        const pts = Math.max(40, 100 - attempts * 20);
        st.points += pts;
        game.store.save();

        const vals = root.querySelectorAll(".detective-hud strong");
        if (vals.length >= 4) {
          vals[0].textContent = rankOf(st.solved);
          vals[1].textContent = String(st.solved);
          vals[2].textContent = String(st.streak);
          vals[3].textContent = String(st.points);
        }

        const explain = prob.solution ? `$${prob.solution}$` : (prob.solutionText || "כל הכבוד!");
        fb.className = "feedback ok";
        fb.innerHTML = `✓ בול! ${explain} (+${pts} נק׳) <button type="button" class="btn btn-primary btn-sm" id="gg-go-next" style="margin-inline-start:10px">לשאלה הבאה ${I()("arrow-left")}</button>`;
        PHYS.renderMath(fb);
        const go = fb.querySelector("#gg-go-next");
        if (go) go.addEventListener("click", nextProblem);
      }

      function onWrong(msg) {
        attempts++;
        st.streak = 0;
        game.store.save();
        const vals = root.querySelectorAll(".detective-hud strong");
        if (vals[2]) vals[2].textContent = "0";
        fb.className = "feedback no";
        fb.innerHTML = `✗ ${msg}`;
        PHYS.renderMath(fb);
      }

      function nextProblem() {
        prob = game.generate(st.level);
        attempts = 0;
        solvedThis = false;
        draw();
      }

      if (prob.mode === "numeric") {
        const form = root.querySelector("#gg-form");
        const inp = root.querySelector("#gg-inp");
        if (inp && (!window.matchMedia || !window.matchMedia("(pointer: coarse)").matches)) inp.focus();
        form.addEventListener("submit", (e) => {
          e.preventDefault();
          if (solvedThis) { nextProblem(); return; }
          const val = PHYS.parseNumber ? PHYS.parseNumber(inp.value) : Number(inp.value.trim().replace("−", "-").replace(",", "."));
          if (!isFinite(val)) {
            fb.className = "feedback no";
            fb.textContent = "הקלידו מספר או שבר תקין (למשל 5, -3 או 1/2).";
            return;
          }
          if (Math.abs(val - prob.answer) <= 0.05) onCorrect();
          else {
            const hit = (prob.mistakes || []).find((m) => Math.abs(val - m.value) <= 0.15);
            onWrong(hit ? hit.msg : "עוד לא – נסו שוב או לחצו על רמז!");
          }
        });
      } else {
        root.querySelectorAll("[data-gopt]").forEach((btn) => {
          btn.addEventListener("click", () => {
            if (solvedThis) return;
            const opt = prob.options[+btn.dataset.gopt];
            root.querySelectorAll("[data-gopt]").forEach((b) => b.classList.remove("sel-wrong"));
            if (opt.ok) { btn.classList.add("sel-correct"); onCorrect(); }
            else { btn.classList.add("sel-wrong"); onWrong(opt.msg || "לא בדיוק – נסו שוב!"); }
          });
        });
      }

      root.querySelector("#gg-hint-btn").addEventListener("click", () => {
        hintBox.hidden = !hintBox.hidden;
        PHYS.renderMath(hintBox);
      });
      root.querySelector("#gg-next-btn").addEventListener("click", nextProblem);
      root.querySelectorAll("[data-glv]").forEach((b) => {
        b.addEventListener("click", () => {
          st.level = +b.dataset.glv;
          game.store.save();
          nextProblem();
        });
      });
    }

    draw();
  }

  PHYS.gradeGames = {
    list: GAMES,
    has: (id) => Boolean(GAMES[id]),
    render(root, id) {
      const g = GAMES[id];
      if (g) renderGradeGame(root, g);
    },
    summary(id) {
      const g = GAMES[id];
      if (!g) return { solved: 0, points: 0 };
      const s = g.store.get();
      return { solved: s.solved, points: s.points, streak: s.streak };
    },
    resetAll() {
      Object.values(GAMES).forEach((g) => g.store.reset());
    }
  };
})();

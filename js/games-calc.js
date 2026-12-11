/* ============================================================
   Flagship Grade 9–10 Math Games:
     1. Derivatives Marathon (#games/derivatives)
        - Level 1: Powers & polynomials (ax^n + bx + c)
        - Level 2: Parameters (kx^2 trap!) & tangent slope at x0
        - Level 3: Roots, quotients (a/x), extrema f'(x)=0 & inverse slope
     2. Domain Hunter (#games/domains)
        - Level 1: Rational fractions (denominator != 0, numerator trap!)
        - Level 2: Square roots (inside >= 0, negative flip, 1/sqrt > 0)
        - Level 3: Quadratics in denominator, combined & "All x" traps!
        - Live interactive SVG Number Line visualizing the valid domain!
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
      return { level: 1, solved: 0, streak: 0, best: 0, points: 0 };
    }
    let st = load();
    return {
      get: () => st,
      save() { try { localStorage.setItem(key, JSON.stringify(st)); } catch (e) {} },
      reset() {
        st = { level: 1, solved: 0, streak: 0, best: 0, points: 0 };
        try { localStorage.removeItem(key); } catch (e) {}
      }
    };
  }

  function rankOf(n) {
    if (n >= 25) return "מאסטר חדו״א";
    if (n >= 15) return "אלוף אנליזה";
    if (n >= 8) return "חוקר פונקציות";
    if (n >= 3) return "מתקדם";
    return "מתחיל";
  }

  function signTerm(c, body, isFirst) {
    if (c === 0) return "";
    const abs = Math.abs(c);
    const s = c < 0 ? (isFirst ? "-" : " - ") : (isFirst ? "" : " + ");
    if (!body) return s + abs;
    return s + (abs === 1 ? "" : abs) + body;
  }

  /* ============================================================
     GAME 1: DERIVATIVES MARATHON (מרתון נגזרות ומשיקים)
     ============================================================ */
  const derivStore = makeStore("bagruyot-deriv-v1");

  const DERIV_LEVELS = [
    { id: 1, name: "רמה 1 · חזקות ופולינומים", desc: "כלל החזקה $(x^n)' = nx^{n-1}$, נגזרת של $ax$ ושל קבוע ($c'=0$)." },
    { id: 2, name: "רמה 2 · פרמטר $k$ ושיפוע משיק", desc: "מלכודת המבחן האמיתי $(kx^2)' = 2kx$, וחישוב שיפוע המשיק $m = f'(x_0)$!" },
    { id: 3, name: "רמה 3 · שורש, מנה וקיצון!", desc: "נגזרת של $\\sqrt{x}$ ו-$\\frac{a}{x}$, ומציאת נקודות קיצון ($f'(x)=0$)." }
  ];

  function genDerivProblem(level) {
    if (level === 1) {
      const kind = pick(["poly3", "poly2", "constTrap"]);
      if (kind === "poly3") {
        const a = pick([2, 3, 4, 5]);
        const b = pick([-6, -4, -3, 2, 3, 5]);
        const c = pick([-7, -4, 3, 8, 11]);
        const fx = `${a}x^3${signTerm(b, "x", false)}${signTerm(c, "", false)}`;
        const ans = `${3 * a}x^2${signTerm(b, "", false)}`;
        const opts = shuffle([
          { tex: ans, ok: true },
          { tex: `${a}x^2${signTerm(b, "", false)}`, msg: "שכחת לכפול במעריך $3$ כשגזרת את $" + a + "x^3$! הכלל הוא $(ax^n)' = a\\cdot n\\cdot x^{n-1}$." },
          { tex: `${3 * a}x^2${signTerm(b, "", false)}${signTerm(c, "", false)}`, msg: "השארת את המספר הקבוע ($" + c + "$)! נגזרת של מספר קבוע היא תמיד $0$ (קצב השינוי של קבוע הוא אפס)." },
          { tex: `${3 * a}x^3${signTerm(b, "x", false)}`, msg: "שכחת להוריד את החזקה ב-$1$! מ-$x^3$ יורדים ל-$x^2$, ומ-$x$ נשאר רק המקדם." }
        ]);
        return {
          mode: "mcq",
          kicker: "נגזרת פולינום",
          prompt: `מצאו את הנגזרת $f'(x)$ של הפונקציה:`,
          displayTex: `f(x) = ${fx}`,
          options: opts,
          hint: `גזרו איבר-איבר: המעריך $3$ יורד ונכפל ב-$${a}$, ה-$x$ משאיר רק את המקדם שלו, והקבוע $${c}$ הופך ל-$0$.`,
          solution: `f'(x) = ${a}\\cdot 3x^2 ${signTerm(b, "", false)} + 0 = ${ans}`
        };
      }
      if (kind === "poly2") {
        const a = pick([2, 3, 4, -2, -3]);
        const b = pick([3, 5, 7, -4, -6]);
        const c = pick([4, 9, -5]);
        const fx = `${signTerm(a, "x^2", true)}${signTerm(b, "x", false)}${signTerm(c, "", false)}`;
        const ans = `${signTerm(2 * a, "x", true)}${signTerm(b, "", false)}`;
        const opts = shuffle([
          { tex: ans, ok: true },
          { tex: `${signTerm(a, "x", true)}${signTerm(b, "", false)}`, msg: "שכחת להוריד את ה-$2$ ולכפול במקדם! $(" + a + "x^2)' = " + (2 * a) + "x$." },
          { tex: `${signTerm(2 * a, "x", true)}${signTerm(b, "x", false)}`, msg: "נגזרת של $" + b + "x$ היא $" + b + "$ (בלי $x$)! כי $x^1 \\to 1\\cdot x^0 = 1$." },
          { tex: `${signTerm(2 * a, "x^2", true)}${signTerm(b, "", false)}`, msg: "הורדת את ה-$2$ החוצה אבל שכחת להקטין את המעריך ל-$x^1$!" }
        ]);
        return {
          mode: "mcq",
          kicker: "נגזרת ריבועית",
          prompt: `מהי הנגזרת $f'(x)$ של הפונקציה?`,
          displayTex: `f(x) = ${fx}`,
          options: opts,
          hint: `הכפילו את המקדם של $x^2$ ב-$2$ והקטינו את החזקה ב-$1$; מהאיבר הליניארי נשאר רק המקדם, והקבוע נעלם.`,
          solution: `f'(x) = ${ans}`
        };
      }
      // constTrap: x^4 - ax^2 + c
      const a = pick([4, 6, 8, 10]);
      const c = pick([5, 12, -9]);
      const fx = `x^4 - ${a}x^2${signTerm(c, "", false)}`;
      const ans = `4x^3 - ${2 * a}x`;
      const opts = shuffle([
        { tex: ans, ok: true },
        { tex: `4x^3 - ${a}x`, msg: "שכחת להכפיל את $-" + a + "$ במעריך $2$! $(- " + a + "x^2)' = -" + (2 * a) + "x$." },
        { tex: `4x^3 - ${2 * a}x${signTerm(c, "", false)}`, msg: "נגזרת של קבוע ($" + c + "$) היא $0$ — הוא נעלם!" },
        { tex: `x^3 - ${2 * a}x`, msg: "שכחת להוריד את המעריך $4$ לפני $x^3$!" }
      ]);
      return {
        mode: "mcq",
        kicker: "פולינום ממעלה 4",
        prompt: `גזרו את הפונקציה:`,
        displayTex: `f(x) = ${fx}`,
        options: opts,
        hint: `$(x^4)' = 4x^3$, $(-ax^2)' = -2ax$, ונגזרת של קבוע היא $0$.`,
        solution: `f'(x) = ${ans}`
      };
    }

    if (level === 2) {
      const kind = pick(["paramDeriv", "slopeAtPoint", "findK"]);
      if (kind === "paramDeriv") {
        const a = pick([1, 2, 3]);
        const p = pick(["k", "a", "m"]);
        const c = pick([5, -4, 7]);
        const fx = `${a === 1 ? "" : a}x^3 + ${p}x^2${signTerm(c, "", false)}`;
        const ans = `${3 * a}x^2 + 2${p}x`;
        const opts = shuffle([
          { tex: ans, ok: true },
          { tex: `${3 * a}x^2 + ${p}x`, msg: "מלכודת המבחן האמיתי! $" + p + "$ הוא מספר קבוע שמוכפל ב-$x^2$ — לכן המעריך $2$ חייב לרדת: $(" + p + "x^2)' = 2" + p + "x$!" },
          { tex: `${3 * a}x^2 + 2x`, msg: "איבדת את הפרמטר $" + p + "$! מקדם קבוע נשאר בכפל: $(" + p + "x^2)' = 2" + p + "x$." },
          { tex: `${3 * a}x^2 + 2${p}x${signTerm(c, "", false)}`, msg: "המספר החופשי $" + c + "$ הוא קבוע בלי $x$, ולכן נגזרתו $0$!" }
        ]);
        return {
          mode: "mcq",
          kicker: "מלכודת פרמטר (ממבחן אמיתי!)",
          prompt: `האות $${p}$ היא פרמטר (מספר קבוע). מהי הנגזרת $g'(x)$?`,
          displayTex: `g(x) = ${fx}`,
          options: opts,
          hint: `התייחסו אל $${p}$ בדיוק כמו אל המספר $5$: אם $(5x^2)' = 10x$, אז $(${p}x^2)' = 2${p}x$!`,
          solution: `g'(x) = ${ans}`
        };
      }
      if (kind === "slopeAtPoint") {
        const a = pick([1, 2, 3]);
        const b = pick([-5, -3, -2, 2, 4]);
        const x0 = pick([1, 2, 3]);
        const m = 2 * a * x0 + b;
        const fxVal = a * x0 * x0 + b * x0;
        const fx = `${a === 1 ? "" : a}x^2${signTerm(b, "x", false)}`;
        return {
          mode: "numeric",
          kicker: "שיפוע המשיק בנקודה",
          prompt: `מהו <strong>שיפוע המשיק</strong> לגרף הפונקציה בנקודה שבה $x = ${x0}$?`,
          displayTex: `f(x) = ${fx}`,
          answer: m,
          mistakes: [
            { value: fxVal, msg: `הצבת $x=${x0}$ בפונקציה המקורית $f(x)$ במקום בנגזרת $f'(x)$! $f(${x0})=${fxVal}$ הוא שיעור ה-$y$, לא השיפוע.` },
            { value: a * x0 + b, msg: `שכחת את ה-$2$ בגזירת $x^2$! הנגזרת היא $f'(x) = ${2 * a}x${signTerm(b, "", false)}$.` }
          ],
          hint: `שלב 1: גזרו ל-$f'(x) = ${2 * a}x${signTerm(b, "", false)}$. שלב 2: הציבו $x = ${x0}$ בתוך $f'(x)$!`,
          solution: `f'(x) = ${2 * a}x${signTerm(b, "", false)} \\implies m = f'(${x0}) = ${2 * a}\\cdot ${x0}${signTerm(b, "", false)} = ${m}`
        };
      }
      // findK: g(x) = x^3 + kx^2, tangent at x=1 has slope m -> 3 + 2k = m
      const kAns = pick([-3, -2, -1, 2, 3, 4]);
      const m = 3 + 2 * kAns;
      return {
        mode: "numeric",
        kicker: "מציאת פרמטר משיפוע (שאלת מבחן!)",
        prompt: `נתונה הפונקציה $g(x) = x^3 + kx^2$. ידוע ששיפוע המשיק לגרף בנקודה $x = 1$ הוא $m = ${m}$. מהו ערך הפרמטר $k$?`,
        displayTex: `g(x) = x^3 + kx^2,\\qquad g'(1) = ${m}`,
        answer: kAns,
        mistakes: [
          { value: m - 3, msg: `שכחת את ה-$2$ בנגזרת של $kx^2$! הנגזרת היא $3x^2 + 2kx$, לכן $3 + 2k = ${m}$ (לא $3 + k = ${m}$)!` }
        ],
        hint: `גזרו נכון: $g'(x) = 3x^2 + 2kx$. הציבו $x=1$ והשוו ל-$${m}$: $3 + 2k = ${m}$.`,
        solution: `g'(x) = 3x^2 + 2kx \\implies g'(1) = 3 + 2k = ${m} \\implies 2k = ${m - 3} \\implies k = ${kAns}`
      };
    }

    // Level 3: sqrt, 1/x, extrema f'(x)=0
    const kind = pick(["extrema", "sqrtDeriv", "invDeriv"]);
    if (kind === "extrema") {
      const a = pick([1, 2, 3]);
      const r = pick([-4, -3, -2, 2, 3, 4, 5]);
      const b = -2 * a * r;
      const c = pick([3, -7, 10]);
      const fx = `${a === 1 ? "" : a}x^2${signTerm(b, "x", false)}${signTerm(c, "", false)}`;
      return {
        mode: "numeric",
        kicker: "נקודת קיצון (f'(x) = 0)",
        prompt: `באיזה ערך של $x$ נמצאת <strong>נקודת הקיצון</strong> (שיפוע המשיק שווה $0$) של הפרבולה?`,
        displayTex: `f(x) = ${fx}`,
        answer: r,
        mistakes: [
          { value: -r, msg: `הפכת סימן כשפתרת $${2 * a}x ${signTerm(b, "", false)} = 0$!` },
          { value: 2 * r, msg: `שכחת לחלק ב-$2$ (מהנגזרת של $x^2$)!` }
        ],
        hint: `בנקודת קיצון המשיק אופקי ($m = 0$). גזרו והשוו ל-$0$: $${2 * a}x${signTerm(b, "", false)} = 0$.`,
        solution: `f'(x) = ${2 * a}x${signTerm(b, "", false)} = 0 \\implies x = ${r}`
      };
    }
    if (kind === "sqrtDeriv") {
      const k = pick([2, 4, 6, 8]);
      const ans = `\\frac{${k / 2}}{\\sqrt{x}}`;
      const opts = shuffle([
        { tex: ans, ok: true },
        { tex: `\\frac{${k}}{\\sqrt{x}}`, msg: "שכחת את ה-$2$ במכנה! $(\\sqrt{x})' = \\frac{1}{2\\sqrt{x}}$, ולכן $(" + k + "\\sqrt{x})' = \\frac{" + k + "}{2\\sqrt{x}} = \\frac{" + (k / 2) + "}{\\sqrt{x}}$." },
        { tex: `${k / 2}\\sqrt{x}`, msg: "השורש עובר ל<strong>מכנה</strong> (חזקת $-\\frac{1}{2}$), לא נשאר במונה!" },
        { tex: `\\frac{1}{${k}\\sqrt{x}}`, msg: "המקדם $" + k + "$ נשאר במונה, לא יורד למכנה!" }
      ]);
      return {
        mode: "mcq",
        kicker: "נגזרת של שורש",
        prompt: `מהי הנגזרת $f'(x)$ (זכרו: $\\sqrt{x} = x^{\\frac{1}{2}}$)?`,
        displayTex: `f(x) = ${k}\\sqrt{x}`,
        options: opts,
        hint: `$(\\sqrt{x})' = \\frac{1}{2\\sqrt{x}}$. כפלו ב-$${k}$ וצמצמו ב-$2$!`,
        solution: `f'(x) = ${k} \\cdot \\frac{1}{2\\sqrt{x}} = ${ans}`
      };
    }
    // invDeriv: a / x
    const a = pick([3, 4, 5, 7]);
    const ans = `-\\frac{${a}}{x^2}`;
    const opts = shuffle([
      { tex: ans, ok: true },
      { tex: `\\frac{${a}}{x^2}`, msg: "חסר מינוס! כי $\\frac{1}{x} = x^{-1}$, וכשמורידים את $-1$ מקבלים $-\\frac{1}{x^2}$!" },
      { tex: `-\\frac{${a}}{x}`, msg: "החזקה במכנה צריכה לעלות מ-$x^1$ ל-$x^2$ (כי $-1 - 1 = -2$)!" },
      { tex: `${a}`, msg: "זו לא פונקציה קווית $" + a + "x$ — ה-$x$ נמצא במכנה ($x^{-1}$)!" }
    ]);
    return {
      mode: "mcq",
      kicker: "נגזרת של פונקציית מנה (1/x)",
      prompt: `מהי הנגזרת $f'(x)$ (זכרו: $\\frac{1}{x} = x^{-1}$)?`,
      displayTex: `f(x) = \\frac{${a}}{x}`,
      options: opts,
      hint: `כתבו $${a}x^{-1}$ והפעילו את כלל החזקה: המעריך $-1$ יורד, והחזקה יורדת מ-$-1$ ל-$-2$.`,
      solution: `f'(x) = (${a}x^{-1})' = -${a}x^{-2} = ${ans}`
    };
  }

  /* ============================================================
     GAME 2: DOMAIN HUNTER (צייד תחום ההגדרה + ציר מספרים חי!)
     ============================================================ */
  const domainStore = makeStore("bagruyot-domain-v1");

  const DOMAIN_LEVELS = [
    { id: 1, name: "רמה 1 · שברים (מכנה ≠ 0)", desc: "אסור לחלק ב-$0$! מאפסים רק את ה<strong>מכנה</strong> (לא את המונה!)." },
    { id: 2, name: "רמה 2 · שורשים ואי-שוויונות", desc: "מתחת לשורש זוגי חייב להיות $\\ge 0$ (ואם השורש במכנה: רק $> 0$!)." },
    { id: 3, name: "רמה 3 · ריבועיות ומלכודת 'כל x'", desc: "פירוק מכנה ($x^2-a^2$, טרינום) וזיהוי מתי התחום הוא <strong>כל $x$</strong>!" }
  ];

  // Visual Number Line SVG showing the domain once solved (or blank question line before solving)
  // spec: { type: "neq", pts: [3] } | { type: "ray", from: 4, dir: "right"|"left", inclusive: true|false } | { type: "all" }
  function buildDomainSvg(spec, revealed) {
    const W = 380, H = 74, Y = 40;
    const min = -6, max = 6;
    const toX = (v) => 28 + ((v - min) / (max - min)) * (W - 56);

    let ticks = "";
    for (let v = min; v <= max; v++) {
      const x = toX(v);
      ticks += `<line x1="${x}" y1="${Y - 5}" x2="${x}" y2="${Y + 5}" stroke="var(--text-dim)" stroke-width="${v === 0 ? 2 : 1.2}"/>`;
      if (v % 2 === 0 || (revealed && spec.pts && spec.pts.includes(v)) || (revealed && spec.from === v)) {
        ticks += `<text x="${x}" y="${Y + 22}" font-size="11" font-weight="${v === 0 ? 700 : 500}" font-family="JetBrains Mono, monospace" fill="var(--text-dim)" text-anchor="middle">${v}</text>`;
      }
    }

    let overlay = "";
    if (!revealed) {
      overlay = `<text x="${W / 2}" y="16" font-size="12" font-weight="600" font-family="Rubik, sans-serif" fill="var(--text-dim)" text-anchor="middle">ציר המספרים: פתרו כדי לראות אילו ערכי x מותרים!</text>`;
    } else if (spec.type === "all") {
      overlay = `
        <line x1="20" y1="${Y}" x2="${W - 20}" y2="${Y}" stroke="var(--res)" stroke-width="6" stroke-linecap="round" opacity="0.85"/>
        <text x="${W / 2}" y="16" font-size="12" font-weight="700" font-family="Rubik, sans-serif" fill="var(--res)" text-anchor="middle">כל ציר המספרים מותר! (כל x)</text>
      `;
    } else if (spec.type === "neq") {
      overlay = `<line x1="20" y1="${Y}" x2="${W - 20}" y2="${Y}" stroke="var(--res)" stroke-width="6" stroke-linecap="round" opacity="0.85"/>`;
      for (const p of spec.pts) {
        const px = toX(p);
        overlay += `
          <circle cx="${px}" cy="${Y}" r="6.5" fill="var(--card)" stroke="var(--bad)" stroke-width="3"/>
          <text x="${px}" y="17" font-size="11.5" font-weight="700" font-family="JetBrains Mono, monospace" fill="var(--bad)" text-anchor="middle">x ≠ ${p}</text>
        `;
      }
    } else if (spec.type === "ray") {
      const fx = toX(spec.from);
      const xStart = spec.dir === "right" ? fx : 20;
      const xEnd = spec.dir === "right" ? W - 20 : fx;
      const col = "var(--res)";
      const sym = spec.dir === "right" ? (spec.inclusive ? "≥" : ">") : (spec.inclusive ? "≤" : "<");
      overlay = `
        <line x1="${xStart}" y1="${Y}" x2="${xEnd}" y2="${Y}" stroke="${col}" stroke-width="6" stroke-linecap="round" opacity="0.88"/>
        <circle cx="${fx}" cy="${Y}" r="6.5" fill="${spec.inclusive ? col : "var(--card)"}" stroke="${spec.inclusive ? col : "var(--bad)"}" stroke-width="3"/>
        <text x="${fx}" y="17" font-size="12" font-weight="700" font-family="JetBrains Mono, monospace" fill="${spec.inclusive ? col : "var(--bad)"}" text-anchor="middle">x ${sym} ${spec.from}</text>
      `;
    }

    return `<svg class="domain-svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="ציר מספרים לתחום הגדרה">
      <line x1="18" y1="${Y}" x2="${W - 18}" y2="${Y}" stroke="var(--ink)" stroke-width="2"/>
      <polygon points="${W - 14},${Y} ${W - 22},${Y - 4} ${W - 22},${Y + 4}" fill="var(--ink)"/>
      <polygon points="14,${Y} 22,${Y - 4} 22,${Y + 4}" fill="var(--ink)"/>
      ${ticks}
      ${overlay}
    </svg>`;
  }

  function genDomainProblem(level) {
    if (level === 1) {
      const kind = pick(["simpleFrac", "linearFrac", "flipFrac"]);
      if (kind === "simpleFrac") {
        const a = pick([-4, -3, -2, 2, 3, 4, 5]);
        const numC = pick([-5, -2, 1, 4]);
        const den = `x${signTerm(-a, "", false)}`;
        const num = `x${signTerm(-numC, "", false)}`;
        const opts = shuffle([
          { tex: `x \\neq ${a}`, ok: true },
          { tex: `x \\neq ${-a}`, msg: "הפכת סימן! בודקים מתי $" + den + " = 0 \\implies x = " + a + "$." },
          { tex: `x \\neq ${numC}`, msg: "איפסת את ה<strong>מונה</strong>! מותר ש-$0$ יהיה במונה ($\\frac{0}{5}=0$). אסור ש-$0$ יהיה רק ב<strong>מכנה</strong>!" },
          { tex: `x > ${a}`, msg: "אין כאן שורש — מותר שהמכנה יהיה שלילי! אסור לו רק להיות שווה ל-$0$." }
        ]);
        return {
          kicker: "שבר אלגברי",
          prompt: `מהו תחום ההגדרה של הפונקציה?`,
          displayTex: `f(x) = \\frac{${num}}{${den}}`,
          options: opts,
          lineSpec: { type: "neq", pts: [a] },
          hint: `דורשים שהמכנה לא יהיה אפס: $${den} \\neq 0$. המונה לא מגביל את תחום ההגדרה!`,
          solution: `${den} \\neq 0 \\implies x \\neq ${a}`
        };
      }
      if (kind === "linearFrac") {
        const k = pick([2, 3]);
        const root = pick([-3, -2, 2, 3, 4]);
        const b = -k * root;
        const den = `${k}x${signTerm(b, "", false)}`;
        const opts = shuffle([
          { tex: `x \\neq ${root}`, ok: true },
          { tex: `x \\neq ${-b}`, msg: "שכחת לחלק במקדם $" + k + "$! פתרו $" + den + " = 0$." },
          { tex: `x \\neq ${-root}`, msg: "הפכת סימן בהעברת האגף!" },
          { tex: `x \\neq 0`, msg: "אם $x=0$ המכנה הוא $" + b + " \\neq 0$, אז $x=0$ דווקא מותר!" }
        ]);
        return {
          kicker: "מכנה ליניארי",
          prompt: `מצאו את תחום ההגדרה:`,
          displayTex: `f(x) = \\frac{7}{${den}}`,
          options: opts,
          lineSpec: { type: "neq", pts: [root] },
          hint: `פתרו את המשוואה $${den} \\neq 0$.`,
          solution: `${den} \\neq 0 \\implies ${k}x \\neq ${-b} \\implies x \\neq ${root}`
        };
      }
      // flipFrac: (x - a) / (a - x)
      const a = pick([1, 2, 3, 5]);
      const opts = shuffle([
        { tex: `x \\neq ${a}`, ok: true },
        { tex: `x \\neq ${-a}`, msg: "בדקו: $" + a + " - (" + (-a) + ") = " + (2 * a) + " \\neq 0$! המכנה מתאפס ב-$x = " + a + "$." },
        { isText: true, label: "כל $x$ (כי השבר מצטמצם ל-$-1$)", msg: "מלכודת קלאסית! תמיד מוצאים תחום הגדרה <strong>לפני</strong> שמצמצמים! ב-$x=" + a + "$ מקבלים $\\frac{0}{0}$ שאסור!" },
        { tex: `x > ${a}`, msg: "אין שורש — מותר מספרים קטנים מ-$" + a + "$, אסור רק $x = " + a + "$." }
      ]);
      return {
        kicker: "מלכודת הצמצום!",
        prompt: `מהו תחום ההגדרה של הביטוי (שימו לב מתי בודקים תחום הגדרה!)?`,
        displayTex: `f(x) = \\frac{x - ${a}}{${a} - x}`,
        options: opts,
        lineSpec: { type: "neq", pts: [a] },
        hint: `תמיד קובעים תחום הגדרה <strong>לפני צמצום</strong>: דורשים $${a} - x \\neq 0$.`,
        solution: `${a} - x \\neq 0 \\implies x \\neq ${a}`
      };
    }

    if (level === 2) {
      const kind = pick(["sqrtPos", "sqrtNegFlip", "invSqrt"]);
      if (kind === "sqrtPos") {
        const a = pick([-4, -2, 1, 3, 4]);
        const inside = `x${signTerm(-a, "", false)}`;
        const opts = shuffle([
          { tex: `x \\ge ${a}`, ok: true },
          { tex: `x > ${a}`, msg: "מותר שמתחת לשורש במונה יהיה $0$! כי $\\sqrt{0} = 0$. לכן צריך $\\ge$ (כולל שווה)." },
          { tex: `x \\le ${a}`, msg: "כיוון הפוך! אם נציב מספר קטן מ-$" + a + "$ נקבל מינוס מתחת לשורש." },
          { tex: `x \\neq ${a}`, msg: "זה שורש (לא מכנה!) — אסור שיהיה <strong>שלילי</strong> מתחת לשורש, לא רק אפס." }
        ]);
        return {
          kicker: "פונקציית שורש",
          prompt: `מהו תחום ההגדרה של הפונקציה?`,
          displayTex: `f(x) = \\sqrt{${inside}}`,
          options: opts,
          lineSpec: { type: "ray", from: a, dir: "right", inclusive: true },
          hint: `הביטוי מתחת לשורש חייב להיות אי-שלילי: $${inside} \\ge 0$.`,
          solution: `${inside} \\ge 0 \\implies x \\ge ${a}`
        };
      }
      if (kind === "sqrtNegFlip") {
        const k = pick([1, 2]);
        const r = pick([2, 3, 4]);
        const b = k * r;
        const inside = `${b} - ${k === 1 ? "" : k}x`;
        const opts = shuffle([
          { tex: `x \\le ${r}`, ok: true },
          { tex: `x \\ge ${r}`, msg: "מלכודת המינוס באי-שוויון! כשמחלקים ב-$-" + k + "$ (או מעבירים אגף) הסימן מתהפך ל-$x \\le " + r + "$! נסו להציב $x=10$ ותראו שיוצא שורש שלילי." },
          { tex: `x < ${r}`, msg: "מותר $x=" + r + "$ כי $\\sqrt{0} = 0$ (השורש לא במכנה!)." },
          { tex: `x \\le ${-r}`, msg: "בדקו את הסימן: $" + b + " - " + (k === 1 ? "" : k + "\\cdot ") + r + " = 0$." }
        ]);
        return {
          kicker: "שורש עם מינוס (היפוך אי-שוויון!)",
          prompt: `זהירות מהמינוס לפני ה-$x$! מהו תחום ההגדרה?`,
          displayTex: `f(x) = \\sqrt{${inside}}`,
          options: opts,
          lineSpec: { type: "ray", from: r, dir: "left", inclusive: true },
          hint: `דרשו $${inside} \\ge 0 \\implies ${b} \\ge ${k === 1 ? "" : k}x$ (כשמחלקים במינוס, כיוון האי-שוויון מתהפך!).`,
          solution: `${inside} \\ge 0 \\implies ${b} \\ge ${k === 1 ? "" : k}x \\implies x \\le ${r}`
        };
      }
      // invSqrt: 1 / sqrt(x - a) -> strictly > a!
      const a = pick([-3, -1, 2, 3, 5]);
      const inside = `x${signTerm(-a, "", false)}`;
      const opts = shuffle([
        { tex: `x > ${a}`, ok: true },
        { tex: `x \\ge ${a}`, msg: "כמעט! השורש נמצא ב<strong>מכנה</strong> — לכן אסור לו גם להיות $0$! חייבים אי-שוויון חזק: $x > " + a + "$ (עיגול פתוח ○)." },
        { tex: `x \\neq ${a}`, msg: "מלבד $0$, אסור שגם יהיה מספר <strong>שלילי</strong> מתחת לשורש!" },
        { tex: `x < ${a}`, msg: "הפוך! מספר קטן מ-$" + a + "$ ייתן מינוס מתחת לשורש." }
      ]);
      return {
        kicker: "שורש במכנה! (> ולא ≥)",
        prompt: `השורש נמצא במכנה! מהו תחום ההגדרה?`,
        displayTex: `f(x) = \\frac{5}{\\sqrt{${inside}}}`,
        options: opts,
        lineSpec: { type: "ray", from: a, dir: "right", inclusive: false },
        hint: `שני תנאים יחד: גם $\\ge 0$ (שורש) וגם $\\neq 0$ (מכנה) ⇐ נשאר רק <strong>גדול ממש מאפס ($> 0$)</strong>!`,
        solution: `${inside} > 0 \\implies x > ${a}`
      };
    }

    // Level 3: x^2 - a^2, trinomial denom, and "All x" (x^2 + c)
    const kind = pick(["diffSq", "trinomDen", "allXFrac", "allXSqrt"]);
    if (kind === "diffSq") {
      const a = pick([2, 3, 4, 5]);
      const opts = shuffle([
        { tex: `x \\neq ${a},\\; x \\neq -${a}`, ok: true },
        { tex: `x \\neq ${a}`, msg: "שכחת את הפתרון השלילי! גם $(-" + a + ")^2 - " + (a * a) + " = 0$!" },
        { tex: `x \\neq ${a * a}`, msg: "צריך להוציא שורש ל-$" + (a * a) + "$ (פירוק $(x-" + a + ")(x+" + a + ") = 0$)!" },
        { isText: true, label: "כל $x$", msg: "ב-$x = \\pm " + a + "$ המכנה מתאפס!" }
      ]);
      return {
        kicker: "מכנה ריבועי (הפרש ריבועים)",
        prompt: `פרקו את המכנה ומצאו את תחום ההגדרה:`,
        displayTex: `f(x) = \\frac{x + 1}{x^2 - ${a * a}}`,
        options: opts,
        lineSpec: { type: "neq", pts: [-a, a] },
        hint: `פרקו לפי כפל מקוצר: $x^2 - ${a * a} = (x - ${a})(x + ${a}) \\neq 0$.`,
        solution: `x^2 - ${a * a} \\neq 0 \\implies (x-${a})(x+${a}) \\neq 0 \\implies x \\neq \\pm ${a}`
      };
    }
    if (kind === "trinomDen") {
      const pairs = [[2, 3], [1, 4], [-2, 3], [-3, 2], [2, 4]];
      const [r1, r2] = pick(pairs);
      const b = -(r1 + r2);
      const c = r1 * r2;
      const den = `x^2${signTerm(b, "x", false)}${signTerm(c, "", false)}`;
      const opts = shuffle([
        { tex: `x \\neq ${r1},\\; x \\neq ${r2}`, ok: true },
        { tex: `x \\neq ${-r1},\\; x \\neq ${-r2}`, msg: `הפכת סימנים! אם הפירוק הוא $(x${signTerm(-r1, "", false)})(x${signTerm(-r2, "", false)})$, אז השורשים הם $${r1}$ ו-$${r2}$.` },
        { tex: `x \\neq ${c}`, msg: "לא מאפסים רק את המספר החופשי — פרקו את כל הטרינום!" },
        { isText: true, label: "כל $x$", msg: "הטרינום במכנה מתאפס בשתי נקודות!" }
      ]);
      return {
        kicker: "מכנה טרינום",
        prompt: `פרקו את המכנה בטרינום ומצאו את תחום ההגדרה:`,
        displayTex: `f(x) = \\frac{4}{${den}}`,
        options: opts,
        lineSpec: { type: "neq", pts: [r1, r2] },
        hint: `חפשו שני מספרים שמכפלתם $${c}$ וסכומם $${b}$!`,
        solution: `${den} = (x${signTerm(-r1, "", false)})(x${signTerm(-r2, "", false)}) \\neq 0 \\implies x \\neq ${r1},\\; x \\neq ${r2}`
      };
    }
    if (kind === "allXFrac") {
      const c = pick([1, 4, 9, 16]);
      const r = Math.sqrt(c);
      const opts = shuffle([
        { isText: true, label: "כל $x$ (המכנה תמיד חיובי!)", ok: true },
        { tex: `x \\neq ${r},\\; x \\neq -${r}`, msg: "מלכודת ה-$+$! בדקו: $(" + r + ")^2 + " + c + " = " + (2 * c) + " \\neq 0$! ריבוע $x^2$ הוא תמיד $\\ge 0$, ולכן $x^2 + " + c + " \\ge " + c + "$ ואף פעם לא אפס!" },
        { tex: `x \\neq -${c}`, msg: "$x^2$ אף פעם לא שלילי, אז $x^2 + " + c + "$ לא יכול להתאפס!" },
        { tex: `x > 0`, msg: "גם $x$ שלילי מותר — למשל $(-2)^2 + " + c + " = " + (4 + c) + " > 0$!" }
      ]);
      return {
        kicker: "מלכודת ה-'כל x'!",
        prompt: `חשבו לפני שפותרים! מהו תחום ההגדרה?`,
        displayTex: `f(x) = \\frac{3x}{x^2 + ${c}}`,
        options: opts,
        lineSpec: { type: "all" },
        hint: `האם $x^2 + ${c}$ יכול בכלל להיות שווה ל-$0$? זכרו ש-$x^2 \\ge 0$ לכל מספר ממשי!`,
        solution: `x^2 \\ge 0 \\implies x^2 + ${c} \\ge ${c} > 0`
      };
    }
    // allXSqrt: sqrt(x^2 + c)
    const c = pick([1, 4, 9]);
    const opts = shuffle([
      { isText: true, label: "כל $x$ ($x^2+" + c + "$ תמיד חיובי!)", ok: true },
      { tex: `x \\ge 0`, msg: "גם עבור $x$ שלילי (למשל $x=-5$), $(-5)^2 + " + c + " = " + (25 + c) + " > 0$ — מותר להציב כל $x$!" },
      { tex: `x \\ge ${Math.sqrt(c)}`, msg: "ה-$+$ מבטיח שהביטוי תמיד גדול מאפס לכל $x$." },
      { tex: `x \\neq 0`, msg: "ב-$x=0$ מקבלים $\\sqrt{" + c + "} = " + Math.sqrt(c) + "$ — מותר לגמרי!" }
    ]);
    return {
      kicker: "שורש שתמיד חיובי!",
      prompt: `האם יש בכלל ערך של $x$ שגורם לשורש להיות שלילי? מה תחום ההגדרה?`,
      displayTex: `f(x) = \\sqrt{x^2 + ${c}}`,
      options: opts,
      lineSpec: { type: "all" },
      hint: `מכיוון ש-$x^2 \\ge 0$ תמיד, הביטוי $x^2 + ${c}$ הוא תמיד חיובי!`,
      solution: `x^2 + ${c} \\ge ${c} > 0`
    };
  }

  /* ============================================================
     SHARED ENGINE FOR DERIVATIVES & DOMAINS GAMES
     ============================================================ */
  function renderCalcGame(root, cfg) {
    const st = cfg.store.get();
    let prob = cfg.generate(st.level);
    let attempts = 0;
    let solvedThis = false;

    function draw() {
      const lv = cfg.levels.find((x) => x.id === st.level) || cfg.levels[0];
      root.innerHTML = `
        <nav class="crumbs" aria-label="מיקום באתר">
          <a href="#math">מתמטיקה א'–י'</a>
          <span aria-hidden="true">‹</span>
          <a href="#games">אולם המשחקים</a>
          <span aria-hidden="true">‹</span>
          <span>${cfg.shortTitle}</span>
        </nav>

        <section class="mistakes-hero">
          <div class="mistakes-hero-copy">
            <div class="eyebrow">${cfg.eyebrow}</div>
            <h1>${cfg.titleHtml}</h1>
            <p>${cfg.subtitle}</p>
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
            ${cfg.levels.map((x) => `<button type="button" data-clv="${x.id}" aria-pressed="${st.level === x.id}">${x.name}</button>`).join("")}
          </div>
          <a class="btn btn-sm" href="${cfg.topicHref}">${I()("book")} ${cfg.topicLabel}</a>
        </div>

        <section class="calc-game-stage">
          <div class="calc-stage-head">
            <span class="tag">${prob.kicker}</span>
            <span class="muted small">${lv.desc}</span>
          </div>

          <p class="calc-prompt">${prob.prompt}</p>
          <div class="calc-display">$$${prob.displayTex}$$</div>

          ${cfg.hasNumberLine ? `<div class="domain-line-wrap" id="cg-line">${buildDomainSvg(prob.lineSpec, solvedThis)}</div>` : ""}

          ${prob.mode === "numeric" ? `
            <form id="cg-form" class="sg-form" autocomplete="off">
              <label class="sg-input-row">
                <span>התשובה שלך:</span>
                <input type="text" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" id="cg-inp" class="num-input ltr" placeholder="-2, 0.5, 1/2" aria-label="תשובה מספרית">
                <button type="submit" class="btn btn-primary">${I()("check")} בדיקה</button>
              </label>
            </form>
          ` : `
            <div class="mcq calc-mcq">
              ${prob.options.map((o, k) => `<button type="button" data-copt="${k}"><span class="opt-letter">${letters[k]}.</span><span>${o.isText ? o.label : `$${o.tex}$`}</span></button>`).join("")}
            </div>
          `}

          <div class="btn-row" style="margin-top:14px">
            <button type="button" class="btn btn-sm" id="cg-hint-btn">${I()("bulb")} רמז</button>
            <button type="button" class="btn btn-sm btn-ghost" id="cg-next-btn">${I()("repeat")} תרגיל חדש</button>
          </div>

          <div class="hint-box" id="cg-hint" hidden><strong>רמז:</strong> ${prob.hint}</div>
          <div class="feedback" id="cg-fb" aria-live="polite"></div>
        </section>
      `;

      PHYS.renderMath(root);

      const fb = root.querySelector("#cg-fb");
      const hintBox = root.querySelector("#cg-hint");

      function onCorrect() {
        if (solvedThis) return;
        solvedThis = true;
        st.solved++;
        st.streak++;
        if (st.streak > st.best) st.best = st.streak;
        const pts = Math.max(40, 100 - attempts * 20);
        st.points += pts;
        cfg.store.save();

        // Update HUD live
        const vals = root.querySelectorAll(".detective-hud strong");
        if (vals.length >= 4) {
          vals[0].textContent = rankOf(st.solved);
          vals[1].textContent = String(st.solved);
          vals[2].textContent = String(st.streak);
          vals[3].textContent = String(st.points);
        }

        if (cfg.hasNumberLine) {
          const holder = root.querySelector("#cg-line");
          if (holder) holder.innerHTML = buildDomainSvg(prob.lineSpec, true);
        }

        fb.className = "feedback ok";
        fb.innerHTML = `✓ בול! $${prob.solution}$ (+${pts} נק׳) <button type="button" class="btn btn-primary btn-sm" id="cg-go-next" style="margin-inline-start:10px">לשאלה הבאה ${I()("arrow-left")}</button>`;
        PHYS.renderMath(fb);
        const go = fb.querySelector("#cg-go-next");
        if (go) go.addEventListener("click", nextProblem);
      }

      function onWrong(msg) {
        attempts++;
        st.streak = 0;
        cfg.store.save();
        const vals = root.querySelectorAll(".detective-hud strong");
        if (vals[2]) vals[2].textContent = "0";
        fb.className = "feedback no";
        fb.innerHTML = `✗ ${msg}`;
        PHYS.renderMath(fb);
      }

      function nextProblem() {
        prob = cfg.generate(st.level);
        attempts = 0;
        solvedThis = false;
        draw();
      }

      if (prob.mode === "numeric") {
        const form = root.querySelector("#cg-form");
        const inp = root.querySelector("#cg-inp");
        if (inp && (!window.matchMedia || !window.matchMedia("(pointer: coarse)").matches)) inp.focus();
        form.addEventListener("submit", (e) => {
          e.preventDefault();
          if (solvedThis) { nextProblem(); return; }
          const val = PHYS.parseNumber ? PHYS.parseNumber(inp.value) : Number(inp.value.trim().replace("−", "-").replace(",", "."));
          if (!isFinite(val)) {
            fb.className = "feedback no";
            fb.textContent = "הקלידו מספר או שבר תקין (למשל 3, -2 או -1/2).";
            return;
          }
          if (Math.abs(val - prob.answer) <= 0.02) {
            onCorrect();
          } else {
            const hit = (prob.mistakes || []).find((m) => Math.abs(val - m.value) <= 0.05);
            onWrong(hit ? hit.msg : "עוד לא – בדקו את שלבי הגזירה וההצבה, או הציצו ברמז!");
          }
        });
      } else {
        root.querySelectorAll("[data-copt]").forEach((btn) => {
          btn.addEventListener("click", () => {
            if (solvedThis) return;
            const k = +btn.dataset.copt;
            const opt = prob.options[k];
            root.querySelectorAll("[data-copt]").forEach((b) => b.classList.remove("sel-wrong"));
            if (opt.ok) {
              btn.classList.add("sel-correct");
              onCorrect();
            } else {
              btn.classList.add("sel-wrong");
              onWrong(opt.msg || "לא בדיוק – נסו שוב או פתחו רמז.");
            }
          });
        });
      }

      root.querySelector("#cg-hint-btn").addEventListener("click", () => {
        hintBox.hidden = !hintBox.hidden;
        PHYS.renderMath(hintBox);
      });
      root.querySelector("#cg-next-btn").addEventListener("click", nextProblem);
      root.querySelectorAll("[data-clv]").forEach((b) => {
        b.addEventListener("click", () => {
          st.level = +b.dataset.clv;
          cfg.store.save();
          nextProblem();
        });
      });
    }

    draw();
  }

  PHYS.derivativesGame = {
    render(root) {
      renderCalcGame(root, {
        store: derivStore,
        levels: DERIV_LEVELS,
        generate: genDerivProblem,
        shortTitle: "מרתון נגזרות",
        eyebrow: "מיני-משחק חדו״א · כיתה י'",
        titleHtml: 'מרתון <span class="marker">נגזרות</span> ומשיקים!',
        subtitle: "מתרגלים גזירה של חזקות, פרמטר $k$ (מלכודת המבחן האמיתי!), שורשים, מנות ונקודות קיצון – עם זיהוי מיידי של כל טעות נפוצה.",
        topicHref: "#math/topic/g10-calc",
        topicLabel: "חזרה לשיעור נגזרת ומשיק",
        hasNumberLine: false
      });
    },
    summary() { const s = derivStore.get(); return { solved: s.solved, points: s.points, streak: s.streak }; },
    reset() { derivStore.reset(); }
  };

  PHYS.domainsGame = {
    render(root) {
      renderCalcGame(root, {
        store: domainStore,
        levels: DOMAIN_LEVELS,
        generate: genDomainProblem,
        shortTitle: "צייד תחום ההגדרה",
        eyebrow: "מיני-משחק פונקציות · כיתות ט'–י'",
        titleHtml: 'צייד <span class="marker">תחום ההגדרה</span>!',
        subtitle: "מתי אסור לחלק ב-$0$, מתי חייבים $\\ge 0$ ומתי רק $> 0$, ומתי התחום הוא בכלל <strong>כל $x$</strong>? כולל ציר מספרים ויזואלי לכל פתרון!",
        topicHref: "#math/topic/g9-alg-frac",
        topicLabel: "חזרה לשברים ותחום הגדרה",
        hasNumberLine: true
      });
    },
    summary() { const s = domainStore.get(); return { solved: s.solved, points: s.points, streak: s.streak }; },
    reset() { domainStore.reset(); }
  };
})();

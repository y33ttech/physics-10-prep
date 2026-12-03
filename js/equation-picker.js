/* ============================================================
   "Which equation?" picker for constant acceleration.
   The student marks the quantities that appear in the problem
   (given or asked); the picker names the equation that skips the
   one quantity that does not appear.
   ============================================================ */
window.PHYS = window.PHYS || {};

PHYS.createEquationPicker = function (root) {
  const R = String.raw;
  const Q = [
    { k: "dx", tex: R`\Delta x`, name: "העתק" },
    { k: "v0", tex: R`v_0`, name: "מהירות התחלתית" },
    { k: "v", tex: R`v`, name: "מהירות סופית" },
    { k: "a", tex: R`a`, name: "תאוצה" },
    { k: "t", tex: R`t`, name: "זמן" }
  ];
  // equation keyed by the ONE quantity it does not contain
  const EQ = {
    dx: { tex: R`v=v_0+a\,t`, name: "נוסחת מהירות-זמן" },
    v: { tex: R`\Delta x=v_0t+\tfrac12at^2`, name: "נוסחת מקום-זמן" },
    t: { tex: R`v^2=v_0^2+2a\,\Delta x`, name: "הנוסחה ללא זמן" },
    a: { tex: R`\Delta x=\frac{v_0+v}{2}\,t`, name: "נוסחת המהירות הממוצעת" }
  };
  const EXAMPLES = [
    { text: R`מכונית נוסעת ב-$20\text{ m/s}$ ובולמת <u>עד לעצירה</u> בתאוטה של $4\text{ m/s}^2$. מה מרחק הבלימה?`,
      set: ["v0", "v", "a", "dx"], note: R`"עד לעצירה" הוא נתון מוסתר: $v=0$. הזמן לא מופיע בכלל.` },
    { text: R`גוף מתחיל <u>ממנוחה</u> ומאיץ ב-$3\text{ m/s}^2$ במשך $6\text{ s}$. מה מהירותו?`,
      set: ["v0", "a", "t", "v"], note: R`"ממנוחה" הוא נתון מוסתר: $v_0=0$. ההעתק לא מופיע בשאלה.` },
    { text: R`רכב מאיץ מ-$10\text{ m/s}$ ל-$30\text{ m/s}$ תוך $5\text{ s}$. איזה מרחק עבר?`,
      set: ["v0", "v", "t", "dx"], note: R`התאוצה לא נתונה ולא נשאלת – אז בוחרים נוסחה בלי $a$.` }
  ];

  const on = new Set();
  let exampleNote = "";

  root.innerHTML = `
    <h3 style="margin-bottom:4px;display:flex;gap:8px;align-items:center">${PHYS.icon("compass")} איזו נוסחה לבחור?</h3>
    <p style="color:var(--text-dim);margin-bottom:12px">סמנו כל גודל ש<strong>נתון</strong> בשאלה או ש<strong>שואלים</strong> עליו. הגודל שנשאר לא מסומן קובע את הנוסחה.</p>
    <div class="chips" role="group" aria-label="גדלים בשאלה">
      ${Q.map((q) => `<button type="button" class="chip" data-q="${q.k}" aria-pressed="false"><span class="chip-sym">$${q.tex}$</span><span class="chip-name">${q.name}</span></button>`).join("")}
    </div>
    <div class="picker-out" aria-live="polite"></div>
    <div class="picker-examples">
      <span style="color:var(--text-dim);font-size:.9rem">נסו על שאלה אמיתית:</span>
      ${EXAMPLES.map((e, i) => `<button type="button" class="btn btn-sm" data-ex="${i}">דוגמה ${i + 1}</button>`).join("")}
      <button type="button" class="btn btn-sm" data-ex="clear">ניקוי</button>
    </div>
    <div class="picker-example-text"></div>`;

  const out = root.querySelector(".picker-out");
  const exText = root.querySelector(".picker-example-text");

  function render() {
    root.querySelectorAll("[data-q]").forEach((b) => {
      const sel = on.has(b.dataset.q);
      b.setAttribute("aria-pressed", String(sel));
    });
    const n = on.size;
    const missing = Q.filter((q) => !on.has(q.k));
    let html;
    if (n < 3) {
      html = `<div class="callout callout-info">סמנו עוד ${3 - n === 1 ? "גודל אחד" : (3 - n) + " גדלים"}. בכל שאלה כזו יש <strong>3 נתונים</strong> ו<strong>גודל אחד שמחפשים</strong>.</div>`;
    } else if (n === 3) {
      html = `<div class="callout callout-warn"><strong>יש רק 3 גדלים מסומנים.</strong> צריך 3 נתונים <em>ועוד</em> המבוקש. אולי יש נתון מוסתר?
        "ממנוחה" → $v_0=0$ · "עד לעצירה" → $v=0$ · "בולם" → $a$ שלילי · "במהירות קבועה" → $a=0$.</div>`;
    } else if (n === 5) {
      html = `<div class="callout callout-info">כל חמשת הגדלים מעורבים, אז כל נוסחה עובדת. בחרו נוסחה שיש בה <strong>רק נעלם אחד</strong>, ומצאו בעזרתה את השאר.</div>`;
    } else {
      const skip = missing[0];
      if (skip.k === "v0") {
        html = `<div class="callout callout-ok picker-result">
          <div>מהירות התחלתית ($v_0$) לא מופיעה → יש נוסחה ישירה (פחות מוכרת, לא תמיד בדף הנוסחאות):</div>
          <div class="f-tex">$$\\Delta x=v\\,t-\\tfrac12at^2$$</div>
          <div class="muted">אם היא לא בדף שלכם – שני שלבים: מוצאים $v_0$ מ-$v=v_0+at$, ומציבים ב-$\\Delta x=v_0t+\\tfrac12at^2$. (אותה תוצאה.)</div></div>`;
      } else {
        const eq = EQ[skip.k];
        html = `<div class="callout callout-ok picker-result">
          <div>${skip.name} ($${skip.tex}$) לא מופיע → משתמשים ב<strong>${eq.name}</strong>:</div>
          <div class="f-tex">$$${eq.tex}$$</div></div>`;
      }
    }
    out.innerHTML = html;
    exText.innerHTML = exampleNote;
    PHYS.renderMath(out);
    PHYS.renderMath(exText);
  }

  root.querySelectorAll("[data-q]").forEach((b) => b.addEventListener("click", () => {
    const k = b.dataset.q;
    on.has(k) ? on.delete(k) : on.add(k);
    exampleNote = "";
    render();
  }));
  root.querySelectorAll("[data-ex]").forEach((b) => b.addEventListener("click", () => {
    on.clear();
    if (b.dataset.ex === "clear") exampleNote = "";
    else {
      const e = EXAMPLES[+b.dataset.ex];
      e.set.forEach((k) => on.add(k));
      exampleNote = `<div class="example-q"><strong>השאלה:</strong> ${e.text}</div><div class="example-note">${PHYS.icon("bulb")} ${e.note}</div>`;
    }
    render();
  }));

  PHYS.renderMath(root.querySelector(".chips"));
  render();
};

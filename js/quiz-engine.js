/* ============================================================
   Quiz engine: numeric + multiple-choice, hint → full solution.
   Progress is stored via PHYS.progress (see app.js).
   ============================================================ */
window.PHYS = window.PHYS || {};

PHYS.parseNumber = function (raw) {
  if (raw == null) return NaN;
  let s = String(raw).trim().replace(/[−–—]/g, "-").replace(/,/g, ".").replace(/\s+/g, "");
  if (!s) return NaN;
  const frac = s.match(/^(-?\d+(?:\.\d+)?)\/(-?\d+(?:\.\d+)?)$/);
  if (frac) return parseFloat(frac[1]) / parseFloat(frac[2]);
  return /^-?(\d+\.?\d*|\.\d+)(e-?\d+)?$/i.test(s) ? parseFloat(s) : NaN;
};

PHYS.renderQuiz = function (root, moduleId) {
  const all = PHYS.questions.filter((q) => q.module === moduleId);
  const letters = ["א", "ב", "ג", "ד", "ה"];
  let filter = 0;

  root.innerHTML = `
    <div class="quiz-toolbar">
      <div class="seg" role="group" aria-label="סינון לפי רמה">
        <button type="button" data-f="0" aria-pressed="true">הכל</button>
        <button type="button" data-f="1" aria-pressed="false">בסיסי</button>
        <button type="button" data-f="2" aria-pressed="false">בינוני</button>
        <button type="button" data-f="3" aria-pressed="false">אתגר</button>
      </div>
      <div class="quiz-score" data-score></div>
    </div>
    <div class="stack" data-list></div>`;

  const list = root.querySelector("[data-list]");
  const score = root.querySelector("[data-score]");

  function updateScore() {
    const done = all.filter((q) => PHYS.progress.isDone("q:" + q.id)).length;
    score.innerHTML = `ענית נכון על <b>${done}</b> מתוך <b>${all.length}</b>`;
  }

  function card(q, idx) {
    const el = document.createElement("article");
    el.className = "card q-card";
    el.id = "q-" + q.id;
    const done = PHYS.progress.isDone("q:" + q.id);
    if (done) el.classList.add("correct");
    el.innerHTML = `
      <div class="q-head">
        <span>שאלה ${idx + 1}</span>
        <span class="diff diff-${q.difficulty}">${PHYS.difficultyLabel[q.difficulty]}</span>
        ${q.trap ? `<span class="trap" title="שאלה שבודקת טעות נפוצה">⚠ מלכודת: ${q.trap}</span>` : ""}
        ${done ? '<span style="color:var(--res);font-weight:700">✓ נפתרה</span>' : ""}
      </div>
      <div class="q-prompt">${q.prompt}</div>
      ${q.type === "mcq"
        ? `<div class="mcq">${q.options.map((o, i) => `<button type="button" data-opt="${i}"><span class="opt-letter">${letters[i]}.</span><span>${o}</span></button>`).join("")}</div>`
        : `<div class="q-answer">
             <label class="sr-only" for="in-${q.id}">תשובה</label>
             <input class="num-input" id="in-${q.id}" type="text" inputmode="decimal" autocomplete="off" dir="ltr" placeholder="?">
             ${q.unit ? `<span class="unit">${q.unit}</span>` : ""}
             <button type="button" class="btn btn-primary" data-act="check">בדיקה</button>
           </div>`}
      <div class="feedback" aria-live="polite"></div>
      <div class="q-actions">
        <button type="button" class="btn btn-sm" data-act="hint">💡 רמז</button>
        <button type="button" class="btn btn-sm" data-act="solution">📖 הצג פתרון מלא</button>
      </div>
      <div class="hint-box callout callout-warn" hidden></div>
      <div class="solution-box callout callout-ok" hidden></div>`;

    const fb = el.querySelector(".feedback");
    const hintBox = el.querySelector(".hint-box");
    const solBox = el.querySelector(".solution-box");
    const solBtn = el.querySelector('[data-act="solution"]');
    let attempts = 0;
    let solArmed = false;

    function result(ok, msg) {
      attempts++;
      el.classList.toggle("correct", ok);
      el.classList.toggle("wrong", !ok);
      fb.className = "feedback " + (ok ? "ok" : "no");
      fb.innerHTML = msg;
      PHYS.renderMath(fb);
      if (ok) {
        PHYS.progress.mark("q:" + q.id);
        updateScore();
      }
    }

    if (q.type === "mcq") {
      const btns = el.querySelectorAll("[data-opt]");
      btns.forEach((b) => b.addEventListener("click", () => {
        const i = +b.dataset.opt;
        btns.forEach((x) => x.classList.remove("sel-wrong"));
        if (i === q.correctIndex) {
          b.classList.add("sel-correct");
          btns.forEach((x) => (x.disabled = true));
          result(true, "✓ נכון! כל הכבוד.");
        } else {
          b.classList.add("sel-wrong");
          b.disabled = true;
          const why = q.optionNotes && q.optionNotes[i];
          result(false, (why ? `✗ <strong>${letters[i]}.</strong> ${why}` : "✗ לא נכון.") + `<div class="feedback-sub">נסו תשובה אחרת${attempts >= 1 ? ", או היעזרו ברמז" : ""}.</div>`);
        }
      }));
    } else {
      const input = el.querySelector("input");
      const check = () => {
        const val = PHYS.parseNumber(input.value);
        if (isNaN(val)) { fb.className = "feedback no"; fb.textContent = "הקלידו מספר (אפשר עם נקודה עשרונית או מינוס)."; return; }
        const ok = Math.abs(val - q.correctAnswer) <= q.tolerance;
        if (ok) return result(true, `✓ נכון! <span class="ltr">${PHYS.fmtNum(q.correctAnswer)} ${q.unit || ""}</span>`);
        // Targeted feedback for common traps
        let tip = "";
        if (Math.abs(-val - q.correctAnswer) <= q.tolerance && val !== 0) tip = " בדקו את <strong>הסימן</strong> (כיוון).";
        else if (Math.abs(val / 3.6 - q.correctAnswer) <= q.tolerance || Math.abs(val * 3.6 - q.correctAnswer) <= q.tolerance) tip = " נראה כמו בעיית <strong>המרת יחידות</strong> (÷3.6).";
        result(false, "✗ לא מדויק – נסו שוב." + tip);
      };
      el.querySelector('[data-act="check"]').addEventListener("click", check);
      input.addEventListener("keydown", (e) => { if (e.key === "Enter") check(); });
    }

    el.querySelector('[data-act="hint"]').addEventListener("click", () => {
      hintBox.hidden = false;
      hintBox.innerHTML = "<strong>רמז:</strong> " + q.hint +
        `<div class="hint-links">עדיין תקועים? <button type="button" class="link-btn" data-jump="learn">📘 חזרה להסבר</button> · <button type="button" class="link-btn" data-jump="play">🎮 נסו בסימולציה</button></div>`;
      PHYS.renderMath(hintBox);
    });
    solBtn.addEventListener("click", () => {
      if (!solBox.hidden) { solBox.hidden = true; solBtn.textContent = "📖 הצג פתרון מלא"; return; }
      if (attempts === 0 && !PHYS.progress.isDone("q:" + q.id) && !solArmed) {
        solArmed = true;
        solBtn.textContent = "בטוח? כדאי לנסות קודם – לחצו שוב לפתרון";
        return;
      }
      solBox.hidden = false;
      solBox.innerHTML = `<strong>פתרון מלא:</strong><ol>${q.solutionSteps.map((s) => `<li>${s}</li>`).join("")}</ol>` +
        (q.type === "mcq"
          ? `<div class="final-answer">התשובה: ${letters[q.correctIndex]}. ${q.options[q.correctIndex]}</div>`
          : `<div class="final-answer">התשובה: <span class="ltr">${PHYS.fmtNum(q.correctAnswer)} ${q.unit || ""}</span></div>`);
      PHYS.renderMath(solBox);
      solBtn.textContent = "הסתרת הפתרון";
    });
    return el;
  }

  function render() {
    list.innerHTML = "";
    all.forEach((q, i) => { if (!filter || q.difficulty === filter) list.appendChild(card(q, i)); });
    PHYS.renderMath(list);
    updateScore();
  }

  root.querySelectorAll("[data-f]").forEach((b) => b.addEventListener("click", () => {
    filter = +b.dataset.f;
    root.querySelectorAll("[data-f]").forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
    render();
  }));
  render();
};

PHYS.fmtNum = function (n) {
  const s = Number.isInteger(n) ? String(n) : String(+n.toFixed(3));
  return s.replace("-", "−");
};

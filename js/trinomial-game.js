/* ============================================================
   Trinomial Mini-Game (פיצוח טרינום · סכום ומכפלה)
   Route: #trinomial
   Teaches the exact 2-step mental check for x^2 + bx + c:
     1. List factor pairs of c (מכפלה)
     2. Find the pair whose sum is b (סכום)
   Emphasizes the crucial condition: coefficient of x^2 must be 1!
   4 levels: positive (+,+), both negative (-,+), mixed signs (±,-),
   and common-factor extraction a(x^2+bx+c) when a != 1.
   ============================================================ */
window.PHYS = window.PHYS || {};

(function () {
  const PHYS = window.PHYS;
  const I = () => PHYS.icon;
  const KEY = "bagruyot-trinomial-v1";

  function loadState() {
    try {
      const d = JSON.parse(localStorage.getItem(KEY));
      if (d && typeof d.solved === "number") return d;
    } catch (e) {}
    return { solved: 0, streak: 0, bestStreak: 0, points: 0, level: 1 };
  }
  let state = loadState();
  function saveState() {
    try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) {}
  }

  const LEVELS = [
    { id: 1, name: "רמה 1 · חיוביים", desc: "שני המספרים חיוביים (למשל $x^2+5x+6$)" },
    { id: 2, name: "רמה 2 · מינוס באמצע", desc: "מכפלה חיובית וסכום שלילי ⇐ שני שליליים!" },
    { id: 3, name: "רמה 3 · סימנים הפוכים", desc: "מכפלה שלילית ⇐ אחד חיובי ואחד שלילי!" },
    { id: 4, name: "רמה 4 · מקדם ≠ 1", desc: "קודם מוציאים גורם משותף כדי שהמקדם של $x^2$ יהיה $1$!" }
  ];

  // Format signed term nicely for KaTeX
  function fmtTerm(coeff, varPart) {
    if (coeff === 0) return "";
    const sign = coeff > 0 ? " + " : " - ";
    const abs = Math.abs(coeff);
    if (varPart) return sign + (abs === 1 ? "" : abs) + varPart;
    return sign + abs;
  }

  function polyTex(a, b, c) {
    const lead = a === 1 ? "x^2" : `${a}x^2`;
    return lead + fmtTerm(b, "x") + fmtTerm(c, "");
  }

  function factorTex(a, p, q) {
    const br = (n) => (n >= 0 ? `(x + ${n})` : `(x - ${Math.abs(n)})`);
    const prefix = a === 1 ? "" : String(a);
    return p === q ? `${prefix}${br(p)}^2` : `${prefix}${br(p)}${br(q)}`;
  }

  // All integer factor pairs of c (matching sign pattern)
  function factorPairsOf(c, b) {
    const absC = Math.abs(c);
    const pairs = [];
    for (let d = 1; d * d <= absC; d++) {
      if (absC % d !== 0) continue;
      const e = absC / d;
      if (c > 0) {
        if (b >= 0) pairs.push([d, e]);
        else pairs.push([-d, -e]);
      } else {
        pairs.push([d, -e]);
        if (d !== e) pairs.push([-d, e]);
      }
    }
    return pairs;
  }

  const randInt = (lo, hi) => lo + Math.floor(Math.random() * (hi - lo + 1));

  let lastSig = "";
  let firstRoundDone = false;

  function generateProblem(level) {
    // Always kick off Level 1 with the classic x^2 + 5x + 6!
    if (level === 1 && !firstRoundDone) {
      firstRoundDone = true;
      lastSig = "1:2:3";
      return { a: 1, p: 2, q: 3, b: 5, c: 6, level: 1 };
    }
    for (let tries = 0; tries < 40; tries++) {
      let a = 1, p, q;
      if (level === 1) {
        p = randInt(1, 8);
        q = randInt(1, 8);
      } else if (level === 2) {
        p = -randInt(1, 8);
        q = -randInt(1, 8);
      } else if (level === 3) {
        p = randInt(1, 9);
        q = -randInt(1, 9);
        if (p + q === 0) continue; // avoid difference of squares here
      } else {
        a = [2, 3, 4, 5][randInt(0, 3)];
        p = randInt(1, 6) * (Math.random() < 0.35 ? -1 : 1);
        q = randInt(1, 6) * (Math.random() < 0.35 ? -1 : 1);
        if (p + q === 0) continue;
      }
      const b = a * (p + q);
      const c = a * p * q;
      const sig = `${a}:${Math.min(p, q)}:${Math.max(p, q)}`;
      if (sig !== lastSig) {
        lastSig = sig;
        return { a, p, q, b, c, level, innerB: p + q, innerC: p * q };
      }
    }
    return { a: 1, p: 2, q: 3, b: 5, c: 6, level: 1, innerB: 5, innerC: 6 };
  }

  function rankOf(n) {
    if (n >= 20) return "אלוף הטרינום";
    if (n >= 10) return "מפצח מהיר";
    if (n >= 4) return "חוקר מספרים";
    return "מתחיל";
  }

  function renderGame(root) {
    let prob = generateProblem(state.level);
    let attempts = 0;
    let usedHint = false;
    let solvedThis = false;

    function draw() {
      const innerB = prob.a === 1 ? prob.b : prob.b / prob.a;
      const innerC = prob.a === 1 ? prob.c : prob.c / prob.a;
      const pairs = factorPairsOf(innerC, innerB);

      root.innerHTML = `
        <section class="mistakes-hero">
          <div class="mistakes-hero-copy">
            <div class="eyebrow">מיני-משחק אינטואיטיבי · כיתה ט'</div>
            <h1>פיצוח <span class="marker">טרינום!</span></h1>
            <p>מאמנים את המוח לזהות בשתי שניות זוג מספרים שה<strong>מכפלה</strong> שלהם היא האיבר החופשי ($c$) וה<strong>סכום</strong> שלהם הוא המקדם של $x$ ($b$).</p>
          </div>
          <div class="detective-hud">
            <div class="hud-item"><span>דרגה</span><strong>${rankOf(state.solved)}</strong></div>
            <div class="hud-item"><span>פיצוחים</span><strong>${state.solved}</strong></div>
            <div class="hud-item"><span>רצף נוכחי</span><strong>${state.streak}</strong></div>
            <div class="hud-item"><span>ניקוד</span><strong>${state.points}</strong></div>
          </div>
        </section>

        <div class="callout callout-warn tri-rule-banner">
          <strong>חשוב לזכור!</strong> שיטת "סכום ומכפלה" עובדת ישירות <strong>רק כשהמקדם של $x^2$ הוא $1$</strong> (כלומר $x^2 + bx + c$). אם יש מספר לפני $x^2$ (כמו ברמה 4: $2x^2+10x+12$), מוציאים אותו קודם כגורם משותף כדי לקבל $1\\cdot x^2$ בפנים!
        </div>

        <div class="tri-levels">
          <div class="seg" role="group" aria-label="בחירת רמת קושי">
            ${LEVELS.map((lv) => `<button type="button" data-tlv="${lv.id}" aria-pressed="${state.level === lv.id}">${lv.name}</button>`).join("")}
          </div>
          <a class="btn btn-sm" href="#math/topic/g9-factor">${I()("book")} חזרה להסבר כפל מקוצר וטרינום</a>
        </div>

        <section class="tri-stage">
          <div class="tri-level-desc">${LEVELS.find((x) => x.id === state.level).desc}</div>

          <div class="tri-expr">$$${polyTex(prob.a, prob.b, prob.c)}$$</div>

          ${prob.a !== 1 ? `
            <div class="callout callout-info tri-a-step">
              <strong>צעד 0 (מקדם $x^2$ אינו $1$!):</strong> מוציאים גורם משותף $${prob.a}$ החוצה ⇐
              $${prob.a}\\left(${polyTex(1, innerB, innerC)}\\right)$ — עכשיו המקדם של $x^2$ הוא $1$, ואפשר לחפש סכום ומכפלה!
            </div>
          ` : ""}

          <div class="tri-targets">
            <div class="tri-target tt-prod">
              <span>מכפלה ($p \\cdot q$)</span>
              <strong class="ltr">${innerC}</strong>
            </div>
            <div class="tri-target tt-sum">
              <span>סכום ($p + q$)</span>
              <strong class="ltr">${innerB > 0 ? "+" + innerB : innerB}</strong>
            </div>
          </div>

          <form class="tri-form" id="tri-form" autocomplete="off">
            <div class="tri-brackets ltr" aria-label="הזנת שני המספרים">
              ${prob.a !== 1 ? `<span class="tri-lead">${prob.a}</span>` : ""}
              <span class="tri-par">(x +</span>
              <input type="text" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" dir="ltr" id="tri-p" class="tri-inp" placeholder="?" aria-label="מספר ראשון">
              <span class="tri-par">)(x +</span>
              <input type="text" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" dir="ltr" id="tri-q" class="tri-inp" placeholder="?" aria-label="מספר שני">
              <span class="tri-par">)</span>
            </div>
            <p class="muted small" style="margin:6px 0 12px;text-align:center">למספר שלילי הקלידו מינוס (למשל <code>-2</code>). הסדר בין שתי התיבות לא משנה!</p>
            <div class="btn-row" style="justify-content:center">
              <button type="submit" class="btn btn-primary" id="tri-check-btn">${I()("check")} בדיקה</button>
              <button type="button" class="btn btn-sm" id="tri-hint-btn">${I()("bulb")} בדקו זוגות כפל של ${innerC}</button>
              <button type="button" class="btn btn-sm btn-ghost" id="tri-next-btn">${I()("repeat")} תרגיל חדש</button>
            </div>
          </form>

          <div class="feedback" id="tri-fb" aria-live="polite" style="margin-top:14px"></div>

          <div class="tri-pairs-box callout callout-info" id="tri-pairs" hidden>
            <strong>בדיקה קטנה בראש – כל זוגות הכפל של $${innerC}$:</strong>
            <div class="tri-pairs-grid">
              ${pairs.map(([x, y]) => {
                const s = x + y;
                return `<button type="button" class="pair-chip" data-fill="${x},${y}">
                  <span class="ltr">$${x} \\cdot (${y}) = ${innerC}$</span>
                  <span class="pair-sum">סכום: <strong class="ltr">${s}</strong></span>
                </button>`;
              }).join("")}
            </div>
            <p class="small muted" style="margin:8px 0 0">לחצו על הזוג שהסכום שלו שווה בדיוק ל-$${innerB}$ כדי למלא אותו!</p>
          </div>
        </section>
      `;

      PHYS.renderMath(root);

      const pInp = root.querySelector("#tri-p");
      const qInp = root.querySelector("#tri-q");
      const fb = root.querySelector("#tri-fb");
      const pairsBox = root.querySelector("#tri-pairs");
      if (!window.matchMedia || !window.matchMedia("(pointer: coarse)").matches) pInp.focus();

      // Level switcher
      root.querySelectorAll("[data-tlv]").forEach((btn) => {
        btn.addEventListener("click", () => {
          state.level = +btn.dataset.tlv;
          saveState();
          prob = generateProblem(state.level);
          attempts = 0; usedHint = false; solvedThis = false;
          draw();
        });
      });

      // Hint button (shows factor pairs of c!)
      root.querySelector("#tri-hint-btn").addEventListener("click", () => {
        usedHint = true;
        pairsBox.hidden = !pairsBox.hidden;
        PHYS.renderMath(pairsBox);
      });

      // Clicking a factor pair chip fills the inputs
      root.querySelectorAll("[data-fill]").forEach((chip) => {
        chip.addEventListener("click", () => {
          const [x, y] = chip.dataset.fill.split(",");
          pInp.value = x;
          qInp.value = y;
          pInp.focus();
        });
      });

      // Next button
      root.querySelector("#tri-next-btn").addEventListener("click", () => {
        prob = generateProblem(state.level);
        attempts = 0; usedHint = false; solvedThis = false;
        draw();
      });

      // Submit check
      root.querySelector("#tri-form").addEventListener("submit", (e) => {
        e.preventDefault();
        if (solvedThis) {
          prob = generateProblem(state.level);
          attempts = 0; usedHint = false; solvedThis = false;
          draw();
          return;
        }
        const pVal = Number(pInp.value.trim().replace("−", "-"));
        const qVal = Number(qInp.value.trim().replace("−", "-"));
        if (!pInp.value.trim() || !qInp.value.trim() || !Number.isInteger(pVal) || !Number.isInteger(qVal)) {
          fb.className = "feedback no";
          fb.textContent = "הקלידו שני מספרים שלמים (חיוביים או שליליים, למשל 2 ו-3).";
          return;
        }
        const sum = pVal + qVal;
        const prod = pVal * qVal;
        if (sum === innerB && prod === innerC) {
          solvedThis = true;
          const pts = attempts === 0 && !usedHint ? 100 : Math.max(40, 100 - attempts * 20 - (usedHint ? 20 : 0));
          state.solved++;
          state.points += pts;
          state.streak = attempts === 0 ? state.streak + 1 : 1;
          if (state.streak > state.bestStreak) state.bestStreak = state.streak;
          saveState();
          // Update HUD
          const hud = root.querySelectorAll(".detective-hud strong");
          if (hud.length === 4) {
            hud[0].textContent = rankOf(state.solved);
            hud[1].textContent = String(state.solved);
            hud[2].textContent = String(state.streak);
            hud[3].textContent = String(state.points);
          }
          fb.className = "feedback ok";
          fb.innerHTML = `✓ בול! $${pVal}\\cdot(${qVal})=${innerC}$ וגם $${pVal}+(${qVal})=${innerB}$, ולכן: $${polyTex(prob.a, prob.b, prob.c)} = ${factorTex(prob.a, pVal, qVal)}$! (+${pts} נק׳)`;
          root.querySelector("#tri-check-btn").innerHTML = `לתרגיל הבא ${I()("arrow-left")}`;
          PHYS.renderMath(fb);
        } else {
          attempts++;
          state.streak = 0;
          saveState();
          const hud = root.querySelectorAll(".detective-hud strong");
          if (hud.length === 4) hud[2].textContent = "0";
          fb.className = "feedback no";
          if (prod === innerC && sum === -innerB) {
            fb.innerHTML = `✗ קרוב מאוד! המכפלה נכונה ($${innerC}$ ✓), אבל הסכום יצא $${sum}$ במקום $${innerB}$ – <strong>הפכו את הסימנים</strong> של שני המספרים!`;
          } else if (prod === innerC) {
            fb.innerHTML = `✗ המכפלה נכונה ($${pVal}\\cdot(${qVal})=${innerC}$ ✓), אבל הסכום הוא $${sum}$ ולא $${innerB}$! נסו זוג כפל אחר של $${innerC}$.`;
          } else if (sum === innerB) {
            fb.innerHTML = `✗ הסכום נכון ($${pVal}+(${qVal})=${innerB}$ ✓), אבל המכפלה היא $${prod}$ ולא $${innerC}$! התחילו קודם מזוגות הכפל של $${innerC}$.`;
          } else {
            fb.innerHTML = `✗ כאן המכפלה היא $${prod}$ (צריך $${innerC}$) והסכום הוא $${sum}$ (צריך $${innerB}$). טיפ: הציצו ב"זוגות כפל של $${innerC}$"!`;
          }
          PHYS.renderMath(fb);
        }
      });
    }

    draw();
  }

  PHYS.trinomialGame = {
    render: renderGame,
    summary() { return { solved: state.solved, points: state.points, bestStreak: state.bestStreak }; },
    reset() {
      state = { solved: 0, streak: 0, bestStreak: 0, points: 0, level: 1 };
      try { localStorage.removeItem(KEY); } catch (e) {}
    }
  };
})();

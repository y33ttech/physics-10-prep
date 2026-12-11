/* ============================================================
   Slope Finder Mini-Game (משחק מציאת שיפועים · Δy / Δx)
   Route: #slope
   Students read a live coordinate graph with two grid points A & B,
   count Δx (steps right) and Δy (rise/fall), and enter the slope m.
   - 3 progressive levels (positive integers → negative & zero → fractions)
   - Accepts integers, decimals (0.5), AND fractions (1/2, -3/2)!
   - Interactive staircase hint button reveals Δx & Δy arrows on graph
   - Diagnostic feedback catches flipped sign & upside-down fraction (Δx/Δy)!
   ============================================================ */
window.PHYS = window.PHYS || {};

(function () {
  const PHYS = window.PHYS;
  const I = () => PHYS.icon;
  const KEY = "bagruyot-slope-v1";

  const MIN = -5, MAX = 5, SIZE = 310, PAD = 24;
  const STEP = (SIZE - 2 * PAD) / (MAX - MIN);
  const toX = (x) => PAD + (x - MIN) * STEP;
  const toY = (y) => PAD + (MAX - y) * STEP;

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
    if (PHYS.refreshProgress) PHYS.refreshProgress();
  }

  const LEVELS = [
    { id: 1, name: "רמה 1 · קווים עולים", desc: "שיפועים שלמים וחיוביים – ספרו כמה צעדים ימינה וכמה למעלה!" },
    { id: 2, name: "רמה 2 · גם יורדים ו-0", desc: "שימו לב לסימן! עולה (+) · יורד (−) · אופקי (0)" },
    { id: 3, name: "רמה 3 · גם שברים!", desc: "שיפועים כמו $0.5$ או $-\\frac{2}{3}$ – אפשר להקליד שבר (למשל <code>1/2</code>) או עשרוני!" }
  ];

  function gcd(a, b) {
    a = Math.abs(a); b = Math.abs(b);
    while (b) { const t = a % b; a = b; b = t; }
    return a || 1;
  }

  function fracTex(num, den) {
    if (num === 0) return "0";
    const sign = (num < 0) !== (den < 0) ? "-" : "";
    const g = gcd(num, den);
    const n = Math.abs(num) / g, d = Math.abs(den) / g;
    return d === 1 ? sign + n : `${sign}\\frac{${n}}{${d}}`;
  }

  function parseSlopeInput(raw) {
    const s = String(raw || "").trim().replace("−", "-").replace(",", ".").replace(/\s+/g, "");
    if (!s) return null;
    if (s.includes("/")) {
      const parts = s.split("/");
      if (parts.length !== 2) return null;
      const num = Number(parts[0]), den = Number(parts[1]);
      if (!isFinite(num) || !isFinite(den) || den === 0) return null;
      return num / den;
    }
    const v = Number(s);
    return isFinite(v) ? v : null;
  }

  const randOf = (arr) => arr[Math.floor(Math.random() * arr.length)];
  const randInt = (lo, hi) => lo + Math.floor(Math.random() * (hi - lo + 1));

  let lastSig = "";
  function generateProblem(level) {
    for (let tries = 0; tries < 60; tries++) {
      let dx, dy;
      if (level === 1) {
        const m = randOf([1, 2, 3, 4]);
        dx = m >= 3 ? randOf([1, 2]) : randOf([1, 2, 3]);
        dy = m * dx;
      } else if (level === 2) {
        const m = randOf([-3, -2, -1, 0, 1, 2, 3]);
        dx = Math.abs(m) >= 3 ? randOf([1, 2]) : randOf([2, 3, 4]);
        dy = m * dx;
      } else {
        const [n, d] = randOf([[1, 2], [-1, 2], [3, 2], [-3, 2], [1, 3], [-1, 3], [2, 3], [-2, 3], [1, 4], [-1, 4], [3, 4], [-3, 4], [2, 1], [-2, 1]]);
        const mult = d <= 2 ? randOf([1, 2]) : 1;
        dx = d * mult;
        dy = n * mult;
      }
      if (dx > 7 || Math.abs(dy) > 8) continue;
      const x1 = randInt(MIN + 1, MAX - 1 - dx);
      const yMin = Math.max(MIN + 1, MIN + 1 - dy);
      const yMax = Math.min(MAX - 1, MAX - 1 - dy);
      if (yMin > yMax) continue;
      const y1 = randInt(yMin, yMax);
      const x2 = x1 + dx, y2 = y1 + dy;
      const sig = `${x1},${y1}:${x2},${y2}`;
      if (sig !== lastSig) {
        lastSig = sig;
        return { A: { x: x1, y: y1 }, B: { x: x2, y: y2 }, dx, dy, m: dy / dx };
      }
    }
    return { A: { x: -1, y: -1 }, B: { x: 2, y: 5 }, dx: 3, dy: 6, m: 2 };
  }

  function rankOf(n) {
    if (n >= 20) return "אלוף השיפועים";
    if (n >= 10) return "קורא גרפים חד";
    if (n >= 4) return "חוקר קווים";
    return "מתחיל";
  }

  function buildGraphSvg(prob, showStairs) {
    const { A, B, dx, dy, m } = prob;
    let grid = "";
    for (let i = MIN; i <= MAX; i++) {
      const gx = toX(i), gy = toY(i), major = i === 0;
      grid += `<line x1="${gx}" y1="${PAD}" x2="${gx}" y2="${SIZE - PAD}" stroke="${major ? "var(--ink)" : "var(--grid)"}" stroke-width="${major ? 1.8 : 1}"/>`;
      grid += `<line x1="${PAD}" y1="${gy}" x2="${SIZE - PAD}" y2="${gy}" stroke="${major ? "var(--ink)" : "var(--grid)"}" stroke-width="${major ? 1.8 : 1}"/>`;
      if (i !== 0) {
        grid += `<text x="${gx}" y="${toY(0) + 13}" font-size="9.5" font-family="JetBrains Mono, monospace" fill="var(--text-faint)" text-anchor="middle">${i}</text>`;
        grid += `<text x="${toX(0) - 7}" y="${gy + 3.5}" font-size="9.5" font-family="JetBrains Mono, monospace" fill="var(--text-faint)" text-anchor="end">${i}</text>`;
      }
    }
    grid += `<text x="${SIZE - PAD + 8}" y="${toY(0) + 4}" font-size="11.5" font-weight="700" font-family="JetBrains Mono, monospace" fill="var(--ink)">x</text>`;
    grid += `<text x="${toX(0) + 8}" y="${PAD - 6}" font-size="11.5" font-weight="700" font-family="JetBrains Mono, monospace" fill="var(--ink)">y</text>`;

    // Line clipped to grid
    const b = A.y - m * A.x;
    const pts = [];
    for (const x of [MIN, MAX]) {
      const y = m * x + b;
      if (y >= MIN - 1e-6 && y <= MAX + 1e-6) pts.push([x, y]);
    }
    if (Math.abs(m) > 1e-9) {
      for (const y of [MIN, MAX]) {
        const x = (y - b) / m;
        if (x > MIN + 1e-6 && x < MAX - 1e-6) pts.push([x, y]);
      }
    }
    const lineMarkup = pts.length >= 2
      ? `<line x1="${toX(pts[0][0])}" y1="${toY(pts[0][1])}" x2="${toX(pts[1][0])}" y2="${toY(pts[1][1])}" stroke="var(--vecA)" stroke-width="3" stroke-linecap="round"/>`
      : "";

    let stairs = "";
    if (showStairs) {
      const x1 = toX(A.x), y1 = toY(A.y), x2 = toX(B.x), y2 = toY(B.y);
      const yCol = dy >= 0 ? "var(--acc)" : "var(--bad)";
      stairs += `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y1}" stroke="var(--vel)" stroke-width="3" stroke-dasharray="6 4"/>`;
      if (dy !== 0) stairs += `<line x1="${x2}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${yCol}" stroke-width="3" stroke-dasharray="6 4"/>`;
      const dxY = dy >= 0 ? y1 + 15 : y1 - 8;
      stairs += `<text x="${(x1 + x2) / 2}" y="${dxY}" font-size="12" font-weight="700" font-family="JetBrains Mono, monospace" fill="var(--vel)" text-anchor="middle">Δx = +${dx}</text>`;
      if (dy !== 0) {
        const dyX = x2 + (x2 > SIZE - 62 ? -8 : 8);
        const anc = x2 > SIZE - 62 ? "end" : "start";
        stairs += `<text x="${dyX}" y="${(y1 + y2) / 2 + 4}" font-size="12" font-weight="700" font-family="JetBrains Mono, monospace" fill="${yCol}" text-anchor="${anc}">Δy = ${dy > 0 ? "+" + dy : dy}</text>`;
      }
    }

    const pt = (p, name, col) => {
      const px = toX(p.x), py = toY(p.y);
      const ly = py < 38 ? py + 17 : py - 10;
      return `<circle cx="${px}" cy="${py}" r="6" fill="${col}" stroke="var(--card)" stroke-width="2.2"/>
        <text x="${px}" y="${ly}" font-size="11" font-weight="700" font-family="JetBrains Mono, monospace" fill="${col}" text-anchor="middle">${name}(${p.x},${p.y})</text>`;
    };

    return `<svg class="slope-svg" viewBox="0 0 ${SIZE} ${SIZE}" role="img" aria-label="גרף ישר למציאת שיפוע">${grid}${lineMarkup}${stairs}${pt(A, "A", "var(--vecA)")}${pt(B, "B", "var(--vecB)")}</svg>`;
  }

  function renderGame(root) {
    let prob = generateProblem(state.level);
    let showStairs = false;
    let attempts = 0;
    let solvedThis = false;

    function draw() {
      root.innerHTML = `
        <section class="mistakes-hero">
          <div class="mistakes-hero-copy">
            <div class="eyebrow">מיני-משחק ויזואלי · כיתה ח'</div>
            <h1>מציאת <span class="marker">שיפועים!</span></h1>
            <p>הסתכלו על הגרף, בדקו כמה צעדים הולכים ימינה ב-$x$ ($\\Delta x$) וכמה עולים או יורדים בתגובה ב-$y$ ($\\Delta y$), ומצאו את השיפוע $m = \\frac{\\Delta y}{\\Delta x}$!</p>
          </div>
          <div class="detective-hud">
            <div class="hud-item"><span>דרגה</span><strong>${rankOf(state.solved)}</strong></div>
            <div class="hud-item"><span>פיצוחים</span><strong>${state.solved}</strong></div>
            <div class="hud-item"><span>רצף נוכחי</span><strong>${state.streak}</strong></div>
            <div class="hud-item"><span>ניקוד</span><strong>${state.points}</strong></div>
          </div>
        </section>

        <div class="tri-levels">
          <div class="seg" role="group" aria-label="בחירת רמת קושי">
            ${LEVELS.map((lv) => `<button type="button" data-slv="${lv.id}" aria-pressed="${state.level === lv.id}">${lv.name}</button>`).join("")}
          </div>
          <a class="btn btn-sm" href="#math/topic/g8-linear">${I()("book")} חזרה להסבר ולמעבדת השיפוע</a>
        </div>

        <section class="slope-game-stage">
          <div class="slope-game-grid">
            <div class="slope-svg-wrap" id="sg-graph-holder">
              ${buildGraphSvg(prob, showStairs)}
            </div>

            <div class="slope-game-panel">
              <div class="tri-level-desc" style="text-align:start">${LEVELS.find((x) => x.id === state.level).desc}</div>
              <div class="sg-points">
                הישר עובר דרך הנקודות: <strong class="ltr">A(${prob.A.x}, ${prob.A.y})</strong> ו-<strong class="ltr">B(${prob.B.x}, ${prob.B.y})</strong>
              </div>

              <form id="sg-form" class="sg-form" autocomplete="off">
                <label class="sg-input-row">
                  <span>מה השיפוע $m$?</span>
                  <input type="text" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" id="sg-inp" class="num-input ltr" placeholder="2, -1/2, 0.5" aria-label="ערך השיפוע">
                </label>
                <div class="btn-row">
                  <button type="submit" class="btn btn-primary" id="sg-check">${I()("check")} בדיקה</button>
                  <button type="button" class="btn btn-sm" id="sg-hint">${I()("bulb")} הצג מדרגת Δx ו-Δy</button>
                  <button type="button" class="btn btn-sm btn-ghost" id="sg-next">${I()("repeat")} גרף חדש</button>
                </div>
              </form>

              <div class="feedback" id="sg-fb" aria-live="polite"></div>
            </div>
          </div>
        </section>
      `;

      PHYS.renderMath(root);
      const inp = root.querySelector("#sg-inp");
      const fb = root.querySelector("#sg-fb");
      const holder = root.querySelector("#sg-graph-holder");
      if (!window.matchMedia || !window.matchMedia("(pointer: coarse)").matches) inp.focus();

      root.querySelectorAll("[data-slv]").forEach((btn) => {
        btn.addEventListener("click", () => {
          state.level = +btn.dataset.slv;
          saveState();
          prob = generateProblem(state.level);
          showStairs = false; attempts = 0; solvedThis = false;
          draw();
        });
      });

      root.querySelector("#sg-hint").addEventListener("click", () => {
        showStairs = true;
        holder.innerHTML = buildGraphSvg(prob, true);
      });

      root.querySelector("#sg-next").addEventListener("click", () => {
        prob = generateProblem(state.level);
        showStairs = false; attempts = 0; solvedThis = false;
        draw();
      });

      root.querySelector("#sg-form").addEventListener("submit", (e) => {
        e.preventDefault();
        if (solvedThis) {
          prob = generateProblem(state.level);
          showStairs = false; attempts = 0; solvedThis = false;
          draw();
          return;
        }
        const val = parseSlopeInput(inp.value);
        if (val === null) {
          fb.className = "feedback no";
          fb.textContent = "הקלידו מספר או שבר תקין (למשל 2, -1, 0.5 או -2/3).";
          return;
        }
        if (Math.abs(val - prob.m) < 0.015) {
          solvedThis = true;
          holder.innerHTML = buildGraphSvg(prob, true);
          const pts = attempts === 0 && !showStairs ? 100 : Math.max(40, 100 - attempts * 20 - (showStairs ? 20 : 0));
          state.solved++;
          state.points += pts;
          state.streak = attempts === 0 ? state.streak + 1 : 1;
          if (state.streak > state.bestStreak) state.bestStreak = state.streak;
          saveState();
          const hud = root.querySelectorAll(".detective-hud strong");
          if (hud.length === 4) {
            hud[0].textContent = rankOf(state.solved);
            hud[1].textContent = String(state.solved);
            hud[2].textContent = String(state.streak);
            hud[3].textContent = String(state.points);
          }
          fb.className = "feedback ok";
          fb.innerHTML = `✓ בול! הלכנו $${prob.dx}$ ימינה ו-${prob.dy >= 0 ? "עלינו" : "ירדנו"} ב-$${Math.abs(prob.dy)}$: $m = \\frac{${prob.dy}}{${prob.dx}} = ${fracTex(prob.dy, prob.dx)}$! (+${pts} נק׳)`;
          root.querySelector("#sg-check").innerHTML = `לגרף הבא ${I()("arrow-left")}`;
          PHYS.renderMath(fb);
        } else {
          attempts++;
          state.streak = 0;
          saveState();
          const hud = root.querySelectorAll(".detective-hud strong");
          if (hud.length === 4) hud[2].textContent = "0";
          fb.className = "feedback no";
          if (prob.m !== 0 && Math.abs(val + prob.m) < 0.015) {
            fb.innerHTML = `✗ הגודל נכון, אבל <strong>הסימן הפוך!</strong> הקו ${prob.m > 0 ? "עולה" : "יורד"} משמאל לימין ⇐ השיפוע חייב להיות ${prob.m > 0 ? "חיובי (+)" : "שלילי (−)"}!`;
          } else if (prob.dy !== 0 && Math.abs(val - prob.dx / prob.dy) < 0.015) {
            fb.innerHTML = `✗ הפכת את השבר ($\\frac{\\Delta x}{\\Delta y}$)! זכרו: שיפוע הוא תמיד <strong>גובה חלקי רוחב</strong> ($\\frac{\\Delta y}{\\Delta x}$).`;
          } else {
            fb.innerHTML = `✗ עוד לא – נסו ללחוץ על <strong>"הצג מדרגת Δx ו-Δy"</strong> כדי לספור את הצעדים על הגרף!`;
          }
          PHYS.renderMath(fb);
        }
      });
    }

    draw();
  }

  PHYS.slopeGame = {
    render: renderGame,
    summary() { return { solved: state.solved, points: state.points }; },
    reset() {
      state = { solved: 0, streak: 0, bestStreak: 0, points: 0, level: 1 };
      try { localStorage.removeItem(KEY); } catch (e) {}
    }
  };
})();

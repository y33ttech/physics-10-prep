/* ============================================================
   Interactive Slope Explorer (מעבדת שיפוע: Δy חלקי Δx)
   Embedded in Grade 8 Linear Functions (#math/topic/g8-linear).
   Two draggable integer grid points A and B draw:
     - the infinite line through A and B
     - the horizontal Δx step arrow with unit ticks
     - the vertical Δy rise/fall arrow
     - a golden 1-unit step highlight showing "for 1 step right,
       y changes by m"
   ============================================================ */
window.PHYS = window.PHYS || {};

(function () {
  const PHYS = window.PHYS;
  const I = () => PHYS.icon;

  const MIN = -6, MAX = 6;
  const SIZE = 320;
  const PAD = 24;
  const STEP = (SIZE - 2 * PAD) / (MAX - MIN);

  const toX = (x) => PAD + (x - MIN) * STEP;
  const toY = (y) => PAD + (MAX - y) * STEP;
  const fromX = (px) => Math.max(MIN, Math.min(MAX, Math.round((px - PAD) / STEP + MIN)));
  const fromY = (py) => Math.max(MIN, Math.min(MAX, Math.round(MAX - (py - PAD) / STEP)));

  function gcd(a, b) {
    a = Math.abs(a); b = Math.abs(b);
    while (b) { const t = a % b; a = b; b = t; }
    return a || 1;
  }

  function fracTex(num, den) {
    if (den === 0) return "\\text{undefined}";
    if (num === 0) return "0";
    const sign = (num < 0) !== (den < 0) ? "-" : "";
    const g = gcd(num, den);
    const n = Math.abs(num) / g, d = Math.abs(den) / g;
    if (d === 1) return sign + n;
    return `${sign}\\frac{${n}}{${d}}`;
  }

  function fmtNum(n) {
    const r = Math.round(n * 100) / 100;
    return String(r).replace("-", "−");
  }

  function gridSvgMarkup() {
    let lines = "";
    for (let i = MIN; i <= MAX; i++) {
      const gx = toX(i), gy = toY(i);
      const major = i === 0;
      lines += `<line x1="${gx}" y1="${PAD}" x2="${gx}" y2="${SIZE - PAD}" stroke="${major ? "var(--ink)" : "var(--grid)"}" stroke-width="${major ? 1.8 : 1}"/>`;
      lines += `<line x1="${PAD}" y1="${gy}" x2="${SIZE - PAD}" y2="${gy}" stroke="${major ? "var(--ink)" : "var(--grid)"}" stroke-width="${major ? 1.8 : 1}"/>`;
      if (i !== 0 && i % 2 === 0) {
        lines += `<text x="${gx}" y="${toY(0) + 14}" font-size="10" font-family="JetBrains Mono, monospace" fill="var(--text-faint)" text-anchor="middle">${i}</text>`;
        lines += `<text x="${toX(0) - 8}" y="${gy + 3.5}" font-size="10" font-family="JetBrains Mono, monospace" fill="var(--text-faint)" text-anchor="end">${i}</text>`;
      }
    }
    lines += `<text x="${SIZE - PAD + 8}" y="${toY(0) + 4}" font-size="12" font-weight="700" font-family="JetBrains Mono, monospace" fill="var(--ink)">x</text>`;
    lines += `<text x="${toX(0) + 8}" y="${PAD - 6}" font-size="12" font-weight="700" font-family="JetBrains Mono, monospace" fill="var(--ink)">y</text>`;
    return lines;
  }

  PHYS.createSlopeLab = function (root) {
    let A = { x: -2, y: -1 };
    let B = { x: 1, y: 5 };

    root.innerHTML = `
      <div class="slope-lab">
        <div class="shape-lab-head">
          <div>
            <div class="eyebrow">${I()("chart")} מעבדה אינטראקטיבית · גררו את הנקודות A ו-B!</div>
            <h3>לראות בעיניים: כמה צעדים ב-x וכמה עלייה/ירידה ב-y</h3>
          </div>
          <div class="btn-row">
            <button type="button" class="btn btn-sm" data-sp="up">עולה (+2)</button>
            <button type="button" class="btn btn-sm" data-sp="down">יורד (−2)</button>
            <button type="button" class="btn btn-sm" data-sp="half">מתון (+0.5)</button>
            <button type="button" class="btn btn-sm" data-sp="flat">אופקי (0)</button>
            <button type="button" class="btn btn-sm" data-sp="vert">אנכי</button>
          </div>
        </div>

        <div class="slope-lab-body">
          <div class="slope-svg-wrap">
            <svg class="slope-svg" viewBox="0 0 ${SIZE} ${SIZE}" role="img" aria-label="גרף אינטראקטיבי של שיפוע הישר בין A ל-B">
              <defs>
                <marker id="sl-arr-x" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="var(--vel)"/></marker>
                <marker id="sl-arr-y" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="var(--acc)"/></marker>
                <marker id="sl-arr-dn" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="var(--bad)"/></marker>
              </defs>
              <g class="sl-grid">${gridSvgMarkup()}</g>
              <g data-sl-dynamic></g>
            </svg>
            <div class="shape-drag-hint">גררו את הנקודה הכחולה (A) או הוורודה (B) על המשבצות</div>
          </div>

          <div class="slope-info">
            <div class="slope-metrics">
              <div class="sm-box sm-dx">
                <span>צעדים ברוחב ($\\Delta x$)</span>
                <strong class="ltr" data-sl-dx></strong>
              </div>
              <div class="sm-box sm-dy">
                <span>שינוי בגובה ($\\Delta y$)</span>
                <strong class="ltr" data-sl-dy></strong>
              </div>
              <div class="sm-box sm-m">
                <span>השיפוע ($m = \\frac{\\Delta y}{\\Delta x}$)</span>
                <strong class="ltr" data-sl-m></strong>
              </div>
            </div>

            <div class="slope-formula-box" data-sl-formula></div>
            <div class="callout callout-info slope-meaning" data-sl-meaning></div>

            <div class="slope-cta">
              <a class="btn btn-primary btn-sm" href="#slope">${I()("target")} מוכנים? שחקו במשחק מציאת שיפועים! ${I()("arrow-left")}</a>
            </div>
          </div>
        </div>
      </div>
    `;

    const svg = root.querySelector(".slope-svg");
    const dyn = root.querySelector("[data-sl-dynamic]");
    const elDx = root.querySelector("[data-sl-dx]");
    const elDy = root.querySelector("[data-sl-dy]");
    const elM = root.querySelector("[data-sl-m]");
    const elFormula = root.querySelector("[data-sl-formula]");
    const elMeaning = root.querySelector("[data-sl-meaning]");

    function render() {
      // Order left-to-right for visual staircase clarity (P1 = left, P2 = right)
      const left = A.x <= B.x ? A : B;
      const right = A.x <= B.x ? B : A;
      const dx = right.x - left.x;
      const dy = right.y - left.y;

      let out = "";

      // 1. Infinite line through A and B (clipped to grid bounds)
      if (dx === 0 && dy === 0) {
        // Same point
      } else if (dx === 0) {
        out += `<line x1="${toX(left.x)}" y1="${PAD}" x2="${toX(left.x)}" y2="${SIZE - PAD}" stroke="var(--ink)" stroke-width="2.8"/>`;
      } else {
        const m = dy / dx;
        const b = left.y - m * left.x;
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
        if (pts.length >= 2) {
          out += `<line x1="${toX(pts[0][0])}" y1="${toY(pts[0][1])}" x2="${toX(pts[1][0])}" y2="${toY(pts[1][1])}" stroke="var(--ink)" stroke-width="2.6" stroke-linecap="round"/>`;
        }
      }

      // 2. Staircase triangle (Δx horizontal, Δy vertical) + unit step highlight!
      if (dx > 0) {
        const x1 = toX(left.x), y1 = toY(left.y);
        const x2 = toX(right.x), y2 = toY(right.y);
        const yCol = dy >= 0 ? "var(--acc)" : "var(--bad)";
        const yMark = dy >= 0 ? "url(#sl-arr-y)" : "url(#sl-arr-dn)";

        // Highlight the unit step (1 right, m up/down) in golden yellow if it fits cleanly
        const m = dy / dx;
        if (left.x + 1 <= MAX && left.y + m >= MIN && left.y + m <= MAX && dx > 1) {
          const ux1 = x1, uy1 = y1, ux2 = toX(left.x + 1), uy2 = toY(left.y + m);
          out += `<polyline points="${ux1},${uy1} ${ux2},${uy1} ${ux2},${uy2}" fill="none" stroke="var(--marker)" stroke-width="5" opacity="0.85" stroke-linejoin="round"/>`;
        }

        // Horizontal Δx arrow
        out += `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y1}" stroke="var(--vel)" stroke-width="3" marker-end="url(#sl-arr-x)"/>`;
        // Unit step ticks along Δx
        for (let step = 1; step < dx; step++) {
          const tx = toX(left.x + step);
          out += `<line x1="${tx}" y1="${y1 - 4}" x2="${tx}" y2="${y1 + 4}" stroke="var(--vel)" stroke-width="2"/>`;
        }
        const dxLabelY = dy >= 0 ? y1 + 16 : y1 - 8;
        out += `<text x="${(x1 + x2) / 2}" y="${dxLabelY}" font-size="12" font-weight="700" font-family="JetBrains Mono, monospace" fill="var(--vel)" text-anchor="middle">Δx = +${dx}</text>`;

        // Vertical Δy arrow
        if (dy !== 0) {
          out += `<line x1="${x2}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${yCol}" stroke-width="3" marker-end="${yMark}"/>`;
          const dyLabelX = x2 + (x2 > SIZE - 62 ? -8 : 8);
          const dyAnchor = x2 > SIZE - 62 ? "end" : "start";
          out += `<text x="${dyLabelX}" y="${(y1 + y2) / 2 + 4}" font-size="12" font-weight="700" font-family="JetBrains Mono, monospace" fill="${yCol}" text-anchor="${dyAnchor}">Δy = ${dy > 0 ? "+" + dy : dy}</text>`;
        }
      }

      // 3. Draggable Points A (blue) and B (pink)
      const drawPt = (pt, label, color, key) => {
        const px = toX(pt.x), py = toY(pt.y);
        const ly = py < 40 ? py + 18 : py - 11;
        return `<g class="sl-pt" data-drag="${key}" style="cursor:grab">
          <circle cx="${px}" cy="${py}" r="14" fill="transparent"/>
          <circle cx="${px}" cy="${py}" r="7.5" fill="${color}" stroke="var(--card)" stroke-width="2.4"/>
          <text x="${px}" y="${ly}" font-size="11.5" font-weight="700" font-family="JetBrains Mono, monospace" fill="${color}" text-anchor="middle">${label}(${pt.x},${pt.y})</text>
        </g>`;
      };
      out += drawPt(A, "A", "var(--vecA)", "A");
      out += drawPt(B, "B", "var(--vecB)", "B");
      dyn.innerHTML = out;

      // Update numeric readouts & intuitive explanation
      elDx.textContent = dx === 0 ? "0" : `+${dx}`;
      elDy.textContent = dy > 0 ? `+${dy}` : String(dy).replace("-", "−");

      if (dx === 0 && dy === 0) {
        elM.textContent = "—";
        elFormula.innerHTML = "גררו אחת מהנקודות כך שיהיו שתי נקודות שונות.";
        elMeaning.innerHTML = "צריך לפחות <strong>שתי נקודות שונות</strong> כדי להגדיר קו ישר ושיפוע.";
      } else if (dx === 0) {
        elM.textContent = "לא מוגדר";
        elFormula.innerHTML = `$m = \\dfrac{${dy}}{0}$ — אי אפשר לחלק ב-$0$! (משוואת הישר: $x = ${left.x}$)`;
        elMeaning.innerHTML = `<strong>קו אנכי:</strong> הלכנו $0$ צעדים ב-$x$ – אי אפשר לחלק באפס, ולכן לקו אנכי אין שיפוע מוגדר.`;
      } else {
        const m = dy / dx;
        const mTex = fracTex(dy, dx);
        const b = left.y - m * left.x;
        const bNum = Math.round(b * 100) / 100;
        const bSign = bNum > 0 ? ` + ${bNum}` : bNum < 0 ? ` - ${Math.abs(bNum)}` : "";
        const eqTex = m === 0 ? `y = ${bNum}` : `y = ${m === 1 ? "" : m === -1 ? "-" : mTex}x${bSign}`;

        elM.textContent = fmtNum(m);
        const par = (n) => (n < 0 ? `(${n})` : `${n}`);
        elFormula.innerHTML = `$$m = \\frac{y_2 - y_1}{x_2 - x_1} = \\frac{${right.y} - ${par(left.y)}}{${right.x} - ${par(left.x)}} = \\frac{${dy}}{${dx}} = ${mTex} \\qquad\\Big|\\qquad ${eqTex}$$`;

        if (dy === 0) {
          elMeaning.innerHTML = `<strong>קו אופקי ($m=0$):</strong> הלכנו $${dx}$ צעדים ימינה ב-$x$, והגובה $y$ <strong>לא השתנה בכלל</strong> ($\\Delta y = 0$).`;
        } else if (dy > 0) {
          elMeaning.innerHTML = `הלכנו <strong>$${dx}$ צעדים ימינה</strong> ב-$x$, ובתגובה <strong>עלינו ב-$${dy}$</strong> בציר $y$. לכן על <strong>כל צעד אחד ($1$) ב-$x$</strong>, הקו עולה ב-<strong>$${mTex}$</strong>${dx > 1 ? " (ראו את המדרגה הצהובה!)" : ""}!`;
        } else {
          elMeaning.innerHTML = `הלכנו <strong>$${dx}$ צעדים ימינה</strong> ב-$x$, ובתגובה <strong>ירדנו ב-$${Math.abs(dy)}$</strong> בציר $y$. לכן על <strong>כל צעד אחד ($1$) ב-$x$</strong>, הקו יורד ב-<strong>$${fracTex(Math.abs(dy), dx)}$</strong> (שיפוע שלילי: $${mTex}$)!`;
        }
      }
      PHYS.renderMath(elFormula);
      PHYS.renderMath(elMeaning);
    }

    // Presets
    const PRESETS = {
      up: [{ x: -2, y: -1 }, { x: 1, y: 5 }],
      down: [{ x: -1, y: 4 }, { x: 2, y: -2 }],
      half: [{ x: -4, y: -1 }, { x: 2, y: 2 }],
      flat: [{ x: -3, y: 2 }, { x: 3, y: 2 }],
      vert: [{ x: 2, y: -3 }, { x: 2, y: 4 }]
    };
    root.querySelectorAll("[data-sp]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const p = PRESETS[btn.dataset.sp];
        if (!p) return;
        A = { ...p[0] }; B = { ...p[1] };
        render();
      });
    });

    // Pointer dragging for A and B
    let activeKey = null;
    function ptCoords(e) {
      const r = svg.getBoundingClientRect();
      const px = ((e.clientX - r.left) / r.width) * SIZE;
      const py = ((e.clientY - r.top) / r.height) * SIZE;
      return { x: fromX(px), y: fromY(py) };
    }
    svg.addEventListener("pointerdown", (e) => {
      const hit = e.target.closest("[data-drag]");
      if (hit) {
        activeKey = hit.dataset.drag;
      } else {
        // Grab whichever point is closer
        const c = ptCoords(e);
        const dA = Math.hypot(c.x - A.x, c.y - A.y);
        const dB = Math.hypot(c.x - B.x, c.y - B.y);
        if (Math.min(dA, dB) <= 2) activeKey = dA <= dB ? "A" : "B";
      }
      if (!activeKey) return;
      svg.setPointerCapture(e.pointerId);
      const c = ptCoords(e);
      if (activeKey === "A") A = c; else B = c;
      render();
    });
    svg.addEventListener("pointermove", (e) => {
      if (!activeKey) return;
      const c = ptCoords(e);
      if (activeKey === "A" && (c.x !== A.x || c.y !== A.y)) { A = c; render(); }
      if (activeKey === "B" && (c.x !== B.x || c.y !== B.y)) { B = c; render(); }
    });
    const endDrag = () => { activeKey = null; };
    svg.addEventListener("pointerup", endDrag);
    svg.addEventListener("pointercancel", endDrag);

    PHYS.renderMath(root);
    render();
    return { destroy() {} };
  };
})();

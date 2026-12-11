/* ============================================================
   Interactive Trigonometry & Non-Right Triangle Explorer
   Mounted inside #math/topic/g10-analytic-trig:
     Mode 1: Right Triangle (sin, cos, tan + vector components Ax/Ay)
             with angle & scale sliders proving ratios stay constant.
     Mode 2: Non-Right Triangles — 3 visual strategies:
             (a) Drop altitude h / vector component split into 2 right △s
             (b) Law of Sines (opposite side-angle pairs)
             (c) Law of Cosines ("upgraded Pythagoras" with live γ slider)
   ============================================================ */
window.PHYS = window.PHYS || {};

(function () {
  const PHYS = window.PHYS;
  const I = () => PHYS.icon;

  const deg2rad = (d) => (d * Math.PI) / 180;
  const rad2deg = (r) => (r * 180) / Math.PI;
  const f2 = (n) => (Math.round(n * 100) / 100).toFixed(2).replace(/\.00$/, "").replace(/(\.\d)0$/, "$1");
  const f3 = (n) => (Math.round(n * 1000) / 1000).toFixed(3).replace(/\.?0+$/, "");

  PHYS.createTrigLab = function (root) {
    let mode = "right";       // "right" | "general"
    let angle = 30;           // 15..75 deg (Mode 1)
    let hypLen = 10;          // 6..20 units (Mode 1)
    let vecView = false;      // Toggle vector components Ax, Ay (Mode 1)

    let genMethod = "altitude"; // "altitude" | "sines" | "cosines" (Mode 2)
    let gammaDeg = 60;          // 30..150 deg for Law of Cosines (a=5, b=8)

    root.innerHTML = `
      <div class="trig-lab">
        <div class="trig-lab-head">
          <div>
            <div class="eyebrow">מעבדת טריגונומטריה אינטראקטיבית · כיתה י'</div>
            <h3>לראות את $\\sin, \\cos, \\tan$ – ומה עושים כשאין $90^\\circ$?</h3>
          </div>
          <div class="seg" role="group" aria-label="מצב משולש">
            <button type="button" data-tm="right" aria-pressed="true">משולש ישר-זווית ($90^\\circ$)</button>
            <button type="button" data-tm="general" aria-pressed="false">משולש לא ישר-זווית!</button>
          </div>
        </div>

        <div class="trig-lab-body">
          <div class="trig-svg-wrap">
            <svg class="trig-svg" viewBox="0 0 380 260" role="img" aria-label="איור אינטראקטיבי של יחסים טריגונומטריים במשולש"></svg>
            <div class="shape-drag-hint" data-tl-caption></div>
          </div>

          <div class="trig-controls" data-tl-panel></div>
        </div>
      </div>
    `;

    const svg = root.querySelector(".trig-svg");
    const caption = root.querySelector("[data-tl-caption]");
    const panel = root.querySelector("[data-tl-panel]");

    /* ---------- SVG helpers ---------- */
    function arcPath(cx, cy, r, startRad, endRad) {
      // Standard math angles (0 = right, + = up in SVG means -y)
      const x1 = cx + r * Math.cos(startRad);
      const y1 = cy - r * Math.sin(startRad);
      const x2 = cx + r * Math.cos(endRad);
      const y2 = cy - r * Math.sin(endRad);
      const large = Math.abs(endRad - startRad) > Math.PI ? 1 : 0;
      const sweep = endRad > startRad ? 0 : 1;
      return `M ${x1.toFixed(1)} ${y1.toFixed(1)} A ${r} ${r} 0 ${large} ${sweep} ${x2.toFixed(1)} ${y2.toFixed(1)}`;
    }

    /* ---------- MODE 1: RIGHT TRIANGLE ---------- */
    function renderRight() {
      const rad = deg2rad(angle);
      const sinV = Math.sin(rad);
      const cosV = Math.cos(rad);
      const tanV = Math.tan(rad);
      const oppLen = hypLen * sinV;
      const adjLen = hypLen * cosV;

      // Visual scale: keep triangle comfortably inside 380x260 while visually reflecting hypLen (6..20)
      const scale = 7.5 + (hypLen - 6) * 0.65; // hyp visual px: 45..332 -> clamp
      const pxH = Math.min(245, Math.max(105, hypLen * 11.5));
      const pxA = pxH * cosV;
      const pxO = pxH * sinV;

      // Fit within box: base at y=220, centered horizontally
      const maxH = 175;
      const fit = pxO > maxH ? maxH / pxO : 1;
      const w = pxA * fit;
      const h = pxO * fit;

      const xA = Math.round((380 - w) / 2 - 12);
      const yA = 216;
      const xC = Math.round(xA + w); // right angle corner
      const yC = yA;
      const xB = xC;
      const yB = Math.round(yC - h);

      const sq = 14;
      const arcR = Math.min(38, Math.max(20, w * 0.28));
      const midAngle = rad / 2;
      const angLblX = xA + (arcR + 18) * Math.cos(midAngle);
      const angLblY = yA - (arcR + 14) * Math.sin(midAngle) + 4;

      // Hypotenuse label offset perpendicular outward (up-left)
      const hMidX = (xA + xB) / 2 - 16 * sinV - 10;
      const hMidY = (yA + yB) / 2 - 16 * cosV;

      const oppLabel = vecView ? `Ay = ${f2(oppLen)}` : `מול = ${f2(oppLen)}`;
      const adjLabel = vecView ? `Ax = ${f2(adjLen)}` : `ליד = ${f2(adjLen)}`;
      const hypLabel = vecView ? `A = ${hypLen}` : `יתר = ${hypLen}`;

      const arrowDefs = `<defs>
        <marker id="tr-arr-h" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="var(--vecA)"/></marker>
        <marker id="tr-arr-x" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto"><path d="M0 0L10 5L0 10z" fill="var(--vel)"/></marker>
        <marker id="tr-arr-y" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto"><path d="M0 0L10 5L0 10z" fill="var(--acc)"/></marker>
      </defs>`;

      svg.innerHTML = `${arrowDefs}
        <!-- Triangle fill -->
        <polygon points="${xA},${yA} ${xC},${yC} ${xB},${yB}" fill="var(--vecA)" fill-opacity="0.08"/>

        <!-- Right angle marker -->
        <path d="M ${xC - sq} ${yC} V ${yC - sq} H ${xC}" fill="var(--res)" fill-opacity="0.18" stroke="var(--res)" stroke-width="2.2"/>
        <text x="${xC - sq - 4}" y="${yC - sq - 4}" font-size="11" font-weight="700" font-family="JetBrains Mono, monospace" fill="var(--res)" text-anchor="end">90°</text>

        <!-- Angle arc -->
        <path d="${arcPath(xA, yA, arcR, 0, rad)}" fill="none" stroke="var(--ink)" stroke-width="2.2"/>
        <text x="${angLblX.toFixed(1)}" y="${angLblY.toFixed(1)}" font-size="12" font-weight="700" font-family="JetBrains Mono, monospace" fill="var(--ink)" text-anchor="middle">${vecView ? "θ" : "α"}=${angle}°</text>

        <!-- Adjacent (bottom, cyan) -->
        <line x1="${xA}" y1="${yA}" x2="${xC}" y2="${yC}" stroke="var(--vel)" stroke-width="4" stroke-linecap="round" ${vecView ? 'marker-end="url(#tr-arr-x)"' : ""}/>
        <text x="${(xA + xC) / 2}" y="${yA + 22}" font-size="13" font-weight="700" font-family="Rubik, sans-serif" fill="var(--vel)" text-anchor="middle">${adjLabel}</text>

        <!-- Opposite (right vertical, orange) -->
        <line x1="${xC}" y1="${yC}" x2="${xB}" y2="${yB}" stroke="var(--acc)" stroke-width="4" stroke-linecap="round" ${vecView ? 'marker-end="url(#tr-arr-y)"' : ""}/>
        <text x="${xC + 10}" y="${(yC + yB) / 2 + 4}" font-size="13" font-weight="700" font-family="Rubik, sans-serif" fill="var(--acc)" text-anchor="start">${oppLabel}</text>

        <!-- Hypotenuse (slanted, blue/ink) -->
        <line x1="${xA}" y1="${yA}" x2="${xB}" y2="${yB}" stroke="${vecView ? "var(--vecA)" : "var(--ink)"}" stroke-width="${vecView ? 4.2 : 3.4}" stroke-linecap="round" ${vecView ? 'marker-end="url(#tr-arr-h)"' : ""}/>
        <text x="${hMidX.toFixed(1)}" y="${hMidY.toFixed(1)}" font-size="13" font-weight="700" font-family="Rubik, sans-serif" fill="${vecView ? "var(--vecA)" : "var(--ink)"}" text-anchor="end">${hypLabel}</text>

        <!-- Vertices -->
        <circle cx="${xA}" cy="${yA}" r="4.5" fill="var(--ink)"/>
        <circle cx="${xC}" cy="${yC}" r="4.5" fill="var(--res)"/>
        <circle cx="${xB}" cy="${yB}" r="4.5" fill="var(--ink)"/>
      `;

      caption.innerHTML = vecView
        ? `פירוק וקטור לרכיבים: $A_x = A\\cos\\theta$ (אופקי) ו-$A_y = A\\sin\\theta$ (אנכי) – זה בדיוק משולש ישר-זווית!`
        : `שימו לב לזווית <strong>$90^\\circ$</strong> הירוקה: יחסי $\\sin, \\cos, \\tan$ מוגדרים ישירות <strong>רק במשולש ישר-זווית</strong> (כי רק בו יש יתר!).`;

      panel.innerHTML = `
        <div class="trig-sliders">
          <label class="trig-slider-row">
            <span>זווית חדה ($${vecView ? "\\theta" : "\\alpha"}$): <strong class="ltr">${angle}°</strong></span>
            <input type="range" id="tl-ang" min="15" max="75" step="1" value="${angle}" class="shape-slider">
          </label>
          <div class="btn-row">
            <button type="button" class="btn btn-sm" data-ta="30">30°</button>
            <button type="button" class="btn btn-sm" data-ta="45">45°</button>
            <button type="button" class="btn btn-sm" data-ta="60">60°</button>
            <button type="button" class="btn btn-sm ${vecView ? "btn-primary" : ""}" id="tl-vec-toggle">${I()("compass")} ${vecView ? "מצב וקטור (פעיל)" : "הצג כפירוק וקטור"}</button>
          </div>
          <label class="trig-slider-row">
            <span>גודל המשולש – אורך היתר: <strong class="ltr">${hypLen}</strong> <small class="muted">(שנו וראו שהיחסים לא זזים!)</small></span>
            <input type="range" id="tl-hyp" min="6" max="20" step="1" value="${hypLen}" class="shape-slider">
          </label>
        </div>

        <div class="trig-ratios">
          <div class="tr-box tr-sin">
            <span class="tr-name">$\\sin(${angle}^\\circ)$ = מול ÷ יתר</span>
            <strong class="ltr">${f2(oppLen)} / ${hypLen} = ${f3(sinV)}</strong>
          </div>
          <div class="tr-box tr-cos">
            <span class="tr-name">$\\cos(${angle}^\\circ)$ = ליד ÷ יתר</span>
            <strong class="ltr">${f2(adjLen)} / ${hypLen} = ${f3(cosV)}</strong>
          </div>
          <div class="tr-box tr-tan">
            <span class="tr-name">$\\tan(${angle}^\\circ)$ = מול ÷ ליד</span>
            <strong class="ltr">${f2(oppLen)} / ${f2(adjLen)} = ${f3(tanV)}</strong>
          </div>
        </div>

        <div class="callout callout-info trig-note">
          ${vecView
            ? `<strong>קשר ישיר לפיזיקה י':</strong> כשווקטור באורך $${hypLen}$ מוטה בזווית $${angle}^\\circ$, מציירים סביבו משולש ישר-זווית דמיוני ומפרקים אותו ל-$A_x = ${hypLen}\\cos ${angle}^\\circ \\approx ${f2(adjLen)}$ ול-$A_y = ${hypLen}\\sin ${angle}^\\circ \\approx ${f2(oppLen)}$!`
            : `<strong>נסו להזיז את סרגל "אורך היתר":</strong> הניצבים גדלים וקטנים, אבל $\\sin(${angle}^\\circ) = ${f3(sinV)}$ נשאר <em>תמיד זהה</em> בגלל דמיון משולשים!`}
        </div>
      `;

      panel.querySelector("#tl-ang").addEventListener("input", (e) => { angle = +e.target.value; render(); });
      panel.querySelector("#tl-hyp").addEventListener("input", (e) => { hypLen = +e.target.value; render(); });
      panel.querySelectorAll("[data-ta]").forEach((b) => b.addEventListener("click", () => { angle = +b.dataset.ta; render(); }));
      panel.querySelector("#tl-vec-toggle").addEventListener("click", () => { vecView = !vecView; render(); });
      PHYS.renderMath(root);
    }

    /* ---------- MODE 2: NON-RIGHT TRIANGLE ---------- */
    function renderGeneral() {
      let svgMarkup = "";
      let bodyHtml = "";

      if (genMethod === "altitude") {
        // General acute triangle A(52,212), B(328,212), C(148,54) — no 90° angle!
        // Drop altitude from C(148,54) straight down to H(148,212)
        const Ax = 52, Ay = 212, Bx = 328, By = 212, Cx = 148, Cy = 54, Hx = 148, Hy = 212;
        svgMarkup = `
          <!-- Left & Right shaded right triangles -->
          <polygon points="${Ax},${Ay} ${Hx},${Hy} ${Cx},${Cy}" fill="var(--vel)" fill-opacity="0.14"/>
          <polygon points="${Hx},${Hy} ${Bx},${By} ${Cx},${Cy}" fill="var(--acc)" fill-opacity="0.12"/>
          <!-- Outer triangle -->
          <polygon points="${Ax},${Ay} ${Bx},${By} ${Cx},${Cy}" fill="none" stroke="var(--ink)" stroke-width="2.8" stroke-linejoin="round"/>
          <!-- Altitude h (splits into 2 right triangles!) -->
          <line x1="${Cx}" y1="${Cy}" x2="${Hx}" y2="${Hy}" stroke="var(--bad)" stroke-width="3" stroke-dasharray="7 4"/>
          <!-- 90° square at H -->
          <path d="M ${Hx - 13} ${Hy} V ${Hy - 13} H ${Hx}" fill="var(--res)" fill-opacity="0.22" stroke="var(--res)" stroke-width="2"/>
          <path d="M ${Hx + 13} ${Hy} V ${Hy - 13} H ${Hx}" fill="var(--res)" fill-opacity="0.14" stroke="var(--res)" stroke-width="2"/>
          <!-- Left base projection bx -->
          <line x1="${Ax}" y1="${Ay + 10}" x2="${Hx}" y2="${Hy + 10}" stroke="var(--vel)" stroke-width="3"/>
          <!-- Angle alpha arc -->
          <path d="${arcPath(Ax, Ay, 30, 0, Math.atan2(Ay - Cy, Cx - Ax))}" fill="none" stroke="var(--vecA)" stroke-width="2.2"/>
          <text x="${Ax + 40}" y="${Ay - 12}" font-size="12" font-weight="700" font-family="JetBrains Mono, monospace" fill="var(--vecA)">α</text>

          <!-- Labels -->
          <text x="${Ax - 12}" y="${Ay + 5}" font-size="13" font-weight="700" font-family="JetBrains Mono, monospace" fill="var(--ink)">A</text>
          <text x="${Bx + 10}" y="${By + 5}" font-size="13" font-weight="700" font-family="JetBrains Mono, monospace" fill="var(--ink)">B</text>
          <text x="${Cx}" y="${Cy - 10}" font-size="13" font-weight="700" font-family="JetBrains Mono, monospace" fill="var(--ink)" text-anchor="middle">C</text>
          <text x="${Hx + 28}" y="${Hy + 27}" font-size="11.5" font-weight="700" font-family="JetBrains Mono, monospace" fill="var(--res)" text-anchor="start">H (90°)</text>
          <text x="${(Ax + Cx) / 2 - 14}" y="${(Ay + Cy) / 2}" font-size="13" font-weight="700" font-family="JetBrains Mono, monospace" fill="var(--ink)" text-anchor="end">b</text>
          <text x="${(Bx + Cx) / 2 + 14}" y="${(By + Cy) / 2}" font-size="13" font-weight="700" font-family="JetBrains Mono, monospace" fill="var(--ink)" text-anchor="start">a</text>
          <text x="${Hx + 8}" y="${(Cy + Hy) / 2}" font-size="13" font-weight="700" font-family="JetBrains Mono, monospace" fill="var(--bad)">h = b·sin α</text>
          <text x="${(Ax + Hx) / 2 - 4}" y="${Ay + 27}" font-size="12" font-weight="700" font-family="JetBrains Mono, monospace" fill="var(--vel)" text-anchor="middle">bx = b·cos α</text>
        `;
        caption.innerHTML = `אין $90^\\circ$? <strong>יוצרים $90^\\circ$!</strong> הורדת גובה $h$ חותכת כל משולש ל-<strong>2 משולשים ישרי-זווית</strong>.`;
        bodyHtml = `
          <div class="callout callout-ok trig-note">
            <strong>שיטה 1 · הורדת גובה = פירוק לרכיבים (בדיוק כמו וקטורים!):</strong><br>
            גם במשולש "עקום" בלי שום זווית ישרה, תמיד אפשר להוריד <strong>גובה אנכי $h$</strong> מקודקוד אל הצלע שמולו.
            ברגע שהורדנו גובה, הצלע האלכסונית $b$ מתפרקת בדיוק כמו וקטור לשני רכיבים מאונכים:
          </div>
          <div class="slope-formula-box">
            $$h = b\\sin\\alpha \\qquad\\Big|\\qquad b_x = b\\cos\\alpha$$
          </div>
          <p class="muted small" style="margin:0">ומאותו רגע יש לנו שני משולשים ישרי-זווית נוחים שעליהם גם פיתגורס וגם $\\sin,\\cos,\\tan$ עובדים כרגיל! (ומכאן גם נולדה נוסחת השטח $S = \\frac{1}{2}ab\\sin\\gamma$!)</p>
        `;
      } else if (genMethod === "sines") {
        // Law of Sines visual: color-coded opposite pairs (a<->α blue, b<->β pink, c<->γ green)
        const Ax = 56, Ay = 210, Bx = 326, By = 210, Cx = 142, Cy = 52;
        svgMarkup = `
          <polygon points="${Ax},${Ay} ${Bx},${By} ${Cx},${Cy}" fill="var(--card)" stroke="none"/>
          <!-- Opposite dashed connectors -->
          <line x1="${Ax + 18}" y1="${Ay - 14}" x2="${(Bx + Cx) / 2}" y2="${(By + Cy) / 2}" stroke="var(--vecA)" stroke-width="1.6" stroke-dasharray="4 4" opacity="0.65"/>
          <line x1="${Bx - 20}" y1="${By - 12}" x2="${(Ax + Cx) / 2}" y2="${(Ay + Cy) / 2}" stroke="var(--vecB)" stroke-width="1.6" stroke-dasharray="4 4" opacity="0.65"/>
          <line x1="${Cx}" y1="${Cy + 20}" x2="${(Ax + Bx) / 2}" y2="${Ay}" stroke="var(--res)" stroke-width="1.6" stroke-dasharray="4 4" opacity="0.65"/>

          <!-- Color-coded sides -->
          <line x1="${Bx}" y1="${By}" x2="${Cx}" y2="${Cy}" stroke="var(--vecA)" stroke-width="3.8" stroke-linecap="round"/>
          <line x1="${Ax}" y1="${Ay}" x2="${Cx}" y2="${Cy}" stroke="var(--vecB)" stroke-width="3.8" stroke-linecap="round"/>
          <line x1="${Ax}" y1="${Ay}" x2="${Bx}" y2="${By}" stroke="var(--res)" stroke-width="3.8" stroke-linecap="round"/>

          <!-- Angle labels in matching opposite colors -->
          <text x="${Ax + 26}" y="${Ay - 10}" font-size="13" font-weight="700" font-family="JetBrains Mono, monospace" fill="var(--vecA)">α</text>
          <text x="${Bx - 34}" y="${By - 10}" font-size="13" font-weight="700" font-family="JetBrains Mono, monospace" fill="var(--vecB)">β</text>
          <text x="${Cx + 2}" y="${Cy + 28}" font-size="13" font-weight="700" font-family="JetBrains Mono, monospace" fill="var(--res)" text-anchor="middle">γ</text>

          <!-- Side labels -->
          <text x="${(Bx + Cx) / 2 + 16}" y="${(By + Cy) / 2 - 4}" font-size="15" font-weight="800" font-family="JetBrains Mono, monospace" fill="var(--vecA)">a</text>
          <text x="${(Ax + Cx) / 2 - 18}" y="${(Ay + Cy) / 2 - 4}" font-size="15" font-weight="800" font-family="JetBrains Mono, monospace" fill="var(--vecB)">b</text>
          <text x="${(Ax + Bx) / 2}" y="${Ay + 22}" font-size="15" font-weight="800" font-family="JetBrains Mono, monospace" fill="var(--res)" text-anchor="middle">c</text>

          <circle cx="${Ax}" cy="${Ay}" r="4.5" fill="var(--vecA)"/>
          <circle cx="${Bx}" cy="${By}" r="4.5" fill="var(--vecB)"/>
          <circle cx="${Cx}" cy="${Cy}" r="4.5" fill="var(--res)"/>
        `;
        caption.innerHTML = `זוגות מנוגדים באותו צבע: כל צלע מחולקת בסינוס הזווית שמולה נותנת <strong>בדיוק אותו מספר</strong>!`;
        bodyHtml = `
          <div class="callout callout-info trig-note">
            <strong>שיטה 2 · משפט הסינוסים (לכל משולש בעולם!):</strong><br>
            איך הוכיחו אותו? פשוט הורידו גובה $h$ (משיטה 1!): מצד אחד $h = b\\sin\\alpha$, ומצד שני $h = a\\sin\\beta$ ⇐ משווים ומחלקים ומקבלים:
          </div>
          <div class="slope-formula-box">
            $$\\frac{a}{\\sin\\alpha} = \\frac{b}{\\sin\\beta} = \\frac{c}{\\sin\\gamma} = 2R$$
          </div>
          <p class="muted small" style="margin:0"><strong>מתי משתמשים?</strong> כשיש לנו "זוג מלא" (צלע + הזווית שמולה) ועוד נתון אחד (צלע או זווית) ורוצים למצוא את הצד השני בלי להוריד גובה!</p>
        `;
      } else {
        // Law of Cosines interactive! Fixed a=5, b=8, variable gamma (30..150 deg)
        const a = 5, b = 8;
        const gRad = deg2rad(gammaDeg);
        const cSq = a * a + b * b - 2 * a * b * Math.cos(gRad);
        const c = Math.sqrt(cSq);
        const corr = -2 * a * b * Math.cos(gRad);

        // Draw vertex C (angle gamma) at (150, 204), side b=8 going right horizontally to A, side a=5 at angle gammaDeg
        const scale = 19;
        const Cx = gammaDeg > 95 ? 168 : 118;
        const Cy = 206;
        const Ax = Cx + b * scale;
        const Ay = Cy;
        const Bx = Cx + a * scale * Math.cos(gRad);
        const By = Cy - a * scale * Math.sin(gRad);
        const is90 = gammaDeg === 90;

        svgMarkup = `
          <polygon points="${Cx},${Cy} ${Ax},${Ay} ${Bx.toFixed(1)},${By.toFixed(1)}" fill="${is90 ? "var(--res)" : "var(--acc)"}" fill-opacity="0.12"/>
          <!-- Angle gamma arc or 90 square -->
          ${is90
            ? `<path d="M ${Cx + 14} ${Cy} V ${Cy - 14} H ${Cx}" fill="var(--res)" fill-opacity="0.25" stroke="var(--res)" stroke-width="2.2"/>`
            : `<path d="${arcPath(Cx, Cy, 28, 0, gRad)}" fill="none" stroke="var(--ink)" stroke-width="2.2"/>`}
          <text x="${(Cx + 42 * Math.cos(gRad / 2)).toFixed(1)}" y="${(Cy - 36 * Math.sin(gRad / 2) + 4).toFixed(1)}" font-size="12" font-weight="700" font-family="JetBrains Mono, monospace" fill="${is90 ? "var(--res)" : "var(--ink)"}" text-anchor="middle">γ=${gammaDeg}°</text>

          <!-- Side b=8 -->
          <line x1="${Cx}" y1="${Cy}" x2="${Ax}" y2="${Ay}" stroke="var(--vel)" stroke-width="3.6" stroke-linecap="round"/>
          <text x="${(Cx + Ax) / 2}" y="${Cy + 22}" font-size="13" font-weight="700" font-family="JetBrains Mono, monospace" fill="var(--vel)" text-anchor="middle">b = 8</text>

          <!-- Side a=5 -->
          <line x1="${Cx}" y1="${Cy}" x2="${Bx.toFixed(1)}" y2="${By.toFixed(1)}" stroke="var(--vecA)" stroke-width="3.6" stroke-linecap="round"/>
          <text x="${((Cx + Bx) / 2 - 14).toFixed(1)}" y="${((Cy + By) / 2 - 4).toFixed(1)}" font-size="13" font-weight="700" font-family="JetBrains Mono, monospace" fill="var(--vecA)" text-anchor="end">a = 5</text>

          <!-- Opposite side c (computed!) -->
          <line x1="${Ax}" y1="${Ay}" x2="${Bx.toFixed(1)}" y2="${By.toFixed(1)}" stroke="var(--bad)" stroke-width="4" stroke-linecap="round"/>
          <text x="${((Ax + Bx) / 2 + 12).toFixed(1)}" y="${((Ay + By) / 2 - 10).toFixed(1)}" font-size="14" font-weight="800" font-family="JetBrains Mono, monospace" fill="var(--bad)" text-anchor="start">c = ${f2(c)}</text>

          <circle cx="${Cx}" cy="${Cy}" r="4.5" fill="var(--ink)"/>
          <circle cx="${Ax}" cy="${Ay}" r="4.5" fill="var(--ink)"/>
          <circle cx="${Bx.toFixed(1)}" cy="${By.toFixed(1)}" r="4.5" fill="var(--ink)"/>
        `;
        caption.innerHTML = is90
          ? `<strong>ב-$\\gamma = 90^\\circ$</strong> מתקיים $\\cos 90^\\circ = 0$ – ומשפט הקוסינוסים הופך <strong>בדיוק למשפט פיתגורס!</strong>`
          : `גררו את הזווית $\\gamma$: כשהזווית חדה ($<90^\\circ$) הצלע $c$ קצרה מפיתגורס; כשהיא קהה ($>90^\\circ$) היא ארוכה ממנו!`;

        const corrSign = corr >= 0 ? `+ ${f2(corr)}` : `- ${f2(Math.abs(corr))}`;
        bodyHtml = `
          <div class="trig-sliders">
            <label class="trig-slider-row">
              <span>הזווית הכלואה $\\gamma$ בין $a=5$ ל-$b=8$: <strong class="ltr">${gammaDeg}°</strong></span>
              <input type="range" id="tl-gam" min="30" max="150" step="1" value="${gammaDeg}" class="shape-slider">
            </label>
            <div class="btn-row">
              <button type="button" class="btn btn-sm" data-tg="60">60° (c=7 בדיוק!)</button>
              <button type="button" class="btn btn-sm" data-tg="90">90° (פיתגורס!)</button>
              <button type="button" class="btn btn-sm" data-tg="120">120° (זווית קהה)</button>
            </div>
          </div>

          <div class="slope-formula-box">
            $$c^2 = a^2 + b^2 - 2ab\\cos\\gamma = 25 + 64 ${is90 ? "- 0" : corrSign} = ${f2(cSq)} \\implies c ${Math.abs(c - Math.round(c)) < 1e-6 ? "=" : "\\approx"} ${f2(c)}$$
          </div>

          <div class="callout ${is90 ? "callout-ok" : "callout-info"} trig-note">
            ${is90
              ? `<strong>בינגו!</strong> בגלל ש-$\\cos 90^\\circ = 0$, האיבר $-2ab\\cos\\gamma$ נעלם לגמרי ונשאר $c^2 = a^2 + b^2$! משפט הקוסינוסים הוא פשוט <strong>פיתגורס עם תיקון לזווית</strong>.`
              : `<strong>שיטה 3 · משפט הקוסינוסים:</strong> כשיש שתי צלעות וזווית כלואה ביניהן (או 3 צלעות בלי אף זווית), משתמשים ב"פיתגורס המשודרג" $c^2 = a^2 + b^2 - 2ab\\cos\\gamma$!`}
          </div>
        `;
      }

      svg.innerHTML = svgMarkup;
      panel.innerHTML = `
        <div class="btn-row" role="group" aria-label="שיטות למשולש לא ישר-זווית">
          <button type="button" class="btn btn-sm ${genMethod === "altitude" ? "btn-primary" : ""}" data-gm="altitude">1. הורדת גובה / רכיבים</button>
          <button type="button" class="btn btn-sm ${genMethod === "sines" ? "btn-primary" : ""}" data-gm="sines">2. משפט הסינוסים</button>
          <button type="button" class="btn btn-sm ${genMethod === "cosines" ? "btn-primary" : ""}" data-gm="cosines">3. משפט הקוסינוסים</button>
        </div>
        ${bodyHtml}
      `;

      panel.querySelectorAll("[data-gm]").forEach((b) => b.addEventListener("click", () => { genMethod = b.dataset.gm; render(); }));
      const gamInput = panel.querySelector("#tl-gam");
      if (gamInput) gamInput.addEventListener("input", (e) => { gammaDeg = +e.target.value; render(); });
      panel.querySelectorAll("[data-tg]").forEach((b) => b.addEventListener("click", () => { gammaDeg = +b.dataset.tg; render(); }));
      PHYS.renderMath(root);
    }

    function render() {
      root.querySelectorAll("[data-tm]").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.tm === mode)));
      if (mode === "right") renderRight();
      else renderGeneral();
    }

    root.querySelectorAll("[data-tm]").forEach((b) => {
      b.addEventListener("click", () => {
        mode = b.dataset.tm;
        render();
      });
    });

    render();
    return { destroy() {} };
  };
})();

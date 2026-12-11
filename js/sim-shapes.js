/* ============================================================
   Interactive Shape Rotation Lab (מעבדת סיבוב צורות)
   Used in Grade 1 Shapes (g1-shapes) and reusable in any Math topic.
   Starts with a two-tone Circle (so kids see it really spun even
   though its outline looks identical!), then Square (with 45°
   "kite/diamond" snap + 90° corner markers), Rectangle & Triangle.
   Supports pointer drag directly on the shape, angle slider,
   preset buttons (0°, 45°, 90°, 180°), and Play/Pause animation.
   ============================================================ */
window.PHYS = window.PHYS || {};

(function () {
  const PHYS = window.PHYS;
  const I = () => PHYS.icon;

  const SHAPES = {
    circle: {
      name: "עיגול",
      badge: "התחילו כאן!",
      sides: "0 (קו עגול סגור)",
      corners: "אין פינות",
      fact: (deg) => deg % 360 === 0
        ? "סובבו את העיגול! צבענו אותו בשני חצאים כדי שתראו בעיניים שהוא באמת מסתובב – בזמן שהצורה החיצונית נשארת בדיוק אותו עיגול."
        : `סובבנו ב-${deg}°! המתאר העגול נראה <strong>זהה לגמרי</strong> בכל זווית (סימטריה מושלמת!), ורק שני חצאי הצבע מגלים לנו שהעיגול באמת הסתובב.`,
      draw() {
        return `
          <clipPath id="sr-circ-clip"><circle cx="0" cy="0" r="76"/></clipPath>
          <g clip-path="url(#sr-circ-clip)">
            <rect x="-80" y="-80" width="80" height="160" fill="var(--vecA)" opacity="0.28"/>
            <rect x="0" y="-80" width="80" height="160" fill="var(--marker)" opacity="0.55"/>
          </g>
          <line x1="0" y1="-76" x2="0" y2="76" stroke="var(--ink)" stroke-width="2" stroke-dasharray="5 4" opacity="0.65"/>
          <circle cx="0" cy="0" r="76" fill="none" stroke="var(--ink)" stroke-width="3.5"/>
          <circle cx="0" cy="-76" r="6" fill="var(--bad)"/>
          <circle cx="0" cy="0" r="4" fill="var(--ink)"/>`;
      }
    },
    square: {
      name: "ריבוע",
      badge: "45° = עפיפון?",
      sides: "4 צלעות שוות",
      corners: "4 פינות ישרות (90°)",
      fact: (deg) => {
        const d = ((deg % 90) + 90) % 90;
        const kite = Math.abs(d - 45) <= 8;
        if (kite) {
          return `<strong>תראו! ב-${deg}° הוא עומד על הקודקוד ונראה כמו "עפיפון" – אבל בדקו את הסימנים:</strong> עדיין 4 צלעות שוות ועדיין 4 פינות ישרות (90°). זה <strong>בדיוק אותו ריבוע!</strong>`;
        }
        return `זווית סיבוב: ${deg}°. כל 4 הצלעות נשארו באותו אורך וכל 4 הפינות נשארו ישרות (90°) – לכן זה עדיין <strong>ריבוע</strong>! נסו לסובב ל-45°.`;
      },
      draw() {
        const s = 60;
        const c = 13;
        return `
          <rect x="${-s}" y="${-s}" width="${s * 2}" height="${s * 2}" fill="var(--vecA)" fill-opacity="0.16" stroke="var(--ink)" stroke-width="3.5" stroke-linejoin="round"/>
          <!-- Right-angle corner markers -->
          <path d="M ${-s + c} ${-s} V ${-s + c} H ${-s}" fill="none" stroke="var(--res)" stroke-width="2.3"/>
          <path d="M ${s - c} ${-s} V ${-s + c} H ${s}" fill="none" stroke="var(--res)" stroke-width="2.3"/>
          <path d="M ${s - c} ${s} V ${s - c} H ${s}" fill="none" stroke="var(--res)" stroke-width="2.3"/>
          <path d="M ${-s + c} ${s} V ${s - c} H ${-s}" fill="none" stroke="var(--res)" stroke-width="2.3"/>
          <!-- Equal-side ticks -->
          <line x1="0" y1="${-s - 6}" x2="0" y2="${-s + 6}" stroke="var(--vecB)" stroke-width="3" stroke-linecap="round"/>
          <line x1="0" y1="${s - 6}" x2="0" y2="${s + 6}" stroke="var(--vecB)" stroke-width="3" stroke-linecap="round"/>
          <line x1="${-s - 6}" y1="0" x2="${-s + 6}" y2="0" stroke="var(--vecB)" stroke-width="3" stroke-linecap="round"/>
          <line x1="${s - 6}" y1="0" x2="${s + 6}" y2="0" stroke="var(--vecB)" stroke-width="3" stroke-linecap="round"/>
          <circle cx="${-s}" cy="${-s}" r="5.5" fill="var(--bad)"/>
          <circle cx="0" cy="0" r="3.5" fill="var(--ink)"/>`;
      }
    },
    rect: {
      name: "מלבן",
      badge: "שוכב או עומד",
      sides: "2 ארוכות + 2 קצרות",
      corners: "4 פינות ישרות (90°)",
      fact: (deg) => `זווית סיבוב: ${deg}°. גם כשהמלבן עומד על הצד (90°) או מוטה באלכסון – עדיין יש לו 2 צלעות ארוכות, 2 קצרות ו-4 פינות ישרות (90°). זה <strong>אותו מלבן!</strong>`,
      draw() {
        const w = 78, h = 44, c = 13;
        return `
          <rect x="${-w}" y="${-h}" width="${w * 2}" height="${h * 2}" fill="var(--vel)" fill-opacity="0.16" stroke="var(--ink)" stroke-width="3.5" stroke-linejoin="round"/>
          <!-- Right-angle corner markers -->
          <path d="M ${-w + c} ${-h} V ${-h + c} H ${-w}" fill="none" stroke="var(--res)" stroke-width="2.3"/>
          <path d="M ${w - c} ${-h} V ${-h + c} H ${w}" fill="none" stroke="var(--res)" stroke-width="2.3"/>
          <path d="M ${w - c} ${h} V ${h - c} H ${w}" fill="none" stroke="var(--res)" stroke-width="2.3"/>
          <path d="M ${-w + c} ${h} V ${h - c} H ${-w}" fill="none" stroke="var(--res)" stroke-width="2.3"/>
          <!-- Double tick on long sides, single tick on short sides -->
          <line x1="-4" y1="${-h - 6}" x2="-4" y2="${-h + 6}" stroke="var(--vecA)" stroke-width="2.5" stroke-linecap="round"/>
          <line x1="4" y1="${-h - 6}" x2="4" y2="${-h + 6}" stroke="var(--vecA)" stroke-width="2.5" stroke-linecap="round"/>
          <line x1="-4" y1="${h - 6}" x2="-4" y2="${h + 6}" stroke="var(--vecA)" stroke-width="2.5" stroke-linecap="round"/>
          <line x1="4" y1="${h - 6}" x2="4" y2="${h + 6}" stroke="var(--vecA)" stroke-width="2.5" stroke-linecap="round"/>
          <line x1="${-w - 6}" y1="0" x2="${-w + 6}" y2="0" stroke="var(--vecB)" stroke-width="2.8" stroke-linecap="round"/>
          <line x1="${w - 6}" y1="0" x2="${w + 6}" y2="0" stroke="var(--vecB)" stroke-width="2.8" stroke-linecap="round"/>
          <circle cx="${-w}" cy="${-h}" r="5.5" fill="var(--bad)"/>
          <circle cx="0" cy="0" r="3.5" fill="var(--ink)"/>`;
      }
    },
    triangle: {
      name: "משולש",
      badge: "גם הפוך!",
      sides: "3 צלעות ישרות",
      corners: "3 קודקודים",
      fact: (deg) => {
        const flipped = Math.abs((((deg % 360) + 360) % 360) - 180) <= 15;
        if (flipped) {
          return `<strong>הפכנו אותו לגמרי (${deg}°)!</strong> השפיץ האדום מצביע למטה – אבל עדיין יש בדיוק 3 צלעות ישרות ו-3 קודקודים. משולש הפוך הוא <strong>עדיין משולש!</strong>`;
        }
        return `זווית סיבוב: ${deg}°. לא משנה אם המשולש עומד, שוכב או הפוך (נסו 180°!) – עדיין יש לו 3 צלעות ו-3 קודקודים.`;
      },
      draw() {
        return `
          <polygon points="0,-76 68,52 -68,52" fill="var(--acc)" fill-opacity="0.18" stroke="var(--ink)" stroke-width="3.5" stroke-linejoin="round"/>
          <circle cx="0" cy="-76" r="6" fill="var(--bad)"/>
          <circle cx="68" cy="52" r="5" fill="var(--vecA)"/>
          <circle cx="-68" cy="52" r="5" fill="var(--res)"/>
          <circle cx="0" cy="0" r="3.5" fill="var(--ink)"/>`;
      }
    }
  };

  PHYS.createShapeRotator = function (root, opts) {
    const o = opts || {};
    let shapeKey = o.initialShape || "circle";
    let angle = o.initialAngle || 0;
    let playing = false;
    let rafId = null;
    let lastTs = 0;

    root.innerHTML = `
      <div class="shape-lab">
        <div class="shape-lab-head">
          <div>
            <div class="eyebrow">${I()("repeat")} מעבדה אינטראקטיבית · סובבו בעצמכם!</div>
            <h3>האם סיבוב משנה את הצורה?</h3>
          </div>
          <div class="seg shape-tabs" role="group" aria-label="בחירת צורה">
            ${Object.entries(SHAPES).map(([k, s]) =>
              `<button type="button" data-shape="${k}" aria-pressed="${k === shapeKey}">${s.name}</button>`
            ).join("")}
          </div>
        </div>

        <div class="shape-lab-body">
          <div class="shape-stage-wrap">
            <svg class="shape-svg" viewBox="-120 -120 240 240" role="img" aria-label="במת סיבוב צורות אינטראקטיבית">
              <!-- Subtle angle ring -->
              <circle cx="0" cy="0" r="100" fill="none" stroke="var(--line)" stroke-width="1.5" stroke-dasharray="4 4"/>
              <line x1="-108" y1="0" x2="108" y2="0" stroke="var(--grid)" stroke-width="1"/>
              <line x1="0" y1="-108" x2="0" y2="108" stroke="var(--grid)" stroke-width="1"/>
              <g data-rot-group></g>
            </svg>
            <div class="shape-drag-hint">גררו את הצורה באצבע/עכבר או הזיזו את המחוון</div>
          </div>

          <div class="shape-controls">
            <div class="shape-angle-row">
              <label for="sr-slider">זווית סיבוב:</label>
              <strong class="ltr" data-angle-val>0°</strong>
            </div>
            <input type="range" id="sr-slider" min="0" max="360" step="1" value="${angle}" class="shape-slider">

            <div class="btn-row shape-presets">
              <button type="button" class="btn btn-sm" data-snap="0">0° רגיל</button>
              <button type="button" class="btn btn-sm" data-snap="45">45° (עפיפון!)</button>
              <button type="button" class="btn btn-sm" data-snap="90">90° על הצד</button>
              <button type="button" class="btn btn-sm" data-snap="180">180° הפוך</button>
              <button type="button" class="btn btn-primary btn-sm" data-play>${I()("play")} סובב</button>
            </div>

            <div class="shape-props">
              <div class="sp-item"><span>שם הצורה:</span><strong data-sp-name></strong></div>
              <div class="sp-item"><span>צלעות:</span><strong data-sp-sides></strong></div>
              <div class="sp-item"><span>פינות:</span><strong data-sp-corners></strong></div>
            </div>

            <div class="callout callout-info shape-fact" data-fact></div>
          </div>
        </div>
      </div>
    `;

    const svg = root.querySelector(".shape-svg");
    const rotGroup = root.querySelector("[data-rot-group]");
    const slider = root.querySelector("#sr-slider");
    const angleVal = root.querySelector("[data-angle-val]");
    const spName = root.querySelector("[data-sp-name]");
    const spSides = root.querySelector("[data-sp-sides]");
    const spCorners = root.querySelector("[data-sp-corners]");
    const factEl = root.querySelector("[data-fact]");
    const playBtn = root.querySelector("[data-play]");

    function normFloat(a) {
      return ((a % 360) + 360) % 360;
    }

    function renderShape() {
      const s = SHAPES[shapeKey];
      rotGroup.innerHTML = s.draw();
      spName.textContent = s.name;
      spSides.textContent = s.sides;
      spCorners.textContent = s.corners;
      updateAngle(angle);
    }

    function updateAngle(deg) {
      angle = normFloat(deg);
      const disp = Math.round(angle) % 360;
      rotGroup.setAttribute("transform", `rotate(${angle.toFixed(2)})`);
      slider.value = String(disp);
      angleVal.textContent = `${disp}°`;
      factEl.innerHTML = SHAPES[shapeKey].fact(disp);
    }

    function stopPlay() {
      playing = false;
      if (rafId) cancelAnimationFrame(rafId);
      rafId = null;
      playBtn.innerHTML = `${I()("play")} סובב`;
    }

    function tick(ts) {
      if (!playing) return;
      if (lastTs) {
        const dt = Math.min(0.05, Math.max(0.001, (ts - lastTs) / 1000));
        updateAngle(angle + dt * 55);
      }
      lastTs = ts;
      rafId = requestAnimationFrame(tick);
    }

    playBtn.addEventListener("click", () => {
      if (playing) {
        stopPlay();
      } else {
        playing = true;
        lastTs = 0;
        playBtn.innerHTML = `${I()("pause")} עצור`;
        rafId = requestAnimationFrame(tick);
      }
    });

    slider.addEventListener("input", () => {
      stopPlay();
      updateAngle(+slider.value);
    });

    root.querySelectorAll("[data-snap]").forEach((btn) => {
      btn.addEventListener("click", () => {
        stopPlay();
        updateAngle(+btn.dataset.snap);
      });
    });

    root.querySelectorAll("[data-shape]").forEach((btn) => {
      btn.addEventListener("click", () => {
        shapeKey = btn.dataset.shape;
        root.querySelectorAll("[data-shape]").forEach((b) => b.setAttribute("aria-pressed", String(b === btn)));
        // When switching to square for the first time at 0°, keep angle or let student spin
        renderShape();
      });
    });

    // Direct pointer drag rotation on SVG
    let dragging = false;
    let dragStartPointerAngle = 0;
    let dragStartShapeAngle = 0;

    function pointerAngle(e) {
      const r = svg.getBoundingClientRect();
      const cx = r.left + r.width / 2;
      const cy = r.top + r.height / 2;
      return (Math.atan2(e.clientY - cy, e.clientX - cx) * 180) / Math.PI;
    }

    svg.addEventListener("pointerdown", (e) => {
      stopPlay();
      dragging = true;
      svg.setPointerCapture(e.pointerId);
      dragStartPointerAngle = pointerAngle(e);
      dragStartShapeAngle = angle;
    });
    svg.addEventListener("pointermove", (e) => {
      if (!dragging) return;
      const delta = pointerAngle(e) - dragStartPointerAngle;
      updateAngle(dragStartShapeAngle + delta);
    });
    const endDrag = () => { dragging = false; };
    svg.addEventListener("pointerup", endDrag);
    svg.addEventListener("pointercancel", endDrag);

    renderShape();

    return {
      setShape(k, deg) {
        if (!SHAPES[k]) return;
        stopPlay();
        shapeKey = k;
        root.querySelectorAll("[data-shape]").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.shape === k)));
        if (typeof deg === "number") angle = normFloat(deg);
        renderShape();
      },
      destroy() { stopPlay(); }
    };
  };
})();

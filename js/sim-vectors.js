/* ============================================================
   Vector sandbox: drag the arrowheads of A and B (or use the
   sliders), switch between A+B and A−B, watch head-to-tail.
   ============================================================ */
window.PHYS = window.PHYS || {};

PHYS.cssVar = function (name) {
  return getComputedStyle(document.documentElement).getPropertyValue(name).trim();
};

/* Set a canvas to its CSS size × devicePixelRatio; returns ctx in CSS px */
PHYS.fitCanvas = function (canvas, cssH) {
  const dpr = Math.min(window.devicePixelRatio || 1, 3);
  const w = canvas.clientWidth || canvas.parentElement.clientWidth;
  canvas.style.height = cssH + "px";
  canvas.width = Math.round(w * dpr);
  canvas.height = Math.round(cssH * dpr);
  const ctx = canvas.getContext("2d");
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  return { ctx, w, h: cssH };
};

PHYS.drawArrow = function (ctx, x1, y1, x2, y2, color, opts) {
  opts = opts || {};
  const lw = opts.width || 3;
  const len = Math.hypot(x2 - x1, y2 - y1);
  if (len < 0.5) return;
  const head = Math.min(opts.head || 13, len * 0.6);
  const ang = Math.atan2(y2 - y1, x2 - x1);
  ctx.save();
  ctx.strokeStyle = color;
  ctx.fillStyle = color;
  ctx.lineWidth = lw;
  ctx.lineCap = "round";
  ctx.globalAlpha = opts.alpha == null ? 1 : opts.alpha;
  if (opts.glow) { ctx.shadowColor = color; ctx.shadowBlur = 14; }
  if (opts.dash) ctx.setLineDash(opts.dash);
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2 - Math.cos(ang) * head * 0.8, y2 - Math.sin(ang) * head * 0.8);
  ctx.stroke();
  ctx.setLineDash([]);
  ctx.beginPath();
  ctx.moveTo(x2, y2);
  ctx.lineTo(x2 - head * Math.cos(ang - 0.42), y2 - head * Math.sin(ang - 0.42));
  ctx.lineTo(x2 - head * Math.cos(ang + 0.42), y2 - head * Math.sin(ang + 0.42));
  ctx.closePath();
  ctx.fill();
  ctx.restore();
};

PHYS.createVectorSim = function (root, opts) {
  opts = opts || {};
  const RANGE = 10; // world units shown from centre to the nearest edge
  const state = { A: { x: 4, y: 3 }, B: { x: 2, y: -4 }, mode: "add", anim: 1, showParallelogram: false };
  // Lesson API: opts.init {A,B,mode}, opts.lock ["A","B","mode"], opts.onChange(state)
  if (opts.init) {
    if (opts.init.A) state.A = { ...opts.init.A };
    if (opts.init.B) state.B = { ...opts.init.B };
    if (opts.init.mode) state.mode = opts.init.mode;
  }
  const LOCK = new Set(opts.lock || []);
  const getState = () => {
    const s = state.mode === "add" ? 1 : -1;
    return { A: { ...state.A }, B: { ...state.B }, mode: state.mode, R: { x: state.A.x + s * state.B.x, y: state.A.y + s * state.B.y } };
  };
  const notify = () => { if (opts.onChange) opts.onChange(getState()); };
  let drag = null;
  let animStart = 0;

  root.innerHTML = `
    <div class="sim">
      <div class="sim-stage">
        <div class="canvas-wrap"><canvas aria-label="מערכת צירים עם וקטורים A ו-B. אפשר לגרור את ראשי החצים."></canvas></div>
        <p class="canvas-hint">${PHYS.icon("bulb")} גררו את <b style="color:var(--vecA)">ראש החץ של A</b> או של <b style="color:var(--vecB)">B</b> בתוך הלוח. החצים נצמדים לחצאי יחידות.</p>
        <div class="legend">
          <span><i class="swatch" style="background:var(--vecA)"></i><span class="ltr">A</span></span>
          <span><i class="swatch" style="background:var(--vecB)"></i><span class="ltr" data-legend-b>B</span></span>
          <span><i class="swatch" style="background:var(--res)"></i>השקול <span class="ltr" data-legend-r>R = A + B</span></span>
        </div>
      </div>
      <div class="controls">
        <div class="control-group">
          <h4>פעולה</h4>
          <div class="seg" role="group" aria-label="פעולה">
            <button type="button" data-mode="add" aria-pressed="true">חיבור <span class="ltr">A + B</span></button>
            <button type="button" data-mode="sub" aria-pressed="false">חיסור <span class="ltr">A − B</span></button>
          </div>
          <div class="btn-row" style="margin-top:10px">
            <button type="button" class="btn btn-sm" data-act="replay">${PHYS.icon("play")} הדגמת ראש-לזנב</button>
            <label class="toggle"><input type="checkbox" data-act="para"> מקבילית</label>
          </div>
        </div>
        <div class="control-group">
          <h4><i class="swatch" style="background:var(--vecA)"></i>וקטור <span class="ltr">A</span></h4>
          <div class="slider-row"><label class="ltr">A<sub>x</sub></label><input type="range" min="-8" max="8" step="0.5" data-k="Ax"><output class="ltr" data-o="Ax"></output></div>
          <div class="slider-row"><label class="ltr">A<sub>y</sub></label><input type="range" min="-8" max="8" step="0.5" data-k="Ay"><output class="ltr" data-o="Ay"></output></div>
        </div>
        <div class="control-group">
          <h4><i class="swatch" style="background:var(--vecB)"></i>וקטור <span class="ltr">B</span></h4>
          <div class="slider-row"><label class="ltr">B<sub>x</sub></label><input type="range" min="-8" max="8" step="0.5" data-k="Bx"><output class="ltr" data-o="Bx"></output></div>
          <div class="slider-row"><label class="ltr">B<sub>y</sub></label><input type="range" min="-8" max="8" step="0.5" data-k="By"><output class="ltr" data-o="By"></output></div>
        </div>
        <div class="control-group">
          <h4><i class="swatch" style="background:var(--res)"></i>חישוב השקול</h4>
          <div class="readout" data-readout></div>
        </div>
      </div>
    </div>`;

  const canvas = root.querySelector("canvas");
  canvas.style.touchAction = "none"; // dragging arrowheads must not scroll the page
  const readout = root.querySelector("[data-readout]");
  const sliders = {};
  root.querySelectorAll("input[type=range]").forEach((el) => { sliders[el.dataset.k] = el; });
  let view = null; // {ctx,w,h,scale,cx,cy}

  const fmt = (n, d = 1) => {
    const v = Math.abs(n) < 1e-9 ? 0 : n;
    return (Number.isInteger(v) ? v.toString() : v.toFixed(d)).replace("-", "−");
  };
  const fmtS = (n, d) => (n < 0 ? "−" : "+") + " " + fmt(Math.abs(n), d);

  function resultant() {
    const s = state.mode === "add" ? 1 : -1;
    return { x: state.A.x + s * state.B.x, y: state.A.y + s * state.B.y };
  }

  function layout() {
    const w = canvas.parentElement.clientWidth;
    const h = Math.round(Math.max(280, Math.min(w * 0.72, 520)));
    const f = PHYS.fitCanvas(canvas, h);
    const scale = Math.min(f.w, f.h) / 2 / (RANGE + 0.6);
    view = { ...f, scale, cx: f.w / 2, cy: f.h / 2 };
  }
  const toPx = (p) => ({ x: view.cx + p.x * view.scale, y: view.cy - p.y * view.scale });
  const toWorld = (px, py) => ({ x: (px - view.cx) / view.scale, y: (view.cy - py) / view.scale });

  function drawGrid(ctx) {
    const { w, h, cx, cy, scale } = view;
    const grid = PHYS.cssVar("--grid"), strong = PHYS.cssVar("--grid-strong"), dim = PHYS.cssVar("--text-faint");
    ctx.lineWidth = 1;
    const nx = Math.ceil(w / 2 / scale), ny = Math.ceil(h / 2 / scale);
    for (let i = -nx; i <= nx; i++) {
      ctx.strokeStyle = i === 0 ? strong : grid;
      ctx.beginPath(); ctx.moveTo(cx + i * scale + 0.5, 0); ctx.lineTo(cx + i * scale + 0.5, h); ctx.stroke();
    }
    for (let j = -ny; j <= ny; j++) {
      ctx.strokeStyle = j === 0 ? strong : grid;
      ctx.beginPath(); ctx.moveTo(0, cy - j * scale + 0.5); ctx.lineTo(w, cy - j * scale + 0.5); ctx.stroke();
    }
    ctx.fillStyle = dim;
    ctx.font = "11px 'JetBrains Mono', monospace";
    ctx.textAlign = "center"; ctx.textBaseline = "top";
    for (let i = -nx; i <= nx; i++) if (i && i % 2 === 0) ctx.fillText(String(i).replace("-", "−"), cx + i * scale, cy + 4);
    ctx.textAlign = "right"; ctx.textBaseline = "middle";
    for (let j = -ny; j <= ny; j++) if (j && j % 2 === 0) ctx.fillText(String(j).replace("-", "−"), cx - 5, cy - j * scale);
    ctx.font = "italic 600 14px 'JetBrains Mono', monospace";
    ctx.fillText("x", w - 8, cy - 12);
    ctx.textAlign = "left";
    ctx.fillText("y", cx + 8, 12);
  }

  function label(ctx, text, p, color, off) {
    ctx.save();
    ctx.font = "700 15px 'JetBrains Mono', monospace";
    ctx.fillStyle = color;
    ctx.textAlign = "center"; ctx.textBaseline = "middle";
    ctx.fillText(text, p.x + (off ? off.x : 0), p.y + (off ? off.y : 0));
    ctx.restore();
  }
  // Offset a label perpendicular to the arrow, at its midpoint
  function midLabel(ctx, text, a, b, color, side) {
    const mx = (a.x + b.x) / 2, my = (a.y + b.y) / 2;
    const len = Math.hypot(b.x - a.x, b.y - a.y) || 1;
    const nx = -(b.y - a.y) / len, ny = (b.x - a.x) / len;
    label(ctx, text, { x: mx + nx * 16 * side, y: my + ny * 16 * side }, color);
  }

  function draw() {
    if (!view) return;
    const ctx = view.ctx;
    // Auto-zoom so A, B, −B and R always fit. Frozen while dragging so the
    // handle stays under the pointer; refits on release.
    if (!drag) {
      const Rr = resultant();
      const need = Math.max(5, Math.abs(state.A.x), Math.abs(state.A.y), Math.abs(state.B.x), Math.abs(state.B.y), Math.abs(Rr.x), Math.abs(Rr.y));
      view.scale = Math.min(view.w, view.h) / 2 / (need + 1.2);
    }
    ctx.clearRect(0, 0, view.w, view.h);
    drawGrid(ctx);

    const cA = PHYS.cssVar("--vecA"), cB = PHYS.cssVar("--vecB"), cR = PHYS.cssVar("--res");
    const O = toPx({ x: 0, y: 0 });
    const A = toPx(state.A);
    const sub = state.mode === "sub";
    const Bv = sub ? { x: -state.B.x, y: -state.B.y } : state.B; // the vector actually added
    const t = easeInOut(state.anim);
    const R = resultant();

    // Parallelogram guide (both from origin)
    if (state.showParallelogram) {
      const Bo = toPx(Bv), Rp = toPx(R);
      ctx.save();
      ctx.fillStyle = cR; ctx.globalAlpha = 0.07;
      ctx.beginPath(); ctx.moveTo(O.x, O.y); ctx.lineTo(A.x, A.y); ctx.lineTo(Rp.x, Rp.y); ctx.lineTo(Bo.x, Bo.y); ctx.closePath(); ctx.fill();
      ctx.restore();
      PHYS.drawArrow(ctx, O.x, O.y, Bo.x, Bo.y, cB, { alpha: 0.35, dash: [5, 5], width: 2 });
    }

    // Original B from origin (faded when subtracting)
    const Bo = toPx(state.B);
    PHYS.drawArrow(ctx, O.x, O.y, Bo.x, Bo.y, cB, { alpha: sub ? 0.3 : 0.45, width: 2.5 });
    midLabel(ctx, "B", O, Bo, cB, -1);

    // −B from origin (dashed)
    if (sub) {
      const nB = toPx(Bv);
      PHYS.drawArrow(ctx, O.x, O.y, nB.x, nB.y, cB, { dash: [7, 6], width: 2.5, alpha: 0.85 });
      midLabel(ctx, "−B", O, nB, cB, -1);
    }

    // A
    PHYS.drawArrow(ctx, O.x, O.y, A.x, A.y, cA, { width: 3.5 });
    midLabel(ctx, "A", O, A, cA, 1);

    // Moving copy of B (or −B): from origin → to the tip of A
    const start = { x: state.A.x * t, y: state.A.y * t };
    const s1 = toPx(start), s2 = toPx({ x: start.x + Bv.x, y: start.y + Bv.y });
    PHYS.drawArrow(ctx, s1.x, s1.y, s2.x, s2.y, cB, { width: 3.5 });
    if (t > 0.98) midLabel(ctx, sub ? "−B" : "B", s1, s2, cB, 1);

    // Resultant
    if (t > 0.98) {
      const Rp = toPx(R);
      PHYS.drawArrow(ctx, O.x, O.y, Rp.x, Rp.y, cR, { width: 4, glow: true });
      midLabel(ctx, "R", O, Rp, cR, -1);
    }

    // Handles
    handle(ctx, A, cA, drag === "A");
    handle(ctx, Bo, cB, drag === "B");
    // Origin dot
    ctx.fillStyle = PHYS.cssVar("--text"); ctx.beginPath(); ctx.arc(O.x, O.y, 3, 0, 7); ctx.fill();
  }

  function handle(ctx, p, color, active) {
    ctx.save();
    ctx.strokeStyle = color; ctx.lineWidth = 2; ctx.globalAlpha = active ? 0.9 : 0.5;
    ctx.beginPath(); ctx.arc(p.x, p.y, active ? 15 : 12, 0, Math.PI * 2); ctx.stroke();
    ctx.restore();
  }

  const easeInOut = (x) => (x < 0.5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2);

  function updateUI() {
    sliders.Ax.value = state.A.x; sliders.Ay.value = state.A.y;
    sliders.Bx.value = state.B.x; sliders.By.value = state.B.y;
    root.querySelector('[data-o="Ax"]').textContent = fmt(state.A.x);
    root.querySelector('[data-o="Ay"]').textContent = fmt(state.A.y);
    root.querySelector('[data-o="Bx"]').textContent = fmt(state.B.x);
    root.querySelector('[data-o="By"]').textContent = fmt(state.B.y);

    const sub = state.mode === "sub";
    const op = sub ? "−" : "+";
    const R = resultant();
    const mag = Math.hypot(R.x, R.y);
    let angTxt;
    if (mag < 1e-9) angTxt = "לא מוגדרת (R = 0)";
    else {
      let a = (Math.atan2(R.y, R.x) * 180) / Math.PI;
      if (a < 0) a += 360;
      angTxt = fmt(a, 1) + "°";
    }
    const magA = Math.hypot(state.A.x, state.A.y), magB = Math.hypot(state.B.x, state.B.y);
    const sign = (n) => (n < 0 ? "(" + fmt(n) + ")" : fmt(n));
    readout.innerHTML = `
      <div class="row"><span class="k">|A| , |B|</span><span>${fmt(magA, 2)} , ${fmt(magB, 2)}</span></div>
      <div class="row"><span class="k">Rx = Ax ${op} Bx</span><span>${fmt(state.A.x)} ${op} ${sign(state.B.x)} = <b>${fmt(R.x)}</b></span></div>
      <div class="row"><span class="k">Ry = Ay ${op} By</span><span>${fmt(state.A.y)} ${op} ${sign(state.B.y)} = <b>${fmt(R.y)}</b></span></div>
      <div class="row"><span class="k">|R| = √(Rx² + Ry²)</span><b style="color:var(--res)">${fmt(mag, 2)}</b></div>
      <div class="row"><span class="k">θ (from +x)</span><b>${angTxt}</b></div>`;
    root.querySelector("[data-legend-r]").textContent = sub ? "R = A − B = A + (−B)" : "R = A + B";
    root.querySelector("[data-legend-b]").textContent = sub ? "B , −B" : "B";
    root.querySelectorAll("[data-mode]").forEach((b) => { b.setAttribute("aria-pressed", String(b.dataset.mode === state.mode)); b.disabled = LOCK.has("mode"); });
    ["A", "B"].forEach((v) => {
      if (!LOCK.has(v)) return;
      [sliders[v + "x"], sliders[v + "y"]].forEach((el) => { el.disabled = true; el.closest(".slider-row").classList.add("is-locked"); });
    });
    // a control group with nothing left to change is just clutter
    root.querySelectorAll(".control-group").forEach((g) => {
      const ins = [...g.querySelectorAll("input, button[data-mode]")].filter((i) => !i.closest("[hidden]"));
      g.classList.toggle("all-locked", ins.length > 0 && ins.every((i) => i.disabled));
    });
  }

  function animate() {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) { state.anim = 1; draw(); return; }
    state.anim = 0;
    animStart = performance.now();
    const step = (now) => {
      state.anim = Math.min(1, (now - animStart) / 1100);
      draw();
      if (state.anim < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }

  // Events --------------------------------------------------------
  root.querySelectorAll("[data-mode]").forEach((b) =>
    b.addEventListener("click", () => {
      if (state.mode === b.dataset.mode) return;
      state.mode = b.dataset.mode; updateUI(); animate(); notify();
    }));
  root.querySelector('[data-act="replay"]').addEventListener("click", animate);
  root.querySelector('[data-act="para"]').addEventListener("change", (e) => { state.showParallelogram = e.target.checked; draw(); });
  Object.entries(sliders).forEach(([k, el]) =>
    el.addEventListener("input", () => {
      state[k[0]][k[1]] = parseFloat(el.value);
      state.anim = 1; updateUI(); draw(); notify();
    }));

  const snap = (v) => Math.max(-8, Math.min(8, Math.round(v * 2) / 2));
  function pointerPos(e) {
    const r = canvas.getBoundingClientRect();
    return { x: e.clientX - r.left, y: e.clientY - r.top };
  }
  canvas.addEventListener("pointerdown", (e) => {
    const p = pointerPos(e);
    const a = toPx(state.A), b = toPx(state.B);
    const da = Math.hypot(p.x - a.x, p.y - a.y), db = Math.hypot(p.x - b.x, p.y - b.y);
    const hit = 26;
    const dA = LOCK.has("A") ? Infinity : da, dB = LOCK.has("B") ? Infinity : db;
    if (Math.min(dA, dB) > hit) return;
    drag = dA <= dB ? "A" : "B";
    canvas.setPointerCapture(e.pointerId);
    state.anim = 1;
    e.preventDefault();
    draw();
  });
  canvas.addEventListener("pointermove", (e) => {
    const p = pointerPos(e);
    if (!drag) {
      const a = toPx(state.A), b = toPx(state.B);
      const near = Math.min(Math.hypot(p.x - a.x, p.y - a.y), Math.hypot(p.x - b.x, p.y - b.y)) < 26;
      canvas.style.cursor = near ? "grab" : "default";
      return;
    }
    canvas.style.cursor = "grabbing";
    const w = toWorld(p.x, p.y);
    state[drag] = { x: snap(w.x), y: snap(w.y) };
    updateUI(); draw(); notify();
  });
  const end = () => { if (drag) { drag = null; draw(); } };
  canvas.addEventListener("pointerup", end);
  canvas.addEventListener("pointercancel", end);

  let lastW = 0;
  const ro = new ResizeObserver(() => {
    const w = canvas.parentElement.clientWidth;
    if (w === lastW) return;
    lastW = w; layout(); draw();
  });
  ro.observe(canvas.parentElement);
  layout(); updateUI(); draw();

  return {
    redraw: () => { layout(); draw(); },
    destroy: () => ro.disconnect(),
    getState,
    set(v) { if (v.A) state.A = { ...v.A }; if (v.B) state.B = { ...v.B }; if (v.mode) state.mode = v.mode; state.anim = 1; updateUI(); draw(); }
  };
};

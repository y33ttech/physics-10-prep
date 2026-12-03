/* ============================================================
   Angle explorer: why A_x = A cos θ and A_y = A sin θ.
   Turn the angle and the length; the right triangle, both
   components and their formulas update live.
   ============================================================ */
window.PHYS = window.PHYS || {};

PHYS.createAngleSim = function (root, opts) {
  opts = opts || {};
  const s = { L: 20, deg: 30, ...(opts.init || {}) };
  const LOCK = new Set(opts.lock || []);

  root.innerHTML = `
    <div class="angle-sim">
      <div class="canvas-wrap"><canvas aria-label="וקטור עם רכיבים אופקי ואנכי"></canvas></div>
      <div class="angle-controls">
        <div class="slider-row"><label>זווית <span class="ltr">θ</span></label><input type="range" min="0" max="90" step="1" data-k="deg"><output data-o="deg"></output></div>
        <div class="slider-row"><label>אורך <span class="ltr">A</span></label><input type="range" min="5" max="20" step="1" data-k="L"><output data-o="L"></output></div>
      </div>
      <div class="angle-readout">
        <div class="comp comp-x"><span class="comp-label">רכיב אופקי</span><span class="ltr comp-val" data-o="Ax"></span><span class="ltr comp-f" data-o="fx"></span></div>
        <div class="comp comp-y"><span class="comp-label">רכיב אנכי</span><span class="ltr comp-val" data-o="Ay"></span><span class="ltr comp-f" data-o="fy"></span></div>
      </div>
      <p class="canvas-hint">שימו לב: כשהזווית גדלה, הרכיב האופקי קטן והאנכי גדל – אבל אורך החץ לא משתנה. ב-$0^\\circ$ כל הווקטור אופקי, ב-$90^\\circ$ כולו אנכי.</p>
    </div>`;

  const canvas = root.querySelector("canvas");
  const inputs = {};
  root.querySelectorAll("[data-k]").forEach((el) => { inputs[el.dataset.k] = el; if (LOCK.has(el.dataset.k)) { el.disabled = true; el.closest(".slider-row").classList.add("is-locked"); } });
  const fmt = (n) => (Math.round(n * 100) / 100).toFixed(2).replace(/\.?0+$/, "");

  function draw() {
    const w = canvas.parentElement.clientWidth;
    const { ctx, h } = PHYS.fitCanvas(canvas, Math.round(Math.max(220, Math.min(w * 0.62, 340))));
    ctx.clearRect(0, 0, w, h);
    const pad = 36, ox = pad + 10, oy = h - pad;
    const scale = Math.min((w - ox - 20) / 21, (oy - 20) / 21);
    const th = (s.deg * Math.PI) / 180;
    const ax = s.L * Math.cos(th), ay = s.L * Math.sin(th);
    const X = (x) => ox + x * scale, Y = (y) => oy - y * scale;
    const grid = PHYS.cssVar("--grid"), strong = PHYS.cssVar("--grid-strong"), dim = PHYS.cssVar("--text-faint");
    ctx.lineWidth = 1;
    for (let i = 0; i <= 20; i += 2) {
      ctx.strokeStyle = i ? grid : strong;
      ctx.beginPath(); ctx.moveTo(X(i), Y(0)); ctx.lineTo(X(i), Y(20)); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(X(0), Y(i)); ctx.lineTo(X(20), Y(i)); ctx.stroke();
    }
    ctx.fillStyle = dim; ctx.font = "10px 'JetBrains Mono', monospace"; ctx.textAlign = "center"; ctx.textBaseline = "top";
    for (let i = 4; i <= 20; i += 4) ctx.fillText(String(i), X(i), Y(0) + 4);
    ctx.textAlign = "right"; ctx.textBaseline = "middle";
    for (let i = 4; i <= 20; i += 4) ctx.fillText(String(i), X(0) - 5, Y(i));

    const cX = PHYS.cssVar("--vecA"), cY = PHYS.cssVar("--vecB"), cR = PHYS.cssVar("--res");
    // components (the right triangle's legs)
    PHYS.drawArrow(ctx, X(0), Y(0), X(ax), Y(0), cX, { width: 4 });
    ctx.save(); ctx.setLineDash([6, 5]); ctx.strokeStyle = cY; ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.moveTo(X(ax), Y(0)); ctx.lineTo(X(ax), Y(ay)); ctx.stroke(); ctx.restore();
    PHYS.drawArrow(ctx, X(0), Y(0), X(0), Y(ay), cY, { width: 4 });
    // right-angle mark
    if (ax * scale > 14 && ay * scale > 14) {
      ctx.strokeStyle = dim; ctx.lineWidth = 1.2;
      ctx.beginPath(); ctx.moveTo(X(ax) - 10, Y(0)); ctx.lineTo(X(ax) - 10, Y(0) - 10); ctx.lineTo(X(ax), Y(0) - 10); ctx.stroke();
    }
    // the vector itself
    PHYS.drawArrow(ctx, X(0), Y(0), X(ax), Y(ay), cR, { width: 4.5, glow: true });
    // angle arc
    ctx.strokeStyle = PHYS.cssVar("--acc"); ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(X(0), Y(0), 34, -th, 0); ctx.stroke();
    ctx.fillStyle = PHYS.cssVar("--acc"); ctx.font = "700 13px 'JetBrains Mono', monospace"; ctx.textAlign = "left"; ctx.textBaseline = "middle";
    ctx.fillText(`θ=${s.deg}°`, X(0) + 40, Y(0) - 12);
    // labels
    ctx.font = "700 13px 'JetBrains Mono', monospace";
    ctx.fillStyle = cX; ctx.textAlign = "center"; ctx.textBaseline = "top"; ctx.fillText("Ax", X(ax / 2), Y(0) + 16);
    ctx.fillStyle = cY; ctx.textAlign = "right"; ctx.textBaseline = "middle"; ctx.fillText("Ay", X(0) - 22, Y(ay / 2));
    ctx.fillStyle = cR; ctx.textAlign = "left"; ctx.fillText(`A=${s.L}`, X(ax / 2) + 8, Y(ay / 2) - 12);
  }
  function update() {
    inputs.deg.value = s.deg; inputs.L.value = s.L;
    const th = (s.deg * Math.PI) / 180;
    root.querySelector('[data-o="deg"]').textContent = s.deg + "°";
    root.querySelector('[data-o="L"]').textContent = s.L;
    root.querySelector('[data-o="Ax"]').textContent = fmt(s.L * Math.cos(th));
    root.querySelector('[data-o="Ay"]').textContent = fmt(s.L * Math.sin(th));
    root.querySelector('[data-o="fx"]').textContent = `${s.L}·cos(${s.deg}°)`;
    root.querySelector('[data-o="fy"]').textContent = `${s.L}·sin(${s.deg}°)`;
    draw();
  }
  Object.entries(inputs).forEach(([k, el]) => el.addEventListener("input", () => { s[k] = +el.value; update(); if (opts.onChange) opts.onChange({ ...s }); }));
  let lastW = 0;
  const ro = new ResizeObserver(() => { const w = root.clientWidth; if (w && w !== lastW) { lastW = w; draw(); } });
  ro.observe(root);
  update();
  if (PHYS.renderMath) PHYS.renderMath(root.querySelector(".canvas-hint"));
  return {
    redraw: draw,
    destroy: () => ro.disconnect(),
    getState: () => ({ ...s, Ax: s.L * Math.cos((s.deg * Math.PI) / 180), Ay: s.L * Math.sin((s.deg * Math.PI) / 180) }),
    set(v) { Object.assign(s, v); update(); }
  };
};

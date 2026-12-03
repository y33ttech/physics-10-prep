/* ============================================================
   1D horizontal kinematics lab.
   mode "cv": constant velocity (a locked to 0), optional 2nd body
              for meeting / chase problems.
   mode "ca": constant acceleration, optional "stops at rest".
   Synced track + x(t), v(t) (+ a(t)) graphs. No vertical motion.
   ============================================================ */
window.PHYS = window.PHYS || {};

PHYS.createKinSim = function (root, opts) {
  const MODE = opts.mode; // "cv" | "ca"
  const T = 10;
  const s = {
    x0: 0, v0: 5, a: MODE === "ca" ? 1 : 0, t: 0, playing: false,
    stopAtRest: false,
    twoBodies: false, xB: 60, vB: -4
  };
  // Lesson API: opts.init presets values, opts.lock disables controls,
  // opts.hidePresets hides the scenario buttons, opts.onChange(state) fires on input.
  Object.assign(s, opts.init || {});
  const LOCK = new Set(opts.lock || []);

  const PRESETS = MODE === "cv"
    ? [
        { name: "נסיעה במהירות קבועה", set: { x0: 0, v0: 5, twoBodies: false } },
        { name: "נסיעה אחורה (v < 0)", set: { x0: 40, v0: -4, twoBodies: false } },
        { name: "מפגש – זו לקראת זו", set: { x0: 0, v0: 6, twoBodies: true, xB: 80, vB: -4 } },
        { name: "מרדף – השגה", set: { x0: 0, v0: 8, twoBodies: true, xB: 30, vB: 4 } }
      ]
    : [
        { name: "נסיעה במהירות קבועה", set: { x0: 0, v0: 5, a: 0, stopAtRest: false } },
        { name: "האצה ממנוחה", set: { x0: 0, v0: 0, a: 2, stopAtRest: false } },
        { name: "בלימה עד עצירה (תאוטה)", set: { x0: 0, v0: 12, a: -3, stopAtRest: true } },
        { name: "האטה והיפוך כיוון", set: { x0: 0, v0: 12, a: -3, stopAtRest: false } }
      ];

  const fmt = (n, d = 1) => {
    let v = Math.abs(n) < 5e-10 ? 0 : n;
    const str = Number.isInteger(v) ? String(v) : v.toFixed(d);
    return str === "-0.0" || str === "-0" ? "0" : str.replace("-", "−");
  };

  root.innerHTML = `
    <div class="sim">
      <div class="sim-stage">
        <div class="canvas-wrap"><canvas data-c="track" aria-label="מסלול אופקי עם הגוף הנע"></canvas></div>
        <div class="scrubber">
          <span class="btn-row" style="flex-wrap:nowrap"><button type="button" class="btn btn-sm btn-primary" data-act="play" aria-label="הפעלה">${PHYS.icon("play")} הפעלה</button><button type="button" class="btn btn-sm" data-act="reset" aria-label="איפוס לזמן אפס">${PHYS.icon("reset")} איפוס</button></span>
          <input type="range" min="0" max="${T}" step="0.01" value="0" data-act="scrub" aria-label="ציר זמן">
          <output data-o="t">t = 0.00 s</output>
        </div>
        <div class="legend">
          <span><i class="swatch" style="background:var(--vel)"></i>מהירות <span class="ltr">v</span></span>
          ${MODE === "ca" ? '<span><i class="swatch" style="background:var(--acc)"></i>תאוצה <span class="ltr">a</span></span>' : ""}
          <span><i class="swatch" style="background:var(--text-faint)"></i>סימון כל שנייה</span>
          ${MODE === "cv" ? '<span data-legend-b hidden><i class="swatch" style="background:var(--vecB)"></i>גוף B</span>' : ""}
        </div>
        <div class="callout callout-ok meet-banner" data-meet hidden></div>
        <div class="kin-graphs ${MODE === "ca" ? "three" : ""}">
          <div><p class="graph-title">מקום-זמן <span class="ltr">x(t)</span></p><div class="canvas-wrap"><canvas data-c="gx"></canvas></div></div>
          <div><p class="graph-title">מהירות-זמן <span class="ltr">v(t)</span> · שטח = העתק</p><div class="canvas-wrap"><canvas data-c="gv"></canvas></div></div>
          ${MODE === "ca" ? '<div><p class="graph-title">תאוצה-זמן <span class="ltr">a(t)</span></p><div class="canvas-wrap"><canvas data-c="ga"></canvas></div></div>' : ""}
        </div>
      </div>

      <div class="controls">
        <div class="control-group">
          <h4>תרחישים מוכנים</h4>
          <div class="preset-row">${PRESETS.map((p, i) => `<button type="button" class="btn" data-preset="${i}">${p.name}</button>`).join("")}</div>
        </div>
        <div class="control-group">
          <h4><i class="swatch" style="background:var(--vecA)"></i>${MODE === "cv" ? "גוף A" : "תנאי התחלה"}</h4>
          <div class="slider-row"><label class="ltr">x₀</label><input type="range" min="-50" max="50" step="1" data-k="x0"><output data-o="x0"></output></div>
          <div class="slider-row"><label class="ltr">${MODE === "cv" ? "v" : "v₀"}</label><input type="range" min="-15" max="15" step="0.5" data-k="v0"><output data-o="v0"></output></div>
          ${MODE === "ca" ? `
          <div class="slider-row"><label class="ltr">a</label><input type="range" min="-5" max="5" step="0.5" data-k="a"><output data-o="a"></output></div>
          <label class="toggle" style="margin-top:6px"><input type="checkbox" data-k="stopAtRest"> בלימה: נעצר ונשאר כשמגיע ל-<span class="ltr nowrap">v = 0</span></label>` : `
          <p class="canvas-hint" style="margin:4px 0 0">בתנועה שוות מהירות <span class="ltr">a = 0</span> (נעול).</p>`}
        </div>
        ${MODE === "cv" ? `
        <div class="control-group">
          <label class="toggle"><input type="checkbox" data-k="twoBodies"> <b>הוספת גוף B</b> (בעיות מפגש)</label>
          <div data-b-controls hidden>
            <div class="slider-row"><label class="ltr">x₀B</label><input type="range" min="-50" max="100" step="1" data-k="xB"><output data-o="xB"></output></div>
            <div class="slider-row"><label class="ltr">vB</label><input type="range" min="-15" max="15" step="0.5" data-k="vB"><output data-o="vB"></output></div>
          </div>
        </div>` : ""}
        <div class="control-group">
          <h4>מדידות בזמן <span class="ltr" data-o="tt"></span></h4>
          <div class="readout" data-readout></div>
        </div>
        <div class="control-group">
          <h4>הנוסחה עכשיו</h4>
          <div class="readout" data-eq style="line-height:1.7"></div>
        </div>
      </div>
    </div>`;

  const $ = (sel) => root.querySelector(sel);
  const canvases = { track: $('[data-c="track"]'), gx: $('[data-c="gx"]'), gv: $('[data-c="gv"]'), ga: $('[data-c="ga"]') };
  const playBtn = $('[data-act="play"]');
  const scrub = $('[data-act="scrub"]');

  /* ---------- physics ---------- */
  function stopTime() {
    // time when v crosses 0 in (0, T), else null
    if (s.a === 0) return null;
    const ts = -s.v0 / s.a;
    return ts > 1e-9 && ts < T ? ts : null;
  }
  function stateAt(t) {
    const ts = stopTime();
    if (s.stopAtRest && ts !== null && t > ts) {
      return { x: s.x0 + s.v0 * ts + 0.5 * s.a * ts * ts, v: 0, a: 0 };
    }
    return { x: s.x0 + s.v0 * t + 0.5 * s.a * t * t, v: s.v0 + s.a * t, a: s.a };
  }
  const xB = (t) => s.xB + s.vB * t;
  function distanceTo(t) {
    const ts = stopTime();
    if (ts !== null && ts < t) {
      const xs = stateAt(ts).x;
      return Math.abs(xs - s.x0) + Math.abs(stateAt(t).x - xs);
    }
    return Math.abs(stateAt(t).x - s.x0);
  }
  function meeting() {
    if (MODE !== "cv" || !s.twoBodies) return null;
    if (s.v0 === s.vB) return { never: true, same: s.x0 === s.xB };
    const tm = (s.xB - s.x0) / (s.v0 - s.vB);
    if (tm < 0 || tm > T) return { never: true, outside: tm };
    return { t: tm, x: s.x0 + s.v0 * tm };
  }

  /* ---------- helpers ---------- */
  function niceStep(range, target) {
    const raw = range / target;
    const p = Math.pow(10, Math.floor(Math.log10(raw)));
    const m = raw / p;
    return (m < 1.5 ? 1 : m < 3 ? 2 : m < 7 ? 5 : 10) * p;
  }
  function rangeOf(fn, includeZero, extra) {
    let lo = Infinity, hi = -Infinity;
    for (let i = 0; i <= 200; i++) { const y = fn((i / 200) * T); lo = Math.min(lo, y); hi = Math.max(hi, y); }
    if (extra) for (const e of extra) { lo = Math.min(lo, e); hi = Math.max(hi, e); }
    if (includeZero) { lo = Math.min(lo, 0); hi = Math.max(hi, 0); }
    if (hi - lo < 1e-6) { lo -= 1; hi += 1; }
    const pad = (hi - lo) * 0.1;
    return [lo - pad, hi + pad];
  }

  const views = {};
  function fitAll() {
    const tw = canvases.track.parentElement.clientWidth;
    views.track = PHYS.fitCanvas(canvases.track, MODE === "cv" && s.twoBodies ? 210 : 140);
    ["gx", "gv", "ga"].forEach((k) => {
      if (!canvases[k]) return;
      const w = canvases[k].parentElement.clientWidth;
      views[k] = PHYS.fitCanvas(canvases[k], Math.round(Math.max(150, Math.min(w * 0.62, 220))));
    });
    return tw;
  }

  /* ---------- track ---------- */
  function drawTrack() {
    const { ctx, w, h } = views.track;
    ctx.clearRect(0, 0, w, h);
    const text = PHYS.cssVar("--text"), dim = PHYS.cssVar("--text-faint"), grid = PHYS.cssVar("--grid-strong");
    const cA = PHYS.cssVar("--vecA"), cB = PHYS.cssVar("--vecB"), cV = PHYS.cssVar("--vel"), cAcc = PHYS.cssVar("--acc");
    const extra = s.twoBodies && MODE === "cv" ? [xB(0), xB(T)] : [];
    for (let i = 0; i <= 40; i++) extra.push(stateAt((i / 40) * T).x);
    let lo = Math.min(...extra, s.x0), hi = Math.max(...extra, s.x0);
    if (hi - lo < 10) { const m = (hi + lo) / 2; lo = m - 5; hi = m + 5; }
    const pad = (hi - lo) * 0.08; lo -= pad; hi += pad;
    const L = 28, Rr = w - 28;
    const X = (x) => L + ((x - lo) / (hi - lo)) * (Rr - L);
    const two = MODE === "cv" && s.twoBodies;
    const roadY = h - 34;

    // road / ruler
    ctx.strokeStyle = grid; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(L - 10, roadY); ctx.lineTo(Rr + 10, roadY); ctx.stroke();
    const step = niceStep(hi - lo, Math.max(4, Math.floor(w / 70)));
    ctx.fillStyle = dim; ctx.font = "11px 'JetBrains Mono', monospace"; ctx.textAlign = "center"; ctx.textBaseline = "top";
    for (let v = Math.ceil(lo / step) * step; v <= hi; v += step) {
      const px = X(v);
      ctx.strokeStyle = Math.abs(v) < 1e-9 ? text : grid;
      ctx.lineWidth = Math.abs(v) < 1e-9 ? 2 : 1;
      ctx.beginPath(); ctx.moveTo(px, roadY - 5); ctx.lineTo(px, roadY + 5); ctx.stroke();
      ctx.fillText(fmt(+v.toFixed(6), 0), px, roadY + 8);
    }
    ctx.textAlign = "right"; ctx.fillText("x (m)", w - 4, roadY + 20);
    // positive direction arrow
    ctx.textAlign = "left"; ctx.fillStyle = dim; ctx.fillText("+ →", 6, roadY + 20);

    // ticker-tape: a dot every whole second
    const bodyY = two ? [roadY - 92, roadY - 22] : [roadY - 22];
    for (let k = 0; k <= Math.floor(s.t + 1e-9); k++) {
      const px = X(stateAt(k).x);
      ctx.fillStyle = dim; ctx.globalAlpha = 0.65;
      ctx.beginPath(); ctx.arc(px, roadY, 3.2, 0, 7); ctx.fill();
      if (two) { ctx.beginPath(); ctx.arc(X(xB(k)), roadY - 70, 3.2, 0, 7); ctx.fill(); }
      ctx.globalAlpha = 1;
    }

    const st = stateAt(s.t);
    drawCar(ctx, X(st.x), bodyY[two ? 1 : 0], cA, "A");
    // velocity & acceleration arrows (pixels per unit chosen for readability)
    const vScale = Math.min(9, (w * 0.2) / 15);
    const yA = bodyY[two ? 1 : 0];
    if (Math.abs(st.v) > 0.01) PHYS.drawArrow(ctx, X(st.x), yA - 24, X(st.x) + st.v * vScale, yA - 24, cV, { width: 3, head: 10 });
    if (MODE === "ca" && Math.abs(st.a) > 0.01) PHYS.drawArrow(ctx, X(st.x), yA - 38, X(st.x) + st.a * vScale * 2.2, yA - 38, cAcc, { width: 3, head: 10 });
    ctx.font = "600 12px 'JetBrains Mono', monospace"; ctx.textBaseline = "middle";
    if (Math.abs(st.v) > 0.01) { ctx.fillStyle = cV; ctx.textAlign = st.v > 0 ? "left" : "right"; ctx.fillText("v", X(st.x) + st.v * vScale + (st.v > 0 ? 6 : -6), yA - 24); }
    if (MODE === "ca" && Math.abs(st.a) > 0.01) { ctx.fillStyle = cAcc; ctx.textAlign = st.a > 0 ? "left" : "right"; ctx.fillText("a", X(st.x) + st.a * vScale * 2.2 + (st.a > 0 ? 6 : -6), yA - 38); }

    if (two) {
      const xb = xB(s.t);
      drawCar(ctx, X(xb), bodyY[0], cB, "B");
      if (Math.abs(s.vB) > 0.01) {
        PHYS.drawArrow(ctx, X(xb), bodyY[0] - 24, X(xb) + s.vB * vScale, bodyY[0] - 24, cV, { width: 3, head: 10 });
      }
      const m = meeting();
      if (m && !m.never) {
        ctx.save(); ctx.strokeStyle = PHYS.cssVar("--res"); ctx.setLineDash([4, 4]); ctx.lineWidth = 1.5;
        ctx.beginPath(); ctx.moveTo(X(m.x), 8); ctx.lineTo(X(m.x), roadY); ctx.stroke(); ctx.restore();
        ctx.fillStyle = PHYS.cssVar("--res"); ctx.font = "600 11px 'JetBrains Mono', monospace"; ctx.textAlign = "center"; ctx.textBaseline = "top";
        ctx.fillText("מפגש", X(m.x), 2);
      }
    }
  }
  function drawCar(ctx, px, py, color, name) {
    ctx.save();
    ctx.fillStyle = color;
    ctx.shadowColor = color; ctx.shadowBlur = 10;
    roundRect(ctx, px - 16, py - 10, 32, 18, 6); ctx.fill();
    ctx.shadowBlur = 0;
    ctx.fillStyle = PHYS.cssVar("--bg");
    ctx.beginPath(); ctx.arc(px - 9, py + 9, 4.5, 0, 7); ctx.arc(px + 9, py + 9, 4.5, 0, 7); ctx.fill();
    ctx.fillStyle = color;
    ctx.beginPath(); ctx.arc(px - 9, py + 9, 2.5, 0, 7); ctx.arc(px + 9, py + 9, 2.5, 0, 7); ctx.fill();
    ctx.fillStyle = PHYS.cssVar("--bg"); ctx.font = "800 11px 'JetBrains Mono', monospace"; ctx.textAlign = "center"; ctx.textBaseline = "middle";
    ctx.fillText(name, px, py - 1);
    ctx.restore();
  }
  function roundRect(ctx, x, y, w, h, r) {
    ctx.beginPath(); ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath();
  }

  /* ---------- graphs ---------- */
  function plot(key, fn, color, yLabel, opt) {
    const v = views[key]; if (!v) return;
    const { ctx, w, h } = v;
    opt = opt || {};
    ctx.clearRect(0, 0, w, h);
    const dim = PHYS.cssVar("--text-faint"), grid = PHYS.cssVar("--grid"), strong = PHYS.cssVar("--grid-strong");
    const padL = 44, padR = 12, padT = 12, padB = 26;
    const [lo, hi] = rangeOf(fn, true, opt.extraFns ? opt.extraFns.flatMap((f) => [f(0), f(T)]) : null);
    const X = (t) => padL + (t / T) * (w - padL - padR);
    const Y = (y) => padT + (1 - (y - lo) / (hi - lo)) * (h - padT - padB);

    // grid + ticks
    ctx.font = "10px 'JetBrains Mono', monospace"; ctx.fillStyle = dim; ctx.lineWidth = 1;
    ctx.textAlign = "center"; ctx.textBaseline = "top";
    for (let t = 0; t <= T; t += 2) {
      ctx.strokeStyle = grid; ctx.beginPath(); ctx.moveTo(X(t), padT); ctx.lineTo(X(t), h - padB); ctx.stroke();
      ctx.fillText(String(t), X(t), h - padB + 4);
    }
    const ys = niceStep(hi - lo, 4);
    ctx.textAlign = "right"; ctx.textBaseline = "middle";
    for (let y = Math.ceil(lo / ys) * ys; y <= hi; y += ys) {
      ctx.strokeStyle = Math.abs(y) < 1e-9 ? strong : grid;
      ctx.lineWidth = Math.abs(y) < 1e-9 ? 1.5 : 1;
      ctx.beginPath(); ctx.moveTo(padL, Y(y)); ctx.lineTo(w - padR, Y(y)); ctx.stroke();
      ctx.fillText(fmt(+y.toFixed(6), ys < 1 ? 1 : 0), padL - 5, Y(y));
    }
    ctx.textAlign = "left"; ctx.textBaseline = "top"; ctx.fillText(yLabel, 4, 0);
    ctx.textAlign = "right"; ctx.textBaseline = "bottom"; ctx.fillText("t (s)", w - padR, h - 1);

    // shaded signed area from 0 → current t
    if (opt.area) {
      const pos = PHYS.cssVar("--res"), neg = PHYS.cssVar("--bad");
      const N = 120;
      for (let i = 0; i < N; i++) {
        const t1 = (i / N) * s.t, t2 = ((i + 1) / N) * s.t;
        const y1 = fn(t1), y2 = fn(t2);
        ctx.fillStyle = (y1 + y2) / 2 >= 0 ? pos : neg;
        ctx.globalAlpha = 0.22;
        ctx.beginPath(); ctx.moveTo(X(t1), Y(0)); ctx.lineTo(X(t1), Y(y1)); ctx.lineTo(X(t2), Y(y2)); ctx.lineTo(X(t2), Y(0)); ctx.closePath(); ctx.fill();
      }
      ctx.globalAlpha = 1;
    }

    const curve = (f, col, alpha, upTo, width) => {
      ctx.save(); ctx.strokeStyle = col; ctx.globalAlpha = alpha; ctx.lineWidth = width; ctx.lineJoin = "round";
      ctx.beginPath();
      const N = 200;
      for (let i = 0; i <= N; i++) {
        const t = (i / N) * upTo;
        const px = X(t), py = Y(f(t));
        i ? ctx.lineTo(px, py) : ctx.moveTo(px, py);
      }
      ctx.stroke(); ctx.restore();
    };
    if (opt.extraFns) opt.extraFns.forEach((f, i) => { curve(f, opt.extraColors[i], 0.3, T, 2); curve(f, opt.extraColors[i], 1, s.t, 2.5); });
    curve(fn, color, 0.3, T, 2);
    curve(fn, color, 1, s.t, 3);
    if (opt.extraFns) opt.extraFns.forEach((f, i) => dot(ctx, X(s.t), Y(f(s.t)), opt.extraColors[i]));
    dot(ctx, X(s.t), Y(fn(s.t)), color);
    if (opt.mark) {
      ctx.save(); ctx.strokeStyle = PHYS.cssVar("--res"); ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(X(opt.mark.t), Y(opt.mark.y), 7, 0, 7); ctx.stroke(); ctx.restore();
    }
  }
  function dot(ctx, x, y, color) {
    ctx.fillStyle = color; ctx.beginPath(); ctx.arc(x, y, 5, 0, 7); ctx.fill();
    ctx.strokeStyle = PHYS.cssVar("--card-solid"); ctx.lineWidth = 2; ctx.stroke();
  }

  /* ---------- readouts ---------- */
  function statusText(st) {
    if (Math.abs(st.v) < 1e-6) return Math.abs(st.a) < 1e-6 ? "עומד" : "עוצר לרגע (v = 0)";
    if (Math.abs(st.a) < 1e-6) return "מהירות קבועה";
    return st.a * st.v > 0 ? "מאיץ ↑ (a ו-v באותו כיוון)" : "מאט ↓ (a נגד v)";
  }
  function updateReadout() {
    const st = stateAt(s.t);
    const dx = st.x - s.x0;
    const two = MODE === "cv" && s.twoBodies;
    const rows = [
      ["x (A)", fmt(st.x, 2) + " m"],
      [MODE === "cv" ? "v" : "v", fmt(st.v, 2) + " m/s"]
    ];
    if (MODE === "ca") rows.push(["a", fmt(st.a, 2) + " m/s²"]);
    rows.push(["Δx (העתק)", fmt(dx, 2) + " m"]);
    rows.push(["דרך", fmt(distanceTo(s.t), 2) + " m"]);
    if (two) rows.push(["x (B)", fmt(xB(s.t), 2) + " m"], ["מרחק A↔B", fmt(Math.abs(xB(s.t) - st.x), 2) + " m"]);
    $("[data-readout]").innerHTML =
      rows.map(([k, v]) => `<div class="row"><span class="k">${k}</span><b>${v}</b></div>`).join("") +
      `<div class="row"><span class="k">מצב</span><b style="color:var(--acc)">${statusText(st)}</b></div>`;
    $('[data-o="tt"]').textContent = "t = " + s.t.toFixed(2) + " s";
    $('[data-o="t"]').textContent = "t = " + s.t.toFixed(2) + " s";
    scrub.value = s.t;

    const sgn = (n) => (n < 0 ? " − " + fmt(-n) : " + " + fmt(n));
    let eq;
    if (MODE === "cv") {
      eq = `<div>x(t) = ${fmt(s.x0)}${sgn(s.v0)}·t</div>`;
      if (two) eq += `<div style="color:var(--vecB)">xB(t) = ${fmt(s.xB)}${sgn(s.vB)}·t</div>`;
    } else {
      eq = `<div>x(t) = ${fmt(s.x0)}${sgn(s.v0)}·t${sgn(s.a / 2)}·t²</div><div>v(t) = ${fmt(s.v0)}${sgn(s.a)}·t</div>`;
      const ts = stopTime();
      if (ts !== null) eq += `<div style="color:var(--text-dim)">עוצר (v = 0) ב-t = ${fmt(ts, 2)} s${s.stopAtRest ? " ונשאר עומד" : ""}</div>`;
    }
    $("[data-eq]").innerHTML = eq;

    const mb = $("[data-meet]");
    if (mb) {
      const m = meeting();
      if (!two || !m) mb.hidden = true;
      else {
        mb.hidden = false;
        mb.innerHTML = m.never
          ? (m.same ? "<strong>שני הגופים זזים יחד</strong> – תמיד באותו מקום." : `<strong>אין מפגש</strong> בין <span class="ltr">t = 0</span> ל-<span class="ltr">t = ${T} s</span>.${s.v0 === s.vB ? " המהירויות שוות, אז המרחק ביניהם לא משתנה." : ""}`)
          : `<strong>מפגש:</strong> <span class="ltr">${fmt(s.x0)}${sgn(s.v0)}t = ${fmt(s.xB)}${sgn(s.vB)}t</span> ⟸ <span class="ltr">t = ${fmt(m.t, 2)} s</span>, במקום <span class="ltr">x = ${fmt(m.x, 2)} m</span>`;
      }
    }
  }

  function drawAll() {
    drawTrack();
    const two = MODE === "cv" && s.twoBodies;
    const m = meeting();
    plot("gx", (t) => stateAt(t).x, PHYS.cssVar("--vecA"), "x (m)",
      two ? { extraFns: [xB], extraColors: [PHYS.cssVar("--vecB")], mark: m && !m.never ? { t: m.t, y: m.x } : null } : {});
    plot("gv", (t) => stateAt(t).v, PHYS.cssVar("--vel"), "v (m/s)",
      two ? { area: true, extraFns: [() => s.vB], extraColors: [PHYS.cssVar("--vecB")] } : { area: true });
    if (MODE === "ca") plot("ga", (t) => stateAt(t).a, PHYS.cssVar("--acc"), "a (m/s²)");
    updateReadout();
  }

  /* ---------- controls ---------- */
  function syncControls() {
    root.querySelectorAll("[data-k]").forEach((el) => {
      const k = el.dataset.k;
      if (el.type === "checkbox") el.checked = !!s[k];
      else el.value = s[k];
      const o = root.querySelector(`[data-o="${k}"]`);
      if (o) o.textContent = fmt(s[k]) + (k.startsWith("x") ? " m" : k === "a" ? " m/s²" : " m/s");
    });
    const bc = $("[data-b-controls]");
    if (bc) bc.hidden = !s.twoBodies;
    const lb = $("[data-legend-b]");
    if (lb) lb.hidden = !s.twoBodies;
    root.querySelectorAll("[data-k]").forEach((el) => {
      if (!LOCK.has(el.dataset.k)) return;
      el.disabled = true;
      const row = el.closest(".slider-row, .toggle");
      if (row) { row.classList.add("is-locked"); row.title = "נעול בתרגיל הזה"; }
    });
    // a control group with nothing left to change is just clutter
    root.querySelectorAll(".control-group").forEach((g) => {
      const ins = [...g.querySelectorAll("input, button[data-mode]")].filter((i) => !i.closest("[hidden]"));
      g.classList.toggle("all-locked", ins.length > 0 && ins.every((i) => i.disabled));
    });
  }
  function getState() {
    const ts = stopTime();
    const m = meeting();
    return {
      x0: s.x0, v0: s.v0, a: s.a, t: s.t, stopAtRest: s.stopAtRest, twoBodies: s.twoBodies, xB: s.xB, vB: s.vB,
      x: stateAt(s.t).x, v: stateAt(s.t).v,
      xAt: (t) => stateAt(t).x, vAt: (t) => stateAt(t).v, xBAt: (t) => xB(t),
      stopTime: ts, stopX: ts === null ? null : stateAt(ts).x,
      meet: m && !m.never ? { t: m.t, x: m.x } : null
    };
  }
  const notify = () => { if (opts.onChange) opts.onChange(getState()); };
  function setPlaying(p) {
    const was = s.playing;
    s.playing = p;
    playBtn.innerHTML = p ? PHYS.icon("pause") + " עצירה" : s.t >= T ? PHYS.icon("reset") + " מההתחלה" : PHYS.icon("play") + " הפעלה";
    playBtn.setAttribute("aria-label", p ? "השהיה" : "הפעלה");
    if (p && !was) { last = performance.now(); requestAnimationFrame(tick); }
  }
  let last = 0;
  function tick(now) {
    if (!s.playing) return;
    const dt = Math.min(0.1, (now - last) / 1000);
    last = now;
    s.t = Math.min(T, s.t + dt);
    drawAll();
    if (s.t >= T) { setPlaying(false); return; }
    requestAnimationFrame(tick);
  }

  playBtn.addEventListener("click", () => {
    if (s.playing) return setPlaying(false);
    if (s.t >= T) s.t = 0;
    setPlaying(true);
  });
  $('[data-act="reset"]').addEventListener("click", () => { setPlaying(false); s.t = 0; drawAll(); setPlaying(false); });
  scrub.addEventListener("input", () => { setPlaying(false); s.t = parseFloat(scrub.value); drawAll(); });
  root.querySelectorAll("[data-k]").forEach((el) =>
    el.addEventListener(el.type === "checkbox" ? "change" : "input", () => {
      const k = el.dataset.k;
      s[k] = el.type === "checkbox" ? el.checked : parseFloat(el.value);
      if (k === "twoBodies") fitAll();
      syncControls(); drawAll(); notify();
    }));
  root.querySelectorAll("[data-preset]").forEach((b) =>
    b.addEventListener("click", () => {
      Object.assign(s, PRESETS[+b.dataset.preset].set);
      s.t = 0; fitAll(); syncControls(); drawAll(); setPlaying(true); notify();
    }));
  if (opts.hidePresets) { const g = $("[data-preset]"); if (g) g.closest(".control-group").remove(); }

  let lastW = 0;
  const ro = new ResizeObserver(() => {
    const w = root.clientWidth;
    if (w === lastW) return;
    lastW = w; fitAll(); drawAll();
  });
  ro.observe(root);
  fitAll(); syncControls(); drawAll();

  if (opts.autoPlay) setPlaying(true);

  return {
    redraw: () => { fitAll(); drawAll(); },
    destroy: () => { s.playing = false; ro.disconnect(); },
    getState,
    set(values, play) { setPlaying(false); Object.assign(s, values); s.t = 0; fitAll(); syncControls(); drawAll(); if (play) setPlaying(true); },
    play() { s.t = 0; setPlaying(true); }
  };
};

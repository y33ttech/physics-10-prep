/* ============================================================
   Question engine.
   Types: mcq · numeric (optionally with an interactive graph) ·
          vector (build the answer by dragging) · multi (step by step)
   Teaching features:
   - misconception feedback: a wrong answer that matches a known
     mistake gets its own explanation (q.mistakes / q.optionNotes)
   - hint ladder: hints → first solution step → full solution
   - "try a similar one": q.variant(rnd) builds a fresh version
   - every resolution is scored into PHYS.mastery for the question's skill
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
PHYS.fmtNum = function (n) {
  const s = Number.isInteger(n) ? String(n) : String(+n.toFixed(3));
  return s.replace("-", "−");
};

(function () {
  const letters = ["א", "ב", "ג", "ד", "ה"];
  let uid = 0;

  /* Match a numeric answer against known mistakes, then generic traps */
  function diagnose(val, spec) {
    const tol = spec.tolerance;
    for (const m of spec.mistakes || []) {
      if (Math.abs(val - m.value) <= Math.max(tol, Math.abs(m.value) * 0.005)) return m.msg;
    }
    if (val !== 0 && Math.abs(-val - spec.correctAnswer) <= tol) return "בדקו את <strong>הסימן</strong> (כיוון).";
    if (Math.abs(val / 3.6 - spec.correctAnswer) <= tol || Math.abs(val * 3.6 - spec.correctAnswer) <= tol)
      return "נראה כמו בעיית <strong>המרת יחידות</strong> (÷3.6).";
    return "";
  }

  function numericInput(spec, uidStr) {
    return `<div class="q-answer">
      <label class="sr-only" for="in-${uidStr}">תשובה</label>
      <input class="num-input" id="in-${uidStr}" type="text" inputmode="decimal" autocomplete="off" dir="ltr" placeholder="?">
      ${spec.unit ? `<span class="unit">${spec.unit}</span>` : ""}
      <button type="button" class="btn btn-primary" data-act="check">בדיקה</button>
    </div>`;
  }

  /* ---------- interactive graph figure (read coordinates) ---------- */
  function mountFigure(holder, fig) {
    holder.innerHTML = `<div class="canvas-wrap fig-wrap"><canvas></canvas><div class="fig-readout" aria-live="polite">העבירו את העכבר על הגרף</div></div>`;
    const canvas = holder.querySelector("canvas");
    const out = holder.querySelector(".fig-readout");
    const pts = fig.points;
    const ys = pts.map((p) => p[1]);
    let lo = Math.min(0, ...ys), hi = Math.max(0, ...ys);
    const step = (hi - lo) / 6 <= 2 ? 2 : (hi - lo) / 6 <= 5 ? 5 : 10;
    // one grid step of headroom so no data point sits on the frame
    lo = Math.floor(lo / step) * step; hi = Math.ceil(hi / step) * step;
    if (Math.max(...ys) >= hi) hi += step;
    if (Math.min(...ys) < 0 && Math.min(...ys) <= lo) lo -= step;
    const T = fig.tMax;
    const valueAt = (t) => {
      if (t <= pts[0][0]) return pts[0][1];
      for (let i = 1; i < pts.length; i++) if (t <= pts[i][0]) {
        const [t0, y0] = pts[i - 1], [t1, y1] = pts[i];
        return y0 + ((y1 - y0) * (t - t0)) / (t1 - t0);
      }
      return null; // beyond the last point: no data
    };
    let hoverT = null, view;
    function draw() {
      const w = canvas.parentElement.clientWidth;
      view = PHYS.fitCanvas(canvas, Math.round(Math.max(200, Math.min(w * 0.55, 280))));
      const { ctx, h } = view;
      const pl = 46, pr = 14, pt = 14, pb = 30;
      const X = (t) => pl + (t / T) * (w - pl - pr);
      const Y = (y) => pt + (1 - (y - lo) / (hi - lo)) * (h - pt - pb);
      view.X = X; view.Y = Y; view.pl = pl; view.pr = pr;
      ctx.clearRect(0, 0, w, h);
      const grid = PHYS.cssVar("--grid"), strong = PHYS.cssVar("--grid-strong"), dim = PHYS.cssVar("--text-faint");
      ctx.font = "11px 'JetBrains Mono', monospace"; ctx.fillStyle = dim; ctx.lineWidth = 1;
      ctx.textAlign = "center"; ctx.textBaseline = "top";
      for (let t = 0; t <= T; t++) {
        ctx.strokeStyle = grid; ctx.beginPath(); ctx.moveTo(X(t), pt); ctx.lineTo(X(t), h - pb); ctx.stroke();
        ctx.fillText(String(t), X(t), h - pb + 5);
      }
      ctx.textAlign = "right"; ctx.textBaseline = "middle";
      for (let y = lo; y <= hi + 1e-9; y += step) {
        ctx.strokeStyle = y === 0 ? strong : grid; ctx.lineWidth = y === 0 ? 1.6 : 1;
        ctx.beginPath(); ctx.moveTo(pl, Y(y)); ctx.lineTo(w - pr, Y(y)); ctx.stroke();
        ctx.fillText(String(y).replace("-", "−"), pl - 6, Y(y));
      }
      ctx.textAlign = "left"; ctx.textBaseline = "top"; ctx.fillText(`${fig.y} (${fig.unit})`, 4, 0);
      ctx.textAlign = "right"; ctx.textBaseline = "bottom"; ctx.fillText("t (s)", w - pr, h);
      const col = fig.y === "v" ? PHYS.cssVar("--vel") : PHYS.cssVar("--vecA");
      ctx.strokeStyle = col; ctx.lineWidth = 3; ctx.lineJoin = "round"; ctx.beginPath();
      pts.forEach(([t, y], i) => (i ? ctx.lineTo(X(t), Y(y)) : ctx.moveTo(X(t), Y(y))));
      ctx.stroke();
      pts.forEach(([t, y]) => { ctx.fillStyle = col; ctx.beginPath(); ctx.arc(X(t), Y(y), 4, 0, 7); ctx.fill(); });
      if (hoverT !== null) {
        const y = valueAt(hoverT);
        ctx.save(); ctx.setLineDash([4, 4]); ctx.strokeStyle = PHYS.cssVar("--acc"); ctx.lineWidth = 1.5;
        ctx.beginPath(); ctx.moveTo(X(hoverT), pt); ctx.lineTo(X(hoverT), h - pb); ctx.stroke();
        if (y !== null) { ctx.beginPath(); ctx.moveTo(pl, Y(y)); ctx.lineTo(X(hoverT), Y(y)); ctx.stroke(); }
        ctx.restore();
        if (y !== null) { ctx.fillStyle = PHYS.cssVar("--acc"); ctx.beginPath(); ctx.arc(X(hoverT), Y(y), 5.5, 0, 7); ctx.fill(); }
      }
    }
    function move(e) {
      const r = canvas.getBoundingClientRect();
      const px = e.clientX - r.left;
      let t = ((px - view.pl) / (r.width - view.pl - view.pr)) * T;
      t = Math.max(0, Math.min(T, Math.round(t * 2) / 2)); // snap to half seconds
      hoverT = t;
      const y = valueAt(t);
      out.innerHTML = y === null
        ? `<span class="ltr">t = ${PHYS.fmtNum(t)} s</span> · אין נתונים כאן`
        : `<span class="ltr">t = ${PHYS.fmtNum(t)} s , ${fig.y} = ${PHYS.fmtNum(Math.round(y * 100) / 100)} ${fig.unit}</span>`;
      draw();
    }
    canvas.addEventListener("pointermove", move);
    canvas.addEventListener("pointerdown", move);
    let lastW = 0;
    const ro = new ResizeObserver(() => { const w = holder.clientWidth; if (w && w !== lastW) { lastW = w; draw(); } });
    ro.observe(holder);
    document.addEventListener("phys-theme", draw);
    return { redraw: draw, destroy: () => { ro.disconnect(); document.removeEventListener("phys-theme", draw); } };
  }

  /* ---------- vector construction pad ---------- */
  function mountVectorPad(holder, q, onInput) {
    holder.innerHTML = `<div class="canvas-wrap"><canvas aria-label="לוח לבניית וקטור"></canvas></div>
      <div class="vec-inputs">
        <label>R<sub>x</sub> <input class="num-input sm" data-c="x" type="text" inputmode="decimal" dir="ltr" value="0"></label>
        <label>R<sub>y</sub> <input class="num-input sm" data-c="y" type="text" inputmode="decimal" dir="ltr" value="0"></label>
      </div>`;
    const canvas = holder.querySelector("canvas");
    canvas.style.touchAction = "none";
    const R = { x: 1, y: 1 };
    const RANGE = 7;
    let view, dragging = false;
    const toPx = (p) => ({ x: view.cx + p.x * view.s, y: view.cy - p.y * view.s });
    function draw() {
      const w = canvas.parentElement.clientWidth;
      view = PHYS.fitCanvas(canvas, Math.round(Math.max(240, Math.min(w * 0.7, 360))));
      view.cx = view.w / 2; view.cy = view.h / 2; view.s = Math.min(view.w, view.h) / 2 / (RANGE + 0.5);
      const { ctx } = view;
      ctx.clearRect(0, 0, view.w, view.h);
      const grid = PHYS.cssVar("--grid"), strong = PHYS.cssVar("--grid-strong"), dim = PHYS.cssVar("--text-faint");
      const nx = Math.ceil(view.w / 2 / view.s), ny = Math.ceil(view.h / 2 / view.s);
      for (let i = -nx; i <= nx; i++) { ctx.strokeStyle = i ? grid : strong; ctx.beginPath(); ctx.moveTo(view.cx + i * view.s, 0); ctx.lineTo(view.cx + i * view.s, view.h); ctx.stroke(); }
      for (let j = -ny; j <= ny; j++) { ctx.strokeStyle = j ? grid : strong; ctx.beginPath(); ctx.moveTo(0, view.cy - j * view.s); ctx.lineTo(view.w, view.cy - j * view.s); ctx.stroke(); }
      ctx.fillStyle = dim; ctx.font = "10px 'JetBrains Mono', monospace"; ctx.textAlign = "center"; ctx.textBaseline = "top";
      for (let i = -nx; i <= nx; i++) if (i && i % 2 === 0) ctx.fillText(String(i).replace("-", "−"), view.cx + i * view.s, view.cy + 3);
      ctx.textAlign = "right"; ctx.textBaseline = "middle";
      for (let j = -ny; j <= ny; j++) if (j && j % 2 === 0) ctx.fillText(String(j).replace("-", "−"), view.cx - 4, view.cy - j * view.s);
      const O = toPx({ x: 0, y: 0 });
      const lab = (txt, p, c) => { ctx.fillStyle = c; ctx.font = "700 14px 'JetBrains Mono', monospace"; ctx.textAlign = "center"; ctx.fillText(txt, p.x, p.y); };
      const a = toPx(q.A), b = toPx(q.B), r = toPx(R);
      PHYS.drawArrow(ctx, O.x, O.y, a.x, a.y, PHYS.cssVar("--vecA"), { width: 3 });
      PHYS.drawArrow(ctx, O.x, O.y, b.x, b.y, PHYS.cssVar("--vecB"), { width: 3 });
      lab("A", { x: a.x + 12, y: a.y - 10 }, PHYS.cssVar("--vecA"));
      lab("B", { x: b.x + 12, y: b.y - 10 }, PHYS.cssVar("--vecB"));
      PHYS.drawArrow(ctx, O.x, O.y, r.x, r.y, PHYS.cssVar("--res"), { width: 4, glow: true });
      lab("R", { x: r.x - 12, y: r.y - 12 }, PHYS.cssVar("--res"));
      ctx.strokeStyle = PHYS.cssVar("--res"); ctx.globalAlpha = 0.6; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(r.x, r.y, dragging ? 15 : 12, 0, 7); ctx.stroke(); ctx.globalAlpha = 1;
    }
    const ix = holder.querySelector('[data-c="x"]'), iy = holder.querySelector('[data-c="y"]');
    const syncInputs = () => { ix.value = PHYS.fmtNum(R.x); iy.value = PHYS.fmtNum(R.y); };
    function pos(e) { const rc = canvas.getBoundingClientRect(); return { x: e.clientX - rc.left, y: e.clientY - rc.top }; }
    canvas.addEventListener("pointerdown", (e) => {
      const p = pos(e), r = toPx(R);
      if (Math.hypot(p.x - r.x, p.y - r.y) > 28) {
        // tap anywhere also moves the tip there
      }
      dragging = true; canvas.setPointerCapture(e.pointerId); e.preventDefault(); move(e);
    });
    function move(e) {
      if (!dragging) return;
      const p = pos(e);
      R.x = Math.max(-RANGE, Math.min(RANGE, Math.round((p.x - view.cx) / view.s)));
      R.y = Math.max(-RANGE, Math.min(RANGE, Math.round((view.cy - p.y) / view.s)));
      syncInputs(); draw(); onInput();
    }
    canvas.addEventListener("pointermove", move);
    const end = () => { dragging = false; draw(); };
    canvas.addEventListener("pointerup", end); canvas.addEventListener("pointercancel", end);
    [ix, iy].forEach((el) => el.addEventListener("input", () => {
      const v = PHYS.parseNumber(el.value);
      if (!isNaN(v)) { R[el.dataset.c] = Math.max(-RANGE, Math.min(RANGE, v)); draw(); onInput(); }
    }));
    let lastW = 0;
    const ro = new ResizeObserver(() => { const w = holder.clientWidth; if (w && w !== lastW) { lastW = w; draw(); } });
    ro.observe(holder);
    document.addEventListener("phys-theme", draw);
    syncInputs();
    return { value: () => ({ ...R }), destroy: () => { ro.disconnect(); document.removeEventListener("phys-theme", draw); } };
  }

  function diagnoseVector(R, q) {
    const s = q.op === "add" ? 1 : -1;
    const eq = (u, v) => Math.abs(u.x - v.x) < 1e-9 && Math.abs(u.y - v.y) < 1e-9;
    const target = { x: q.A.x + s * q.B.x, y: q.A.y + s * q.B.y };
    if (eq(R, target)) return { ok: true };
    const other = { x: q.A.x - s * q.B.x, y: q.A.y - s * q.B.y };
    const bMinusA = { x: q.B.x - q.A.x, y: q.B.y - q.A.y };
    if (eq(R, other)) return { msg: q.op === "add" ? "בניתם את <strong>A − B</strong>. בחיבור מזיזים את B לראש של A בלי להפוך אותו." : "בניתם את <strong>A + B</strong>. בחיסור קודם הופכים את B (זה −B) ורק אז מחברים." };
    if (eq(R, bMinusA)) return { msg: "בניתם את <strong>B − A</strong> – הכיוון הפוך. A − B הוא החץ <em>מהראש של B אל הראש של A</em>." };
    if (eq(R, q.A) || eq(R, q.B)) return { msg: "זה אחד הווקטורים הנתונים. השקול משלב את שניהם." };
    if (Math.abs(R.x - target.x) < 1e-9) return { msg: "הרכיב האופקי נכון ✓ בדקו את הרכיב <strong>האנכי</strong>." };
    if (Math.abs(R.y - target.y) < 1e-9) return { msg: "הרכיב האנכי נכון ✓ בדקו את הרכיב <strong>האופקי</strong>." };
    if (Math.abs(R.x - target.y) < 1e-9 && Math.abs(R.y - target.x) < 1e-9) return { msg: "החלפתם בין הרכיבים: הראשון הוא x (אופקי), השני y (אנכי)." };
    return { msg: "" };
  }

  /* ---------- one question card ----------
     opts: { index, onResolved(score, outcome), compact } */
  PHYS.renderQuestion = function (q, opts) {
    opts = opts || {};
    const u = "q" + ++uid;
    const el = document.createElement("article");
    el.className = "card q-card";
    el.dataset.qid = q.id;
    const solvedBefore = PHYS.mastery.isSolved(q.id.split("~")[0]) && !q.isVariant;
    const skillName = (PHYS.skills.find((s) => s.id === q.skill) || {}).name;
    el.innerHTML = `
      <div class="q-head">
        ${opts.index != null ? `<span>שאלה ${opts.index + 1}</span>` : ""}
        ${q.isVariant ? '<span class="tag">שאלה דומה</span>' : ""}
        <span class="diff diff-${q.difficulty}">${PHYS.difficultyLabel[q.difficulty]}</span>
        ${skillName ? `<span class="tag">${skillName}</span>` : ""}
        ${q.trap ? `<span class="trap" title="שאלה שבודקת טעות נפוצה">${PHYS.icon("warn")} מלכודת: ${q.trap}</span>` : ""}
        ${solvedBefore ? '<span class="solved-mark">✓ נפתרה בעבר</span>' : ""}
      </div>
      <div class="q-prompt">${q.prompt}</div>
      <div class="q-body"></div>
      <div class="feedback" aria-live="polite"></div>
      <div class="q-actions">
        <button type="button" class="btn btn-sm" data-act="hint">${PHYS.icon("bulb")} רמז</button>
        <button type="button" class="btn btn-sm" data-act="solution">${PHYS.icon("book")} פתרון מלא</button>
        ${q.variant ? '<button type="button" class="btn btn-sm" data-act="similar" hidden>${PHYS.icon("repeat")} נסו שאלה דומה</button>' : ""}
      </div>
      <div class="hint-box callout callout-warn" hidden></div>
      <div class="solution-box callout callout-ok" hidden></div>`;

    const body = el.querySelector(".q-body");
    const fb = el.querySelector(".feedback");
    const hintBox = el.querySelector(".hint-box");
    const solBox = el.querySelector(".solution-box");
    const solBtn = el.querySelector('[data-act="solution"]');
    const hintBtn = el.querySelector('[data-act="hint"]');
    const simBtn = el.querySelector('[data-act="similar"]');
    const cleanups = [];
    const st = { wrong: 0, hints: 0, solution: false, resolved: false };

    function resolve(outcome) {
      if (st.resolved) return;
      st.resolved = true;
      const score = PHYS.mastery.record(q.id, q.skill, { ...outcome, wrong: st.wrong, hints: st.hints });
      if (simBtn && (st.wrong > 0 || st.hints > 0 || outcome.solution)) simBtn.hidden = false;
      if (opts.onResolved) opts.onResolved(score, outcome);
    }
    function show(ok, html) {
      el.classList.toggle("correct", ok);
      el.classList.toggle("wrong", !ok);
      fb.className = "feedback " + (ok ? "ok" : "no");
      fb.innerHTML = html;
      PHYS.renderMath(fb);
    }
    const tryAgain = () => `<div class="feedback-sub">נסו שוב${st.wrong >= 2 && st.hints === 0 ? " – או קחו רמז" : ""}.</div>`;

    /* ---- body by type ---- */
    if (q.type === "mcq") {
      body.innerHTML = `<div class="mcq">${q.options.map((o, i) => `<button type="button" data-opt="${i}"><span class="opt-letter">${letters[i]}.</span><span>${o}</span></button>`).join("")}</div>`;
      const btns = body.querySelectorAll("[data-opt]");
      btns.forEach((b) => b.addEventListener("click", () => {
        const i = +b.dataset.opt;
        if (i === q.correctIndex) {
          b.classList.add("sel-correct");
          btns.forEach((x) => (x.disabled = true));
          show(true, st.wrong ? "✓ נכון!" : "✓ נכון מהניסיון הראשון!");
          resolve({ correct: true });
        } else {
          st.wrong++; if (opts.onWrong) opts.onWrong(st.wrong);
          b.classList.add("sel-wrong"); b.disabled = true;
          const why = q.optionNotes && q.optionNotes[i];
          show(false, (why ? `✗ <strong>${letters[i]}.</strong> ${why}` : "✗ לא נכון.") + tryAgain());
        }
      }));
    } else if (q.type === "numeric" || q.type === "multi") {
      const parts = q.type === "multi" ? q.parts : [q];
      let current = 0;
      const partState = parts.map(() => ({ wrong: 0 }));
      body.innerHTML = (q.figure ? '<div class="q-figure"></div>' : "") +
        parts.map((p, i) => `<div class="q-part" data-part="${i}" ${i > 0 ? "hidden" : ""}>
          ${q.type === "multi" ? `<div class="part-prompt">${p.prompt}</div>` : ""}
          ${numericInput(p, u + "-" + i)}
          <div class="part-fb" aria-live="polite"></div>
        </div>`).join("");
      if (q.figure) cleanups.push(mountFigure(body.querySelector(".q-figure"), q.figure).destroy);
      parts.forEach((p, i) => {
        const wrap = body.querySelector(`[data-part="${i}"]`);
        const input = wrap.querySelector("input");
        const pfb = wrap.querySelector(".part-fb");
        const check = () => {
          if (i !== current) return;
          const val = PHYS.parseNumber(input.value);
          if (isNaN(val)) { pfb.className = "part-fb feedback no"; pfb.textContent = "הקלידו מספר (אפשר עם נקודה עשרונית או מינוס)."; return; }
          if (Math.abs(val - p.correctAnswer) <= p.tolerance) {
            // multi-step: confirm each part; single answer: the card's own message is enough
            pfb.className = "part-fb feedback ok";
            pfb.innerHTML = q.type === "multi" ? `✓ נכון: <span class="ltr">${PHYS.fmtNum(Math.round(p.correctAnswer * 100) / 100)} ${p.unit || ""}</span>` : "";
            input.disabled = true; wrap.querySelector('[data-act="check"]').disabled = true;
            current++;
            if (current < parts.length) {
              const next = body.querySelector(`[data-part="${current}"]`);
              next.hidden = false; PHYS.renderMath(next); next.querySelector("input").focus();
            } else {
              const multi = q.type === "multi";
              show(true, st.wrong ? (multi ? "✓ פתרתם את כל השלבים!" : "✓ נכון!") : multi ? "✓ מושלם – כל השלבים בלי טעויות!" : "✓ נכון מהניסיון הראשון!");
              resolve({ correct: true });
            }
          } else {
            st.wrong++; if (opts.onWrong) opts.onWrong(st.wrong); partState[i].wrong++;
            const why = diagnose(val, p);
            pfb.className = "part-fb feedback no";
            pfb.innerHTML = (why ? `✗ ${why}` : "✗ לא מדויק.") + tryAgain();
            PHYS.renderMath(pfb);
            el.classList.add("wrong");
          }
        };
        wrap.querySelector('[data-act="check"]').addEventListener("click", check);
        input.addEventListener("keydown", (e) => { if (e.key === "Enter") check(); });
      });
      // hints for multi follow the current part
      el._partHint = () => q.type === "multi" ? parts[Math.min(current, parts.length - 1)].hint : null;
    } else if (q.type === "vector") {
      const pad = document.createElement("div");
      body.appendChild(pad);
      const btn = document.createElement("button");
      btn.type = "button"; btn.className = "btn btn-primary"; btn.textContent = "בדיקת הווקטור";
      const vp = mountVectorPad(pad, q, () => { fb.textContent = ""; });
      pad.querySelector(".vec-inputs").appendChild(btn);
      cleanups.push(vp.destroy);
      btn.addEventListener("click", () => {
        const R = vp.value();
        const d = diagnoseVector(R, q);
        if (d.ok) { show(true, `✓ נכון! <span class="ltr">R = (${PHYS.fmtNum(R.x)}, ${PHYS.fmtNum(R.y)})</span>`); btn.disabled = true; resolve({ correct: true }); }
        else { st.wrong++; if (opts.onWrong) opts.onWrong(st.wrong); show(false, (d.msg ? "✗ " + d.msg : "✗ עדיין לא.") + tryAgain()); }
      });
    }

    /* ---- hint ladder: hints → first solution step → (full solution button) ---- */
    const ladder = () => {
      const partHint = el._partHint && el._partHint();
      const list = [...(q.hints || []), q.hint];
      if (partHint) list.push(partHint);
      // The first solution step is offered only when it can't be the whole answer:
      // numeric/vector questions with 3+ steps (the checker enforces that it doesn't state the answer).
      if ((q.type === "numeric" || q.type === "vector") && q.solutionSteps.length >= 3)
        list.push("<strong>הצעד הראשון של הפתרון:</strong> " + q.solutionSteps[0]);
      return list;
    };
    // Where to go when the hints aren't enough: the lesson for this skill (outside a lesson) and the formula sheet
    const hintLinks = () => {
      const lesson = PHYS.lessons.find((l) => l.skills.includes(q.skill));
      const toLesson = !opts.inLesson && lesson ? `<a class="link-btn" href="#${lesson.module}/${lesson.id}">${PHYS.icon("route")} לשיעור "${lesson.title}"</a> · ` : "";
      return toLesson + `<button type="button" class="link-btn" data-open-formulas>${PHYS.icon("sigma")} דף נוסחאות</button>`;
    };
    hintBtn.addEventListener("click", () => {
      const L = ladder();
      if (st.hints >= L.length) return;
      st.hints++;
      hintBox.hidden = false;
      hintBox.innerHTML = L.slice(0, st.hints).map((h, i) => `<div class="hint-level"><span class="hint-num">רמז ${i + 1}</span> ${h}</div>`).join("") +
        `<div class="hint-links">עדיין תקועים? ${hintLinks()}</div>`;
      PHYS.renderMath(hintBox);
      hintBtn.innerHTML = PHYS.icon("bulb") + (st.hints < L.length ? ` רמז נוסף (${st.hints}/${L.length})` : " אין עוד רמזים");
      hintBtn.disabled = st.hints >= L.length;
    });

    let armed = false;
    solBtn.addEventListener("click", () => {
      if (!solBox.hidden) { solBox.hidden = true; solBtn.innerHTML = PHYS.icon("book") + " פתרון מלא"; return; }
      if (!st.resolved && st.wrong === 0 && st.hints === 0 && !armed) {
        armed = true; solBtn.textContent = "בטוחים? נסו קודם רמז – לחצו שוב לפתרון"; return;
      }
      solBox.hidden = false;
      const answer = q.type === "mcq" ? `${letters[q.correctIndex]}. ${q.options[q.correctIndex]}`
        : q.type === "vector" ? `<span class="ltr">R = (${q.A.x + (q.op === "add" ? 1 : -1) * q.B.x}, ${q.A.y + (q.op === "add" ? 1 : -1) * q.B.y})</span>`
        : q.type === "multi" ? q.parts.map((p) => `<span class="ltr">${PHYS.fmtNum(p.correctAnswer)} ${p.unit}</span>`).join(" · ")
        : `<span class="ltr">${PHYS.fmtNum(Math.round(q.correctAnswer * 100) / 100)} ${q.unit || ""}</span>`;
      solBox.innerHTML = `<strong>פתרון מלא:</strong><ol>${q.solutionSteps.map((s) => `<li>${s}</li>`).join("")}</ol><div class="final-answer">התשובה: ${answer}</div>`;
      PHYS.renderMath(solBox);
      solBtn.textContent = "הסתרת הפתרון";
      if (!st.resolved) { st.solution = true; resolve({ correct: false, solution: true }); }
    });

    if (simBtn) simBtn.addEventListener("click", () => {
      const seed = Math.floor(Math.random() * 1e9);
      const v = PHYS.makeVariant(q, seed);
      const fresh = PHYS.renderQuestion(v, { ...opts, index: opts.index });
      el.replaceWith(fresh);
      PHYS.renderMath(fresh);
      cleanups.forEach((f) => f());
      cleanups.length = 0;
      // whoever holds the old card (practice list, lesson) now cleans up the new one
      el._destroy = () => fresh._destroy();
    });

    el._destroy = () => cleanups.forEach((f) => f());
    return el;
  };

  /* Seeded generator so a variant can be reproduced (and tested) */
  PHYS.rng = function (seed) {
    let s = seed >>> 0 || 1;
    return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; };
  };
  PHYS.makeVariant = function (q, seed) {
    const base = q.baseQuestion || q;
    // a "similar" question must not repeat the original or the one just shown
    let v, k = 0;
    const same = (a, b) => typeof a === "number" && typeof b === "number" && Math.abs(a - b) < 1e-9;
    do { v = base.variant(PHYS.rng(seed + k++)); } while ((same(v.correctAnswer, base.correctAnswer) || same(v.correctAnswer, q.correctAnswer)) && k < 30);
    return { ...base, ...v, id: base.id + "~" + seed, isVariant: true, baseQuestion: base, hints: undefined };
  };

  /* ---------- the practice list ---------- */
  PHYS.renderQuiz = function (root, moduleId) {
    const all = PHYS.questions.filter((q) => q.module === moduleId);
    const skills = PHYS.skills.filter((s) => s.module === moduleId);
    let diff = 0, skill = "";

    root.innerHTML = `
      <div class="quiz-toolbar">
        <div class="seg" role="group" aria-label="סינון לפי רמה">
          <button type="button" data-f="0" aria-pressed="true">הכל</button>
          <button type="button" data-f="1" aria-pressed="false">בסיסי</button>
          <button type="button" data-f="2" aria-pressed="false">בינוני</button>
          <button type="button" data-f="3" aria-pressed="false">אתגר</button>
        </div>
        <label class="skill-filter">נושא:
          <select data-skill>
            <option value="">כל הנושאים</option>
            ${skills.map((s) => `<option value="${s.id}">${s.name}</option>`).join("")}
          </select>
        </label>
        <div class="quiz-score" data-score></div>
      </div>
      <div class="stack" data-list></div>`;
    const list = root.querySelector("[data-list]");
    const score = root.querySelector("[data-score]");
    let cards = [];

    function updateScore() {
      const done = all.filter((q) => PHYS.mastery.isSolved(q.id)).length;
      score.innerHTML = `נפתרו <b>${done}</b> מתוך <b>${all.length}</b>`;
    }
    function render() {
      cards.forEach((c) => c._destroy && c._destroy());
      list.innerHTML = "";
      cards = [];
      all.forEach((q, i) => {
        if (diff && q.difficulty !== diff) return;
        if (skill && q.skill !== skill) return;
        const c = PHYS.renderQuestion(q, { index: i, onResolved: updateScore });
        cards.push(c);
        list.appendChild(c);
      });
      if (!cards.length) list.innerHTML = '<p style="color:var(--text-dim)">אין שאלות בסינון הזה.</p>';
      PHYS.renderMath(list);
      updateScore();
    }
    root.querySelectorAll("[data-f]").forEach((b) => b.addEventListener("click", () => {
      diff = +b.dataset.f;
      root.querySelectorAll("[data-f]").forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
      render();
    }));
    root.querySelector("[data-skill]").addEventListener("change", (e) => { skill = e.target.value; render(); });
    render();
    return {
      setSkill(id) { skill = id; root.querySelector("[data-skill]").value = id; render(); },
      destroy: () => cards.forEach((c) => c._destroy && c._destroy())
    };
  };
})();

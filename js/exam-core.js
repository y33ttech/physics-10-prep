/* ============================================================
   Exam core – no DOM. Loaded by the page and by the checker.
   - diagnoseNumber / diagnoseVector: name the likely mistake
   - buildExam(config, seed): a reproducible list of {id, seed}
   - examQuestion(item): the question object (variant applied)
   - gradeItem(q, answer): points per part + diagnosis
   Answers: numeric → string · mcq → option index · multi → [strings]
            vector → {x, y} or null (untouched)
   ============================================================ */
window.PHYS = window.PHYS || {};

(function () {
  const isBlank = (v) => v === null || v === undefined || String(v).trim() === "";

  PHYS.parseNumber = PHYS.parseNumber || function (raw) {
    if (raw == null) return NaN;
    let s = String(raw).trim().replace(/[−–—]/g, "-").replace(/,/g, ".").replace(/\s+/g, "");
    if (!s) return NaN;
    const frac = s.match(/^(-?\d+(?:\.\d+)?)\/(-?\d+(?:\.\d+)?)$/);
    if (frac) {
      const den = parseFloat(frac[2]);
      return den === 0 ? NaN : parseFloat(frac[1]) / den;
    }
    return /^-?(\d+\.?\d*|\.\d+)(e-?\d+)?$/i.test(s) ? parseFloat(s) : NaN;
  };

  /* A wrong number → the misconception it most likely shows ("" if none known) */
  PHYS.diagnoseNumber = function (val, spec) {
    const tol = spec.tolerance;
    for (const m of spec.mistakes || []) {
      if (Math.abs(val - m.value) <= Math.max(tol, Math.abs(m.value) * 0.005)) return m.msg;
    }
    if (val !== 0 && Math.abs(-val - spec.correctAnswer) <= tol) return "בדקו את <strong>הסימן</strong> (כיוון).";
    if (Math.abs(val / 3.6 - spec.correctAnswer) <= tol || Math.abs(val * 3.6 - spec.correctAnswer) <= tol)
      return "נראה כמו בעיית <strong>המרת יחידות</strong> (÷3.6).";
    return "";
  };

  PHYS.diagnoseVector = function (R, q) {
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
  };

  /* ---------- choosing questions ---------- */
  // Questions that only make sense right after another one
  const DEPENDENT = new Set(["cv-08", "cv-11"]);
  const rng = (seed) => { let s = seed >>> 0 || 1; return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; }; };
  const shuffle = (arr, rnd) => { const a = arr.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

  PHYS.examLengths = {
    short: { label: "קצר", items: 6, minutes: 25 },
    full: { label: "מלא", items: 10, minutes: 45 }
  };

  /* config: { modules: [ids], length: "short"|"full", timed: bool } */
  PHYS.buildExam = function (config, seed) {
    const rnd = rng(seed);
    const mods = config.modules.length ? config.modules : PHYS.modules.map((m) => m.id);
    const n = PHYS.examLengths[config.length].items;
    const pool = PHYS.questions.filter((q) => mods.includes(q.module) && !DEPENDENT.has(q.id));
    const problems = shuffle(pool.filter((q) => q.exam), rnd);
    const regular = shuffle(pool.filter((q) => !q.exam), rnd);
    const picked = [];
    // 1) one exam problem per chosen module (two each for a full exam on 1–2 modules)
    const perModule = config.length === "full" && mods.length < 3 ? 2 : 1;
    for (const m of mods) problems.filter((q) => q.module === m).slice(0, perModule).forEach((q) => picked.push(q));
    // 2) fill with regular questions, cycling through modules so every one is represented
    let k = 0;
    while (picked.length < n && regular.length) {
      const m = mods[k++ % mods.length];
      const idx = regular.findIndex((q) => q.module === m);
      const q = regular.splice(idx >= 0 ? idx : 0, 1)[0];
      picked.push(q);
    }
    // easier first, multi-part problems last
    const order = (q) => (q.exam ? 10 : 0) + q.difficulty;
    picked.sort((a, b) => order(a) - order(b) || a.id.localeCompare(b.id));
    return picked.slice(0, n).map((q) => ({ id: q.id, seed: q.variant ? 1 + Math.floor(rnd() * 1e9) : null }));
  };

  PHYS.examQuestion = function (item) {
    const base = PHYS.questions.find((q) => q.id === item.id);
    if (!base) return null;
    if (item.seed && base.variant) {
      const v = base.variant(rng(item.seed));
      return { ...base, ...v, id: base.id + "~" + item.seed, baseId: base.id, isVariant: true };
    }
    return { ...base, baseId: base.id };
  };

  /* Parts of a question as gradeable units */
  PHYS.examParts = function (q) {
    if (q.type === "multi") return q.parts.map((p, i) => ({ ...p, key: i, skill: p.skill || q.skill }));
    return [{ ...q, key: 0, skill: q.skill }];
  };

  /* → { points, max, parts: [{ ok, blank, given, expected, msg, skill }] } */
  PHYS.gradeItem = function (q, answer) {
    const res = { points: 0, max: 0, parts: [] };
    const add = (part) => { res.parts.push(part); res.max += 1; if (part.ok) res.points += 1; };
    if (q.type === "mcq") {
      const blank = answer === null || answer === undefined;
      const ok = !blank && +answer === q.correctIndex;
      add({ ok, blank, given: blank ? null : +answer, expected: q.correctIndex, skill: q.skill,
        msg: ok || blank ? "" : (q.optionNotes && q.optionNotes[+answer]) || "" });
    } else if (q.type === "vector") {
      const blank = !answer;
      const d = blank ? { msg: "" } : PHYS.diagnoseVector(answer, q);
      const s = q.op === "add" ? 1 : -1;
      add({ ok: !!d.ok, blank, given: answer || null, expected: { x: q.A.x + s * q.B.x, y: q.A.y + s * q.B.y }, skill: q.skill, msg: d.ok ? "" : d.msg });
    } else {
      const parts = PHYS.examParts(q);
      parts.forEach((p, i) => {
        const raw = q.type === "multi" ? (answer || [])[i] : answer;
        const blank = isBlank(raw);
        const val = blank ? NaN : PHYS.parseNumber(raw);
        const ok = !blank && !isNaN(val) && Math.abs(val - p.correctAnswer) <= p.tolerance;
        const msg = ok || blank ? "" : isNaN(val) ? "זה לא מספר." : PHYS.diagnoseNumber(val, p);
        add({ ok, blank, given: blank ? null : raw, expected: p.correctAnswer, unit: p.unit, skill: p.skill, msg });
      });
    }
    return res;
  };

  PHYS.gradeExam = function (items, answers) {
    const out = { points: 0, max: 0, items: [], bySkill: {} };
    items.forEach((it, i) => {
      const q = PHYS.examQuestion(it);
      const g = PHYS.gradeItem(q, answers[i]);
      out.points += g.points; out.max += g.max;
      out.items.push(g);
      g.parts.forEach((p) => {
        const s = (out.bySkill[p.skill] = out.bySkill[p.skill] || { points: 0, max: 0 });
        s.max += 1; if (p.ok) s.points += 1;
      });
    });
    out.pct = out.max ? out.points / out.max : 0;
    return out;
  };
})();

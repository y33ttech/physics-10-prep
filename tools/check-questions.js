// Checks the whole course. Run:  node tools/check-questions.js
// - every numeric answer is recomputed here independently
// - misconception values never collide with the answer or each other
// - "similar question" generators are sampled and recomputed
// - every lesson challenge: starting state fails, known solution passes,
//   solution is reachable with the sliders
// - static copy in index.html is up to date
const fs = require("fs");
const path = require("path");
const vm = require("vm");

const ROOT = path.join(__dirname, "..");
const ctx = {};
ctx.window = ctx; // like a browser: window.PHYS is also the global PHYS
vm.createContext(ctx);
for (const f of ["data/curriculum.js", "data/questions.js", "data/exam.js", "data/lessons.js", "data/math-elementary.js", "data/math-secondary.js", "data/math-figures.js", "data/mistakes.js", "js/exam-core.js"]) {
  const src = fs.readFileSync(path.join(ROOT, f), "utf8");
  vm.runInContext(src, ctx, { filename: f });
}
const { questions, modules, skills, lessons } = ctx.window.PHYS;
const mathGrades = (ctx.window.MATH_DATA && ctx.window.MATH_DATA.grades) || [];
const mistakeCases = ctx.window.MISTAKES_DATA || [];

let errors = 0;
const fail = (id, msg) => { errors++; console.log(`✗ ${id}: ${msg}`); };

// Stray control characters usually mean a LaTeX "\t" or "\f" got eaten
for (const f of ["data/curriculum.js", "data/questions.js", "data/lessons.js", "data/math-elementary.js", "data/math-secondary.js", "data/mistakes.js"]) {
  const bad = (fs.readFileSync(path.join(ROOT, f), "utf8").match(/[\x00-\x08\x0b\x0c\x0e-\x1f\t]/g) || []).length;
  if (bad) fail(f, `${bad} control character(s) – probably a broken LaTeX escape`);
}

const hyp = (x, y) => Math.hypot(x, y);
const deg = (r) => (r * 180) / Math.PI;
const expected = {
  "vec-03": hyp(6, 8), "vec-05": hyp(3 + -1, 4 + 2), "vec-06": hyp(3 - -1, 4 - 2), "vec-08": 20 * Math.sin(Math.PI / 6),
  "vec-09": hyp(30 - 10, -40), "vec-10": deg(Math.atan2(3, -3)),
  "cv-01": 54 / 3.6, "cv-02": -20 + 4 * 10, "cv-05": 50 / 5, "cv-06": (36 / 3.6) * 120, "cv-07": 300 / (15 + 10),
  "cv-08": 15 * (300 / (15 + 10)), "cv-09": 150 / (30 - 20), "cv-10": 100 - 60, "cv-11": (100 - 60) / 40,
  "cv-12": (0 - 40) / 8, "cv-13": 20 + 20,
  "ca-01": 0 + 2 * 5, "ca-02": (0 - 20 ** 2) / (2 * -4), "ca-04": (0 - 72 / 3.6) / 4, "ca-05": 0.5 * 4 * 3 ** 2,
  "ca-06": Math.sqrt(5 ** 2 + 2 * 2 * 24), "ca-07": ((4 + 10) / 2) * 3,
  "ca-09": (() => { let d = 0, dt = 1e-4; for (let t = 0; t < 6; t += dt) d += Math.abs(12 - 3 * (t + dt / 2)) * dt; return d; })(),
  "ca-10": 10 / (0.5 * 2), "ca-12": (10 - 4) / 3, "ca-13": 0.5 * 4 * 12 - 0.5 * 2 * 6,
  "ca-14": [(0 - 20) / 4, ((20 + 0) / 2) * 4],
  // exam problems
  "ex-vec-1": [30, 30, hyp(30, 30), 45],
  "ex-vec-2": [-6, 8, 10],
  "ex-cv-1": [20, 3000 / 35, 20 * (3000 / 35)],
  "ex-cv-2": [5, -10, -20, 60],
  "ex-ca-1": [16, 40, 56, 4],
  "ex-ca-2": [4, -12, (() => { let d = 0, dt = 1e-4; for (let t = 0; t < 6; t += dt) d += Math.abs(-8 + 2 * (t + dt / 2)) * dt; return d; })()],
  "ex-ca-3": [4, -6, 78, 78 / 9]
};
const mcqKey = { "ca-15": 1, "vec-01": 2, "vec-02": 1, "vec-04": 1, "vec-07": 3, "cv-03": 1, "cv-04": 1, "ca-03": 1, "ca-08": 1, "ca-11": 1 };

// Variant answers recomputed from their params
const variantCheck = {
  "cv-01": (p) => p.kmh / 3.6,
  "ca-04": (p) => -(p.kmh / 3.6) / p.t,
  "ca-02": (p) => p.v0 ** 2 / (2 * p.dec),
  "cv-07": (p) => p.xB / (p.vA + p.vB),
  "vec-05": (p) => hyp(p.A[0] + p.B[0], p.A[1] + p.B[1])
};

function checkMistakes(id, spec) {
  const ms = spec.mistakes || [];
  ms.forEach((m, i) => {
    if (typeof m.value !== "number" || !isFinite(m.value)) fail(id, `mistake ${i} has no numeric value`);
    if (!m.msg) fail(id, `mistake ${i} has no message`);
    if (Math.abs(m.value - spec.correctAnswer) <= spec.tolerance * 2) fail(id, `mistake ${m.value} is within tolerance of the answer ${spec.correctAnswer}`);
    ms.forEach((o, j) => { if (j > i && Math.abs(o.value - m.value) <= spec.tolerance) fail(id, `mistakes ${i} and ${j} collide (${m.value})`); });
  });
}

const ids = new Set();
const moduleIds = new Set(modules.map((m) => m.id));
const skillIds = new Set(skills.map((s) => s.id));
for (const q of questions) {
  if (ids.has(q.id)) fail(q.id, "duplicate id");
  ids.add(q.id);
  if (!moduleIds.has(q.module)) fail(q.id, `unknown module ${q.module}`);
  if (!skillIds.has(q.skill)) fail(q.id, `unknown or missing skill ${q.skill}`);
  if (![1, 2, 3].includes(q.difficulty)) fail(q.id, "bad difficulty");
  if (!q.prompt || !q.hint || !Array.isArray(q.solutionSteps) || !q.solutionSteps.length) fail(q.id, "missing prompt/hint/steps");
  if (/\bg\s*=\s*10|free fall|נפילה חופשית/.test(q.prompt)) fail(q.id, "out of scope (free fall)");

  if (q.type === "mcq") {
    if (!Array.isArray(q.options) || q.correctIndex == null || !q.options[q.correctIndex]) fail(q.id, "MCQ correct option missing");
    if (mcqKey[q.id] !== q.correctIndex) fail(q.id, `MCQ key mismatch (have ${q.correctIndex}, expected ${mcqKey[q.id]})`);
    if (!Array.isArray(q.optionNotes) || q.optionNotes.length !== q.options.length) fail(q.id, "optionNotes must have one entry per option");
    else q.options.forEach((_, i) => { if (i !== q.correctIndex && !String(q.optionNotes[i] || "").trim()) fail(q.id, `no explanation for wrong option ${i}`); });
  } else if (q.type === "numeric") {
    if (typeof q.tolerance !== "number" || q.tolerance <= 0) fail(q.id, "missing tolerance");
    if (typeof q.unit !== "string") fail(q.id, "missing unit");
    if (!(q.id in expected)) fail(q.id, "no independent recomputation");
    else if (Math.abs(expected[q.id] - q.correctAnswer) > q.tolerance) fail(q.id, `answer ${q.correctAnswer} but recomputed ${expected[q.id].toFixed(4)}`);
    checkMistakes(q.id, q);
    if (q.figure) q.figure.points.forEach(([t, y]) => { if (!Number.isInteger(t) || !Number.isInteger(y)) fail(q.id, `graph point (${t},${y}) is off the grid`); });
  } else if (q.type === "multi") {
    const exp = expected[q.id];
    if (!Array.isArray(exp) || exp.length !== q.parts.length) fail(q.id, "no independent recomputation for every part");
    q.parts.forEach((p, i) => {
      if (exp && Math.abs(exp[i] - p.correctAnswer) > p.tolerance) fail(q.id, `part ${i + 1}: answer ${p.correctAnswer} but recomputed ${exp[i]}`);
      if (!p.hint) fail(q.id, `part ${i + 1} has no hint`);
      checkMistakes(`${q.id}[${i + 1}]`, p);
    });
  } else if (q.type === "vector") {
    const s = q.op === "add" ? 1 : -1;
    const cands = { target: [q.A.x + s * q.B.x, q.A.y + s * q.B.y], other: [q.A.x - s * q.B.x, q.A.y - s * q.B.y], BminusA: [q.B.x - q.A.x, q.B.y - q.A.y], A: [q.A.x, q.A.y], B: [q.B.x, q.B.y] };
    const keys = Object.keys(cands);
    keys.forEach((a, i) => keys.slice(i + 1).forEach((b) => { if (cands[a][0] === cands[b][0] && cands[a][1] === cands[b][1]) fail(q.id, `${a} and ${b} are the same vector – feedback would be ambiguous`); }));
    if (Math.abs(cands.target[0]) > 7 || Math.abs(cands.target[1]) > 7) fail(q.id, "answer is outside the drawing pad (±7)");
  } else fail(q.id, `unknown type ${q.type}`);

  if (q.variant) {
    const ref = variantCheck[q.id];
    if (!ref) fail(q.id, "variant has no independent recomputation");
    for (let seed = 1; seed <= 200 && ref; seed++) {
      let s = seed;
      const rnd = () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; };
      const v = q.variant(rnd);
      const exp = ref(v.params);
      if (Math.abs(exp - v.correctAnswer) > 1e-9) { fail(q.id, `variant seed ${seed}: answer ${v.correctAnswer}, recomputed ${exp}`); break; }
      if (!v.hint || !v.prompt || !v.solutionSteps) { fail(q.id, `variant seed ${seed} is missing hint/prompt/steps`); break; }
      const before = errors;
      checkMistakes(`${q.id}~${seed}`, { ...v, tolerance: q.tolerance });
      if (errors > before) break;
    }
  }
}
for (const id of Object.keys(expected)) if (!ids.has(id)) fail(id, "expected entry has no question");

/* ---------- lessons ---------- */
// Independent models of what the sims report to check()
function kinState(st) {
  const T = 10;
  const s = { x0: 0, v0: 5, a: 0, stopAtRest: false, twoBodies: false, xB: 60, vB: -4, ...st };
  const ts = s.a !== 0 && -s.v0 / s.a > 1e-9 && -s.v0 / s.a < T ? -s.v0 / s.a : null;
  const raw = (t) => s.x0 + s.v0 * t + 0.5 * s.a * t * t;
  const xAt = (t) => (s.stopAtRest && ts !== null && t > ts ? raw(ts) : raw(t));
  const vAt = (t) => (s.stopAtRest && ts !== null && t > ts ? 0 : s.v0 + s.a * t);
  let meet = null;
  if (s.twoBodies && s.v0 !== s.vB) { const tm = (s.xB - s.x0) / (s.v0 - s.vB); if (tm >= 0 && tm <= T) meet = { t: tm, x: s.x0 + s.v0 * tm }; }
  return { ...s, xAt, vAt, xBAt: (t) => s.xB + s.vB * t, stopTime: ts, stopX: ts === null ? null : raw(ts), meet };
}
function vecState(st) {
  const s = { A: { x: 4, y: 3 }, B: { x: 2, y: -4 }, mode: "add", ...st };
  const k = s.mode === "add" ? 1 : -1;
  return { ...s, R: { x: s.A.x + k * s.B.x, y: s.A.y + k * s.B.y } };
}
const RANGES = { x0: [-50, 50, 1], v0: [-15, 15, 0.5], a: [-5, 5, 0.5], xB: [-50, 100, 1], vB: [-15, 15, 0.5] };
const reachable = (k, v) => { const r = RANGES[k]; return !r || (v >= r[0] && v <= r[1] && Math.abs(v / r[2] - Math.round(v / r[2])) < 1e-9); };

const lessonIds = new Set();
for (const l of lessons) {
  if (lessonIds.has(l.id)) fail(l.id, "duplicate lesson id");
  lessonIds.add(l.id);
  if (!moduleIds.has(l.module)) fail(l.id, "unknown module");
  if (!l.title || !l.hook || !l.takeaway || !l.tagline) fail(l.id, "missing title/hook/takeaway/tagline");
  (l.skills || []).forEach((s) => { if (!skillIds.has(s)) fail(l.id, `unknown skill ${s}`); });
  l.steps.forEach((step, i) => {
    const sid = `${l.id} step ${i + 1}`;
    if (!["text", "predict", "sim", "challenge", "question"].includes(step.type)) fail(sid, `unknown step type ${step.type}`);
    if ((step.type === "sim" || step.type === "challenge") && !["kin", "vec", "angle"].includes(step.sim)) fail(sid, `unknown sim ${step.sim}`);
    if (step.type === "challenge" && step.sim === "angle") fail(sid, "angle sim has no challenge model in the checker");
    if (step.type === "question" && !ids.has(step.id)) fail(sid, `question ${step.id} does not exist`);
    if (step.type === "predict" && (!step.options || !step.options[step.correctIndex] || !step.reveal)) fail(sid, "predict needs options, correctIndex and reveal");
    if (step.type === "challenge") {
      if (!skillIds.has(step.skill)) fail(sid, `unknown skill ${step.skill}`);
      if (!step.hint || !step.goal || !step.solution) fail(sid, "challenge needs goal, hint and solution");
      const model = step.sim === "vec" ? vecState : kinState;
      const init = { ...step.init }, sol = { ...step.init, ...step.solution };
      if (step.check(model(init)).ok) fail(sid, "challenge is already solved at the start");
      const r = step.check(model(sol));
      if (!r.ok) fail(sid, `known solution does not pass: ${r.msg}`);
      for (const k of Object.keys(step.solution)) {
        if ((step.lock || []).includes(k)) fail(sid, `solution changes ${k}, which is locked`);
        if (step.sim === "kin" && !reachable(k, step.solution[k])) fail(sid, `solution ${k}=${step.solution[k]} is not reachable with the slider`);
        if (step.sim === "vec") { const v = step.solution[k]; if (v && (Math.abs(v.x) > 8 || Math.abs(v.y) > 8 || v.x * 2 % 1 || v.y * 2 % 1)) fail(sid, `solution ${k} not reachable by dragging`); }
      }
    }
  });
}
// No Hebrew inside math: walk every evaluated string (incl. variant output) and look inside $…$ pairs
function scanMath(where, value, seen = new Set()) {
  if (typeof value === "string") {
    if (/[\x00-\x08\x0b\x0c\x0e-\x1f\t]/.test(value)) fail(where, `runtime control char (broken LaTeX escape?): ${JSON.stringify(value.slice(0, 60))}`);
    const re = /\$\$([\s\S]+?)\$\$|\$([^$]+?)\$/g;
    let m;
    while ((m = re.exec(value))) {
      const tex = m[1] || m[2];
      if (/[֐-׿]/.test(tex)) fail(where, `Hebrew inside math: $${tex.slice(0, 40)}$`);
      const badCmd = tex.match(/(?<![\\a-zA-Z])(frac|dfrac|sqrt|cdot|times|neq|approx|Rightarrow|Leftarrow|Delta|theta|alpha|beta|gamma|circ|pm|le|ge)\b/);
      if (badCmd) fail(where, `missing backslash before LaTeX command "${badCmd[0]}" in: $${tex.slice(0, 40)}$`);
    }
  } else if (value && typeof value === "object" && !seen.has(value)) {
    seen.add(value);
    for (const [k, v] of Object.entries(value)) if (k !== "baseQuestion") scanMath(where, v, seen);
  }
}
for (const q of questions) {
  scanMath(q.id, q);
  if (q.variant) for (let seed = 1; seed <= 20; seed++) { let s = seed; scanMath(`${q.id}~${seed}`, q.variant(() => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; })); }
  // A first-step hint must not already state the answer
  if ((q.type === "numeric" || q.type === "vector") && q.solutionSteps.length >= 3) {
    const ans = q.type === "numeric" ? String(Math.round(Math.abs(q.correctAnswer) * 100) / 100) : null;
    if (ans && new RegExp(`=\\s*-?${ans.replace(".", "\\.")}(?![\\d.a-zA-Z])`).test(q.solutionSteps[0])) fail(q.id, "first solution step (shown as the last hint) states the answer");
  }
}
lessons.forEach((l) => scanMath(l.id, l));
modules.forEach((m) => scanMath(m.id, m));

/* ---------- exam: grading and assembly ---------- */
const P = ctx.window.PHYS;
for (const q of questions) {
  // the key scores full marks; every known mistake scores zero and names itself
  const key = q.type === "mcq" ? q.correctIndex
    : q.type === "vector" ? { x: q.A.x + (q.op === "add" ? 1 : -1) * q.B.x, y: q.A.y + (q.op === "add" ? 1 : -1) * q.B.y }
    : q.type === "multi" ? q.parts.map((p) => String(p.correctAnswer)) : String(q.correctAnswer);
  const g = P.gradeItem(q, key);
  if (g.points !== g.max) fail(q.id, `exam grading: the correct answer scores ${g.points}/${g.max}`);
  const blank = P.gradeItem(q, q.type === "multi" ? [] : null);
  if (blank.points !== 0 || blank.parts.some((p) => !p.blank)) fail(q.id, "exam grading: a blank answer is not graded as blank/0");
  P.examParts(q).forEach((part, i) => (part.mistakes || []).forEach((m) => {
    const ans = q.type === "multi" ? q.parts.map((p, j) => (j === i ? String(m.value) : String(p.correctAnswer))) : String(m.value);
    const r = P.gradeItem(q, ans).parts[i];
    if (r.ok) fail(q.id, `exam grading: mistake ${m.value} is marked correct`);
    else if (!r.msg) fail(q.id, `exam grading: mistake ${m.value} gets no diagnosis`);
  }));
  if (q.type === "multi" && q.parts.some((p) => !skillIds.has(p.skill || q.skill))) fail(q.id, "a part has an unknown skill");
}
const allMods = modules.map((m) => m.id);
const configs = [];
for (const length of ["short", "full"]) for (const mods of [allMods, ...allMods.map((m) => [m]), [allMods[0], allMods[2]]]) configs.push({ modules: mods, length });
for (const c of configs) for (let seed = 1; seed <= 60; seed++) {
  const items = P.buildExam(c, seed);
  const ids = items.map((it) => it.id);
  const tag = `exam ${c.length}/${c.modules.join("+")}#${seed}`;
  if (items.length !== P.examLengths[c.length].items) { fail(tag, `has ${items.length} items`); break; }
  if (new Set(ids).size !== ids.length) { fail(tag, "repeats a question"); break; }
  if (ids.some((id) => id === "cv-08" || id === "cv-11")) { fail(tag, "uses a question that depends on the one before it"); break; }
  const qs = items.map((it) => P.examQuestion(it));
  if (qs.some((q) => !q || !c.modules.includes(q.module))) { fail(tag, "has a question from another module"); break; }
  if (c.modules.some((m) => !qs.some((q) => q.module === m))) { fail(tag, "misses a chosen module"); break; }
  if (!qs.some((q) => q.exam)) { fail(tag, "has no exam-style problem"); break; }
  const again = P.buildExam(c, seed).map((it) => it.id + ":" + it.seed).join();
  if (again !== items.map((it) => it.id + ":" + it.seed).join()) { fail(tag, "is not reproducible from its seed"); break; }
}

for (const s of skills) if (!lessons.some((l) => l.skills.includes(s.id))) fail(s.id, "skill has no lesson");
for (const s of skills) if (questions.filter((q) => q.skill === s.id).length < 2) fail(s.id, "skill has fewer than 2 practice questions");

for (const m of modules) {
  if (m.worked.length < 3) fail(m.id, "fewer than 3 worked examples");
  if (!m.intuition || !m.intuition.picture || !m.intuition.tryIt) fail(m.id, "missing intuition block");
  const n = questions.filter((q) => q.module === m.id).length;
  const nl = lessons.filter((l) => l.module === m.id).length;
  console.log(`  ${m.id}: ${nl} lessons, ${n} questions, ${m.videos.length} videos, ${m.worked.length} worked examples`);
}

/* ---------- math 1–10 & spot the mistake ---------- */
if (mathGrades.length !== 10) fail("math", `expected 10 grades (1–10), got ${mathGrades.length}`);
const mathTopicIds = new Set();
const mathExIds = new Set();
const mistakeIds = new Set(mistakeCases.map((c) => c.id));
for (const g of mathGrades) {
  for (const t of g.topics) {
    if (mathTopicIds.has(t.id)) fail(t.id, "duplicate math topic id");
    mathTopicIds.add(t.id);
  }
}
let mathExCount = 0;
for (const g of mathGrades) {
  scanMath(g.id, g);
  for (const t of g.topics) {
    if (!t.spark || !t.spark.options || !t.spark.options[t.spark.correctIndex] || !t.spark.reveal) fail(t.id, "invalid spark");
    if (!t.whyNeed || !Array.isArray(t.whyWorks) || !t.whyWorks.length) fail(t.id, "missing whyNeed/whyWorks");
    if (!Array.isArray(t.exercises) || t.exercises.length < 3) fail(t.id, "needs at least 3 progressive exercises");
    const diffs = new Set(t.exercises.map((e) => e.difficulty));
    if (!diffs.has(1) || !diffs.has(2) || !diffs.has(3)) fail(t.id, "exercises must cover difficulties 1, 2, and 3");
    for (const c of t.connectors || []) {
      if (c.target.startsWith("phys:")) {
        if (!moduleIds.has(c.target.slice(5))) fail(t.id, `unknown physics connector ${c.target}`);
      } else if (!mathTopicIds.has(c.target)) {
        fail(t.id, `unknown math connector ${c.target}`);
      }
    }
    for (const mid of t.relatedMistakes || []) {
      if (!mistakeIds.has(mid)) fail(t.id, `unknown relatedMistake ${mid}`);
    }
    for (const ex of t.exercises) {
      mathExCount++;
      if (mathExIds.has(ex.id)) fail(ex.id, "duplicate math exercise id");
      mathExIds.add(ex.id);
      if (ex.type === "mcq") {
        if (!ex.options || !ex.options[ex.correctIndex]) fail(ex.id, "missing mcq option");
      } else if (ex.type === "numeric") {
        if (typeof ex.correctAnswer !== "number" || !isFinite(ex.correctAnswer)) fail(ex.id, "invalid numeric answer");
        checkMistakes(ex.id, ex);
      } else fail(ex.id, `unknown exercise type ${ex.type}`);
    }
  }
}
const seenMistakes = new Set();
for (const c of mistakeCases) {
  scanMath(c.id, c);
  if (seenMistakes.has(c.id)) fail(c.id, "duplicate mistake id");
  seenMistakes.add(c.id);
  if (!mathTopicIds.has(c.topicId)) fail(c.id, `unknown topicId ${c.topicId}`);
  if (!Array.isArray(c.lines) || !c.lines[c.mistakeLine]) fail(c.id, "invalid mistakeLine");
  if (!Array.isArray(c.whyOptions) || !c.whyOptions[c.whyCorrectIndex]) fail(c.id, "invalid whyCorrectIndex");
  if (!c.correction || !c.explanation || !c.teacherMark) fail(c.id, "missing correction/explanation/teacherMark");
}
const mathFigures = ctx.window.MATH_FIGURES || {};
for (const fid of Object.keys(mathFigures)) {
  if (!mathExIds.has(fid)) fail(fid, "MATH_FIGURES key does not match any math exercise id");
}
console.log(`  math 1-10: ${mathGrades.length} grades, ${mathTopicIds.size} topics, ${mathExCount} exercises (${Object.keys(mathFigures).length} with SVG figures)`);
console.log(`  mistakes:  ${mistakeCases.length} cases (${mistakeCases.filter((c) => c.realExam).length} from real exams)`);

// The static copy in index.html must match the data
const built = require("child_process").spawnSync(process.execPath, [path.join(__dirname, "build.js"), "--check"], { encoding: "utf8" });
process.stdout.write(built.stdout || "");
if (built.status !== 0) { errors++; process.stdout.write(built.stderr || ""); }

console.log(errors ? `\n${errors} problem(s) found` : `\nAll ${questions.length} physics Qs, ${lessons.length} lessons, ${mathTopicIds.size} math topics (${mathExCount} exercises) & ${mistakeCases.length} mistake cases OK`);
process.exit(errors ? 1 : 0);

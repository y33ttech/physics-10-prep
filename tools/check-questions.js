// Sanity-checks the question bank. Run:  node tools/check-questions.js
// Each numeric answer is recomputed here from its givens, independently.
const fs = require("fs");
const path = require("path");
const vm = require("vm");

const ctx = {};
ctx.window = ctx; // like a browser: window.PHYS is also the global PHYS
vm.createContext(ctx);
for (const f of ["data/curriculum.js", "data/questions.js"]) {
  vm.runInContext(fs.readFileSync(path.join(__dirname, "..", f), "utf8"), ctx, { filename: f });
}
const { questions, modules } = ctx.window.PHYS;

const hyp = (x, y) => Math.hypot(x, y);
const deg = (r) => (r * 180) / Math.PI;
const expected = {
  "vec-03": hyp(6, 8),
  "vec-05": hyp(3 + -1, 4 + 2),
  "vec-06": hyp(3 - -1, 4 - 2),
  "vec-08": 20 * Math.sin(Math.PI / 6),
  "vec-09": hyp(30 - 10, -40),
  "vec-10": deg(Math.atan2(3, -3)),
  "cv-01": 54 / 3.6,
  "cv-02": -20 + 4 * 10,
  "cv-05": 50 / 5,
  "cv-06": (36 / 3.6) * 120,
  "cv-07": 300 / (15 + 10),
  "cv-08": 15 * (300 / (15 + 10)),
  "cv-09": 150 / (30 - 20),
  "cv-10": 100 - 60,
  "cv-11": (100 - 60) / 40,
  "ca-01": 0 + 2 * 5,
  "ca-02": (0 - 20 ** 2) / (2 * -4),
  "ca-04": (0 - 72 / 3.6) / 4,
  "ca-05": 0.5 * 4 * 3 ** 2,
  "ca-06": Math.sqrt(5 ** 2 + 2 * 2 * 24),
  "ca-07": ((4 + 10) / 2) * 3,
  "ca-09": (() => { // distance = integral of |v| numerically
    let d = 0, dt = 1e-4;
    for (let t = 0; t < 6; t += dt) d += Math.abs(12 - 3 * (t + dt / 2)) * dt;
    return d;
  })(),
  "ca-10": 10 / (0.5 * 2),
};
const mcqKey = { "vec-01": 2, "vec-02": 1, "vec-04": 1, "vec-07": 3, "cv-03": 1, "cv-04": 1, "ca-03": 1, "ca-08": 1, "ca-11": 1 };

let errors = 0;
const fail = (id, msg) => { errors++; console.log(`✗ ${id}: ${msg}`); };
const ids = new Set();
const moduleIds = new Set(modules.map((m) => m.id));

for (const q of questions) {
  if (ids.has(q.id)) fail(q.id, "duplicate id");
  ids.add(q.id);
  if (!moduleIds.has(q.module)) fail(q.id, `unknown module ${q.module}`);
  if (![1, 2, 3].includes(q.difficulty)) fail(q.id, "bad difficulty");
  if (!q.prompt || !q.hint || !Array.isArray(q.solutionSteps) || !q.solutionSteps.length) fail(q.id, "missing prompt/hint/steps");
  if (/\bg\s*=\s*10|free fall|נפילה חופשית/.test(q.prompt)) fail(q.id, "out of scope (free fall)");
  if (q.type === "mcq") {
    if (!Array.isArray(q.options) || q.correctIndex == null || !q.options[q.correctIndex]) fail(q.id, "MCQ correct option missing");
    if (mcqKey[q.id] !== q.correctIndex) fail(q.id, `MCQ key mismatch (have ${q.correctIndex}, expected ${mcqKey[q.id]})`);
    if (!Array.isArray(q.optionNotes) || q.optionNotes.length !== q.options.length) fail(q.id, "optionNotes must have one entry per option");
    else q.options.forEach((_, i) => {
      if (i !== q.correctIndex && !String(q.optionNotes[i] || "").trim()) fail(q.id, `no explanation for wrong option ${i}`);
    });
  } else if (q.type === "numeric") {
    if (typeof q.tolerance !== "number" || q.tolerance <= 0) fail(q.id, "missing tolerance");
    if (typeof q.unit !== "string") fail(q.id, "missing unit");
    if (!(q.id in expected)) fail(q.id, "no independent recomputation");
    else if (Math.abs(expected[q.id] - q.correctAnswer) > q.tolerance) fail(q.id, `answer ${q.correctAnswer} but recomputed ${expected[q.id].toFixed(4)}`);
  } else fail(q.id, `unknown type ${q.type}`);
}
for (const id of Object.keys(expected)) if (!ids.has(id)) fail(id, "expected entry has no question");

for (const m of modules) {
  if (m.worked.length < 3) fail(m.id, "fewer than 3 worked examples");
  if (!m.intuition || !m.intuition.picture || !m.intuition.tryIt) fail(m.id, "missing intuition block");
  const n = questions.filter((q) => q.module === m.id).length;
  console.log(`  ${m.id}: ${n} questions, ${m.videos.length} videos, ${m.worked.length} worked examples`);
}
// The static copy in index.html must match the data
const built = require("child_process").spawnSync(process.execPath, [path.join(__dirname, "build.js"), "--check"], { encoding: "utf8" });
process.stdout.write(built.stdout || "");
if (built.status !== 0) { errors++; process.stdout.write(built.stderr || ""); }

console.log(errors ? `\n${errors} problem(s) found` : `\nAll ${questions.length} questions OK`);
process.exit(errors ? 1 : 0);

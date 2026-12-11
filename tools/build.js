// Writes a static, readable copy of all the course content into index.html
// (for readers and tools that don't run JavaScript), stamps the real
// progress total, and adds ?v=<hash> to local CSS/JS so GitHub Pages
// never serves a new index.html with an old cached script.
//
//   node tools/build.js          update index.html
//   node tools/build.js --check  fail if index.html is out of date
const fs = require("fs");
const path = require("path");
const vm = require("vm");
const crypto = require("crypto");

const ROOT = path.join(__dirname, "..");
const read = (f) => fs.readFileSync(path.join(ROOT, f), "utf8");

const ctx = {};
ctx.window = ctx;
vm.createContext(ctx);
for (const f of ["data/curriculum.js", "data/questions.js", "data/exam.js", "data/lessons.js", "data/math-elementary.js", "data/math-secondary.js", "data/mistakes.js"]) vm.runInContext(read(f), ctx, { filename: f });
const { modules, questions, difficultyLabel, lessons } = ctx.window.PHYS;
const mathGrades = (ctx.window.MATH_DATA && ctx.window.MATH_DATA.grades) || [];
const mistakeCases = ctx.window.MISTAKES_DATA || [];

const letters = ["א", "ב", "ג", "ד", "ה"];
const total = lessons.length;

function answerText(q) {
  const num = (n, u) => `${Math.round(n * 100) / 100} ${u || ""}`.trim();
  if (q.type === "mcq") return letters[q.correctIndex] + ". " + q.options[q.correctIndex];
  if (q.type === "vector") { const k = q.op === "add" ? 1 : -1; return `R = (${q.A.x + k * q.B.x}, ${q.A.y + k * q.B.y})`; }
  if (q.type === "multi") return q.parts.map((p, i) => `שלב ${i + 1}: ${num(p.correctAnswer, p.unit)}`).join(" · ");
  return num(q.correctAnswer, q.unit);
}

function lessonHtml(l) {
  const stepHtml = (s) => {
    if (s.type === "text") return `${s.title ? `<h5>${s.title}</h5>` : ""}${s.html}`;
    if (s.type === "predict") return `<p><strong>נחשו:</strong> ${s.prompt}</p><ol type="a">${s.options.map((o) => `<li>${o}</li>`).join("")}</ol><details><summary>התשובה</summary><p>${s.reveal}</p></details>`;
    if (s.type === "sim") return `<p><strong>בסימולציה:</strong> ${s.caption || ""}</p>`;
    if (s.type === "challenge") return `<p><strong>אתגר בסימולציה:</strong> ${s.goal}</p><details><summary>רמז</summary><p>${s.hint}</p></details>`;
    if (s.type === "question") { const q = questions.find((x) => x.id === s.id); return q ? `<p><strong>בדקו את עצמכם:</strong> ${q.prompt}</p>` : ""; }
    return "";
  };
  return `<article><h4>${l.title}</h4><p><em>${l.tagline}</em></p><p><strong>הבעיה:</strong> ${l.hook}</p><ol>${l.steps.map((s) => `<li>${stepHtml(s)}</li>`).join("")}</ol><p><strong>מה למדנו:</strong> ${l.takeaway}</p></article>`;
}

function moduleHtml(m) {
  const qs = questions.filter((q) => q.module === m.id);
  const ls = lessons.filter((l) => l.module === m.id);
  return `
<section id="static-${m.id}">
  <h2>מודול ${m.num}: ${m.title}</h2>
  <p>${m.intro}</p>
  <h3>שיעורים מודרכים (${ls.length})</h3>
  ${ls.map(lessonHtml).join("\n  ")}
  <h3>התמונה בראש</h3>
  ${m.intuition.picture}
  <p><strong>נסו בעצמכם:</strong> ${m.intuition.tryIt}</p>
  <h3>הכללים בקצרה</h3>
  ${m.notes.map((n) => `<h4>${n.title}</h4>\n  ${n.html}`).join("\n  ")}
  <h3>נוסחאות</h3>
  <ul>${m.formulas.map((f) => `<li>${f.name}: $${f.tex}$</li>`).join("")}</ul>
  ${m.callouts.map((c) => `<p>${c.html}</p>`).join("\n  ")}
  <h3>סרטונים</h3>
  <ul>${m.videos.map((v) => `<li><a href="https://www.youtube.com/watch?v=${v.id}">${v.title}</a> – ${v.channel} (${v.dur})${v.optional ? " · רשות" : ""}. ${v.why}</li>`).join("")}</ul>
  <h3>דוגמאות פתורות</h3>
  ${m.worked.map((w, i) => `<details><summary>דוגמה ${i + 1}: ${w.title}</summary><p>${w.q}</p><ol>${w.steps.map((s) => `<li>${s}</li>`).join("")}</ol><p><strong>תשובה:</strong> ${w.answer}</p></details>`).join("\n  ")}
  <h3>שאלות לתרגול (${qs.length})</h3>
  <ol>
  ${qs.map((q) => `<li><p>[${difficultyLabel[q.difficulty]}${q.trap ? " · מלכודת: " + q.trap : ""}] ${q.prompt}</p>${
    q.type === "mcq" ? `<ol type="a">${q.options.map((o, i) => `<li>${o}${q.optionNotes && q.optionNotes[i] ? ` <em>(למה לא: ${q.optionNotes[i]})</em>` : ""}</li>`).join("")}</ol>` : ""
  }<details><summary>רמז</summary><p>${q.hint}</p></details><details><summary>פתרון מלא</summary><ol>${q.solutionSteps.map((s) => `<li>${s}</li>`).join("")}</ol><p><strong>תשובה:</strong> ${
    answerText(q)
  }</p></details></li>`).join("\n  ")}
  </ol>
</section>`;
}

const mathTopicsTotal = mathGrades.reduce((n, g) => n + g.topics.length, 0);
const mathExTotal = mathGrades.reduce((n, g) => n + g.topics.reduce((m, t) => m + t.exercises.length, 0), 0);
const mathStaticHtml = `
<section id="static-math">
  <h2>מתמטיקה אינטואיטיבית – כיתות א'–י' (${mathTopicsTotal} נושאים · ${mathExTotal} תרגילים)</h2>
  ${mathGrades.map((g) => `<article><h3>${g.he} – ${g.tagline}</h3><ul>${g.topics.map((t) => `<li><strong>${t.title}</strong>: ${t.tagline}</li>`).join("")}</ul></article>`).join("\n  ")}
</section>
<section id="static-mistakes">
  <h2>מיני-משחק: אתר את הטעות (${mistakeCases.length} תיקים)</h2>
  <ul>${mistakeCases.map((c) => `<li>[${c.gradeLabel}${c.realExam ? " · ממבחן אמיתי" : ""}] <strong>${c.title}</strong> – ${c.topicLabel}</li>`).join("")}</ul>
</section>`;

const staticHtml = `<!-- STATIC:START -->
<div class="static-fallback">
<h1>בגרויות אונליין – מתמטיקה א'–י' ופיזיקה י'</h1>
<p>אתר ללמידה עצמית ואינטואיטיבית: מתמטיקה כיתות א'–י' (${mathTopicsTotal} נושאים ו-${mathExTotal} תרגילים ברמת קושי עולה), מיני-משחק בלשי "אתר את הטעות" (${mistakeCases.length} תיקים כולל טעויות אמיתיות ממבחנים), וקורס פיזיקה לכיתה י' (${modules.length} מודולים, ${lessons.length} שיעורים מודרכים, ${questions.length} שאלות תרגול ומצב מבחן). הסימולציות, הבדיקה האוטומטית והמשחק דורשים JavaScript.</p>
${mathStaticHtml.replace(/<(?![a-zA-Z\/!])/g, "&lt;")}
${modules.map(moduleHtml).join("\n").replace(/<(?![a-zA-Z\/!])/g, "&lt;")}
</div>
<!-- STATIC:END -->`;

// Version stamp from the content of every local asset
const assets = ["styles/custom.css", "data/exam.js", "js/exam-core.js", "js/exam.js", "js/icons.js", "js/sim-angle.js", "js/sim-shapes.js", "js/sim-slope.js", "js/sim-trig.js", "data/curriculum.js", "data/questions.js", "data/lessons.js", "data/physics-figures.js",
  "data/math-elementary.js", "data/math-secondary.js", "data/math-figures.js", "data/mistakes.js", "js/math-view.js", "js/mistakes-game.js", "js/trinomial-game.js", "js/slope-game.js", "js/games-calc.js", "js/games-levels.js", "js/games-hub.js", "js/feedback.js",
  "js/sim-vectors.js", "js/sim-kinematics.js", "js/mastery.js", "js/quiz-engine.js", "js/equation-picker.js", "js/lesson-engine.js", "js/app.js"];
const hash = crypto.createHash("sha1");
for (const a of assets) hash.update(read(a).replace(/\r\n/g, "\n"));
const ver = hash.digest("hex").slice(0, 8);

const norm = (s) => s.replace(/\r\n/g, "\n");
const before = norm(read("index.html"));
let after = before.replace(/<!-- STATIC:START -->[\s\S]*?<!-- STATIC:END -->/, staticHtml);
let stamped = 0;
after = after.replace(/(<span[^>]*\bid="progress-text"[^>]*>)[^<]*(<\/span>)/g, (_, open, close) => { stamped++; return `${open}שיעורים 0/${total} · נושאים שנמדדו 0/${ctx.window.PHYS.skills.length}${close}`; });
if (stamped !== 1) { console.error(`✗ expected exactly one #progress-text in index.html, found ${stamped}`); process.exit(1); }
for (const a of assets) {
  const esc = a.replace(/[.\/]/g, (c) => "\\" + c);
  after = after.replace(new RegExp(`((?:src|href)=")${esc}(?:\\?v=[0-9a-f]+)?(")`, "g"), `$1${a}?v=${ver}$2`);
}
for (const a of assets) if (!after.includes(`${a}?v=${ver}`)) { console.error(`✗ index.html does not reference ${a}`); process.exit(1); }
const unversioned = [...after.matchAll(/(?:src|href)="((?:js|data|styles)\/[^"?]+)"/g)].map((m) => m[1]);
if (unversioned.length) { console.error("✗ local files without ?v= stamp (add them to assets): " + unversioned.join(", ")); process.exit(1); }
if (/undefined|NaN|\[object Object\]/.test(staticHtml)) { console.error("✗ static copy contains undefined/NaN/[object Object]"); process.exit(1); }

if (process.argv.includes("--check")) {
  if (after !== before) { console.error("✗ index.html is out of date – run: node tools/build.js"); process.exit(1); }
  console.log(`✓ index.html up to date (v=${ver}, ${total} progress items)`);
} else {
  fs.writeFileSync(path.join(ROOT, "index.html"), after);
  console.log(after === before ? `index.html already up to date (v=${ver})` : `✓ index.html updated (v=${ver}, ${total} progress items, static copy ${Math.round(staticHtml.length / 1024)} KB)`);
}

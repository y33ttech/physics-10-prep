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
for (const f of ["data/curriculum.js", "data/questions.js"]) vm.runInContext(read(f), ctx, { filename: f });
const { modules, questions, difficultyLabel } = ctx.window.PHYS;

const letters = ["א", "ב", "ג", "ד", "ה"];
const total = modules.reduce((n, m) => n + m.videos.length, 0) + questions.length;

function moduleHtml(m) {
  const qs = questions.filter((q) => q.module === m.id);
  return `
<section id="static-${m.id}">
  <h2>מודול ${m.num}: ${m.title}</h2>
  <p>${m.intro}</p>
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
    q.type === "mcq" ? letters[q.correctIndex] + ". " + q.options[q.correctIndex] : q.correctAnswer + " " + (q.unit || "")
  }</p></details></li>`).join("\n  ")}
  </ol>
</section>`;
}

const staticHtml = `<!-- STATIC:START -->
<div class="static-fallback">
<h1>פיזיקה לכיתה י' – וקטורים וקינמטיקה</h1>
<p>אתר ללמידה עצמית: ${modules.length} מודולים, ${modules.reduce((n, m) => n + m.worked.length, 0)} דוגמאות פתורות, ${questions.length} שאלות תרגול עם רמז ופתרון מלא, ${modules.reduce((n, m) => n + m.videos.length, 0)} סרטונים, וסימולציות אינטראקטיביות (וקטורים ותנועה בקו ישר). הסימולציות, הבדיקה האוטומטית של התשובות ומעקב ההתקדמות דורשים JavaScript.</p>
${modules.map(moduleHtml).join("\n").replace(/<(?![a-zA-Z\/!])/g, "&lt;")}
</div>
<!-- STATIC:END -->`;

// Version stamp from the content of every local asset
const assets = ["styles/custom.css", "data/curriculum.js", "data/questions.js", "js/sim-vectors.js", "js/sim-kinematics.js",
  "js/quiz-engine.js", "js/equation-picker.js", "js/app.js"];
const hash = crypto.createHash("sha1");
for (const a of assets) hash.update(read(a).replace(/\r\n/g, "\n"));
const ver = hash.digest("hex").slice(0, 8);

const norm = (s) => s.replace(/\r\n/g, "\n");
const before = norm(read("index.html"));
let after = before.replace(/<!-- STATIC:START -->[\s\S]*?<!-- STATIC:END -->/, staticHtml);
after = after.replace(/(<span id="progress-text">)[^<]*(<\/span>)/, (_, open, close) => `${open}0 / ${total} הושלם${close}`);
for (const a of assets) {
  const esc = a.replace(/[.\/]/g, (c) => "\\" + c);
  after = after.replace(new RegExp(`((?:src|href)=")${esc}(?:\\?v=[0-9a-f]+)?(")`, "g"), `$1${a}?v=${ver}$2`);
}
for (const a of assets) if (!after.includes(`${a}?v=${ver}`)) { console.error(`✗ index.html does not reference ${a}`); process.exit(1); }

if (process.argv.includes("--check")) {
  if (after !== before) { console.error("✗ index.html is out of date – run: node tools/build.js"); process.exit(1); }
  console.log(`✓ index.html up to date (v=${ver}, ${total} progress items)`);
} else {
  fs.writeFileSync(path.join(ROOT, "index.html"), after);
  console.log(after === before ? `index.html already up to date (v=${ver})` : `✓ index.html updated (v=${ver}, ${total} progress items, static copy ${Math.round(staticHtml.length / 1024)} KB)`);
}

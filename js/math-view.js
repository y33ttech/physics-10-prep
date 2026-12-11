/* ============================================================
   Math Section Engine (כיתות א'–י'):
   Routes:
     #math                  → Grade 1–10 Hub + search + stage filter
     #math/g1 .. #math/g10  → Single grade overview
     #math/topic/<id>       → Curiosity spark → Why → Breakdown →
                              Connectors → Progressive Exercises
   ============================================================ */
window.PHYS = window.PHYS || {};

(function () {
  const PHYS = window.PHYS;
  const I = () => PHYS.icon;
  const KEY = "bagruyot-math-v1";
  const letters = ["א", "ב", "ג", "ד", "ה"];
  const diffMeta = {
    1: { label: "שלב 1 · חימום", cls: "diff-1" },
    2: { label: "שלב 2 · יישום", cls: "diff-2" },
    3: { label: "שלב 3 · אתגר", cls: "diff-3" }
  };

  function loadStore() {
    try {
      const d = JSON.parse(localStorage.getItem(KEY));
      if (d && d.solved) return d;
    } catch (e) {}
    return { solved: {}, sparked: {} };
  }
  let store = loadStore();
  function saveStore() {
    try { localStorage.setItem(KEY, JSON.stringify(store)); } catch (e) {}
    if (PHYS.refreshProgress) PHYS.refreshProgress();
  }

  function allGrades() { return (window.MATH_DATA && window.MATH_DATA.grades) || []; }
  function findGrade(id) { return allGrades().find((g) => g.id === id); }
  function findTopic(id) {
    for (const g of allGrades()) {
      const t = g.topics.find((x) => x.id === id);
      if (t) return { grade: g, topic: t };
    }
    return null;
  }
  function allTopicsFlat() {
    const out = [];
    for (const g of allGrades()) for (const t of g.topics) out.push({ grade: g, topic: t });
    return out;
  }

  function topicProgress(topic) {
    const total = topic.exercises.length;
    const done = topic.exercises.filter((e) => store.solved[e.id]).length;
    return { done, total };
  }
  function gradeProgress(grade) {
    let done = 0, total = 0;
    for (const t of grade.topics) {
      const p = topicProgress(t);
      done += p.done; total += p.total;
    }
    return { done, total };
  }
  function mathSummary() {
    let done = 0, total = 0, topics = 0;
    for (const g of allGrades()) {
      topics += g.topics.length;
      const p = gradeProgress(g);
      done += p.done; total += p.total;
    }
    return { done, total, topics, grades: allGrades().length };
  }

  function connectorHref(target) {
    if (target.startsWith("phys:")) return "#" + target.slice(5);
    return "#math/topic/" + target;
  }

  function gradeBarHtml(activeGradeId) {
    return `<nav class="grade-bar" aria-label="מעבר מהיר בין כיתות">
      <a class="grade-pill ${!activeGradeId ? "is-active" : ""}" href="#math">כל הכיתות</a>
      ${allGrades().map((g) => {
        const p = gradeProgress(g);
        const allDone = p.total > 0 && p.done === p.total;
        return `<a class="grade-pill ${activeGradeId === g.id ? "is-active" : ""} ${allDone ? "is-done" : ""}" href="#math/${g.id}" style="--mod:${g.color}">
          <span>${g.he}</span>
        </a>`;
      }).join("")}
    </nav>`;
  }

  /* ---------------- HUB (#math) ---------------- */
  function renderHub(root) {
    const sum = mathSummary();
    const grades = allGrades();
    root.innerHTML = `
      <section class="math-hero">
        <div class="eyebrow">מתמטיקה אינטואיטיבית · כיתות א'–י' · מותאם לתוכנית משרד החינוך</div>
        <h1>לא לשנן "ככה זה".<br>להבין <span class="marker">למה</span> זה עובד.</h1>
        <p>${sum.grades} כיתות, ${sum.topics} נושאים ו-${sum.total} תרגילים ברמת קושי עולה – בהתאמה ל<a href="https://mathematics-elementary.education.gov.il/" target="_blank" rel="noopener">תוכנית היסודי</a>, ל<a href="https://pop.education.gov.il/tchumey_daat/matmatika/chativat-beynayim/teaching-mathematics/tohnit-limudim/" target="_blank" rel="noopener">תוכנית חטיבת הביניים</a> ול<a href="https://meyda.education.gov.il/files/Pop/0files/matmatika/Chativa-Elyona/mafmar/hozer-mafmar-tashpaz.pdf" target="_blank" rel="noopener">חוזר המפמ״ר לתשפ״ז</a>: הבנה מושגית, קדם אנליזה, אוריינות וקישוריות בין תחומים.</p>
        <div class="math-hero-stats">
          <span class="stat-chip">${I()("check")} נפתרו <strong>${sum.done}/${sum.total}</strong> תרגילים</span>
          <a class="btn btn-primary btn-sm" href="#games">${I()("trophy")} אולם המשחקים (10 משחקים א'–י')</a>
          <a class="btn btn-sm" href="#games/derivatives">${I()("spark")} נגזרות</a>
          <a class="btn btn-sm" href="#games/domains">${I()("compass")} תחום הגדרה</a>
          <a class="btn btn-sm" href="#mistakes">${I()("eye")} אתר את הטעות</a>
        </div>
      </section>

      <div class="math-controls">
        <div class="seg" role="group" aria-label="סינון לפי שכבת גיל">
          <button type="button" data-stage="all" aria-pressed="true">כל הכיתות (א'–י')</button>
          <button type="button" data-stage="elementary" aria-pressed="false">יסודי (א'–ו')</button>
          <button type="button" data-stage="middle" aria-pressed="false">חטיבה (ז'–ט')</button>
          <button type="button" data-stage="high" aria-pressed="false">תיכון (י')</button>
        </div>
        <label class="math-search">
          <span class="sr-only">חיפוש נושא במתמטיקה</span>
          <input type="search" id="math-search-input" placeholder="חיפוש נושא (למשל: שברים, נגזרת, פיתגורס, x-1)..." autocomplete="off">
        </label>
      </div>

      <div class="grade-grid" id="math-grade-grid">
        ${grades.map((g) => {
          const p = gradeProgress(g);
          const pct = p.total ? Math.round((p.done / p.total) * 100) : 0;
          return `<article class="grade-card" data-stage="${g.stage}" data-search="${(g.he + " " + g.tagline + " " + g.topics.map((t) => t.title + " " + t.tagline).join(" ")).toLowerCase()}" style="--mod:${g.color}">
            <a class="grade-card-head" href="#math/${g.id}">
              <span class="grade-badge">${g.num}</span>
              <span class="grade-head-copy">
                <span class="grade-stage">${g.stageLabel}</span>
                <strong>${g.he}</strong>
              </span>
              <span class="grade-prog">${p.done}/${p.total}</span>
            </a>
            <p class="grade-tagline">${g.tagline}</p>
            <div class="grade-bar-track"><i style="width:${pct}%"></i></div>
            <ul class="grade-topic-links">
              ${g.topics.map((t) => {
                const tp = topicProgress(t);
                const ok = tp.done === tp.total && tp.total > 0;
                return `<li class="${ok ? "is-done" : ""}">
                  <a href="#math/topic/${t.id}">
                    <span class="gt-dot">${ok ? I()("check") : "•"}</span>
                    <span class="gt-name">${t.title}</span>
                  </a>
                </li>`;
              }).join("")}
            </ul>
          </article>`;
        }).join("")}
      </div>

      <section class="home-section">
        <a class="exam-promo" href="#mistakes">
          <span class="exam-promo-icon">${I()("eye")}</span>
          <span><strong>מיני-משחק: אתר את הטעות!</strong><span>פתרונות אמיתיים ממחברות ומבחנים (כולל טעויות אמיתיות מכיתה י'!) – לחצו על השורה שבה התלמיד נפל וגלו למה.</span></span>
          ${I()("arrow-left")}
        </a>
      </section>
    `;

    PHYS.renderMath(root);

    let activeStage = "all";
    const cards = [...root.querySelectorAll(".grade-card")];
    const input = root.querySelector("#math-search-input");
    function applyFilter() {
      const q = (input.value || "").trim().toLowerCase();
      cards.forEach((c) => {
        const stageOk = activeStage === "all" || c.dataset.stage === activeStage;
        const textOk = !q || c.dataset.search.includes(q);
        c.hidden = !(stageOk && textOk);
      });
    }
    root.querySelectorAll("[data-stage]").forEach((b) => {
      b.addEventListener("click", () => {
        activeStage = b.dataset.stage;
        root.querySelectorAll("[data-stage]").forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
        applyFilter();
      });
    });
    input.addEventListener("input", applyFilter);
  }

  /* ---------------- GRADE PAGE (#math/gX) ---------------- */
  function renderGrade(root, grade) {
    const grades = allGrades();
    const idx = grades.indexOf(grade);
    const prev = grades[idx - 1];
    const next = grades[idx + 1];
    const p = gradeProgress(grade);

      const gradeGames = PHYS.gamesHub ? PHYS.gamesHub.forGrade(grade.id) : [];

    root.innerHTML = `
      ${gradeBarHtml(grade.id)}
      <header class="module-hero" style="--mod:${grade.color}">
        <div class="module-num">${grade.num}</div>
        <div class="module-copy">
          <div class="eyebrow">מתמטיקה · ${grade.stageLabel} · ${grade.he}</div>
          <h1>${grade.he} – ${grade.tagline}</h1>
          <p>${grade.summary}</p>
        </div>
        <div class="module-mastery">
          <div class="small muted">התקדמות בכיתה זו</div>
          <div style="font-family:var(--display);font-size:1.7rem;margin:4px 0">${p.done} / ${p.total} תרגילים</div>
          <div class="grade-bar-track"><i style="width:${p.total ? Math.round((p.done / p.total) * 100) : 0}%"></i></div>
        </div>
      </header>

      ${gradeGames.length ? `
        <section class="grade-games-strip" aria-label="משחקים מומלצים לכיתה זו">
          <span class="gg-label">${I()("trophy")} משחקים ל${grade.he}:</span>
          ${gradeGames.map((gm) => `<a class="qg-pill" href="${gm.href}">${I()(gm.icon)} ${gm.title}</a>`).join("")}
        </section>
      ` : ""}

      <section class="page-section">
        <div class="section-head"><h2>נושאי הלימוד ב${grade.he}</h2><p>בחרו נושא כדי להתחיל משאלת סקרנות קצרה, להבין את ה"למה", ולתרגל ברמת קושי עולה.</p></div>
        <ol class="journey">
          ${grade.topics.map((t, i) => {
            const tp = topicProgress(t);
            const status = tp.done === tp.total && tp.total > 0 ? "done" : tp.done > 0 ? "progress" : i === 0 ? "next" : "new";
            const label = status === "done" ? "הושלם" : tp.done > 0 ? `${tp.done}/${tp.total} תרגילים` : `${tp.total} תרגילים`;
            return `<li class="journey-stop status-${status}">
              <a href="#math/topic/${t.id}">
                <span class="stop-node">${status === "done" ? I()("check") : i + 1}</span>
                <span class="stop-info">
                  <strong>${t.title}</strong>
                  <span>${t.tagline}</span>
                </span>
                <span class="stop-status">${label}</span>
              </a>
            </li>`;
          }).join("")}
        </ol>
      </section>

      <div class="module-end">
        <div>${prev ? `<a class="btn btn-sm" href="#math/${prev.id}">${I()("arrow-right")} ${prev.he}</a>` : `<a class="btn btn-sm" href="#math">כל הכיתות</a>`}</div>
        <div>${next ? `<a class="btn btn-primary" href="#math/${next.id}">הלאה אל ${next.he} ${I()("arrow-left")}</a>` : `<a class="btn btn-primary" href="#mistakes">למשחק אתר את הטעות ${I()("arrow-left")}</a>`}</div>
      </div>
    `;
    PHYS.renderMath(root);
  }

  /* ---------------- EXERCISE CARD ---------------- */
  function buildExerciseCard(ex, idx, total) {
    const dm = diffMeta[ex.difficulty] || diffMeta[1];
    const solved = !!store.solved[ex.id];
    const fig = ex.svg || (window.MATH_FIGURES && window.MATH_FIGURES[ex.id]) || "";
    const card = document.createElement("article");
    card.className = `q-card math-ex ${dm.cls} ${solved ? "is-solved" : ""}`;
    card.innerHTML = `
      <div class="q-head">
        <span class="q-badge ${dm.cls}">${dm.label}</span>
        <span class="q-status">${solved ? I()("check") + " נפתר" : `תרגיל ${idx + 1} מתוך ${total}`}</span>
      </div>
      <div class="q-prompt">${ex.prompt}</div>
      ${fig ? `<div class="ex-figure">${fig}</div>` : ""}
      <div class="q-body"></div>
      <div class="feedback" aria-live="polite"></div>
      <div class="q-tools">
        <button type="button" class="btn btn-sm btn-ghost" data-act="hint">${I()("bulb")} רמז</button>
        <button type="button" class="btn btn-sm btn-ghost" data-act="sol">${I()("book")} פתרון מלא</button>
      </div>
      <div class="hint-box callout callout-warn" hidden><strong>רמז:</strong> ${ex.hint}</div>
      <div class="solution-box callout callout-info" hidden>
        <strong>פתרון צעד אחר צעד:</strong>
        <ol>${ex.solutionSteps.map((s) => `<li>${s}</li>`).join("")}</ol>
      </div>
    `;

    const body = card.querySelector(".q-body");
    const fb = card.querySelector(".feedback");
    const statusEl = card.querySelector(".q-status");

    function markSolved() {
      store.solved[ex.id] = 1;
      saveStore();
      card.classList.add("is-solved");
      statusEl.innerHTML = I()("check") + " נפתר";
    }

    if (ex.type === "mcq") {
      body.innerHTML = `<div class="mcq">${ex.options.map((o, k) =>
        `<button type="button" data-opt="${k}"><span class="opt-letter">${letters[k]}.</span><span>${o}</span></button>`
      ).join("")}</div>`;
      body.querySelectorAll("[data-opt]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const k = +btn.dataset.opt;
          body.querySelectorAll("[data-opt]").forEach((b) => b.classList.remove("sel-wrong", "sel-correct"));
          if (k === ex.correctIndex) {
            btn.classList.add("sel-correct");
            fb.className = "feedback ok";
            fb.innerHTML = "✓ מדויק! כל הכבוד.";
            markSolved();
          } else {
            btn.classList.add("sel-wrong");
            const note = (ex.optionNotes && ex.optionNotes[k]) || "לא בדיוק – נסו שוב או פתחו רמז.";
            fb.className = "feedback no";
            fb.innerHTML = "✗ " + note;
          }
          PHYS.renderMath(fb);
        });
      });
    } else {
      body.innerHTML = `<form class="num-form">
        <input type="text" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" class="num-input ltr" placeholder="-2, 0.5, 1/2" aria-label="תשובה מספרית">
        ${ex.unit ? `<span class="unit-tag">${ex.unit}</span>` : ""}
        <button type="submit" class="btn btn-primary btn-sm">${I()("check")} בדיקה</button>
      </form>`;
      const form = body.querySelector("form");
      const inp = body.querySelector("input");
      form.addEventListener("submit", (e) => {
        e.preventDefault();
        const val = PHYS.parseNumber ? PHYS.parseNumber(inp.value) : Number(inp.value.trim().replace("−", "-").replace(",", "."));
        if (!isFinite(val)) {
          fb.className = "feedback no";
          fb.textContent = "הקלידו מספר או שבר תקין (למשל 5, -2, 1.5 או -1/2).";
          return;
        }
        const tol = ex.tolerance || 0.01;
        if (Math.abs(val - ex.correctAnswer) <= tol) {
          fb.className = "feedback ok";
          fb.innerHTML = `✓ בול! התשובה היא $${ex.correctAnswer}$${ex.unit ? " " + ex.unit : ""}.`;
          markSolved();
        } else {
          const hit = (ex.mistakes || []).find((m) => Math.abs(val - m.value) <= tol * 2);
          fb.className = "feedback no";
          fb.innerHTML = "✗ " + (hit ? hit.msg : "עוד לא – בדקו את הסימן והשלבים, או הציצו ברמז.");
        }
        PHYS.renderMath(fb);
      });
    }

    card.querySelector('[data-act="hint"]').addEventListener("click", () => {
      const box = card.querySelector(".hint-box");
      box.hidden = !box.hidden;
      PHYS.renderMath(box);
    });
    card.querySelector('[data-act="sol"]').addEventListener("click", () => {
      const box = card.querySelector(".solution-box");
      box.hidden = !box.hidden;
      PHYS.renderMath(box);
    });

    return card;
  }

  /* ---------------- TOPIC PAGE (#math/topic/<id>) ---------------- */
  function renderTopic(root, topicId) {
    const found = findTopic(topicId);
    if (!found) { renderHub(root); return; }
    const { grade, topic } = found;
    const flat = allTopicsFlat();
    const fIdx = flat.findIndex((x) => x.topic.id === topic.id);
    const prev = flat[fIdx - 1];
    const next = flat[fIdx + 1];
    const mistakes = (topic.relatedMistakes || [])
      .map((id) => (window.MISTAKES_DATA || []).find((m) => m.id === id))
      .filter(Boolean);

    root.innerHTML = `
      <nav class="crumbs" aria-label="מיקום באתר">
        <a href="#math">מתמטיקה א'–י'</a>
        <span aria-hidden="true">‹</span>
        <a href="#math/${grade.id}">${grade.he}</a>
        <span aria-hidden="true">‹</span>
        <span>${topic.title}</span>
      </nav>

      <header class="topic-hero" style="--mod:${grade.color}">
        <div class="eyebrow">${grade.he} · ${grade.stageLabel} · ${PHYS.getStyle && PHYS.getStyle() === "vstyle" ? "V-Style (מסלול מובנה)" : "T-Style (ניחוש וסקרנות)"}</div>
        <h1>${topic.title}</h1>
        <p>${topic.tagline}</p>
        ${PHYS.styleSwitchHtml ? PHYS.styleSwitchHtml(true) : ""}
      </header>

      ${PHYS.getStyle && PHYS.getStyle() === "vstyle" ? `
        <!-- ==================== V-STYLE (4 STRUCTURED STEPS) ==================== -->
        <nav class="steps" aria-label="שלבי הלמידה (V-Style)">
          <a href="#" data-jump="v-intro">${I()("bulb")} <b>1. הקדמה</b></a>
          <a href="#" data-jump="v-rules">${I()("doc")} <b>2. כללים ונוסחאות</b></a>
          <a href="#" data-jump="v-example">${I()("book")} <b>3. דוגמה פתורה</b></a>
          <a href="#" data-jump="topic-practice">${I()("pencil")} <b>4. תרגול</b></a>
        </nav>

        <!-- 1. INTRO (WHAT WE ARE TALKING ABOUT) -->
        <section class="topic-section" id="v-intro">
          <div class="section-head"><span class="v-step-pill">שלב 1 מתוך 4</span><h2>הקדמה לנושא – על מה מדברים?</h2></div>
          <div class="intuition" style="--mod:${grade.color}">
            <div class="intuition-label">${I()("bulb")} הקדמה לנושא</div>
            <div class="intuition-body">
              <p><strong>${topic.tagline}</strong></p>
              <p>${topic.whyNeed}</p>
            </div>
          </div>
        </section>

        <!-- 2. RULES, STEPS & FORMULAS (+ INTERACTIVE LAB IF PRESENT) -->
        <section class="topic-section" id="v-rules">
          <div class="section-head"><span class="v-step-pill">שלב 2 מתוך 4</span><h2>שלבים, כללים ונוסחאות</h2></div>
          <div class="why-grid">
            ${topic.whyWorks.map((w) => `<article class="note-card"><h3>${w.title}</h3>${w.html}</article>`).join("")}
          </div>
          ${topic.breakdown ? `
            <div class="breakdown-box">
              <div class="breakdown-title">${I()("route")} ${topic.breakdown.title}</div>
              <ol class="breakdown-steps">
                ${topic.breakdown.steps.map((s) => `<li>${s}</li>`).join("")}
              </ol>
            </div>
          ` : ""}
          ${topic.widget ? `<div id="topic-widget" style="margin-top:18px"><div data-math-widget></div></div>` : ""}
        </section>

        <!-- 3. DETAILED WORKED EXAMPLE -->
        <section class="topic-section" id="v-example">
          <div class="section-head"><span class="v-step-pill">שלב 3 מתוך 4</span><h2>שאלה לדוגמה – פתרון מפורט שלב-אחר-שלב</h2></div>
          <article class="v-example-card">
            <div class="v-ex-q"><strong>שאלה לדוגמה:</strong> ${topic.spark.prompt}</div>
            <div class="v-ex-steps">
              <div class="v-ex-sub">שלבי הפתרון:</div>
              <ol>
                <li>מזהים מה נתון בשאלה ובוחרים את הכלל המתאים משלב 2.</li>
                <li>${topic.spark.reveal}</li>
              </ol>
            </div>
            <div class="final-answer">${I()("check")} <strong>תשובה:</strong> ${topic.spark.options[topic.spark.correctIndex]}</div>
          </article>
          ${topic.gameLink ? `
            <a class="exam-promo" href="${topic.gameLink.href}" style="margin-top:16px">
              <span class="exam-promo-icon">${I()("target")}</span>
              <span><strong>${topic.gameLink.title}</strong><span>${topic.gameLink.desc}</span></span>
              ${I()("arrow-left")}
            </a>
          ` : ""}
        </section>

        <!-- 4. PRACTICE SIMILAR QUESTIONS -->
        <section class="topic-section" id="topic-practice">
          <div class="section-head">
            <span class="v-step-pill">שלב 4 מתוך 4</span>
            <h2>${I()("pencil")} תרגול שאלות דומות</h2>
            <p>פתרו לבד לפי השלבים שראיתם בדוגמה – לכל טעות נפוצה יש הסבר ורמז ממוקד!</p>
          </div>
          <div class="stack" data-math-exercises></div>
        </section>
      ` : `
        <!-- ==================== T-STYLE (CURIOSITY & DISCOVERY) ==================== -->
        <!-- 1. CURIOSITY SPARK (BEFORE ANY DEFINITION!) -->
        <section class="spark-card" id="topic-spark">
          <div class="spark-kicker">${I()("spark")} רגע לפני שמתחילים – ניצוץ של סקרנות (בלי הגדרות!)</div>
          <div class="spark-prompt">${topic.spark.prompt}</div>
          <div class="mcq spark-opts">
            ${topic.spark.options.map((o, k) => `<button type="button" data-spark="${k}"><span class="opt-letter">${letters[k]}.</span><span>${o}</span></button>`).join("")}
          </div>
          <div class="spark-reveal callout" hidden></div>
        </section>

        <!-- 2. WHY WE NEED THIS -->
        <section class="topic-section">
          <div class="intuition" style="--mod:${grade.color}">
            <div class="intuition-label">${I()("bulb")} למה בכלל צריך את זה?</div>
            <div class="intuition-body"><p>${topic.whyNeed}</p></div>
          </div>
        </section>

        <!-- 3. INTERACTIVE LAB WIDGET (when topic has one) -->
        ${topic.widget ? `<section class="topic-section" id="topic-widget"><div data-math-widget></div></section>` : ""}

        <!-- 4. WHY IT WORKS + STEP-BY-STEP BREAKDOWN -->
        <section class="topic-section">
          <div class="section-head"><h2>${I()("book")} למה זה עובד ככה?</h2></div>
          <div class="why-grid">
            ${topic.whyWorks.map((w) => `<article class="note-card"><h3>${w.title}</h3>${w.html}</article>`).join("")}
          </div>
          ${topic.breakdown ? `
            <div class="breakdown-box">
              <div class="breakdown-title">${I()("route")} ${topic.breakdown.title}</div>
              <ol class="breakdown-steps">
                ${topic.breakdown.steps.map((s) => `<li>${s}</li>`).join("")}
              </ol>
            </div>
          ` : ""}
          ${topic.gameLink ? `
            <a class="exam-promo" href="${topic.gameLink.href}" style="margin-top:16px">
              <span class="exam-promo-icon">${I()("target")}</span>
              <span><strong>${topic.gameLink.title}</strong><span>${topic.gameLink.desc}</span></span>
              ${I()("arrow-left")}
            </a>
          ` : ""}
        </section>

        <!-- 5. PROGRESSIVE EXERCISES -->
        <section class="topic-section" id="topic-practice">
          <div class="section-head">
            <h2>${I()("pencil")} תרגול ברמת קושי עולה</h2>
            <p>מתחילים מחימום קצר, עוברים ליישום, ומסיימים באתגר. לכל טעות נפוצה יש הסבר ממוקד!</p>
          </div>
          <div class="stack" data-math-exercises></div>
        </section>
      `}

      <!-- CONNECTORS TO PREVIOUS MATERIAL -->
      ${topic.connectors && topic.connectors.length ? `
        <section class="topic-section">
          <div class="section-head">
            <h2>${I()("link")} קשר לחומר קודם (ועל מה זה נשען)</h2>
            <p>מתמטיקה היא לא אוסף של טריקים נפרדים – לחצו על כל כרטיס כדי לחזור לרעיון שממנו זה נולד:</p>
          </div>
          <div class="connector-grid">
            ${topic.connectors.map((c) => `
              <a class="connector-card" href="${connectorHref(c.target)}">
                <strong>${c.label}</strong>
                <span>${c.why}</span>
                <span class="conn-go">למעבר לנושא ${I()("arrow-left")}</span>
              </a>
            `).join("")}
          </div>
        </section>
      ` : ""}

      <!-- 6. RELATED SPOT THE MISTAKE CASES -->
      ${mistakes.length ? `
        <section class="topic-section">
          <div class="section-head">
            <h2>${I()("eye")} בלשים: אתר את הטעות בנושא הזה!</h2>
            <p>תלמידים רבים נופלים בדיוק כאן – נראה אם תצליחו לתפוס את הטעות:</p>
          </div>
          <div class="connector-grid">
            ${mistakes.map((m) => `
              <a class="connector-card mistake-link-card" href="#mistakes/${m.id}">
                <div class="ml-badges">
                  ${m.realExam ? '<span class="tag tag-exam">ממבחן אמיתי!</span>' : ""}
                  <span class="tag">${m.gradeLabel}</span>
                </div>
                <strong>${m.title}</strong>
                <span class="conn-go">לפתיחת התיק ${I()("arrow-left")}</span>
              </a>
            `).join("")}
          </div>
        </section>
      ` : ""}

      <div class="module-end">
        <div>${prev ? `<a class="btn btn-sm" href="#math/topic/${prev.topic.id}">${I()("arrow-right")} ${prev.grade.he}: ${prev.topic.title}</a>` : `<a class="btn btn-sm" href="#math/${grade.id}">חזרה ל${grade.he}</a>`}</div>
        <div>${next ? `<a class="btn btn-primary" href="#math/topic/${next.topic.id}">הנושא הבא: ${next.grade.he} ${I()("arrow-left")}</a>` : `<a class="btn btn-primary" href="#mistakes">למשחק אתר את הטעות ${I()("arrow-left")}</a>`}</div>
      </div>
    `;

    // Wire curiosity spark (only present in T-Style)
    const sparkRev = root.querySelector(".spark-reveal");
    if (sparkRev) root.querySelectorAll("[data-spark]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const k = +btn.dataset.spark;
        const ok = k === topic.spark.correctIndex;
        root.querySelectorAll("[data-spark]").forEach((b) => {
          b.disabled = true;
          if (+b.dataset.spark === topic.spark.correctIndex) b.classList.add("sel-correct");
          else if (+b.dataset.spark === k) b.classList.add("sel-wrong");
        });
        sparkRev.hidden = false;
        sparkRev.className = "spark-reveal callout " + (ok ? "callout-ok" : "callout-info");
        sparkRev.innerHTML = `<strong>${ok ? "בול באינטואיציה!" : "ניחוש מצוין – וזה בדיוק הרגע שמדליק את הסקרנות:"}</strong> ${topic.spark.reveal}`;
        store.sparked[topic.id] = 1;
        saveStore();
        PHYS.renderMath(sparkRev);
      });
    });

    // Mount interactive math widget if defined
    let widgetHandle = null;
    const wRoot = root.querySelector("[data-math-widget]");
    if (wRoot) {
      if (topic.widget === "shape-rotator" && PHYS.createShapeRotator) {
        widgetHandle = PHYS.createShapeRotator(wRoot, { initialShape: "circle", initialAngle: 0 });
      } else if (topic.widget === "slope-lab" && PHYS.createSlopeLab) {
        widgetHandle = PHYS.createSlopeLab(wRoot);
      } else if (topic.widget === "trig-lab" && PHYS.createTrigLab) {
        widgetHandle = PHYS.createTrigLab(wRoot);
      }
    }

    // Render progressive exercises
    const exHolder = root.querySelector("[data-math-exercises]");
    topic.exercises.forEach((ex, i) => exHolder.appendChild(buildExerciseCard(ex, i, topic.exercises.length)));

    // If this is g1-shapes, add a handy button inside exercise 1 to see square at 45° live!
    if (topic.id === "g1-shapes" && widgetHandle) {
      const firstExTools = exHolder.querySelector(".q-tools");
      if (firstExTools) {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "btn btn-sm";
        btn.innerHTML = `${I()("eye")} ראו ריבוע מסובב ב-45° במעבדה`;
        btn.addEventListener("click", () => {
          widgetHandle.setShape("square", 45);
          const wSec = root.querySelector("#topic-widget");
          if (wSec) wSec.scrollIntoView({ behavior: "smooth", block: "center" });
        });
        firstExTools.prepend(btn);
      }
    }

    PHYS.renderMath(root);
    return widgetHandle;
  }

  PHYS.mathView = {
    render(root, sub) {
      if (!sub) return renderHub(root);
      if (sub.startsWith("topic/")) return renderTopic(root, sub.slice(6));
      const g = findGrade(sub);
      if (g) return renderGrade(root, g);
      return renderHub(root);
    },
    titleFor(sub) {
      const clean = (s) => s.replace(/\\frac\{([^}]+)\}\{([^}]+)\}/g, "($1)/($2)")
        .replace(/\\text\{([^}]+)\}/g, "$1").replace(/\\times/g, "×").replace(/\\cdot/g, "·")
        .replace(/\\neq/g, "≠").replace(/\\pi/g, "π").replace(/\^\{\\circ\}|\^\\circ/g, "°")
        .replace(/[$\\{}]/g, "");
      if (!sub) return "מתמטיקה א'–י'";
      if (sub.startsWith("topic/")) {
        const f = findTopic(sub.slice(6));
        return f ? `${clean(f.topic.title)} · ${f.grade.he}` : "מתמטיקה א'–י'";
      }
      const g = findGrade(sub);
      return g ? `מתמטיקה · ${g.he}` : "מתמטיקה א'–י'";
    },
    summary: mathSummary,
    reset() {
      store = { solved: {}, sparked: {} };
      try { localStorage.removeItem(KEY); } catch (e) {}
    }
  };
})();

/* ============================================================
   App shell: routing, header, theme, formula drawer, home and
   module pages. Lessons open in their own full-screen workspace
   (js/lesson-engine.js).
   Routes: #home · #<module> · #<module>/<lessonId> · #<module>/practice-<skillId>
   ============================================================ */
(function () {
  const PHYS = window.PHYS;
  const I = PHYS.icon;
  const view = document.getElementById("view");
  const pct = (v) => Math.round(v * 100) + "%";

  /* ---------- math ---------- */
  PHYS.renderMath = function (el) {
    if (!el || !window.renderMathInElement) return;
    try {
      window.renderMathInElement(el, {
        delimiters: [
          { left: "$$", right: "$$", display: true },
          { left: "$", right: "$", display: false }
        ],
        throwOnError: false,
        ignoredClasses: ["no-math"]
      });
    } catch (e) { console.warn(e); }
  };

  /* ---------- header: lessons + measured topics ---------- */
  function renderProgress() {
    const done = PHYS.mastery.lessonsDone(), total = PHYS.lessons.length;
    const m = PHYS.mastery.overall(), c = PHYS.mastery.coverage();
    document.getElementById("progress-text").textContent =
      `שיעורים ${done}/${total} · נושאים שנמדדו ${c.assessed}/${c.total}${m === null ? "" : ` · שליטה בהם ${pct(m)}`}`;
    const p = total ? Math.round((done / total) * 100) : 0;
    document.getElementById("progress-fill").style.width = p + "%";
    document.getElementById("progress-bar").setAttribute("aria-valuenow", String(p));
  }
  PHYS.mastery.onChange(renderProgress);

  document.getElementById("reset-progress").addEventListener("click", () => {
    if (!confirm("לאפס את כל ההתקדמות – שיעורים, תשובות וסרטונים?")) return;
    PHYS.mastery.reset(); route();
  });

  /* ---------- theme ---------- */
  const themeBtn = document.getElementById("theme-btn");
  function applyThemeIcon() {
    const dark = document.documentElement.getAttribute("data-theme") === "dark";
    themeBtn.innerHTML = I(dark ? "sun" : "moon");
    themeBtn.setAttribute("aria-label", dark ? "מעבר למצב בהיר" : "מעבר למצב כהה");
  }
  themeBtn.addEventListener("click", () => {
    const next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    try { localStorage.setItem("phys10-theme", next); } catch (e) {}
    applyThemeIcon();
    active.forEach((s) => s.redraw && s.redraw());
    document.dispatchEvent(new Event("phys-theme")); // graphs and vector pads inside questions
  });
  applyThemeIcon();

  /* ---------- formula drawer ---------- */
  const drawer = document.getElementById("formula-drawer");
  const backdrop = document.getElementById("drawer-backdrop");
  const formulaBtn = document.getElementById("formula-btn");
  let drawerBuilt = false, lastFocus = null;
  function buildDrawer() {
    const body = document.getElementById("drawer-body");
    body.innerHTML =
      PHYS.formulaSheet.map((sec) => `
        <section>
          <h3>${sec.title}</h3>
          ${sec.items.map((f) => `<div class="formula-card"><div class="f-name">${f.name}</div><div class="f-tex">$$${f.tex}$$</div></div>`).join("")}
        </section>`).join("") +
      `<section>
         <h3>המרת יחידות</h3>
         <div class="callout callout-info" style="margin-bottom:10px">
           $\\text{km/h}\\to\\text{m/s}$: <strong>מחלקים</strong> ב-$3.6$ · $\\text{m/s}\\to\\text{km/h}$: <strong>כופלים</strong> ב-$3.6$
         </div>
         <table class="units-table"><tbody>
           ${PHYS.unitTable.map(([a, b]) => `<tr><td>${a}</td><td>=</td><td>${b}</td></tr>`).join("")}
         </tbody></table>
       </section>
       <section>
         <h3>כללי סימנים</h3>
         <div class="callout callout-warn">
           בוחרים כיוון חיובי אחד לכל השאלה.<br>
           $a$ ו-$v$ באותו סימן → <strong>מאיץ</strong> · סימנים הפוכים → <strong>מאט</strong>.<br>
           "ממנוחה" → $v_0=0$ · "עד לעצירה" → $v=0$.
         </div>
       </section>`;
    PHYS.renderMath(body);
    drawerBuilt = true;
  }
  function openDrawer() {
    if (!drawerBuilt) buildDrawer();
    lastFocus = document.activeElement;
    drawer.hidden = false; backdrop.hidden = false;
    document.getElementById("drawer-close").focus();
    document.body.style.overflow = "hidden";
  }
  function closeDrawer() {
    drawer.hidden = true; backdrop.hidden = true;
    document.body.style.overflow = "";
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }
  formulaBtn.addEventListener("click", openDrawer);
  PHYS.openDrawer = openDrawer;
  document.addEventListener("click", (e) => { if (e.target.closest("[data-open-formulas]")) { e.preventDefault(); openDrawer(); } });
  backdrop.addEventListener("click", closeDrawer);
  document.getElementById("drawer-close").addEventListener("click", closeDrawer);
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && !drawer.hidden) closeDrawer(); });

  /* ---------- header height for the sticky section bar ---------- */
  const topbar = document.querySelector(".topbar");
  const setTopbarH = () => document.documentElement.style.setProperty("--topbar-h", topbar.offsetHeight + "px");
  new ResizeObserver(setTopbarH).observe(topbar);
  setTopbarH();

  // [data-jump] scrolls within the page; the hash is reserved for routing
  document.addEventListener("click", (e) => {
    const a = e.target.closest("[data-jump]");
    if (!a) return;
    const target = document.getElementById(a.dataset.jump);
    if (!target) return;
    e.preventDefault();
    target.scrollIntoView({ behavior: "smooth", block: "start" });
  });

  /* ---------- shared pieces ---------- */
  let active = [];
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

  function skillBars(moduleId) {
    return PHYS.skills.filter((s) => !moduleId || s.module === moduleId).map((s) => {
      const m = PHYS.mastery.skill(s.id);
      const v = m.value;
      const cls = v === null ? "none" : v >= 0.8 ? "good" : v >= 0.6 ? "ok" : "weak";
      return `<a class="skill-row skill-${cls}" href="#${s.module}/practice-${s.id}" title="תרגול ממוקד: ${esc(s.name)}">
        <span class="skill-name">${s.name}</span>
        <span class="skill-bar"><i style="width:${v === null ? 0 : Math.round(v * 100)}%"></i></span>
        <span class="skill-val">${v === null ? (m.n ? "עוד שאלה" : "—") : pct(v)}</span>
      </a>`;
    }).join("");
  }

  function nextStepCard() {
    const r = PHYS.mastery.recommend();
    const practiceHref = (s) => `#${s.module}/practice-${s.id}`;
    let kicker, title, text, href, cta;
    if (r.lesson) {
      const p = PHYS.mastery.lesson(r.lesson.id);
      const m = PHYS.modules.find((x) => x.id === r.lesson.module);
      kicker = `${m.short} · שיעור ${PHYS.lessons.filter((l) => l.module === m.id).indexOf(r.lesson) + 1}`;
      title = r.lesson.title; text = r.lesson.tagline;
      href = `#${r.lesson.module}/${r.lesson.id}`; cta = p.step > 0 ? "להמשיך מאיפה שעצרתם" : "להתחיל את השיעור";
    } else if (r.weak) {
      kicker = "חיזוק"; title = r.weak.skill.name;
      text = `סיימתם את כל השיעורים. השליטה בנושא הזה היא ${pct(r.weak.mastery)} – כמה שאלות ממוקדות יעזרו.`;
      href = practiceHref(r.weak.skill); cta = "לתרגול ממוקד";
    } else {
      kicker = "סיימתם את כל השיעורים"; title = "שמירה על הידע";
      text = `תרגלו את הנושא שהכי פחות בטוח: ${r.review.skill.name}.`;
      href = practiceHref(r.review.skill); cta = "לתרגול";
    }
    const weakLine = r.lesson && r.weak
      ? `<a class="weak-line" href="${practiceHref(r.weak.skill)}">${I("warn")} <span><strong>${r.weak.skill.name}</strong> עדיין חלש (${pct(r.weak.mastery)}) – תרגול ממוקד</span> ${I("arrow-left")}</a>`
      : "";
    return `<section class="next-step">
      <div class="next-label">${I("compass")} הצעד הבא</div>
      <div class="next-kicker">${kicker}</div>
      <h2>${title}</h2>
      <p>${text}</p>
      <a class="btn btn-primary btn-lg" href="${href}">${cta} ${I("arrow-left")}</a>
      ${weakLine}
    </section>`;
  }

  /* The course as a route: modules in order, lessons as stops */
  function journeyMap() {
    const firstOpen = PHYS.lessons.find((l) => !PHYS.mastery.lesson(l.id).done);
    return `<div class="route-map">${PHYS.modules.map((m) => {
      const ls = PHYS.lessons.filter((l) => l.module === m.id);
      const d = ls.filter((l) => PHYS.mastery.lesson(l.id).done).length;
      return `<section class="route-leg" style="--mod:${m.color}">
        <a class="leg-head" href="#${m.id}">
          <span class="leg-num">${m.num}</span>
          <span class="leg-title"><strong>${m.title}</strong><span>${d}/${ls.length} שיעורים</span></span>
        </a>
        <ol class="leg-stops">${ls.map((l, i) => {
          const p = PHYS.mastery.lesson(l.id);
          const s = p.done ? "done" : l === firstOpen ? "next" : p.step > 0 ? "progress" : "new";
          return `<li class="stop stop-${s}"><a href="#${m.id}/${l.id}" title="${esc(l.tagline)}">
            <span class="stop-dot">${s === "done" ? I("check") : i + 1}</span>
            <span class="stop-name">${l.title}</span>
          </a></li>`;
        }).join("")}</ol>
      </section>`;
    }).join("")}</div>`;
  }

  /* ---------- home ---------- */
  function renderHome() {
    const migrated = PHYS.mastery.lessonsDone() === 0 && PHYS.questions.some((q) => PHYS.mastery.isSolved(q.id));
    const cov = PHYS.mastery.coverage();
    view.innerHTML = `
      <section class="home-hero">
        <div class="hero-copy">
          <div class="eyebrow">מעבדת פיזיקה · כיתה י'</div>
          <h1>לא לשנן נוסחאות.<br><span class="marker">לראות</span> אותן קורות.</h1>
          <p>${PHYS.lessons.length} שיעורים קצרים על וקטורים ותנועה. בכל שיעור מנחשים, בודקים בסימולציה, מבינים למה – ורק אז פותרים לבד.</p>
        </div>
        <svg class="hero-figure" viewBox="0 0 260 200" aria-hidden="true">
          <defs><marker id="hh" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0L10 5L0 10z" fill="context-stroke"/></marker></defs>
          <path d="M20 180 L150 60" stroke="var(--vecA)" stroke-width="6" stroke-linecap="round" marker-end="url(#hh)"/>
          <path d="M150 60 L240 150" stroke="var(--vecB)" stroke-width="6" stroke-linecap="round" marker-end="url(#hh)"/>
          <path d="M20 180 L240 150" stroke="var(--res)" stroke-width="7" stroke-linecap="round" marker-end="url(#hh)"/>
          <circle cx="20" cy="180" r="6" fill="var(--ink)"/>
        </svg>
      </section>

      <div class="home-top">
        ${nextStepCard()}
        <section class="panel mastery-panel">
          <div class="panel-head"><h3>${I("chart")} מה אתם כבר יודעים</h3><span class="muted">נמדדו ${cov.assessed} מתוך ${cov.total}</span></div>
          <p class="muted small">נושא נמדד אחרי שתי שאלות שונות לפחות. ניסיון ראשון שווה הכי הרבה; חזרה על אותה שאלה מזיזה את הציון רק חלקית. לחצו על נושא לתרגול ממוקד.</p>
          ${PHYS.modules.map((m) => `<div class="mastery-module"><h4>${m.num}. ${m.short}</h4>${skillBars(m.id)}</div>`).join("")}
        </section>
      </div>
      ${migrated ? `<div class="callout callout-info" style="margin-top:16px">האתר התעדכן! השאלות שפתרתם בעבר עדיין מסומנות, ומעכשיו נמדדת גם <strong>שליטה</strong> בכל נושא.</div>` : ""}

      <section class="home-section">
        <div class="section-head"><h2>${I("route")} המסלול</h2><p>שלושה פרקים, כל אחד בונה על הקודם.</p></div>
        ${journeyMap()}
      </section>

      <section class="home-section">
        <a class="exam-promo" href="#exam">
          <span class="exam-promo-icon">${I("pencil")}</span>
          <span><strong>מוכנים לבדוק את עצמכם?</strong><span>מבחן מעורב בלי רמזים, עם שעון אופציונלי, ניקוד לכל סעיף ודוח מפורט בסוף.</span></span>
          ${I("arrow-left")}
        </a>
      </section>

      <section class="home-section scope">
        <div class="section-head"><h2>${I("doc")} מה יש כאן – ומה אין</h2></div>
        <ul class="plain-list">
          <li>${I("check")}<span>חיבור וחיסור וקטורים, רכיבים וזוויות.</span></li>
          <li>${I("check")}<span>תנועה בקו ישר <strong>אופקי</strong>: מהירות קבועה ותאוצה קבועה, גרפים ובעיות מפגש.</span></li>
          <li>${I("close")}<span>נפילה חופשית וזריקה אנכית – <strong>לא בחומר הזה</strong>.</span></li>
          <li>${I("warn")}<span>ההתקדמות נשמרת רק בדפדפן הזה, במכשיר הזה.</span></li>
        </ul>
      </section>`;
    PHYS.renderMath(view);
  }

  /* ---------- module page ---------- */
  function videoCard(v) {
    const isDone = PHYS.mastery.isWatched(v.id);
    return `
      <article class="video-card">
        <div class="video-frame">
          <button type="button" class="video-poster" data-yt="${v.id}" aria-label="ניגון: ${esc(v.title)}"
            style="background-image:url('https://i.ytimg.com/vi/${v.id}/hqdefault.jpg')">
            <span class="play" aria-hidden="true">${I("play")}</span><span class="dur">${v.dur}</span>
          </button>
        </div>
        <div class="video-body">
          <h3>${v.title}</h3>
          <div class="video-meta">${v.channel} ${v.optional ? '<span class="tag tag-opt">רשות – להעמקה</span>' : ""}</div>
          <div class="video-why">${v.why}</div>
          <div class="video-actions">
            <button type="button" class="btn btn-sm ${isDone ? "is-done" : ""}" data-watched="${v.id}" aria-pressed="${isDone}">${isDone ? I("check") + " צפיתי" : "סמנו שצפיתם"}</button>
            <a href="https://www.youtube.com/watch?v=${v.id}" target="_blank" rel="noopener">פתיחה ביוטיוב ${I("link")}</a>
          </div>
        </div>
      </article>`;
  }

  function renderModule(m) {
    const idx = PHYS.modules.indexOf(m);
    const next = PHYS.modules[idx + 1];
    view.innerHTML = `
      <header class="module-hero" style="--mod:${m.color}">
        <div class="module-num">${m.num}</div>
        <div class="module-copy">
          <div class="eyebrow">פרק ${m.num} מתוך ${PHYS.modules.length}</div>
          <h1>${m.title}</h1>
          <p>${m.intro}</p>
        </div>
        <div class="module-mastery">${skillBars(m.id)}</div>
      </header>

      <nav class="steps" aria-label="חלקי הפרק">
        <a href="#" data-jump="lessons">${I("route")} <b>שיעורים</b></a>
        <a href="#" data-jump="practice">${I("pencil")} <b>תרגול</b></a>
        <a href="#" data-jump="summary">${I("doc")} <b>סיכום</b></a>
        <a href="#" data-jump="lab">${I("flask")} <b>מעבדה</b></a>
        <a href="#" data-jump="watch">${I("film")} <b>סרטונים</b></a>
      </nav>

      <section id="lessons" class="page-section">
        <div class="section-head"><h2>שיעורים</h2><p>רעיון אחד בכל שיעור: מנחשים, רואים, מבינים, פותרים.</p></div>
        <div data-lessons></div>
      </section>

      <section id="practice" class="page-section">
        <div class="section-head"><h2>תרגול</h2><p>שאלות לבד – עם משוב על כל טעות נפוצה ורמזים בשלבים.</p></div>
        <div data-quiz></div>
        <h3 class="sub-head">דוגמאות פתורות צעד-אחר-צעד</h3>
        <div data-worked>
          ${m.worked.map((w, i) => `
            <details class="worked">
              <summary>דוגמה ${i + 1}: ${w.title}</summary>
              <div class="worked-body">
                <p>${w.q}</p>
                <ol>${w.steps.map((s) => `<li>${s}</li>`).join("")}</ol>
                <div class="final-answer">${I("check")} ${w.answer}</div>
              </div>
            </details>`).join("")}
        </div>
      </section>

      <section id="summary" class="page-section">
        <div class="section-head"><h2>סיכום</h2><p>כל מה שלמדנו בפרק, במקום אחד.</p></div>
        <div class="intuition" style="--mod:${m.color}">
          <div class="intuition-label">${I("bulb")} התמונה בראש</div>
          <div class="intuition-body">${m.intuition.picture}</div>
        </div>
        <div class="notes-grid">
          ${m.notes.map((n) => `<div class="note-card"><h3>${n.title}</h3>${n.html}</div>`).join("")}
        </div>
        <div class="formula-row">
          ${m.formulas.map((f) => `<div class="formula-card"><div class="f-name">${f.name}</div><div class="f-tex">$$${f.tex}$$</div></div>`).join("")}
        </div>
        <div class="stack">${m.callouts.map((c) => `<div class="callout callout-${c.kind}">${c.html}</div>`).join("")}</div>
        ${m.id === "acceleration" ? '<div class="panel picker" data-picker></div>' : ""}
      </section>

      <section id="lab" class="page-section">
        <div class="section-head"><h2>מעבדה חופשית</h2><p>בלי משימה – שנו, הפעילו, ותראו מה קורה.</p></div>
        <div class="lab-bench" data-sim></div>
      </section>

      <section id="watch" class="page-section">
        <div class="section-head"><h2>סרטונים</h2><p>הסבר נוסף בקול אחר – רשות.</p></div>
        <div class="video-grid">${m.videos.map(videoCard).join("")}</div>
      </section>

      <div class="module-end">
        <div><strong>סיימתם את הפרק?</strong> <span class="muted">${next ? "ממשיכים הלאה:" : "סיימתם את כל החומר – כל הכבוד!"}</span></div>
        ${next ? `<a class="btn btn-primary" href="#${next.id}">פרק ${next.num}: ${next.short} ${I("arrow-left")}</a>` : `<a class="btn" href="#home">חזרה לדף הבית</a>`}
      </div>`;

    [".module-hero", "#summary", "#watch", "[data-worked]"].forEach((sel) => PHYS.renderMath(view.querySelector(sel)));

    PHYS.renderLessonList(view.querySelector("[data-lessons]"), m.id);
    const pickerRoot = view.querySelector("[data-picker]");
    if (pickerRoot) PHYS.createEquationPicker(pickerRoot);

    view.querySelectorAll("[data-yt]").forEach((b) => b.addEventListener("click", () => {
      const id = b.dataset.yt;
      const iframe = document.createElement("iframe");
      iframe.src = `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&hl=he`;
      iframe.title = b.getAttribute("aria-label");
      iframe.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture";
      iframe.referrerPolicy = "strict-origin-when-cross-origin";
      iframe.allowFullscreen = true;
      b.replaceWith(iframe);
    }));
    view.querySelectorAll("[data-watched]").forEach((b) => b.addEventListener("click", () => {
      const on = !PHYS.mastery.isWatched(b.dataset.watched);
      PHYS.mastery.setWatched(b.dataset.watched, on);
      b.classList.toggle("is-done", on);
      b.setAttribute("aria-pressed", String(on));
      b.innerHTML = on ? I("check") + " צפיתי" : "סמנו שצפיתם";
    }));

    const simRoot = view.querySelector("[data-sim]");
    if (m.id === "vectors") active.push(PHYS.createVectorSim(simRoot));
    else active.push(PHYS.createKinSim(simRoot, { mode: m.id === "velocity" ? "cv" : "ca" }));

    currentQuiz = PHYS.renderQuiz(view.querySelector("[data-quiz]"), m.id);
    active.push(currentQuiz);
  }

  /* ---------- router ---------- */
  let lastLesson = null;
  let currentQuiz = null;
  function route() {
    active.forEach((s) => s.destroy && s.destroy());
    active = [];
    const [modId, sub] = (location.hash || "#home").slice(1).split("/");
    const m = PHYS.modules.find((x) => x.id === modId);
    const lesson = m && sub && PHYS.lessons.find((l) => l.id === sub && l.module === m.id);
    const exam = modId === "exam";
    const examRun = exam && sub === "run";
    document.body.classList.toggle("in-workspace", !!lesson || examRun);
    view.classList.remove("view-enter");
    if (lesson) { view.innerHTML = ""; active.push(PHYS.renderLesson(view, lesson)); }
    else if (examRun) { view.innerHTML = ""; active.push(PHYS.renderExamRun(view)); }
    else if (exam && sub && sub.startsWith("report-")) active.push(PHYS.renderExamReport(view, +sub.slice(7) || 0));
    else if (exam) active.push(PHYS.renderExamHome(view));
    else if (m) renderModule(m);
    else renderHome();
    void view.offsetWidth; view.classList.add("view-enter");
    document.querySelectorAll(".tabs a").forEach((a) => {
      const on = a.dataset.route === (exam ? "exam" : m ? m.id : "home");
      a.classList.toggle("active", on);
      if (on) {
        a.setAttribute("aria-current", "page");
        const nav = a.parentElement;
        if (nav.scrollWidth > nav.clientWidth) a.scrollIntoView({ block: "nearest", inline: "nearest" });
      } else a.removeAttribute("aria-current");
    });
    document.title = (lesson ? lesson.title + " · " : exam ? "מבחן · " : m ? m.short + " · " : "") + "מעבדת פיזיקה – כיתה י'";
    if (m && !lesson && sub && sub.startsWith("practice-")) {
      currentQuiz.setSkill(sub.slice(9));
      document.getElementById("practice").scrollIntoView();
    } else if (m && !lesson && lastLesson && lastLesson.module === m.id) {
      document.getElementById("lessons").scrollIntoView(); // back from a lesson → its lesson list
    } else window.scrollTo(0, 0);
    lastLesson = lesson || null;
    renderProgress();
  }
  window.addEventListener("hashchange", route);
  route();
})();

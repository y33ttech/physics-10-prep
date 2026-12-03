/* ============================================================
   App shell: routing, header (lessons + mastery), theme, drawer,
   home dashboard and module pages.
   Module page: Lessons (guided) → Practice → Summary → Videos.
   Routes: #home · #<module> · #<module>/<lessonId>
   ============================================================ */
(function () {
  const PHYS = window.PHYS;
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

  /* ---------- header: lessons done + mastery ---------- */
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
    const dark = document.documentElement.getAttribute("data-theme") !== "light";
    themeBtn.querySelector(".theme-icon").textContent = dark ? "☀" : "☾";
    themeBtn.setAttribute("aria-label", dark ? "מעבר למצב בהיר" : "מעבר למצב כהה");
  }
  themeBtn.addEventListener("click", () => {
    const next = document.documentElement.getAttribute("data-theme") === "light" ? "dark" : "light";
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
  let drawerBuilt = false;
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
    drawer.hidden = false; backdrop.hidden = false;
    document.getElementById("drawer-close").focus();
    document.body.style.overflow = "hidden";
  }
  function closeDrawer() {
    drawer.hidden = true; backdrop.hidden = true;
    document.body.style.overflow = "";
    formulaBtn.focus();
  }
  formulaBtn.addEventListener("click", openDrawer);
  backdrop.addEventListener("click", closeDrawer);
  document.getElementById("drawer-close").addEventListener("click", closeDrawer);
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && !drawer.hidden) closeDrawer(); });

  /* ---------- header height for the sticky step bar ---------- */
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
      return `<div class="skill-row skill-${cls}">
        <span class="skill-name">${s.name}</span>
        <span class="skill-bar"><i style="width:${v === null ? 0 : Math.round(v * 100)}%"></i></span>
        <span class="skill-val">${v === null ? (m.n ? "עוד תרגול" : "—") : pct(v)}</span>
      </div>`;
    }).join("");
  }

  function nextStepCard() {
    const r = PHYS.mastery.recommend();
    const practiceHref = (s) => `#${s.module}/practice-${s.id}`;
    let title, text, href, cta;
    if (r.lesson) {
      const p = PHYS.mastery.lesson(r.lesson.id);
      title = p.step > 0 ? `להמשיך: ${r.lesson.title}` : `השיעור הבא: ${r.lesson.title}`;
      text = r.lesson.tagline;
      href = `#${r.lesson.module}/${r.lesson.id}`; cta = p.step > 0 ? "להמשיך מאיפה שעצרתם" : "להתחיל";
    } else if (r.weak) {
      title = `כדאי לחזק: ${r.weak.skill.name}`;
      text = `סיימתם את כל השיעורים. השליטה בנושא הזה היא ${pct(r.weak.mastery)} – כמה שאלות ממוקדות יעזרו.`;
      href = practiceHref(r.weak.skill); cta = "לתרגול ממוקד";
    } else {
      title = `סיימתם את כל השיעורים 🎉`;
      text = `כדי לשמור על הידע, תרגלו את הנושא שהכי פחות בטוח: ${r.review.skill.name}.`;
      href = practiceHref(r.review.skill); cta = "לתרגול";
    }
    const weakLine = r.lesson && r.weak
      ? `<div class="weak-line">⚠ <strong>${r.weak.skill.name}</strong> עדיין חלש (${pct(r.weak.mastery)}). <a href="${practiceHref(r.weak.skill)}">תרגול ממוקד ←</a></div>`
      : "";
    return `<div class="card next-step">
      <div class="step-kicker">➜ הצעד הבא שלכם</div>
      <h2>${title}</h2>
      <p>${text}</p>
      <a class="btn btn-primary" href="${href}">${cta} ←</a>
      ${weakLine}
    </div>`;
  }

  /* ---------- home ---------- */
  function renderHome() {
    const migrated = PHYS.mastery.lessonsDone() === 0 && PHYS.questions.some((q) => PHYS.mastery.isSolved(q.id));
    view.innerHTML = `
      <section class="card home-hero">
        <svg class="hero-art" width="320" height="220" viewBox="0 0 320 220" aria-hidden="true">
          <path d="M20 200 L200 60" stroke="var(--vecA)" stroke-width="8" stroke-linecap="round"/>
          <path d="M200 60 L300 170" stroke="var(--vecB)" stroke-width="8" stroke-linecap="round"/>
          <path d="M20 200 L300 170" stroke="var(--res)" stroke-width="8" stroke-linecap="round"/>
        </svg>
        <h1>פיזיקה לכיתה י' – בקצב שלך</h1>
        <p>${PHYS.lessons.length} שיעורים קצרים. בכל שיעור: <strong>מנחשים</strong>, <strong>רואים</strong> את זה קורה בסימולציה, <strong>מבינים למה</strong>, ואז <strong>פותרים לבד</strong>. האתר עוקב אחרי מה שאתם באמת יודעים – לא רק אחרי מה שסיימתם.</p>
      </section>

      <div class="home-grid">
        ${nextStepCard()}
        <div class="card mastery-card">
          <h3>מה אתם כבר יודעים</h3>
          <p class="muted">נמדדו <strong>${PHYS.mastery.coverage().assessed} מתוך ${PHYS.mastery.coverage().total}</strong> נושאים. נושא נמדד אחרי שתי שאלות <em>שונות</em> לפחות. ניסיון ראשון שווה הכי הרבה; חזרה על אותה שאלה מזיזה את הציון רק חלקית, ופתרון שנחשף שווה מעט.</p>
          ${PHYS.modules.map((m) => `<div class="mastery-module"><h4>${m.num}. ${m.short}</h4>${skillBars(m.id)}</div>`).join("")}
        </div>
      </div>
      ${migrated ? `<div class="callout callout-info" style="margin-top:16px">האתר התעדכן! השאלות שפתרתם בעבר עדיין מסומנות, ומעכשיו נמדדת גם <strong>שליטה</strong> בכל נושא.</div>` : ""}

      <div class="grid-3" style="margin-top:20px">
        ${PHYS.modules.map((m) => {
          const ls = PHYS.lessons.filter((l) => l.module === m.id);
          const d = ls.filter((l) => PHYS.mastery.lesson(l.id).done).length;
          return `<a class="card module-tile" href="#${m.id}">
            <div class="tile-num" style="background:color-mix(in srgb, ${m.color} 18%, transparent);color:${m.color}">${m.num}</div>
            <h2 style="margin:0;font-size:1.2rem">${m.title}</h2>
            <p>${m.intro}</p>
            <div class="mini-progress"><div style="width:${ls.length ? Math.round((d / ls.length) * 100) : 0}%"></div></div>
            <span class="mini-progress-label">שיעורים ${d} / ${ls.length}</span>
          </a>`;
        }).join("")}
      </div>

      <div class="card note-card" style="margin-top:20px">
        <h3>מה יש כאן – ומה אין</h3>
        <ul>
          <li>✓ חיבור וחיסור וקטורים, רכיבים על צירים.</li>
          <li>✓ תנועה בקו ישר <strong>אופקי</strong>: מהירות קבועה ותאוצה קבועה, גרפים ובעיות מפגש.</li>
          <li>✗ נפילה חופשית וזריקה אנכית – <strong>לא בחומר הזה</strong>.</li>
          <li>ההתקדמות נשמרת רק בדפדפן הזה, במכשיר הזה.</li>
        </ul>
      </div>`;
    PHYS.renderMath(view);
  }

  /* ---------- module page ---------- */
  function videoCard(v) {
    const isDone = PHYS.mastery.isWatched(v.id);
    return `
      <article class="card video-card">
        <div class="video-frame">
          <button type="button" class="video-poster" data-yt="${v.id}" aria-label="ניגון: ${esc(v.title)}"
            style="background-image:url('https://i.ytimg.com/vi/${v.id}/hqdefault.jpg')">
            <span class="play" aria-hidden="true"></span><span class="dur">${v.dur}</span>
          </button>
        </div>
        <div class="video-body">
          <h3>${v.title}</h3>
          <div class="video-meta">${v.channel} ${v.optional ? '<span class="tag tag-opt">רשות – להעמקה</span>' : ""}</div>
          <div class="video-why">${v.why}</div>
          <div class="video-actions">
            <button type="button" class="btn btn-sm ${isDone ? "is-done" : ""}" data-watched="${v.id}" aria-pressed="${isDone}">${isDone ? "✓ צפיתי" : "סמנו שצפיתם"}</button>
            <a href="https://www.youtube.com/watch?v=${v.id}" target="_blank" rel="noopener">פתיחה ביוטיוב ↗</a>
          </div>
        </div>
      </article>`;
  }

  function renderModule(m, lessonId) {
    const idx = PHYS.modules.indexOf(m);
    const next = PHYS.modules[idx + 1];
    const lesson = lessonId && PHYS.lessons.find((l) => l.id === lessonId && l.module === m.id);
    view.innerHTML = `
      <div class="module-hero">
        <div>
          <div class="kicker">מודול ${m.num} מתוך ${PHYS.modules.length}</div>
          <h1>${m.title}</h1>
          <p>${m.intro}</p>
        </div>
        <div class="card module-mastery">${skillBars(m.id)}</div>
      </div>

      <nav class="steps" aria-label="חלקי המודול">
        <a href="#" data-jump="lessons">📘 <b>שיעורים</b></a>
        <a href="#" data-jump="practice">✏️ <b>תרגול</b></a>
        <a href="#" data-jump="summary">📄 <b>סיכום</b></a>
        <a href="#" data-jump="watch">🎬 <b>סרטונים</b></a>
      </nav>

      <section id="lessons">
        <div class="section-title"><span class="badge-step badge-learn">1</span><div><h2>שיעורים</h2><p>רעיון אחד בכל פעם: מנחשים, רואים, מבינים, פותרים</p></div></div>
        <div data-lessons></div>
      </section>

      <section id="practice">
        <div class="section-title"><span class="badge-step badge-practice">2</span><div><h2>תרגול</h2><p>דוגמאות פתורות, ואז שאלות לבד – עם משוב על כל טעות</p></div></div>
        <h3>דוגמאות פתורות צעד-אחר-צעד</h3>
        <div data-worked>
          ${m.worked.map((w, i) => `
            <details class="worked">
              <summary>דוגמה ${i + 1}: ${w.title}</summary>
              <div class="worked-body">
                <p>${w.q}</p>
                <ol>${w.steps.map((s) => `<li>${s}</li>`).join("")}</ol>
                <div class="final-answer">✓ ${w.answer}</div>
              </div>
            </details>`).join("")}
        </div>
        <h3 style="margin-top:28px">שאלות לתרגול</h3>
        <div data-quiz></div>
      </section>

      <section id="summary">
        <div class="section-title"><span class="badge-step badge-play">3</span><div><h2>סיכום ומעבדה חופשית</h2><p>כל הכללים במקום אחד, וסימולציה לשחק איתה</p></div></div>
        <div class="card intuition" style="--mod:${m.color}">
          <div class="intuition-label">💡 התמונה בראש</div>
          <div class="intuition-body">${m.intuition.picture}</div>
        </div>
        <div class="grid-2" style="margin-top:16px">
          ${m.notes.map((n) => `<div class="card note-card"><h3>${n.title}</h3>${n.html}</div>`).join("")}
        </div>
        ${m.id === "acceleration" ? '<div class="card picker" data-picker style="margin-top:16px"></div>' : ""}
        <div class="grid-2" style="margin-top:16px">
          <div class="card">
            <h3>נוסחאות המודול</h3>
            <div class="grid-2" style="gap:10px">
              ${m.formulas.map((f) => `<div class="formula-card"><div class="f-name">${f.name}</div><div class="f-tex">$$${f.tex}$$</div></div>`).join("")}
            </div>
          </div>
          <div class="stack">${m.callouts.map((c) => `<div class="callout callout-${c.kind}">${c.html}</div>`).join("")}</div>
        </div>
        <h3 style="margin-top:24px">🧪 מעבדה חופשית</h3>
        <div class="card" data-sim></div>
      </section>

      <section id="watch">
        <div class="section-title"><span class="badge-step badge-watch">4</span><div><h2>סרטונים</h2><p>הסבר נוסף בקול אחר – רשות</p></div></div>
        <div class="grid-2">${m.videos.map(videoCard).join("")}</div>
      </section>

      <div class="card" style="margin-top:32px;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px">
        <div><strong>סיימתם את המודול?</strong> <span style="color:var(--text-dim)">${next ? "ממשיכים הלאה:" : "סיימתם את כל החומר – כל הכבוד! 🎉"}</span></div>
        ${next ? `<a class="btn btn-primary" href="#${next.id}">מודול ${next.num}: ${next.short} ←</a>` : `<a class="btn" href="#home">חזרה לדף הבית</a>`}
      </div>`;

    ["module-hero", "#summary", "#watch", "[data-worked]"].forEach((sel) =>
      PHYS.renderMath(view.querySelector(sel.startsWith("#") || sel.startsWith("[") ? sel : "." + sel)));

    const lessonsRoot = view.querySelector("[data-lessons]");
    if (lesson) active.push(PHYS.renderLesson(lessonsRoot, lesson));
    else PHYS.renderLessonList(lessonsRoot, m.id);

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
      b.textContent = on ? "✓ צפיתי" : "סמנו שצפיתם";
    }));

    const simRoot = view.querySelector("[data-sim]");
    if (m.id === "vectors") active.push(PHYS.createVectorSim(simRoot));
    else active.push(PHYS.createKinSim(simRoot, { mode: m.id === "velocity" ? "cv" : "ca" }));

    currentQuiz = PHYS.renderQuiz(view.querySelector("[data-quiz]"), m.id);
    active.push(currentQuiz);
    return !!lesson;
  }

  /* ---------- router ---------- */
  let lastModule = null;
  let currentQuiz = null;
  function route() {
    active.forEach((s) => s.destroy && s.destroy());
    active = [];
    const [modId, lessonId] = (location.hash || "#home").slice(1).split("/");
    const m = PHYS.modules.find((x) => x.id === modId);
    view.classList.remove("view-enter");
    let inLesson = false;
    if (m) inLesson = renderModule(m, lessonId); else renderHome();
    void view.offsetWidth; view.classList.add("view-enter");
    document.querySelectorAll(".tabs a").forEach((a) => {
      const on = a.dataset.route === (m ? m.id : "home");
      a.classList.toggle("active", on);
      if (on) {
        a.setAttribute("aria-current", "page");
        const nav = a.parentElement;
        if (nav.scrollWidth > nav.clientWidth) a.scrollIntoView({ block: "nearest", inline: "nearest" });
      } else a.removeAttribute("aria-current");
    });
    const lesson = inLesson && PHYS.lessons.find((l) => l.id === lessonId);
    document.title = (lesson ? lesson.title + " · " : m ? m.short + " · " : "") + "פיזיקה י' – וקטורים וקינמטיקה";
    // #module/practice-<skill> opens the practice list filtered to that skill
    if (m && lessonId && lessonId.startsWith("practice-")) {
      currentQuiz.setSkill(lessonId.slice(9));
      document.getElementById("practice").scrollIntoView();
    }
    // Opening a lesson (or coming back from one to the same module) lands on the lessons section
    else if (inLesson || (m && lastModule === m.id)) document.getElementById("lessons").scrollIntoView();
    else window.scrollTo(0, 0);
    lastModule = m ? m.id : null;
    renderProgress();
  }
  window.addEventListener("hashchange", route);
  route();
})();

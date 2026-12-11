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

  /* ---------- learning style (tstyle | vstyle) ---------- */
  const STYLE_KEY = "bagruyot-style-v1";
  let learningStyle = "tstyle";
  try {
    const savedStyle = localStorage.getItem(STYLE_KEY);
    if (savedStyle === "tstyle" || savedStyle === "vstyle") learningStyle = savedStyle;
  } catch (e) {}
  document.documentElement.setAttribute("data-style", learningStyle);

  function syncStyleUI() {
    document.documentElement.setAttribute("data-style", learningStyle);
    document.querySelectorAll("[data-set-style]").forEach((btn) => {
      const on = btn.dataset.setStyle === learningStyle;
      btn.setAttribute("aria-pressed", String(on));
      btn.classList.toggle("is-active", on);
    });
  }
  PHYS.getStyle = () => learningStyle;
  PHYS.setStyle = function (next) {
    if (next !== "tstyle" && next !== "vstyle") return;
    if (next === learningStyle) return;
    learningStyle = next;
    try { localStorage.setItem(STYLE_KEY, learningStyle); } catch (e) {}
    syncStyleUI();
    route();
  };
  PHYS.styleSwitchHtml = function (compact) {
    const isT = learningStyle === "tstyle";
    return `<div class="inline-style-bar ${compact ? "is-compact" : ""}" role="group" aria-label="שיטת למידה">
      <span class="isb-label">שיטת למידה:</span>
      <button type="button" class="isb-btn ${isT ? "is-active" : ""}" data-set-style="tstyle" aria-pressed="${isT}">
        <strong>T-Style</strong> <small>ניחוש וסקרנות</small>
      </button>
      <button type="button" class="isb-btn ${!isT ? "is-active" : ""}" data-set-style="vstyle" aria-pressed="${!isT}">
        <strong>V-Style</strong> <small>הקדמה ← נוסחאות ← דוגמאות ← תרגול</small>
      </button>
    </div>`;
  };
  document.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-set-style]");
    if (!btn) return;
    e.preventDefault();
    PHYS.setStyle(btn.dataset.setStyle);
  });

  /* ---------- context (home | math | physics) ---------- */
  let currentRealm = "home";
  const mainTabs = document.getElementById("main-tabs");
  const progressWrap = document.getElementById("progress-wrap");

  function renderTopbar(realm, activeRoute) {
    currentRealm = realm;
    if (realm === "physics") {
      mainTabs.innerHTML = `
        <a href="#home" data-route="home" class="tab-back">${I("arrow-right")} בית</a>
        <span class="tab-sep" aria-hidden="true"></span>
        <a href="#physics" data-route="physics">פיזיקה י'</a>
        <a href="#vectors" data-route="vectors"><span class="tab-num">1</span> וקטורים</a>
        <a href="#velocity" data-route="velocity"><span class="tab-num">2</span> מהירות</a>
        <a href="#acceleration" data-route="acceleration"><span class="tab-num">3</span> תאוצה</a>
        <a href="#exam" data-route="exam" class="tab-exam">מבחן</a>
        <a href="#math" data-route="math" class="tab-switch">למתמטיקה</a>`;
    } else if (realm === "math") {
      mainTabs.innerHTML = `
        <a href="#home" data-route="home" class="tab-back">${I("arrow-right")} בית</a>
        <span class="tab-sep" aria-hidden="true"></span>
        <a href="#math" data-route="math" class="tab-math">מתמטיקה</a>
        <a href="#games" data-route="games" class="tab-games">משחקים</a>
        <a href="#mistakes" data-route="mistakes" class="tab-mistakes">אתר את הטעות</a>
        <a href="#physics" data-route="physics" class="tab-switch">לפיזיקה</a>`;
    } else {
      mainTabs.innerHTML = `
        <a href="#home" data-route="home">בית</a>
        <a href="#math" data-route="math" class="tab-math">מתמטיקה א'–י'</a>
        <a href="#physics" data-route="physics" class="tab-physics">פיזיקה י'</a>`;
    }
    mainTabs.querySelectorAll("a").forEach((a) => {
      const on = a.dataset.route === activeRoute;
      a.classList.toggle("active", on);
      if (on) {
        a.setAttribute("aria-current", "page");
        if (mainTabs.scrollWidth > mainTabs.clientWidth) a.scrollIntoView({ block: "nearest", inline: "nearest" });
      } else a.removeAttribute("aria-current");
    });
    if (progressWrap) progressWrap.hidden = realm === "home";
    formulaBtn.hidden = realm === "home";
  }

  /* ---------- header: context-aware progress ---------- */
  function renderProgress() {
    const label = document.getElementById("progress-text");
    const fill = document.getElementById("progress-fill");
    const bar = document.getElementById("progress-bar");
    if (currentRealm === "math") {
      const ms = PHYS.mathView ? PHYS.mathView.summary() : { done: 0, total: 0 };
      const mg = PHYS.mistakesGame ? PHYS.mistakesGame.summary() : { solved: 0, total: 0 };
      label.textContent = `תרגילים ${ms.done}/${ms.total} · טעויות ${mg.solved}/${mg.total}`;
      const p = ms.total ? Math.round((ms.done / ms.total) * 100) : 0;
      fill.style.width = p + "%";
      bar.setAttribute("aria-valuenow", String(p));
      return;
    }
    const done = PHYS.mastery.lessonsDone(), total = PHYS.lessons.length;
    const m = PHYS.mastery.overall(), c = PHYS.mastery.coverage();
    label.textContent =
      `שיעורים ${done}/${total} · נושאים שנמדדו ${c.assessed}/${c.total}${m === null ? "" : ` · שליטה בהם ${pct(m)}`}`;
    const p = total ? Math.round((done / total) * 100) : 0;
    fill.style.width = p + "%";
    bar.setAttribute("aria-valuenow", String(p));
  }
  PHYS.refreshProgress = renderProgress;
  PHYS.mastery.onChange(renderProgress);

  document.getElementById("reset-progress").addEventListener("click", () => {
    if (!confirm("לאפס את כל ההתקדמות – פיזיקה, מתמטיקה והמיני-משחקים?")) return;
    PHYS.mastery.reset();
    if (PHYS.mathView) PHYS.mathView.reset();
    if (PHYS.mistakesGame) PHYS.mistakesGame.reset();
    if (PHYS.trinomialGame) PHYS.trinomialGame.reset();
    if (PHYS.slopeGame) PHYS.slopeGame.reset();
    if (PHYS.gamesHub) PHYS.gamesHub.resetAll();
    route();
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

  /* ---------- formula drawer (context-aware for Math vs Physics) ---------- */
  const drawer = document.getElementById("formula-drawer");
  const backdrop = document.getElementById("drawer-backdrop");
  const formulaBtn = document.getElementById("formula-btn");
  let drawerRealm = null, lastFocus = null;
  function buildDrawer(realm) {
    const body = document.getElementById("drawer-body");
    const isMath = realm === "math";
    const mathSecs = PHYS.formulaSheet.filter((s) => s.title.includes("מתמטיקה"));
    const physSecs = PHYS.formulaSheet.filter((s) => !s.title.includes("מתמטיקה"));
    const renderSecs = (secs) => secs.map((sec) => `
      <section>
        <h3>${sec.title}</h3>
        ${sec.items.map((f) => `<div class="formula-card"><div class="f-name">${f.name}</div><div class="f-tex">$$${f.tex}$$</div></div>`).join("")}
      </section>`).join("");
    const physExtras = `
      <section>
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
    const mathExtras = `
      <section>
        <h3>בדיקות מהירות באלגברה</h3>
        <div class="callout callout-info">
          <strong>כפל מקוצר $(x\\pm b)^2$:</strong> שורש למספר החופשי = חצי ממקדם $x$!<br>
          <strong>טרינום $x^2+bx+c$:</strong> זוג מספרים שמכפלתם $c$ וסכומם $b$ (כשהמקדם של $x^2$ הוא $1$).<br>
          <strong>שבר הפוך:</strong> $\\frac{x-1}{1-x}=-1$ ($x\\neq 1$).
        </div>
      </section>`;
    document.getElementById("drawer-title").textContent = isMath ? "דף נוסחאות · מתמטיקה" : "דף נוסחאות · פיזיקה";
    body.innerHTML = isMath
      ? renderSecs(mathSecs) + mathExtras
      : renderSecs(physSecs) + physExtras;
    PHYS.renderMath(body);
    drawerRealm = realm;
  }
  function openDrawer() {
    const targetRealm = currentRealm === "math" ? "math" : "physics";
    if (drawerRealm !== targetRealm) buildDrawer(targetRealm);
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

  /* ---------- home (clean subject chooser) ---------- */
  function renderHome() {
    const ms = PHYS.mathView ? PHYS.mathView.summary() : { done: 0, total: 0, topics: 0, grades: 10 };
    const mg = PHYS.mistakesGame ? PHYS.mistakesGame.summary() : { solved: 0, total: 0 };
    const gh = PHYS.gamesHub ? PHYS.gamesHub.summary() : { solved: 0, count: 10 };
    const dg = PHYS.derivativesGame ? PHYS.derivativesGame.summary() : { solved: 0 };
    const domg = PHYS.domainsGame ? PHYS.domainsGame.summary() : { solved: 0 };
    const physDone = PHYS.mastery.lessonsDone(), physTotal = PHYS.lessons.length;

    view.innerHTML = `
      <section class="landing-hero">
        <div class="eyebrow">בגרויות אונליין · למידה מותאמת אישית</div>
        <h1>לא לשנן נוסחאות.<br><span class="marker">להבין למה</span> הן קורות.</h1>
        <p>בחרו את <strong>שיטת הלמידה</strong> שנוחה לכם (אפשר להחליף בכל רגע!) ואת המקצוע:</p>
      </section>

      <section class="style-chooser" aria-label="בחירת שיטת למידה">
        <button type="button" class="style-card ${learningStyle === "tstyle" ? "is-active" : ""}" data-set-style="tstyle" aria-pressed="${learningStyle === "tstyle"}">
          <div class="sc-head">
            <span class="sc-badge">T-Style</span>
            <span class="sc-pill">${learningStyle === "tstyle" ? "✓ פעיל כעת" : "בחירה"}</span>
          </div>
          <strong>גילוי, ניחוש ואינטואיציה</strong>
          <p>מתחילים משאלת סקרנות קצרה (ניחוש), רואים בסימולציה למה זה קורה, מקשרים לחומר קודם ואז מתרגלים.</p>
        </button>
        <button type="button" class="style-card ${learningStyle === "vstyle" ? "is-active" : ""}" data-set-style="vstyle" aria-pressed="${learningStyle === "vstyle"}">
          <div class="sc-head">
            <span class="sc-badge sc-badge-v">V-Style</span>
            <span class="sc-pill">${learningStyle === "vstyle" ? "✓ פעיל כעת" : "בחירה"}</span>
          </div>
          <strong>מובנה וישיר · 4 שלבים</strong>
          <p>1. הקדמה לנושא ← 2. שלבים, כללים ונוסחאות ← 3. שאלות לדוגמה עם פתרון מפורט ← 4. תרגול שאלות דומות.</p>
        </button>
      </section>

      <section class="subject-chooser" aria-label="בחירת מקצוע">
        <a class="subject-card subject-math" href="#math">
          <div class="subject-top">
            <span class="subject-icon">${I("sigma")}</span>
            <span class="subject-badge">כיתות א'–י'</span>
          </div>
          <h2>מתמטיקה</h2>
          <p class="subject-lead">להבין סוף-סוף <em>למה</em> כל חוק עובד – מלוח הכפל ושברים ועד $\\frac{x-1}{1-x}=-1$, טרינום, נגזרות וגיאומטריה י'.</p>
          <ul class="subject-bullets">
            <li>${I("check")}<span><strong>${ms.grades} כיתות · ${ms.topics} נושאים</strong> ו-${ms.total} תרגילים ברמת קושי עולה</span></li>
            <li>${I("check")}<span>שאלת סקרנות לפני כל הגדרה + קישור לחומר קודם</span></li>
            <li>${I("check")}<span>כולל <strong>${gh.count} מיני-משחקים לכל הכיתות</strong> (נגזרות, תחום הגדרה, שיפועים, טרינום ועוד)</span></li>
          </ul>
          <div class="subject-foot">
            <span class="subject-prog">תרגילים: ${ms.done}/${ms.total} · תיקי טעויות: ${mg.solved}/${mg.total}</span>
            <span class="btn btn-primary btn-sm">כניסה למתמטיקה ${I("arrow-left")}</span>
          </div>
        </a>

        <a class="subject-card subject-physics" href="#physics">
          <div class="subject-top">
            <span class="subject-icon">${I("flask")}</span>
            <span class="subject-badge">כיתה י'</span>
          </div>
          <h2>פיזיקה</h2>
          <p class="subject-lead">לראות וקטורים, מהירות קבועה ותאוצה קבועה קורים מול העיניים בסימולציות אינטראקטיביות – בלי לשנן.</p>
          <ul class="subject-bullets">
            <li>${I("check")}<span><strong>${physTotal} שיעורים מודרכים</strong> עם ניחוש, סימולציה ואתגרים חיים</span></li>
            <li>${I("check")}<span><strong>${PHYS.questions.length} שאלות תרגול</strong> עם משוב על טעויות נפוצות ורמזים</span></li>
            <li>${I("check")}<span><strong>מצב מבחן מלא</strong> עם שעון, ניקוד לכל סעיף ודוח שליטה</span></li>
          </ul>
          <div class="subject-foot">
            <span class="subject-prog">שיעורים שהושלמו: ${physDone}/${physTotal}</span>
            <span class="btn btn-primary btn-sm">כניסה לפיזיקה ${I("arrow-left")}</span>
          </div>
        </a>
      </section>

      <section class="quick-games" aria-label="גישה מהירה למיני-משחקים">
        <span class="qg-label">${I("spark")} בא לך תרגול קצר ומהיר?</span>
        <a class="qg-pill" href="#games">${I("trophy")} כל ${gh.count} המשחקים (א'–י')</a>
        <a class="qg-pill" href="#games/derivatives">${I("spark")} מרתון נגזרות <small>(${dg.solved})</small></a>
        <a class="qg-pill" href="#games/domains">${I("compass")} תחום הגדרה <small>(${domg.solved})</small></a>
        <a class="qg-pill" href="#mistakes">${I("eye")} אתר את הטעות! <small>(${mg.solved}/${mg.total})</small></a>
        <a class="qg-pill" href="#exam">${I("pencil")} מבחן בפיזיקה</a>
      </section>`;
    PHYS.renderMath(view);
  }

  /* ---------- physics hub (#physics) ---------- */
  function renderPhysicsHome() {
    const migrated = PHYS.mastery.lessonsDone() === 0 && PHYS.questions.some((q) => PHYS.mastery.isSolved(q.id));
    const cov = PHYS.mastery.coverage();
    const isV = learningStyle === "vstyle";
    view.innerHTML = `
      <section class="home-hero">
        <div class="hero-copy">
          <div class="eyebrow">מעבדת פיזיקה · כיתה י' · ${isV ? "V-Style (מסלול מובנה)" : "T-Style (ניחוש וסימולציה)"}</div>
          <h1>${isV ? 'הקדמה, נוסחאות,<br><span class="marker">דוגמאות</span> ותרגול.' : 'לא לשנן נוסחאות.<br><span class="marker">לראות</span> אותן קורות.'}</h1>
          <p>${isV
            ? "בחרו פרק כדי ללמוד בצורה מסודרת ב-4 שלבים: הקדמה לנושא, כללים ונוסחאות, שאלות לדוגמה עם פתרון מפורט, ותרגול שאלות דומות."
            : `${PHYS.lessons.length} שיעורים קצרים על וקטורים ותנועה. בכל שיעור מתחילים בניחוש קצר, רואים את התופעה בסימולציה, מבינים למה – ורק אז פותרים לבד.`}</p>
          ${PHYS.styleSwitchHtml(true)}
        </div>
        <svg class="hero-figure" viewBox="0 0 260 200" aria-hidden="true">
          <defs><marker id="hh" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0L10 5L0 10z" fill="context-stroke"/></marker></defs>
          <path d="M20 180 L150 60" stroke="var(--vecA)" stroke-width="6" stroke-linecap="round" marker-end="url(#hh)"/>
          <path d="M150 60 L240 150" stroke="var(--vecB)" stroke-width="6" stroke-linecap="round" marker-end="url(#hh)"/>
          <path d="M20 180 L240 150" stroke="var(--res)" stroke-width="7" stroke-linecap="round" marker-end="url(#hh)"/>
          <circle cx="20" cy="180" r="6" fill="var(--ink)"/>
        </svg>
      </section>

      ${isV ? `
        <section class="home-section">
          <div class="section-head"><h2>${I("book")} בחרו פרק (מסלול V-Style)</h2><p>בכל פרק: 1. הקדמה ← 2. כללים ונוסחאות ← 3. דוגמאות פתורות מפורטות ← 4. תרגול שאלות דומות.</p></div>
          <div class="v-mod-grid">
            ${PHYS.modules.map((m) => `
              <a class="arcade-card" href="#${m.id}" style="--mod:${m.color}">
                <div class="arcade-top">
                  <span class="grade-badge">${m.num}</span>
                  <span class="tag">${m.worked.length} דוגמאות · ${PHYS.questions.filter((q) => q.module === m.id).length} שאלות</span>
                </div>
                <h3>${m.title}</h3>
                <p>${m.intro}</p>
                <div class="arcade-foot">
                  <span class="muted small">הקדמה ← נוסחאות ← דוגמאות ← תרגול</span>
                  <span class="arcade-go">לפתיחת הפרק ${I("arrow-left")}</span>
                </div>
              </a>`).join("")}
          </div>
        </section>
      ` : `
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
          <div class="section-head"><h2>${I("route")} מסלול פיזיקה י'</h2><p>שלושה פרקים, כל אחד בונה על הקודם.</p></div>
          ${journeyMap()}
        </section>
      `}

      <section class="home-section">
        <a class="exam-promo" href="#exam">
          <span class="exam-promo-icon">${I("pencil")}</span>
          <span><strong>מוכנים לבדוק את עצמכם בפיזיקה?</strong><span>מבחן מעורב בלי רמזים, עם שעון אופציונלי, ניקוד לכל סעיף ודוח מפורט בסוף.</span></span>
          ${I("arrow-left")}
        </a>
      </section>

      <section class="home-section scope">
        <div class="section-head"><h2>${I("doc")} מה יש בקורס הפיזיקה – ומה אין</h2></div>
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
    const isV = learningStyle === "vstyle";

    const workedMarkup = m.worked.map((w, i) => {
      const wFig = window.PHYS_FIGURES && window.PHYS_FIGURES.worked && window.PHYS_FIGURES.worked[`${m.id}-${i}`];
      return `
      <details class="worked" ${isV ? "open" : ""}>
        <summary>דוגמה ${i + 1}: ${w.title}</summary>
        <div class="worked-body">
          <p>${w.q}</p>
          ${wFig ? `<div class="ex-figure">${wFig}</div>` : ""}
          <ol>${w.steps.map((s) => `<li>${s}</li>`).join("")}</ol>
          <div class="final-answer">${I("check")} ${w.answer}</div>
        </div>
      </details>`;
    }).join("");

    if (isV) {
      view.innerHTML = `
        <header class="module-hero" style="--mod:${m.color}">
          <div class="module-num">${m.num}</div>
          <div class="module-copy">
            <div class="eyebrow">פרק ${m.num} מתוך ${PHYS.modules.length} · V-Style (מסלול מובנה)</div>
            <h1>${m.title}</h1>
            <p>${m.intro}</p>
            ${PHYS.styleSwitchHtml(true)}
          </div>
          <div class="module-mastery">${skillBars(m.id)}</div>
        </header>

        <nav class="steps" aria-label="שלבי הפרק (V-Style)">
          <a href="#" data-jump="v-intro">${I("bulb")} <b>1. הקדמה</b></a>
          <a href="#" data-jump="summary">${I("doc")} <b>2. כללים ונוסחאות</b></a>
          <a href="#" data-jump="v-examples">${I("book")} <b>3. דוגמאות פתורות</b></a>
          <a href="#" data-jump="practice">${I("pencil")} <b>4. תרגול</b></a>
          <a href="#" data-jump="lab">${I("flask")} <b>מעבדה</b></a>
        </nav>

        <section id="v-intro" class="page-section">
          <div class="section-head"><span class="v-step-pill">שלב 1 מתוך 4</span><h2>הקדמה לנושא – על מה מדברים?</h2></div>
          <div class="intuition" style="--mod:${m.color}">
            <div class="intuition-label">${I("bulb")} תמונת הנושא</div>
            <div class="intuition-body">
              <p>${m.intro}</p>
              ${m.intuition.picture}
            </div>
          </div>
        </section>

        <section id="summary" class="page-section">
          <div class="section-head"><span class="v-step-pill">שלב 2 מתוך 4</span><h2>שלבים, כללים ונוסחאות</h2><p>השיטה, החוקים והנוסחאות המרכזיות שצריך לדעת לפני שפותרים.</p></div>
          <div class="notes-grid">
            ${m.notes.map((n) => `<div class="note-card"><h3>${n.title}</h3>${n.html}</div>`).join("")}
          </div>
          <div class="formula-row">
            ${m.formulas.map((f) => `<div class="formula-card"><div class="f-name">${f.name}</div><div class="f-tex">$$${f.tex}$$</div></div>`).join("")}
          </div>
          <div class="stack">${m.callouts.map((c) => `<div class="callout callout-${c.kind}">${c.html}</div>`).join("")}</div>
          ${m.id === "acceleration" ? '<div class="panel picker" data-picker></div>' : ""}
        </section>

        <section id="v-examples" class="page-section">
          <div class="section-head"><span class="v-step-pill">שלב 3 מתוך 4</span><h2>שאלות לדוגמה – פתרון מפורט שלב-אחר-שלב</h2><p>עברו על הדוגמאות הפתורות (עם איורים וכל השלבים) לפני שניגשים לתרגול לבד.</p></div>
          <div data-worked>${workedMarkup}</div>
        </section>

        <section id="practice" class="page-section">
          <div class="section-head"><span class="v-step-pill">שלב 4 מתוך 4</span><h2>תרגול שאלות דומות</h2><p>עכשיו תורכם – עם משוב על טעויות נפוצות, רמזים ופתרון מלא.</p></div>
          <div data-quiz></div>
        </section>

        <section id="lab" class="page-section">
          <div class="section-head"><h2>מעבדה חופשית (להמחשה)</h2><p>שנו ערכים וראו את הנוסחאות קורות בזמן אמת.</p></div>
          <div class="lab-bench" data-sim></div>
        </section>

        <section id="watch" class="page-section">
          <div class="section-head"><h2>סרטונים ושיעורים אינטראקטיביים</h2><p>רוצים גם שיעורי ניחוש וסימולציה? אפשר לעבור ל-T-Style או לצפות בסרטונים:</p></div>
          <div class="video-grid">${m.videos.map(videoCard).join("")}</div>
        </section>

        <div class="module-end">
          <div><strong>סיימתם את הפרק?</strong> <span class="muted">${next ? "ממשיכים הלאה:" : "סיימתם את כל החומר – כל הכבוד!"}</span></div>
          ${next ? `<a class="btn btn-primary" href="#${next.id}">פרק ${next.num}: ${next.short} ${I("arrow-left")}</a>` : `<a class="btn" href="#physics">חזרה לפיזיקה י'</a>`}
        </div>`;

      [".module-hero", "#v-intro", "#summary", "#v-examples", "#watch"].forEach((sel) => PHYS.renderMath(view.querySelector(sel)));
    } else {
      view.innerHTML = `
        <header class="module-hero" style="--mod:${m.color}">
          <div class="module-num">${m.num}</div>
          <div class="module-copy">
            <div class="eyebrow">פרק ${m.num} מתוך ${PHYS.modules.length} · T-Style (ניחוש וסימולציה)</div>
            <h1>${m.title}</h1>
            <p>${m.intro}</p>
            ${PHYS.styleSwitchHtml(true)}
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
          <div data-worked>${workedMarkup}</div>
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
          ${next ? `<a class="btn btn-primary" href="#${next.id}">פרק ${next.num}: ${next.short} ${I("arrow-left")}</a>` : `<a class="btn" href="#physics">חזרה לפיזיקה י'</a>`}
        </div>`;

      [".module-hero", "#summary", "#watch", "[data-worked]"].forEach((sel) => PHYS.renderMath(view.querySelector(sel)));
      PHYS.renderLessonList(view.querySelector("[data-lessons]"), m.id);
    }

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
    const [modId, ...rest] = (location.hash || "#home").slice(1).split("/");
    const sub = rest.join("/");
    const m = PHYS.modules.find((x) => x.id === modId);
    const lesson = m && sub && PHYS.lessons.find((l) => l.id === sub && l.module === m.id);
    const exam = modId === "exam";
    const examRun = exam && sub === "run";
    const isPhysicsHome = modId === "physics";
    const isMath = modId === "math";
    const isMistakes = modId === "mistakes";
    const isTrinomial = modId === "trinomial";
    const isSlope = modId === "slope";
    const isGames = modId === "games";
    const realm = (isPhysicsHome || m || exam) ? "physics" : (isMath || isMistakes || isTrinomial || isSlope || isGames) ? "math" : "home";
    document.body.classList.toggle("in-workspace", !!lesson || examRun);
    view.classList.remove("view-enter");
    if (lesson) { view.innerHTML = ""; active.push(PHYS.renderLesson(view, lesson)); }
    else if (examRun) { view.innerHTML = ""; active.push(PHYS.renderExamRun(view)); }
    else if (exam && sub && sub.startsWith("report-")) active.push(PHYS.renderExamReport(view, +sub.slice(7) || 0));
    else if (exam) active.push(PHYS.renderExamHome(view));
    else if (isPhysicsHome) renderPhysicsHome();
    else if (isMath && PHYS.mathView) { const h = PHYS.mathView.render(view, sub); if (h) active.push(h); }
    else if (isGames && PHYS.gamesHub) PHYS.gamesHub.render(view, sub);
    else if (isMistakes && PHYS.mistakesGame) PHYS.mistakesGame.render(view, sub);
    else if (isTrinomial && PHYS.trinomialGame) PHYS.trinomialGame.render(view);
    else if (isSlope && PHYS.slopeGame) PHYS.slopeGame.render(view);
    else if (m) renderModule(m);
    else renderHome();
    void view.offsetWidth; view.classList.add("view-enter");
    const activeRoute = exam ? "exam"
      : isPhysicsHome ? "physics"
      : isMath ? "math"
      : isMistakes ? "mistakes"
      : (isGames || isTrinomial || isSlope) ? "games"
      : m ? m.id : "home";
    renderTopbar(realm, activeRoute);
    const prefix = lesson ? lesson.title + " · "
      : exam ? "מבחן · "
      : isPhysicsHome ? "פיזיקה י' · "
      : isMath && PHYS.mathView ? PHYS.mathView.titleFor(sub) + " · "
      : isGames && PHYS.gamesHub ? PHYS.gamesHub.titleFor(sub) + " · "
      : isMistakes ? "אתר את הטעות · "
      : isTrinomial ? "פיצוח טרינום · "
      : isSlope ? "מציאת שיפועים · "
      : m ? m.short + " · " : "";
    document.title = prefix + "בגרויות אונליין";
    if (m && !lesson && sub && sub.startsWith("practice-")) {
      currentQuiz.setSkill(sub.slice(9));
      document.getElementById("practice").scrollIntoView();
    } else if (m && !lesson && lastLesson && lastLesson.module === m.id) {
      document.getElementById("lessons").scrollIntoView(); // back from a lesson → its lesson list
    } else window.scrollTo(0, 0);
    lastLesson = lesson || null;
    renderProgress();
    syncStyleUI();
    if (PHYS.updateFeedbackContext) PHYS.updateFeedbackContext();
  }
  window.addEventListener("hashchange", route);
  route();

  /* ---------- Global Mobile-Friendly Math Symbol Chips (−, ., /) + Smart Scroll ----------
     iOS & Android keyboards can hide '-', '.' or '/'.
     Whenever any .num-input or .tri-inp is focused:
       1. Hides the floating feedback FAB (body.input-focused) so it never covers buttons.
       2. Shows sleek minimal inline symbol chips (±, ., /) without losing focus or closing the keyboard.
       3. Smoothly centers the question card + input inside the visible viewport above the keyboard!
  ----------------------------------------------------------------------------------------- */
  (function initMathKeybar() {
    let activeInp = null;
    const bar = document.createElement("div");
    bar.className = "math-sym-bar";
    bar.setAttribute("role", "toolbar");
    bar.setAttribute("aria-label", "סימני מתמטיקה מהירים");
    bar.hidden = true;
    bar.innerHTML = `
      <button type="button" class="msym-btn msym-sign" data-mk="sign" title="הוסף או בטל מינוס (−)">± מינוס</button>
      <button type="button" class="msym-btn" data-mk="." title="נקודה עשרונית">.</button>
      <button type="button" class="msym-btn" data-mk="/" title="קו שבר (למשל 1/2)">/ שבר</button>
    `;

    function applyKey(key) {
      if (!activeInp || !document.contains(activeInp)) return;
      const el = activeInp;
      const v = el.value || "";
      const start = typeof el.selectionStart === "number" ? el.selectionStart : v.length;
      const end = typeof el.selectionEnd === "number" ? el.selectionEnd : v.length;

      if (key === "sign") {
        if (v.startsWith("-") || v.startsWith("−")) {
          el.value = v.slice(1);
          const pos = Math.max(0, start - 1);
          try { el.setSelectionRange(pos, pos); } catch (e) {}
        } else {
          el.value = "-" + v;
          const pos = start + 1;
          try { el.setSelectionRange(pos, pos); } catch (e) {}
        }
      } else {
        if (key === "/" && v.includes("/")) return;
        const seg = v.slice(0, start).split("/").pop();
        if (key === "." && seg.includes(".")) return;
        el.value = v.slice(0, start) + key + v.slice(end);
        const pos = start + key.length;
        try { el.setSelectionRange(pos, pos); } catch (e) {}
      }
      el.dispatchEvent(new Event("input", { bubbles: true }));
    }

    bar.addEventListener("pointerdown", (e) => {
      const btn = e.target.closest("[data-mk]");
      if (!btn) return;
      e.preventDefault();
      applyKey(btn.dataset.mk);
    });
    bar.addEventListener("mousedown", (e) => { if (e.target.closest("[data-mk]")) e.preventDefault(); });

    function centerQuestionFor(inp) {
      if (!inp || !document.contains(inp)) return;
      // Only auto-recenter on smaller / touch screens where virtual keyboard shrinks viewport
      const isCompact = window.innerWidth <= 820 || (window.visualViewport && window.visualViewport.height < window.innerHeight - 100);
      if (!isCompact) return;
      const card =
        inp.closest(".tri-stage") ||
        inp.closest(".slope-game-stage") ||
        inp.closest(".calc-game-stage") ||
        inp.closest(".q-card") ||
        inp.closest(".exam-q");
      if (!card) return;
      const vh = window.visualViewport ? window.visualViewport.height : window.innerHeight;
      const topbarH = document.body.classList.contains("input-focused") && window.innerWidth <= 640 ? 8 : (topbar ? topbar.offsetHeight + 8 : 64);
      const cardRect = card.getBoundingClientRect();
      const inpRect = inp.getBoundingClientRect();
      // Target: keep the question top visible AND the input + keybar comfortably above the keyboard
      const spanTop = cardRect.top + window.scrollY;
      const spanBot = Math.max(inpRect.bottom + 56, bar.hidden ? 0 : bar.getBoundingClientRect().bottom + 14) + window.scrollY;
      const spanH = spanBot - spanTop;
      const availH = Math.max(180, vh - topbarH);
      let targetY;
      if (spanH <= availH) {
        // Center the whole question + input nicely inside the visible area above the keyboard
        targetY = spanTop - topbarH - (availH - spanH) / 2;
      } else {
        // Keep the top of the question aligned at the top, unless the input would drop below the keyboard
        const maxTopY = spanBot - vh + 12;
        const cardTopY = spanTop - topbarH;
        targetY = Math.max(cardTopY, maxTopY);
      }
      window.scrollTo({ top: Math.max(0, targetY), behavior: "smooth" });
    }

    function placeBarFor(inp) {
      activeInp = inp;
      const isIntOnly = inp.classList.contains("tri-inp");
      bar.querySelector('[data-mk="."]').hidden = isIntOnly;
      bar.querySelector('[data-mk="/"]').hidden = isIntOnly;
      bar.hidden = false;

      const anchor =
        inp.closest(".tri-brackets") ||
        inp.closest(".sg-input-row") ||
        inp.closest(".q-answer") ||
        inp.closest(".num-form") ||
        inp.parentElement;
      if (anchor && anchor.parentNode) {
        if (bar.previousSibling !== anchor) anchor.parentNode.insertBefore(bar, anchor.nextSibling);
      }
      setTimeout(() => centerQuestionFor(inp), 120);
      setTimeout(() => centerQuestionFor(inp), 340);
    }

    if (window.visualViewport) {
      let lastVh = window.visualViewport.height;
      window.visualViewport.addEventListener("resize", () => {
        const curVh = window.visualViewport.height;
        if (activeInp && curVh < lastVh - 60) {
          setTimeout(() => centerQuestionFor(activeInp), 60);
        }
        lastVh = curVh;
      });
    }

    document.addEventListener("focusin", (e) => {
      const t = e.target;
      if (t && (t.tagName === "INPUT" || t.tagName === "TEXTAREA")) {
        document.body.classList.add("input-focused");
      }
      if (t && t.matches && t.matches("input.num-input, input.tri-inp")) {
        placeBarFor(t);
      }
    });

    document.addEventListener("focusout", () => {
      setTimeout(() => {
        const ae = document.activeElement;
        const inField = ae && (ae.tagName === "INPUT" || ae.tagName === "TEXTAREA");
        document.body.classList.toggle("input-focused", !!inField);
        if (!ae || !ae.matches || !ae.matches("input.num-input, input.tri-inp")) {
          bar.hidden = true;
          activeInp = null;
        }
      }, 60);
    });

    if (document.activeElement && document.activeElement.matches && document.activeElement.matches("input.num-input, input.tri-inp")) {
      document.body.classList.add("input-focused");
      placeBarFor(document.activeElement);
    }
  })();
})();

/* ============================================================
   App shell: routing, progress (localStorage), theme, drawer,
   module pages (Learn → Watch → Play → Practice).
   ============================================================ */
(function () {
  const PHYS = window.PHYS;
  const view = document.getElementById("view");

  /* ---------- safe storage ---------- */
  const KEY = "phys10-progress-v1";
  const store = {
    load() {
      try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { return {}; }
    },
    save(obj) {
      try { localStorage.setItem(KEY, JSON.stringify(obj)); } catch (e) { /* private mode etc. */ }
    }
  };
  let done = store.load();

  /* ---------- progress ---------- */
  const allItems = () => [
    ...PHYS.modules.flatMap((m) => m.videos.map((v) => "v:" + v.id)),
    ...PHYS.questions.map((q) => "q:" + q.id)
  ];
  const moduleItems = (m) => [
    ...m.videos.map((v) => "v:" + v.id),
    ...PHYS.questions.filter((q) => q.module === m.id).map((q) => "q:" + q.id)
  ];
  PHYS.progress = {
    isDone: (id) => !!done[id],
    mark(id, on = true) {
      if (on) done[id] = 1; else delete done[id];
      store.save(done);
      renderProgress();
    }
  };
  function renderProgress() {
    const items = allItems();
    const n = items.filter((i) => done[i]).length;
    const pct = items.length ? Math.round((n / items.length) * 100) : 0;
    document.getElementById("progress-text").textContent = `${n} / ${items.length} הושלם · ${pct}%`;
    document.getElementById("progress-fill").style.width = pct + "%";
    document.getElementById("progress-bar").setAttribute("aria-valuenow", String(pct));
    document.querySelectorAll("[data-mini]").forEach((el) => {
      const m = PHYS.modules.find((x) => x.id === el.dataset.mini);
      const its = moduleItems(m);
      const k = its.filter((i) => done[i]).length;
      el.querySelector(".mini-progress > div").style.width = Math.round((k / its.length) * 100) + "%";
      el.querySelector(".mini-progress-label").textContent = `${k} / ${its.length} פריטים`;
    });
  }
  document.getElementById("reset-progress").addEventListener("click", () => {
    if (!confirm("לאפס את כל ההתקדמות (סרטונים ושאלות)?")) return;
    done = {}; store.save(done); renderProgress(); route();
  });

  /* ---------- math ---------- */
  PHYS.renderMath = function (el) {
    if (!window.renderMathInElement) return;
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
    activeSims.forEach((s) => s.redraw());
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

  /* ---------- header height for sticky step bar ---------- */
  const topbar = document.querySelector(".topbar");
  const setTopbarH = () => document.documentElement.style.setProperty("--topbar-h", topbar.offsetHeight + "px");
  new ResizeObserver(setTopbarH).observe(topbar);
  setTopbarH();

  /* ---------- views ---------- */
  let activeSims = [];
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

  function renderHome() {
    view.innerHTML = `
      <section class="card home-hero">
        <svg class="hero-art" width="320" height="220" viewBox="0 0 320 220" aria-hidden="true">
          <path d="M20 200 L200 60" stroke="var(--vecA)" stroke-width="8" stroke-linecap="round"/>
          <path d="M200 60 L300 170" stroke="var(--vecB)" stroke-width="8" stroke-linecap="round"/>
          <path d="M20 200 L300 170" stroke="var(--res)" stroke-width="8" stroke-linecap="round"/>
        </svg>
        <h1>פיזיקה לכיתה י' – בקצב שלך</h1>
        <p>שלושה מודולים: וקטורים, תנועה שוות מהירות ותנועה שוות תאוצה. בכל מודול עוברים את אותו מסלול – ובסוף יודעים לפתור שאלות לבד.</p>
        <div class="loop">
          <span class="pill">📘 קוראים</span><span class="arrow">←</span>
          <span class="pill">🎬 צופים</span><span class="arrow">←</span>
          <span class="pill">🎮 משחקים</span><span class="arrow">←</span>
          <span class="pill">✏️ מתרגלים</span>
        </div>
      </section>

      <div class="grid-3" style="margin-top:20px">
        ${PHYS.modules.map((m) => `
          <a class="card module-tile" href="#${m.id}" data-mini="${m.id}">
            <div class="tile-num" style="background:color-mix(in srgb, ${m.color} 18%, transparent);color:${m.color}">${m.num}</div>
            <h2 style="margin:0;font-size:1.2rem">${m.title}</h2>
            <p>${m.intro}</p>
            <div class="mini-progress"><div style="width:0"></div></div>
            <span class="mini-progress-label"></span>
          </a>`).join("")}
      </div>

      <div class="grid-2" style="margin-top:20px">
        <div class="card note-card">
          <h3>איך להשתמש באתר</h3>
          <ul>
            <li>עברו על המודולים <strong>לפי הסדר</strong> – כל אחד בונה על הקודם.</li>
            <li>אחרי כל סרטון לחצו <strong>"צפיתי ✓"</strong> – פס ההתקדמות למעלה יתמלא.</li>
            <li>בשאלות: קודם מנסים, אחר כך <strong>רמז</strong>, ורק בסוף <strong>פתרון מלא</strong>.</li>
            <li>הכפתור <strong>∑ דף נוסחאות</strong> למעלה פתוח לכם תמיד.</li>
          </ul>
        </div>
        <div class="card note-card">
          <h3>מה יש כאן – ומה אין</h3>
          <ul>
            <li>✓ חיבור וחיסור וקטורים, רכיבים על צירים.</li>
            <li>✓ תנועה בקו ישר <strong>אופקי</strong>: מהירות קבועה ותאוצה קבועה, גרפים ובעיות מפגש.</li>
            <li>✗ נפילה חופשית וזריקה אנכית – <strong>לא בחומר הזה</strong>, אז לא תמצאו אותן כאן.</li>
          </ul>
          <p class="mini-progress-label" style="margin-top:8px">ההתקדמות נשמרת רק בדפדפן הזה, במכשיר הזה.</p>
        </div>
      </div>`;
    PHYS.renderMath(view);
  }

  function videoCard(v) {
    const isDone = PHYS.progress.isDone("v:" + v.id);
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

  function renderModule(m) {
    const idx = PHYS.modules.indexOf(m);
    const next = PHYS.modules[idx + 1];
    view.innerHTML = `
      <div class="module-hero">
        <div>
          <div class="kicker">מודול ${m.num} מתוך ${PHYS.modules.length}</div>
          <h1>${m.title}</h1>
          <p>${m.intro}</p>
        </div>
      </div>

      <nav class="steps" aria-label="שלבי המודול">
        <a href="#" data-jump="learn">📘 <b>הסבר</b></a>
        <a href="#" data-jump="watch">🎬 <b>צפייה</b></a>
        <a href="#" data-jump="play">🎮 <b>משחק</b></a>
        <a href="#" data-jump="practice">✏️ <b>תרגול</b></a>
      </nav>

      <section id="learn">
        <div class="section-title"><span class="badge-step badge-learn">1</span><div><h2>הסבר קצר</h2><p>קודם התמונה בראש, אחר כך הכללים</p></div></div>
        <div class="card intuition" style="--mod:${m.color}">
          <div class="intuition-label">💡 התמונה בראש</div>
          <div class="intuition-body">${m.intuition.picture}</div>
          <div class="try-it">
            <div><strong>🎮 נסו בעצמכם:</strong> ${m.intuition.tryIt}</div>
            <button type="button" class="btn btn-sm btn-primary" data-jump="play">לסימולציה ←</button>
          </div>
        </div>
        <h3 style="margin:22px 0 12px">הכללים בקצרה</h3>
        <div class="grid-2">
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
          <div class="stack">
            ${m.callouts.map((c) => `<div class="callout callout-${c.kind}">${c.html}</div>`).join("")}
          </div>
        </div>
      </section>

      <section id="watch">
        <div class="section-title"><span class="badge-step badge-watch">2</span><div><h2>צפייה</h2><p>סרטונים קצרים בעברית – לחצו לניגון</p></div></div>
        <div class="grid-2">${m.videos.map(videoCard).join("")}</div>
      </section>

      <section id="play">
        <div class="section-title"><span class="badge-step badge-play">3</span><div><h2>משחק</h2><p>${m.id === "vectors" ? "שחקו עם וקטורים וראו איך השקול נבנה" : "שנו את הנתונים וראו את התנועה והגרפים משתנים ביחד"}</p></div></div>
        <div class="card" data-sim></div>
      </section>

      <section id="practice">
        <div class="section-title"><span class="badge-step badge-practice">4</span><div><h2>תרגול</h2><p>דוגמאות פתורות, ואז שאלות לבד</p></div></div>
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

      <div class="card" style="margin-top:32px;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px">
        <div><strong>סיימתם את המודול?</strong> <span style="color:var(--text-dim)">${next ? "ממשיכים הלאה:" : "סיימתם את כל החומר – כל הכבוד! 🎉"}</span></div>
        ${next ? `<a class="btn btn-primary" href="#${next.id}">מודול ${next.num}: ${next.short} ←</a>` : `<a class="btn" href="#home">חזרה לדף הבית</a>`}
      </div>`;

    PHYS.renderMath(view.querySelector(".module-hero"));
    PHYS.renderMath(view.querySelector("#learn"));
    PHYS.renderMath(view.querySelector("#watch"));
    PHYS.renderMath(view.querySelector("[data-worked]"));

    const pickerRoot = view.querySelector("[data-picker]");
    if (pickerRoot) PHYS.createEquationPicker(pickerRoot);

    // Videos: load the iframe only on click
    view.querySelectorAll("[data-yt]").forEach((b) => b.addEventListener("click", () => {
      const id = b.dataset.yt;
      const iframe = document.createElement("iframe");
      iframe.src = `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&hl=he`;
      iframe.title = b.getAttribute("aria-label");
      iframe.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";
      iframe.referrerPolicy = "strict-origin-when-cross-origin";
      iframe.allowFullscreen = true;
      iframe.loading = "lazy";
      b.replaceWith(iframe);
    }));
    view.querySelectorAll("[data-watched]").forEach((b) => b.addEventListener("click", () => {
      const id = "v:" + b.dataset.watched;
      const on = !PHYS.progress.isDone(id);
      PHYS.progress.mark(id, on);
      b.classList.toggle("is-done", on);
      b.setAttribute("aria-pressed", String(on));
      b.textContent = on ? "✓ צפיתי" : "סמנו שצפיתם";
    }));

    const simRoot = view.querySelector("[data-sim]");
    if (m.id === "vectors") activeSims.push(PHYS.createVectorSim(simRoot));
    else activeSims.push(PHYS.createKinSim(simRoot, { mode: m.id === "velocity" ? "cv" : "ca" }));

    PHYS.renderQuiz(view.querySelector("[data-quiz]"), m.id);
  }

  // Any [data-jump] (step bar, hints, "try it") scrolls within the page;
  // the URL hash is reserved for routing between modules.
  document.addEventListener("click", (e) => {
    const a = e.target.closest("[data-jump]");
    if (!a) return;
    const target = document.getElementById(a.dataset.jump);
    if (!target) return;
    e.preventDefault();
    target.scrollIntoView({ behavior: "smooth", block: "start" });
  });

  /* ---------- router ---------- */
  function route() {
    activeSims.forEach((s) => s.destroy && s.destroy());
    activeSims = [];
    const id = (location.hash || "#home").slice(1);
    const m = PHYS.modules.find((x) => x.id === id);
    view.classList.remove("view-enter");
    if (m) renderModule(m); else renderHome();
    void view.offsetWidth; view.classList.add("view-enter");
    document.querySelectorAll(".tabs a").forEach((a) => {
      const on = a.dataset.route === (m ? m.id : "home");
      a.classList.toggle("active", on);
      if (on) {
        a.setAttribute("aria-current", "page");
        const nav = a.parentElement; // keep the active tab visible on narrow screens
        if (nav.scrollWidth > nav.clientWidth) a.scrollIntoView({ block: "nearest", inline: "nearest" });
      } else a.removeAttribute("aria-current");
    });
    document.title = (m ? m.short + " · " : "") + "פיזיקה י' – וקטורים וקינמטיקה";
    window.scrollTo(0, 0);
    renderProgress();
  }
  window.addEventListener("hashchange", route);
  route();
})();

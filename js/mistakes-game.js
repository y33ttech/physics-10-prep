/* ============================================================
   Spot the Mistake Mini-Game (אתר את הטעות!)
   Routes: #mistakes  ·  #mistakes/<caseId>
   Two-stage detective gameplay on squared notebook paper:
     Stage 1: Click the exact line where the first mistake happened
     Stage 2: Pick WHY that line is wrong → Red-pen teacher reveal
   ============================================================ */
window.PHYS = window.PHYS || {};

(function () {
  const PHYS = window.PHYS;
  const I = () => PHYS.icon;
  const KEY = "bagruyot-mistakes-v1";
  const letters = ["א", "ב", "ג", "ד"];

  function loadState() {
    try {
      const d = JSON.parse(localStorage.getItem(KEY));
      if (d && d.solved) return d;
    } catch (e) {}
    return { solved: {}, streak: 0, bestStreak: 0, points: 0 };
  }
  let state = loadState();
  function saveState() {
    try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) {}
    if (PHYS.refreshProgress) PHYS.refreshProgress();
  }

  function rankOf(solvedCount) {
    if (solvedCount >= 14) return "מורה מאסטר";
    if (solvedCount >= 9) return "בלש-על";
    if (solvedCount >= 4) return "חוקר מתקדם";
    return "בלש מתחיל";
  }

  let activeFilter = "all";

  function getCases() { return window.MISTAKES_DATA || []; }
  function filteredCases() {
    const all = getCases();
    if (activeFilter === "exam") return all.filter((c) => c.realExam);
    if (activeFilter === "all") return all;
    return all.filter((c) => c.stage === activeFilter);
  }

  function renderGame(root, caseId) {
    const all = getCases();
    if (!all.length) { root.innerHTML = "<p>אין תיקים זמינים.</p>"; return; }

    let current = (caseId && all.find((c) => c.id === caseId)) || null;
    const list = filteredCases();
    if (!current) {
      current = list.find((c) => !state.solved[c.id]) || list[0] || all[0];
    } else if (activeFilter !== "all" && !list.some((c) => c.id === current.id)) {
      activeFilter = "all";
    }
    const visibleList = filteredCases();
    const solvedCount = Object.keys(state.solved).length;
    const idxInList = visibleList.findIndex((c) => c.id === current.id);
    const nextCase = visibleList[(idxInList + 1) % visibleList.length];

    root.innerHTML = `
      <section class="mistakes-hero">
        <div class="mistakes-hero-copy">
          <div class="eyebrow">מיני-משחק בלשי · מתמטיקה ד'–י'</div>
          <h1>אתר את <span class="marker">הטעות!</span></h1>
          <p>לפניכם פתרונות של תלמידים – כולל <strong>טעויות אמיתיות ממבחנים בכיתה י'</strong>. עברו שורה-שורה במחברת, לחצו על השורה שבה קרתה הטעות הראשונה, והסבירו מה השתבש!</p>
        </div>
        <div class="detective-hud">
          <div class="hud-item"><span>דרגה</span><strong>${rankOf(solvedCount)}</strong></div>
          <div class="hud-item"><span>תיקים שפוצחו</span><strong>${solvedCount}/${all.length}</strong></div>
          <div class="hud-item"><span>רצף נוכחי</span><strong>${state.streak}</strong></div>
          <div class="hud-item"><span>ניקוד</span><strong>${state.points}</strong></div>
        </div>
      </section>

      <div class="mistakes-toolbar">
        <div class="seg" role="group" aria-label="סינון תיקים">
          <button type="button" data-mfilter="all" aria-pressed="${activeFilter === "all"}">הכל (${all.length})</button>
          <button type="button" data-mfilter="exam" aria-pressed="${activeFilter === "exam"}">ממבחנים אמיתיים (${all.filter((c) => c.realExam).length})</button>
          <button type="button" data-mfilter="high" aria-pressed="${activeFilter === "high"}">תיכון י'</button>
          <button type="button" data-mfilter="middle" aria-pressed="${activeFilter === "middle"}">חטיבה ז'–ט'</button>
          <button type="button" data-mfilter="elementary" aria-pressed="${activeFilter === "elementary"}">יסודי ד'–ו'</button>
        </div>
        <button type="button" class="btn btn-sm" id="mistake-random-btn">${I()("repeat")} תיק אקראי</button>
      </div>

      <div class="mistakes-layout">
        <!-- Case list sidebar -->
        <aside class="cases-rail" aria-label="רשימת תיקים">
          ${visibleList.map((c, i) => {
            const done = !!state.solved[c.id];
            const now = c.id === current.id;
            return `<a class="case-pill ${now ? "is-now" : ""} ${done ? "is-done" : ""}" href="#mistakes/${c.id}">
              <span class="cp-num">${done ? I()("check") : i + 1}</span>
              <span class="cp-info">
                <strong>${c.title}</strong>
                <span>${c.gradeLabel} · ${c.topicLabel}${c.realExam ? " · מבחן אמיתי" : ""}</span>
              </span>
            </a>`;
          }).join("")}
        </aside>

        <!-- Active notebook stage -->
        <section class="notebook-stage">
          <div class="case-meta">
            ${current.realExam ? `<span class="tag tag-exam">ממבחן אמיתי!</span>` : ""}
            <span class="tag">${current.gradeLabel}</span>
            <a class="tag tag-link" href="#math/topic/${current.topicId}">${I()("book")} ${current.topicLabel}</a>
            ${state.solved[current.id] ? `<span class="tag tag-done">${I()("check")} פוצח</span>` : ""}
          </div>

          <h2 class="case-title">${current.title}</h2>
          <div class="case-problem">${current.problem}</div>
          ${current.svg ? `<div class="case-diagram">${current.svg}</div>` : ""}

          <div class="notebook-sheet">
            <div class="notebook-head">
              <span>${I()("pencil")} פתרון התלמיד – לחצו על השורה שבה קרתה הטעות הראשונה:</span>
            </div>
            <ol class="notebook-lines" data-nb-lines>
              ${current.lines.map((ln, i) => `
                <li>
                  <button type="button" class="nb-line" data-line="${i}">
                    <span class="nb-num">${i + 1}</span>
                    <span class="nb-text">${ln.text}</span>
                    <span class="nb-mark" hidden></span>
                  </button>
                </li>
              `).join("")}
            </ol>
          </div>

          <div class="feedback" id="stage1-fb" aria-live="polite"></div>

          <!-- Stage 2: Why is this line wrong? -->
          <div class="stage2-box" id="stage2-box" hidden>
            <div class="step-kicker">${I()("bulb")} שלב 2 · מצאתם את השורה! עכשיו הסבירו למה היא שגויה:</div>
            <div class="q-prompt">${current.whyQuestion}</div>
            <div class="mcq">
              ${current.whyOptions.map((o, k) => `<button type="button" data-why="${k}"><span class="opt-letter">${letters[k]}.</span><span>${o}</span></button>`).join("")}
            </div>
          </div>

          <!-- Final Verdict -->
          <div class="verdict-box" id="verdict-box" hidden>
            <div class="callout callout-ok">
              <strong>✓ תיק פוצח!</strong>
              <div class="verdict-corr"><strong>הפתרון הנכון:</strong> ${current.correction}</div>
              <p class="verdict-exp">${current.explanation}</p>
            </div>
            <div class="verdict-actions">
              ${nextCase && nextCase.id !== current.id ? `<a class="btn btn-primary" href="#mistakes/${nextCase.id}">לתיק הבא: ${nextCase.title} ${I()("arrow-left")}</a>` : ""}
              <a class="btn" href="#math/topic/${current.topicId}">${I()("book")} להסבר המלא: ${current.topicLabel}</a>
            </div>
          </div>
        </section>
      </div>
    `;

    PHYS.renderMath(root);

    // Filter buttons
    root.querySelectorAll("[data-mfilter]").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeFilter = btn.dataset.mfilter;
        const nextList = filteredCases();
        const target = nextList.find((c) => !state.solved[c.id]) || nextList[0];
        if (target) {
          location.hash = "#mistakes/" + target.id;
          renderGame(root, target.id);
        }
      });
    });

    // Random case button
    root.querySelector("#mistake-random-btn").addEventListener("click", () => {
      const pool = visibleList.filter((c) => c.id !== current.id && !state.solved[c.id]);
      const src = pool.length ? pool : visibleList.filter((c) => c.id !== current.id);
      if (!src.length) return;
      const pick = src[Math.floor(Math.random() * src.length)];
      location.hash = "#mistakes/" + pick.id;
    });

    // Stage 1: Clicking a notebook line
    const fb1 = root.querySelector("#stage1-fb");
    const stage2 = root.querySelector("#stage2-box");
    const verdict = root.querySelector("#verdict-box");
    let stage1Done = false;
    let mistakesMade = 0;

    root.querySelectorAll("[data-line]").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (stage1Done) return;
        const idx = +btn.dataset.line;
        if (idx === current.mistakeLine) {
          stage1Done = true;
          btn.classList.add("is-caught");
          const mark = btn.querySelector(".nb-mark");
          mark.hidden = false;
          mark.innerHTML = current.teacherMark;
          PHYS.renderMath(mark);
          fb1.className = "feedback ok";
          fb1.textContent = "✓ בול! תפסתם בדיוק את השורה הבעייתית. עכשיו שלב 2:";
          stage2.hidden = false;
          stage2.scrollIntoView({ behavior: "smooth", block: "nearest" });
        } else {
          mistakesMade++;
          btn.classList.add("is-clean");
          fb1.className = "feedback no";
          fb1.textContent = idx < current.mistakeLine
            ? `שורה ${idx + 1} דווקא תקינה לגמרי – הטעות קורית בהמשך!`
            : `שורה ${idx + 1} היא רק תוצאה של טעות מוקדמת יותר – חפשו את השורה ה<em>ראשונה</em> שבה משהו השתבש!`;
          fb1.innerHTML = fb1.textContent;
        }
      });
    });

    // Stage 2: Choosing the diagnosis
    root.querySelectorAll("[data-why]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const k = +btn.dataset.why;
        if (k === current.whyCorrectIndex) {
          root.querySelectorAll("[data-why]").forEach((b) => {
            b.disabled = true;
            if (+b.dataset.why === current.whyCorrectIndex) b.classList.add("sel-correct");
          });
          if (!state.solved[current.id]) {
            const earned = mistakesMade === 0 ? 100 : Math.max(40, 100 - mistakesMade * 20);
            state.solved[current.id] = 1;
            state.points += earned;
            state.streak = mistakesMade === 0 ? state.streak + 1 : 1;
            if (state.streak > state.bestStreak) state.bestStreak = state.streak;
            saveState();
            // Update HUD numbers immediately
            const hudStrongs = root.querySelectorAll(".detective-hud strong");
            if (hudStrongs.length === 4) {
              const sc = Object.keys(state.solved).length;
              hudStrongs[0].textContent = rankOf(sc);
              hudStrongs[1].textContent = `${sc}/${all.length}`;
              hudStrongs[2].textContent = String(state.streak);
              hudStrongs[3].textContent = String(state.points);
            }
          }
          verdict.hidden = false;
          verdict.scrollIntoView({ behavior: "smooth", block: "nearest" });
          PHYS.renderMath(verdict);
        } else {
          mistakesMade++;
          state.streak = 0;
          saveState();
          btn.classList.add("sel-wrong");
          btn.disabled = true;
        }
      });
    });
  }

  PHYS.mistakesGame = {
    render: renderGame,
    summary() {
      const total = getCases().length;
      return { solved: Object.keys(state.solved).length, total, points: state.points };
    },
    reset() {
      state = { solved: {}, streak: 0, bestStreak: 0, points: 0 };
      try { localStorage.removeItem(KEY); } catch (e) {}
    }
  };
})();

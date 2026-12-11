/* ============================================================
   Lesson workspace: a full-screen view for one lesson.
   ┌ bar: exit · title · step segments · formula sheet ┐
   │ steps column (one step at a time) │ stage (simulation) │
   The stage shows the simulation of the current step, or of the
   last step that had one; before the first simulation it shows the
   lesson's problem. Lessons without simulations use one column.

   Step types (data/lessons.js):
     text      – a short explanation
     predict   – guess first (not scored); when a simulation follows,
                 the guess is checked only after watching it
     sim       – a simulation set up for this idea (kin / vec / angle)
     challenge – reach a target in the simulation; checked automatically
     question  – a question from the bank, scored into mastery
   Nothing hard-blocks: after two tries a challenge or question can be
   skipped (scored low).
   ============================================================ */
window.PHYS = window.PHYS || {};

(function () {
  const letters = ["א", "ב", "ג", "ד", "ה"];
  const SIM_TYPES = new Set(["sim", "challenge"]);

  function mountSim(holder, step) {
    const opts = { init: step.init, lock: step.lock, hidePresets: step.hidePresets !== false, autoPlay: step.autoPlay, mode: step.mode };
    if (step.sim === "vec") return PHYS.createVectorSim(holder, opts);
    if (step.sim === "angle") return PHYS.createAngleSim(holder, opts);
    return PHYS.createKinSim(holder, opts);
  }

  /* ---------- lesson list for a module page ---------- */
  PHYS.renderLessonList = function (root, moduleId) {
    const lessons = PHYS.lessons.filter((l) => l.module === moduleId);
    const firstOpen = lessons.findIndex((l) => !PHYS.mastery.lesson(l.id).done);
    root.innerHTML = `<ol class="journey">${lessons.map((l, i) => {
      const p = PHYS.mastery.lesson(l.id);
      const status = p.done ? "done" : p.step > 0 ? "progress" : i === firstOpen ? "next" : "new";
      const label = { done: "הושלם", progress: `שלב ${p.step + 1} מתוך ${l.steps.length}`, next: "הבא בתור", new: `${l.steps.length} שלבים` }[status];
      return `<li class="journey-stop status-${status}">
        <a href="#${moduleId}/${l.id}">
          <span class="stop-node">${status === "done" ? PHYS.icon("check") : i + 1}</span>
          <span class="stop-info"><strong>${l.title}</strong><span>${l.tagline}</span></span>
          <span class="stop-status">${label}</span>
        </a>
      </li>`;
    }).join("")}</ol>`;
    PHYS.renderMath(root);
  };

  /* ---------- the workspace ---------- */
  PHYS.renderLesson = function (root, lesson) {
    const mod = PHYS.modules.find((m) => m.id === lesson.module);
    const lessons = PHYS.lessons.filter((l) => l.module === lesson.module);
    const idx = lessons.indexOf(lesson);
    const next = lessons[idx + 1];
    const saved = PHYS.mastery.lesson(lesson.id);
    const N = lesson.steps.length;
    const hasStage = lesson.steps.some((s) => SIM_TYPES.has(s.type));

    const st = {
      reached: Math.min(saved.done ? N - 1 : saved.step, N - 1),
      current: 0,
      opened: new Set(),            // steps whose gate is open
      els: [],                      // rendered step bodies (lazy)
      guesses: {},                  // predict step index → chosen option
      stageKey: null, sim: null,    // which step's simulation is mounted
      cleanups: [],
      finished: false
    };
    for (let i = 0; i < st.reached; i++) st.opened.add(i);
    st.current = saved.done ? 0 : st.reached;

    root.innerHTML = `
      <div class="workspace ${hasStage ? "" : "no-stage"}" style="--mod:${mod.color}">
        <header class="ws-bar">
          <a class="ws-exit" href="#${lesson.module}" aria-label="יציאה מהשיעור">${PHYS.icon("close")}</a>
          <div class="ws-title">
            <span class="ws-kicker">${mod.short} · שיעור ${idx + 1} מתוך ${lessons.length}</span>
            <strong>${lesson.title}</strong>
          </div>
          <div class="ws-progress" role="list" aria-label="שלבי השיעור">${lesson.steps.map((s, i) => `<button type="button" class="seg-dot" data-goto="${i}" aria-label="שלב ${i + 1}"></button>`).join("")}</div>
          <button type="button" class="ws-tool" data-open-formulas aria-label="דף נוסחאות">${PHYS.icon("sigma")}<span>נוסחאות</span></button>
        </header>
        <div class="ws-body">
          <section class="ws-steps" aria-live="polite">
            ${hasStage ? "" : `<div class="ws-hook">${PHYS.icon("flag")}<div>${lesson.hook}</div></div>`}
            <div class="ws-step-holder"></div>
            <nav class="ws-nav">
              <button type="button" class="btn btn-ghost" data-nav="prev">${PHYS.icon("arrow-right")} הקודם</button>
              <span class="ws-count"></span>
              <button type="button" class="btn btn-primary" data-nav="next">המשך ${PHYS.icon("arrow-left")}</button>
            </nav>
            <div class="ws-skip"></div>
          </section>
          ${hasStage ? `<aside class="ws-stage"><div class="stage-inner"></div></aside>` : ""}
        </div>
      </div>`;

    const holder = root.querySelector(".ws-step-holder");
    const stage = root.querySelector(".stage-inner");
    const prevBtn = root.querySelector('[data-nav="prev"]');
    const nextBtn = root.querySelector('[data-nav="next"]');
    const skipBox = root.querySelector(".ws-skip");
    const count = root.querySelector(".ws-count");
    PHYS.renderMath(root.querySelector(".ws-bar"));
    if (!hasStage) PHYS.renderMath(root.querySelector(".ws-hook"));

    /* ---- stage ---- */
    function stageFor(i) {
      for (let j = i; j >= 0; j--) if (SIM_TYPES.has(lesson.steps[j].type)) return j;
      return null;
    }
    function showStage(i) {
      if (!stage) return;
      // During a scored question the simulation is put away – it could read off the answer
      const j = lesson.steps[i].type === "question" ? "q" : stageFor(i);
      if (j === st.stageKey && (j !== null || stage.firstChild)) return;
      if (st.sim && st.sim.destroy) st.sim.destroy();
      st.sim = null; st.stageKey = j;
      if (j === "q") {
        stage.innerHTML = `<div class="stage-board">
          <div class="board-kicker">${PHYS.icon("pencil")} עכשיו לבד</div>
          <div class="board-text">פותרים בלי הסימולציה – על דף, עם הנוסחאות.</div>
          <div class="board-note">צריכים תזכורת? כפתור "נוסחאות" למעלה. הסימולציה תחזור בשלב הבא שבו היא נחוצה.</div>
        </div>`;
        return;
      }
      if (j === null) {
        const fig = window.PHYS_FIGURES && window.PHYS_FIGURES.lessons && window.PHYS_FIGURES.lessons[lesson.id];
        stage.innerHTML = `<div class="stage-board">
          <div class="board-kicker">${PHYS.icon("flag")} הבעיה</div>
          <div class="board-text">${lesson.hook}</div>
          ${fig ? `<div class="stage-figure">${fig}</div>` : ""}
          <div class="board-note">נחשו בצד ימין לפני שתראו – הסימולציה תופיע כאן בשלב הבא.</div>
        </div>`;
        PHYS.renderMath(stage);
        return;
      }
      stage.innerHTML = `<div class="stage-sim"></div>`;
      st.sim = mountSim(stage.firstChild, lesson.steps[j]);
    }

    /* ---- one step body; ctx.done() opens the gate ---- */
    function buildStep(i) {
      const step = lesson.steps[i];
      const el = document.createElement("article");
      el.className = "ws-step step-" + step.type;
      el.dataset.step = i;
      holder.appendChild(el);
      st.els[i] = el;
      const ctx = {
        done: () => { st.opened.add(i); refreshNav(); },
        allowSkip: (onSkip) => {
          if (st.opened.has(i) || skipBox.querySelector("[data-skip]")) return;
          skipBox.innerHTML = `<button type="button" class="link-btn" data-skip>דלגו בינתיים – נחזור לזה בתרגול</button>`;
          skipBox.querySelector("[data-skip]").addEventListener("click", () => { onSkip(); skipBox.innerHTML = ""; ctx.done(); });
        }
      };
      STEP[step.type](el, step, i, ctx);
      PHYS.renderMath(el);
      if (st.opened.has(i)) refreshNav();
    }

    const STEP = {
      text(el, step, i, ctx) {
        el.innerHTML = `<div class="step-kicker">${PHYS.icon("book")} הסבר</div>${step.title ? `<h3>${step.title}</h3>` : ""}<div class="step-text">${step.html}</div>`;
        ctx.done();
      },

      predict(el, step, i, ctx) {
        const deferred = lesson.steps[i + 1] && lesson.steps[i + 1].type === "sim";
        el.innerHTML = `
          <div class="step-kicker">${PHYS.icon("bulb")} נחשו קודם – זה לא נבדק</div>
          <div class="q-prompt">${step.prompt}</div>
          <div class="mcq">${step.options.map((o, k) => `<button type="button" data-opt="${k}"><span class="opt-letter">${letters[k]}.</span><span>${o}</span></button>`).join("")}</div>
          <div class="predict-reveal callout" hidden></div>`;
        const reveal = el.querySelector(".predict-reveal");
        el.querySelectorAll("[data-opt]").forEach((b) => b.addEventListener("click", () => {
          const k = +b.dataset.opt;
          st.guesses[i] = k;
          el.querySelectorAll("[data-opt]").forEach((x) => (x.disabled = true));
          reveal.hidden = false;
          if (deferred) {
            b.classList.add("sel-pending");
            reveal.className = "predict-reveal callout callout-info";
            reveal.innerHTML = `<strong>הניחוש נרשם.</strong> לחצו "המשך" ובדקו בסימולציה אם צדקתם.`;
          } else {
            markPrediction(el, step, k);
            reveal.className = "predict-reveal callout " + (k === step.correctIndex ? "callout-ok" : "callout-info");
            reveal.innerHTML = `<strong>${k === step.correctIndex ? "ניחשתם נכון!" : "ניחוש מעניין – אבל לא. וזה בדיוק המקום ללמוד:"}</strong> ${step.reveal}`;
            PHYS.renderMath(reveal);
          }
          ctx.done();
        }));
      },

      sim(el, step, i, ctx) {
        const prev = lesson.steps[i - 1];
        const pred = prev && prev.type === "predict" ? prev : null;
        if (!pred) {
          el.innerHTML = `<div class="step-kicker">${PHYS.icon("eye")} צפו בסימולציה</div><div class="step-text">${step.caption || ""}</div>`;
          ctx.done();
          return;
        }
        el.innerHTML = `
          <div class="step-kicker">${PHYS.icon("eye")} צפו ובדקו</div>
          <p class="step-text">${hasStage ? "צפו בסימולציה" : "צפו"} – ואז בדקו אם הניחוש שלכם היה נכון.</p>
          <button type="button" class="btn btn-primary" data-act="verify">${PHYS.icon("check")} בדקו את הניחוש</button>
          <div class="predict-reveal callout" hidden></div>
          <div class="step-text sim-caption" hidden>${step.caption || ""}</div>`;
        el.querySelector('[data-act="verify"]').addEventListener("click", (e) => {
          e.currentTarget.remove();
          const guess = st.guesses[i - 1] ?? null;
          if (st.els[i - 1]) markPrediction(st.els[i - 1], pred, guess);
          const right = guess === pred.correctIndex;
          const r = el.querySelector(".predict-reveal");
          r.hidden = false;
          r.className = "predict-reveal callout " + (right ? "callout-ok" : "callout-info");
          r.innerHTML = `<strong>${guess === null ? "התשובה:" : right ? "ניחשתם נכון!" : "הניחוש לא התאים למה שראיתם – וזה בדיוק המקום ללמוד:"}</strong> ${pred.reveal}`;
          el.querySelector(".sim-caption").hidden = !step.caption;
          PHYS.renderMath(el);
          ctx.done();
        });
      },

      challenge(el, step, i, ctx) {
        el.innerHTML = `
          <div class="step-kicker">${PHYS.icon("target")} אתגר</div>
          <div class="challenge-goal">${step.goal}</div>
          <p class="muted">שנו את הסימולציה ולחצו "בדיקה".</p>
          <div class="challenge-bar">
            <button type="button" class="btn btn-primary" data-act="check">${PHYS.icon("check")} בדיקה</button>
            <button type="button" class="btn btn-sm" data-act="hint">${PHYS.icon("bulb")} רמז</button>
            <button type="button" class="btn btn-sm" data-act="show" hidden>הראו לי</button>
          </div>
          <div class="feedback" aria-live="polite"></div>
          <div class="hint-box callout callout-warn" hidden></div>`;
        const fb = el.querySelector(".feedback");
        const s = { wrong: 0, hints: 0, resolved: false };
        const resolve = (outcome) => {
          if (s.resolved) return;
          s.resolved = true;
          PHYS.mastery.record(`${lesson.id}:${i}`, step.skill, { ...outcome, wrong: s.wrong, hints: s.hints });
          ctx.done();
        };
        const sim = () => { showStage(i); return st.sim; };
        el.querySelector('[data-act="check"]').addEventListener("click", () => {
          const r = step.check(sim().getState());
          fb.className = "feedback " + (r.ok ? "ok" : "no");
          fb.innerHTML = (r.ok ? "✓ " : "✗ ") + (r.msg || (r.ok ? "הצלחתם!" : "עוד לא."));
          PHYS.renderMath(fb);
          if (r.ok) { resolve({ correct: true }); if (sim().play) sim().play(); }
          else {
            s.wrong++;
            if (s.wrong >= 2) { el.querySelector('[data-act="show"]').hidden = false; ctx.allowSkip(() => resolve({ correct: false, skipped: true })); }
          }
        });
        el.querySelector('[data-act="hint"]').addEventListener("click", () => {
          s.hints = 1;
          const hb = el.querySelector(".hint-box");
          hb.hidden = false; hb.innerHTML = "<strong>רמז:</strong> " + step.hint; PHYS.renderMath(hb);
        });
        el.querySelector('[data-act="show"]').addEventListener("click", () => {
          sim().set(step.solution, true);
          fb.className = "feedback ok";
          fb.innerHTML = "כך זה נראה: " + (step.explain || "");
          PHYS.renderMath(fb);
          resolve({ correct: false, solution: true });
        });
      },

      question(el, step, i, ctx) {
        const q = PHYS.questions.find((x) => x.id === step.id);
        if (!q) { el.textContent = "שאלה חסרה: " + step.id; ctx.done(); return; }
        el.innerHTML = `<div class="step-kicker">${PHYS.icon("pencil")} בדקו את עצמכם</div>`;
        const card = PHYS.renderQuestion(q, {
          inLesson: true,
          onResolved: () => ctx.done(),
          onWrong: (n) => { if (n >= 2) ctx.allowSkip(() => PHYS.mastery.record(q.id, q.skill, { correct: false, skipped: true })); }
        });
        card.classList.add("in-lesson");
        el.appendChild(card);
        PHYS.renderMath(card);
        st.cleanups.push(() => card._destroy && card._destroy());
      }
    };

    function markPrediction(el, step, guess) {
      el.querySelectorAll("[data-opt]").forEach((x) => {
        x.disabled = true; x.classList.remove("sel-pending");
        if (+x.dataset.opt === step.correctIndex) x.classList.add("sel-correct");
        else if (+x.dataset.opt === guess) x.classList.add("sel-wrong");
      });
    }

    /* ---- navigation ---- */
    function refreshNav() {
      const i = st.current;
      prevBtn.disabled = i === 0 && !st.finished;
      const open = st.opened.has(i);
      nextBtn.disabled = !open && !st.finished;
      nextBtn.hidden = st.finished;
      nextBtn.innerHTML = i === N - 1 ? `סיום השיעור ${PHYS.icon("check")}` : `המשך ${PHYS.icon("arrow-left")}`;
      count.textContent = st.finished ? "סיכום" : `${i + 1} / ${N}`;
      root.querySelectorAll("[data-goto]").forEach((d) => {
        const k = +d.dataset.goto;
        d.className = "seg-dot" + (st.opened.has(k) ? " done" : "") + (k === i && !st.finished ? " now" : "");
        d.disabled = k > st.reached;
      });
      if (open || i !== st.current) skipBox.innerHTML = "";
    }

    function go(i) {
      st.finished = false;
      root.querySelector(".ws-finish")?.remove();
      st.current = i;
      if (i > st.reached) { st.reached = i; PHYS.mastery.setLesson(lesson.id, { step: i }); }
      st.els.forEach((e, k) => { if (e) e.hidden = k !== i; });
      skipBox.innerHTML = "";
      if (!st.els[i]) buildStep(i);
      showStage(i);
      refreshNav();
      // Same breakpoint as the CSS (960px): phones scroll the page, desktop scrolls the steps column
      if (window.matchMedia("(max-width: 960px)").matches) {
        const bar = root.querySelector(".ws-bar");
        window.scrollTo({ top: Math.max(0, holder.getBoundingClientRect().top + window.scrollY - bar.offsetHeight - 12) });
      } else holder.parentElement.scrollTop = 0;
    }

    function finish() {
      st.finished = true;
      PHYS.mastery.setLesson(lesson.id, { step: N - 1, done: true });
      st.els.forEach((e) => { if (e) e.hidden = true; });
      const skillRows = lesson.skills.map((id) => {
        const s = PHYS.skills.find((x) => x.id === id), m = PHYS.mastery.skill(id);
        return `<li>${s.name}: <strong>${m.value === null ? "צריך עוד שאלה או שתיים כדי למדוד" : Math.round(m.value * 100) + "%"}</strong></li>`;
      }).join("");
      const done = document.createElement("article");
      done.className = "ws-step ws-finish";
      done.innerHTML = `
        <div class="finish-badge">${PHYS.icon("trophy")}</div>
        <h3>סיימתם את השיעור!</h3>
        <p><strong>מה למדנו:</strong> ${lesson.takeaway}</p>
        <ul class="finish-skills">${skillRows}</ul>
        <div class="btn-row">
          ${next ? `<a class="btn btn-primary" href="#${lesson.module}/${next.id}">השיעור הבא: ${next.title} ${PHYS.icon("arrow-left")}</a>` : `<a class="btn btn-primary" href="#${lesson.module}/practice-${lesson.skills[0]}">לתרגול ${PHYS.icon("arrow-left")}</a>`}
          ${next ? `<a class="btn" href="#${lesson.module}/practice-${lesson.skills[0]}">תרגול הנושא</a>` : ""}
          <a class="btn btn-ghost" href="#${lesson.module}">לכל השיעורים</a>
        </div>`;
      holder.appendChild(done);
      PHYS.renderMath(done);
      refreshNav();
    }

    nextBtn.addEventListener("click", () => {
      if (!st.opened.has(st.current)) return;
      if (st.current === N - 1) finish(); else go(st.current + 1);
    });
    prevBtn.addEventListener("click", () => { if (st.finished) go(N - 1); else if (st.current > 0) go(st.current - 1); });
    root.querySelectorAll("[data-goto]").forEach((d) => d.addEventListener("click", () => { const k = +d.dataset.goto; if (k <= st.reached) go(k); }));
    root.querySelector("[data-open-formulas]").addEventListener("click", () => PHYS.openDrawer && PHYS.openDrawer());

    go(st.current);
    return {
      destroy() { if (st.sim && st.sim.destroy) st.sim.destroy(); st.cleanups.forEach((f) => f()); },
      redraw() { if (st.sim && st.sim.redraw) st.sim.redraw(); }
    };
  };
})();

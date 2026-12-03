/* ============================================================
   Lesson engine: one concept at a time, in small steps.
   Step types (see data/lessons.js):
     text      – a short explanation
     predict   – guess first (not scored), then see why
     sim       – a simulation set up for this idea
     challenge – reach a target in a simulation; checked automatically
     question  – a question from the bank, scored into mastery
   Steps are revealed one by one; nothing hard-blocks the student –
   after two tries a challenge or question can be skipped (scored low).
   ============================================================ */
window.PHYS = window.PHYS || {};

(function () {
  const letters = ["א", "ב", "ג", "ד", "ה"];

  function mountSim(holder, step) {
    const opts = { init: step.init, lock: step.lock, hidePresets: step.hidePresets !== false, autoPlay: step.autoPlay, mode: step.mode };
    return step.sim === "vec" ? PHYS.createVectorSim(holder, opts) : PHYS.createKinSim(holder, opts);
  }

  /* Render one step. ctx.done() opens the gate to the next step. */
  const STEP = {
    text(el, step, ctx) {
      el.innerHTML = `${step.title ? `<h3>${step.title}</h3>` : ""}<div class="step-text">${step.html}</div>`;
      ctx.done();
    },

    predict(el, step, ctx) {
      el.innerHTML = `
        <div class="step-kicker">🤔 נחשו קודם – זה לא נבדק</div>
        <div class="q-prompt">${step.prompt}</div>
        <div class="mcq">${step.options.map((o, i) => `<button type="button" data-opt="${i}"><span class="opt-letter">${letters[i]}.</span><span>${o}</span></button>`).join("")}</div>
        <div class="predict-reveal callout" hidden></div>`;
      const reveal = el.querySelector(".predict-reveal");
      // When a simulation comes next, the simulation answers the question:
      // record the guess now, reveal it under the simulation.
      if (ctx.nextType === "sim") {
        el.querySelectorAll("[data-opt]").forEach((b) => b.addEventListener("click", () => {
          el.querySelectorAll("[data-opt]").forEach((x) => { x.disabled = true; x.classList.toggle("sel-pending", x === b); });
          (el.closest(".lesson-step") || el).dataset.guess = b.dataset.opt;
          reveal.hidden = false;
          reveal.className = "predict-reveal callout callout-info";
          reveal.innerHTML = `<strong>הניחוש נרשם.</strong> עכשיו בדקו בסימולציה אם צדקתם.`;
          ctx.done();
        }));
        return;
      }
      el.querySelectorAll("[data-opt]").forEach((b) => b.addEventListener("click", () => {
        const i = +b.dataset.opt, right = i === step.correctIndex;
        el.querySelectorAll("[data-opt]").forEach((x) => {
          x.disabled = true;
          if (+x.dataset.opt === step.correctIndex) x.classList.add("sel-correct");
        });
        if (!right) b.classList.add("sel-wrong");
        reveal.hidden = false;
        reveal.className = "predict-reveal callout " + (right ? "callout-ok" : "callout-info");
        reveal.innerHTML = `<strong>${right ? "ניחשתם נכון! 🎯" : "ניחוש מעניין – אבל לא. וזה בדיוק המקום ללמוד:"}</strong> ${step.reveal}`;
        PHYS.renderMath(reveal);
        ctx.done();
      }));
    },

    sim(el, step, ctx) {
      const pred = ctx.prevStep && ctx.prevStep.type === "predict" ? ctx.prevStep : null;
      if (!pred) {
        el.innerHTML = `${step.caption ? `<div class="step-text">${step.caption}</div>` : ""}<div class="lesson-sim"></div>`;
        ctx.sims.push(mountSim(el.querySelector(".lesson-sim"), step));
        ctx.done();
        return;
      }
      // Watch first, then check the guess, then read the explanation
      el.innerHTML = `<div class="step-kicker">👀 צפו ובדקו</div>
        <div class="lesson-sim"></div>
        <div class="verify-bar"><button type="button" class="btn btn-primary" data-act="verify">בדקו את הניחוש ✓</button></div>
        <div class="predict-reveal callout" hidden></div>
        <div class="step-text sim-caption" hidden>${step.caption || ""}</div>`;
      ctx.sims.push(mountSim(el.querySelector(".lesson-sim"), step));
      el.querySelector('[data-act="verify"]').addEventListener("click", (e) => {
        e.currentTarget.parentElement.remove();
        const predEl = ctx.prevEl;
        const guess = predEl && predEl.dataset.guess != null ? +predEl.dataset.guess : null;
        if (predEl) predEl.querySelectorAll("[data-opt]").forEach((x) => {
          x.disabled = true; x.classList.remove("sel-pending");
          if (+x.dataset.opt === pred.correctIndex) x.classList.add("sel-correct");
          else if (+x.dataset.opt === guess) x.classList.add("sel-wrong");
        });
        const right = guess === pred.correctIndex;
        const r = el.querySelector(".predict-reveal");
        r.hidden = false;
        r.className = "predict-reveal callout " + (right ? "callout-ok" : "callout-info");
        r.innerHTML = `<strong>${guess === null ? "התשובה:" : right ? "ניחשתם נכון! 🎯" : "הניחוש לא התאים למה שראיתם – וזה בדיוק המקום ללמוד:"}</strong> ${pred.reveal}`;
        el.querySelector(".sim-caption").hidden = !step.caption;
        PHYS.renderMath(el);
        ctx.done();
      });
    },

    challenge(el, step, ctx) {
      el.innerHTML = `
        <div class="challenge-goal"><span class="step-kicker">🎯 אתגר</span><div>${step.goal}</div></div>
        <div class="lesson-sim"></div>
        <div class="challenge-bar">
          <button type="button" class="btn btn-primary" data-act="check">בדיקה ✓</button>
          <button type="button" class="btn btn-sm" data-act="hint">💡 רמז</button>
          <button type="button" class="btn btn-sm" data-act="show" hidden>הראו לי</button>
        </div>
        <div class="feedback" aria-live="polite"></div>
        <div class="hint-box callout callout-warn" hidden></div>`;
      const sim = mountSim(el.querySelector(".lesson-sim"), step);
      ctx.sims.push(sim);
      const fb = el.querySelector(".feedback");
      const st = { wrong: 0, hints: 0, resolved: false };
      const resolve = (outcome) => {
        if (st.resolved) return;
        st.resolved = true;
        PHYS.mastery.record(ctx.itemId, step.skill, { ...outcome, wrong: st.wrong, hints: st.hints });
        ctx.done();
      };
      el.querySelector('[data-act="check"]').addEventListener("click", () => {
        const r = step.check(sim.getState());
        fb.className = "feedback " + (r.ok ? "ok" : "no");
        fb.innerHTML = (r.ok ? "✓ " : "✗ ") + (r.msg || (r.ok ? "הצלחתם!" : "עוד לא."));
        PHYS.renderMath(fb);
        if (r.ok) { resolve({ correct: true }); if (sim.play) sim.play(); }
        else {
          st.wrong++;
          if (st.wrong >= 2) { el.querySelector('[data-act="show"]').hidden = false; ctx.allowSkip(() => resolve({ correct: false, skipped: true })); }
        }
      });
      el.querySelector('[data-act="hint"]').addEventListener("click", () => {
        st.hints = 1;
        const hb = el.querySelector(".hint-box");
        hb.hidden = false; hb.innerHTML = "<strong>רמז:</strong> " + step.hint; PHYS.renderMath(hb);
      });
      el.querySelector('[data-act="show"]').addEventListener("click", () => {
        sim.set(step.solution, true);
        fb.className = "feedback ok";
        fb.innerHTML = "כך זה נראה: " + (step.explain || "");
        PHYS.renderMath(fb);
        resolve({ correct: false, solution: true });
      });
    },

    question(el, step, ctx) {
      const q = PHYS.questions.find((x) => x.id === step.id);
      if (!q) { el.textContent = "שאלה חסרה: " + step.id; ctx.done(); return; }
      el.innerHTML = `<div class="step-kicker">✏️ בדקו את עצמכם</div>`;
      const card = PHYS.renderQuestion(q, {
        onResolved: () => ctx.done(),
        // after two wrong answers allow moving on (scored as not mastered)
        onWrong: (n) => { if (n >= 2) ctx.allowSkip(() => PHYS.mastery.record(q.id, q.skill, { correct: false, skipped: true })); }
      });
      card.classList.add("in-lesson");
      el.appendChild(card);
      PHYS.renderMath(card);
      ctx.cleanups.push(() => card._destroy && card._destroy());
    }
  };

  /* ---------- lesson list for a module ---------- */
  PHYS.renderLessonList = function (root, moduleId) {
    const lessons = PHYS.lessons.filter((l) => l.module === moduleId);
    root.innerHTML = `<div class="lesson-list">${lessons.map((l, i) => {
      const p = PHYS.mastery.lesson(l.id);
      const status = p.done ? "done" : p.step > 0 ? "progress" : "new";
      const label = { done: "✓ הושלם", progress: `בתהליך · שלב ${p.step + 1}/${l.steps.length}`, new: `${l.steps.length} שלבים` }[status];
      return `<a class="lesson-tile status-${status}" href="#${moduleId}/${l.id}">
        <span class="lesson-num">${i + 1}</span>
        <span class="lesson-info"><strong>${l.title}</strong><span>${l.tagline}</span></span>
        <span class="lesson-status">${label}</span>
      </a>`;
    }).join("")}</div>`;
    PHYS.renderMath(root);
  };

  /* ---------- the lesson player ---------- */
  PHYS.renderLesson = function (root, lesson) {
    const ctx = { sims: [], cleanups: [] };
    const progress = PHYS.mastery.lesson(lesson.id);
    const lessons = PHYS.lessons.filter((l) => l.module === lesson.module);
    const idx = lessons.indexOf(lesson);
    const next = lessons[idx + 1];
    let reached = Math.min(progress.step, lesson.steps.length - 1);

    root.innerHTML = `
      <div class="lesson-head">
        <a class="link-btn back-link" href="#${lesson.module}">→ כל השיעורים</a>
        <div class="lesson-kicker">שיעור ${idx + 1} מתוך ${lessons.length}</div>
        <h2>${lesson.title}</h2>
        <div class="step-dots" aria-hidden="true">${lesson.steps.map((_, i) => `<i data-dot="${i}"></i>`).join("")}</div>
      </div>
      <div class="card hook"><span class="step-kicker">🚗 הבעיה</span><div>${lesson.hook}</div></div>
      <div class="lesson-steps"></div>
      <div class="lesson-end" hidden></div>`;
    PHYS.renderMath(root.querySelector(".lesson-head"));
    PHYS.renderMath(root.querySelector(".hook"));
    const stepsEl = root.querySelector(".lesson-steps");

    function dots(n) {
      root.querySelectorAll("[data-dot]").forEach((d) => {
        const i = +d.dataset.dot;
        d.className = i < n ? "done" : i === n ? "now" : "";
      });
    }

    function addStep(i, scroll) {
      const step = lesson.steps[i];
      const el = document.createElement("section");
      el.className = "card lesson-step step-" + step.type;
      el.dataset.step = i;
      const body = document.createElement("div");
      const bar = document.createElement("div");
      bar.className = "step-bar";
      el.append(body, bar);
      stepsEl.appendChild(el);
      dots(i);
      let opened = false;
      const stepCtx = {
        sims: ctx.sims, cleanups: ctx.cleanups,
        itemId: `${lesson.id}:${i}`,
        nextType: lesson.steps[i + 1] && lesson.steps[i + 1].type,
        prevStep: lesson.steps[i - 1],
        prevEl: stepsEl.querySelector(`[data-step="${i - 1}"]`),
        done() {
          if (opened) return;
          opened = true;
          bar.innerHTML = "";
          if (i + 1 < lesson.steps.length) {
            const b = document.createElement("button");
            b.type = "button"; b.className = "btn btn-primary"; b.textContent = "המשך ←";
            b.addEventListener("click", () => { bar.innerHTML = ""; reached = Math.max(reached, i + 1); PHYS.mastery.setLesson(lesson.id, { step: reached }); addStep(i + 1, true); });
            bar.appendChild(b);
            if (i < reached) bar.innerHTML = ""; // already moved past this step (resume)
          } else finish();
        },
        allowSkip(onSkip) {
          if (opened || bar.querySelector("[data-skip]")) return;
          const s = document.createElement("button");
          s.type = "button"; s.className = "btn btn-sm"; s.dataset.skip = "1";
          s.textContent = "דלגו בינתיים (נחזור לזה בתרגול)";
          s.addEventListener("click", () => { onSkip(); stepCtx.done(); });
          bar.appendChild(s);
        }
      };
      STEP[step.type](body, step, stepCtx);
      PHYS.renderMath(body);
      if (scroll) setTimeout(() => el.scrollIntoView({ behavior: "smooth", block: "start" }), 30);
    }

    function finish() {
      PHYS.mastery.setLesson(lesson.id, { step: lesson.steps.length - 1, done: true });
      dots(lesson.steps.length);
      const end = root.querySelector(".lesson-end");
      end.hidden = false;
      const skillRows = lesson.skills.map((id) => {
        const s = PHYS.skills.find((x) => x.id === id), m = PHYS.mastery.skill(id);
        return `<li>${s.name}: <strong>${m.value === null ? "צריך עוד קצת תרגול כדי למדוד" : Math.round(m.value * 100) + "%"}</strong></li>`;
      }).join("");
      end.innerHTML = `<div class="card lesson-finish">
        <h3>🎉 סיימתם את השיעור!</h3>
        <p><strong>מה למדנו:</strong> ${lesson.takeaway}</p>
        <ul>${skillRows}</ul>
        <div class="btn-row">
          ${next ? `<a class="btn btn-primary" href="#${lesson.module}/${next.id}">השיעור הבא: ${next.title} ←</a>` : `<a class="btn btn-primary" href="#${lesson.module}" data-jump="practice">לתרגול של המודול ←</a>`}
          <a class="btn" href="#${lesson.module}">לרשימת השיעורים</a>
        </div></div>`;
      PHYS.renderMath(end);
    }

    for (let i = 0; i <= reached; i++) addStep(i, false);
    if (progress.done) finish();
    return {
      destroy() { ctx.sims.forEach((s) => s.destroy && s.destroy()); ctx.cleanups.forEach((f) => f()); },
      redraw() { ctx.sims.forEach((s) => s.redraw && s.redraw()); }
    };
  };
})();

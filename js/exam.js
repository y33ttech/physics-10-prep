/* ============================================================
   Exam mode: no hints, no feedback until you submit.
   #exam              setup + open exam + history
   #exam/run          the exam (full screen, optional timer)
   #exam/report-<n>   the report of history entry n (0 = newest)
   Stored in localStorage "phys10-exam-v1":
     { current: { config, seed, items:[{id,seed}], answers:[], flags:[], startedAt, deadline|null },
       history: [{ at, config, items, answers, grade, used, auto, recorded }] }
   Only ids, seeds and answers are stored – questions are rebuilt
   from the bank, so an exam survives page reloads.
   ============================================================ */
window.PHYS = window.PHYS || {};

(function () {
  const KEY = "phys10-exam-v1";
  const I = (n) => PHYS.icon(n);
  const letters = ["א", "ב", "ג", "ד", "ה"];
  const pct = (v) => Math.round(v * 100) + "%";

  function load() {
    let d;
    try { d = JSON.parse(localStorage.getItem(KEY)); } catch (e) {}
    d = d && typeof d === "object" ? d : {};
    d.history = Array.isArray(d.history) ? d.history : [];
    // drop an open exam whose questions no longer exist
    if (d.current && !d.current.items.every((it) => PHYS.questions.some((q) => q.id === it.id))) d.current = null;
    return d;
  }
  function save(d) { try { localStorage.setItem(KEY, JSON.stringify(d)); } catch (e) {} }
  PHYS.examStore = { load, save, clear() { try { localStorage.removeItem(KEY); } catch (e) {} } };

  const fmtClock = (ms) => {
    const s = Math.max(0, Math.round(ms / 1000));
    return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
  };
  const scopeName = (cfg) => cfg.modules.length === PHYS.modules.length ? "כל החומר"
    : cfg.modules.map((id) => PHYS.modules.find((m) => m.id === id).short).join(" + ");
  const isAnswered = (q, a) => {
    if (q.type === "multi") return Array.isArray(a) && a.some((x) => x !== null && x !== undefined && String(x).trim() !== "");
    if (q.type === "vector") return !!a;
    return a !== null && a !== undefined && String(a).trim() !== "";
  };

  /* ---------- in-page dialog (no window.confirm) ---------- */
  function dialog(root, html, buttons) {
    return new Promise((resolve) => {
      const wrap = document.createElement("div");
      wrap.className = "exam-dialog-backdrop";
      wrap.innerHTML = `<div class="exam-dialog" role="dialog" aria-modal="true">${html}
        <div class="btn-row">${buttons.map((b, i) => `<button type="button" class="btn ${b.primary ? "btn-primary" : ""}" data-i="${i}">${b.label}</button>`).join("")}</div></div>`;
      root.appendChild(wrap);
      wrap.querySelector(".btn-primary, .btn").focus();
      wrap.addEventListener("click", (e) => {
        const b = e.target.closest("[data-i]");
        if (!b) return;
        wrap.remove();
        resolve(buttons[+b.dataset.i].value);
      });
    });
  }

  /* ---------- setup ---------- */
  PHYS.renderExamHome = function (root) {
    const d = load();
    const cur = d.current;
    let open = "";
    if (cur) {
      const qs = cur.items.map(PHYS.examQuestion);
      const done = qs.filter((q, i) => isAnswered(q, cur.answers[i])).length;
      const left = cur.deadline ? cur.deadline - Date.now() : null;
      open = `<section class="panel exam-open">
        <div class="panel-head"><h3>${I("pencil")} יש לכם מבחן פתוח</h3><span class="muted">${scopeName(cur.config)} · ${PHYS.examLengths[cur.config.length].label}</span></div>
        <p>ענית על <strong>${done} מתוך ${qs.length}</strong> שאלות.${left !== null ? ` נשארו <strong class="ltr">${fmtClock(left)}</strong> דקות.` : ""}</p>
        <div class="btn-row"><a class="btn btn-primary" href="#exam/run">להמשיך את המבחן ${I("arrow-left")}</a><button type="button" class="btn btn-ghost" data-act="discard">לבטל את המבחן</button></div>
      </section>`;
    }
    const hist = d.history.length ? `<section class="home-section">
        <div class="section-head"><h2>${I("chart")} מבחנים קודמים</h2></div>
        <ol class="exam-history">${d.history.map((h, i) => `<li><a href="#exam/report-${i}">
          <span class="h-score ${h.grade.pct >= 0.8 ? "good" : h.grade.pct >= 0.55 ? "ok" : "weak"}">${pct(h.grade.pct)}</span>
          <span class="h-info"><strong>${scopeName(h.config)}</strong><span>${new Date(h.at).toLocaleDateString("he-IL")} · ${h.grade.points}/${h.grade.max} נקודות${h.auto ? " · הוגש בסוף הזמן" : ""}</span></span>
          ${I("arrow-left")}</a></li>`).join("")}</ol>
      </section>` : "";

    root.innerHTML = `
      <header class="exam-hero">
        <div class="eyebrow">מצב מבחן</div>
        <h1>מבחן – <span class="marker">בלי עזרה</span></h1>
        <p>שאלות מעורבות, כמו בבחינה אמיתית. אין רמזים ואין משוב עד ההגשה – רק דף הנוסחאות. כל סעיף שווה נקודה, אז גם פתרון חלקי מקבל ניקוד. בסוף תקבלו דוח: מה נכון, מה לא ולמה, ומה כדאי לתרגל.</p>
      </header>
      ${open}
      <section class="panel exam-setup">
        <h3>${I("flag")} מבחן חדש</h3>
        <div class="setup-row">
          <div class="setup-label">על מה?</div>
          <div class="chips" role="group" aria-label="פרקים">${PHYS.modules.map((m) => `<button type="button" class="chip" data-mod="${m.id}" aria-pressed="true"><span class="chip-sym" style="color:${m.color}">${m.num}</span><span class="chip-name">${m.short}</span></button>`).join("")}</div>
        </div>
        <div class="setup-row">
          <div class="setup-label">אורך</div>
          <div class="seg" role="group" aria-label="אורך">${Object.entries(PHYS.examLengths).map(([k, v], i) => `<button type="button" data-len="${k}" aria-pressed="${i === 0}">${v.label} · ${v.items} שאלות</button>`).join("")}</div>
        </div>
        <div class="setup-row">
          <div class="setup-label">זמן</div>
          <label class="toggle"><input type="checkbox" data-timed checked> עם שעון (<span data-minutes></span> דקות) – בסוף הזמן המבחן מוגש אוטומטית</label>
        </div>
        <div class="btn-row"><button type="button" class="btn btn-primary btn-lg" data-act="start">${I("play")} להתחיל מבחן</button></div>
        <p class="muted small" data-warn hidden></p>
      </section>
      ${hist}`;

    const cfg = { modules: PHYS.modules.map((m) => m.id), length: "short", timed: true };
    const sync = () => {
      root.querySelector("[data-minutes]").textContent = PHYS.examLengths[cfg.length].minutes;
      root.querySelectorAll("[data-mod]").forEach((b) => b.setAttribute("aria-pressed", String(cfg.modules.includes(b.dataset.mod))));
      root.querySelectorAll("[data-len]").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.len === cfg.length)));
      const warn = root.querySelector("[data-warn]");
      warn.hidden = cfg.modules.length > 0;
      warn.textContent = "בחרו לפחות פרק אחד.";
      root.querySelector('[data-act="start"]').disabled = cfg.modules.length === 0;
    };
    root.querySelectorAll("[data-mod]").forEach((b) => b.addEventListener("click", () => {
      const id = b.dataset.mod;
      cfg.modules = cfg.modules.includes(id) ? cfg.modules.filter((x) => x !== id) : PHYS.modules.map((m) => m.id).filter((x) => x === id || cfg.modules.includes(x));
      sync();
    }));
    root.querySelectorAll("[data-len]").forEach((b) => b.addEventListener("click", () => { cfg.length = b.dataset.len; sync(); }));
    root.querySelector("[data-timed]").addEventListener("change", (e) => { cfg.timed = e.target.checked; });
    root.querySelector('[data-act="start"]').addEventListener("click", async () => {
      const d2 = load();
      if (d2.current) {
        const ok = await dialog(root, `<h3>להחליף את המבחן הפתוח?</h3><p>המבחן הפתוח יימחק בלי ציון.</p>`, [{ label: "כן, מבחן חדש", value: true, primary: true }, { label: "ביטול", value: false }]);
        if (!ok) return;
      }
      const seed = 1 + Math.floor(Math.random() * 1e9);
      const items = PHYS.buildExam(cfg, seed);
      const now = Date.now();
      d2.current = { config: { ...cfg }, seed, items, answers: items.map(() => null), flags: items.map(() => false), startedAt: now,
        deadline: cfg.timed ? now + PHYS.examLengths[cfg.length].minutes * 60000 : null };
      save(d2);
      location.hash = "#exam/run";
    });
    const discard = root.querySelector('[data-act="discard"]');
    if (discard) discard.addEventListener("click", async () => {
      const ok = await dialog(root, `<h3>לבטל את המבחן הפתוח?</h3><p>התשובות לא יישמרו ולא יקבלו ציון.</p>`, [{ label: "כן, לבטל", value: true, primary: true }, { label: "חזרה", value: false }]);
      if (!ok) return;
      const d3 = load(); d3.current = null; save(d3); PHYS.renderExamHome(root);
    });
    sync();
    PHYS.renderMath(root);
    return {};
  };

  /* ---------- grading + recording (once) ---------- */
  function submit(d, auto) {
    const cur = d.current;
    const grade = PHYS.gradeExam(cur.items, cur.answers);
    const entry = { at: Date.now(), config: cur.config, items: cur.items, answers: cur.answers, grade,
      used: Math.min(Date.now(), cur.deadline || Infinity) - cur.startedAt, auto: !!auto, recorded: false };
    // Exam answers are independent evidence: record each answered part once, by its own id
    cur.items.forEach((it, i) => {
      const q = PHYS.examQuestion(it);
      grade.items[i].parts.forEach((p, k) => {
        if (p.blank) return;
        const id = q.type === "multi" ? `${q.id}#${k}` : q.id;
        PHYS.mastery.record(id, p.skill, { correct: p.ok });
      });
    });
    entry.recorded = true;
    d.history.unshift(entry);
    d.history = d.history.slice(0, 12);
    d.current = null;
    save(d);
    location.hash = "#exam/report-0";
  }

  /* ---------- one exam question (inputs only) ---------- */
  function renderItem(holder, q, answer, onAnswer, cleanups) {
    const pFig = !q.figure && window.PHYS_FIGURES ? window.PHYS_FIGURES.question(q) : "";
    holder.innerHTML = `<div class="q-prompt">${q.prompt}</div>${q.figure ? '<div class="q-figure"></div>' : (pFig ? `<div class="ex-figure">${pFig}</div>` : "")}<div class="exam-answer"></div>`;
    const box = holder.querySelector(".exam-answer");
    if (q.figure) cleanups.push(PHYS.mountFigure(holder.querySelector(".q-figure"), q.figure).destroy);
    const numInput = (val, unit, label) => `<div class="q-answer">${label ? `<div class="part-prompt">${label}</div>` : ""}
        <input class="num-input" type="text" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" dir="ltr" placeholder="?" value="${val == null ? "" : String(val).replace(/"/g, "")}">
        ${unit ? `<span class="unit">${unit}</span>` : ""}</div>`;
    if (q.type === "mcq") {
      box.innerHTML = `<div class="mcq">${q.options.map((o, i) => `<button type="button" data-opt="${i}" aria-pressed="${answer === i}" class="${answer === i ? "sel-pending" : ""}"><span class="opt-letter">${letters[i]}.</span><span>${o}</span></button>`).join("")}</div>`;
      box.querySelectorAll("[data-opt]").forEach((b) => b.addEventListener("click", () => {
        const i = +b.dataset.opt, now = answer === i ? null : i;
        answer = now;
        box.querySelectorAll("[data-opt]").forEach((x) => { const on = +x.dataset.opt === now; x.classList.toggle("sel-pending", on); x.setAttribute("aria-pressed", String(on)); });
        onAnswer(now);
      }));
    } else if (q.type === "multi") {
      const vals = Array.isArray(answer) ? answer.slice() : q.parts.map(() => null);
      box.innerHTML = q.parts.map((p, i) => `<div class="q-part" data-part="${i}">${numInput(vals[i], p.unit, p.prompt)}</div>`).join("");
      box.querySelectorAll("[data-part]").forEach((el) => el.querySelector("input").addEventListener("input", (e) => { vals[+el.dataset.part] = e.target.value; onAnswer(vals.slice()); }));
    } else if (q.type === "vector") {
      const pad = document.createElement("div");
      box.appendChild(pad);
      const vp = PHYS.mountVectorPad(pad, q, () => onAnswer(vp.value()), answer || null);
      cleanups.push(vp.destroy);
      const note = document.createElement("p");
      note.className = "muted small";
      note.textContent = answer ? "" : "גררו את החץ הירוק או הקלידו רכיבים – עד אז השאלה נחשבת לא נענתה.";
      pad.appendChild(note);
    } else {
      box.innerHTML = numInput(answer, q.unit);
      box.querySelector("input").addEventListener("input", (e) => onAnswer(e.target.value));
    }
    PHYS.renderMath(holder);
  }

  /* ---------- the exam ---------- */
  PHYS.renderExamRun = function (root) {
    const d = load();
    if (!d.current) { location.hash = "#exam"; return {}; }
    const cur = d.current;
    // time is up while the page was closed → grade now
    if (cur.deadline && Date.now() >= cur.deadline) { submit(d, true); return {}; }
    const qs = cur.items.map(PHYS.examQuestion);
    const n = qs.length;
    let i = Math.min(cur.pos || 0, n - 1);
    let cleanups = [];

    root.innerHTML = `
      <div class="workspace exam-run">
        <header class="ws-bar">
          <a class="ws-exit" href="#exam" aria-label="יציאה (המבחן נשמר)">${I("close")}</a>
          <div class="ws-title"><span class="ws-kicker">מבחן · ${scopeName(cur.config)}</span><strong>שאלה <span data-pos></span> מתוך ${n}</strong></div>
          ${cur.deadline ? `<div class="exam-clock" data-clock aria-live="off">${I("reset")} <span class="ltr" data-time></span></div>` : `<div></div>`}
          <div class="exam-tools">
            <button type="button" class="ws-tool" data-open-formulas aria-label="דף נוסחאות">${I("sigma")}<span>נוסחאות</span></button>
            <button type="button" class="btn btn-primary" data-act="submit">${I("check")} הגשה</button>
          </div>
        </header>
        <div class="exam-body">
          <nav class="exam-nav" aria-label="שאלות">${qs.map((q, k) => `<button type="button" class="qnav" data-go="${k}">${k + 1}</button>`).join("")}</nav>
          <section class="exam-q">
            <div class="exam-q-head">
              <span class="tag" data-pts></span>
              <button type="button" class="btn btn-sm btn-ghost" data-act="flag">${I("flag")} <span>סימון לחזרה</span></button>
            </div>
            <div class="exam-q-body"></div>
            <nav class="ws-nav">
              <button type="button" class="btn btn-ghost" data-act="prev">${I("arrow-right")} הקודמת</button>
              <span class="ws-count" data-count></span>
              <button type="button" class="btn" data-act="next">הבאה ${I("arrow-left")}</button>
            </nav>
          </section>
        </div>
      </div>`;

    const body = root.querySelector(".exam-q-body");
    const persist = () => { cur.pos = i; save(d); };
    function refresh() {
      root.querySelector("[data-pos]").textContent = i + 1;
      root.querySelector("[data-count]").textContent = `${qs.filter((q, k) => isAnswered(q, cur.answers[k])).length} / ${n} נענו`;
      root.querySelectorAll("[data-go]").forEach((b) => {
        const k = +b.dataset.go;
        b.className = "qnav" + (k === i ? " now" : "") + (isAnswered(qs[k], cur.answers[k]) ? " answered" : "") + (cur.flags[k] ? " flagged" : "");
        b.setAttribute("aria-label", `שאלה ${k + 1}${isAnswered(qs[k], cur.answers[k]) ? ", נענתה" : ""}${cur.flags[k] ? ", מסומנת" : ""}`);
      });
      const fl = root.querySelector('[data-act="flag"]');
      fl.classList.toggle("is-flagged", !!cur.flags[i]);
      fl.querySelector("span").textContent = cur.flags[i] ? "מסומנת לחזרה" : "סימון לחזרה";
      root.querySelector('[data-act="prev"]').disabled = i === 0;
      root.querySelector('[data-act="next"]').disabled = i === n - 1;
      const parts = PHYS.examParts(qs[i]).length;
      root.querySelector("[data-pts]").textContent = parts === 1 ? "נקודה אחת" : `${parts} נקודות (סעיף = נקודה)`;
    }
    function show(k) {
      cleanups.forEach((f) => f()); cleanups = [];
      i = k;
      renderItem(body, qs[i], cur.answers[i], (val) => { cur.answers[i] = val; persist(); refresh(); }, cleanups);
      persist(); refresh();
      body.parentElement.scrollTop = 0;
      if (window.matchMedia("(max-width: 960px)").matches) window.scrollTo(0, 0);
    }

    root.querySelectorAll("[data-go]").forEach((b) => b.addEventListener("click", () => show(+b.dataset.go)));
    root.querySelector('[data-act="prev"]').addEventListener("click", () => i > 0 && show(i - 1));
    root.querySelector('[data-act="next"]').addEventListener("click", () => i < n - 1 && show(i + 1));
    root.querySelector('[data-act="flag"]').addEventListener("click", () => { cur.flags[i] = !cur.flags[i]; persist(); refresh(); });
    root.querySelector('[data-act="submit"]').addEventListener("click", async () => {
      const missing = qs.map((q, k) => (isAnswered(q, cur.answers[k]) ? null : k + 1)).filter(Boolean);
      const flagged = cur.flags.map((f, k) => (f ? k + 1 : null)).filter(Boolean);
      const ok = await dialog(root, `<h3>להגיש את המבחן?</h3>
        ${missing.length ? `<p>${I("warn")} שאלות שלא נענו: <strong>${missing.join(", ")}</strong>. הן יקבלו 0.</p>` : `<p>ענית על כל השאלות.</p>`}
        ${flagged.length ? `<p>סימנת לחזרה: <strong>${flagged.join(", ")}</strong>.</p>` : ""}
        <p class="muted">אחרי ההגשה אי אפשר לשנות תשובות.</p>`,
        [{ label: "להגיש", value: true, primary: true }, { label: "לחזור למבחן", value: false }]);
      if (ok) submit(load(), false);
    });

    let timer = null;
    if (cur.deadline) {
      const tick = () => {
        const left = cur.deadline - Date.now();
        const el = root.querySelector("[data-time]");
        if (el) el.textContent = fmtClock(left);
        root.querySelector("[data-clock]")?.classList.toggle("low", left < 3 * 60000);
        if (left <= 0) { clearInterval(timer); submit(load(), true); }
      };
      tick();
      timer = setInterval(tick, 1000);
    }
    show(i);
    return { destroy() { clearInterval(timer); cleanups.forEach((f) => f()); } };
  };

  /* ---------- the report ---------- */
  PHYS.renderExamReport = function (root, idx) {
    const d = load();
    const h = d.history[idx];
    if (!h) { location.hash = "#exam"; return {}; }
    const g = h.grade;
    const qs = h.items.map(PHYS.examQuestion);
    const ansText = (q, p, given) => {
      if (given === null || given === undefined) return `<em class="muted">לא נענתה</em>`;
      if (q.type === "mcq") return `${letters[given]}. ${q.options[given]}`;
      if (q.type === "vector") return `<span class="ltr">(${PHYS.fmtNum(given.x)}, ${PHYS.fmtNum(given.y)})</span>`;
      return `<span class="ltr">${String(given).replace(/</g, "&lt;")} ${p.unit || ""}</span>`;
    };
    const keyText = (q, p) => {
      if (q.type === "mcq") return `${letters[q.correctIndex]}. ${q.options[q.correctIndex]}`;
      if (q.type === "vector") return `<span class="ltr">(${p.expected.x}, ${p.expected.y})</span>`;
      return `<span class="ltr">${PHYS.fmtNum(Math.round(p.expected * 100) / 100)} ${p.unit || ""}</span>`;
    };
    const skills = Object.entries(g.bySkill).map(([id, s]) => ({ s: PHYS.skills.find((x) => x.id === id), ...s, v: s.points / s.max }))
      .sort((a, b) => a.v - b.v);
    const weak = skills.filter((x) => x.v < 0.7);

    root.innerHTML = `
      <header class="exam-report-head">
        <div class="score-ring ${g.pct >= 0.8 ? "good" : g.pct >= 0.55 ? "ok" : "weak"}"><span>${pct(g.pct)}</span></div>
        <div>
          <div class="eyebrow">דוח מבחן · ${scopeName(h.config)} · ${new Date(h.at).toLocaleString("he-IL", { dateStyle: "short", timeStyle: "short" })}</div>
          <h1>${g.pct >= 0.85 ? "מצוין!" : g.pct >= 0.7 ? "עבודה טובה" : g.pct >= 0.5 ? "בדרך הנכונה" : "יש על מה לעבוד"}</h1>
          <p>${g.points} מתוך ${g.max} נקודות · זמן: <span class="ltr">${fmtClock(h.used)}</span> דקות${h.auto ? " · הוגש אוטומטית בסוף הזמן" : ""}</p>
          <div class="btn-row"><a class="btn btn-primary" href="#exam">${I("play")} מבחן נוסף</a><a class="btn btn-ghost" href="#home">לדף הבית</a></div>
        </div>
      </header>

      <section class="home-section">
        <div class="section-head"><h2>${I("chart")} לפי נושא</h2><p>${weak.length ? "הנושאים בראש הרשימה הם הכי כדאי לתרגל עכשיו." : "שליטה טובה בכל הנושאים שנבדקו."}</p></div>
        <div class="panel exam-skills">${skills.map((x) => `<a class="skill-row skill-${x.v >= 0.8 ? "good" : x.v >= 0.6 ? "ok" : "weak"}" href="#${x.s.module}/practice-${x.s.id}">
            <span class="skill-name">${x.s.name}</span><span class="skill-bar"><i style="width:${Math.round(x.v * 100)}%"></i></span><span class="skill-val">${x.points}/${x.max}</span></a>`).join("")}
        </div>
      </section>

      <section class="home-section">
        <div class="section-head"><h2>${I("list")} השאלות</h2><p>לכל טעות – מה כנראה קרה, והפתרון המלא.</p></div>
        <div class="exam-review">${qs.map((q, k) => {
          const gi = g.items[k];
          const state = gi.points === gi.max ? "full" : gi.points > 0 ? "partial" : "zero";
          return `<details class="review-item state-${state}" ${state !== "full" ? "open" : ""}>
            <summary><span class="ri-num">${k + 1}</span><span class="ri-title">${q.prompt.replace(/<[^>]+>/g, "").slice(0, 90)}${q.prompt.length > 90 ? "…" : ""}</span><span class="ri-pts">${gi.points}/${gi.max}</span></summary>
            <div class="ri-body">
              <div class="q-prompt">${q.prompt}</div>
              ${gi.parts.map((p, j) => `<div class="ri-part ${p.ok ? "ok" : "no"}">
                ${q.type === "multi" ? `<div class="part-prompt">${q.parts[j].prompt}</div>` : ""}
                <div class="ri-row"><span class="ri-k">התשובה שלכם</span><span>${ansText(q, p, p.given)} ${p.ok ? `<span class="ri-mark ok">${I("check")}</span>` : `<span class="ri-mark no">${I("close")}</span>`}</span></div>
                ${p.ok ? "" : `<div class="ri-row"><span class="ri-k">התשובה הנכונה</span><span>${keyText(q, p)}</span></div>`}
                ${p.msg ? `<div class="ri-why">${I("bulb")} <span>${p.msg}</span></div>` : ""}
              </div>`).join("")}
              <details class="ri-solution"><summary>${I("book")} פתרון מלא</summary><ol>${q.solutionSteps.map((s) => `<li>${s}</li>`).join("")}</ol></details>
            </div>
          </details>`;
        }).join("")}</div>
      </section>`;
    PHYS.renderMath(root);
    return {};
  };
})();

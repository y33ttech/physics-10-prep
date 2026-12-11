/* ============================================================
   Student Feedback Widget (Tally.so M1AbVk + Area-Aware UI)
   - Live Tally form: https://tally.so/r/M1AbVk
     Includes optional image/file upload & hidden fields:
       page    = exact URL
       subject = מתמטיקה / פיזיקה / דף הבית
       title   = exact Hebrew section / topic / lesson (+ quick intent)
   - Three approachable touchpoints:
       1. Prominent Topbar button (#feedback-top-btn)
       2. Warm, approaching floating pill (#feedback-fab) showing current area
       3. Contextual inline card (#feedback-banner) at bottom of every page
   ============================================================ */
window.PHYS = window.PHYS || {};

(function () {
  const PHYS = window.PHYS;
  const I = () => PHYS.icon;

  const TALLY_FORM_ID = "M1AbVk";

  function plainMath(s) {
    return String(s || "")
      .replace(/\\frac\{([^}]+)\}\{([^}]+)\}/g, "($1)/($2)")
      .replace(/\\text\{([^}]+)\}/g, "$1")
      .replace(/\\times/g, "×").replace(/\\cdot/g, "·")
      .replace(/\\neq/g, "≠").replace(/\\pi/g, "π")
      .replace(/\^\{\\circ\}|\^\\circ/g, "°")
      .replace(/[$\\{}]/g, "")
      .trim();
  }

  function currentContext() {
    const raw = (location.hash || "#home").slice(1);
    const [modId, ...rest] = raw.split("/");
    const sub = rest.join("/");

    if (modId === "math") {
      const grades = (window.MATH_DATA && window.MATH_DATA.grades) || [];
      if (sub.startsWith("topic/")) {
        const tid = sub.slice(6);
        for (const g of grades) {
          const t = g.topics.find((x) => x.id === tid);
          if (t) {
            const clean = plainMath(t.title).split("–")[0].trim();
            return { subject: "מתמטיקה", area: `${g.he} · ${clean}`, shortArea: `${g.he} · ${clean}` };
          }
        }
      }
      const g = grades.find((x) => x.id === sub);
      if (g) return { subject: "מתמטיקה", area: `מתמטיקה · ${g.he}`, shortArea: `מתמטיקה · ${g.he}` };
      return { subject: "מתמטיקה", area: "מתמטיקה · כל הכיתות (א'–י')", shortArea: "מתמטיקה א'–י'" };
    }

    if (modId === "mistakes") {
      const cases = window.MISTAKES_DATA || [];
      const c = sub && cases.find((x) => x.id === sub);
      if (c) {
        const clean = plainMath(c.title);
        return { subject: "מתמטיקה · אתר את הטעות", area: `אתר את הטעות · ${clean}`, shortArea: `אתר את הטעות (${c.gradeLabel})` };
      }
      return { subject: "מתמטיקה · אתר את הטעות", area: "מיני-משחק: אתר את הטעות", shortArea: "אתר את הטעות" };
    }

    if (modId === "trinomial") {
      return { subject: "מתמטיקה · פיצוח טרינום", area: "מיני-משחק: פיצוח טרינום", shortArea: "פיצוח טרינום" };
    }

    if (modId === "slope") {
      return { subject: "מתמטיקה · מציאת שיפועים", area: "מיני-משחק: מציאת שיפועים", shortArea: "מציאת שיפועים" };
    }

    if (modId === "games" && PHYS.gamesHub) {
      return PHYS.gamesHub.contextFor(sub);
    }

    if (modId === "physics") {
      return { subject: "פיזיקה י'", area: "פיזיקה י' · מסך ראשי", shortArea: "פיזיקה י'" };
    }

    if (modId === "exam") {
      return { subject: "פיזיקה י'", area: "פיזיקה י' · מבחן", shortArea: "מבחן בפיזיקה" };
    }

    const m = (PHYS.modules || []).find((x) => x.id === modId);
    if (m) {
      const l = sub && (PHYS.lessons || []).find((x) => x.id === sub && x.module === m.id);
      if (l) return { subject: "פיזיקה י'", area: `פיזיקה י' · ${m.short} · ${l.title}`, shortArea: `${m.short} · ${l.title}` };
      return { subject: "פיזיקה י'", area: `פיזיקה י' · ${m.short}`, shortArea: `פיזיקה · ${m.short}` };
    }

    return { subject: "דף הבית", area: "דף הבית (בגרויות אונליין)", shortArea: "דף הבית" };
  }

  let tallyLoading = null;
  function loadTally() {
    if (window.Tally) return Promise.resolve(window.Tally);
    if (tallyLoading) return tallyLoading;
    tallyLoading = new Promise((resolve, reject) => {
      const s = document.createElement("script");
      s.src = "https://tally.so/widgets/embed.js";
      s.async = true;
      s.onload = () => (window.Tally ? resolve(window.Tally) : reject(new Error("Tally unavailable")));
      s.onerror = () => reject(new Error("Failed to load Tally"));
      document.head.appendChild(s);
    });
    return tallyLoading;
  }

  function openFeedback(intent) {
    const formId = window.BAGRUYOT_TALLY_ID || TALLY_FORM_ID;
    const ctx = currentContext();
    const titlePayload = intent ? `${ctx.area} | ${intent}` : ctx.area;
    const fields = {
      page: location.href,
      subject: ctx.subject,
      title: titlePayload
    };

    loadTally()
      .then((Tally) => {
        Tally.openPopup(formId, {
          layout: "modal",
          width: 500,
          autoClose: 1500,
          hiddenFields: fields
        });
      })
      .catch(() => {
        const qs = new URLSearchParams(fields).toString();
        window.open(`https://tally.so/r/${encodeURIComponent(formId)}?${qs}`, "_blank", "noopener");
      });
  }

  let fabCompact = false;
  function updateContextUI() {
    const ctx = currentContext();
    const fabArea = document.getElementById("fab-area-text");
    if (fabArea) fabArea.textContent = `על: ${ctx.shortArea}`;

    const bannerArea = document.getElementById("fb-banner-area");
    if (bannerArea) bannerArea.textContent = ctx.area;
  }

  function mountBanner() {
    const main = document.getElementById("main");
    if (!main || document.getElementById("feedback-banner")) return;
    const sec = document.createElement("section");
    sec.id = "feedback-banner";
    sec.className = "fb-banner";
    sec.setAttribute("aria-label", "שליחת משוב על העמוד הנוכחי");
    sec.innerHTML = `
      <div class="fb-banner-copy">
        <div class="fb-loc-chip"><span>📍 האזור הנוכחי:</span> <strong id="fb-banner-area"></strong></div>
        <h3>משהו לא ברור כאן? יש רעיון לשיפור או תמונה שתרצו לשלוח?</h3>
        <p>המשוב אנונימי, לוקח פחות מ-30 שניות, ואפשר גם <strong>לצרף תמונה או צילום מסך</strong> – ואנחנו יודעים אוטומטית באיזה עמוד אתם נמצאים!</p>
      </div>
      <div class="fb-banner-actions">
        <button type="button" class="btn btn-primary" data-open-feedback="משוב כללי / צירוף תמונה">${I()("chat")} שליחת משוב או תמונה</button>
        <div class="fb-quick-row">
          <button type="button" class="btn btn-sm" data-open-feedback="אהבתי את העמוד">❤️ אהבתי</button>
          <button type="button" class="btn btn-sm" data-open-feedback="רעיון לפיצ׳ר חדש">💡 רעיון להוספה</button>
          <button type="button" class="btn btn-sm" data-open-feedback="תקלה או טעות + תמונה">🐞 דיווח + 📸 תמונה</button>
        </div>
      </div>`;
    main.appendChild(sec);
  }

  function mountFab() {
    if (document.getElementById("feedback-fab")) return;
    const wrap = document.createElement("div");
    wrap.id = "feedback-fab";
    wrap.className = "feedback-fab-wrap";
    wrap.innerHTML = `
      <button type="button" class="feedback-fab" id="feedback-fab-btn" aria-label="יש לכם משוב, שאלה או תמונה לשלוח?">
        <span class="fab-icon-wrap" aria-hidden="true">${I()("chat")}<i class="fab-dot"></i></span>
        <span class="fab-copy">
          <strong>צריכים משהו? יש לכם משוב!</strong>
          <small id="fab-area-text">שלחו הודעה או תמונה</small>
        </span>
      </button>
      <button type="button" class="fab-min-btn" id="fab-min-btn" title="צמצום/הרחבה" aria-label="צמצום כפתור המשוב">${I()("close")}</button>`;
    document.body.appendChild(wrap);

    wrap.querySelector("#feedback-fab-btn").addEventListener("click", () => openFeedback());
    wrap.querySelector("#fab-min-btn").addEventListener("click", (e) => {
      e.stopPropagation();
      fabCompact = !fabCompact;
      wrap.classList.toggle("is-compact", fabCompact);
    });
  }

  function init() {
    mountBanner();
    mountFab();
    updateContextUI();

    document.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-open-feedback]");
      if (!btn) return;
      e.preventDefault();
      openFeedback(btn.getAttribute("data-open-feedback") || "");
    });

    window.addEventListener("hashchange", () => setTimeout(updateContextUI, 30));
  }

  PHYS.openFeedback = openFeedback;
  PHYS.updateFeedbackContext = updateContextUI;
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();

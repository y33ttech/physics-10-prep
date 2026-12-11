/* ============================================================
   Student Feedback Widget (Tally.so popup + built-in fallback)
   To activate your Tally form:
     1. Create a free form at https://tally.so with a Hidden Field
        named "page" (and optionally "title").
     2. Copy your 6-char form ID from the Tally URL (e.g. tally.so/r/XXXXXX)
        and paste it into TALLY_FORM_ID below.
   Using Tally.openPopup() preserves the SPA hash route (#math/...)
   and automatically sends the exact current page URL + auto-closes
   1000ms after submission.
   ============================================================ */
window.PHYS = window.PHYS || {};

(function () {
  const PHYS = window.PHYS;
  const I = () => PHYS.icon;

  // Live Tally form ID for bagruyot.online (https://tally.so/r/M1AbVk)
  const TALLY_FORM_ID = "M1AbVk";
  const GITHUB_ISSUES_URL = "https://github.com/y33ttech/physics-10-prep/issues/new";

  function currentSubject() {
    const h = (location.hash || "#home").slice(1).split("/")[0];
    if (h === "math" || h === "mistakes" || h === "trinomial") return "מתמטיקה";
    if (h === "physics" || h === "vectors" || h === "velocity" || h === "acceleration" || h === "exam") return "פיזיקה";
    return "דף הבית";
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

  function openFallbackModal() {
    const old = document.getElementById("fb-modal-backdrop");
    if (old) old.remove();

    const pageUrl = location.href;
    const pageTitle = document.title;
    const wrap = document.createElement("div");
    wrap.className = "exam-dialog-backdrop";
    wrap.id = "fb-modal-backdrop";
    wrap.innerHTML = `
      <div class="exam-dialog fb-dialog" role="dialog" aria-modal="true" aria-labelledby="fb-title">
        <div class="fb-head">
          <h3 id="fb-title">${I()("chat")} משוב ובקשות לאתר</h3>
          <button type="button" class="icon-btn" id="fb-close" aria-label="סגירה">${I()("close")}</button>
        </div>
        <p class="muted small" style="margin:0 0 12px">אהבתם משהו? מצאתם טעות או באג? רוצים שנוסיף נושא או תרגיל חדש? ספרו לנו!</p>
        <form id="fb-form" class="fb-form">
          <div class="fb-moods" role="radiogroup" aria-label="סוג המשוב">
            <label class="fb-mood"><input type="radio" name="kind" value="אהבתי!" checked><span>👍 אהבתי</span></label>
            <label class="fb-mood"><input type="radio" name="kind" value="משהו לא ברור / באג"><span>👎 לא עבד / מבלבל</span></label>
            <label class="fb-mood"><input type="radio" name="kind" value="רעיון להוספה"><span>💡 רעיון להוספה</span></label>
          </div>
          <textarea id="fb-msg" rows="4" placeholder="כתבו כאן מה דעתכם או מה תרצו שנוסיף..." required></textarea>
          <div class="fb-page-tag small muted">עמוד נוכחי: <span class="ltr">${location.hash || "#home"}</span></div>
          <div class="btn-row" style="justify-content:flex-end">
            <button type="button" class="btn btn-sm btn-ghost" id="fb-cancel">ביטול</button>
            <button type="submit" class="btn btn-primary btn-sm">${I()("check")} שליחת משוב</button>
          </div>
        </form>
      </div>`;

    document.body.appendChild(wrap);
    const close = () => wrap.remove();
    wrap.addEventListener("click", (e) => { if (e.target === wrap) close(); });
    wrap.querySelector("#fb-close").addEventListener("click", close);
    wrap.querySelector("#fb-cancel").addEventListener("click", close);
    const onEsc = (e) => { if (e.key === "Escape") { close(); document.removeEventListener("keydown", onEsc); } };
    document.addEventListener("keydown", onEsc);
    wrap.querySelector("#fb-msg").focus();

    wrap.querySelector("#fb-form").addEventListener("submit", (e) => {
      e.preventDefault();
      const kind = wrap.querySelector('input[name="kind"]:checked').value;
      const msg = wrap.querySelector("#fb-msg").value.trim();
      if (!msg) return;
      const title = `[משוב] ${kind} (${location.hash || "#home"})`;
      const body = `**סוג משוב:** ${kind}\n**עמוד:** ${pageUrl}\n**כותרת:** ${pageTitle}\n\n**הודעה:**\n${msg}`;
      const url = `${GITHUB_ISSUES_URL}?title=${encodeURIComponent(title)}&body=${encodeURIComponent(body)}`;
      window.open(url, "_blank", "noopener");
      close();
    });
  }

  function openFeedback() {
    const formId = window.BAGRUYOT_TALLY_ID || TALLY_FORM_ID;
    if (!formId) {
      openFallbackModal();
      return;
    }
    loadTally()
      .then((Tally) => {
        Tally.openPopup(formId, {
          layout: "modal",
          width: 480,
          autoClose: 1500,
          hiddenFields: {
            page: location.href,
            subject: currentSubject(),
            title: document.title
          }
        });
      })
      .catch(() => {
        const qs = new URLSearchParams({
          page: location.href,
          subject: currentSubject(),
          title: document.title
        }).toString();
        window.open(`https://tally.so/r/${encodeURIComponent(formId)}?${qs}`, "_blank", "noopener");
      });
  }

  // Mount unobtrusive floating feedback pill + wire any [data-open-feedback] button
  function init() {
    if (!document.getElementById("feedback-fab")) {
      const fab = document.createElement("button");
      fab.type = "button";
      fab.id = "feedback-fab";
      fab.className = "feedback-fab";
      fab.setAttribute("aria-label", "יש לכם משוב? שליחת משוב או בקשה");
      fab.innerHTML = `${I()("chat")}<span>יש לכם משוב?</span>`;
      fab.addEventListener("click", openFeedback);
      document.body.appendChild(fab);
    }
    document.addEventListener("click", (e) => {
      if (e.target.closest("[data-open-feedback]")) {
        e.preventDefault();
        openFeedback();
      }
    });
  }

  PHYS.openFeedback = openFeedback;
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();

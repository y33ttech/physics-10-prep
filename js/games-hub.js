/* ============================================================
   Math Games Arcade Hub (#games & #games/<id>):
   Unifies all 10 interactive Math mini-games across Grades 1–10:
     - derivatives  (כיתה י')      – מרתון נגזרות ומשיקים
     - domains      (כיתות ט'–י')  – צייד תחום ההגדרה + ציר מספרים
     - trinomial    (כיתה ט')      – פיצוח טרינום (#trinomial)
     - slope        (כיתה ח')      – מציאת שיפועים (#slope)
     - geometry     (כיתות ז'–ט')  – אתגר הגיאומטריה ופיתגורס
     - signed       (כיתה ז')      – זירת הסימנים והמאזניים
     - fractions    (כיתות ד'–ו')  – קרב השברים והאחוזים
     - mult         (כיתות ג'–ד')  – שובר מלבנים: כפל וסדר פעולות
     - make10       (כיתות א'–ב')  – קפיצה ל-10 ומבנה עשרוני
     - mistakes     (כיתות ב'–י')  – אתר את הטעות! (#mistakes)
   ============================================================ */
window.PHYS = window.PHYS || {};

(function () {
  const PHYS = window.PHYS;
  const I = () => PHYS.icon;

  const CATALOG = [
    {
      id: "derivatives",
      href: "#games/derivatives",
      stage: "high",
      gradeLabel: "כיתה י'",
      grades: ["g10"],
      icon: "spark",
      color: "var(--bad)",
      badge: "חדש · חדו״א",
      title: "מרתון נגזרות ומשיקים",
      desc: "חזקות ופולינומים, מלכודת הפרמטר $(kx^2)'=2kx$ מהמבחן האמיתי, שיפוע המשיק, שורש, מנה ונקודות קיצון!",
      stats: () => PHYS.derivativesGame ? PHYS.derivativesGame.summary() : { solved: 0, points: 0 }
    },
    {
      id: "domains",
      href: "#games/domains",
      stage: "high",
      gradeLabel: "כיתות ט'–י'",
      grades: ["g9", "g10"],
      icon: "compass",
      color: "var(--vecA)",
      badge: "חדש · ציר מספרים חי",
      title: "צייד תחום ההגדרה",
      desc: "שברים ($\\neq 0$), שורשים ($\\ge 0$), שורש במכנה ($> 0$), פירוק ריבועיות ומלכודת 'כל $x$' – עם ציר מספרים ויזואלי!",
      stats: () => PHYS.domainsGame ? PHYS.domainsGame.summary() : { solved: 0, points: 0 }
    },
    {
      id: "mistakes",
      href: "#mistakes",
      stage: "all",
      gradeLabel: "כיתות ב'–י'",
      grades: ["g2", "g3", "g4", "g6", "g7", "g8", "g9", "g10"],
      icon: "eye",
      color: "var(--bad)",
      badge: "25 תיקים ממבחנים",
      title: "אתר את הטעות!",
      desc: "משחק בלשי על פתרונות אמיתיים ממחברות ומבחנים (כולל 5 תיקים אמיתיים מכיתה י') – תפסו איפה התלמיד נפל!",
      stats: () => {
        const s = PHYS.mistakesGame ? PHYS.mistakesGame.summary() : { solved: 0, total: 25 };
        return { solved: s.solved, total: s.total, points: s.solved * 100 };
      }
    },
    {
      id: "trinomial",
      href: "#trinomial",
      stage: "middle",
      gradeLabel: "כיתה ט'",
      grades: ["g9"],
      icon: "target",
      color: "var(--vel)",
      badge: "אלגברה",
      title: "פיצוח טרינום!",
      desc: "מזהים בראש שני מספרים שסכומם $b$ ומכפלתם $c$ ב-4 רמות (כולל כפל מקוצר וסימנים מנוגדים)!",
      stats: () => PHYS.trinomialGame ? PHYS.trinomialGame.summary() : { solved: 0, points: 0 }
    },
    {
      id: "slope",
      href: "#slope",
      stage: "middle",
      gradeLabel: "כיתה ח'",
      grades: ["g8"],
      icon: "chart",
      color: "var(--acc)",
      badge: "גרפים חיים",
      title: "מציאת שיפועים!",
      desc: "קוראים גרפים חיים, סופרים צעדי $\\Delta x$ ו-$\\Delta y$ (כולל מדרגת רמז!) ומוצאים שיפועים עולים, יורדים ושברים!",
      stats: () => PHYS.slopeGame ? PHYS.slopeGame.summary() : { solved: 0, points: 0 }
    },
    {
      id: "geometry",
      href: "#games/geometry",
      stage: "middle",
      gradeLabel: "כיתות ז'–ט'",
      grades: ["g7", "g8", "g9"],
      icon: "route",
      color: "var(--res)",
      badge: "חדש · שרטוטים",
      title: "אתגר הגיאומטריה ופיתגורס",
      desc: "סכום זוויות במשולש ($180^\\circ$), פיתגורס (יתר מול ניצב!) וזווית היקפית מול מרכזית במעגל עם איורים!",
      stats: () => PHYS.gradeGames ? PHYS.gradeGames.summary("geometry") : { solved: 0, points: 0 }
    },
    {
      id: "signed",
      href: "#games/signed",
      stage: "middle",
      gradeLabel: "כיתה ז'",
      grades: ["g7"],
      icon: "sigma",
      color: "var(--vecB)",
      badge: "חדש · חטיבה",
      title: "זירת הסימנים והמאזניים",
      desc: "מינוס כפול מינוס, $-3^2$ מול $(-3)^2$, מינוס לפני סוגריים ומשוואות מאזניים מאוזנים!",
      stats: () => PHYS.gradeGames ? PHYS.gradeGames.summary("signed") : { solved: 0, points: 0 }
    },
    {
      id: "fractions",
      href: "#games/fractions",
      stage: "elementary",
      gradeLabel: "כיתות ד'–ו'",
      grades: ["g4", "g5", "g6"],
      icon: "flask",
      color: "var(--vecA)",
      badge: "חדש · יסודי",
      title: "קרב השברים והאחוזים",
      desc: "השוואת שברים עם סרגלים ויזואליים, חיבור וחילוק שברים בלי מלכודת המכנה, ואחוזים מהירים!",
      stats: () => PHYS.gradeGames ? PHYS.gradeGames.summary("fractions") : { solved: 0, points: 0 }
    },
    {
      id: "mult",
      href: "#games/mult",
      stage: "elementary",
      gradeLabel: "כיתות ג'–ד'",
      grades: ["g3", "g4"],
      icon: "pencil",
      color: "var(--acc)",
      badge: "חדש · יסודי",
      title: "שובר מלבנים: כפל וסדר פעולות",
      desc: "פיצול מלבנים בחוק הפילוג, מלכודות סדר פעולות חשבון, סימני התחלקות ($3, 9$) ומספרים ראשוניים!",
      stats: () => PHYS.gradeGames ? PHYS.gradeGames.summary("mult") : { solved: 0, points: 0 }
    },
    {
      id: "make10",
      href: "#games/make10",
      stage: "elementary",
      gradeLabel: "כיתות א'–ב'",
      grades: ["g1", "g2"],
      icon: "bulb",
      color: "var(--res)",
      badge: "חדש · יסודי",
      title: "קפיצה ל-10 ומבנה עשרוני",
      desc: "השלמה ל-$10$ עם תבנית נקודות ויזואלית, זוגי ואי-זוגי, נעלמים וערך הספרה במספר!",
      stats: () => PHYS.gradeGames ? PHYS.gradeGames.summary("make10") : { solved: 0, points: 0 }
    }
  ];

  function totalStats() {
    let solved = 0, points = 0;
    for (const g of CATALOG) {
      const s = g.stats();
      solved += s.solved || 0;
      points += s.points || 0;
    }
    return { solved, points, count: CATALOG.length };
  }

  function renderHub(root) {
    const tot = totalStats();
    root.innerHTML = `
      <section class="mistakes-hero">
        <div class="mistakes-hero-copy">
          <div class="eyebrow">אולם משחקי המתמטיקה · כיתות א'–י'</div>
          <h1>לומדים דרך <span class="marker">משחק</span> – בכל כיתה!</h1>
          <p>${tot.count} מיני-משחקים אינטראקטיביים לכל הרמות: מ<strong>קפיצה ל-10</strong> בכיתה א' ועד <strong>מרתון נגזרות</strong> ו<strong>צייד תחום ההגדרה</strong> בתיכון. כל משחק תופס טעויות נפוצות ומסביר למה!</p>
        </div>
        <div class="detective-hud">
          <div class="hud-item"><span>משחקים זמינים</span><strong>${tot.count}</strong></div>
          <div class="hud-item"><span>סה״כ פיצוחים</span><strong>${tot.solved}</strong></div>
          <div class="hud-item"><span>ניקוד מצטבר</span><strong>${tot.points}</strong></div>
        </div>
      </section>

      <div class="math-controls">
        <div class="seg" role="group" aria-label="סינון משחקים לפי שכבה">
          <button type="button" data-gstage="all" aria-pressed="true">כל המשחקים (${tot.count})</button>
          <button type="button" data-gstage="high" aria-pressed="false">תיכון (ט'–י')</button>
          <button type="button" data-gstage="middle" aria-pressed="false">חטיבה (ז'–ט')</button>
          <button type="button" data-gstage="elementary" aria-pressed="false">יסודי (א'–ו')</button>
        </div>
        <a class="btn btn-sm" href="#math">${I()("book")} חזרה לכל הכיתות</a>
      </div>

      <div class="arcade-grid" id="arcade-grid">
        ${CATALOG.map((g) => {
          const s = g.stats();
          const statTxt = s.total ? `${s.solved}/${s.total} תיקים` : `${s.solved} פוצחו`;
          return `<a class="arcade-card" href="${g.href}" data-stage="${g.stage}" style="--mod:${g.color}">
            <div class="arcade-top">
              <span class="arcade-icon">${I()(g.icon)}</span>
              <span class="arcade-badges">
                <span class="tag">${g.gradeLabel}</span>
                <span class="tag tag-accent">${g.badge}</span>
              </span>
            </div>
            <h3>${g.title}</h3>
            <p>${g.desc}</p>
            <div class="arcade-foot">
              <span class="muted small">${statTxt}</span>
              <span class="arcade-go">לשחק עכשיו ${I()("arrow-left")}</span>
            </div>
          </a>`;
        }).join("")}
      </div>
    `;

    PHYS.renderMath(root);

    const cards = [...root.querySelectorAll(".arcade-card")];
    root.querySelectorAll("[data-gstage]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const st = btn.dataset.gstage;
        root.querySelectorAll("[data-gstage]").forEach((x) => x.setAttribute("aria-pressed", String(x === btn)));
        cards.forEach((c) => {
          c.hidden = !(st === "all" || c.dataset.stage === st || c.dataset.stage === "all");
        });
      });
    });
  }

  PHYS.gamesHub = {
    catalog: CATALOG,
    forGrade(gradeId) {
      return CATALOG.filter((g) => g.grades.includes(gradeId));
    },
    render(root, sub) {
      if (sub === "derivatives" && PHYS.derivativesGame) { PHYS.derivativesGame.render(root); return; }
      if (sub === "domains" && PHYS.domainsGame) { PHYS.domainsGame.render(root); return; }
      if (sub && PHYS.gradeGames && PHYS.gradeGames.has(sub)) { PHYS.gradeGames.render(root, sub); return; }
      renderHub(root);
    },
    titleFor(sub) {
      const found = CATALOG.find((g) => g.id === sub);
      return found ? found.title : "אולם משחקי המתמטיקה";
    },
    contextFor(sub) {
      const found = CATALOG.find((g) => g.id === sub);
      if (found) return { subject: `מתמטיקה · ${found.title}`, area: `משחק: ${found.title} (${found.gradeLabel})`, shortArea: found.title };
      return { subject: "מתמטיקה · משחקים", area: "אולם משחקי המתמטיקה (א'–י')", shortArea: "אולם המשחקים" };
    },
    summary: totalStats,
    resetAll() {
      if (PHYS.derivativesGame) PHYS.derivativesGame.reset();
      if (PHYS.domainsGame) PHYS.domainsGame.reset();
      if (PHYS.gradeGames) PHYS.gradeGames.resetAll();
    }
  };
})();

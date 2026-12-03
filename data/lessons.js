/* ============================================================
   Guided lessons: one idea each, in small steps.
   Every challenge has a known `solution` that passes its `check`
   and an `init` that fails it – tools/check-questions.js asserts both.
   Kinematics check() receives the sim state:
     { x0, v0, a, stopAtRest, twoBodies, xB, vB, xAt(t), vAt(t),
       stopTime, stopX, meet:{t,x}|null }
   Vector check() receives { A, B, mode, R }.
   ============================================================ */
window.PHYS = window.PHYS || {};

(function () {
  const R = String.raw;
  const near = (a, b, tol) => a !== null && a !== undefined && Math.abs(a - b) <= tol;
  const f = (n) => String(Math.round(n * 100) / 100).replace("-", "−");

  const eqv = (u, v) => Math.abs(u.x - v.x) < 1e-9 && Math.abs(u.y - v.y) < 1e-9;
  const vstr = (v) => `(${f(v.x)}, ${f(v.y)})`;

  PHYS.lessons = [
    /* ============================ VECTORS ============================ */
    {
      id: "vec-L1", module: "vectors", skills: ["vec-concept"],
      title: "למה צריך כיוון?",
      tagline: "גודל לבד לא מספיק – וההבדל בין דרך להעתק",
      hook: R`דנה ויואב יוצאים מאותה נקודה, וכל אחד הולך $5$ מטרים. <strong>האם הם יגיעו לאותו מקום?</strong>`,
      takeaway: R`וקטור = גודל <strong>וגם</strong> כיוון. הדרך (סכום האורכים) יכולה להיות גדולה מההעתק (החץ מההתחלה לסוף). וקטור הפוך מבטל: $\vec{A}+(-\vec{A})=\vec{0}$.`,
      steps: [
        {
          type: "predict",
          prompt: R`דנה הולכת $3\text{ m}$ מזרחה ואז $4\text{ m}$ צפונה. כמה רחוק היא עכשיו מנקודת ההתחלה?`,
          options: [R`$7\text{ m}$`, R`$5\text{ m}$`, R`$1\text{ m}$`, R`אי אפשר לדעת`],
          correctIndex: 1,
          reveal: R`$5\text{ m}$. היא <em>הלכה</em> $7\text{ m}$ (זו הדרך), אבל <em>התרחקה</em> רק $5\text{ m}$ – זה ההעתק. ההבדל נוצר כי הכיוון השתנה באמצע.`
        },
        {
          type: "sim", sim: "vec", init: { A: { x: 3, y: 0 }, B: { x: 0, y: 4 }, mode: "add" }, lock: ["A", "B", "mode"],
          caption: R`החץ הכחול הוא $3$ מזרחה, הוורוד $4$ צפונה (מוזז לראש של הכחול). <strong>הירוק</strong> הוא ההעתק: מההתחלה ישר לסוף. בטבלה בצד רואים $|\vec{R}|=\sqrt{3^2+4^2}=5$.`
        },
        {
          type: "text", title: "סקלר או וקטור? שאלה אחת מכריעה",
          html: R`<p>שאלו את עצמכם: <strong>האם יש משמעות ל"לאן"?</strong></p>
            <ul>
              <li><strong>סקלר</strong> – רק "כמה": מסה ($50\text{ kg}$), זמן, טמפרטורה, דרך. אין לו כיוון.</li>
              <li><strong>וקטור</strong> – "כמה" ו"לאן": העתק, מהירות, תאוצה, כוח. "$5\text{ m}$" זה לא מספיק – צריך "$5\text{ m}$ צפונה".</li>
            </ul>
            <p>לכן דנה ויואב, שהלכו $5\text{ m}$ כל אחד, יכולים להגיע למקומות שונים לגמרי: הגודל זהה, הכיוון לא.</p>`
        },
        { type: "question", id: "vec-01" },
        {
          type: "challenge", sim: "vec", skill: "vec-concept",
          init: { A: { x: 3, y: 4 }, B: { x: 1, y: 1 }, mode: "add" }, lock: ["A", "mode"],
          goal: R`דנה הלכה לפי $\vec{A}=(3,4)$. גררו את $\vec{B}$ כך שהיא <strong>תחזור בדיוק לנקודת ההתחלה</strong> – כלומר השקול $\vec{R}=\vec{0}$.`,
          hint: R`$\vec{B}$ צריך "לבטל" את $\vec{A}$: אותו אורך, כיוון הפוך.`,
          explain: R`$\vec{B}=-\vec{A}=(-3,-4)$.`,
          solution: { B: { x: -3, y: -4 } },
          check: (s) => eqv(s.R, { x: 0, y: 0 })
            ? { ok: true, msg: R`חזרה הביתה! $\vec{B}=(-3,-4)=-\vec{A}$: אותו גודל, כיוון הפוך.` }
            : { ok: false, msg: R`השקול עכשיו $${vstr(s.R)}$ – עוד לא אפס. ${s.R.x !== 0 ? "תקנו את הרכיב האופקי. " : ""}${s.R.y !== 0 ? "תקנו את הרכיב האנכי." : ""}` }
        },
        { type: "question", id: "vec-02" }
      ]
    },
    {
      id: "vec-L2", module: "vectors", skills: ["vec-add"],
      title: "חיבור: ראש לזנב",
      tagline: "סירה, זרם, ולמה 4 ועוד 3 יוצא 5",
      hook: R`סירה מנסה לחצות נהר ישר קדימה ב-$4\text{ m/s}$, אבל הזרם דוחף אותה הצידה ב-$3\text{ m/s}$. <strong>לאן ובאיזו מהירות היא תנוע באמת?</strong>`,
      takeaway: R`מחברים וקטורים <strong>ראש לזנב</strong>, או לפי רכיבים: $R_x=A_x+B_x$, $R_y=A_y+B_y$. גודל השקול תמיד בין $|A-B|$ ל-$A+B$, לפי הזווית.`,
      steps: [
        {
          type: "predict",
          prompt: R`באיזו מהירות הסירה תנוע ביחס לגדה?`,
          options: [R`$7\text{ m/s}$`, R`$1\text{ m/s}$`, R`$5\text{ m/s}$`, R`$4\text{ m/s}$`],
          correctIndex: 2,
          reveal: R`$5\text{ m/s}$, באלכסון. המנוע והזרם מתחברים <strong>כמו חצים</strong>, לא כמו מספרים: $\sqrt{4^2+3^2}=5$.`
        },
        {
          type: "sim", sim: "vec", init: { A: { x: 0, y: 4 }, B: { x: 3, y: 0 }, mode: "add" }, lock: ["mode"],
          caption: R`לחצו על <strong>"הדגמת ראש-לזנב"</strong>: $\vec{B}$ (הזרם) זז לראש של $\vec{A}$ (המנוע), והשקול נמתח מההתחלה לסוף. סמנו גם "מקבילית" – אותה תוצאה. אחר כך גררו את $\vec{B}$ וראו איך השקול משתנה.`
        },
        {
          type: "text", title: "למה זה עובד?",
          html: R`<p>כל וקטור הוא "הוראת תזוזה". לבצע $\vec{A}$ ואחריו $\vec{B}$ זה כמו לבצע הוראה אחת – $\vec{R}$. בחישוב:</p>
            <div class="f-tex">$$R_x=A_x+B_x,\qquad R_y=A_y+B_y$$</div>
            <p>כל ציר מתחבר <strong>לבד</strong>: מה שזז ימינה-שמאלה לא משפיע על מה שזז למעלה-למטה. רק בסוף מחשבים גודל: $R=\sqrt{R_x^2+R_y^2}$.</p>
            <p>ולכן $|\vec{A}+\vec{B}|$ הוא $A+B$ <em>רק</em> כשהם באותו כיוון.</p>`
        },
        {
          type: "challenge", sim: "vec", skill: "vec-add",
          init: { A: { x: 4, y: 0 }, B: { x: 2, y: 2 }, mode: "add" }, lock: ["A", "mode"],
          goal: R`$\vec{A}=(4,0)$ קבוע. גררו את $\vec{B}$ כך שהשקול יהיה בדיוק $\vec{R}=(1,4)$.`,
          hint: R`$\vec{B}=\vec{R}-\vec{A}$. מה צריך להוסיף ל-$(4,0)$ כדי להגיע ל-$(1,4)$?`,
          explain: R`$\vec{B}=(1-4,\;4-0)=(-3,4)$.`,
          solution: { B: { x: -3, y: 4 } },
          check: (s) => eqv(s.R, { x: 1, y: 4 })
            ? { ok: true, msg: R`בדיוק! $\vec{B}=(-3,4)$, כי $4+(-3)=1$ ו-$0+4=4$.` }
            : { ok: false, msg: R`השקול עכשיו $${vstr(s.R)}$. ${s.R.x === 1 ? "הרכיב האופקי נכון ✓ " : `צריך $R_x=1$, כלומר $B_x=1-4$. `}${s.R.y === 4 ? "הרכיב האנכי נכון ✓" : "צריך $R_y=4$."}` }
        },
        { type: "question", id: "vec-11" },
        { type: "question", id: "vec-07" },
        { type: "question", id: "vec-05" }
      ]
    },
    {
      id: "vec-L3", module: "vectors", skills: ["vec-sub"],
      title: "חיסור: להפוך ולחבר",
      tagline: "מה זה בכלל A פחות B – ואיך לא להתבלבל",
      hook: R`מכונית נסעה צפונה ב-$10\text{ m/s}$, ואחרי סיבוב היא נוסעת מזרחה ב-$10\text{ m/s}$. גודל המהירות לא השתנה – <strong>אז האם המהירות השתנתה?</strong> כדי לענות צריך לחסר וקטורים: $\Delta\vec{v}=\vec{v}_2-\vec{v}_1$.`,
      takeaway: R`$\vec{A}-\vec{B}=\vec{A}+(-\vec{B})$: הופכים את $\vec{B}$ ומחברים. בדיקה מהירה: $\vec{A}-\vec{B}$ הוא החץ <strong>מהראש של $\vec{B}$ אל הראש של $\vec{A}$</strong>.`,
      steps: [
        {
          type: "predict",
          prompt: R`$\vec{A}=(3,0)$ ו-$\vec{B}=(0,2)$. לאן מצביע $\vec{A}-\vec{B}$?`,
          options: [R`ימינה ולמעלה`, R`ימינה ולמטה`, R`שמאלה ולמעלה`, R`שמאלה ולמטה`],
          correctIndex: 1,
          reveal: R`$-\vec{B}=(0,-2)$ מצביע למטה. $\vec{A}+(-\vec{B})=(3,-2)$: ימינה ולמטה.`
        },
        {
          type: "sim", sim: "vec", init: { A: { x: 3, y: 0 }, B: { x: 0, y: 2 }, mode: "sub" }, lock: ["mode"],
          caption: R`הקו המקווקו הוא $-\vec{B}$: אותו אורך, כיוון הפוך. הוא זז לראש של $\vec{A}$, והשקול הוא $\vec{A}-\vec{B}$. גררו את $\vec{B}$ – שימו לב ש-$-\vec{B}$ תמיד הפוך לו.`
        },
        {
          type: "text", title: "למה \"להפוך ולחבר\"?",
          html: R`<p>$\vec{A}-\vec{B}$ עונה על השאלה: <strong>מה צריך להוסיף ל-$\vec{B}$ כדי להגיע ל-$\vec{A}$?</strong> כי $\vec{B}+(\vec{A}-\vec{B})=\vec{A}$.</p>
            <p>ברכיבים זה פשוט: $R_x=A_x-B_x$, $R_y=A_y-B_y$. <strong>זהירות עם מינוס של מינוס:</strong> אם $B_x=-1$ אז $A_x-B_x=A_x+1$.</p>
            <p>ובחזרה למכונית: $\Delta\vec{v}=(10,0)-(0,10)=(10,-10)$, וגודלו $\approx14\text{ m/s}$. המהירות <strong>השתנתה</strong>, למרות שהמד לא זז – כי הכיוון השתנה.</p>`
        },
        {
          type: "challenge", sim: "vec", skill: "vec-sub",
          init: { A: { x: 2, y: 3 }, B: { x: 1, y: 1 }, mode: "sub" }, lock: ["A", "mode"],
          goal: R`$\vec{A}=(2,3)$ קבוע. בחרו $\vec{B}$ כך ש-$\vec{A}-\vec{B}=(5,1)$.`,
          hint: R`אם $\vec{A}-\vec{B}=\vec{R}$, אז $\vec{B}=\vec{A}-\vec{R}$.`,
          explain: R`$\vec{B}=(2-5,\;3-1)=(-3,2)$.`,
          solution: { B: { x: -3, y: 2 } },
          check: (s) => eqv(s.R, { x: 5, y: 1 })
            ? { ok: true, msg: R`נכון! $\vec{B}=(-3,2)$: $2-(-3)=5$ ו-$3-2=1$.` }
            : { ok: false, msg: R`עכשיו $\vec{A}-\vec{B}=${vstr(s.R)}$. ${s.R.x !== 5 ? `כדי ש-$2-B_x=5$, מה צריך להיות $B_x$? ` : "הרכיב האופקי נכון ✓ "}${s.R.y !== 1 ? "בדקו גם את $B_y$." : ""}` }
        },
        { type: "question", id: "vec-12" },
        { type: "question", id: "vec-06" }
      ]
    },
    {
      id: "vec-L4", module: "vectors", skills: ["vec-comp"],
      title: "רכיבים וזוויות",
      tagline: "לפרק כוח אלכסוני לקדימה ולמעלה – ובחזרה",
      hook: R`מושכים מזוודה בידית בכוח של $20\text{ N}$, בזווית $30^\circ$ מעל הרצפה. <strong>כמה מהכוח באמת מושך קדימה?</strong>`,
      takeaway: R`$A_x=A\cos\theta$, $A_y=A\sin\theta$. ובחזרה: $A=\sqrt{A_x^2+A_y^2}$, $\tan\theta=\frac{A_y}{A_x}$ – <strong>ותמיד בודקים רביע</strong> לפי סימני הרכיבים.`,
      steps: [
        {
          type: "predict",
          prompt: R`איזה חלק מ-$20\text{ N}$ מושך את המזוודה קדימה?`,
          options: [R`כל ה-$20\text{ N}$`, R`יותר מ-$10\text{ N}$ אבל פחות מ-$20$`, R`בדיוק $10\text{ N}$`, R`פחות מ-$10\text{ N}$`],
          correctIndex: 1,
          reveal: R`$F_x=20\cos30^\circ\approx17.3\text{ N}$ קדימה. השאר "הולך" למעלה: $F_y=20\sin30^\circ=10\text{ N}$. זווית קטנה ⇐ רוב הכוח קדימה.`
        },
        {
          type: "sim", sim: "angle", init: { L: 20, deg: 30 },
          caption: R`הכוח ($20\text{ N}$, החץ הירוק) הוא היתר של משולש ישר-זווית. הניצב <strong>האופקי</strong> (כחול) הוא החלק שמושך קדימה: $20\cos30^\circ\approx17.3$. הניצב <strong>האנכי</strong> (ורוד) הוא החלק שמרים: $20\sin30^\circ=10$. סובבו את הזווית: ב-$0^\circ$ כל הכוח קדימה, ב-$90^\circ$ כולו למעלה. <strong>למה $\cos$?</strong> כי $\cos\theta$ = הניצב <em>שליד</em> הזווית חלקי היתר – והניצב שליד הזווית הוא בדיוק הרכיב האופקי. ($\sin\theta$ = הניצב <em>שמול</em> הזווית חלקי היתר.)`
        },
        {
          type: "text", title: "פירוק והרכבה",
          html: R`<p>וקטור בגודל $A$ בזווית $\theta$ מציר $x$ החיובי:</p>
            <div class="f-tex">$$A_x=A\cos\theta,\qquad A_y=A\sin\theta$$</div>
            <p>ובחזרה מרכיבים לגודל וזווית: $A=\sqrt{A_x^2+A_y^2}$ ו-$\tan\theta=\frac{A_y}{A_x}$.</p>
            <p><strong>מלכודת הרביע:</strong> המחשבון לא יודע באיזה רביע הווקטור. $(-3,3)$ ו-$(3,-3)$ נותנים שניהם $\tan\theta=-1$! מסתכלים על הסימנים: $x<0,\,y>0$ ⇐ רביע שני ⇐ $\theta=135^\circ$.</p>`
        },
        {
          type: "challenge", sim: "vec", skill: "vec-comp",
          init: { A: { x: 2, y: 2 }, B: { x: 0, y: 0 }, mode: "add" }, lock: ["B", "mode"],
          goal: R`גררו את $\vec{A}$ כך שאורכו יהיה <strong>בדיוק $5$</strong>, ושני הרכיבים שלו <strong>שונים מאפס</strong> (לא על הצירים).`,
          hint: R`חפשו שני מספרים שלמים שסכום הריבועים שלהם $25$.`,
          explain: R`למשל $(3,4)$: $\sqrt{9+16}=5$.`,
          solution: { A: { x: 3, y: 4 } },
          check: (s) => {
            const L = Math.hypot(s.A.x, s.A.y);
            if (s.A.x === 0 || s.A.y === 0) return { ok: false, msg: R`הווקטור על אחד הצירים – צריך ששני הרכיבים יהיו שונים מאפס.` };
            return Math.abs(L - 5) < 1e-9
              ? { ok: true, msg: R`מעולה! $\sqrt{${s.A.x}^2+${s.A.y}^2}=5$.` }
              : { ok: false, msg: R`האורך עכשיו $\approx${f(L)}$. ${L > 5 ? "ארוך מדי." : "קצר מדי."}` };
          }
        },
        { type: "question", id: "vec-08" },
        {
          type: "challenge", sim: "vec", skill: "vec-comp",
          init: { A: { x: 3, y: 4 }, B: { x: 0, y: 0 }, mode: "add" }, lock: ["B", "mode"],
          goal: R`גררו את $\vec{A}$ כך שהזווית שלו (בטבלה, θ) תהיה <strong>$135^\circ$</strong>.`,
          hint: R`$135^\circ$ זה ברביע השני: $x$ שלילי, $y$ חיובי – ובאותו גודל (כי $\tan135^\circ=-1$).`,
          explain: R`למשל $(-3,3)$.`,
          solution: { A: { x: -3, y: 3 } },
          check: (s) => {
            let th = (Math.atan2(s.A.y, s.A.x) * 180) / Math.PI;
            if (th < 0) th += 360;
            if (Math.hypot(s.A.x, s.A.y) === 0) return { ok: false, msg: R`לווקטור אפס אין זווית.` };
            return Math.abs(th - 135) < 0.01
              ? { ok: true, msg: R`$135^\circ$! $|A_x|=|A_y|$ ברביע השני.` }
              : { ok: false, msg: R`הזווית עכשיו $${f(th)}^\circ$. ${s.A.x < 0 && s.A.y > 0 ? "הרביע נכון ✓ עכשיו השוו את גודלי הרכיבים." : "באיזה רביע נמצא $135^\circ$?"}` };
          }
        },
        { type: "question", id: "vec-10" }
      ]
    },

    /* ======================== CONSTANT VELOCITY ======================== */
    {
      id: "cv-L1", module: "velocity", skills: ["cv-motion"],
      title: "אותו צעד בכל שנייה",
      tagline: "מאיפה באה הנוסחה x = x₀ + vt",
      hook: R`מכונית חולפת על פני תמרור ב-$x=10\text{ m}$ ונוסעת במהירות קבועה של $5\text{ m/s}$. <strong>איפה היא תהיה בעוד $4$ שניות</strong> – בלי לחכות ולבדוק?`,
      takeaway: R`$x(t)=x_0+v\,t$: מתחילים ב-$x_0$ ומוסיפים $v$ בכל שנייה. $v$ שלילי ⇐ נוסעים בכיוון השלילי.`,
      steps: [
        {
          type: "predict",
          prompt: R`איפה תהיה המכונית ב-$t=4\text{ s}$?`,
          options: [R`$20\text{ m}$`, R`$30\text{ m}$`, R`$50\text{ m}$`, R`$14\text{ m}$`],
          correctIndex: 1,
          reveal: R`$10+5\cdot4=30\text{ m}$. היא <em>התחילה</em> ב-$10$ ועברה עוד $20$. (התשובה $20$ שוכחת את נקודת ההתחלה.)`
        },
        {
          type: "sim", sim: "kin", mode: "cv", autoPlay: true, init: { x0: 10, v0: 5 }, lock: ["x0", "v0", "twoBodies"],
          caption: R`הנקודות על הכביש מסמנות איפה המכונית הייתה בכל שנייה – <strong>בדיוק $5$ מטרים זו מזו</strong>. בגרף $x(t)$ זה קו ישר שמתחיל ב-$10$ ועולה $5$ בכל שנייה.`
        },
        {
          type: "text", title: "הנוסחה – בלי לשנן",
          html: R`<p>בכל שנייה המכונית מוסיפה $v$ מטרים. אחרי $t$ שניות היא הוסיפה $v\cdot t$. מתחילים מ-$x_0$:</p>
            <div class="f-tex">$$x(t)=x_0+v\,t$$</div>
            <p>אם הגוף נוסע בכיוון <strong>השלילי</strong>, $v$ שלילי ו-$x$ קטן עם הזמן. למשל $x_0=30$, $v=-5$: אחרי $2$ שניות $x=30-10=20$.</p>`
        },
        {
          type: "challenge", sim: "kin", mode: "cv", skill: "cv-motion",
          init: { x0: 30, v0: 5 }, lock: ["x0", "twoBodies"],
          goal: R`המכונית מתחילה ב-$x_0=30\text{ m}$. בחרו מהירות כך שב-$t=10\text{ s}$ היא תהיה <strong>בדיוק ב-$x=-20\text{ m}$</strong>.`,
          hint: R`היא צריכה לזוז $\Delta x=-20-30=-50\text{ m}$ ב-$10$ שניות.`,
          explain: R`$v=\frac{-50}{10}=-5\text{ m/s}$.`,
          solution: { v0: -5 },
          check: (s) => {
            const x = s.xAt(10);
            if (near(x, -20, 0.01)) return { ok: true, msg: R`ב-$t=10\text{ s}$: $30+(${f(s.v0)})\cdot10=-20$ ✓` };
            return { ok: false, msg: R`עם $v=${f(s.v0)}$ המכונית מגיעה ל-$x=${f(x)}\text{ m}$. ${s.v0 > 0 ? "היא צריכה לנסוע <strong>אחורה</strong> – מה הסימן של $v$?" : x > -20 ? "קרוב – צריך מהר יותר." : "עברתם את המטרה – לאט יותר."}` };
          }
        },
        { type: "question", id: "cv-02" },
        { type: "question", id: "cv-05" }
      ]
    },
    {
      id: "cv-L2", module: "velocity", skills: ["cv-units", "cv-disp"],
      title: "יחידות, העתק ודרך",
      tagline: "למה מחלקים ב-3.6, ומה ההבדל בין \"כמה הלכתי\" ל\"כמה התרחקתי\"",
      hook: R`על השלט כתוב $90\text{ km/h}$, אבל בנוסחאות צריך $\text{m/s}$. ורץ שרץ הלוך-חזור $400\text{ m}$ – <strong>כמה הוא התרחק</strong>?`,
      takeaway: R`$\text{km/h}\to\text{m/s}$: מחלקים ב-$3.6$. <strong>העתק</strong> = סוף פחות התחלה (יכול להיות $0$ או שלילי). <strong>דרך</strong> = כל המטרים שנעברו (תמיד חיובית).`,
      steps: [
        {
          type: "predict",
          prompt: R`מה מהיר יותר: $20\text{ m/s}$ או $60\text{ km/h}$?`,
          options: [R`$20\text{ m/s}$`, R`$60\text{ km/h}$`, R`אותו דבר`],
          correctIndex: 0,
          reveal: R`$20\text{ m/s}=20\cdot3.6=72\text{ km/h}$ – מהיר יותר. מטר לשנייה זו יחידה "גדולה": $1\text{ m/s}=3.6\text{ km/h}$.`
        },
        {
          type: "text", title: "מאיפה 3.6?",
          html: R`<p>$1\text{ km/h}$ = $1000$ מטרים ב-$3600$ שניות = $\frac{1000}{3600}=\frac{1}{3.6}\text{ m/s}$.</p>
            <ul>
              <li>$\text{km/h}\to\text{m/s}$: <strong>מחלקים</strong> ב-$3.6$ (המספר קטן).</li>
              <li>$\text{m/s}\to\text{km/h}$: <strong>כופלים</strong> ב-$3.6$.</li>
              <li>וגם הזמן: דקות ⇐ שניות (כפול $60$).</li>
            </ul>
            <p><strong>כלל זהב:</strong> ממירים הכל ל-$\text{m}$, $\text{s}$, $\text{m/s}$ <em>לפני</em> שמציבים.</p>`
        },
        { type: "question", id: "cv-01" },
        { type: "question", id: "cv-06" },
        {
          type: "text", title: "העתק מול דרך",
          html: R`<p>רץ רץ $200\text{ m}$ מזרחה וחוזר $200\text{ m}$ לנקודת ההתחלה.</p>
            <ul>
              <li><strong>הדרך</strong>: $400\text{ m}$ – כל מה שהרגליים עברו.</li>
              <li><strong>ההעתק</strong>: $0$ – הוא בדיוק איפה שהתחיל. $\Delta x=x_2-x_1$ (מקום סופי פחות מקום התחלתי) לא "זוכר" את הדרך.</li>
            </ul>
            <p>וכך גם: <strong>מהירות ממוצעת</strong> = העתק ÷ זמן, <strong>מהירות סקלרית ממוצעת</strong> = דרך ÷ זמן.</p>`
        },
        { type: "question", id: "cv-10" },
        { type: "question", id: "cv-13" }
      ]
    },
    {
      id: "cv-L3", module: "velocity", skills: ["cv-graphs"],
      title: "לקרוא גרף מקום-זמן",
      tagline: "מי מהיר, לאן, ומתי עומדים – מתוך קו אחד",
      hook: R`המורה מראה גרף $x(t)$ ושואלת: מי נוסע מהר יותר? לאיזה כיוון? מתי עומדים? <strong>כל זה כתוב בקו</strong> – צריך רק לדעת לקרוא.`,
      takeaway: R`בגרף $x(t)$: <strong>השיפוע = המהירות</strong>. תלול = מהיר, אופקי = עומד, יורד = כיוון שלילי. שיפוע מחשבים משתי נקודות: $v=\frac{\Delta x}{\Delta t}$.`,
      steps: [
        {
          type: "predict",
          prompt: R`בגרף $x(t)$ של גוף יש קו ישר <strong>יורד</strong>. מה זה אומר?`,
          options: [R`הגוף מאט`, R`הגוף נוסע בכיוון השלילי במהירות קבועה`, R`הגוף עומד`],
          correctIndex: 1,
          reveal: R`קו <strong>ישר</strong> ⇐ מהירות קבועה (אין האטה). קו <strong>יורד</strong> ⇐ $x$ קטן ⇐ נוסעים בכיוון השלילי.`
        },
        {
          type: "sim", sim: "kin", mode: "cv", autoPlay: true, init: { x0: 40, v0: -4 }, lock: ["x0", "v0", "twoBodies"],
          caption: R`הקו יורד – והמכונית נוסעת <strong>שמאלה</strong>. בכל שנייה $x$ קטן ב-$4$: השיפוע הוא $-4$, וזו בדיוק המהירות. בגרף $v(t)$ רואים קו אופקי ב-$-4$.`
        },
        {
          type: "text", title: "שיפוע = מהירות",
          html: R`<p>השיפוע אומר "בכמה $x$ משתנה כשהזמן עולה בשנייה" – וזו ההגדרה של מהירות. מחשבים משתי נקודות על הקו:</p>
            <div class="f-tex">$$v=\frac{\Delta x}{\Delta t}=\frac{x_2-x_1}{t_2-t_1}$$</div>
            <p>שני קווים באותו גרף: <strong>התלול יותר מהיר יותר</strong>. נקודת חיתוך = שני הגופים באותו מקום באותו רגע.</p>`
        },
        {
          type: "challenge", sim: "kin", mode: "cv", skill: "cv-graphs",
          init: { x0: 40, v0: 2 }, lock: ["x0", "twoBodies"],
          goal: R`המכונית מתחילה ב-$x_0=40\text{ m}$. גרמו לקו בגרף $x(t)$ <strong>לעבור דרך הנקודה $(t=8\text{ s},\;x=0)$</strong>.`,
          hint: R`מ-$40$ ל-$0$ ב-$8$ שניות: השיפוע $\frac{0-40}{8}$.`,
          explain: R`$v=-5\text{ m/s}$.`,
          solution: { v0: -5 },
          check: (s) => near(s.xAt(8), 0, 0.01)
            ? { ok: true, msg: R`הקו עובר ב-$(8,0)$: שיפוע $-5$ = מהירות $-5\text{ m/s}$.` }
            : { ok: false, msg: R`ב-$t=8$ הקו נמצא ב-$x=${f(s.xAt(8))}$. ${s.v0 >= 0 ? "הקו צריך <strong>לרדת</strong>." : "השיפוע צריך להיות " + (s.xAt(8) > 0 ? "תלול יותר." : "מתון יותר.")}` }
        },
        { type: "question", id: "cv-12" },
        { type: "question", id: "cv-04" },
        { type: "question", id: "cv-03" }
      ]
    },
    {
      id: "cv-L4", module: "velocity", skills: ["cv-meet"],
      title: "מתי ואיפה ייפגשו?",
      tagline: "שני גופים, נוסחה לכל אחד, ומשוואה אחת",
      hook: R`שני חברים יוצאים <strong>באותו רגע</strong> זה לקראת זה משני קצות שביל באורך $80\text{ m}$. A הולך ב-$6\text{ m/s}$, B ב-$4\text{ m/s}$. <strong>איפה הם ייפגשו?</strong>`,
      takeaway: R`בעיית מפגש: ראשית <strong>אחת</strong> וכיוון חיובי <strong>אחד</strong>, נוסחה לכל גוף (עם סימן המהירות!), ואז $x_A(t)=x_B(t)$. זו נקודת החיתוך בגרף.`,
      steps: [
        {
          type: "predict",
          prompt: R`איפה ייפגשו (A יוצא מ-$x=0$, B מ-$x=80$)?`,
          options: [R`בדיוק באמצע – $40\text{ m}$`, R`קרוב יותר לנקודת ההתחלה של A`, R`קרוב יותר לנקודת ההתחלה של B`],
          correctIndex: 2,
          reveal: R`A מהיר יותר, אז הוא מכסה יותר מהשביל: הם נפגשים ב-$t=8\text{ s}$, ב-$x=48\text{ m}$ – קרוב יותר ל-B.`
        },
        {
          type: "sim", sim: "kin", mode: "cv", autoPlay: true, init: { x0: 0, v0: 6, twoBodies: true, xB: 80, vB: -4 }, lock: ["x0", "v0", "twoBodies", "xB", "vB"],
          caption: R`שימו לב: ל-B יש מהירות <strong>שלילית</strong> ($-4$) כי הוא נוסע בכיוון השלילי. בגרף $x(t)$ – המפגש הוא <strong>נקודת החיתוך</strong> של שני הקווים (העיגול הירוק).`
        },
        {
          type: "text", title: "המתכון",
          html: R`<ol>
              <li>ראשית אחת ($x=0$ אצל A) וכיוון חיובי אחד (לכיוון B).</li>
              <li>$x_A(t)=0+6t$, $\;x_B(t)=80-4t$.</li>
              <li>מפגש: $6t=80-4t\Rightarrow10t=80\Rightarrow t=8\text{ s}$.</li>
              <li>מקום: $x_A(8)=48\text{ m}$. בדיקה: $x_B(8)=80-32=48$ ✓</li>
            </ol>
            <p><strong>קיצור דרך:</strong> זה לקראת זה ⇐ הפער נסגר ב-$v_A+v_B$ בכל שנייה. באותו כיוון ⇐ ב-$v_A-v_B$.</p>`
        },
        {
          type: "challenge", sim: "kin", mode: "cv", skill: "cv-meet",
          init: { x0: 0, v0: 6, twoBodies: true, xB: 80, vB: -4 }, lock: ["x0", "v0", "twoBodies", "xB"],
          goal: R`A יוצא מ-$0$ ב-$6\text{ m/s}$, B מ-$80\text{ m}$. שנו את מהירות B כך שהם ייפגשו <strong>בדיוק ב-$x=60\text{ m}$</strong>.`,
          hint: R`מתי A מגיע ל-$60$? באותו רגע B צריך להיות שם.`,
          explain: R`A מגיע ל-$60$ ב-$t=10\text{ s}$, אז B צריך לעבור $-20\text{ m}$ ב-$10$ שניות: $v_B=-2$.`,
          solution: { vB: -2 },
          check: (s) => s.meet && near(s.meet.x, 60, 0.01)
            ? { ok: true, msg: R`נפגשים ב-$t=10\text{ s}$, $x=60\text{ m}$ ✓` }
            : { ok: false, msg: s.meet ? R`עכשיו הם נפגשים ב-$x=${f(s.meet.x)}\text{ m}$. ${s.meet.x < 60 ? "B צריך להיות איטי יותר." : "B צריך להיות מהיר יותר."}` : R`בהגדרה הזו הם לא נפגשים ב-10 השניות הראשונות.` }
        },
        { type: "question", id: "cv-07" },
        { type: "question", id: "cv-08" },
        { type: "question", id: "cv-09" }
      ]
    },

    /* ===================== CONSTANT ACCELERATION ===================== */
    {
      id: "ca-L1", module: "acceleration", skills: ["ca-concept"],
      title: "מה זו תאוצה?",
      tagline: "כמה מהירות מתווספת בכל שנייה",
      hook: R`מכונית ספורט מגיעה מ-$0$ ל-$30\text{ m/s}$ ב-$10$ שניות. משאית – ב-$30$ שניות. שתיהן מגיעות לאותה מהירות. <strong>מה בדיוק ההבדל ביניהן?</strong>`,
      takeaway: R`תאוצה = כמה מהירות מתווספת בכל שנייה: $a=\frac{\Delta v}{\Delta t}$, ביחידות $\text{m/s}^2$ ("מטר לשנייה, בכל שנייה"). לכן $v=v_0+at$.`,
      steps: [
        {
          type: "predict",
          prompt: R`מכונית מתחילה ממנוחה ומוסיפה $3\text{ m/s}$ בכל שנייה. מה מהירותה אחרי $4$ שניות?`,
          options: [R`$7\text{ m/s}$`, R`$12\text{ m/s}$`, R`$3\text{ m/s}$`, R`$48\text{ m/s}$`],
          correctIndex: 1,
          reveal: R`$0\to3\to6\to9\to12$. ארבע פעמים $3$: $v=3\cdot4=12\text{ m/s}$. ("$7$" מחבר $3+4$ – אבל $3$ מתווסף <em>בכל</em> שנייה.)`
        },
        {
          type: "sim", sim: "kin", mode: "ca", autoPlay: true, init: { x0: 0, v0: 0, a: 3, stopAtRest: false }, lock: ["x0", "v0", "a", "stopAtRest"],
          caption: R`בגרף $v(t)$: קו ישר שעולה $3$ בכל שנייה. על הכביש: הנקודות <strong>מתרחקות</strong> זו מזו – בכל שנייה המכונית עוברת יותר מטרים מבשנייה הקודמת. לכן $x(t)$ מתעקם כלפי מעלה.`
        },
        {
          type: "text", title: "ההגדרה, ולמה היחידה מוזרה",
          html: R`<div class="f-tex">$$a=\frac{\Delta v}{\Delta t}$$</div>
            <p>שינוי מהירות ($\text{m/s}$) חלקי זמן ($\text{s}$) ⇐ $\text{m/s}^2$. קראו את זה כ-"<strong>מטר לשנייה, בכל שנייה</strong>".</p>
            <p>מכונית הספורט: $a=\frac{30}{10}=3\text{ m/s}^2$. המשאית: $\frac{30}{30}=1\text{ m/s}^2$. אותה מהירות סופית – קצב שונה.</p>
            <p>ומכאן: אחרי $t$ שניות התווספו $a\cdot t$, לכן $v=v_0+at$.</p>`
        },
        {
          type: "challenge", sim: "kin", mode: "ca", skill: "ca-concept",
          init: { x0: 0, v0: 0, a: 1, stopAtRest: false }, lock: ["x0", "v0", "stopAtRest"],
          goal: R`המכונית מתחילה ממנוחה. בחרו תאוצה כך שאחרי <strong>$5$ שניות</strong> מהירותה תהיה <strong>בדיוק $10\text{ m/s}$</strong>.`,
          hint: R`צריך להוסיף $10\text{ m/s}$ ב-$5$ שניות. כמה בכל שנייה?`,
          explain: R`$a=\frac{10}{5}=2\text{ m/s}^2$.`,
          solution: { a: 2 },
          check: (s) => near(s.vAt(5), 10, 0.01)
            ? { ok: true, msg: R`$v(5)=0+${f(s.a)}\cdot5=10\text{ m/s}$ ✓` }
            : { ok: false, msg: R`עם $a=${f(s.a)}$: $v(5)=${f(s.vAt(5))}\text{ m/s}$. ${s.vAt(5) < 10 ? "צריך תאוצה גדולה יותר." : "צריך תאוצה קטנה יותר."}` }
        },
        { type: "question", id: "ca-01" },
        { type: "question", id: "ca-05" }
      ]
    },
    {
      id: "ca-L2", module: "acceleration", skills: ["ca-sign"],
      title: "מאיץ או מאט? הסימנים",
      tagline: "למה תאוצה שלילית לא תמיד אומרת בלימה",
      hook: R`לשתי מכוניות יש אותה תאוצה: $-2\text{ m/s}^2$. אחת <strong>מאטה</strong>, והשנייה <strong>מאיצה</strong>. איך זה ייתכן?`,
      takeaway: R`משווים סימנים: $a$ ו-$v$ <strong>באותו סימן</strong> ⇐ מאיץ. <strong>סימנים הפוכים</strong> ⇐ מאט. אם התאוצה ממשיכה נגד התנועה – הגוף עוצר לרגע ($v=0$) ומתחיל לנוע אחורה, ואז כבר מאיץ.`,
      steps: [
        {
          type: "predict",
          prompt: R`גוף נע ב-$v=-6\text{ m/s}$ ותאוצתו $a=-2\text{ m/s}^2$. מה קורה לגודל המהירות?`,
          options: [R`גדל – הגוף מאיץ`, R`קטן – הגוף מאט`, R`לא משתנה`],
          correctIndex: 0,
          reveal: R`שניהם שליליים ⇐ באותו כיוון ⇐ התאוצה "דוחפת" עם התנועה. $v$: $-6\to-8\to-10$. גודל המהירות <strong>גדל</strong>.`
        },
        {
          type: "sim", sim: "kin", mode: "ca", autoPlay: true, init: { x0: 30, v0: -6, a: -2, stopAtRest: false }, lock: ["x0", "v0", "a", "stopAtRest"],
          caption: R`שני החצים – <span style="color:var(--vel)">תכלת (מהירות)</span> ו<span style="color:var(--acc)">כתום (תאוצה)</span> – מצביעים שמאלה. באותו כיוון ⇐ מאיץ. הנקודות על הכביש מתרחקות זו מזו.`
        },
        {
          type: "text", title: "ארבעה מקרים, כלל אחד",
          html: R`<table class="units-table"><thead><tr><th>$v$</th><th>$a$</th><th>מה קורה</th></tr></thead><tbody>
              <tr><td>$+$</td><td>$+$</td><td>מאיץ קדימה</td></tr>
              <tr><td>$+$</td><td>$-$</td><td><strong>מאט</strong> (בלימה רגילה)</td></tr>
              <tr><td>$-$</td><td>$-$</td><td>מאיץ אחורה</td></tr>
              <tr><td>$-$</td><td>$+$</td><td><strong>מאט</strong> בזמן נסיעה אחורה</td></tr>
            </tbody></table>
            <p>הסימן של $a$ לבדו לא אומר כלום. <strong>ההשוואה</strong> ל-$v$ היא שקובעת.</p>`
        },
        {
          type: "challenge", sim: "kin", mode: "ca", skill: "ca-sign",
          init: { x0: 40, v0: -8, a: -1, stopAtRest: false }, lock: ["x0", "v0", "stopAtRest"],
          goal: R`המכונית נוסעת <strong>שמאלה</strong> ב-$v_0=-8\text{ m/s}$. בחרו תאוצה שגורמת לה <strong>להאט ולעצור בדיוק ב-$t=4\text{ s}$</strong>.`,
          hint: R`כדי להאט, $a$ צריך סימן <em>הפוך</em> ל-$v$. וכמה צריך לשנות את המהירות בכל שנייה כדי להגיע מ-$-8$ ל-$0$ ב-$4$ שניות?`,
          explain: R`$a=\frac{0-(-8)}{4}=+2\text{ m/s}^2$ – <strong>חיובי</strong>, נגד התנועה.`,
          solution: { a: 2 },
          check: (s) => {
            if (s.a <= 0) return { ok: false, msg: R`עם $a\le0$ המכונית ${s.a < 0 ? "<strong>מאיצה</strong> שמאלה – $a$ ו-$v$ באותו סימן" : "לא משנה מהירות"}. צריך תאוצה בכיוון ההפוך.` };
            return near(s.vAt(4), 0, 0.01)
              ? { ok: true, msg: R`עוצרת בדיוק ב-$t=4\text{ s}$. $a=+2$ ו-$v<0$: סימנים הפוכים ⇐ מאט.` }
              : { ok: false, msg: R`הכיוון נכון ✓ אבל ב-$t=4$ המהירות $${f(s.vAt(4))}\text{ m/s}$. ${s.vAt(4) < 0 ? "צריך לבלום חזק יותר." : "בלמתם חזק מדי – היא כבר נוסעת ימינה."}` };
          }
        },
        { type: "question", id: "ca-03" },
        { type: "question", id: "ca-04" },
        {
          type: "predict",
          prompt: R`גוף יוצא עם $v_0=12\text{ m/s}$ ו-$a=-3\text{ m/s}^2$, <em>בלי</em> בלם שעוצר אותו. מה קורה אחרי $t=4\text{ s}$?`,
          options: [R`נעצר ונשאר במקום`, R`ממשיך קדימה ומאיץ`, R`מתחיל לנוע אחורה – ומאיץ`],
          correctIndex: 2,
          reveal: R`ב-$t=4$ המהירות $0$, אבל התאוצה עדיין $-3$. אז $v$ נעשה שלילי: הגוף נוסע אחורה. עכשיו $a$ ו-$v$ באותו סימן ⇐ <strong>מאיץ</strong> אחורה.`
        },
        {
          type: "sim", sim: "kin", mode: "ca", autoPlay: true, init: { x0: 0, v0: 12, a: -3, stopAtRest: false }, lock: ["x0", "v0", "a", "stopAtRest"],
          caption: R`עד $t=4$ החצים בכיוונים הפוכים (מאט), ואחרי – באותו כיוון (מאיץ אחורה). בגרף $v(t)$ הקו חוצה את האפס בדיוק ב-$t=4$, ושם $x(t)$ מגיע לשיא.`
        },
        { type: "question", id: "ca-09" }
      ]
    },
    /* ===================== CONSTANT ACCELERATION ===================== */
    {
      id: "ca-L3", module: "acceleration", skills: ["ca-eq"],
      title: "לעצור בדיוק בזמן",
      tagline: "כמה חזק לבלום – ולמה מהירות כפולה מסוכנת פי 4",
      hook: R`נהג נוסע ב-$12\text{ m/s}$ ורואה מעבר חציה $24\text{ m}$ לפניו. <strong>כמה חזק הוא צריך לבלום</strong> כדי לעצור בדיוק לפני המעבר?`,
      takeaway: R`בבלימה עד עצירה $v=0$, ואם הזמן לא מופיע – $v^2=v_0^2+2a\Delta x$. מכאן $\Delta x=\dfrac{v_0^2}{2|a|}$: מהירות כפולה ⇐ מרחק בלימה <strong>פי 4</strong>.`,
      steps: [
        {
          type: "predict",
          prompt: R`הנהג בולם בתאוטה של $2\text{ m/s}^2$. איפה הוא ייעצר?`,
          options: [R`לפני המעבר`, R`בדיוק במעבר ($24\text{ m}$)`, R`אחרי המעבר`],
          correctIndex: 2,
          reveal: R`עם $a=-2$ הוא עוצר רק אחרי $36\text{ m}$ – <strong>$12$ מטר אחרי המעבר</strong>.`
        },
        {
          type: "sim", sim: "kin", mode: "ca", autoPlay: true,
          init: { x0: 0, v0: 12, a: -2, stopAtRest: true }, lock: ["x0", "v0", "a", "stopAtRest"],
          caption: R`צפו בגרף $v(t)$: המהירות יורדת ב-$2\text{ m/s}$ בכל שנייה ומגיעה ל-$0$ ב-$t=6\text{ s}$. <strong>השטח של המשולש</strong> ($\frac12\cdot6\cdot12=36$) הוא בדיוק מרחק הבלימה. שימו לב גם שהנקודות על הכביש מתקרבות זו לזו – המכונית מאטה.`
        },
        {
          type: "text", title: "איך מחשבים את זה בלי לנחש?",
          html: R`<p>בשאלה יש $v_0=12$, $v=0$ (עוצר), ו-$\Delta x=24$. <strong>הזמן לא מופיע</strong> – אז בוחרים את הנוסחה בלי זמן:</p>
            <div class="f-tex">$$v^2=v_0^2+2a\Delta x$$</div>
            <p>מציבים $v=0$ ומקבלים $0=v_0^2+2a\Delta x$, כלומר:</p>
            <div class="f-tex">$$\Delta x=\frac{v_0^2}{2|a|}$$</div>
            <p>שימו לב: $v_0$ <strong>בריבוע</strong>. זה הלב של השיעור הזה.</p>`
        },
        {
          type: "challenge", sim: "kin", mode: "ca", skill: "ca-eq",
          init: { x0: 0, v0: 12, a: -1, stopAtRest: true }, lock: ["x0", "v0", "stopAtRest"],
          goal: R`שנו את התאוצה $a$ כך שהמכונית תעצור <strong>בדיוק</strong> במעבר, ב-$x=24\text{ m}$. חשבו קודם, ורק אז הזיזו את המחוון.`,
          hint: R`$24=\frac{12^2}{2|a|}=\frac{144}{2|a|}$. מה צריך להיות $|a|$? ואל תשכחו את הסימן.`,
          explain: R`$|a|=\frac{144}{48}=3$, ובבלימה $a=-3\text{ m/s}^2$.`,
          solution: { a: -3 },
          check: (s) => {
            if (s.a >= 0) return { ok: false, msg: R`עם $a\ge0$ המכונית לא בולמת בכלל. בבלימה התאוצה <strong>נגד</strong> התנועה – שלילית.` };
            if (s.stopX === null) return { ok: false, msg: R`אחרי 10 שניות המכונית עדיין נוסעת – בלמו חזק יותר.` };
            if (near(s.stopX, 24, 0.01)) return { ok: true, msg: R`עצירה בדיוק ב-$24\text{ m}$! $a=${f(s.a)}\text{ m/s}^2$.` };
            return s.stopX > 24
              ? { ok: false, msg: R`עצרתם ב-$${f(s.stopX)}\text{ m}$ – אחרי המעבר. בלמו חזק יותר.` }
              : { ok: false, msg: R`עצרתם ב-$${f(s.stopX)}\text{ m}$ – לפני המעבר. בטוח, אבל לא מדויק: בלמו קצת פחות.` };
          }
        },
        { type: "question", id: "ca-02" },
        { type: "question", id: "ca-14" },
        {
          type: "predict",
          prompt: R`ומה אם הנהג היה נוסע <strong>פי 2 מהר</strong> ($24\text{ m/s}$) ובולם באותה עוצמה ($3\text{ m/s}^2$)?`,
          options: [R`מרחק הבלימה זהה – $24\text{ m}$`, R`פי 2 – $48\text{ m}$`, R`פי 4 – $96\text{ m}$`],
          correctIndex: 2,
          reveal: R`$\Delta x=\frac{24^2}{2\cdot3}=\frac{576}{6}=96\text{ m}$. כי $v_0$ בריבוע: פי 2 במהירות ⇐ <strong>פי 4</strong> במרחק. זו הסיבה שמהירות מופרזת כל כך מסוכנת.`
        }
      ]
    },
    {
      id: "ca-L4", module: "acceleration", skills: ["ca-graphs"],
      title: "גרפים: שיפוע ושטח",
      tagline: "לקרוא מגרף v(t) גם את התאוצה וגם את המרחק",
      hook: R`בשאלה יש רק <strong>גרף מהירות-זמן</strong>, בלי מספרים בטקסט. אפשר למצוא ממנו גם את התאוצה וגם כמה מטרים הגוף עבר?`,
      takeaway: R`בגרף $v(t)$: <strong>שיפוע = תאוצה</strong>, <strong>שטח = העתק</strong> (שטח מתחת לציר נספר כשלילי). בגרף $x(t)$: פרבולה, והקודקוד שלה הוא הרגע שבו $v=0$.`,
      steps: [
        {
          type: "predict",
          prompt: R`השטח מתחת לגרף $v(t)$ שווה ל...`,
          options: [R`התאוצה`, R`ההעתק`, R`המהירות הממוצעת`],
          correctIndex: 1,
          reveal: R`מהירות × זמן = מטרים. כשהמהירות קבועה זה מלבן ($v\cdot t$). כשהיא משתנה – מחברים פסים דקים, וזה עדיין השטח.`
        },
        {
          type: "sim", sim: "kin", mode: "ca", autoPlay: true, init: { x0: 0, v0: 4, a: 2, stopAtRest: false }, lock: ["x0", "v0", "a", "stopAtRest"],
          caption: R`השטח המוצלל ב-$v(t)$ גדל עם הזמן – ובדיוק בקצב הזה עולה $x$ בגרף $x(t)$. השיפוע של $v(t)$ הוא $2$ – וזו התאוצה שבגרף $a(t)$.`
        },
        {
          type: "text", title: "שלושה גרפים, סיפור אחד",
          html: R`<ul>
              <li><strong>$a(t)$</strong> – קו אופקי. השטח מתחתיו = $\Delta v$.</li>
              <li><strong>$v(t)$</strong> – קו ישר. שיפוע = $a$. שטח = $\Delta x$ (טרפז או משולשים).</li>
              <li><strong>$x(t)$</strong> – פרבולה. השיפוע בכל נקודה = המהירות באותו רגע. הקודקוד = הרגע שבו $v=0$.</li>
            </ul>
            <p><strong>שטח מתחת לציר הזמן</strong> ($v<0$) = נסיעה אחורה: בהעתק מחסרים אותו, בדרך מוסיפים.</p>`
        },
        { type: "question", id: "ca-12" },
        { type: "question", id: "ca-07" },
        {
          type: "challenge", sim: "kin", mode: "ca", skill: "ca-graphs",
          init: { x0: 0, v0: 5, a: 1, stopAtRest: false }, lock: ["x0", "stopAtRest"],
          goal: R`בחרו $v_0$ ו-$a$ כך שהגוף <strong>יעצור בדיוק ב-$t=4\text{ s}$</strong>, והשטח מתחת ל-$v(t)$ בין $0$ ל-$4$ יהיה <strong>$24\text{ m}$</strong>.`,
          hint: R`השטח הוא משולש: $\frac12\cdot4\cdot v_0=24$. מזה $v_0$. ואז $a=\frac{0-v_0}{4}$.`,
          explain: R`$v_0=12\text{ m/s}$, $a=-3\text{ m/s}^2$.`,
          solution: { v0: 12, a: -3 },
          check: (s) => {
            const area = s.xAt(4) - s.x0, v4 = s.vAt(4);
            if (near(v4, 0, 0.01) && near(area, 24, 0.01)) return { ok: true, msg: R`משולש עם בסיס $4$ וגובה $12$: שטח $24$ ✓` };
            const parts = [];
            parts.push(near(v4, 0, 0.01) ? "עוצר ב-$t=4$ ✓" : `ב-$t=4$ המהירות $${f(v4)}$ – עוד לא $0$.`);
            parts.push(`השטח עכשיו $${f(area)}\\text{ m}$.`);
            return { ok: false, msg: parts.join(" ") };
          }
        },
        { type: "question", id: "ca-13" },
        { type: "question", id: "ca-11" }
      ]
    }
  ];
})();

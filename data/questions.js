/* ============================================================
   Question bank. Add a question by copying an object.
   type: "numeric" → correctAnswer + tolerance + unit
   type: "mcq"     → options[] + correctIndex
   difficulty: 1 בסיסי | 2 בינוני | 3 אתגר
   trap: optional short label for a classic 10th-grade mistake
   All answers are re-checked by tools/check-questions.js
   ============================================================ */
window.PHYS = window.PHYS || {};

(function () {
  const R = String.raw;

  PHYS.questions = [
    /* ========================= VECTORS ========================= */
    {
      id: "vec-01", module: "vectors", difficulty: 1, type: "mcq",
      prompt: R`איזה מהגדלים הבאים הוא <strong>וקטור</strong>?`,
      options: [R`מסה`, R`זמן`, R`העתק`, R`טמפרטורה`],
      correctIndex: 2,
      optionNotes: [
        R`מסה של $5\text{ kg}$ לא "מצביעה" לשום מקום – רק מספר ויחידה. סקלר.`,
        R`לזמן אין כיוון במרחב – סקלר.`,
        "",
        R`טמפרטורה היא מספר בלבד ($25^\circ$) – סקלר.`
      ],
      hint: R`וקטור צריך גם גודל וגם <strong>כיוון</strong>. לאיזה מהם יש משמעות ל"לאן"?`,
      solutionSteps: [
        R`מסה, זמן וטמפרטורה מתוארים במספר ויחידה בלבד – אלה סקלרים.`,
        R`העתק אומר כמה זזנו <strong>ולאיזה כיוון</strong> – לכן הוא וקטור.`
      ]
    },
    {
      id: "vec-02", module: "vectors", difficulty: 1, type: "mcq",
      prompt: R`מה נכון לגבי הווקטור $-\vec{B}$?`,
      options: [
        R`אותו כיוון כמו $\vec{B}$, גודל קטן יותר`,
        R`אותו גודל כמו $\vec{B}$, כיוון הפוך`,
        R`גודל שלילי, אותו כיוון`,
        R`ניצב ל-$\vec{B}$`
      ],
      correctIndex: 1,
      optionNotes: [
        R`המינוס לא מקטין את האורך – הוא הופך את הכיוון.`,
        "",
        R`גודל (אורך) של וקטור תמיד חיובי. המינוס שייך לכיוון, לא לאורך.`,
        R`ניצב = סיבוב של $90^\circ$. הכפלה ב-$(-1)$ היא סיבוב של $180^\circ$.`
      ],
      hint: R`גודל (אורך) של וקטור אף פעם לא שלילי. המינוס משפיע על משהו אחר.`,
      solutionSteps: [
        R`הכפלה ב-$(-1)$ הופכת את הכיוון ב-$180^\circ$.`,
        R`האורך לא משתנה – לכן $|-\vec{B}|=|\vec{B}|$.`
      ]
    },
    {
      id: "vec-03", module: "vectors", difficulty: 1, type: "numeric",
      prompt: R`שני כוחות ניצבים זה לזה פועלים על גוף: $6\text{ N}$ ו-$8\text{ N}$. מה גודל הכוח השקול?`,
      unit: "N", correctAnswer: 10, tolerance: 0.05,
      hint: R`ניצבים → משולש ישר זווית. איזה משפט מתאים?`,
      solutionSteps: [
        R`הווקטורים ניצבים, לכן השקול הוא היתר במשולש ישר זווית.`,
        R`$R=\sqrt{6^2+8^2}=\sqrt{36+64}=\sqrt{100}=10\text{ N}$.`
      ]
    },
    {
      id: "vec-04", module: "vectors", difficulty: 1, type: "mcq",
      prompt: R`$\vec{A}$ הוא $5\text{ m}$ מזרחה ו-$\vec{B}$ הוא $3\text{ m}$ מערבה. מהו $\vec{A}+\vec{B}$?`,
      options: [R`$8\text{ m}$ מזרחה`, R`$2\text{ m}$ מזרחה`, R`$2\text{ m}$ מערבה`, R`$\sqrt{34}\text{ m}$`],
      correctIndex: 1,
      optionNotes: [
        R`חיברת את הגדלים כאילו שניהם מזרחה. אבל $\vec{B}$ מצביע מערבה – הוא מבטל חלק מ-$\vec{A}$.`,
        "",
        R`הגודל נכון, הכיוון לא: $5$ מזרחה "מנצח" את $3$ מערבה, אז השקול מזרחה.`,
        R`פיתגורס מתאים רק לווקטורים <strong>ניצבים</strong>. כאן הם על אותו קו.`
      ],
      hint: R`הם על אותו קו אבל בכיוונים הפוכים. בחרו מזרח = חיובי.`,
      solutionSteps: [
        R`מזרח חיובי: $\vec{A}=+5$, $\vec{B}=-3$.`,
        R`$\vec{A}+\vec{B}=5+(-3)=+2$ → $2\text{ m}$ מזרחה.`
      ]
    },
    {
      id: "vec-05", module: "vectors", difficulty: 2, type: "numeric",
      prompt: R`נתון $\vec{A}=(3,4)$ ו-$\vec{B}=(-1,2)$. מה הגודל של $\vec{A}+\vec{B}$? (עגלו לשתי ספרות אחרי הנקודה)`,
      unit: "", correctAnswer: 6.32, tolerance: 0.05,
      hint: R`חברו כל ציר בנפרד: $R_x=A_x+B_x$, $R_y=A_y+B_y$. אחר כך פיתגורס.`,
      solutionSteps: [
        R`$R_x=3+(-1)=2$, $R_y=4+2=6$.`,
        R`$R=\sqrt{2^2+6^2}=\sqrt{40}\approx6.32$.`
      ]
    },
    {
      id: "vec-06", module: "vectors", difficulty: 2, type: "numeric", trap: "סימנים בחיסור",
      prompt: R`נתון $\vec{A}=(3,4)$ ו-$\vec{B}=(-1,2)$. מה הגודל של $\vec{A}-\vec{B}$? (עגלו לשתי ספרות)`,
      unit: "", correctAnswer: 4.47, tolerance: 0.05,
      hint: R`זהירות: $A_x-B_x=3-(-1)$. מינוס של מינוס...`,
      solutionSteps: [
        R`$R_x=3-(-1)=4$, $R_y=4-2=2$.`,
        R`$R=\sqrt{4^2+2^2}=\sqrt{20}\approx4.47$.`,
        R`טעות נפוצה: לכתוב $3-1=2$ ולקבל $(2,2)$. החיסור של מספר שלילי הוא חיבור!`
      ]
    },
    {
      id: "vec-07", module: "vectors", difficulty: 2, type: "mcq", trap: "גודל ≠ סכום גדלים",
      prompt: R`$|\vec{A}|=3$ ו-$|\vec{B}|=4$. איזה ערך <strong>אינו יכול</strong> להיות הגודל של $\vec{A}+\vec{B}$?`,
      options: [R`$1$`, R`$5$`, R`$7$`, R`$8$`],
      correctIndex: 3,
      optionNotes: [
        R`$1$ אפשרי: כשהם בכיוונים הפוכים, $4-3=1$.`,
        R`$5$ אפשרי: כשהם ניצבים, $\sqrt{3^2+4^2}=5$.`,
        R`$7$ אפשרי: כשהם באותו כיוון, $3+4=7$.`,
        ""
      ],
      hint: R`מה השקול הכי גדול שאפשר לקבל? ומה הכי קטן?`,
      solutionSteps: [
        R`מקסימום – באותו כיוון: $3+4=7$. מינימום – בכיוונים הפוכים: $4-3=1$.`,
        R`כל ערך בין $1$ ל-$7$ אפשרי (לפי הזווית). $8$ גדול מהמקסימום – בלתי אפשרי.`
      ]
    },
    {
      id: "vec-08", module: "vectors", difficulty: 2, type: "numeric",
      prompt: R`וקטור בגודל $20$ יחידות יוצא בזווית $30^\circ$ מעל ציר $x$ החיובי. מהו הרכיב $A_y$?`,
      unit: "", correctAnswer: 10, tolerance: 0.05,
      hint: R`$A_y=A\sin\theta$, וזכרו ש-$\sin30^\circ=0.5$.`,
      solutionSteps: [
        R`$A_y=A\sin\theta=20\cdot\sin30^\circ=20\cdot0.5=10$.`
      ]
    },
    {
      id: "vec-09", module: "vectors", difficulty: 3, type: "numeric",
      prompt: R`מטייל הולך $30\text{ m}$ מזרחה, אחר כך $40\text{ m}$ דרומה, ואחר כך $10\text{ m}$ מערבה. מה גודל ההעתק הכולל שלו? (עגלו לעשירית)`,
      unit: "m", correctAnswer: 44.7, tolerance: 0.1,
      hint: R`מזרח = $+x$, צפון = $+y$. כתבו כל קטע כווקטור $(x,y)$ וחברו.`,
      solutionSteps: [
        R`הקטעים: $(30,0)$, $(0,-40)$, $(-10,0)$.`,
        R`סכום: $R_x=30-10=20$, $R_y=-40$.`,
        R`$R=\sqrt{20^2+40^2}=\sqrt{2000}\approx44.7\text{ m}$.`,
        R`(הדרך היא $30+40+10=80\text{ m}$ – הרבה יותר!)`
      ]
    },
    {
      id: "vec-10", module: "vectors", difficulty: 3, type: "numeric", trap: "רביע הזווית",
      prompt: R`מה הזווית (במעלות, נמדדת נגד כיוון השעון מציר $x$ החיובי) של הווקטור $\vec{R}=(-3,3)$?`,
      unit: "°", correctAnswer: 135, tolerance: 0.5,
      hint: R`ציירו אותו! $R_x$ שלילי ו-$R_y$ חיובי – באיזה רביע זה?`,
      solutionSteps: [
        R`$\tan\theta=\frac{3}{-3}=-1$. מחשבון ייתן $-45^\circ$ – אבל זה ברביע הרביעי, ולא שם הווקטור.`,
        R`$R_x<0$ ו-$R_y>0$ → הווקטור ברביע <strong>השני</strong>.`,
        R`לכן $\theta=180^\circ-45^\circ=135^\circ$.`
      ]
    },

    /* ===================== CONSTANT VELOCITY ===================== */
    {
      id: "cv-01", module: "velocity", difficulty: 1, type: "numeric", trap: "המרת יחידות",
      prompt: R`מכונית נוסעת במהירות $54\text{ km/h}$. מה מהירותה ב-$\text{m/s}$?`,
      unit: "m/s", correctAnswer: 15, tolerance: 0.05,
      hint: R`מ-$\text{km/h}$ ל-$\text{m/s}$ מחלקים ב-$3.6$.`,
      solutionSteps: [
        R`$54\div3.6=15\text{ m/s}$.`,
        R`בדיקה: $15\text{ m/s}\cdot3600\text{ s}=54000\text{ m}=54\text{ km}$ בשעה ✓.`
      ]
    },
    {
      id: "cv-02", module: "velocity", difficulty: 1, type: "numeric",
      prompt: R`גוף נמצא ב-$t=0$ במקום $x_0=-20\text{ m}$ ונע במהירות קבועה $v=4\text{ m/s}$. מה מקומו ב-$t=10\text{ s}$?`,
      unit: "m", correctAnswer: 20, tolerance: 0.05,
      hint: R`הציבו ב-$x(t)=x_0+vt$ – שימו לב ש-$x_0$ שלילי.`,
      solutionSteps: [
        R`$x(10)=-20+4\cdot10=-20+40=20\text{ m}$.`
      ]
    },
    {
      id: "cv-03", module: "velocity", difficulty: 1, type: "mcq",
      prompt: R`איך נראה גרף מקום-זמן $x(t)$ של גוף בתנועה שוות מהירות?`,
      options: [R`פרבולה`, R`קו ישר משופע (או אופקי אם הגוף עומד)`, R`תמיד קו אופקי`, R`עקומה שמתחילה בראשית`],
      correctIndex: 1,
      optionNotes: [
        R`פרבולה מופיעה כשיש <strong>תאוצה</strong>. במהירות קבועה אין תאוצה.`,
        "",
        R`קו אופקי ב-$x(t)$ אומר שהמקום לא משתנה – הגוף עומד. זה רק המקרה $v=0$.`,
        R`הגרף מתחיל ב-$x_0$, שלא חייב להיות $0$, והוא לא מתעקם.`
      ],
      hint: R`$x(t)=x_0+vt$ – איזו פונקציה זו במתמטיקה?`,
      solutionSteps: [
        R`$x(t)=x_0+vt$ היא פונקציה קווית ($y=mx+b$).`,
        R`השיפוע הוא $v$ והחיתוך עם הציר האנכי הוא $x_0$.`
      ]
    },
    {
      id: "cv-04", module: "velocity", difficulty: 2, type: "mcq",
      prompt: R`בגרף $x(t)$ של גוף יש קו ישר <strong>יורד</strong>. מה זה אומר?`,
      options: [R`הגוף מאט`, R`הגוף נע בכיוון השלילי במהירות קבועה`, R`הגוף עומד במקום`, R`לגוף יש תאוצה שלילית`],
      correctIndex: 1,
      optionNotes: [
        R`האטה הייתה נראית כקו שמתעקם ומשתטח. קו <strong>ישר</strong> = מהירות קבועה.`,
        "",
        R`גוף עומד = קו <strong>אופקי</strong>, לא יורד.`,
        R`קו ישר פירושו מהירות קבועה, ולכן $a=0$. השיפוע השלילי הוא <strong>המהירות</strong>, לא התאוצה.`
      ],
      hint: R`השיפוע של $x(t)$ הוא המהירות. מה הסימן של שיפוע של קו יורד?`,
      solutionSteps: [
        R`קו ישר → שיפוע קבוע → מהירות קבועה (אין תאוצה, אין האטה).`,
        R`קו יורד → שיפוע שלילי → $v<0$: הגוף זז בכיוון השלילי.`
      ]
    },
    {
      id: "cv-05", module: "velocity", difficulty: 2, type: "numeric",
      prompt: R`מקומו של גוף נתון ב-$x(t)=50-5t$ (ביחידות SI). באיזה זמן הוא עובר בראשית ($x=0$)?`,
      unit: "s", correctAnswer: 10, tolerance: 0.05,
      hint: R`הציבו $x=0$ ופתרו את המשוואה עבור $t$.`,
      solutionSteps: [
        R`$0=50-5t\Rightarrow5t=50\Rightarrow t=10\text{ s}$.`
      ]
    },
    {
      id: "cv-06", module: "velocity", difficulty: 2, type: "numeric", trap: "המרת יחידות",
      prompt: R`מכונית נוסעת במהירות קבועה של $36\text{ km/h}$ במשך $2$ דקות. כמה <strong>מטרים</strong> עברה?`,
      unit: "m", correctAnswer: 1200, tolerance: 0.5,
      hint: R`גם המהירות וגם הזמן צריכים להיות ביחידות SI: $\text{m/s}$ ו-$\text{s}$.`,
      solutionSteps: [
        R`$36\div3.6=10\text{ m/s}$. $2\text{ min}=120\text{ s}$.`,
        R`$\Delta x=10\cdot120=1200\text{ m}$.`,
        R`טעות נפוצה: $36\cdot2=72$ – ערבוב של קמ״ש עם דקות.`
      ]
    },
    {
      id: "cv-07", module: "velocity", difficulty: 2, type: "numeric",
      prompt: R`רוכב A יוצא מ-$x=0$ ב-$15\text{ m/s}$ ימינה. באותו רגע רוכב B יוצא מ-$x=300\text{ m}$ ב-$10\text{ m/s}$ שמאלה. אחרי כמה שניות ייפגשו?`,
      unit: "s", correctAnswer: 12, tolerance: 0.05,
      hint: R`$x_A=15t$, ו-$x_B=300-10t$ (מינוס כי B נוסע שמאלה). השוו.`,
      solutionSteps: [
        R`$15t=300-10t\Rightarrow25t=300\Rightarrow t=12\text{ s}$.`
      ]
    },
    {
      id: "cv-08", module: "velocity", difficulty: 2, type: "numeric",
      prompt: R`בשאלה הקודמת (A מ-$0$ ב-$15\text{ m/s}$, B מ-$300\text{ m}$ ב-$10\text{ m/s}$ שמאלה) – באיזה מקום $x$ הם נפגשים?`,
      unit: "m", correctAnswer: 180, tolerance: 0.5,
      hint: R`מצאתם $t=12\text{ s}$. הציבו אותו ב-$x_A(t)$.`,
      solutionSteps: [
        R`$x_A(12)=15\cdot12=180\text{ m}$.`,
        R`בדיקה: $x_B(12)=300-120=180\text{ m}$ ✓.`
      ]
    },
    {
      id: "cv-09", module: "velocity", difficulty: 3, type: "numeric",
      prompt: R`ניידת משטרה ב-$x=0$ נוסעת ב-$30\text{ m/s}$. מכונית נמצאת $150\text{ m}$ לפניה ונוסעת באותו כיוון ב-$20\text{ m/s}$. אחרי כמה שניות הניידת משיגה אותה?`,
      unit: "s", correctAnswer: 15, tolerance: 0.05,
      hint: R`הניידת סוגרת את הפער בקצב של $30-20$ מטר בכל שנייה.`,
      solutionSteps: [
        R`$x_P=30t$, $x_C=150+20t$.`,
        R`$30t=150+20t\Rightarrow10t=150\Rightarrow t=15\text{ s}$.`
      ]
    },
    {
      id: "cv-10", module: "velocity", difficulty: 3, type: "numeric", trap: "דרך מול העתק",
      prompt: R`רץ רץ $100\text{ m}$ מזרחה ב-$20\text{ s}$, ואז $60\text{ m}$ מערבה ב-$20\text{ s}$. מה <strong>ההעתק</strong> הכולל שלו (מזרח חיובי)?`,
      unit: "m", correctAnswer: 40, tolerance: 0.05,
      hint: R`העתק = איפה סיימת פחות איפה התחלת. לא סכום המרחקים!`,
      solutionSteps: [
        R`$\Delta x=+100+(-60)=40\text{ m}$ (מזרחה).`,
        R`הדרך, לעומת זאת, היא $100+60=160\text{ m}$.`
      ]
    },
    {
      id: "cv-11", module: "velocity", difficulty: 3, type: "numeric", trap: "דרך מול העתק",
      prompt: R`אותו רץ ($100\text{ m}$ מזרחה ב-$20\text{ s}$, ואז $60\text{ m}$ מערבה ב-$20\text{ s}$). מה <strong>המהירות הממוצעת</strong> שלו (וקטורית, מזרח חיובי)?`,
      unit: "m/s", correctAnswer: 1, tolerance: 0.02,
      hint: R`מהירות ממוצעת = העתק כולל ÷ זמן כולל.`,
      solutionSteps: [
        R`העתק $40\text{ m}$, זמן כולל $40\text{ s}$.`,
        R`$\bar v=\frac{40}{40}=1\text{ m/s}$ מזרחה.`,
        R`(המהירות הסקלרית הממוצעת = דרך ÷ זמן $=\frac{160}{40}=4\text{ m/s}$ – גודל אחר לגמרי!)`
      ]
    },

    /* =================== CONSTANT ACCELERATION =================== */
    {
      id: "ca-01", module: "acceleration", difficulty: 1, type: "numeric",
      prompt: R`גוף מתחיל ממנוחה ומאיץ בתאוצה קבועה של $2\text{ m/s}^2$. מה מהירותו אחרי $5\text{ s}$?`,
      unit: "m/s", correctAnswer: 10, tolerance: 0.05,
      hint: R`"ממנוחה" → $v_0=0$. השתמשו ב-$v=v_0+at$.`,
      solutionSteps: [
        R`$v=0+2\cdot5=10\text{ m/s}$.`
      ]
    },
    {
      id: "ca-02", module: "acceleration", difficulty: 1, type: "numeric", trap: "סימן התאוצה בבלימה",
      prompt: R`מכונית נוסעת בקו ישר במהירות של $20\text{ m/s}$ ומתחילה לבלום בתאוטה קבועה של $4\text{ m/s}^2$ עד לעצירה מוחלטת. מהו מרחק הבלימה שלה?`,
      unit: "m", correctAnswer: 50, tolerance: 0.5,
      hint: R`בגלל שהמכונית בולמת, התאוצה היא בכיוון הפוך למהירות ($a=-4\text{ m/s}^2$) והמהירות הסופית היא $v=0$. אין זמן – איזו נוסחה?`,
      solutionSteps: [
        R`נתונים: $v_0=20\text{ m/s}$, $v=0$, $a=-4\text{ m/s}^2$.`,
        R`נשתמש בנוסחה ללא זמן: $v^2=v_0^2+2a\Delta x$.`,
        R`נציב: $0=20^2+2(-4)\Delta x\Rightarrow0=400-8\Delta x$.`,
        R`$8\Delta x=400\Rightarrow\Delta x=50\text{ m}$.`
      ]
    },
    {
      id: "ca-03", module: "acceleration", difficulty: 1, type: "mcq", trap: "a שלילי ≠ האטה",
      prompt: R`גוף נע עם מהירות <strong>שלילית</strong> ותאוצה <strong>שלילית</strong>. מה קורה לגודל המהירות שלו?`,
      options: [R`קטן – הגוף מאט`, R`גדל – הגוף מאיץ`, R`לא משתנה`, R`הגוף עומד`],
      correctIndex: 1,
      optionNotes: [
        R`זו המלכודת! "תאוצה שלילית" לא אומרת האטה. $a$ ו-$v$ <strong>שניהם</strong> שליליים – באותו כיוון – אז הגוף מאיץ.`,
        "",
        R`יש תאוצה (לא אפס), אז המהירות חייבת להשתנות.`,
        R`המהירות שלילית, לא אפס – הגוף זז (בכיוון השלילי).`
      ],
      hint: R`האם התאוצה באותו כיוון כמו המהירות, או נגדה?`,
      solutionSteps: [
        R`שניהם שליליים → $a$ ו-$v$ באותו כיוון.`,
        R`תאוצה באותו כיוון כמו התנועה → הגוף <strong>מאיץ</strong> (בכיוון השלילי).`,
        R`"תאוצה שלילית" לא אומרת "האטה" – מה שקובע זה ההשוואה לסימן של $v$.`
      ]
    },
    {
      id: "ca-04", module: "acceleration", difficulty: 2, type: "numeric", trap: "יחידות + סימן",
      prompt: R`מכונית נוסעת ב-$72\text{ km/h}$ בכיוון החיובי ונעצרת בבלימה אחידה תוך $4\text{ s}$. מהי התאוצה שלה (כולל סימן)?`,
      unit: "m/s²", correctAnswer: -5, tolerance: 0.05,
      hint: R`קודם ממירים ל-$\text{m/s}$. אחר כך $a=\frac{v-v_0}{t}$. הסימן חשוב!`,
      solutionSteps: [
        R`$v_0=72\div3.6=20\text{ m/s}$, $v=0$.`,
        R`$a=\frac{0-20}{4}=-5\text{ m/s}^2$.`,
        R`הסימן השלילי אומר שהתאוצה נגד כיוון התנועה – בלימה.`
      ]
    },
    {
      id: "ca-05", module: "acceleration", difficulty: 2, type: "numeric",
      prompt: R`גוף מתחיל ממנוחה ומאיץ ב-$4\text{ m/s}^2$. איזה מרחק עבר אחרי $3\text{ s}$?`,
      unit: "m", correctAnswer: 18, tolerance: 0.05,
      hint: R`$\Delta x=v_0t+\frac12at^2$ עם $v_0=0$.`,
      solutionSteps: [
        R`$\Delta x=0+\frac12\cdot4\cdot3^2=2\cdot9=18\text{ m}$.`
      ]
    },
    {
      id: "ca-06", module: "acceleration", difficulty: 2, type: "numeric",
      prompt: R`גוף נע ב-$5\text{ m/s}$ ומאיץ ב-$2\text{ m/s}^2$ לאורך $24\text{ m}$. מה מהירותו בסוף הקטע?`,
      unit: "m/s", correctAnswer: 11, tolerance: 0.05,
      hint: R`אין זמן בנתונים וגם לא שואלים עליו → $v^2=v_0^2+2a\Delta x$.`,
      solutionSteps: [
        R`$v^2=5^2+2\cdot2\cdot24=25+96=121$.`,
        R`$v=\sqrt{121}=11\text{ m/s}$.`
      ]
    },
    {
      id: "ca-07", module: "acceleration", difficulty: 2, type: "numeric",
      prompt: R`בגרף $v(t)$, המהירות עולה בקו ישר מ-$4\text{ m/s}$ ל-$10\text{ m/s}$ במשך $3\text{ s}$. מה ההעתק בפרק הזמן הזה?`,
      unit: "m", correctAnswer: 21, tolerance: 0.05,
      hint: R`ההעתק = השטח מתחת לגרף $v(t)$. הצורה היא טרפז.`,
      solutionSteps: [
        R`שטח טרפז: $\frac{4+10}{2}\cdot3=7\cdot3=21\text{ m}$.`,
        R`(זו בדיוק הנוסחה $\Delta x=\frac{v_0+v}{2}t$.)`
      ]
    },
    {
      id: "ca-08", module: "acceleration", difficulty: 2, type: "mcq",
      prompt: R`בגרף מהירות-זמן $v(t)$: מה מייצג <strong>השיפוע</strong> ומה מייצג <strong>השטח</strong> מתחת לגרף?`,
      options: [
        R`שיפוע = העתק, שטח = תאוצה`,
        R`שיפוע = תאוצה, שטח = העתק`,
        R`שיפוע = מהירות, שטח = זמן`,
        R`שיפוע = תאוצה, שטח = מהירות`
      ],
      correctIndex: 1,
      optionNotes: [
        R`הפוך: שיפוע $=\frac{\Delta v}{\Delta t}$ = תאוצה, ושטח $=v\cdot t$ = העתק.`,
        "",
        R`זה נכון לגרף $x(t)$ – שם השיפוע הוא מהירות. כאן הציר האנכי הוא $v$.`,
        R`חצי נכון: השיפוע הוא תאוצה, אבל $v\cdot t$ נותן <strong>מטרים</strong> – העתק. השטח מתחת ל-$a(t)$ הוא שנותן $\Delta v$.`
      ],
      hint: R`שיפוע = "כמה $v$ משתנה בכל שנייה". שטח = "מהירות כפול זמן".`,
      solutionSteps: [
        R`שיפוע $=\frac{\Delta v}{\Delta t}=a$.`,
        R`שטח $=v\cdot t$ (במקרה הפשוט) $=\Delta x$.`
      ]
    },
    {
      id: "ca-09", module: "acceleration", difficulty: 3, type: "numeric", trap: "דרך מול העתק",
      prompt: R`גוף יוצא עם $v_0=12\text{ m/s}$ ותאוצה $a=-3\text{ m/s}^2$. מה <strong>הדרך</strong> שעבר ב-$6$ השניות הראשונות?`,
      unit: "m", correctAnswer: 30, tolerance: 0.1,
      hint: R`בדקו קודם: מתי הוא עוצר? אחרי זה הוא חוזר אחורה – והדרך נספרת בשני הכיוונים.`,
      solutionSteps: [
        R`עצירה: $0=12-3t\Rightarrow t=4\text{ s}$. עד אז: $\Delta x_1=12\cdot4-\frac12\cdot3\cdot16=48-24=24\text{ m}$.`,
        R`מ-$4$ עד $6\text{ s}$ הוא נע אחורה ממנוחה: $|\Delta x_2|=\frac12\cdot3\cdot2^2=6\text{ m}$.`,
        R`דרך $=24+6=30\text{ m}$. (ההעתק הוא רק $24-6=18\text{ m}$.)`
      ]
    },
    {
      id: "ca-10", module: "acceleration", difficulty: 3, type: "numeric",
      prompt: R`מכונית A עומדת ברמזור. ברגע שהאור מתחלף היא מאיצה ב-$2\text{ m/s}^2$, ובאותו רגע מכונית B חולפת לידה במהירות קבועה של $10\text{ m/s}$. אחרי כמה שניות A משיגה את B?`,
      unit: "s", correctAnswer: 10, tolerance: 0.05,
      hint: R`$x_A=\frac12\cdot2\cdot t^2=t^2$, $x_B=10t$. השוו ופתרו (יש גם פתרון $t=0$ – הוא לא מעניין).`,
      solutionSteps: [
        R`$x_A(t)=\frac12\cdot2t^2=t^2$, $x_B(t)=10t$.`,
        R`$t^2=10t\Rightarrow t(t-10)=0$.`,
        R`$t=0$ הוא הרגע שבו התחילו. התשובה: $t=10\text{ s}$ (במקום $x=100\text{ m}$).`
      ]
    },
    {
      id: "ca-11", module: "acceleration", difficulty: 3, type: "mcq",
      prompt: R`גרף $x(t)$ של גוף הוא פרבולה "עצובה" (⌢) שהקודקוד שלה ב-$t=3\text{ s}$. מה נכון?`,
      options: [
        R`ב-$t=3\text{ s}$ התאוצה היא אפס`,
        R`ב-$t=3\text{ s}$ המהירות היא אפס, והתאוצה שלילית`,
        R`הגוף מאיץ כל הזמן`,
        R`המהירות קבועה וחיובית`
      ],
      correctIndex: 1,
      optionNotes: [
        R`בקודקוד <strong>המהירות</strong> אפס, לא התאוצה. התאוצה קבועה כל הזמן – הצורה ⌢ לא משתנה.`,
        "",
        R`לפני הקודקוד הגוף <strong>מאט</strong> ($a$ נגד $v$), ורק אחריו מאיץ בכיוון ההפוך.`,
        R`מהירות קבועה הייתה נותנת קו ישר, לא פרבולה.`
      ],
      hint: R`בקודקוד השיפוע אפס. מה מייצג השיפוע של $x(t)$? ומה אומרת הצורה ⌢ על $a$?`,
      solutionSteps: [
        R`בקודקוד השיפוע של $x(t)$ הוא אפס → $v=0$ (הגוף מסתובב).`,
        R`פרבולה ⌢ → $a<0$ (התאוצה קבועה ושלילית כל הזמן – לא אפס בקודקוד).`
      ]
    }
  ];

  /* =====================================================================
     Phase 1 additions: skills, misconception answers, similar-question
     generators and new interaction types. Mistake values are computed
     from each question's givens; tools/check-questions.js asserts they
     never collide with the correct answer or with each other.
     ===================================================================== */
  const round2 = (x) => Math.round(x * 100) / 100;
  const hyp = (x, y) => Math.hypot(x, y);
  const pick = (rnd, arr) => arr[Math.floor(rnd() * arr.length)];
  const fmt = (n) => String(round2(n)).replace("-", "−");

  const SKILL = {
    "vec-01": "vec-concept", "vec-02": "vec-concept", "vec-03": "vec-add", "vec-04": "vec-add", "vec-05": "vec-add",
    "vec-06": "vec-sub", "vec-07": "vec-add", "vec-08": "vec-comp", "vec-09": "vec-comp", "vec-10": "vec-comp",
    "cv-01": "cv-units", "cv-02": "cv-motion", "cv-03": "cv-graphs", "cv-04": "cv-graphs", "cv-05": "cv-motion",
    "cv-06": "cv-units", "cv-07": "cv-meet", "cv-08": "cv-meet", "cv-09": "cv-meet", "cv-10": "cv-disp", "cv-11": "cv-disp",
    "ca-01": "ca-concept", "ca-02": "ca-eq", "ca-03": "ca-sign", "ca-04": "ca-sign", "ca-05": "ca-eq", "ca-06": "ca-eq",
    "ca-07": "ca-graphs", "ca-08": "ca-graphs", "ca-09": "ca-eq", "ca-10": "ca-eq", "ca-11": "ca-graphs"
  };

  // Wrong answers that reveal a specific misconception
  const MISTAKES = {
    "vec-03": [{ value: 6 + 8, msg: R`חיברתם את הגדלים. זה נכון רק כשהכוחות <strong>באותו כיוון</strong>. כאן הם ניצבים.` },
               { value: 8 - 6, msg: R`חיסרתם את הגדלים – זה נכון רק לכיוונים הפוכים. ניצבים → פיתגורס.` }],
    "vec-05": [{ value: hyp(3, 4) + hyp(-1, 2), msg: R`חיברתם את <strong>הגדלים</strong> $|\vec{A}|+|\vec{B}|$. מחברים קודם רכיבים, ורק אז מחשבים גודל.` },
               { value: hyp(3 - -1, 4 - 2), msg: R`זה הגודל של $\vec{A}-\vec{B}$. בדקו את הסימן של $B_x$.` }],
    "vec-06": [{ value: hyp(3 - 1, 4 - 2), msg: R`כתבתם $3-1$. אבל $B_x=-1$, אז $A_x-B_x=3-(-1)=4$.` },
               { value: hyp(3 + -1, 4 + 2), msg: R`זה $|\vec{A}+\vec{B}|$. בחיסור הופכים את $\vec{B}$ לפני שמחברים.` }],
    "vec-08": [{ value: 20 * Math.cos(Math.PI / 6), msg: R`השתמשתם ב-$\cos$ – זה הרכיב האופקי $A_x$. לרכיב האנכי: $A_y=A\sin\theta$.` }],
    "vec-09": [{ value: 30 + 40 + 10, msg: R`זו <strong>הדרך</strong> (סכום כל הקטעים). ההעתק הוא החץ מההתחלה לסוף.` },
               { value: hyp(30, 40), msg: R`שכחתם את הקטע של $10\text{ m}$ מערבה: $R_x=30-10=20$.` }],
    "vec-10": [{ value: -45, msg: R`זה מה שהמחשבון נותן ל-$\tan^{-1}(-1)$. אבל הווקטור ברביע השני ($R_x<0$, $R_y>0$).` },
               { value: 45, msg: R`$45^\circ$ זה ברביע הראשון – שם שני הרכיבים חיוביים. כאן $R_x$ שלילי.` },
               { value: 315, msg: R`$315^\circ$ זה ברביע הרביעי ($R_y<0$). כאן $R_y$ חיובי.` }],
    "cv-01": [{ value: 54 * 3.6, msg: R`כפלתם ב-$3.6$. מ-$\text{km/h}$ ל-$\text{m/s}$ <strong>מחלקים</strong> – מטר לשנייה זו יחידה "גדולה" יותר, אז המספר קטן.` }],
    "cv-02": [{ value: 4 * 10, msg: R`זה רק $v\cdot t$ – המרחק שהגוף זז. שכחתם להתחיל מ-$x_0=-20$.` },
              { value: -20 - 4 * 10, msg: R`חיסרתם את $vt$. המהירות חיובית, אז הגוף מתקדם: $-20+40$.` }],
    "cv-05": [{ value: -10, msg: R`זמן לא יכול להיות שלילי כאן. $0=50-5t\Rightarrow5t=50$.` },
              { value: 50 * 5, msg: R`כפלתם. צריך לפתור $5t=50$, כלומר לחלק.` }],
    "cv-06": [{ value: 36 * 2, msg: R`ערבבתם קמ״ש עם דקות. קודם ממירים: $\text{m/s}$ ו-$\text{s}$.` },
              { value: 36 * 120, msg: R`המרתם את הזמן לשניות, אבל לא את המהירות: $36\div3.6=10\text{ m/s}$.` },
              { value: (36 / 3.6) * 2, msg: R`המרתם את המהירות, אבל לא את הזמן: $2\text{ min}=120\text{ s}$.` }],
    "cv-07": [{ value: 300 / (15 - 10), msg: R`חיסרתם מהירויות – זה למרדף באותו כיוון. כאן הם נוסעים <strong>זה לקראת זה</strong>, והפער נסגר ב-$15+10$ בכל שנייה.` },
              { value: 300 / 15, msg: R`חישבתם כאילו רק A זז. B מתקרב גם הוא.` }],
    "cv-08": [{ value: 10 * 12, msg: R`זה המרחק ש-<strong>B</strong> עבר. המקום שלו הוא $300-120$.` }],
    "cv-09": [{ value: 150 / (30 + 20), msg: R`חיברתם מהירויות – זה למפגש ממול. כאן שניהם באותו כיוון, אז הפער נסגר ב-$30-20$.` },
              { value: 150 / 30, msg: R`חישבתם כאילו המכונית עומדת. היא בורחת ב-$20\text{ m/s}$.` }],
    "cv-10": [{ value: 100 + 60, msg: R`זו <strong>הדרך</strong>. ההעתק = מקום סופי פחות מקום התחלתי.` }],
    "cv-11": [{ value: 160 / 40, msg: R`זו המהירות <strong>הסקלרית</strong> הממוצעת (דרך ÷ זמן). מהירות ממוצעת = העתק ÷ זמן.` }],
    "ca-01": [{ value: 2 + 5, msg: R`חיברתם $a+t$. התאוצה אומרת כמה מהירות מתווספת <strong>בכל שנייה</strong>: $2\cdot5$.` },
              { value: 5 / 2, msg: R`חילקתם. בכל שנייה מתווספים $2\text{ m/s}$, במשך $5$ שניות.` }],
    "ca-02": [{ value: -50, msg: R`יצא שלילי כי הצבתם $a=+4$. בבלימה התאוצה <strong>נגד</strong> התנועה: $a=-4$.` },
              { value: 400 / 4, msg: R`שכחתם את ה-$2$ ב-$2a\Delta x$.` },
              { value: 20 / 4, msg: R`זה <strong>זמן</strong> הבלימה ($5\text{ s}$), לא המרחק.` }],
    "ca-04": [{ value: 5, msg: R`הגודל נכון, הסימן לא. המכונית <strong>בולמת</strong>, אז התאוצה נגד כיוון התנועה – שלילית.` },
              { value: -20, msg: R`זה $\Delta v$. תאוצה היא $\Delta v$ <strong>בכל שנייה</strong> – צריך לחלק בזמן.` },
              { value: -80, msg: R`כפלתם בזמן. $a=\frac{\Delta v}{t}$ – מחלקים.` },
              { value: -0.2, msg: R`הפכתם את השבר: $\frac{t}{\Delta v}$. צריך $\frac{\Delta v}{t}$.` },
              { value: -18, msg: R`לא המרתם: $72\text{ km/h}=20\text{ m/s}$.` }],
    "ca-05": [{ value: 4 * 9, msg: R`שכחתם את ה-$\frac12$ ב-$\frac12at^2$.` },
              { value: 4 * 3, msg: R`זו <strong>המהירות</strong> אחרי $3\text{ s}$ ($at$), לא המרחק.` }],
    "ca-06": [{ value: 121, msg: R`זה $v^2$. נשאר להוציא שורש.` },
              { value: Math.sqrt(25 + 2 * 24), msg: R`שכחתם את ה-$2$ ב-$2a\Delta x$.` }],
    "ca-07": [{ value: 10 * 3, msg: R`השתמשתם רק במהירות הסופית – כאילו הגוף נסע כל הזמן ב-$10$. הוא התחיל ב-$4$.` },
              { value: 4 * 3, msg: R`השתמשתם רק במהירות ההתחלתית. המהירות עלתה – השטח הוא טרפז.` },
              { value: 0.5 * 3 * 6, msg: R`חישבתם רק את המשולש העליון. יש גם מלבן מתחתיו ($4\cdot3$).` }],
    "ca-09": [{ value: 18, msg: R`זה <strong>ההעתק</strong>. הגוף חזר אחורה, והדרך סופרת גם את הדרך חזרה.` },
              { value: 24, msg: R`זה רק עד העצירה ב-$t=4\text{ s}$. אחר כך הוא נוסע עוד $6\text{ m}$ אחורה.` }],
    "ca-10": [{ value: 5, msg: R`שכחתם את ה-$\frac12$: $x_A=\frac12\cdot2\cdot t^2=t^2$, לא $2t^2$.` },
              { value: 100, msg: R`זה <strong>המקום</strong> של ההשגה, לא הזמן.` }]
  };

  /* ---------- "similar question" generators ----------
     variant(rnd) → { params, prompt, correctAnswer, mistakes, solutionSteps }
     The checker recomputes every answer from params independently. */
  const VARIANTS = {
    "cv-01": (rnd) => {
      const kmh = pick(rnd, [18, 36, 54, 72, 90, 108, 126, 144]);
      const v = kmh / 3.6;
      return {
        params: { kmh },
        prompt: R`מכונית נוסעת במהירות $${kmh}\text{ km/h}$. מה מהירותה ב-$\text{m/s}$?`,
        correctAnswer: v,
        hint: R`מ-$\text{km/h}$ ל-$\text{m/s}$ מחלקים ב-$3.6$.`,
        mistakes: [{ value: kmh * 3.6, msg: R`כפלתם ב-$3.6$. מ-$\text{km/h}$ ל-$\text{m/s}$ מחלקים.` }],
        solutionSteps: [R`$${kmh}\div3.6=${fmt(v)}\text{ m/s}$.`]
      };
    },
    "ca-04": (rnd) => {
      const kmh = pick(rnd, [36, 54, 72, 90, 108]), t = pick(rnd, [2, 4, 5]);
      const v0 = kmh / 3.6, a = -v0 / t;
      return {
        params: { kmh, t },
        prompt: R`מכונית נוסעת ב-$${kmh}\text{ km/h}$ בכיוון החיובי ונעצרת בבלימה אחידה תוך $${t}\text{ s}$. מהי התאוצה שלה (כולל סימן)?`,
        correctAnswer: a,
        hint: R`קודם ממירים ל-$\text{m/s}$. אחר כך $a=\frac{v-v_0}{t}$ עם $v=0$. הסימן חשוב!`,
        mistakes: [
          { value: -a, msg: R`הסימן לא נכון: בבלימה התאוצה נגד כיוון התנועה – שלילית.` },
          { value: -v0, msg: R`זה $\Delta v$. צריך לחלק בזמן.` },
          { value: -v0 * t, msg: R`כפלתם בזמן במקום לחלק.` },
          { value: -t / v0, msg: R`הפכתם את השבר.` },
          { value: -kmh / t, msg: R`לא המרתם $\text{km/h}$ ל-$\text{m/s}$.` }
        ],
        solutionSteps: [R`$v_0=${kmh}\div3.6=${fmt(v0)}\text{ m/s}$, $v=0$.`, R`$a=\frac{0-${fmt(v0)}}{${t}}=${fmt(a)}\text{ m/s}^2$.`]
      };
    },
    "ca-02": (rnd) => {
      const v0 = pick(rnd, [10, 12, 15, 16, 20, 24, 25, 30]), dec = pick(rnd, [2, 3, 4, 5, 6]);
      const d = (v0 * v0) / (2 * dec);
      return {
        params: { v0, dec },
        prompt: R`מכונית נוסעת ב-$${v0}\text{ m/s}$ ובולמת בתאוטה קבועה של $${dec}\text{ m/s}^2$ עד לעצירה. מהו מרחק הבלימה?`,
        correctAnswer: d,
        hint: R`בלימה → $a=-${dec}\text{ m/s}^2$, עצירה → $v=0$. אין זמן – איזו נוסחה?`,
        mistakes: [
          { value: -d, msg: R`יצא שלילי – הצבתם $a$ חיובי. בבלימה $a=-${dec}$.` },
          { value: 2 * d, msg: R`שכחתם את ה-$2$ ב-$2a\Delta x$.` },
          { value: v0 / dec, msg: R`זה זמן הבלימה, לא המרחק.` }
        ],
        solutionSteps: [R`$0=${v0}^2+2(-${dec})\Delta x$.`, R`$\Delta x=\frac{${v0 * v0}}{${2 * dec}}=${fmt(d)}\text{ m}$.`]
      };
    },
    "cv-07": (rnd) => {
      const xB = pick(rnd, [200, 240, 300, 360, 400, 450]), vA = pick(rnd, [8, 10, 12, 15, 20]), vB = pick(rnd, [5, 6, 9, 10]);
      const t = xB / (vA + vB);
      return {
        params: { xB, vA, vB },
        prompt: R`רוכב A יוצא מ-$x=0$ ב-$${vA}\text{ m/s}$ ימינה. באותו רגע רוכב B יוצא מ-$x=${xB}\text{ m}$ ב-$${vB}\text{ m/s}$ שמאלה. אחרי כמה שניות ייפגשו?`,
        correctAnswer: t,
        hint: R`$x_A=${vA}t$, ו-$x_B=${xB}-${vB}t$ (מינוס כי B נוסע שמאלה). השוו.`,
        mistakes: [
          ...(vA !== vB ? [{ value: xB / (vA - vB), msg: R`חיסרתם מהירויות. הם נוסעים זה לקראת זה – הפער נסגר ב-$${vA}+${vB}$ בכל שנייה.` }] : []),
          { value: xB / vA, msg: R`חישבתם כאילו רק A זז.` }
        ],
        solutionSteps: [R`$${vA}t=${xB}-${vB}t\Rightarrow${vA + vB}t=${xB}$.`, R`$t=${fmt(t)}\text{ s}$.`]
      };
    },
    "vec-05": (rnd) => {
      // redraw until the two misconception answers are clearly different from the right one
      let A, B, R2;
      for (let k = 0; k < 50; k++) {
        A = pick(rnd, [[3, 4], [2, 5], [4, 1], [5, 2], [1, 3]]); B = pick(rnd, [[-1, 2], [2, -3], [-4, 1], [1, 1], [-2, -2]]);
        R2 = hyp(A[0] + B[0], A[1] + B[1]);
        const m1 = hyp(...A) + hyp(...B), m2 = hyp(A[0] - B[0], A[1] - B[1]);
        if (Math.abs(m1 - R2) > 0.3 && Math.abs(m2 - R2) > 0.3 && Math.abs(m1 - m2) > 0.3) break;
      }
      return {
        params: { A, B },
        prompt: R`נתון $\vec{A}=(${A[0]},${A[1]})$ ו-$\vec{B}=(${B[0]},${B[1]})$. מה הגודל של $\vec{A}+\vec{B}$? (שתי ספרות אחרי הנקודה)`,
        correctAnswer: R2,
        hint: R`חברו כל ציר בנפרד, ורק אז פיתגורס.`,
        mistakes: [
          { value: hyp(...A) + hyp(...B), msg: R`חיברתם את הגדלים. מחברים קודם רכיבים.` },
          { value: hyp(A[0] - B[0], A[1] - B[1]), msg: R`זה $|\vec{A}-\vec{B}|$. בדקו סימנים.` }
        ],
        solutionSteps: [R`$R_x=${A[0]}+(${B[0]})=${A[0] + B[0]}$, $R_y=${A[1]}+(${B[1]})=${A[1] + B[1]}$.`, R`$R=\sqrt{${(A[0] + B[0]) ** 2}+${(A[1] + B[1]) ** 2}}\approx${fmt(R2)}$.`]
      };
    }
  };

  /* ---------- new interaction types ---------- */
  const NEW = [
    {
      id: "ca-15", module: "acceleration", skill: "ca-concept", difficulty: 1, type: "mcq",
      prompt: R`מה המשמעות של תאוצה $a=3\text{ m/s}^2$?`,
      options: [
        R`הגוף עובר $3$ מטרים בכל שנייה`,
        R`המהירות של הגוף גדלה ב-$3\text{ m/s}$ בכל שנייה`,
        R`אחרי $3$ שניות הגוף עוצר`,
        R`הגוף נוסע במהירות קבועה של $3\text{ m/s}$`
      ],
      correctIndex: 1,
      optionNotes: [
        R`"$3$ מטרים בכל שנייה" זו <strong>מהירות</strong> ($3\text{ m/s}$), לא תאוצה. תאוצה מתארת שינוי של מהירות.`,
        "",
        R`תאוצה חיובית לא גורמת לעצירה – וגם לא קובעת מתי משהו קורה. היא אומרת בכמה משתנה המהירות בכל שנייה.`,
        R`מהירות קבועה פירושה $a=0$. כאן $a=3$, אז המהירות משתנה.`
      ],
      hint: R`קראו את היחידה: $\text{m/s}^2$ = "$\text{m/s}$ בכל שנייה". מה משתנה ב-$3\text{ m/s}$?`,
      solutionSteps: [R`$a=\frac{\Delta v}{\Delta t}$: שינוי המהירות בכל שנייה.`, R`$a=3\text{ m/s}^2$ ⇐ בכל שנייה המהירות גדלה ב-$3\text{ m/s}$.`]
    },
    {
      id: "vec-11", module: "vectors", skill: "vec-add", difficulty: 1, type: "vector",
      prompt: R`בנו את השקול $\vec{R}=\vec{A}+\vec{B}$: גררו את החץ הירוק (או הקלידו את הרכיבים).`,
      A: { x: 4, y: 1 }, B: { x: -1, y: 3 }, op: "add",
      hint: R`חברו כל ציר בנפרד: $R_x=A_x+B_x$, $R_y=A_y+B_y$. או בציור: הזיזו את $\vec{B}$ לראש של $\vec{A}$.`,
      solutionSteps: [R`$R_x=4+(-1)=3$.`, R`$R_y=1+3=4$.`, R`$\vec{R}=(3,4)$, ואורכו $5$.`]
    },
    {
      id: "vec-12", module: "vectors", skill: "vec-sub", difficulty: 2, type: "vector", trap: "חיסור",
      prompt: R`בנו את $\vec{R}=\vec{A}-\vec{B}$: גררו את החץ הירוק (או הקלידו את הרכיבים).`,
      A: { x: 2, y: 3 }, B: { x: 4, y: -1 }, op: "sub",
      hint: R`הפכו את $\vec{B}$ (זה $-\vec{B}=(-4,1)$) ואז חברו ל-$\vec{A}$.`,
      solutionSteps: [R`$-\vec{B}=(-4,1)$.`, R`$R_x=2+(-4)=-2$, $R_y=3+1=4$.`, R`$\vec{R}=(-2,4)$.`]
    },
    {
      id: "cv-12", module: "velocity", skill: "cv-graphs", difficulty: 2, type: "numeric",
      prompt: R`זהו גרף המקום-זמן של גוף. העבירו את העכבר (או האצבע) על הגרף כדי לקרוא ערכים. מהי מהירות הגוף?`,
      figure: { y: "x", unit: "m", points: [[0, 40], [8, 0]], tMax: 10 },
      unit: "m/s", correctAnswer: -5, tolerance: 0.05,
      mistakes: [{ value: 5, msg: R`הגודל נכון, אבל הקו <strong>יורד</strong> – המהירות שלילית.` },
                 { value: -8 / 40, msg: R`הפכתם את השבר. שיפוע = $\frac{\Delta x}{\Delta t}$.` },
                 { value: 40, msg: R`זה המקום ההתחלתי $x_0$, לא המהירות. המהירות היא השיפוע.` }],
      hint: R`המהירות היא השיפוע: $v=\frac{\Delta x}{\Delta t}$. קראו שתי נקודות על הקו.`,
      solutionSteps: [R`בנקודות $(0,40)$ ו-$(8,0)$: $\Delta x=0-40=-40\text{ m}$, $\Delta t=8\text{ s}$.`, R`$v=\frac{-40}{8}=-5\text{ m/s}$.`]
    },
    {
      id: "cv-13", module: "velocity", skill: "cv-disp", difficulty: 3, type: "numeric", trap: "דרך מול העתק",
      prompt: R`זהו גרף המקום-זמן של רוכב. מה <strong>הדרך</strong> הכוללת שעבר ב-$10$ השניות?`,
      figure: { y: "x", unit: "m", points: [[0, 0], [4, 20], [6, 20], [10, 0]], tMax: 10 },
      unit: "m", correctAnswer: 40, tolerance: 0.1,
      mistakes: [{ value: 0, msg: R`$0$ זה <strong>ההעתק</strong> – הוא חזר לנקודת ההתחלה. הדרך סופרת כל מטר שעבר.` },
                 { value: 20, msg: R`ספרתם רק את הדרך הלוך. הוא גם חזר $20\text{ m}$.` }],
      hint: R`חלקו לקטעים: עולה, אופקי (עומד), יורד. כמה מטרים בכל קטע?`,
      solutionSteps: [R`$0$–$4\text{ s}$: מ-$0$ ל-$20$ → $20\text{ m}$. $4$–$6\text{ s}$: עומד.`, R`$6$–$10\text{ s}$: מ-$20$ חזרה ל-$0$ → עוד $20\text{ m}$.`, R`דרך $=40\text{ m}$ (וההעתק $0$).`]
    },
    {
      id: "ca-12", module: "acceleration", skill: "ca-graphs", difficulty: 2, type: "numeric",
      prompt: R`זהו גרף מהירות-זמן. קראו ערכים מהגרף. מהי התאוצה?`,
      figure: { y: "v", unit: "m/s", points: [[0, 4], [3, 10]], tMax: 6 },
      unit: "m/s²", correctAnswer: 2, tolerance: 0.05,
      mistakes: [{ value: 21, msg: R`זה <strong>השטח</strong> (ההעתק). התאוצה היא <strong>השיפוע</strong>.` },
                 { value: 10 / 3, msg: R`חילקתם את המהירות הסופית בזמן. צריך את <strong>השינוי</strong>: $10-4$.` },
                 { value: 6, msg: R`זה $\Delta v$. נשאר לחלק בזמן.` }],
      hint: R`תאוצה = שיפוע של $v(t)$ = $\frac{\Delta v}{\Delta t}$.`,
      solutionSteps: [R`$\Delta v=10-4=6\text{ m/s}$, $\Delta t=3\text{ s}$.`, R`$a=\frac{6}{3}=2\text{ m/s}^2$.`]
    },
    {
      id: "ca-13", module: "acceleration", skill: "ca-graphs", difficulty: 3, type: "numeric", trap: "שטח מתחת לציר",
      prompt: R`זהו גרף מהירות-זמן של גוף. מה <strong>ההעתק</strong> שלו בין $t=0$ ל-$t=6\text{ s}$?`,
      figure: { y: "v", unit: "m/s", points: [[0, 12], [4, 0], [6, -6]], tMax: 6 },
      unit: "m", correctAnswer: 18, tolerance: 0.1,
      mistakes: [{ value: 30, msg: R`זו <strong>הדרך</strong>. השטח <strong>מתחת</strong> לציר הזמן נספר כשלילי בהעתק.` },
                 { value: 24, msg: R`ספרתם רק עד $t=4\text{ s}$. אחר כך הגוף נוסע אחורה.` }],
      hint: R`ההעתק = שטח מעל הציר פחות שטח מתחת לציר. יש שני משולשים.`,
      solutionSteps: [R`משולש מעל הציר: $\frac12\cdot4\cdot12=24\text{ m}$.`, R`משולש מתחת לציר: $\frac12\cdot2\cdot6=6\text{ m}$ – נספר כ-$-6$.`, R`העתק $=24-6=18\text{ m}$.`]
    },
    {
      id: "ca-14", module: "acceleration", skill: "ca-eq", difficulty: 2, type: "multi",
      prompt: R`מכונית נוסעת ב-$20\text{ m/s}$ ונעצרת בבלימה אחידה אחרי $4\text{ s}$. נפתור בשלבים.`,
      parts: [
        { prompt: R`<strong>שלב 1:</strong> מהי התאוצה (כולל סימן)?`, unit: "m/s²", correctAnswer: -5, tolerance: 0.05,
          mistakes: [{ value: 5, msg: R`הסימן: המכונית בולמת, התאוצה נגד התנועה – שלילית.` },
                     { value: -20, msg: R`זה $\Delta v$. תאוצה היא $\Delta v$ בכל שנייה – חלקו בזמן.` },
                     { value: -80, msg: R`כפלתם בזמן במקום לחלק.` },
                     { value: -0.2, msg: R`הפכתם את השבר: צריך $\frac{\Delta v}{t}$.` },
                     { value: 0, msg: R`$0$ זו המהירות <strong>הסופית</strong>, לא התאוצה.` }],
          hint: R`$a=\frac{v-v_0}{t}$, עם $v=0$.` },
        { prompt: R`<strong>שלב 2:</strong> מה מרחק הבלימה?`, unit: "m", correctAnswer: 40, tolerance: 0.1,
          mistakes: [{ value: 80, msg: R`זה $v_0\cdot t$ – כאילו המכונית לא האטה בכלל.` },
                     { value: 120, msg: R`הצבתם $a=+5$. עם $a=-5$: $20\cdot4-\frac12\cdot5\cdot16$.` },
                     { value: 160, msg: R`שכחתם את ה-$\frac12$ ואת סימן התאוצה.` }],
          hint: R`הכי קצר: מהירות ממוצעת $\frac{v_0+v}{2}$ כפול הזמן.` }
      ],
      hint: R`קודם התאוצה, אחר כך המרחק.`,
      solutionSteps: [R`$a=\frac{0-20}{4}=-5\text{ m/s}^2$.`, R`$\Delta x=\frac{20+0}{2}\cdot4=40\text{ m}$.`]
    }
  ];

  PHYS.questions.push(...NEW);
  for (const q of PHYS.questions) {
    if (!q.skill) q.skill = SKILL[q.id];
    if (!q.mistakes && MISTAKES[q.id]) q.mistakes = MISTAKES[q.id];
    if (VARIANTS[q.id]) q.variant = VARIANTS[q.id];
  }

  PHYS.difficultyLabel = { 1: "בסיסי", 2: "בינוני", 3: "אתגר" };
})();

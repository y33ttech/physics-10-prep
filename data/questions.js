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

  PHYS.difficultyLabel = { 1: "בסיסי", 2: "בינוני", 3: "אתגר" };
})();

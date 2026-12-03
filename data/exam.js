/* ============================================================
   Exam-style problems: one situation, several sub-questions,
   credit per part. Some include information that isn't needed
   (as real exams do). They appear in exams and in practice.
   Every answer and mistake value is recomputed by
   tools/check-questions.js.
   ============================================================ */
window.PHYS = window.PHYS || {};

(function () {
  const R = String.raw;
  const hyp = Math.hypot;

  PHYS.examProblems = [
    {
      id: "ex-vec-1", module: "vectors", skill: "vec-comp", difficulty: 2, type: "multi", exam: true,
      prompt: R`מטייל הולך $40\text{ m}$ מזרחה, אחר כך $30\text{ m}$ צפונה, ואחר כך $10\text{ m}$ מערבה. התיק שלו שוקל $6\text{ kg}$. (מזרח = $+x$, צפון = $+y$)`,
      parts: [
        { prompt: R`(א) מהו הרכיב $R_x$ של ההעתק הכולל?`, unit: "m", correctAnswer: 40 - 10, tolerance: 0.05, skill: "vec-comp",
          mistakes: [{ value: 40 + 10, msg: R`חיברתם את $10\text{ m}$ מערבה כחיובי. מערבה = כיוון $-x$.` }],
          hint: R`חברו רק את הקטעים האופקיים, עם סימן.` },
        { prompt: R`(ב) מהו הרכיב $R_y$?`, unit: "m", correctAnswer: 30, tolerance: 0.05, skill: "vec-comp",
          mistakes: [{ value: 0, msg: R`הקטע צפונה הוא הרכיב האנכי היחיד.` }],
          hint: R`רק קטע אחד אנכי.` },
        { prompt: R`(ג) מהו גודל ההעתק הכולל?`, unit: "m", correctAnswer: hyp(30, 30), tolerance: 0.1, skill: "vec-comp",
          mistakes: [{ value: 40 + 30 + 10, msg: R`זו <strong>הדרך</strong>. ההעתק הוא החץ מההתחלה לסוף: $\sqrt{R_x^2+R_y^2}$.` },
                     { value: hyp(50, 30), msg: R`חישבתם עם $R_x=50$ – הקטע מערבה צריך להיות שלילי.` }],
          hint: R`פיתגורס על $R_x$ ו-$R_y$.` },
        { prompt: R`(ד) מהי זווית ההעתק מעל ציר $x$ החיובי (במעלות)?`, unit: "°", correctAnswer: 45, tolerance: 0.5, skill: "vec-comp",
          mistakes: [{ value: 135, msg: R`$R_x$ חיובי, אז הווקטור ברביע <strong>הראשון</strong>.` }],
          hint: R`$\tan\theta=\frac{R_y}{R_x}$.` }
      ],
      hint: R`כתבו כל קטע כווקטור $(x,y)$ וחברו. משקל התיק לא רלוונטי.`,
      solutionSteps: [R`$\vec{R}=(40,0)+(0,30)+(-10,0)=(30,30)$.`, R`$|\vec{R}|=\sqrt{30^2+30^2}\approx42.43\text{ m}$, $\tan\theta=1\Rightarrow\theta=45^\circ$.`, R`משקל התיק לא משפיע על ההעתק.`]
    },
    {
      id: "ex-vec-2", module: "vectors", skill: "vec-sub", difficulty: 3, type: "multi", exam: true,
      prompt: R`כדור נע במהירות $\vec{v}_1=(6,0)\text{ m/s}$. אחרי שהוא פוגע בקיר משופע מהירותו $\vec{v}_2=(0,8)\text{ m/s}$. שינוי המהירות הוא $\Delta\vec{v}=\vec{v}_2-\vec{v}_1$.`,
      parts: [
        { prompt: R`(א) מהו $\Delta v_x$?`, unit: "m/s", correctAnswer: 0 - 6, tolerance: 0.05, skill: "vec-sub",
          mistakes: [{ value: 6, msg: R`הסדר: $\Delta v_x=v_{2x}-v_{1x}=0-6$. סוף פחות התחלה.` }],
          hint: R`$\Delta v_x=v_{2x}-v_{1x}$.` },
        { prompt: R`(ב) מהו $\Delta v_y$?`, unit: "m/s", correctAnswer: 8 - 0, tolerance: 0.05, skill: "vec-sub",
          mistakes: [{ value: -8, msg: R`הסדר: סוף פחות התחלה, $8-0$.` }],
          hint: R`$\Delta v_y=v_{2y}-v_{1y}$.` },
        { prompt: R`(ג) מהו הגודל $|\Delta\vec{v}|$?`, unit: "m/s", correctAnswer: hyp(6, 8), tolerance: 0.05, skill: "vec-sub",
          mistakes: [{ value: 8 - 6, msg: R`חיסרתם <strong>גדלים</strong> ($8-6$). מחסרים וקטורים – רכיב-רכיב – ורק אז מחשבים גודל.` },
                     { value: 6 + 8, msg: R`חיברתם גדלים. $|\Delta\vec{v}|=\sqrt{\Delta v_x^2+\Delta v_y^2}$.` }],
          hint: R`פיתגורס על שני הרכיבים.` }
      ],
      hint: R`חיסור וקטורים – כל רכיב בנפרד.`,
      solutionSteps: [R`$\Delta\vec{v}=(0-6,\;8-0)=(-6,8)$.`, R`$|\Delta\vec{v}|=\sqrt{36+64}=10\text{ m/s}$. גודל המהירות השתנה מ-$6$ ל-$8$, אבל השינוי הוא $10$ – כי גם הכיוון השתנה.`]
    },
    {
      id: "ex-cv-1", module: "velocity", skill: "cv-meet", difficulty: 3, type: "multi", exam: true,
      prompt: R`רכבת A יוצאת מתחנה א' במהירות קבועה של $72\text{ km/h}$. באותו רגע רכבת B יוצאת מתחנה ב', הנמצאת $3\text{ km}$ מתחנה א', במהירות קבועה של $54\text{ km/h}$ לכיוון רכבת A. ברכבת A יש $8$ קרונות.`,
      parts: [
        { prompt: R`(א) מהי מהירות רכבת A ב-$\text{m/s}$?`, unit: "m/s", correctAnswer: 72 / 3.6, tolerance: 0.05, skill: "cv-units",
          mistakes: [{ value: 72 * 3.6, msg: R`כפלתם ב-$3.6$ – מ-$\text{km/h}$ ל-$\text{m/s}$ מחלקים.` }],
          hint: R`מחלקים ב-$3.6$.` },
        { prompt: R`(ב) אחרי כמה שניות הרכבות ייפגשו?`, unit: "s", correctAnswer: 3000 / (72 / 3.6 + 54 / 3.6), tolerance: 0.2, skill: "cv-meet",
          mistakes: [{ value: 3000 / (72 + 54), msg: R`לא המרתם את המהירויות ל-$\text{m/s}$ (או את המרחק למטרים).` },
                     { value: 3000 / (72 / 3.6 - 54 / 3.6), msg: R`חיסרתם מהירויות – זה למרדף. כאן הן נוסעות זו לקראת זו.` },
                     { value: 3 / (72 / 3.6 + 54 / 3.6), msg: R`השארתם את המרחק בקילומטרים: $3\text{ km}=3000\text{ m}$.` }],
          hint: R`הפער של $3000\text{ m}$ נסגר בקצב של $v_A+v_B$.` },
        { prompt: R`(ג) באיזה מרחק מתחנה א' הן ייפגשו (במטרים)?`, unit: "m", correctAnswer: (72 / 3.6) * (3000 / (72 / 3.6 + 54 / 3.6)), tolerance: 1, skill: "cv-meet",
          mistakes: [{ value: (54 / 3.6) * (3000 / (72 / 3.6 + 54 / 3.6)), msg: R`זה המרחק ש-<strong>B</strong> עברה – כלומר המרחק מתחנה ב'.` },
                     { value: 1500, msg: R`המפגש לא באמצע – A מהירה יותר.` }],
          hint: R`$x_A=v_A\cdot t$.` }
      ],
      hint: R`ממירים הכל ל-$\text{m}$ ו-$\text{m/s}$. מספר הקרונות לא רלוונטי.`,
      solutionSteps: [R`$v_A=72\div3.6=20\text{ m/s}$, $v_B=54\div3.6=15\text{ m/s}$.`, R`$20t=3000-15t\Rightarrow t=\frac{3000}{35}\approx85.7\text{ s}$.`, R`$x=20\cdot85.7\approx1714\text{ m}$ מתחנה א'.`]
    },
    {
      id: "ex-cv-2", module: "velocity", skill: "cv-graphs", difficulty: 2, type: "multi", exam: true,
      prompt: R`זהו גרף המקום-זמן של רוכב אופניים. קראו ערכים מהגרף.`,
      figure: { y: "x", unit: "m", points: [[0, 10], [4, 30], [6, 30], [10, -10]], tMax: 10 },
      parts: [
        { prompt: R`(א) מהי המהירות בין $t=0$ ל-$t=4\text{ s}$?`, unit: "m/s", correctAnswer: (30 - 10) / 4, tolerance: 0.05, skill: "cv-graphs",
          mistakes: [{ value: 30 / 4, msg: R`חילקתם את המקום $x$ ולא את <strong>השינוי</strong> $\Delta x=30-10$.` }],
          hint: R`שיפוע = $\frac{\Delta x}{\Delta t}$.` },
        { prompt: R`(ב) מהי המהירות בין $t=6$ ל-$t=10\text{ s}$?`, unit: "m/s", correctAnswer: (-10 - 30) / 4, tolerance: 0.05, skill: "cv-graphs",
          mistakes: [{ value: 10, msg: R`הקו <strong>יורד</strong> – המהירות שלילית.` }],
          hint: R`שיפוע של קו יורד.` },
        { prompt: R`(ג) מהו ההעתק הכולל בין $0$ ל-$10\text{ s}$?`, unit: "m", correctAnswer: -10 - 10, tolerance: 0.05, skill: "cv-disp",
          mistakes: [{ value: 20 + 40, msg: R`זו <strong>הדרך</strong>. העתק = מקום סופי פחות מקום התחלתי.` },
                     { value: -10, msg: R`זה המקום הסופי. ההעתק הוא $-10-10$.` }],
          hint: R`$\Delta x=x(10)-x(0)$.` },
        { prompt: R`(ד) מהי הדרך הכוללת?`, unit: "m", correctAnswer: 20 + 40, tolerance: 0.05, skill: "cv-disp",
          mistakes: [{ value: 20, msg: R`זה גודל ההעתק. דרך = כל המטרים שנעברו, בכל הכיוונים.` },
                     { value: -20, msg: R`זה ההעתק. דרך תמיד חיובית וסופרת גם את הדרך חזרה.` }],
          hint: R`$20\text{ m}$ קדימה, ואז מ-$30$ ל-$-10$.` }
      ],
      hint: R`שיפוע לכל קטע; העתק = סוף פחות התחלה; דרך = סכום כל התנועות.`,
      solutionSteps: [R`$0$–$4$: $\frac{30-10}{4}=5\text{ m/s}$. $4$–$6$: עומד. $6$–$10$: $\frac{-10-30}{4}=-10\text{ m/s}$.`, R`העתק: $-10-10=-20\text{ m}$. דרך: $20+40=60\text{ m}$.`]
    },
    {
      id: "ex-ca-1", module: "acceleration", skill: "ca-eq", difficulty: 3, type: "multi", exam: true,
      prompt: R`נהג נוסע ב-$20\text{ m/s}$ ורואה מכשול. זמן התגובה שלו $0.8\text{ s}$ – בזמן הזה הוא עדיין נוסע במהירות קבועה. אחר כך הוא בולם בתאוטה קבועה של $5\text{ m/s}^2$ עד לעצירה. מסת המכונית $1200\text{ kg}$.`,
      parts: [
        { prompt: R`(א) איזה מרחק עברה המכונית בזמן התגובה?`, unit: "m", correctAnswer: 20 * 0.8, tolerance: 0.05, skill: "cv-motion",
          mistakes: [{ value: 20 / 0.8, msg: R`חילקתם. מרחק = מהירות $\times$ זמן.` }],
          hint: R`בזמן התגובה – מהירות קבועה.` },
        { prompt: R`(ב) מהו מרחק הבלימה (מהרגע שהתחיל לבלום)?`, unit: "m", correctAnswer: (20 * 20) / (2 * 5), tolerance: 0.1, skill: "ca-eq",
          mistakes: [{ value: (20 * 20) / 5, msg: R`שכחתם את ה-$2$ ב-$2a\Delta x$.` },
                     { value: -(20 * 20) / (2 * 5), msg: R`יצא שלילי – הצבתם $a$ חיובי. בבלימה $a=-5$.` }],
          hint: R`$v^2=v_0^2+2a\Delta x$ עם $v=0$.` },
        { prompt: R`(ג) מהו מרחק העצירה הכולל?`, unit: "m", correctAnswer: 20 * 0.8 + (20 * 20) / (2 * 5), tolerance: 0.1, skill: "ca-eq",
          mistakes: [{ value: (20 * 20) / (2 * 5), msg: R`שכחתם את המרחק שנעבר בזמן התגובה.` }],
          hint: R`תגובה + בלימה.` },
        { prompt: R`(ד) כמה זמן נמשכה הבלימה עצמה?`, unit: "s", correctAnswer: 20 / 5, tolerance: 0.05, skill: "ca-eq",
          mistakes: [{ value: 5 / 20, msg: R`הפכתם את השבר: $t=\frac{v_0}{|a|}$.` },
                     { value: 20 / 5 + 0.8, msg: R`זה הזמן הכולל עם זמן התגובה. שאלו רק על הבלימה.` }],
          hint: R`$v=v_0+at$ עם $v=0$.` }
      ],
      hint: R`שני שלבים: מהירות קבועה ואז תאוצה קבועה. המסה לא נחוצה.`,
      solutionSteps: [R`תגובה: $20\cdot0.8=16\text{ m}$.`, R`בלימה: $0=20^2+2(-5)\Delta x\Rightarrow\Delta x=40\text{ m}$, ונמשכת $\frac{20}{5}=4\text{ s}$.`, R`סה״כ: $16+40=56\text{ m}$. המסה לא משפיעה על החישוב.`]
    },
    {
      id: "ex-ca-2", module: "acceleration", skill: "ca-sign", difficulty: 3, type: "multi", exam: true,
      prompt: R`גוף נמצא ב-$t=0$ במקום $x_0=0$, עם מהירות $v_0=-8\text{ m/s}$ ותאוצה קבועה $a=+2\text{ m/s}^2$.`,
      parts: [
        { prompt: R`(א) באיזה זמן הגוף עוצר לרגע?`, unit: "s", correctAnswer: 8 / 2, tolerance: 0.05, skill: "ca-sign",
          mistakes: [{ value: -4, msg: R`זמן לא שלילי: $0=-8+2t\Rightarrow t=4$.` }],
          hint: R`$v=v_0+at=0$.` },
        { prompt: R`(ב) מהו מקומו ב-$t=6\text{ s}$?`, unit: "m", correctAnswer: -8 * 6 + 0.5 * 2 * 36, tolerance: 0.05, skill: "ca-sign",
          mistakes: [{ value: 8 * 6 - 0.5 * 2 * 36, msg: R`הסימנים הפוכים: $v_0$ שלילי ו-$a$ חיובי.` },
                     { value: -8 * 6 - 0.5 * 2 * 36, msg: R`הצבתם $a$ שלילי. כאן $a=+2$.` }],
          hint: R`$x=x_0+v_0t+\frac12at^2$ – עם הסימנים.` },
        { prompt: R`(ג) מהי הדרך שעבר הגוף ב-$6$ השניות?`, unit: "m", correctAnswer: 16 + 4, tolerance: 0.1, skill: "ca-sign",
          mistakes: [{ value: 12, msg: R`זה גודל ההעתק. הגוף הסתובב ב-$t=4$, והדרך סופרת את שני הכיוונים.` },
                     { value: 16, msg: R`ספרתם רק עד העצירה. אחר כך הוא חוזר עוד $4\text{ m}$.` }],
          hint: R`עד העצירה: $|x(4)|$. אחר כך: $|x(6)-x(4)|$.` }
      ],
      hint: R`התאוצה נגד המהירות ⇐ מאט, עוצר, ואז חוזר.`,
      solutionSteps: [R`$0=-8+2t\Rightarrow t=4\text{ s}$, ושם $x(4)=-32+16=-16\text{ m}$.`, R`$x(6)=-48+36=-12\text{ m}$.`, R`דרך: $16$ עד העצירה ועוד $|-12-(-16)|=4$ ⇐ $20\text{ m}$.`]
    },
    {
      id: "ex-ca-3", module: "acceleration", skill: "ca-graphs", difficulty: 2, type: "multi", exam: true,
      prompt: R`זהו גרף המהירות-זמן של רכבת קלה בין שתי תחנות (מסילה ישרה ואופקית). קראו ערכים מהגרף.`,
      figure: { y: "v", unit: "m/s", points: [[0, 0], [3, 12], [7, 12], [9, 0]], tMax: 10 },
      parts: [
        { prompt: R`(א) מהי התאוצה בשלוש השניות הראשונות?`, unit: "m/s²", correctAnswer: 12 / 3, tolerance: 0.05, skill: "ca-graphs",
          mistakes: [{ value: 12, msg: R`זה $\Delta v$. תאוצה = $\frac{\Delta v}{\Delta t}$.` }],
          hint: R`שיפוע הקטע הראשון.` },
        { prompt: R`(ב) מהי התאוצה בין $t=7$ ל-$t=9\text{ s}$?`, unit: "m/s²", correctAnswer: (0 - 12) / 2, tolerance: 0.05, skill: "ca-graphs",
          mistakes: [{ value: 6, msg: R`המהירות <strong>יורדת</strong> – התאוצה שלילית.` }],
          hint: R`שיפוע של קו יורד.` },
        { prompt: R`(ג) מהו ההעתק הכולל?`, unit: "m", correctAnswer: 0.5 * 3 * 12 + 4 * 12 + 0.5 * 2 * 12, tolerance: 0.1, skill: "ca-graphs",
          mistakes: [{ value: 12 * 9, msg: R`חישבתם מלבן $12\cdot9$. בהתחלה ובסוף המהירות קטנה מ-$12$ – אלה משולשים.` },
                     { value: 4 * 12, msg: R`חישבתם רק את הקטע האמצעי. גם המשולשים הם העתק.` }],
          hint: R`שטח: משולש + מלבן + משולש.` },
        { prompt: R`(ד) מהי המהירות הממוצעת בכל התנועה?`, unit: "m/s", correctAnswer: (0.5 * 3 * 12 + 4 * 12 + 0.5 * 2 * 12) / 9, tolerance: 0.05, skill: "ca-graphs",
          mistakes: [{ value: 6, msg: R`חישבתם $\frac{0+12}{2}$ – זה נכון רק לתאוצה <strong>קבועה</strong> לאורך כל הדרך. כאן: העתק ÷ זמן.` },
                     { value: 12, msg: R`זו המהירות המרבית, לא הממוצעת.` }],
          hint: R`העתק כולל ÷ זמן כולל.` }
      ],
      hint: R`שיפוע = תאוצה, שטח = העתק.`,
      solutionSteps: [R`$a_1=\frac{12}{3}=4\text{ m/s}^2$, $a_3=\frac{0-12}{2}=-6\text{ m/s}^2$.`, R`העתק: $18+48+12=78\text{ m}$.`, R`$\bar v=\frac{78}{9}\approx8.67\text{ m/s}$.`]
    }
  ];

  PHYS.questions.push(...PHYS.examProblems);
})();

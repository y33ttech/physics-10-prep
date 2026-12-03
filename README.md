# פיזיקה י' – וקטורים וקינמטיקה

A self-paced Hebrew (RTL) physics course for a 10th grader: **vectors**, **constant velocity**, **constant acceleration** (horizontal motion only, no free fall).
Live at <https://bagruyot.online> (custom domain via the `CNAME` file; DNS at Namecheap points to GitHub Pages; the old y33ttech.github.io/physics-10-prep address redirects there).

The course is built around **12 guided lessons**, each covering one idea in small steps:
**predict** (not scored) → **see it** in a simulation set up for that idea → **why** it happens → a **challenge** in the simulation (checked automatically) → **questions**.

Around the lessons:

- **Practice:** 40 questions of five kinds: multiple choice, numeric, build-the-vector, read-the-graph and multi-step.
  - A wrong answer that matches a known mistake gets its own explanation.
  - Hints come in levels.
  - Some questions offer "try a similar one" with new numbers.
- **Mastery:** tracked per skill, from first-attempt answers. Hints cost a little; revealing the solution scores almost nothing. The home page suggests the next lesson and focused practice for weak skills.
- **Summary, worked examples, free-play lab, formula sheet and videos:** kept as references.

Static HTML/CSS/JS. There is no build step to *run* the site, but run `tools/build.js` after editing content (see below).

## Structure

```
index.html                 app shell + generated static copy of the content (for no-JS readers)
styles/custom.css          "lab notebook" design system: graph-paper light theme (default), night-lab dark theme;
                           canvas code reads colour tokens by name (--vel, --acc, --res, --vecA, --vecB, …)
data/curriculum.js         modules, intuition, notes, formulas, videos, worked examples, skills, formula sheet
data/questions.js          question bank: misconception answers, similar-question generators, new types
data/lessons.js            the 12 guided lessons (steps, challenges with known solutions)
data/exam.js               exam-style multi-part problems (credit per part, some with irrelevant data)
js/exam-core.js            exam logic without DOM: choose questions, grade, diagnose (also used by the checker)
js/exam.js                 exam mode screens: #exam setup + history, #exam/run, #exam/report-N
js/icons.js                one line-icon set (PHYS.icon) – used instead of emojis
js/sim-angle.js            angle explorer: why A_x = A cos θ (used in the components lesson)
js/sim-vectors.js          vector sandbox (presets, locks, state API for lessons)
js/sim-kinematics.js       1D motion lab (track + x(t), v(t), a(t), two-body meeting)
js/mastery.js              per-skill mastery, lesson progress, recommendation, migration from v1
js/quiz-engine.js          question cards: all types, feedback, hint ladder, variants
js/lesson-engine.js        full-screen lesson workspace: steps column + simulation stage, one step at a time
js/equation-picker.js      "which equation?" helper for constant acceleration
js/app.js                  routing (#module, #module/lessonId, #module/practice-skillId), home, header, drawer
tools/build.js             writes the static copy + version stamps into index.html
tools/check-questions.js   checks the whole course (see below)
```

## Editing content

1. Edit `data/*.js`. Write math between `$...$`, and **keep Hebrew outside the math**.
2. Run:
   ```
   node tools/build.js
   node tools/check-questions.js
   ```
   The checker recomputes every numeric answer and every similar-question generator independently. It also confirms that:
   - misconception values never collide with the answer or with each other;
   - each challenge fails at its start and passes at its known solution, and that solution is reachable with the sliders;
   - no formula contains Hebrew;
   - the static copy in `index.html` is up to date.

   A new numeric question needs an entry in the checker's `expected` map. A new generator needs one in `variantCheck`.
3. Commit and push. GitHub Pages updates within a minute or two.

## Run locally

```
python -m http.server 8517
```

Then open http://localhost:8517

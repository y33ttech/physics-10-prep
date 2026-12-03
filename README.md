# פיזיקה י' – וקטורים וקינמטיקה

A self-paced Hebrew (RTL) physics site for a 10th grader: **vectors**, **constant velocity**, **constant acceleration** (horizontal motion only, no free fall).
Each module follows the same loop: **Learn → Watch → Play → Practice**.

Static HTML/CSS/JS, no build step, so it runs as-is on GitHub Pages.

## Structure

```
index.html              app shell, tabs, formula drawer
styles/custom.css       RTL design, dark/light themes
data/curriculum.js      notes, formulas, videos, worked examples, formula sheet
data/questions.js       quiz bank (numeric + multiple choice, hint, step-by-step solution)
js/app.js               routing, progress (localStorage), theme, drawer, module pages
js/sim-vectors.js       vector sandbox (drag arrows, A+B / A−B, head-to-tail animation)
js/sim-kinematics.js    1D motion lab (track + x(t), v(t), a(t), presets, two-body meeting)
js/quiz-engine.js       answer checking, trap feedback, hint → solution reveal
tools/check-questions.js  recomputes every answer independently
```

## Run locally

YouTube embeds need a real web server (not a double-clicked file):

```
python -m http.server 8517
```

Then open http://localhost:8517

## Add or edit a question

Copy an object in `data/questions.js`. Math goes between `$...$` (KaTeX). Then run:

```
node tools/check-questions.js
```

For a new numeric question, add its independent recomputation to the `expected` map in that script, or the check fails.

## Deploy to GitHub Pages

1. Create a public repository, for example `physics-10-prep`, and push these files to `main`, with `index.html` at the root.
2. On GitHub, open **Settings → Pages**. Under **Source**, choose **Deploy from a branch**, then pick `main` and `/ (root)`.
3. After a minute or two the site is live at `https://<username>.github.io/physics-10-prep/`.

All paths are relative, and `.nojekyll` is included, so nothing else needs configuring.

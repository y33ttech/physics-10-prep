/* ============================================================
   Mastery: what the student can actually do, per skill.
   - Each assessed item (question, variant, challenge) stores the
     score of its first resolution in that sitting.
   - Skill mastery = average of the last 6 scores for that skill,
     shown only once there are at least 2.
   - Lessons store how far the student got.
   Old completion data (phys10-progress-v1) is migrated, not wiped.
   ============================================================ */
window.PHYS = window.PHYS || {};

(function () {
  const KEY = "phys10-mastery-v2";
  const OLD = "phys10-progress-v1";
  const MIN_EVIDENCE = 2;
  const WINDOW = 6;

  function load() {
    try {
      const d = JSON.parse(localStorage.getItem(KEY));
      if (d && d.records) return d;
    } catch (e) {}
    // First run: migrate the old completion store if present
    const d = { records: [], solved: {}, watched: {}, lessons: {} };
    try {
      const old = JSON.parse(localStorage.getItem(OLD)) || {};
      for (const k of Object.keys(old)) {
        if (k.startsWith("v:")) d.watched[k.slice(2)] = 1;
        if (k.startsWith("q:")) d.solved[k.slice(2)] = 1;
      }
      d.migrated = Object.keys(old).length > 0;
    } catch (e) {}
    return d;
  }
  let data = load();
  const listeners = [];
  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(data)); } catch (e) {}
    listeners.forEach((f) => f());
  }

  /* Score of one attempt.
     attempts = wrong tries before success; hints = hint levels opened. */
  function scoreOf({ correct, wrong = 0, hints = 0, solution = false, skipped = false }) {
    if (skipped || solution) return 0.1;
    if (!correct) return 0;
    return Math.max(0.3, 1 - 0.3 * wrong - 0.15 * hints);
  }

  PHYS.mastery = {
    scoreOf,
    onChange(f) { listeners.push(f); },

    /* item: stable id; skill: skill id; outcome: see scoreOf */
    record(item, skill, outcome) {
      if (!skill) return;
      const score = scoreOf(outcome);
      data.records.push({ item, skill, score: Math.round(score * 100) / 100, at: Date.now() });
      if (data.records.length > 2000) data.records = data.records.slice(-2000);
      if (outcome.correct) data.solved[item.split("~")[0]] = 1;
      save();
      return score;
    },

    isSolved: (id) => !!data.solved[id],
    isWatched: (id) => !!data.watched[id],
    setWatched(id, on) { if (on) data.watched[id] = 1; else delete data.watched[id]; save(); },

    /* Evidence is counted per distinct item (a question, a generated variant,
       a challenge). Re-answering the same item can only move its value
       halfway: value = (first + latest) / 2, so the first, independent attempt
       always weighs in. A skill needs 2+ distinct items before it gets a
       percentage; the last 6 distinct items are averaged. */
    skill(skillId) {
      const byItem = new Map();
      for (const r of data.records) {
        if (r.skill !== skillId) continue;
        const e = byItem.get(r.item);
        if (!e) byItem.set(r.item, { first: r.score, latest: r.score, at: r.at });
        else { e.latest = r.score; e.at = r.at; }
      }
      const items = [...byItem.values()].sort((a, b) => a.at - b.at).slice(-WINDOW);
      if (items.length < MIN_EVIDENCE) return { value: null, n: items.length };
      const v = items.reduce((s, e) => s + (e.first + e.latest) / 2, 0) / items.length;
      return { value: v, n: items.length };
    },
    /* How much of the course has enough evidence to be measured */
    coverage() {
      const assessed = PHYS.skills.filter((s) => PHYS.mastery.skill(s.id).value !== null).length;
      return { assessed, total: PHYS.skills.length };
    },
    /* Proficiency over the skills that HAVE been measured – always shown next to coverage */
    overall() {
      const vals = PHYS.skills.map((s) => PHYS.mastery.skill(s.id).value).filter((v) => v !== null);
      return vals.length ? vals.reduce((a, b) => a + b, 0) / vals.length : null;
    },

    lesson: (id) => data.lessons[id] || { step: 0, done: false },
    setLesson(id, patch) { data.lessons[id] = { ...PHYS.mastery.lesson(id), ...patch }; save(); },
    lessonsDone: () => PHYS.lessons.filter((l) => data.lessons[l.id] && data.lessons[l.id].done).length,

    /* What to do next: the next unfinished lesson, plus targeted practice
       for the weakest skill once there is enough evidence (3+ answers). */
    recommend() {
      const weak = PHYS.skills
        .map((s) => ({ s, m: PHYS.mastery.skill(s.id) }))
        .filter((x) => x.m.value !== null && x.m.n >= 3 && x.m.value < 0.6)
        .sort((a, b) => a.m.value - b.m.value)[0];
      const next = PHYS.lessons.find((l) => !PHYS.mastery.lesson(l.id).done);
      const lowest = PHYS.skills
        .map((s) => ({ s, m: PHYS.mastery.skill(s.id) }))
        .sort((a, b) => (a.m.value ?? -1) - (b.m.value ?? -1))[0];
      return {
        lesson: next || null,
        weak: weak ? { skill: weak.s, mastery: weak.m.value } : null,
        review: !next && !weak ? { skill: lowest.s, mastery: lowest.m.value } : null
      };
    },

    reset() {
      data = { records: [], solved: {}, watched: {}, lessons: {} };
      try { localStorage.removeItem(OLD); localStorage.removeItem("phys10-exam-v1"); } catch (e) {}
      save();
    }
  };
})();

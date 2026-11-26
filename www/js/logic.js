/* Pure logic of the app: dates, goal codes, streak levels, update versions, reminder plan. No DOM, no plugins. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.Logic = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  const pad = (n) => String(n).padStart(2, '0');
  const MAX_SCAN_DAYS = 4000;

  /** Local calendar day as YYYY-MM-DD. */
  const ymd = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  const parseYmd = (s) => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); };
  const addDays = (s, n) => { const d = parseYmd(s); d.setDate(d.getDate() + n); return ymd(d); };

  /** "steps 6000 6" -> {target:6000, days:6}; days is null when omitted. Anything else -> null. */
  function parseCode(text) {
    const m = String(text || '').trim().toLowerCase().match(/^steps\s+(\d{3,6})(?:\s+(\d{1,4}))?$/);
    if (!m) return null;
    const target = Number(m[1]);
    if (target < 100) return null;
    return { target, days: m[2] === undefined ? null : Number(m[2]) };
  }

  /** Consecutive days right before `day` with at least `target` steps. */
  function streakBefore(history, day, target) {
    let count = 0;
    let d = addDays(day, -1);
    while (count < MAX_SCAN_DAYS && (history[d] || 0) >= target) { count++; d = addDays(d, -1); }
    return count;
  }

  function dayDone(goal, history, day) {
    if (goal.type === 'steps') return (history[day] || 0) >= goal.target;
    return Boolean(goal.log && goal.log[day]);
  }

  /**
   * Level of a goal: `base` days done before it started, then every finished day with the goal done adds 1,
   * a missed day resets to 0. Today counts as soon as it is done.
   * Returns {level, doneToday, best} where best is the highest level ever seen in this walk.
   */
  function deriveLevel(goal, history, today) {
    let run = goal.base || 0;
    let best = run;
    let guard = 0;
    for (let d = goal.start; d < today && guard < MAX_SCAN_DAYS; d = addDays(d, 1), guard++) {
      run = dayDone(goal, history, d) ? run + 1 : 0;
      if (run > best) best = run;
    }
    const doneToday = dayDone(goal, history, today);
    const level = run + (doneToday ? 1 : 0);
    if (level > best) best = level;
    return { level, doneToday, best };
  }

  /** Compare "v1.2.3" style versions: -1, 0, 1. Missing parts count as 0. */
  function cmpVer(a, b) {
    const norm = (v) => String(v || '0').replace(/^v/i, '').split('.').map((x) => parseInt(x, 10) || 0);
    const x = norm(a), y = norm(b);
    for (let i = 0; i < Math.max(x.length, y.length); i++) {
      const p = x[i] || 0, q = y[i] || 0;
      if (p !== q) return p > q ? 1 : -1;
    }
    return 0;
  }

  /** "Synced 3 min ago" in ru/en. */
  function agoText(ts, now, lang) {
    const ru = lang === 'ru';
    if (!ts) return ru ? 'Ещё не синхронизировано' : 'Not synced yet';
    const sec = Math.max(0, Math.round((now - ts) / 1000));
    if (sec < 60) return ru ? 'Синхр. только что' : 'Synced just now';
    const min = Math.floor(sec / 60);
    if (min < 60) return ru ? `Синхр. ${min} мин назад` : `Synced ${min} min ago`;
    const h = Math.floor(min / 60);
    if (h < 24) return ru ? `Синхр. ${h} ч назад` : `Synced ${h} h ago`;
    const d = Math.floor(h / 24);
    return ru ? `Синхр. ${d} дн. назад` : `Synced ${d} d ago`;
  }

  /**
   * Daily reminders. A reminder repeats every day; when every goal is already done today and the time has not
   * come yet, today's one is skipped by starting the repeat tomorrow.
   */
  function notifPlan(times, now, allDoneToday) {
    return times.map((t, i) => {
      const [hour, minute] = t.split(':').map(Number);
      const today = new Date(now.getFullYear(), now.getMonth(), now.getDate(), hour, minute, 0, 0);
      const upcomingToday = today.getTime() > now.getTime();
      const base = { id: 1000 + i, hour, minute };
      if (allDoneToday && upcomingToday) {
        const at = new Date(today); at.setDate(at.getDate() + 1);
        return { ...base, mode: 'from-tomorrow', at };
      }
      return { ...base, mode: 'daily' };
    });
  }

  /** Milestones reached by `best` that are not in `celebrated` yet. */
  function newMilestones(best, celebrated, milestones) {
    return milestones.filter((m) => best >= m && !celebrated.includes(m));
  }

  return { ymd, parseYmd, addDays, parseCode, streakBefore, dayDone, deriveLevel, cmpVer, agoText, notifPlan, newMilestones };
});

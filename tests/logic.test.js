const test = require('node:test');
const assert = require('node:assert/strict');
const L = require('../www/js/logic.js');

const steps = (target, start, base = 0) => ({ type: 'steps', target, start, base, log: {} });

test('addDays crosses month and year borders', () => {
  assert.equal(L.addDays('2026-12-31', 1), '2027-01-01');
  assert.equal(L.addDays('2026-03-01', -1), '2026-02-28');
});

test('parseCode reads target and optional days', () => {
  assert.deepEqual(L.parseCode('steps 6000 6'), { target: 6000, days: 6 });
  assert.deepEqual(L.parseCode('  STEPS 6000  '), { target: 6000, days: null });
  assert.deepEqual(L.parseCode('steps 6000 0'), { target: 6000, days: 0 });
  assert.deepEqual(L.parseCode('steps 8000 1000'), { target: 8000, days: 1000 });
});

test('parseCode rejects garbage', () => {
  for (const bad of ['', 'steps', 'steps 12', 'step 6000', 'steps 6000 6 7', 'steps -5', null, undefined]) {
    assert.equal(L.parseCode(bad), null, String(bad));
  }
});

test('streakBefore counts consecutive days up to yesterday', () => {
  const h = { '2026-11-20': 7000, '2026-11-21': 6100, '2026-11-22': 5000, '2026-11-23': 6500, '2026-11-24': 9000, '2026-11-25': 6000 };
  assert.equal(L.streakBefore(h, '2026-11-26', 6000), 3);
  assert.equal(L.streakBefore(h, '2026-11-26', 9500), 0);
  assert.equal(L.streakBefore({}, '2026-11-26', 6000), 0);
});

test('deriveLevel starts from base and adds today when done', () => {
  const g = steps(6000, '2026-11-26', 6);
  assert.deepEqual(L.deriveLevel(g, {}, '2026-11-26'), { level: 6, doneToday: false, best: 6 });
  assert.deepEqual(L.deriveLevel(g, { '2026-11-26': 6500 }, '2026-11-26'), { level: 7, doneToday: true, best: 7 });
});

test('deriveLevel adds one per finished day', () => {
  const g = steps(6000, '2026-11-24', 0);
  const h = { '2026-11-24': 6000, '2026-11-25': 7000 };
  assert.equal(L.deriveLevel(g, h, '2026-11-26').level, 2);
});

test('a missed day resets the level to 0 but keeps best', () => {
  const g = steps(6000, '2026-11-20', 5);
  const h = { '2026-11-20': 6000, '2026-11-21': 6000, '2026-11-22': 100, '2026-11-23': 6000, '2026-11-24': 6000 };
  const r = L.deriveLevel(g, h, '2026-11-25');
  assert.equal(r.best, 7);
  assert.equal(r.level, 2);
});

test('missed yesterday shows 0 until today is done', () => {
  const g = steps(6000, '2026-11-24', 10);
  const h = { '2026-11-25': 10 };
  assert.equal(L.deriveLevel(g, h, '2026-11-26').level, 0);
  assert.equal(L.deriveLevel(g, { ...h, '2026-11-26': 6000 }, '2026-11-26').level, 1);
});

test('manual goals use the log of marked days', () => {
  const g = { type: 'manual', start: '2026-11-24', base: 0, log: { '2026-11-24': true, '2026-11-25': true, '2026-11-26': true } };
  assert.deepEqual(L.deriveLevel(g, {}, '2026-11-26'), { level: 3, doneToday: true, best: 3 });
  g.log['2026-11-25'] = false;
  assert.equal(L.deriveLevel(g, {}, '2026-11-26').level, 1);
});

test('levels can pass 100', () => {
  const g = steps(1000, '2026-11-26', 250);
  assert.equal(L.deriveLevel(g, { '2026-11-26': 1500 }, '2026-11-26').level, 251);
});

test('cmpVer compares versions with or without v', () => {
  assert.equal(L.cmpVer('v1.2.0', '1.1.9'), 1);
  assert.equal(L.cmpVer('1.0', '1.0.0'), 0);
  assert.equal(L.cmpVer('1.0.9', '1.1.0'), -1);
  assert.equal(L.cmpVer('2.0.0', '10.0.0'), -1);
});

test('agoText speaks ru and en', () => {
  const now = 1_000_000_000;
  assert.equal(L.agoText(0, now, 'ru'), 'Ещё не синхронизировано');
  assert.equal(L.agoText(now - 20_000, now, 'ru'), 'Синхр. только что');
  assert.equal(L.agoText(now - 5 * 60_000, now, 'ru'), 'Синхр. 5 мин назад');
  assert.equal(L.agoText(now - 3 * 3600_000, now, 'en'), 'Synced 3 h ago');
  assert.equal(L.agoText(now - 2 * 86400_000, now, 'en'), 'Synced 2 d ago');
});

test('notifPlan skips today when everything is done and the time is ahead', () => {
  const now = new Date(2026, 10, 26, 12, 0);
  const plan = L.notifPlan(['17:00', '09:00'], now, true);
  assert.equal(plan[0].mode, 'from-tomorrow');
  assert.equal(plan[0].at.getDate(), 27);
  assert.equal(plan[1].mode, 'daily');
  assert.equal(plan[0].id, 1000);
  assert.equal(plan[1].id, 1001);
});

test('notifPlan stays daily when a goal is open', () => {
  const plan = L.notifPlan(['17:00'], new Date(2026, 10, 26, 12, 0), false);
  assert.deepEqual(plan, [{ id: 1000, hour: 17, minute: 0, mode: 'daily' }]);
});

test('newMilestones lists only fresh ones', () => {
  assert.deepEqual(L.newMilestones(250, [100], [100, 200, 300]), [200]);
  assert.deepEqual(L.newMilestones(50, [], [100, 200]), []);
});

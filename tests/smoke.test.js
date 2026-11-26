/* UI smoke test: loads the real page and scripts in jsdom (demo mode, no Capacitor) and drives the main flows. */
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { JSDOM } = require('jsdom');

const www = path.join(__dirname, '..', 'www');
const KEY = 'series100.v1';
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const opened = [];
test.after(() => opened.forEach((w) => w.close()));

function boot(saved) {
  let html = fs.readFileSync(path.join(www, 'index.html'), 'utf8');
  html = html.replace(/<script src="([^"]+)"><\/script>/g, (_, src) => `<script>${fs.readFileSync(path.join(www, src), 'utf8')}</script>`);
  const errors = [];
  const ctx = { calls: 0 };
  const dom = new JSDOM(html, {
    runScripts: 'dangerously',
    pretendToBeVisual: true,
    url: 'https://localhost/',
    beforeParse(w) {
      w.matchMedia = () => ({ matches: false, addEventListener() {}, addListener() {} });
      w.HTMLCanvasElement.prototype.getContext = () => { ctx.calls++; return new Proxy({}, { get: () => () => {} }); };
      if (saved !== undefined) w.localStorage.setItem(KEY, saved);
      w.addEventListener('error', (e) => errors.push(e.message));
    },
  });
  opened.push(dom.window);
  return { w: dom.window, errors, ctx };
}
const q = (w, s) => w.document.querySelector(s);
const click = (w, act) => q(w, `[data-act="${act}"]`).click();

test('boots into the empty greeting screen without errors', async () => {
  const { w, errors } = boot();
  await wait(60);
  assert.deepEqual(errors, []);
  assert.equal(q(w, '#title').textContent, 'Привет');
  assert.ok(q(w, '#code'));
  assert.ok(q(w, '.bd'), 'starter badge is drawn');
});

test('a goal code with explicit days creates a goal with that base level', async () => {
  const { w, errors } = boot();
  await wait(60);
  q(w, '#code').value = 'steps 6000 7';
  click(w, 'go');
  await wait(120);
  assert.deepEqual(errors, []);
  assert.equal(w.eval('S.goals.length'), 1);
  assert.equal(w.eval('S.goals[0].level'), 7);
  assert.equal(q(w, '#title').textContent, 'Цели');
  assert.ok(q(w, '.ring-fg'));
  assert.match(q(w, '.gname').textContent, /6000/);
});

test('a code without days takes the streak from step history', async () => {
  const { w } = boot();
  await wait(60);
  q(w, '#code').value = 'steps 100';
  click(w, 'go');
  await wait(120);
  assert.ok(w.eval('S.goals[0].base') > 0, 'demo history has days above 100 steps');
  assert.match(q(w, '#toast').textContent, /Samsung Health/);
});

test('a broken code shows an error and creates nothing', async () => {
  const { w } = boot();
  await wait(60);
  q(w, '#code').value = 'hello';
  click(w, 'go');
  await wait(60);
  assert.equal(w.eval('S.goals.length'), 0);
  assert.match(q(w, '.err').textContent, /Не понял код/);
});

test('manual goal: marking today raises the level, unmarking drops it', async () => {
  const { w, errors } = boot();
  await wait(60);
  w.eval("addGoal({id:'m1',type:'manual',name:'Читать',nameEn:'Read',start:today(),base:0,total:100,level:0,best:0,log:{}})");
  await wait(40);
  assert.equal(w.eval('S.goals[0].level'), 0);
  click(w, 'mark');
  assert.equal(w.eval('S.goals[0].level'), 1);
  click(w, 'mark');
  assert.equal(w.eval('S.goals[0].level'), 0);
  assert.deepEqual(errors, []);
});

test('levels above 100 are shown as they are and open the milestone award', async () => {
  const { w, errors, ctx } = boot();
  await wait(60);
  w.eval("addGoal({id:'big',type:'manual',name:'Бег',nameEn:'Run',start:today(),base:250,total:100,level:0,best:0,log:{}})");
  await wait(60);
  assert.deepEqual(errors, []);
  assert.equal(w.eval('S.goals[0].level'), 250);
  assert.match(q(w, '.hero').textContent, /250/);
  assert.equal(w.eval('S.awards.length'), 1);
  assert.match(q(w, '#toast').textContent, /Тайная награда/);
  assert.ok(ctx.calls > 0, 'confetti canvas was used');
  assert.equal(w.eval("document.getElementById('phone').dataset.lv"), '200');
});

test('every tab renders, with real data', async () => {
  const { w, errors } = boot();
  await wait(60);
  w.eval("addGoal({id:'a',type:'manual',name:'Читать',nameEn:'Read',start:today(),base:120,total:100,level:0,best:0,log:{}})");
  await wait(40);
  click(w, 'tab:ach');
  assert.ok(w.document.querySelectorAll('.ach').length >= 4, 'awards and locked secrets are listed');
  click(w, 'tab:set');
  assert.ok(q(w, '[data-act="upd"]'));
  assert.match(q(w, '.card').textContent, /Язык/);
  click(w, 'lang:en');
  assert.equal(q(w, '#title').textContent, 'Settings');
  click(w, 'pal:ocean');
  assert.equal(w.eval("document.getElementById('phone').dataset.pal"), 'ocean');
  assert.deepEqual(errors, []);
});

test('state survives a restart and a corrupted save does not crash', async () => {
  const first = boot();
  await wait(60);
  first.w.eval("addGoal({id:'keep',type:'manual',name:'Йога',nameEn:'Yoga',start:today(),base:5,total:100,level:0,best:0,log:{}})");
  await wait(40);
  const saved = first.w.localStorage.getItem(KEY);
  assert.ok(saved && saved.includes('keep'));
  const second = boot(saved);
  await wait(60);
  assert.equal(second.w.eval('S.goals.length'), 1);
  assert.equal(second.w.eval('S.goals[0].level'), 5);
  const broken = boot('{not json');
  await wait(60);
  assert.deepEqual(broken.errors, []);
  assert.equal(broken.w.eval('S.goals.length'), 0);
  const hostile = boot(JSON.stringify({ lang: '<img>', pal: 'x', goals: [{ id: 1, type: 'evil' }, null], times: ['99:99', '17:00'], hist: 5 }));
  await wait(60);
  assert.deepEqual(hostile.errors, []);
  assert.equal(hostile.w.eval('S.goals.length'), 0);
  assert.equal(hostile.w.eval('S.lang'), 'ru');
});

test('goal names are escaped in the page', async () => {
  const { w } = boot();
  await wait(60);
  w.eval("addGoal({id:'x',type:'manual',name:'<img src=x onerror=alert(1)>',nameEn:'<img src=x onerror=alert(1)>',start:today(),base:0,total:100,level:0,best:0,log:{}})");
  await wait(40);
  assert.equal(w.document.querySelectorAll('.gname img').length, 0);
});

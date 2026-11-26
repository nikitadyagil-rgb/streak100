# One-off assembly of www/index.html, www/css/app.css and www/js/app.js from the split mockup files.
import re

W = 'D:/Ai/streak100/www'


def rd(p):
    return open(f'{W}/{p}', encoding='utf-8').read()


def wr(p, s):
    open(f'{W}/{p}', 'w', encoding='utf-8').write(s)


def rep(s, old, new, count=1):
    assert s.count(old) == count, f'expected {count} match(es), got {s.count(old)} for: {old[:70]!r}'
    return s.replace(old, new)


def cut(s, start, end, new):
    a = s.index(start)
    b = s.index(end, a)
    return s[:a] + new + s[b:]


# ---------------------------------------------------------------- CSS
css = rd('css/app_mock.css')
css = re.sub(r'^\.(wrap|side|jump|notes)[^\n]*\n', '', css, flags=re.M)
css = re.sub(r'^\.(island|status)\{[^\n]*\n', '', css, flags=re.M)
css = cut(css, 'body{background', '.phone{', 'html,body{margin:0;height:100%;overflow:hidden}\n'
          'body{background:var(--bg);color:var(--fg);font-family:var(--f-body);-webkit-user-select:none;user-select:none}\n'
          'input{-webkit-user-select:text;user-select:text}\n')
css = cut(css, '.phone{', '.bg{', '.phone{--p:0;--sat:var(--safe-area-inset-top,env(safe-area-inset-top,0px));'
          '--sab:var(--safe-area-inset-bottom,env(safe-area-inset-bottom,0px));position:fixed;inset:0;overflow:hidden;'
          'background:var(--wall);isolation:isolate}\n')
css = rep(css, 'padding:50px 20px 10px}', 'padding:calc(var(--sat) + 14px) 20px 10px}')
css = rep(css, 'padding:104px 16px 120px', 'padding:calc(var(--sat) + 70px) 16px calc(150px + var(--sab))')
css = rep(css, '.body{padding-bottom:150px;', '.body{')
css = rep(css, 'bottom:18px;z-index:12;', 'bottom:calc(18px + var(--sab));z-index:12;')
css = rep(css, '.toast{position:absolute;top:46px;', '.toast{position:absolute;top:calc(var(--sat) + 10px);')
css = rep(css, 'padding:8px 18px 28px;', 'padding:8px 18px calc(28px + var(--sab));')
wr('css/app.css', css)

# ---------------------------------------------------------------- HTML
mock = rd('index_mock.html')
phone = mock[mock.index('<div class="phone"'):mock.rindex('</div>')]
phone = re.sub(r'\s*<div class="island"></div>', '', phone)
phone = re.sub(r'\s*<div class="status">.*?</div>', '', phone, flags=re.S)
html = ('<!doctype html>\n<html lang="ru"><head><meta charset="utf-8">\n'
        '<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover,user-scalable=no">\n'
        '<meta name="color-scheme" content="light dark"><title>Серия 100</title>\n'
        '<link rel="stylesheet" href="css/app.css"></head>\n<body>\n' + phone + '\n'
        '<script src="js/logic.js"></script>\n<script src="js/art.js"></script>\n'
        '<script src="js/native.js"></script>\n<script src="js/app.js"></script>\n</body></html>\n')
wr('index.html', html)

# ---------------------------------------------------------------- JS
js = rd('js/app_old.js')

# texts
js = rep(js, "    days7:['пн','вт','ср','чт','пт','сб','вс']},",
         "    allow:'Разрешить доступ к шагам',healthOff:'Нет доступа',noHealth:'Нужен доступ к шагам (Health Connect). Нажми «Разрешить доступ к шагам».',"
         "syncErr:'Не получилось синхронизировать',updDown:'Загрузка',updErr:'Не удалось проверить обновления',"
         "updPerm:'Разреши установку из этого приложения и нажми ещё раз',notifOff:'Уведомления выключены в системе.',notifAllow:'Включить',"
         "exactOff:'Точное время выключено в системе.',notifTitle:'Серия 100',notifBody:'Цель на сегодня ещё не выполнена. Загляни в приложение.',"
         "channelName:'Напоминания о цели'},")
js = rep(js, "    days7:['Mon','Tue','Wed','Thu','Fri','Sat','Sun']}",
         "    allow:'Allow access to steps',healthOff:'No access',noHealth:'Access to steps (Health Connect) is needed. Tap “Allow access to steps”.',"
         "syncErr:'Could not sync',updDown:'Downloading',updErr:'Could not check for updates',"
         "updPerm:'Allow installs from this app, then tap again',notifOff:'Notifications are off in system settings.',notifAllow:'Turn on',"
         "exactOff:'Exact timing is off in system settings.',notifTitle:'Series 100',notifBody:'Today\\'s goal is not done yet. Open the app.',"
         "channelName:'Goal reminders'}")
js = rep(js, "updNew:'Есть версия 1.2.0'", "updNew:'Доступна версия'")
js = rep(js, "updNew:'Version 1.2.0 is available'", "updNew:'Version available'")

# state, persistence, helpers (replaces the mock data)
js = cut(js, "const S={lang:'ru'", 'function pagerWrap', r"""const TABS=['goals','ach','set'];
const S={lang:'ru',pal:'graphite',goals:[],gi:0,slide:'',dragged:false,syncBusy:false,countFrom:null,tab:'goals',goal:null,sheet:false,sheetMode:'code',err:'',upd:'idle',updInfo:null,updPct:0,times:['17:00'],enter:true,codeVal:'',
  steps:0,hist:{},lastSync:0,health:'unknown',histOk:false,notif:'ok',exact:'ok',celebrated:{},awards:[],busy:false};
const DAYN={ru:['вс','пн','вт','ср','чт','пт','сб'],en:['Sun','Mon','Tue','Wed','Thu','Fri','Sat']};
const today=()=>Logic.ymd(new Date());
const uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,6);
function week(){const td=today();return Array.from({length:7},(_,i)=>{const d=Logic.addDays(td,i-6);return{v:d===td?S.steps:(S.hist[d]||0),label:DAYN[S.lang][Logic.parseYmd(d).getDay()]};});}
/* persistence: one JSON blob in localStorage, validated on load */
const KEY='series100.v1';
function pruneHist(){const keep=Logic.addDays(today(),-500),out={};for(const d of Object.keys(S.hist))if(d>=keep)out[d]=S.hist[d];S.hist=out;}
function save(){try{pruneHist();localStorage.setItem(KEY,JSON.stringify({lang:S.lang,pal:S.pal,times:S.times,goals:S.goals,gi:S.gi,hist:S.hist,steps:S.steps,lastSync:S.lastSync,health:S.health,histOk:S.histOk,celebrated:S.celebrated,awards:S.awards}));}catch(_){}}
function load(){try{const j=JSON.parse(localStorage.getItem(KEY)||'null');if(!j||typeof j!=='object')return;
  if(j.lang==='ru'||j.lang==='en')S.lang=j.lang;if(PALS[j.pal])S.pal=j.pal;
  if(Array.isArray(j.times))S.times=j.times.filter(x=>/^\d{2}:\d{2}$/.test(x)).slice(0,6);
  if(Array.isArray(j.goals))S.goals=j.goals.filter(g=>g&&g.id&&(g.type==='steps'||g.type==='manual')&&g.start);
  S.gi=Math.min(Math.max(0,+j.gi||0),Math.max(0,S.goals.length-1));
  if(j.hist&&typeof j.hist==='object')S.hist=j.hist;S.steps=+j.steps||0;S.lastSync=+j.lastSync||0;
  if(j.health==='ok')S.health='ok';S.histOk=Boolean(j.histOk);
  if(j.celebrated&&typeof j.celebrated==='object')S.celebrated=j.celebrated;if(Array.isArray(j.awards))S.awards=j.awards;
  S.goal=S.goals[S.gi]||null;}catch(_){}}
""")
js = rep(js, 'new Date(2026,10,26)', 'new Date()')

# goals screen
js = rep(js, "${S.err?t.codeErr:''}", '${esc(S.err)}')
js = rep(js, 'ok=g.auto?S.steps>=g.target:g.marked,left', 'ok=Boolean(g.doneToday),left')
js = rep(js, 'if(g.auto){', "if(g.type==='steps'){")
js = rep(js, "${S.syncBusy?'<span class=\"spin\"></span>'+t.syncing:t.sync}",
         "${S.syncBusy?'<span class=\"spin\"></span>'+t.syncing:(S.health==='ok'?t.sync:t.allow)}")
js = rep(js, '<div class="hint" style="text-align:center;font-size:10px;margin:6px 0 0">${S.syncedNow?t.syncNow:t.syncd}</div>',
         '<div class="hint" id="synclbl" style="text-align:center;font-size:10px;margin:6px 0 0">${Logic.agoText(S.lastSync,Date.now(),S.lang)}</div>')
js = rep(js, "${DAYS.map((v,k)=>`<div class=\"b ${k===6?'cur':v>=g.target?'ok':''}\" style=\"--i:${k};height:${Math.min(100,v/max*100)}%\"></div>`).join('')}</div>\n"
             "      <div class=\"days\">${t.days7.map(d=>`<span>${d}</span>`).join('')}</div></div>`;",
         "${week().map((w,k)=>`<div class=\"b ${k===6?'cur':w.v>=g.target?'ok':''}\" style=\"--i:${k};height:${Math.min(100,w.v/max*100)}%\"></div>`).join('')}</div>\n"
         "      <div class=\"days\">${week().map(w=>`<span>${w.label}</span>`).join('')}</div></div>`;")

# awards: real ones come from S.awards
js = cut(js, 'const ACH=[', '/* secret awards', "const EMBS=['book','drop','dumb','moon'],FRAMES=['circle','hex','scal','shield'];\n")
js = cut(js, 'const SEEN={};', 'function confetti(key){', r"""function addAward(g){const n=S.awards.length;
  S.awards=[...S.awards,{goalId:g.id,ru:g.name,en:g.nameEn,date:new Date().toLocaleDateString('ru-RU'),emb:g.type==='steps'?'steps':EMBS[n%EMBS.length],frame:FRAMES[n%FRAMES.length]}];}
/* first time a goal reaches a milestone: award, toast and confetti in the colours of that milestone */
function checkMilestones(){
  let hit=null;
  S.goals.forEach(g=>{const cel=S.celebrated[g.id]||(S.celebrated[g.id]=[]);
    Logic.newMilestones(g.best||0,cel,MILES.map(m=>m.at)).forEach(m=>{cel.push(m);hit=MILES.find(x=>x.at===m);});
    if((g.best||0)>=100&&!S.awards.some(a=>a.goalId===g.id))addAward(g);});
  if(!hit)return;
  const s=SECRETS.find(x=>x.at===hit.at),ru=S.lang==='ru';
  toast(s?(ru?'Тайная награда открыта: ':'Secret award unlocked: ')+(ru?s.ru:s.en):(ru?'100 дней подряд! Особый значок открыт':'100 days in a row! Special badge unlocked'));
  confetti(String(hit.at));}
""")
js = cut(js, 'function achView(t){', 'function setView(t){', r"""function achView(t){
  const row=(a,i,locked,prog)=>`<div class="card glass ach rise ${locked?'locked':''} ${a.mile?'special':''}" style="--i:${i}${a.mile?`;--sc:${MED[a.mile].b}`:''}"><div class="mw">${a.mile?mileMedal(a.mile,72,a.n):medal(a.emb,a.frame,72,a.n??(locked?prog:100),a.gold)}</div><div style="flex:1;min-width:0"><b>${S.lang==='ru'?a.ru:a.en}</b>
    <div class="hint" style="margin:3px 0 0">${a.hint||(locked?prog+' / 100':'100 / 100 · '+a.date)}</div>${locked&&!a.secret?`<div class="bar" style="height:6px;margin:8px 0 0"><i style="width:${prog}%"></i></div>`:''}</div></div>`;
  const g=S.goal,mx=Math.max(0,...S.goals.map(x=>x.best||0)),live=Boolean(g&&(g.best||0)>=100);
  const earned=S.awards.filter(a=>!(live&&a.goalId===g.id));
  const n=earned.length,icon=g&&g.type==='steps'?'steps':'moon';
  let cur='';
  if(live)cur=row({emb:icon,frame:'shield',ru:g.name,en:g.nameEn,mile:g.level<200?'100':null,n:g.level,hint:g.level>100?`${g.level} · ${t.beyond}`:'100 / 100'},n,false);
  else if(g)cur=row({emb:icon,frame:'shield',ru:g.name,en:g.nameEn},n,true,g.level);
  else if(!n)cur=row({emb:'moon',frame:'shield',ru:t.achEmpty,en:t.achEmpty},n,true,0);
  const sec=SECRETS.map((s,k)=>mx>=s.at?row({emb:s.emb,frame:s.frame,gold:true,mile:String(s.at),n:s.at,ru:s.ru,en:s.en,hint:s.hint[S.lang]},n+2+k,false)
    :row({emb:'lock',frame:s.frame,secret:true,n:'?',ru:t.secretT,en:t.secretT,hint:t.secretH},n+2+k,true,0)).join('');
  return earned.map((a,i)=>row(a,i,false)).join('')+cur+sec;
}
""")

# settings screen
js = cut(js, 'function setView(t){', 'function countUp(){', r"""function setView(t){
  const u=S.upd,ok=S.health==='ok',busy=u==='check'||u==='down';
  const msg=u==='check'?`<span class="spin"></span>${t.updNow}`:u==='new'?`${t.updNew} ${S.updInfo?S.updInfo.version:''}`:u==='ok'?t.updOk:u==='down'?`<span class="spin"></span>${t.updDown} ${S.updPct}%`:u==='perm'?t.updPerm:u==='err'?t.updErr:'';
  return `<div class="card glass rise" style="--i:0">
    <div class="set"><span>${t.lang}</span><span class="seg" data-i="${S.lang==='ru'?0:1}"><i></i><button data-act="lang:ru" aria-pressed="${S.lang==='ru'}">RU</button><button data-act="lang:en" aria-pressed="${S.lang==='en'}">EN</button></span></div>
    <div class="set" style="display:block"><div>${t.pal}</div><div class="sws">${Object.keys(PALS).map(id=>`<div class="swc"><button class="sw press ${S.pal===id?'sel':''}" data-act="pal:${id}" aria-label="${PALS[id][S.lang]}" aria-pressed="${S.pal===id}" style="background:linear-gradient(135deg,${PALS[id].light.accent},${PALS[id].light.accent2})"></button><span>${PALS[id][S.lang]}</span></div>`).join('')}</div></div>
    <div class="set" style="display:block"><div>${t.notif}</div><div class="hint" style="margin:2px 0 10px">${t.notifHint}</div>
      <div style="display:flex;flex-wrap:wrap;gap:8px">${S.times.map((x,k)=>`<span class="time">${x}<button data-act="rm:${k}" aria-label="remove">×</button></span>`).join('')}${S.times.length<6?`<button class="pill press" data-act="addTime">${t.addTime}</button>`:''}</div>
      ${S.notif==='denied'?`<div class="hint">${t.notifOff} <button class="pill press" data-act="notifperm">${t.notifAllow}</button></div>`:''}
      ${S.exact==='denied'?`<div class="hint">${t.exactOff} <button class="pill press" data-act="exact">${t.notifAllow}</button></div>`:''}</div>
    <div class="set"><span>${t.health}</span><span><span class="badge ${ok?'ok':''}">${ok?t.healthOk:t.healthOff}</span>${ok?'':` <button class="pill press" data-act="perm">${t.allow}</button>`}</span></div></div>
    <div class="card glass rise" style="--i:1"><div class="set"><span>${t.ver}</span><b>${Native.getVersion()}</b></div>
    <div class="hint" id="updmsg" style="min-height:20px;margin:0 0 2px">${msg}</div>
    <button class="btn press ${u==='new'?'':'ghost'}" data-act="upd" ${busy?'disabled':''}>${u==='new'?t.updDo:t.upd}</button></div>`;
}
""")

# creating goals: real steps, real history
js = cut(js, 'function submitCode(v,fromSheet){', 'function goTo(', r"""async function ensureHealth(request){
  const a=await Native.healthAvailable();if(!a.ok){S.health='off';return false;}
  let st=await Native.healthCheck();
  if(!st.ok&&request)st=await Native.healthRequest();
  S.health=st.ok?'ok':'off';S.histOk=Boolean(st.history);
  return st.ok;
}
async function loadSteps(){
  const h=await Native.stepsByDay(S.histOk?400:30);
  S.hist={...S.hist,...h};S.steps=S.hist[today()]||0;S.lastSync=Date.now();
}
function recompute(){const td=today();S.hist[td]=S.steps;
  S.goals.forEach(g=>{const r=Logic.deriveLevel(g,S.hist,td);g.level=r.level;g.doneToday=r.doneToday;g.best=Math.max(g.best||0,r.best);});}
function afterChange(){recompute();checkMilestones();save();Notify.reschedule();}
async function submitCode(v,fromSheet){
  const t=T(),p=Logic.parseCode(v);
  const fail=m=>{if(fromSheet)$('#serr').textContent=m;else{S.codeVal=v;S.err=m;render();}};
  if(!p)return fail(t.codeErr);
  if(S.busy)return;S.busy=true;
  try{
    if(!(await ensureHealth(true)))return fail(t.noHealth);
    await loadSteps();
    const td=today(),base=p.days===null?Logic.streakBefore(S.hist,td,p.target):p.days;
    addGoal({id:uid(),type:'steps',target:p.target,name:'Ходить '+p.target+' шагов',nameEn:'Walk '+p.target+' steps',start:td,base,total:100,level:0,best:0,log:{}});
    S.err='';S.codeVal='';if(fromSheet)closeSheet();
    if(p.days===null)toast(S.lang==='ru'?`Samsung Health: ${base} дн. подряд от ${p.target} шагов`:`Samsung Health: ${base}-day streak of ${p.target}+ steps`);
  }catch(e){fail(t.syncErr);}finally{S.busy=false;}
}
function addGoal(g){S.goals=[...S.goals,g];S.gi=S.goals.length-1;S.goal=g;S.tab='goals';S.enter=true;S.slide=S.goals.length>1?'from-r':'';
  recompute();render();checkMilestones();save();
  (S.goals.length===1?Native.notifPermission(true):Promise.resolve()).catch(()=>{}).then(()=>Notify.reschedule());}
async function doSync(manual){
  if(S.syncBusy)return;S.syncBusy=true;if(manual)render();
  try{
    if(await ensureHealth(manual)){const prev=S.steps;await loadSteps();S.countFrom=manual?prev:null;afterChange();}
    else if(manual)toast(T().noHealth);
  }catch(e){if(manual)toast(T().syncErr);}
  finally{S.syncBusy=false;const f=document.activeElement;if(manual||!f||f.tagName!=='INPUT')render();}
}
async function updateFlow(){
  if(S.upd==='check'||S.upd==='down')return;
  if(S.upd==='new'&&S.updInfo){S.upd='down';S.updPct=0;render();
    try{const r=await Native.installUpdate(S.updInfo.url,p=>{S.updPct=p;const el=$('#updmsg');if(el)el.innerHTML=`<span class="spin"></span>${T().updDown} ${p}%`;});
      S.upd=r&&r.needsPermission?'perm':'new';}catch(e){S.upd='err';}
    render();return;}
  S.upd='check';render();
  try{const r=await Native.checkUpdate();S.updInfo=r;S.upd=r.available?'new':'ok';}catch(e){S.upd='err';}
  render();
}
""")

# click handlers
js = rep(js, "setGoal({auto:false,level:1,total:100,name:v.trim(),nameEn:v.trim()});closeSheet();",
         "addGoal({id:uid(),type:'manual',name:v.trim().slice(0,60),nameEn:v.trim().slice(0,60),start:today(),base:0,total:100,level:0,best:0,log:{}});closeSheet();")
js = rep(js, "else if(a==='lang'){S.lang=arg;render();if(S.sheet)renderSheet();}",
         "else if(a==='lang'){S.lang=arg;save();Notify.reschedule();render();if(S.sheet)renderSheet();}")
js = rep(js, "try{localStorage.setItem('pal2',arg)}catch(_){}render();}", 'save();render();}')
js = rep(js, "else if(a==='rm'){S.times=S.times.filter((_,i)=>i!==+arg);render();}",
         "else if(a==='rm'){S.times=S.times.filter((_,i)=>i!==+arg);save();Notify.reschedule();render();}")
js = rep(js, "else if(a==='addTime'){const n=['08:00','12:30','20:00','21:30'].find(x=>!S.times.includes(x));if(n){S.times=[...S.times,n].sort();render();}}",
         "else if(a==='addTime'){pickTime();}\n"
         "  else if(a==='perm'){doSync(true);}\n"
         "  else if(a==='notifperm'){Native.notifPermission(true).catch(()=>{}).then(()=>Notify.reschedule()).then(render);}\n"
         "  else if(a==='exact'){Native.exactRequest().catch(()=>{});}")
js = rep(js, "else if(a==='mark'){if(S.goal)S.goal.marked=!S.goal.marked;render();}",
         "else if(a==='mark'){if(S.goal&&S.goal.type==='manual'){const td=today();S.goal.log={...S.goal.log,[td]:!S.goal.log[td]};afterChange();render();}}")
js = cut(js, "else if(a==='sync'){", "});\n$('#phone').addEventListener('keydown'", "else if(a==='sync'){doSync(true);}\n  else if(a==='upd'){updateFlow();}\n")

# tail: replace the mock jump panel with real startup
js = js[:js.index('const JUMPS=')] + r"""/* reminders: daily, and today's one is skipped when every goal is already done */
const Notify={async reschedule(){
  try{
    const t=T();
    if(!S.goals.length||!S.times.length){await Native.notifCancelAll();return;}
    const perm=await Native.notifPermission(false);
    S.notif=perm==='granted'||perm==='unavailable'?'ok':'denied';
    if(S.notif!=='ok'){await Native.notifCancelAll();return;}
    await Native.notifSchedule(Logic.notifPlan(S.times,new Date(),S.goals.every(g=>g.doneToday)),{title:t.notifTitle,body:t.notifBody,channel:t.channelName});
    S.exact=await Native.exactStatus();
  }catch(_){}}};
function pickTime(){
  const inp=document.createElement('input');inp.type='time';inp.value='20:00';inp.style.cssText='position:fixed;opacity:0;pointer-events:none';
  document.body.appendChild(inp);
  inp.onchange=()=>{if(inp.value&&!S.times.includes(inp.value)){S.times=[...S.times,inp.value].sort();save();Notify.reschedule();render();}inp.remove();};
  inp.oncancel=()=>inp.remove();
  if(inp.showPicker)inp.showPicker();else inp.click();
}
let lastDay=today();
function rollDay(){const d=today();if(d!==lastDay){lastDay=d;S.steps=S.hist[d]||0;recompute();render();}}
async function init(){
  await Native.init();
  load();
  $('#phone').dataset.pal=S.pal;
  recompute();render();
  Native.onResume(()=>{rollDay();doSync(false);});
  Native.onBack(()=>{if(S.sheet)closeSheet();else if(S.tab!=='goals'){S.tab='goals';S.enter=true;render();}else Native.exitApp();});
  setInterval(()=>{const el=$('#synclbl');if(el)el.textContent=Logic.agoText(S.lastSync,Date.now(),S.lang);rollDay();},30000);
  if(S.health==='ok')doSync(false);
  Notify.reschedule();
}
init();
"""
wr('js/app.js', js)
print('built', len(css), len(html), len(js))

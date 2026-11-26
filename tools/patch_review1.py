# Fixes from the code and security reviews (one-off patch, assert-checked).
W = 'D:/Ai/streak100'


def rep(s, old, new, count=1):
    assert s.count(old) == count, f'expected {count}, got {s.count(old)} for: {old[:80]!r}'
    return s.replace(old, new)


# ------------------------------------------------------------------ app.js
p = f'{W}/www/js/app.js'
js = open(p, encoding='utf-8').read()

js = rep(js, "esc=s=>String(s||'').replace(/\"/g,'&quot;').replace(/</g,'&lt;');",
         "esc=s=>String(s==null?'':s).replace(/[&<>\"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','\"':'&quot;',\"'\":'&#39;'}[c]));")
js = rep(js, '<div class="gname">${S.lang===\'ru\'?g.name:g.nameEn}</div>', '<div class="gname">${esc(S.lang===\'ru\'?g.name:g.nameEn)}</div>')
js = rep(js, '<b>${S.lang===\'ru\'?a.ru:a.en}</b>', '<b>${esc(S.lang===\'ru\'?a.ru:a.en)}</b>')
js = rep(js, "${S.updInfo?S.updInfo.version:''}", "${S.updInfo?esc(S.updInfo.version):''}")

# state fields
js = rep(js, 'steps:0,hist:{},', "steps:0,stepsDay:'',hist:{},")
js = rep(js, "health:'unknown',histOk:false,", "health:'unknown',healthWhy:'',histOk:false,")
js = rep(js, 'const today=()=>Logic.ymd(new Date());',
         "const today=()=>Logic.ymd(new Date());\nconst fmtDate=s=>/^\\d{4}-\\d{2}-\\d{2}$/.test(s)?Logic.parseYmd(s).toLocaleDateString(loc()):s;")

# history is kept as far back as the oldest steps goal needs
js = rep(js, "function pruneHist(){const keep=Logic.addDays(today(),-500),out={};for(const d of Object.keys(S.hist))if(d>=keep)out[d]=S.hist[d];S.hist=out;}",
         "function pruneHist(){const starts=S.goals.filter(g=>g.type==='steps').map(g=>g.start),keep=[Logic.addDays(today(),-500),...starts].sort()[0],out={};\n"
         "  for(const d of Object.keys(S.hist))if(d>=keep)out[d]=S.hist[d];S.hist=out;}")
js = rep(js, 'steps:S.steps,lastSync:S.lastSync', 'steps:S.steps,stepsDay:S.stepsDay,lastSync:S.lastSync')

# strict validation of what comes back from localStorage
js = rep(js, "function load(){", r"""const num=(v,max)=>Math.min(max,Math.max(0,Math.floor(+v)||0));
const YMD=/^\d{4}-\d{2}-\d{2}$/;
function cleanGoal(g){
  if(!g||typeof g!=='object'||(g.type!=='steps'&&g.type!=='manual')||!YMD.test(String(g.start)))return null;
  const log={};if(g.log&&typeof g.log==='object')for(const d of Object.keys(g.log))if(YMD.test(d)&&g.log[d]===true)log[d]=true;
  return{id:String(g.id||uid()).slice(0,40),type:g.type,target:num(g.target,999999),name:String(g.name||'').slice(0,60),nameEn:String(g.nameEn||g.name||'').slice(0,60),
    start:String(g.start),base:num(g.base,100000),total:100,level:num(g.level,100000),best:num(g.best,100000),doneToday:Boolean(g.doneToday),log};
}
function cleanAward(a){
  if(!a||typeof a!=='object')return null;
  return{goalId:String(a.goalId||'').slice(0,40),ru:String(a.ru||'').slice(0,60),en:String(a.en||'').slice(0,60),date:String(a.date||'').slice(0,12),
    emb:['steps',...EMBS].includes(a.emb)?a.emb:'steps',frame:FRAMES.includes(a.frame)?a.frame:'circle'};
}
function load(){""")
js = rep(js, "if(Array.isArray(j.goals))S.goals=j.goals.filter(g=>g&&g.id&&(g.type==='steps'||g.type==='manual')&&g.start);",
         'if(Array.isArray(j.goals))S.goals=j.goals.map(cleanGoal).filter(Boolean);')
js = rep(js, "if(j.hist&&typeof j.hist==='object')S.hist=j.hist;S.steps=+j.steps||0;",
         "if(j.hist&&typeof j.hist==='object')for(const d of Object.keys(j.hist))if(YMD.test(d)&&Number.isFinite(+j.hist[d]))S.hist[d]=Math.max(0,Math.round(+j.hist[d]));\n"
         "  S.stepsDay=String(j.stepsDay||'');S.steps=S.stepsDay===today()?num(j.steps,200000):0;")
js = rep(js, "if(j.celebrated&&typeof j.celebrated==='object')S.celebrated=j.celebrated;if(Array.isArray(j.awards))S.awards=j.awards;",
         "if(j.celebrated&&typeof j.celebrated==='object')for(const k of Object.keys(j.celebrated))if(Array.isArray(j.celebrated[k]))S.celebrated[String(k).slice(0,40)]=j.celebrated[k].map(Number).filter(Number.isFinite);\n"
         "  if(Array.isArray(j.awards))S.awards=j.awards.map(cleanAward).filter(Boolean);")

# award date is stored as a day and formatted in the current language
js = rep(js, "date:new Date().toLocaleDateString('ru-RU')", 'date:today()')
js = rep(js, 'earned.map((a,i)=>row(a,i,false)).join(\'\')', 'earned.map((a,i)=>row({...a,date:fmtDate(a.date)},i,false)).join(\'\')')

# end of the challenge: the last day is today + (left-1) while today is still open
js = rep(js, '${lvl>=g.total?t.goOn:endDate(left)}', '${lvl>=g.total?t.goOn:endDate(g.doneToday?left:Math.max(0,left-1))}')

# texts
js = rep(js, "channelName:'Напоминания о цели'},",
         "channelName:'Напоминания о цели',notifAsk:'Разреши уведомления, чтобы получать напоминания.',noHealthApp:'Health Connect не найден на телефоне. Установи или включи его.',histNote:' (доступны только последние 30 дней)'},")
js = rep(js, "channelName:'Goal reminders'}",
         "channelName:'Goal reminders',notifAsk:'Allow notifications to get reminders.',noHealthApp:'Health Connect was not found on this phone. Install or enable it.',histNote:' (only the last 30 days are available)'}")

# health: why access failed, limited history warning
js = rep(js, "if(!a.ok){S.health='off';return false;}", "if(!a.ok){S.health='off';S.healthWhy='missing';return false;}\n  S.healthWhy='';")
js = rep(js, "if(!(await ensureHealth(true)))return fail(t.noHealth);", "if(!(await ensureHealth(true)))return fail(S.healthWhy==='missing'?t.noHealthApp:t.noHealth);")
js = rep(js, "else if(manual)toast(T().noHealth);", "else if(manual)toast(S.healthWhy==='missing'?T().noHealthApp:T().noHealth);")
js = rep(js, "S.steps=S.hist[today()]||0;S.lastSync=Date.now();", "S.steps=S.hist[today()]||0;S.stepsDay=today();S.lastSync=Date.now();")
js = rep(js, "if(p.days===null)toast(S.lang==='ru'?`Samsung Health: ${base} дн. подряд от ${p.target} шагов`:`Samsung Health: ${base}-day streak of ${p.target}+ steps`);",
         "if(p.days===null)toast((S.lang==='ru'?`Samsung Health: ${base} дн. подряд от ${p.target} шагов`:`Samsung Health: ${base}-day streak of ${p.target}+ steps`)+(S.histOk?'':T().histNote));")

# async flags
js = rep(js, "if(S.syncBusy)return;S.syncBusy=true;if(manual)render();", "if(S.syncBusy||(S.busy&&!manual))return;S.syncBusy=true;if(manual)render();")
js = rep(js, "if(manual||!f||f.tagName!=='INPUT')render();", "if(manual||(!S.busy&&(!f||f.tagName!=='INPUT')))render();")
js = rep(js, "if(S.tab!==arg){S.tab=arg;S.enter=true;S.upd='idle';render();", "if(S.tab!==arg){S.tab=arg;S.enter=true;if(S.upd!=='check'&&S.upd!=='down')S.upd='idle';render();")

# reminders: serialized, and 'not asked yet' is not 'denied'
js = rep(js, "const Notify={async reschedule(){\n  try{\n    const t=T();",
         "let notifChain=Promise.resolve();\nconst Notify={reschedule(){notifChain=notifChain.then(Notify.run).catch(()=>{});return notifChain;},async run(){\n  try{\n    const t=T();")
js = rep(js, "S.notif=perm==='granted'||perm==='unavailable'?'ok':'denied';", "S.notif=perm==='granted'||perm==='unavailable'?'ok':perm==='denied'?'denied':'prompt';")
js = rep(js, "${S.notif==='denied'?`<div class=\"hint\">${t.notifOff} <button class=\"pill press\" data-act=\"notifperm\">${t.notifAllow}</button></div>`:''}",
         "${S.notif==='denied'||S.notif==='prompt'?`<div class=\"hint\">${S.notif==='denied'?t.notifOff:t.notifAsk} <button class=\"pill press\" data-act=\"notifperm\">${t.notifAllow}</button></div>`:''}")

# typed code survives re-renders, time picker does not leak, a new day pulls fresh steps
js = rep(js, "/* reminders: daily, and today's one is skipped when every goal is already done */",
         "$('#phone').addEventListener('input',e=>{if(e.target.id==='code')S.codeVal=e.target.value;});\n/* reminders: daily, and today's one is skipped when every goal is already done */")
js = rep(js, "function pickTime(){\n  const inp=document.createElement('input');inp.type='time';",
         "function pickTime(){\n  const old=document.getElementById('tpick');if(old)old.remove();\n  const inp=document.createElement('input');inp.type='time';inp.id='tpick';")
js = rep(js, "S.steps=S.hist[d]||0;recompute();render();}}", "S.steps=S.hist[d]||0;S.stepsDay=d;recompute();render();Notify.reschedule();if(S.health==='ok')doSync(false);}}")
js = rep(js, "$('#phone').dataset.pal=S.pal;\n  recompute();render();", "$('#phone').dataset.pal=S.pal;\n  try{recompute();}catch(_){S.goals=[];S.goal=null;}\n  render();")
open(p, 'w', encoding='utf-8').write(js)

# ------------------------------------------------------------------ native.js
p = f'{W}/www/js/native.js'
n = open(p, encoding='utf-8').read()
n = rep(n, "if (!H) return { ok: true, demo: true };", "if (!H) return isNative() ? { ok: false, reason: 'plugin-missing' } : { ok: true, demo: true };")
n = rep(n, "if (!H) return { ok: true, history: true };", "if (!H) return { ok: !isNative(), history: !isNative() };", 2)
n = rep(n, "if (!H) return demoSteps(days);", "if (!H) {\n      if (isNative()) throw new Error('Health plugin missing');\n      return demoSteps(days);\n    }")
n = rep(n, "if (!LN) return 'unavailable';", "if (!LN) return isNative() ? 'denied' : 'unavailable';")
open(p, 'w', encoding='utf-8').write(n)

# ------------------------------------------------------------------ android
open(f'{W}/android/app/src/main/res/xml/file_paths.xml', 'w', encoding='utf-8').write(
    '<?xml version="1.0" encoding="utf-8"?>\n<paths xmlns:android="http://schemas.android.com/apk/res/android">\n'
    '    <cache-path name="updates" path="updates/" />\n</paths>\n')
p = f'{W}/android/app/build.gradle'
g = open(p, encoding='utf-8').read()
g = rep(g, "apply plugin: 'com.android.application'\n",
        "apply plugin: 'com.android.application'\n\n// one place to bump: versionCode is derived from it (1.2.3 -> 10203) so the in-app updater always sees a higher code\n"
        "def appVersion = \"1.0.0\"\ndef appVersionCode = appVersion.tokenize('.').with { it[0].toInteger() * 10000 + it[1].toInteger() * 100 + it[2].toInteger() }\n")
g = rep(g, 'versionCode 1\n        versionName "1.0.0"', 'versionCode appVersionCode\n        versionName appVersion')
open(p, 'w', encoding='utf-8').write(g)
print('patched')

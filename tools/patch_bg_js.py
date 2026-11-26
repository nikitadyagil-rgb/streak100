# One-off patch: JS side of the quiet steps check before reminders.
W = 'D:/Ai/streak100/www/js'


def rep(s, old, new):
    assert s.count(old) == 1, f'{s.count(old)} matches for {old[:70]!r}'
    return s.replace(old, new)


# ------------------------------------------------------------------ native.js
p = f'{W}/native.js'
n = open(p, encoding='utf-8').read()
n = rep(n, '  /* ---- updates from GitHub Releases ---- */', r"""  /* ---- quiet steps check before reminders: native alarms (5 minutes before each reminder) ---- */
  async function bgConfigure(cfg) {
    const B = plugin('Background');
    if (B) await B.configure(cfg);
  }
  async function bgStatus() {
    const B = plugin('Background');
    if (!B) return { none: true, exact: true };
    try { return await B.status(); } catch (_) { return { available: false, backgroundGranted: false, exact: true }; }
  }
  async function bgRequest() { const B = plugin('Background'); if (B) await B.requestBackground(); }
  async function openExact() { const B = plugin('Background'); if (B) await B.openExactSettings(); }

  /* ---- updates from GitHub Releases ---- */""")
n = rep(n, '    notifPermission, notifCancelAll, notifSchedule, exactStatus, exactRequest,',
        '    notifPermission, notifCancelAll, notifSchedule, exactStatus, exactRequest,\n    bgConfigure, bgStatus, bgRequest, openExact,')
open(p, 'w', encoding='utf-8').write(n)

# ------------------------------------------------------------------ app.js
p = f'{W}/app.js'
js = open(p, encoding='utf-8').read()
js = rep(js, "notif:'ok',exact:'ok',", "notif:'ok',exact:'ok',bg:'none',")
js = rep(js, "histNote:' (доступны только последние 30 дней)'},",
         "histNote:' (доступны только последние 30 дней)',bgNeeds:'Чтобы шаги проверялись в фоне за 5 минут до напоминания, разреши фоновое чтение шагов.',"
         "bgOk:'Шаги проверяются в фоне за 5 минут до каждого напоминания (в 16:55 для 17:00). Если цель уже выполнена, напоминание не придёт.',"
         "bgNo:'На этом телефоне Health Connect не читает шаги в фоне. Напоминание придёт без предварительной проверки, шаги обновятся при открытии приложения.'},")
js = rep(js, "histNote:' (only the last 30 days are available)'}",
         "histNote:' (only the last 30 days are available)',bgNeeds:'To check steps in the background 5 minutes before a reminder, allow background reading of steps.',"
         "bgOk:'Steps are checked in the background 5 minutes before each reminder (16:55 for 17:00). If the goal is already done, no reminder comes.',"
         "bgNo:'Health Connect on this phone cannot read steps in the background. The reminder comes without a pre-check, steps update when you open the app.'}")

old_start = js.index('const Notify={reschedule()')
old_end = js.index('}catch(_){}}};', old_start) + len('}catch(_){}}};')
js = js[:old_start] + r"""const Notify={reschedule(){notifChain=notifChain.then(Notify.run).catch(()=>{});return notifChain;},async run(){
  try{
    const t=T();
    await Native.notifCancelAll(); // reminders from 1.0.0 lived in the notifications plugin; now native alarms do the check and the reminder
    const perm=await Native.notifPermission(false);
    S.notif=perm==='granted'||perm==='unavailable'?'ok':perm==='denied'?'denied':'prompt';
    const manual=S.goals.filter(g=>g.type==='manual');
    await Native.bgConfigure({times:S.goals.length&&S.notif==='ok'?S.times:[],targets:S.goals.filter(g=>g.type==='steps').map(g=>g.target),
      hasManual:manual.length>0,manualOpen:manual.some(g=>!g.doneToday),day:today(),title:t.notifTitle,body:t.notifBody,channel:t.channelName});
    const b=await Native.bgStatus();
    S.exact=b.exact===false?'denied':'ok';
    S.bg=b.none?'none':!b.available?'unsupported':b.backgroundGranted?'ok':'needs';
  }catch(_){}}};""" + js[old_end:]

js = rep(js, "${S.exact==='denied'?`<div class=\"hint\">${t.exactOff} <button class=\"pill press\" data-act=\"exact\">${t.notifAllow}</button></div>`:''}</div>",
         "${S.exact==='denied'?`<div class=\"hint\">${t.exactOff} <button class=\"pill press\" data-act=\"exact\">${t.notifAllow}</button></div>`:''}\n"
         "      ${S.bg==='needs'?`<div class=\"hint\">${t.bgNeeds} <button class=\"pill press\" data-act=\"bgperm\">${t.notifAllow}</button></div>`:S.bg==='ok'?`<div class=\"hint\">${t.bgOk}</div>`:S.bg==='unsupported'?`<div class=\"hint\">${t.bgNo}</div>`:''}</div>")
js = rep(js, "else if(a==='exact'){Native.exactRequest().catch(()=>{});}",
         "else if(a==='exact'){Native.openExact().catch(()=>{});}\n"
         "  else if(a==='bgperm'){Native.bgRequest().catch(()=>{}).then(()=>Notify.reschedule()).then(render);}")
open(p, 'w', encoding='utf-8').write(js)
print('js patched')

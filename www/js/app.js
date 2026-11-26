
const I18N = {
  ru:{hello:'Привет',helloSub:'Введи код цели или создай свою кнопкой «+».',codePh:'steps 6000 6',start:'Начать',
    codeHint:'steps 6000 6: уже 6 дней. steps 6000: дни подряд возьмём из Samsung Health. steps 6000 0: начать с нуля.',codeErr:'Не понял код. Пример: steps 6000 6',
    goals:'Цели',ach:'Награды',set:'Настройки',today:'Сегодня',done:'Выполнено',notDone:'Ещё нет',
    stepsOf:'шагов из',end:'Конец марафона',days:'дней осталось',activity:'Активность за 7 дней',goalLbl:'цель',
    manualHint:'Ручная цель. Приложение её не проверяет, ты сам жмёшь «Выполнено».',
    name:'Название цели',create:'Создать',cancel:'Отмена',addGoal:'Новая цель',byCode:'По коду',byHand:'Вручную',
    markDone:'Выполнено сегодня',marked:'Отмечено на сегодня',tiers:'Значки серии',
    pal:'Цветовая гамма',achTitle:'Награды',achEmpty:'Дойди до 100 уровня',lang:'Язык',notif:'Уведомления',notifHint:'Напомнить, если цель не выполнена',
    addTime:'+ время',upd:'Проверить обновления',updNow:'Ищу обновление…',updNew:'Доступна версия',updOk:'У тебя последняя версия',
    ver:'Версия',updDo:'Скачать и установить',health:'Samsung Health',healthOk:'Подключено',syncd:'Синхр. 2 мин назад',sync:'Синхронизировать',syncing:'Синхронизация…',syncNow:'Синхр. только что',beyond:'сверх базы 100',goOn:'База 100 выполнена, серия идёт дальше',secretT:'Тайная награда',secretH:'Скрыта. Продолжай серию',special:'Особые значки',
    allow:'Разрешить доступ к шагам',healthOff:'Нет доступа',noHealth:'Нужен доступ к шагам (Health Connect). Нажми «Разрешить доступ к шагам».',syncErr:'Не получилось синхронизировать',updDown:'Загрузка',updErr:'Не удалось проверить обновления',updPerm:'Разреши установку из этого приложения и нажми ещё раз',notifOff:'Уведомления выключены в системе.',notifAllow:'Включить',exactOff:'Точное время выключено в системе.',notifTitle:'Серия 100',notifBody:'Цель на сегодня ещё не выполнена. Загляни в приложение.',channelName:'Напоминания о цели',notifAsk:'Разреши уведомления, чтобы получать напоминания.',noHealthApp:'Health Connect не найден на телефоне. Установи или включи его.',histNote:' (доступны только последние 30 дней)',bgNeeds:'Чтобы шаги проверялись в фоне за 5 минут до напоминания, разреши фоновое чтение шагов.',bgOk:'Шаги проверяются в фоне за 5 минут до каждого напоминания (в 16:55 для 17:00). Если цель уже выполнена, напоминание не придёт.',bgNo:'На этом телефоне Health Connect не читает шаги в фоне. Напоминание придёт без предварительной проверки, шаги обновятся при открытии приложения.'},
  en:{hello:'Hi',helloSub:'Enter a goal code or create your own with “+”.',codePh:'steps 6000 6',start:'Start',
    codeHint:'steps 6000 6: 6 days already done. steps 6000: we take the streak from Samsung Health. steps 6000 0: start from zero.',codeErr:'Invalid code. Example: steps 6000 6',
    goals:'Goals',ach:'Awards',set:'Settings',today:'Today',done:'Done',notDone:'Not yet',
    stepsOf:'steps of',end:'Challenge ends',days:'days left',activity:'Last 7 days',goalLbl:'goal',
    manualHint:'Manual goal. The app does not verify it, you tap “Done” yourself.',
    name:'Goal name',create:'Create',cancel:'Cancel',addGoal:'New goal',byCode:'By code',byHand:'Manual',
    markDone:'Done today',marked:'Marked for today',tiers:'Streak badges',
    pal:'Colour scheme',achTitle:'Awards',achEmpty:'Reach level 100',lang:'Language',notif:'Notifications',notifHint:'Remind me if the goal is not done',
    addTime:'+ time',upd:'Check for updates',updNow:'Checking for updates…',updNew:'Version available',updOk:'You have the latest version',
    ver:'Version',updDo:'Download and install',health:'Samsung Health',healthOk:'Connected',syncd:'Synced 2 min ago',sync:'Sync now',syncing:'Syncing…',syncNow:'Synced just now',beyond:'beyond the 100 base',goOn:'Base 100 done, the streak goes on',secretT:'Secret award',secretH:'Hidden. Keep the streak going',special:'Special badges',
    allow:'Allow access to steps',healthOff:'No access',noHealth:'Access to steps (Health Connect) is needed. Tap “Allow access to steps”.',syncErr:'Could not sync',updDown:'Downloading',updErr:'Could not check for updates',updPerm:'Allow installs from this app, then tap again',notifOff:'Notifications are off in system settings.',notifAllow:'Turn on',exactOff:'Exact timing is off in system settings.',notifTitle:'Series 100',notifBody:'Today\'s goal is not done yet. Open the app.',channelName:'Goal reminders',notifAsk:'Allow notifications to get reminders.',noHealthApp:'Health Connect was not found on this phone. Install or enable it.',histNote:' (only the last 30 days are available)',bgNeeds:'To check steps in the background 5 minutes before a reminder, allow background reading of steps.',bgOk:'Steps are checked in the background 5 minutes before each reminder (16:55 for 17:00). If the goal is already done, no reminder comes.',bgNo:'Health Connect on this phone cannot read steps in the background. The reminder comes without a pre-check, steps update when you open the app.'}
};
/* colour schemes: each sets accent pair, wallpaper blobs and the badge hue ramp, for light and dark */
const PALS={
  indigo:{ru:'Индиго',en:'Indigo',hue:236,step:3,s0:72,s1:1,
    light:{accent:'#4f6bff',accent2:'#8b5cf6',b1:'#7f9bff',b2:'#c39bff',b3:'#7fe0f5',wall:'#dfe6ff'},
    dark:{accent:'#6b85ff',accent2:'#a78bfa',b1:'#3a52d9',b2:'#7b45d8',b3:'#1b8fb0',wall:'#080b1c'}},
  ocean:{ru:'Океан',en:'Ocean',hue:200,step:2.2,s0:80,s1:.5,
    light:{accent:'#0a84ff',accent2:'#00b7d4',b1:'#7cc4ff',b2:'#8de3e0',b3:'#a9b9ff',wall:'#dcf0ff'},
    dark:{accent:'#3ba0ff',accent2:'#2fd0e3',b1:'#0f5fc4',b2:'#0b8a9a',b3:'#2a3fa8',wall:'#041423'}},
  sunset:{ru:'Закат',en:'Sunset',hue:30,step:-3.6,s0:90,s1:0,
    light:{accent:'#ff6a3d',accent2:'#e5368f',b1:'#ffb089',b2:'#ff9ec4',b3:'#ffd88a',wall:'#ffe9dd'},
    dark:{accent:'#ff7a4d',accent2:'#f0489f',b1:'#c2431c',b2:'#a3206b',b3:'#a86a12',wall:'#1c0a0c'}},
  forest:{ru:'Лес',en:'Forest',hue:140,step:2.6,s0:60,s1:1,
    light:{accent:'#12a06b',accent2:'#1fb5b0',b1:'#8fe3b5',b2:'#8ee0e6',b3:'#d3f08a',wall:'#e0f6ea'},
    dark:{accent:'#2ccf8c',accent2:'#31c9c4',b1:'#0f7a4c',b2:'#0c7a80',b3:'#4a7a14',wall:'#06130e'}},
  graphite:{ru:'Графит',en:'Graphite',hue:225,step:0,s0:6,s1:.2,
    light:{accent:'#2b2d3a',accent2:'#6c7088',b1:'#c9ccd8',b2:'#e3e5ee',b3:'#b4b9cc',wall:'#eceef4'},
    dark:{accent:'#e8eaf5',accent2:'#9aa0ba',b1:'#3a3e52',b2:'#262938',b3:'#4a4f68',wall:'#0a0b10','on-accent':'#10111a'}}
};
(function(){const v=o=>Object.entries(o).map(([k,x])=>`--${k}:${x}`).join(';');let css='';
  for(const [id,p] of Object.entries(PALS)){const d=v(p.dark);
    css+=`.phone[data-pal="${id}"]{${v(p.light)}}@media (prefers-color-scheme:dark){:root:not([data-theme="light"]) .phone[data-pal="${id}"]{${d}}}:root[data-theme="dark"] .phone[data-pal="${id}"]{${d}}`;}
  const st=document.createElement('style');st.textContent=css;document.head.appendChild(st);})();
const $=s=>document.querySelector(s), T=()=>I18N[S.lang], esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const TABS=['goals','ach','set'];
const S={lang:'ru',pal:'graphite',goals:[],gi:0,slide:'',dragged:false,syncBusy:false,countFrom:null,tab:'goals',goal:null,sheet:false,sheetMode:'code',err:'',upd:'idle',updInfo:null,updPct:0,times:['17:00'],enter:true,codeVal:'',
  steps:0,stepsDay:'',hist:{},lastSync:0,health:'unknown',healthWhy:'',histOk:false,notif:'ok',exact:'ok',bg:'none',celebrated:{},awards:[],busy:false};
const DAYN={ru:['вс','пн','вт','ср','чт','пт','сб'],en:['Sun','Mon','Tue','Wed','Thu','Fri','Sat']};
const today=()=>Logic.ymd(new Date());
const fmtDate=s=>/^\d{4}-\d{2}-\d{2}$/.test(s)?Logic.parseYmd(s).toLocaleDateString(loc()):s;
const uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,6);
function week(){const td=today();return Array.from({length:7},(_,i)=>{const d=Logic.addDays(td,i-6);return{v:d===td?S.steps:(S.hist[d]||0),label:DAYN[S.lang][Logic.parseYmd(d).getDay()]};});}
/* persistence: one JSON blob in localStorage, validated on load */
const KEY='series100.v1';
function pruneHist(){const starts=S.goals.filter(g=>g.type==='steps').map(g=>g.start),keep=[Logic.addDays(today(),-500),...starts].sort()[0],out={};
  for(const d of Object.keys(S.hist))if(d>=keep)out[d]=S.hist[d];S.hist=out;}
function save(){try{pruneHist();localStorage.setItem(KEY,JSON.stringify({lang:S.lang,pal:S.pal,times:S.times,goals:S.goals,gi:S.gi,hist:S.hist,steps:S.steps,stepsDay:S.stepsDay,lastSync:S.lastSync,health:S.health,histOk:S.histOk,celebrated:S.celebrated,awards:S.awards}));}catch(_){}}
const num=(v,max)=>Math.min(max,Math.max(0,Math.floor(+v)||0));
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
function load(){try{const j=JSON.parse(localStorage.getItem(KEY)||'null');if(!j||typeof j!=='object')return;
  if(j.lang==='ru'||j.lang==='en')S.lang=j.lang;if(PALS[j.pal])S.pal=j.pal;
  if(Array.isArray(j.times))S.times=j.times.filter(x=>/^\d{2}:\d{2}$/.test(x)).slice(0,6);
  if(Array.isArray(j.goals))S.goals=j.goals.map(cleanGoal).filter(Boolean);
  S.gi=Math.min(Math.max(0,+j.gi||0),Math.max(0,S.goals.length-1));
  if(j.hist&&typeof j.hist==='object')for(const d of Object.keys(j.hist))if(YMD.test(d)&&Number.isFinite(+j.hist[d]))S.hist[d]=Math.max(0,Math.round(+j.hist[d]));
  S.stepsDay=String(j.stepsDay||'');S.steps=S.stepsDay===today()?num(j.steps,200000):0;S.lastSync=+j.lastSync||0;
  if(j.health==='ok')S.health='ok';S.histOk=Boolean(j.histOk);
  if(j.celebrated&&typeof j.celebrated==='object')for(const k of Object.keys(j.celebrated))if(Array.isArray(j.celebrated[k]))S.celebrated[String(k).slice(0,40)]=j.celebrated[k].map(Number).filter(Number.isFinite);
  if(Array.isArray(j.awards))S.awards=j.awards.map(cleanAward).filter(Boolean);
  S.goal=S.goals[S.gi]||null;}catch(_){}}
function pagerWrap(h){
  const dots=S.goals.length>1?`<div class="dots">${S.goals.map((_,k)=>`<button class="dot ${k===S.gi?'on':''}" data-act="goto:${k}" aria-label="${k+1}"></button>`).join('')}</div>`:'';
  return dots+`<div class="pager ${S.slide}" id="pager">${h}</div>`;
}
const loc=()=>S.lang==='ru'?'ru-RU':'en-GB';
function endDate(left){const d=new Date();d.setDate(d.getDate()+left);return d.toLocaleDateString(loc(),{day:'numeric',month:'long',year:'numeric'});}
const R=78,LEN=2*Math.PI*R;
function goalsView(t){
  if(!S.goal) return `<div class="rise" style="--i:0;display:flex;justify-content:center;margin:6px 0 4px">${badge(1,104,false,'bd')}</div>
    <div class="rise" style="--i:1"><p class="muted" style="font-size:16px;line-height:1.45;margin:6px 4px 20px;text-align:center">${t.helloSub}</p>
    <input class="code" id="code" placeholder="${t.codePh}" autocomplete="off" value="${esc(S.codeVal)}">
    <div class="err">${esc(S.err)}</div>
    <button class="btn press" data-act="go">${t.start}</button></div>`;
  const g=S.goal,lvl=g.level,pct=lvl<=g.total?lvl/g.total:((lvl-1)%g.total+1)/g.total,ok=Boolean(g.doneToday),left=Math.max(0,g.total-lvl);
  let i=0,h=`<div class="card glass hero rise" style="--i:${i++}"><div class="ringbox">
    <svg class="ring" viewBox="0 0 180 180"><circle class="ring-bg" cx="90" cy="90" r="${R}"/><circle class="ring-fg" cx="90" cy="90" r="${R}" style="--len:${LEN}" stroke-dasharray="${LEN}" stroke-dashoffset="${LEN*(1-pct)}"/></svg>
    <div class="bdw press" data-act="tapbadge">${badge(lvl,122,true,'bd')}</div></div>
    <div class="gname">${esc(S.lang==='ru'?g.name:g.nameEn)}</div><div class="muted" style="font-size:13px;margin-top:2px">${lvl<=g.total?`${lvl} / ${g.total} · ${Math.round(pct*100)}%`:`${lvl} · ${t.beyond}`}</div></div>`;
  if(g.type==='steps'){
    const max=Math.max(8000,Math.ceil(g.target*1.3/1000)*1000),gl=g.target/max*100;
    h+=`<div class="card glass rise" style="--i:${i++}"><div class="today"><div><div class="lbl">${t.today}</div><div class="steps" data-count="${S.steps}" data-from="${S.enter?0:(S.countFrom??S.steps)}">${S.steps.toLocaleString(loc())}</div>
      <div class="row" style="margin-top:2px">${t.stepsOf} ${g.target.toLocaleString(loc())}</div></div><span class="badge ${ok?'ok':''}">${ok?t.done:t.notDone}</span></div>
      <div class="bar"><i style="width:${Math.min(100,S.steps/g.target*100)}%"></i></div>
      <button class="btn ghost press" style="padding:11px;font-size:14px;margin-top:12px" data-act="sync">${S.syncBusy?'<span class="spin"></span>'+t.syncing:(S.health==='ok'?t.sync:t.allow)}</button>
      <div class="hint" id="synclbl" style="text-align:center;font-size:10px;margin:6px 0 0">${Logic.agoText(S.lastSync,Date.now(),S.lang)}</div></div>
      <div class="card glass rise" style="--i:${i++}"><div class="lbl">${t.activity}</div><div class="plot">
      <div class="gl" style="bottom:${gl}%"><span>${t.goalLbl} ${g.target}</span></div>
      ${week().map((w,k)=>`<div class="b ${k===6?'cur':w.v>=g.target?'ok':''}" style="--i:${k};height:${Math.min(100,w.v/max*100)}%"></div>`).join('')}</div>
      <div class="days">${week().map(w=>`<span>${w.label}</span>`).join('')}</div></div>`;
  } else {
    h+=`<div class="card glass rise" style="--i:${i++}"><div class="today"><div><div class="lbl">${t.today}</div><div class="hint" style="margin:6px 0 0">${t.manualHint}</div></div><span class="badge ${ok?'ok':''}">${ok?t.done:t.notDone}</span></div>
      <button class="btn press ${ok?'ghost':''}" data-act="mark">${ok?t.marked:t.markDone}</button></div>`;
  }
  h+=`<div class="card glass rise" style="--i:${i++}"><div class="lbl">${t.end}</div><div style="font-size:20px;font-weight:800;letter-spacing:-.02em;margin-top:6px">${lvl>=g.total?t.goOn:endDate(g.doneToday?left:Math.max(0,left-1))}</div>${lvl>=g.total?'':`<div class="row" style="margin-top:2px">${left} ${t.days}</div>`}</div>
    <div class="card glass rise" style="--i:${i++}"><div class="lbl">${t.tiers}</div><div class="tiers">${Array.from({length:20},(_,k)=>k?k*5:1).map(l=>`<div class="tier ${lvl>=l?'':'off'}">${badge(l,42)}<div>${l}+</div></div>`).join('')}</div><div class="lbl" style="margin-top:16px">${t.special}</div><div class="tiers" style="grid-template-columns:repeat(3,1fr)">${MILES.map(m=>lvl>=m.at?`<div class="tier">${badge(m.at,56)}<div>${m.at}+</div></div>`:`<div class="tier off">${lockTile(56)}<div>${m.show?m.at:'&nbsp;'}</div></div>`).join('')}</div></div>`;
  return pagerWrap(h);
}
const EMBS=['book','drop','dumb','moon'],FRAMES=['circle','hex','scal','shield'];
/* secret awards: hidden until any goal reaches the day count, gold medals */
const SECRETS=[
  {at:200,emb:'double',frame:'scal',ru:'Двойная сотня',en:'Double Century',hint:{ru:'200 дней подряд',en:'200 days in a row'}},
  {at:300,emb:'helm',frame:'shield',ru:'Спартанец',en:'Spartan',hint:{ru:'300 дней подряд. Это Спарта!',en:'300 days in a row. This is Sparta!'}},
  {at:365,emb:'sun',frame:'circle',ru:'Год в строю',en:'A Year Strong',hint:{ru:'365 дней подряд',en:'365 days in a row'}},
  {at:777,emb:'clover',frame:'hex',ru:'Счастливая семёрка',en:'Lucky Seven',hint:{ru:'777 дней подряд',en:'777 days in a row'}},
  {at:1000,emb:'legend',frame:'hex',ru:'Легенда',en:'Legend',hint:{ru:'1000 дней подряд',en:'1000 days in a row'}}];
function addAward(g){const n=S.awards.length;
  S.awards=[...S.awards,{goalId:g.id,ru:g.name,en:g.nameEn,date:today(),emb:g.type==='steps'?'steps':EMBS[n%EMBS.length],frame:FRAMES[n%FRAMES.length]}];}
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
function confetti(key){
  const cv=$('#confetti'),ph=$('#phone');if(!cv||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  const dpr=Math.min(2,devicePixelRatio||1),W=ph.clientWidth,H=ph.clientHeight;cv.width=W*dpr;cv.height=H*dpr;
  const ctx=cv.getContext('2d');ctx.setTransform(dpr,0,0,dpr,0,0);
  const m=MED[key]||MED['100'],cols=[m.a,m.b,m.r,'#ffffff','#ffd45a'],ps=[];
  const burst=(x,y,n,ang,spread,sp)=>{for(let i=0;i<n;i++){const a=ang+(Math.random()-.5)*spread,v=sp*(.5+Math.random()*.7);
    ps.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,w:5+Math.random()*6,h:3+Math.random()*5,r:Math.random()*6.28,vr:(Math.random()-.5)*.4,fl:Math.random()*6,c:cols[i%cols.length],max:2400+Math.random()*1400,round:Math.random()<.25});}};
  burst(W/2,H*.4,90,-Math.PI/2,1.9,13);burst(0,H*.72,45,-Math.PI/3,.7,15);burst(W,H*.72,45,-2*Math.PI/3,.7,15);
  setTimeout(()=>burst(W/2,H*.3,60,-Math.PI/2,2.4,11),380);
  const t0=performance.now();let last=t0;
  const f=now=>{const dt=Math.min(32,now-last)/16.7,age=now-t0;last=now;ctx.clearRect(0,0,W,H);let alive=0;
    for(const p of ps){p.vx*=Math.pow(.985,dt);p.vy=p.vy*Math.pow(.985,dt)+.32*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.r+=p.vr*dt;p.fl+=.18*dt;
      const al=1-Math.max(0,(age-p.max*.6)/(p.max*.4));if(al<=0||p.y>H+20)continue;alive++;
      ctx.save();ctx.translate(p.x,p.y);ctx.rotate(p.r);ctx.globalAlpha=al;ctx.fillStyle=p.c;
      if(p.round){ctx.beginPath();ctx.arc(0,0,p.w/3,0,6.3);ctx.fill();}else{ctx.scale(1,Math.cos(p.fl));ctx.fillRect(-p.w/2,-p.h/2,p.w,p.h);}
      ctx.restore();}
    if(alive&&age<4600)requestAnimationFrame(f);else ctx.clearRect(0,0,W,H);};
  requestAnimationFrame(f);}
function achView(t){
  const row=(a,i,locked,prog)=>`<div class="card glass ach rise ${locked?'locked':''} ${a.mile?'special':''}" style="--i:${i}${a.mile?`;--sc:${MED[a.mile].b}`:''}"><div class="mw">${a.mile?mileMedal(a.mile,72,a.n):medal(a.emb,a.frame,72,a.n??(locked?prog:100),a.gold)}</div><div style="flex:1;min-width:0"><b>${esc(S.lang==='ru'?a.ru:a.en)}</b>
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
  return earned.map((a,i)=>row({...a,date:fmtDate(a.date)},i,false)).join('')+cur+sec;
}
function setView(t){
  const u=S.upd,ok=S.health==='ok',busy=u==='check'||u==='down';
  const msg=u==='check'?`<span class="spin"></span>${t.updNow}`:u==='new'?`${t.updNew} ${S.updInfo?esc(S.updInfo.version):''}`:u==='ok'?t.updOk:u==='down'?`<span class="spin"></span>${t.updDown} ${S.updPct}%`:u==='perm'?t.updPerm:u==='err'?t.updErr:'';
  return `<div class="card glass rise" style="--i:0">
    <div class="set"><span>${t.lang}</span><span class="seg" data-i="${S.lang==='ru'?0:1}"><i></i><button data-act="lang:ru" aria-pressed="${S.lang==='ru'}">RU</button><button data-act="lang:en" aria-pressed="${S.lang==='en'}">EN</button></span></div>
    <div class="set" style="display:block"><div>${t.pal}</div><div class="sws">${Object.keys(PALS).map(id=>`<div class="swc"><button class="sw press ${S.pal===id?'sel':''}" data-act="pal:${id}" aria-label="${PALS[id][S.lang]}" aria-pressed="${S.pal===id}" style="background:linear-gradient(135deg,${PALS[id].light.accent},${PALS[id].light.accent2})"></button><span>${PALS[id][S.lang]}</span></div>`).join('')}</div></div>
    <div class="set" style="display:block"><div>${t.notif}</div><div class="hint" style="margin:2px 0 10px">${t.notifHint}</div>
      <div style="display:flex;flex-wrap:wrap;gap:8px">${S.times.map((x,k)=>`<span class="time">${x}<button data-act="rm:${k}" aria-label="remove">×</button></span>`).join('')}${S.times.length<6?`<button class="pill press" data-act="addTime">${t.addTime}</button>`:''}</div>
      ${S.notif==='denied'||S.notif==='prompt'?`<div class="hint">${S.notif==='denied'?t.notifOff:t.notifAsk} <button class="pill press" data-act="notifperm">${t.notifAllow}</button></div>`:''}
      ${S.exact==='denied'?`<div class="hint">${t.exactOff} <button class="pill press" data-act="exact">${t.notifAllow}</button></div>`:''}
      ${S.bg==='needs'?`<div class="hint">${t.bgNeeds} <button class="pill press" data-act="bgperm">${t.notifAllow}</button></div>`:S.bg==='ok'?`<div class="hint">${t.bgOk}</div>`:S.bg==='unsupported'?`<div class="hint">${t.bgNo}</div>`:''}</div>
    <div class="set"><span>${t.health}</span><span><span class="badge ${ok?'ok':''}">${ok?t.healthOk:t.healthOff}</span>${ok?'':` <button class="pill press" data-act="perm">${t.allow}</button>`}</span></div></div>
    <div class="card glass rise" style="--i:1"><div class="set"><span>${t.ver}</span><b>${Native.getVersion()}</b></div>
    <div class="hint" id="updmsg" style="min-height:20px;margin:0 0 2px">${msg}</div>
    <button class="btn press ${u==='new'?'':'ghost'}" data-act="upd" ${busy?'disabled':''}>${u==='new'?t.updDo:t.upd}</button></div>`;
}
function countUp(){
  document.querySelectorAll('[data-count]').forEach(el=>{
    const to=+el.dataset.count,from=+el.dataset.from||0,t0=performance.now(),d=1100;
    const f=now=>{const k=Math.min(1,(now-t0)/d),e=1-Math.pow(1-k,4);el.textContent=Math.round(from+(to-from)*e).toLocaleString(loc());if(k<1)requestAnimationFrame(f);};
    el.textContent=from.toLocaleString(loc());requestAnimationFrame(f);});
}
function render(){
  const t=T(),body=$('#body'),heads={goals:S.goal||S.tab!=='goals'?t.goals:t.hello,ach:t.achTitle,set:t.set};
  $('#title').textContent=S.tab==='goals'&&!S.goal?t.hello:heads[S.tab];
  $('#topr').innerHTML=S.tab==='goals'?`<button class="icobtn press" data-act="plus" aria-label="${t.addGoal}"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg></button>`:'';
  {const mk=S.goal?msOf(S.goal.level):null,ph=$('#phone');if(mk)ph.dataset.lv=mk;else delete ph.dataset.lv;}
  body.className='body'+(S.enter?' enter':'');
  body.innerHTML=S.tab==='goals'?goalsView(t):S.tab==='ach'?achView(t):setView(t);
  if(S.tab==='goals')bindPager();
  $('#tabs').style.setProperty('--ti',TABS.indexOf(S.tab));
  document.querySelectorAll('#tabs button').forEach((b,i)=>{b.setAttribute('aria-current',TABS[i]===S.tab);b.querySelector('span').textContent=[t.goals,t.ach,t.set][i];});
  if(S.enter||S.countFrom!=null)countUp();
  S.enter=false;S.countFrom=null;S.slide='';
}
/* sheet: opens on a smooth curve, follows the finger 1:1, closes by projected momentum */
function renderSheet(){
  const t=T();
  $('#panel').innerHTML=`<div class="grab" id="grab"></div><h3>${t.addGoal}</h3>
    <div class="seg" data-i="${S.sheetMode==='code'?0:1}" style="margin-bottom:14px"><i></i><button data-act="mode:code" aria-pressed="${S.sheetMode==='code'}">${t.byCode}</button><button data-act="mode:hand" aria-pressed="${S.sheetMode==='hand'}">${t.byHand}</button></div>
    <input class="code" id="sin" placeholder="${S.sheetMode==='code'?t.codePh:t.name}" autocomplete="off">
    <div class="err" id="serr"></div>    <button class="btn press" data-act="sok">${t.create}</button><button class="btn ghost press" data-act="close">${t.cancel}</button>`;
  bindGrab();
}
function openSheet(){S.sheet=true;S.sheetMode='code';renderSheet();requestAnimationFrame(()=>requestAnimationFrame(()=>$('#scrim').classList.add('open')));}
function closeSheet(){const sc=$('#scrim');S.sheet=false;$('#panel').style.transform='';sc.classList.remove('open');}
function bindGrab(){
  const g=$('#grab'),p=$('#panel');let y0=0,hist=[];
  g.onpointerdown=e=>{g.setPointerCapture(e.pointerId);y0=e.clientY;hist=[[e.timeStamp,e.clientY]];p.classList.add('drag');};
  g.onpointermove=e=>{if(!p.classList.contains('drag'))return;hist.push([e.timeStamp,e.clientY]);hist=hist.slice(-6);
    const dy=e.clientY-y0,v=dy<0?-Math.sqrt(-dy)*3.2:dy;p.style.transform=`translateY(${v}px)`;$('#scrim').style.opacity=Math.max(0,1-Math.max(0,dy)/500);};
  g.onpointerup=e=>{p.classList.remove('drag');const a=hist[0],b=hist[hist.length-1],vel=b[0]>a[0]?(b[1]-a[1])/(b[0]-a[0])*1000:0;
    const dy=e.clientY-y0,proj=dy+(vel/1000)*0.99/(1-0.99);
    $('#scrim').style.opacity='';p.style.transform='';
    if(proj>150)closeSheet();};
}
async function ensureHealth(request){
  const a=await Native.healthAvailable();if(!a.ok){S.health='off';S.healthWhy='missing';return false;}
  S.healthWhy='';
  let st=await Native.healthCheck();
  if(!st.ok&&request)st=await Native.healthRequest();
  S.health=st.ok?'ok':'off';S.histOk=Boolean(st.history);
  return st.ok;
}
async function loadSteps(){
  const h=await Native.stepsByDay(S.histOk?400:30);
  S.hist={...S.hist,...h};S.steps=S.hist[today()]||0;S.stepsDay=today();S.lastSync=Date.now();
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
    if(!(await ensureHealth(true)))return fail(S.healthWhy==='missing'?t.noHealthApp:t.noHealth);
    await loadSteps();
    const td=today(),base=p.days===null?Logic.streakBefore(S.hist,td,p.target):p.days;
    addGoal({id:uid(),type:'steps',target:p.target,name:'Ходить '+p.target+' шагов',nameEn:'Walk '+p.target+' steps',start:td,base,total:100,level:0,best:0,log:{}});
    S.err='';S.codeVal='';if(fromSheet)closeSheet();
    if(p.days===null)toast((S.lang==='ru'?`Samsung Health: ${base} дн. подряд от ${p.target} шагов`:`Samsung Health: ${base}-day streak of ${p.target}+ steps`)+(S.histOk?'':T().histNote));
  }catch(e){fail(t.syncErr);}finally{S.busy=false;}
}
function addGoal(g){S.goals=[...S.goals,g];S.gi=S.goals.length-1;S.goal=g;S.tab='goals';S.enter=true;S.slide=S.goals.length>1?'from-r':'';
  recompute();render();checkMilestones();save();
  (S.goals.length===1?Native.notifPermission(true):Promise.resolve()).catch(()=>{}).then(()=>Notify.reschedule());}
async function doSync(manual){
  if(S.syncBusy||(S.busy&&!manual))return;S.syncBusy=true;if(manual)render();
  try{
    if(await ensureHealth(manual)){const prev=S.steps;await loadSteps();S.countFrom=manual?prev:null;afterChange();}
    else if(manual)toast(S.healthWhy==='missing'?T().noHealthApp:T().noHealth);
  }catch(e){if(manual)toast(T().syncErr);}
  finally{S.syncBusy=false;const f=document.activeElement;if(manual||(!S.busy&&(!f||f.tagName!=='INPUT')))render();}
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
function goTo(i,dir){if(i<0||i>=S.goals.length||i===S.gi)return;S.gi=i;S.goal=S.goals[i];S.enter=true;S.slide=dir;render();$('#body').scrollTop=0;}
function toast(msg){const e=$('#toast');e.textContent=msg;e.classList.add('show');clearTimeout(toast.t);toast.t=setTimeout(()=>e.classList.remove('show'),3600);}
/* swipe between goals: follows the finger, rubber-bands at the ends, decides by projected momentum */
function bindPager(){
  const p=$('#pager');if(!p)return;
  let x0=0,y0=0,lock=false,down=false,hist=[];
  p.onpointerdown=e=>{if(e.target.closest('input'))return;down=true;lock=false;x0=e.clientX;y0=e.clientY;hist=[[e.timeStamp,e.clientX]];};
  p.onpointermove=e=>{if(!down)return;const dx=e.clientX-x0,dy=e.clientY-y0;
    if(!lock){if(Math.abs(dx)>10&&Math.abs(dx)>Math.abs(dy)*1.2){lock=true;S.dragged=true;p.setPointerCapture(e.pointerId);p.style.transition='none';p.style.animation='none';}else return;}
    hist.push([e.timeStamp,e.clientX]);hist=hist.slice(-6);
    const has=dx<0?S.gi<S.goals.length-1:S.gi>0,v=has?dx:Math.sign(dx)*Math.sqrt(Math.abs(dx))*3.2;
    p.style.transform=`translateX(${v}px)`;p.style.opacity=String(1-Math.min(.5,Math.abs(v)/500));};
  const end=e=>{if(!down)return;down=false;if(!lock)return;
    const a=hist[0],b=hist[hist.length-1],vel=b[0]>a[0]?(b[1]-a[1])/(b[0]-a[0])*1000:0,dx=e.clientX-x0,proj=dx+(vel/1000)*.99/.01;
    const dir=proj<-90?1:proj>90?-1:0,ni=S.gi+dir;
    p.style.transition='transform .3s var(--smooth),opacity .3s';
    if(dir&&ni>=0&&ni<S.goals.length){p.style.transform=`translateX(${dir>0?-110:110}%)`;p.style.opacity='0';setTimeout(()=>goTo(ni,dir>0?'from-r':'from-l'),230);}
    else{p.style.transform='';p.style.opacity='';}
    setTimeout(()=>{S.dragged=false;},120);};
  p.onpointerup=end;p.onpointercancel=end;
}
$('#phone').addEventListener('click',e=>{
  if(S.dragged)return;
  const el=e.target.closest('[data-act]');if(!el)return;
  const [a,arg]=el.dataset.act.split(':');
  if(a==='tab'){if(S.tab!==arg){S.tab=arg;S.enter=true;if(S.upd!=='check'&&S.upd!=='down')S.upd='idle';render();$('#body').scrollTop=0;}}
  else if(a==='plus')openSheet();
  else if(a==='close')closeSheet();
  else if(a==='mode'){S.sheetMode=arg;renderSheet();$('#sin').focus();}
  else if(a==='go')submitCode($('#code').value,false);
  else if(a==='sok'){const v=$('#sin').value;
    if(S.sheetMode==='hand'){if(v.trim()){addGoal({id:uid(),type:'manual',name:v.trim().slice(0,60),nameEn:v.trim().slice(0,60),start:today(),base:0,total:100,level:0,best:0,log:{}});closeSheet();}else $('#serr').textContent=T().name+'?';}
    else submitCode(v,true);}
  else if(a==='lang'){S.lang=arg;save();Notify.reschedule();render();if(S.sheet)renderSheet();}
  else if(a==='pal'){S.pal=arg;$('#phone').dataset.pal=arg;save();render();}
  else if(a==='rm'){S.times=S.times.filter((_,i)=>i!==+arg);save();Notify.reschedule();render();}
  else if(a==='addTime'){pickTime();}
  else if(a==='perm'){doSync(true);}
  else if(a==='notifperm'){Native.notifPermission(true).catch(()=>{}).then(()=>Notify.reschedule()).then(render);}
  else if(a==='exact'){Native.openExact().catch(()=>{});}
  else if(a==='bgperm'){Native.bgRequest().catch(()=>{}).then(()=>Notify.reschedule()).then(render);}
  else if(a==='mark'){if(S.goal&&S.goal.type==='manual'){const td=today();S.goal.log={...S.goal.log,[td]:!S.goal.log[td]};afterChange();render();}}
  else if(a==='goto'){goTo(+arg,+arg>S.gi?'from-r':'from-l');}
  else if(a==='tapbadge'){const b=el.querySelector('svg');b.classList.remove('tap');void b.getBoundingClientRect();b.classList.add('tap');try{navigator.vibrate&&navigator.vibrate(12)}catch(_){}}
  else if(a==='sync'){doSync(true);}
  else if(a==='upd'){updateFlow();}
});
$('#phone').addEventListener('keydown',e=>{if(e.key!=='Enter')return;
  if(e.target.id==='code')$('#phone [data-act="go"]').click();
  if(e.target.id==='sin')$('#phone [data-act="sok"]').click();});
$('#scrim').addEventListener('click',e=>{if(e.target.id==='scrim')closeSheet();});
$('#body').addEventListener('scroll',e=>{$('#phone').style.setProperty('--p',Math.min(1,e.target.scrollTop/50));},{passive:true});

$('#phone').addEventListener('input',e=>{if(e.target.id==='code')S.codeVal=e.target.value;});
/* reminders: daily, and today's one is skipped when every goal is already done */
let notifChain=Promise.resolve();
const Notify={reschedule(){notifChain=notifChain.then(Notify.run).catch(()=>{});return notifChain;},async run(){
  try{
    const t=T();
    await Native.notifCancelAll(); // reminders from 1.0.0 lived in the notifications plugin; now native alarms do the check and the reminder
    const perm=await Native.notifPermission(false);
    S.notif=perm==='granted'||perm==='unavailable'?'ok':perm==='denied'?'denied':'prompt';
    const manual=S.goals.filter(g=>g.type==='manual');
    await Native.bgConfigure({times:S.goals.length&&S.notif==='ok'?S.times:[],targets:S.goals.filter(g=>g.type==='steps').map(g=>g.target),
      hasManual:manual.length>0,manualOpen:manual.some(g=>!g.doneToday),day:today(),steps:S.steps,stepsDay:S.stepsDay,title:t.notifTitle,body:t.notifBody,channel:t.channelName});
    const b=await Native.bgStatus();
    S.exact=b.exact===false?'denied':'ok';
    S.bg=b.none?'none':!b.available?'unsupported':b.backgroundGranted?'ok':'needs';
  }catch(_){}}};
function pickTime(){
  const old=document.getElementById('tpick');if(old)old.remove();
  const inp=document.createElement('input');inp.type='time';inp.id='tpick';inp.value='20:00';inp.style.cssText='position:fixed;opacity:0;pointer-events:none';
  document.body.appendChild(inp);
  inp.onchange=()=>{if(inp.value&&!S.times.includes(inp.value)){S.times=[...S.times,inp.value].sort();save();Notify.reschedule();render();}inp.remove();};
  inp.oncancel=()=>inp.remove();
  if(inp.showPicker)inp.showPicker();else inp.click();
}
let lastDay=today();
function rollDay(){const d=today();if(d!==lastDay){lastDay=d;S.steps=S.hist[d]||0;S.stepsDay=d;recompute();render();Notify.reschedule();if(S.health==='ok')doSync(false);}}
async function init(){
  await Native.init();
  load();
  $('#phone').dataset.pal=S.pal;
  try{recompute();}catch(_){S.goals=[];S.goal=null;}
  render();
  Native.onResume(()=>{rollDay();doSync(false);});
  Native.onBack(()=>{if(S.sheet)closeSheet();else if(S.tab!=='goals'){S.tab='goals';S.enter=true;render();}else Native.exitApp();});
  setInterval(()=>{const el=$('#synclbl');if(el)el.textContent=Logic.agoText(S.lastSync,Date.now(),S.lang);rollDay();},30000);
  if(S.health==='ok')doSync(false);
  Notify.reschedule();
}
init();

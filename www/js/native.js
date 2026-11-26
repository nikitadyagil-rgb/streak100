/* Bridges to the Capacitor plugins (Health Connect, notifications, app info, updater).
   Every call degrades gracefully, so the same page also runs in a plain browser with demo steps. */
const Native = (() => {
  const cap = window.Capacitor;
  const isNative = () => Boolean(cap && cap.isNativePlatform && cap.isNativePlatform());
  const plugin = (name) => (isNative() && cap.Plugins ? cap.Plugins[name] : null);
  const REPO = 'nikitadyagil-rgb/streak100';
  const CHANNEL = 'goal';
  const NOTIF_IDS = Array.from({ length: 8 }, (_, i) => 1000 + i);
  const HEALTH_READ = { read: ['steps'], requestHistoryAccess: true };
  let version = '1.0.0';

  /* ---- app ---- */
  async function init() {
    const App = plugin('App');
    if (App) {
      try { version = (await App.getInfo()).version || version; } catch (_) { /* keep default */ }
    }
    return version;
  }
  const getVersion = () => version;
  function onResume(fn) {
    const App = plugin('App');
    if (App) App.addListener('resume', fn);
    else document.addEventListener('visibilitychange', () => { if (!document.hidden) fn(); });
  }
  function onBack(fn) { const App = plugin('App'); if (App) App.addListener('backButton', fn); }
  function exitApp() { const App = plugin('App'); if (App && App.exitApp) App.exitApp(); }

  /* ---- steps: Health Connect ---- */
  async function healthAvailable() {
    const H = plugin('Health');
    if (!H) return isNative() ? { ok: false, reason: 'plugin-missing' } : { ok: true, demo: true };
    try {
      const r = await H.isAvailable();
      return { ok: Boolean(r.available), reason: r.reason };
    } catch (e) {
      return { ok: false, reason: String((e && e.message) || e) };
    }
  }
  function toStatus(s) {
    return { ok: (s.readAuthorized || []).includes('steps'), history: Boolean(s.historyAccessAuthorized) };
  }
  async function healthCheck() {
    const H = plugin('Health');
    if (!H) return { ok: !isNative(), history: !isNative() };
    try { return toStatus(await H.checkAuthorization(HEALTH_READ)); } catch (_) { return { ok: false, history: false }; }
  }
  async function healthRequest() {
    const H = plugin('Health');
    if (!H) return { ok: !isNative(), history: !isNative() };
    try { return toStatus(await H.requestAuthorization(HEALTH_READ)); } catch (_) { return { ok: false, history: false }; }
  }
  function demoSteps(days) {
    const out = {};
    const today = Logic.ymd(new Date());
    for (let i = 0; i < days; i++) {
      const d = Logic.addDays(today, -i);
      let h = 0;
      for (const c of d) h = (h * 31 + c.charCodeAt(0)) >>> 0;
      out[d] = i === 0 ? 4280 : 4500 + (h % 4500);
    }
    return out;
  }
  /** Daily step totals {YYYY-MM-DD: steps} for the last `days` days, today included. */
  async function stepsByDay(days) {
    const H = plugin('Health');
    if (!H) {
      if (isNative()) throw new Error('Health plugin missing');
      return demoSteps(days);
    }
    const end = new Date(); end.setHours(24, 0, 0, 0);
    const start = new Date(); start.setHours(0, 0, 0, 0); start.setDate(start.getDate() - (days - 1));
    const r = await H.queryAggregated({
      dataType: 'steps', startDate: start.toISOString(), endDate: end.toISOString(), bucket: 'day', aggregation: 'sum',
    });
    const out = {};
    for (const s of r.samples || []) out[Logic.ymd(new Date(s.startDate))] = Math.round(s.value || 0);
    return out;
  }

  /* ---- reminders ---- */
  async function notifPermission(request) {
    const LN = plugin('LocalNotifications');
    if (!LN) return isNative() ? 'denied' : 'unavailable';
    let p = await LN.checkPermissions();
    if (p.display !== 'granted' && request) p = await LN.requestPermissions();
    return p.display;
  }
  async function notifCancelAll() {
    const LN = plugin('LocalNotifications');
    if (!LN) return;
    await LN.cancel({ notifications: NOTIF_IDS.map((id) => ({ id })) });
  }
  async function notifSchedule(plan, texts) {
    const LN = plugin('LocalNotifications');
    if (!LN) return;
    await LN.createChannel({ id: CHANNEL, name: texts.channel, importance: 4, visibility: 1 });
    await notifCancelAll();
    if (!plan.length) return;
    await LN.schedule({
      notifications: plan.map((p) => ({
        id: p.id, title: texts.title, body: texts.body, channelId: CHANNEL,
        schedule: p.mode === 'daily'
          ? { on: { hour: p.hour, minute: p.minute }, allowWhileIdle: true }
          : { at: p.at, every: 'day', allowWhileIdle: true },
      })),
    });
  }
  async function exactStatus() {
    const LN = plugin('LocalNotifications');
    if (!LN || !LN.checkExactNotificationSetting) return 'ok';
    try { return (await LN.checkExactNotificationSetting()).exact_alarm === 'denied' ? 'denied' : 'ok'; } catch (_) { return 'ok'; }
  }
  async function exactRequest() {
    const LN = plugin('LocalNotifications');
    if (LN && LN.changeExactNotificationSetting) await LN.changeExactNotificationSetting();
  }

  /* ---- quiet steps check before reminders: native alarms (5 minutes before each reminder) ---- */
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

  /* ---- updates from GitHub Releases ---- */
  async function checkUpdate() {
    const r = await fetch(`https://api.github.com/repos/${REPO}/releases/latest`, { headers: { Accept: 'application/vnd.github+json' } });
    if (!r.ok) throw new Error(`http ${r.status}`);
    const j = await r.json();
    const asset = (j.assets || []).find((a) => /\.apk$/i.test(a.name));
    const tag = String(j.tag_name || '').replace(/^v/i, '');
    return {
      available: Boolean(asset) && Logic.cmpVer(tag, version) > 0,
      version: tag, url: asset ? asset.browser_download_url : '', size: asset ? asset.size : 0, notes: j.body || '',
    };
  }
  /** Downloads the APK and opens the system installer. Resolves {needsPermission} or {started}. */
  async function installUpdate(url, onProgress) {
    const U = plugin('Updater');
    if (!U) return { demo: true };
    const handle = await U.addListener('progress', (e) => { if (onProgress) onProgress(e.percent); });
    try { return await U.install({ url }); } finally { handle.remove(); }
  }

  return {
    isNative, init, getVersion, onResume, onBack, exitApp,
    healthAvailable, healthCheck, healthRequest, stepsByDay,
    notifPermission, notifCancelAll, notifSchedule, exactStatus, exactRequest,
    bgConfigure, bgStatus, bgRequest, openExact,
    checkUpdate, installUpdate,
  };
})();

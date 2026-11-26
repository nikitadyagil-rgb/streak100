def rep(s, old, new):
    assert s.count(old) == 1, f'{s.count(old)} matches for {old[:60]!r}'
    return s.replace(old, new)

p = 'D:/Ai/streak100/android/app/src/main/AndroidManifest.xml'
s = open(p, encoding='utf-8').read()
s = rep(s, '                <action android:name="android.intent.action.MY_PACKAGE_REPLACED" />\n',
        '                <action android:name="android.intent.action.MY_PACKAGE_REPLACED" />\n'
        '                <action android:name="android.intent.action.TIME_SET" />\n'
        '                <action android:name="android.intent.action.TIMEZONE_CHANGED" />\n'
        '                <action android:name="android.app.action.SCHEDULE_EXACT_ALARM_PERMISSION_STATE_CHANGED" />\n')
s = rep(s, '    <uses-permission android:name="android.permission.REQUEST_INSTALL_PACKAGES" />\n',
        '    <uses-permission android:name="android.permission.REQUEST_INSTALL_PACKAGES" />\n'
        '    <uses-permission android:name="android.permission.RECEIVE_BOOT_COMPLETED" />\n'
        '    <uses-permission android:name="android.permission.SCHEDULE_EXACT_ALARM" />\n'
        '    <uses-permission android:name="android.permission.POST_NOTIFICATIONS" />\n')
open(p, 'w', encoding='utf-8').write(s)

p = 'D:/Ai/streak100/www/js/app.js'
s = open(p, encoding='utf-8').read()
s = rep(s, 'day:today(),title:t.notifTitle', 'day:today(),steps:S.steps,stepsDay:S.stepsDay,title:t.notifTitle')
open(p, 'w', encoding='utf-8').write(s)
print('ok')

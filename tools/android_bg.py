import os
W = 'D:/Ai/streak100/android'


def rep(s, old, new):
    assert s.count(old) == 1, f'{s.count(old)} matches for {old[:60]!r}'
    return s.replace(old, new)


p = f'{W}/build.gradle'
s = open(p, encoding='utf-8').read()
s = rep(s, "classpath 'com.google.gms:google-services:4.4.4'", "classpath 'com.google.gms:google-services:4.4.4'\n        classpath 'org.jetbrains.kotlin:kotlin-gradle-plugin:2.2.20'")
open(p, 'w', encoding='utf-8').write(s)

p = f'{W}/app/build.gradle'
s = open(p, encoding='utf-8').read()
s = rep(s, "apply plugin: 'com.android.application'\n", "apply plugin: 'com.android.application'\napply plugin: 'org.jetbrains.kotlin.android'\n")
s = rep(s, 'def appVersion = "1.0.0"', 'def appVersion = "1.0.1"')
s = rep(s, '    namespace = "app.streak100"\n', '    namespace = "app.streak100"\n    kotlinOptions { jvmTarget = "21" }\n')
s = rep(s, "    implementation project(':capacitor-android')\n", "    implementation project(':capacitor-android')\n    implementation 'androidx.health.connect:connect-client:1.1.0'\n    implementation 'org.jetbrains.kotlinx:kotlinx-coroutines-android:1.11.0'\n")
open(p, 'w', encoding='utf-8').write(s)

p = f'{W}/app/src/main/AndroidManifest.xml'
s = open(p, encoding='utf-8').read()
s = rep(s, '    </application>', '''
        <!-- quiet steps check + reminder alarms; alarms are explicit, only the boot receiver listens to system broadcasts -->
        <receiver android:name=".ReminderReceiver" android:exported="false" />
        <receiver android:name=".BootReceiver" android:exported="true">
            <intent-filter>
                <action android:name="android.intent.action.BOOT_COMPLETED" />
                <action android:name="android.intent.action.MY_PACKAGE_REPLACED" />
            </intent-filter>
        </receiver>
    </application>''')
s = rep(s, '    <uses-permission android:name="android.permission.health.READ_HEALTH_DATA_HISTORY" />\n',
        '    <uses-permission android:name="android.permission.health.READ_HEALTH_DATA_HISTORY" />\n    <uses-permission android:name="android.permission.health.READ_HEALTH_DATA_IN_BACKGROUND" />\n')
open(p, 'w', encoding='utf-8').write(s)

os.makedirs(f'{W}/app/src/main/res/drawable', exist_ok=True)
open(f'{W}/app/src/main/res/drawable/ic_stat_goal.xml', 'w', encoding='utf-8').write('''<?xml version="1.0" encoding="utf-8"?>
<vector xmlns:android="http://schemas.android.com/apk/res/android"
    android:width="24dp"
    android:height="24dp"
    android:viewportWidth="64"
    android:viewportHeight="64">
    <path
        android:fillColor="#FFFFFFFF"
        android:pathData="M32 6c4 10 14 14 14 28a14 14 0 0 1-28 0c0-7 4-10 7-14 1 5 3 7 5 7-2-8 0-14 2-21z" />
</vector>
''')

p = f'{W}/app/src/main/java/app/streak100/MainActivity.java'
s = open(p, encoding='utf-8').read()
s = rep(s, '        registerPlugin(UpdaterPlugin.class);\n', '        registerPlugin(UpdaterPlugin.class);\n        registerPlugin(BackgroundPlugin.class);\n')
open(p, 'w', encoding='utf-8').write(s)
print('android patched')

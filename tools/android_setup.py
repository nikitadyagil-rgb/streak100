import re, subprocess, secrets, os, json
root = 'D:/Ai/streak100'
plug = open(f'{root}/node_modules/@capgo/capacitor-health/android/src/main/AndroidManifest.xml', encoding='utf-8').read()
perms = sorted(set(re.findall(r'android:name="(android\.permission\.health\.[A-Z_0-9]+)"', plug)))
keep = {'android.permission.health.READ_STEPS'}
remove = ''.join(f'    <uses-permission android:name="{p}" tools:node="remove" />\n' for p in perms if p not in keep)

manifest = f'''<?xml version="1.0" encoding="utf-8"?>
<manifest xmlns:android="http://schemas.android.com/apk/res/android"
    xmlns:tools="http://schemas.android.com/tools">

    <application
        android:allowBackup="false"
        android:icon="@mipmap/ic_launcher"
        android:label="@string/app_name"
        android:roundIcon="@mipmap/ic_launcher_round"
        android:supportsRtl="true"
        android:theme="@style/AppTheme">

        <activity
            android:configChanges="orientation|keyboardHidden|keyboard|screenSize|locale|smallestScreenSize|screenLayout|uiMode|navigation|density"
            android:name=".MainActivity"
            android:label="@string/title_activity_main"
            android:theme="@style/AppTheme.NoActionBarLaunch"
            android:launchMode="singleTask"
            android:windowSoftInputMode="adjustResize"
            android:exported="true">

            <intent-filter>
                <action android:name="android.intent.action.MAIN" />
                <category android:name="android.intent.category.LAUNCHER" />
            </intent-filter>

        </activity>

        <provider
            android:name="androidx.core.content.FileProvider"
            android:authorities="${{applicationId}}.fileprovider"
            android:exported="false"
            android:grantUriPermissions="true">
            <meta-data
                android:name="android.support.FILE_PROVIDER_PATHS"
                android:resource="@xml/file_paths"></meta-data>
        </provider>
    </application>

    <uses-permission android:name="android.permission.INTERNET" />
    <uses-permission android:name="android.permission.REQUEST_INSTALL_PACKAGES" />
    <uses-permission android:name="android.permission.health.READ_HEALTH_DATA_HISTORY" />
    <!-- only steps are read: every other Health Connect permission pulled in by the plugin is dropped -->
{remove}</manifest>
'''
open(f'{root}/android/app/src/main/AndroidManifest.xml', 'w', encoding='utf-8').write(manifest)

open(f'{root}/android/app/src/main/java/app/streak100/MainActivity.java', 'w', encoding='utf-8').write('''package app.streak100;

import android.os.Bundle;
import com.getcapacitor.BridgeActivity;

public class MainActivity extends BridgeActivity {
    @Override
    public void onCreate(Bundle savedInstanceState) {
        registerPlugin(UpdaterPlugin.class);
        super.onCreate(savedInstanceState);
    }
}
''')

cfg = {"appId": "app.streak100", "appName": "Серия 100", "webDir": "www", "backgroundColor": "#0a0b10",
       "android": {"allowMixedContent": False}}
open(f'{root}/capacitor.config.json', 'w', encoding='utf-8').write(json.dumps(cfg, ensure_ascii=False, indent=2) + '\n')

# signing: one release keystore, kept out of git
ks_dir = f'{root}/keystore'
os.makedirs(ks_dir, exist_ok=True)
props = f'{root}/android/keystore.properties'
if not os.path.exists(props):
    pw = secrets.token_urlsafe(18)
    jdk = 'D:/Ai/tools/jdk21/jdk-21.0.13.1+2/bin/keytool.exe'
    subprocess.check_call([jdk, '-genkeypair', '-v', '-keystore', f'{ks_dir}/streak100.jks', '-alias', 'streak100',
        '-keyalg', 'RSA', '-keysize', '2048', '-validity', '10000', '-storepass', pw, '-keypass', pw,
        '-dname', 'CN=Streak100, O=Streak100, C=BY'], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    open(props, 'w').write(f'storeFile={ks_dir}/streak100.jks\nstorePassword={pw}\nkeyAlias=streak100\nkeyPassword={pw}\n')

g = open(f'{root}/android/app/build.gradle', encoding='utf-8').read()
if 'keystore.properties' not in g:
    g = g.replace('android {\n    namespace', '''def keystoreProps = new Properties()
def keystoreFile = rootProject.file('keystore.properties')
if (keystoreFile.exists()) { keystoreFile.withInputStream { keystoreProps.load(it) } }

android {
    namespace''', 1)
    g = g.replace('versionName "1.0"', 'versionName "1.0.0"')
    g = g.replace('    buildTypes {', '''    signingConfigs {
        release {
            if (keystoreFile.exists()) {
                storeFile file(keystoreProps['storeFile'])
                storePassword keystoreProps['storePassword']
                keyAlias keystoreProps['keyAlias']
                keyPassword keystoreProps['keyPassword']
            }
        }
    }
    buildTypes {''', 1)
    g = g.replace("        release {\n            minifyEnabled false", "        release {\n            signingConfig signingConfigs.release\n            minifyEnabled false", 1)
    open(f'{root}/android/app/build.gradle', 'w', encoding='utf-8').write(g)

open(f'{root}/.gitignore', 'w').write('node_modules/\nkeystore/\nandroid/keystore.properties\nandroid/local.properties\nandroid/.gradle/\nandroid/build/\nandroid/app/build/\nandroid/capacitor-cordova-android-plugins/\n*.apk\n*.jks\n.DS_Store\n')
print('permissions removed:', len(perms) - len(keep))

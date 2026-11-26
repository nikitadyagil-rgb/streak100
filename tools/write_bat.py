bat = r'''@echo off
rem Signed release APK build. JDK 21, Android SDK 36 and Gradle cache live in D:\Ai\tools.
set "JAVA_HOME=D:\Ai\tools\jdk21\jdk-21.0.13.1+2"
set "ANDROID_HOME=D:\Ai\tools\android-sdk"
set "ANDROID_USER_HOME=D:\Ai\tools\android-home"
set "GRADLE_USER_HOME=D:\Ai\tools\gradle-home"
set "TMP=D:\Ai\tools\tmp"
set "TEMP=D:\Ai\tools\tmp"
if not exist "D:\Ai\tools\tmp" mkdir "D:\Ai\tools\tmp"
cd /d "%~dp0"
call npx cap sync android || exit /b 1
cd /d "%~dp0android"
call "%~dp0android\gradlew.bat" --no-daemon assembleRelease || exit /b 1
echo.
echo APK: %~dp0android\app\build\outputs\apk\release\app-release.apk
'''
open('D:/Ai/streak100/build-apk.bat', 'w', newline='\r\n').write(bat)

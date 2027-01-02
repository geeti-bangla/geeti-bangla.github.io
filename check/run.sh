#!/bin/bash
trap 'kill $(jobs -p) 2>/dev/null' EXIT
mkdir -p shots; (cd site && exec python3 -m http.server 8102 >/dev/null 2>&1) &
adb reverse tcp:8102 tcp:8102; adb install -r geeti.apk; adb logcat -c
adb shell am start -W -n app.geeti.bangla/.MainActivity; sleep 20
# the phone keyboard, typed on with real taps
s(){ adb exec-out screencap -p > shots/$1.png; }
IME=app.geeti.bangla/.GeetiKeyboardService; adb shell ime enable $IME; adb shell ime set $IME
adb shell am start -a android.intent.action.INSERT -t vnd.android.cursor.dir/contact; sleep 10
adb shell uiautomator dump /sdcard/u.xml >/dev/null; B=$(adb shell cat /sdcard/u.xml | grep -oE 'class="android.widget.EditText"[^>]*bounds="[^"]*"' | head -1 | grep -oE '\[[0-9]+,[0-9]+\]\[[0-9]+,[0-9]+\]' | tr '][,' '   '); set -- $B
[ -n "$1" ] && adb shell input tap $((($1+$3)/2)) $((($2+$4)/2)); sleep 8
read W H < <(adb shell wm size | grep -oE '[0-9]+x[0-9]+' | tail -1 | tr x ' '); D=$(adb shell wm density | grep -oE '[0-9]+' | tail -1)
NAV=$(( 24*D/160 )); TOP=$(( H-NAV-290*D/160 )); k(){ adb shell input tap $(( $1*W/393 )) $(( TOP+$2*D/160 )); sleep 0.6; }
k 25 137; k 322 195; k 295 78; sleep 1; k 200 255; sleep 1; s 9-keyboard
adb shell am start -W -n app.geeti.bangla/.MainActivity; sleep 4
timeout 480 node check/app.js > shots/log.txt 2>&1; echo "exit $?" >> shots/log.txt
adb logcat -d | grep -E "FATAL EXCEPTION|AndroidRuntime: " | head -20 >> shots/log.txt
exit 0

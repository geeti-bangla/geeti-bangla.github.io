#!/bin/bash
trap 'kill $(jobs -p) 2>/dev/null' EXIT
mkdir -p shots; (cd site && exec python3 -m http.server 8102 >/dev/null 2>&1) &
adb reverse tcp:8102 tcp:8102; adb install -r geeti.apk; adb logcat -c; sleep 15
for t in 1 2 3; do
  echo "== try $t" >> shots/log.txt; adb shell am force-stop app.geeti.bangla; adb shell am start -W -n app.geeti.bangla/.MainActivity
  for i in $(seq 30); do adb shell cat /proc/net/unix | grep -q webview_devtools && break; sleep 2; done; sleep 12
  adb shell cat /proc/net/unix | grep webview_devtools >> shots/log.txt; adb exec-out screencap -p > shots/0-start$t.png
  timeout 420 node check/app.js >> shots/log.txt 2>&1 && break
done
adb logcat -d | grep -E "FATAL EXCEPTION|AndroidRuntime: |ANR in|lowmemorykiller.*geeti|Renderer.*crash" | head -20 >> shots/log.txt
exit 0

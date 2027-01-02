#!/bin/bash
trap 'kill $(jobs -p) 2>/dev/null' EXIT
mkdir -p shots; (cd site && exec python3 -m http.server 8102 >/dev/null 2>&1) &
adb reverse tcp:8102 tcp:8102; adb install -r geeti.apk; adb logcat -c
adb shell am start -W -n app.geeti.bangla/.MainActivity; sleep 20
adb shell am start -W -n app.geeti.bangla/.MainActivity; sleep 4
timeout 480 node check/app.js > shots/log.txt 2>&1; echo "exit $?" >> shots/log.txt
adb logcat -d | grep -E "FATAL EXCEPTION|AndroidRuntime: " | head -20 >> shots/log.txt
exit 0

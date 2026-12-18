#!/bin/bash
# Nutzung: ./tv-keepawake.sh 192.168.0.125
if [ -z "$1" ]; then
  echo "Bitte IP-Adresse angeben, z. B. ./tv-keepawake.sh 192.168.0.125"
  exit 1
fi

IP="$1:5555"
adb connect "$IP"
adb -s "$IP" shell settings put system screen_off_timeout 2147460000
adb -s "$IP" shell settings put secure sleep_timeout 0
adb -s "$IP" shell settings get system screen_off_timeout
adb -s "$IP" shell settings get secure sleep_timeout
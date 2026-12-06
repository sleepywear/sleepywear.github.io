#!/bin/bash
# Captures the app screenshots in public/media from sleepywear/ios's sample-data mode and
# records them in capture/manifest.json. Needs a checkout of sleepywear/ios with
# scripts/build-core.sh and xcodegen already run (see /developers/building/).
#
#   IOS_DIR=../ios scripts/capture-ios.sh
#
# It creates its own simulator, builds the app into it, and deletes the simulator at the end,
# so it never touches a simulator anything else is using.
set -euo pipefail
IOS_DIR=${IOS_DIR:?set IOS_DIR to a sleepywear/ios checkout}
SITE=$(cd "$(dirname "$0")/.." && pwd)
WORK=$(mktemp -d)
BID=com.jonathanng.sleepywear
SIM=$(xcrun simctl create sleepywear-docs "${DEVICE:-iPhone 17 Pro}")
trap 'xcrun simctl shutdown "$SIM" >/dev/null 2>&1 || true; xcrun simctl delete "$SIM"; rm -rf "$WORK"' EXIT

xcodebuild -project "$IOS_DIR/Sleepywear.xcodeproj" -scheme Sleepywear -destination "id=$SIM" \
  -derivedDataPath "$WORK/dd" -quiet build
xcrun simctl boot "$SIM"
xcrun simctl bootstatus "$SIM" -b >/dev/null
# Installing straight after boot can hang while the new device finishes setting up.
sleep 20
xcrun simctl status_bar "$SIM" override --time 9:41 --batteryState charged --batteryLevel 100 \
  --cellularBars 4 --wifiBars 3
xcrun simctl install "$SIM" "$WORK/dd/Build/Products/Debug-iphonesimulator/Sleepywear.app"

# shot <name> <light|dark> [launch arguments…]
shot() {
  local name=$1 look=$2
  shift 2
  xcrun simctl ui "$SIM" appearance "$look"
  xcrun simctl terminate "$SIM" "$BID" >/dev/null 2>&1 || true
  xcrun simctl launch "$SIM" "$BID" "$@" >/dev/null
  sleep 6
  xcrun simctl io "$SIM" screenshot --type=png "$WORK/$name-$look.png" >/dev/null 2>&1
  sips -Z 1200 "$WORK/$name-$look.png" --out "$SITE/public/media/ios-$name-$look.png" >/dev/null
  echo "ios-$name-$look.png"
}

# The welcome screen first, while the fresh install has never seen sample data.
for look in light dark; do shot welcome "$look"; done
# The first launch into sample data can draw before the sample is made; take it and drop it.
shot warmup light -demo YES >/dev/null
rm -f "$SITE/public/media/ios-warmup-light.png"
for look in light dark; do
  shot sleep "$look" -tab sleep -night 0 -scrollBottom NO -demo YES
  shot sleep-bottom "$look" -tab sleep -night 0 -scrollBottom YES -demo YES
  shot sleep-estimated "$look" -tab sleep -night 2 -scrollBottom NO -demo YES
  shot heart "$look" -tab heart -night 0 -scrollBottom NO -demo YES
  shot heart-bottom "$look" -tab heart -night 0 -scrollBottom YES -demo YES
  shot activity "$look" -tab activity -night 0 -scrollBottom NO -demo YES
  shot ring "$look" -tab ring -night 0 -scrollBottom NO -demo YES
  shot ring-bottom "$look" -tab ring -night 0 -scrollBottom YES -demo YES
done

cd "$SITE"
IOS_COMMIT=$(git -C "$IOS_DIR" rev-parse HEAD) DEVICE="${DEVICE:-iPhone 17 Pro}" node scripts/write-manifest.mjs

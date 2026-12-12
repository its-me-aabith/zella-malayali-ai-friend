#!/usr/bin/env bash
# Build ZELLA offline APK without Gradle: aapt2 + javac + d8 + zipalign + apksigner.
# Toolchain expected under ../tools (jdk17 + android-sdk) or JAVA_HOME/ANDROID_HOME set.
# Signing keystore lives OUTSIDE this folder (../.keys) and is never committed.
set -euo pipefail
cd "$(dirname "$0")"
export JAVA_HOME="${JAVA_HOME:-$PWD/../tools/jdk17}"
export ANDROID_HOME="${ANDROID_HOME:-$PWD/../tools/android-sdk}"
export PATH="$JAVA_HOME/bin:$PATH"
BT="$ANDROID_HOME/build-tools/34.0.0"
ANDROID_JAR="$ANDROID_HOME/platforms/android-34/android.jar"
KEYSTORE="${ZELLA_KEYSTORE:-$PWD/../.keys/zella-release.keystore}"
PASS_FILE="${ZELLA_KEY_PASS_FILE:-$PWD/../.keys/keystore-password.txt}"

python3 sync-assets.py
rm -rf build && mkdir -p build/classes build/dex

"$BT/aapt2" compile --dir res -o build/res.zip
"$BT/aapt2" link -o build/zella-unsigned.apk \
  -I "$ANDROID_JAR" --manifest AndroidManifest.xml \
  -A assets --min-sdk-version 26 --target-sdk-version 34 \
  --version-code 1 --version-name 1.0 build/res.zip

"$JAVA_HOME/bin/javac" -source 17 -target 17 -cp "$ANDROID_JAR" \
  -d build/classes src/com/aabith/zella/*.java
"$BT/d8" --lib "$ANDROID_JAR" --min-api 26 --output build/dex \
  build/classes/com/aabith/zella/*.class
(cd build/dex && zip -q ../zella-unsigned.apk classes.dex)

"$BT/zipalign" -f 4 build/zella-unsigned.apk build/zella-aligned.apk

if [ -f "$KEYSTORE" ] && [ -f "$PASS_FILE" ]; then
  ZELLA_KS_PASS="$(head -n1 "$PASS_FILE")" "$BT/apksigner" sign --ks "$KEYSTORE" \
    --ks-pass env:ZELLA_KS_PASS --key-pass env:ZELLA_KS_PASS \
    --out ZELLA.apk build/zella-aligned.apk
  echo "signed release APK: ZELLA.apk"
else
  echo "WARNING: no keystore found, producing unsigned APK (will not install)" >&2
  cp build/zella-aligned.apk ZELLA.apk
fi
"$BT/apksigner" verify --verbose ZELLA.apk || true
ls -lh ZELLA.apk

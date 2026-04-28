#!/usr/bin/env bash
# Build a production-signed GoFolio Android APK that runs offline (no Metro).
#
# Requires:
#   - Node 20+, npm
#   - Java 17 (JDK)
#   - Android SDK with: platform-tools, platforms;android-35,
#     build-tools;35.0.0, ndk;27.1.12297006, cmake;3.22.1
#   - Environment: ANDROID_HOME, ANDROID_SDK_ROOT
#
# Output: CreatorXUltraPro/android/app/build/outputs/apk/release/app-release.apk
set -euo pipefail

HERE="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
cd "$HERE"

echo "→ Installing JS deps"
npm install --no-audit --no-fund

echo "→ Generating logo assets"
python3 scripts/generate-logo.py

echo "→ Running expo prebuild (Android)"
npx expo prebuild --platform android --clean

KEYSTORE="$HERE/android/app/release.keystore"
if [[ ! -f "$KEYSTORE" ]]; then
  echo "→ No release keystore found, generating a fresh one at $KEYSTORE"
  keytool -genkeypair -v \
    -storetype PKCS12 \
    -keystore "$KEYSTORE" \
    -alias "${GOFOLIO_RELEASE_KEY_ALIAS:-gofolio-release}" \
    -keyalg RSA -keysize 2048 -validity 10000 \
    -storepass "${GOFOLIO_RELEASE_STORE_PASSWORD:-GoFolioMaxLevel#2026}" \
    -keypass "${GOFOLIO_RELEASE_KEY_PASSWORD:-GoFolioMaxLevel#2026}" \
    -dname 'CN=GoFolio, OU=GoFolio, O=GoFolio, L=Earth, S=Earth, C=IN'
else
  echo "→ Re-using existing keystore at $KEYSTORE"
fi

echo "→ Running gradle :app:assembleRelease (this takes ~20 minutes the first time)"
cd android
./gradlew :app:assembleRelease \
  -PreactNativeArchitectures="${REACT_NATIVE_ARCHITECTURES:-arm64-v8a,armeabi-v7a}"

APK="$HERE/android/app/build/outputs/apk/release/app-release.apk"
echo
echo "✔ Built signed APK:"
ls -lh "$APK"
echo
echo "  Verify signing: keytool -printcert -jarfile \"$APK\""

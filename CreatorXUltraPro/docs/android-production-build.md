# GoFolio · Android Production Build

This doc captures the production-ready Android APK pipeline used to ship
`gofolio-max-level-v1.0.0.apk`.

## What we ship

- **Bundle**: `assets/index.android.bundle` is fully embedded inside the APK,
  so the app **never** talks to a Metro / `localhost:8081` dev server.
- **Engine**: Hermes (`lib/<abi>/libhermes.so`) — fast cold start, low memory.
- **Mode**: `dev: false`, `minify: true`, R8 + resource shrinking enabled.
- **Architectures**: `arm64-v8a`, `armeabi-v7a` (covers ~all real Android phones).
- **Signing**: APK is signed with v1 + v2 schemes using a release keystore.
- **Min SDK**: 24 (Android 7.0).  **Target SDK**: 36.
- **Package**: `com.gofolio.app`, **versionName**: `1.0.0`, **versionCode**: `1`.

## Public download

The latest signed APK is published at:

> https://gofile.io/d/FdKXjM

This URL is also wired into the app at `app.json → expo.extra.apkDownloadUrl`
and surfaced inside the app on the **Profile → GoFolio · Max Level** banner
which opens `app/download.tsx`.

## Reproducing the build

Prereqs (see `scripts/build-android.sh` for an end-to-end script):

- Node 20+, Java 17, Android SDK with platform `android-35`,
  build-tools `35.0.0`, NDK `27.1.12297006`, cmake `3.22.1`.
- Environment variables: `ANDROID_HOME`, `ANDROID_SDK_ROOT`.

Steps:

```bash
cd CreatorXUltraPro
npm install
# Generate the Android project from app.json (idempotent, --clean wipes /android).
npx expo prebuild --platform android --clean
# Generate or place a release keystore at android/app/release.keystore.
# (See "Signing" below.)
cd android
./gradlew :app:assembleRelease \
  -PreactNativeArchitectures=arm64-v8a,armeabi-v7a
```

The signed APK lands at:

```
CreatorXUltraPro/android/app/build/outputs/apk/release/app-release.apk
```

## Signing

The release `signingConfigs.release` block in `android/app/build.gradle` reads:

| Property        | Default (used in this build)            | Override via env var               |
| --------------- | --------------------------------------- | ---------------------------------- |
| `storeFile`     | `android/app/release.keystore`          | `GOFOLIO_RELEASE_STORE_FILE`       |
| `storePassword` | `GoFolioMaxLevel#2026`                  | `GOFOLIO_RELEASE_STORE_PASSWORD`   |
| `keyAlias`      | `gofolio-release`                       | `GOFOLIO_RELEASE_KEY_ALIAS`        |
| `keyPassword`   | `GoFolioMaxLevel#2026`                  | `GOFOLIO_RELEASE_KEY_PASSWORD`     |

> **Keep the keystore private.** Never check it into git. Anyone with the
> keystore can publish updates as `com.gofolio.app`.

To regenerate a fresh keystore:

```bash
keytool -genkeypair -v \
  -storetype PKCS12 \
  -keystore android/app/release.keystore \
  -alias gofolio-release \
  -keyalg RSA -keysize 2048 -validity 10000 \
  -storepass 'YourStrongPassword' -keypass 'YourStrongPassword' \
  -dname 'CN=GoFolio, OU=GoFolio, O=GoFolio, L=Earth, S=Earth, C=IN'
```

## Build profiles (`eas.json`)

`eas.json` is pre-configured for cloud builds via EAS:

- `development` — internal dev client APK.
- `preview` — internal QA APK.
- `production` — `:app:assembleRelease`, `EXPO_NO_DEV=1`.

When you are ready to use EAS:

```bash
npm i -g eas-cli
eas login
eas build --platform android --profile production
```

EAS will use the `app.json` + `eas.json` settings here as-is.

## Verifying offline behavior

After installing the APK on a phone:

1. Toggle airplane mode on.
2. Launch GoFolio.
3. The splash and feed must render with no "Unable to load script" error —
   the JS bundle is embedded.

You can also verify the embedded bundle is present:

```bash
unzip -l app-release.apk | grep index.android.bundle
# assets/index.android.bundle  ~2.5 MB
```

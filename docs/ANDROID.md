# The Android app

Pulp Wars for Google Play (epic `pulp_wars-ckkt`). The app is the same game as
the web page, carried inside the package and shown in Android's WebView by
[Capacitor](https://capacitorjs.com/docs). It never uses the network.

**State:** Gradle built version 1.0.0 on 2026-12-30, and it was released to
Google Play's internal test on 2026-12-31. One emulated phone (Android 16) has
run it. The source now says 1.0.1 (`versionCode` 2), the version meant for the
closed test. **Not proven yet:** real devices, and old Android versions with an old
WebView. "Before the first release" below lists what to try.

## How it is put together

| What                                  | Where                                                         |
| ------------------------------------- | ------------------------------------------------------------- |
| The app's id, name and version        | `android/app-identity.json`                                   |
| The build of the page for the app     | `vite.config.ts`, `scripts/build/android-app-plugin.ts`       |
| "Is this the app?" in the game's code | `src/app/app-build-v7.ts`                                     |
| Back button, background               | `src/app/android-shell-v7.ts`, `src/render/back-button-v7.ts` |
| Capacitor's settings                  | `capacitor.config.ts`                                         |
| The Gradle project                    | `android/`                                                    |
| Icon and splash                       | `scripts/art/android-icons.ts`                                |

`npm run build:android` writes the page to `dist-android`; the web page's
`dist` is not touched. `npx cap sync android` copies it to
`android/app/src/main/assets/public` and writes the two `capacitor.*.gradle`
files. The copies are git-ignored, the two Gradle files are checked in.

### The id, the name and the version

All four are in `android/app-identity.json` and nowhere else. Gradle and
Capacitor read that file, and About shows the version.

- `applicationId` is **provisional** until the user confirms it. After the
  first upload to Google Play it can never change.
- `versionName` is what players see (`x.y.z`).
- `versionCode` is a whole number Google Play compares. **Raise it by one for
  every upload**, also when the name stays.

The Java package `pulpwars.shell` is not the id and stays when the id changes.

### The address inside the app

The page's address in the app is `https://localhost`. The saves, the stars and
the campaign belong to that address, so `androidScheme` and `hostname` in
`capacitor.config.ts` must never change after the first release: every player
would lose everything.

## What is off, and why

The app has no network features and no testing tools. They are left out when
the page is built, not hidden:

- **Google Analytics**, with its banner and its switch in Settings.
- **The public leaderboard**: the menu entry and the form after a Victory.
- **Online play.**
- **Developer mode**: the logo taps, the typed word, `?dev=1`. The
  **Gallery** goes with it, since only developer mode opens it
  ([CAMPAIGN.md](product/CAMPAIGN.md), section 25).
- **The testing tools in a match's Settings**: the sound test, the board's
  colour controls and the two game log exports. Nothing else in the game writes
  a file, so the app needs no plugin for files or sharing. "Copy error report"
  stays; it only fills the clipboard.
- **Options in the address** (`?…`): the app drops them before anything reads
  them.
- **The service worker**: every file is in the package already.
- **Sounds only the Gallery plays**: the alternatives a listener compares there.
  The app has each sound's default clip and every theme, under a third of the
  files. The build takes the list from the audio's own tables
  (`androidSoundFiles`) and fails when one is missing.

Three things keep it so. The build fails when a file names a Google server, a
testing tool or any unknown address (`ANDROID_FORBIDDEN_TEXT`). The page
carries a content security policy that lets it load only its own files. And the
app does not have Android's internet permission, so the system refuses too.

To bring a feature back, change `ANDROID_APP_V7` at its place in the code. One
that needs the network also needs the permission, the policy and Google Play's
data safety form.

## Permissions and settings

The app asks for **no permission**. Capacitor's template asks for `INTERNET`;
this one removes it. The WebView gets every file of `https://localhost` from
the package before it would ask the network, and that works without the
permission. A library (`androidx.core`) adds one of its own,
`…DYNAMIC_RECEIVER_NOT_EXPORTED_PERMISSION`; it only guards the app from other
apps and players never see it.

One plugin, `@capacitor/app`: it reports the Back button and the background.

- **Android versions:** `minSdk` 26 (Android 8, Capacitor's own), `targetSdk` 36 (what Google Play asks), `compileSdk` 37. The last one is what
  Capacitor 9's libraries are built against and changes nothing for players.
- **WebView:** 111 or newer, the oldest browser the code is compiled for. An
  older one shows a page that asks for an update.
- **Backup:** on. Android puts the page's storage (`app_webview`: the saved
  match, campaign, stars and settings) in the player's own Google backup and
  copies it to a new phone. We never see it. Nothing else is included.
- **System bars and cutouts:** the game lies between the bars and beside a
  cutout; behind them is the game's dark background.
- **Turning, folding, changing the theme or the font size** never reloads the
  page. Portrait and landscape are both allowed.
- **The system's font size** does not enlarge the game's text, which would push
  words out of the compact bars. Settings, "UI size" does that.
- **Links** in About open in the browser or the mail app.
- **Privacy policy** in About opens the web page, like the other links
  ([below](#the-privacy-policy)).
- **Licences** in About has the texts of Capacitor and the Android libraries
  too. A new library needs an entry ([LICENCES.md](LICENCES.md)); a test says
  so.

### What Android's libraries send

The game sends nothing. Two libraries would, and the manifest switches both
off:

- **WebView's usage statistics** (`MetricsOptOut`): they go to Google when the
  phone's owner shares diagnostics.
- **AppCompat's emoji font** (`EmojiCompatInitializer`): at every start it would
  ask Google Play services for a font the game does not use.

An app cannot switch off WebView's own crash reports, which Google gets from
owners who share diagnostics. They hold no addresses, and text is removed from
them ([Google's page](https://developer.android.com/develop/ui/views/layout/webapps/webview-privacy)).
Safe Browsing, WebView's check of addresses against Google's list, stays on, as
Google advises.

### The privacy policy

Its address is https://nadbordrozd.github.io/pulp_wars/privacy.html, the one
Google Play shows. The page is `public/privacy.html`: part of the web game's
site, not of the app (`WEB_ONLY_PAGES` in
`scripts/build/android-app-plugin.ts`). It is plain HTML without scripts, and
the web game's service worker leaves it to the browser.

The user approved its text on 2026-12-31, and Google Play's data safety form
rests on it. A change to what the app or the web game sends or stores (this
document, [ANALYTICS.md](ANALYTICS.md), [LEADERBOARD.md](LEADERBOARD.md),
[MULTIPLAYER.md](MULTIPLAYER.md)) needs a new text with a new date, approved by
the user, and a look at that form.

### The Back button

One press closes one thing: an open list, a dialog or sheet, the match menu, a
popover, an aiming step, then the selection. With nothing open in a match it
asks "Save & quit?"; Back again keeps playing. After a match it leaves the
result as its own button does. On a front screen it goes one screen up. On the
main menu it sends the app to the background, as Android does itself.

A city's reward cannot be closed, only answered. Back asks "Save & quit?" there
too, and the reward is back when the match is continued.

### The background

When the app leaves the screen, the match is saved and the music and sounds
stop; they go on when it returns. The match is also written shortly after every command,
so Android may end the app at any time.

## Building

Needed once: Java 21 and the Android SDK (platform 37 and its build tools),
which Android Studio brings. `ANDROID_HOME`, or `sdk.dir` in the git-ignored
`android/local.properties`, says where the SDK is. Then `npm ci`.

A debug app for a phone on a cable:

```bash
npm run android:apk
adb install -r android/app/build/outputs/apk/debug/app-debug.apk
```

It is called "Pulp Wars (debug)" and has its own id, so it sits beside the app
from Google Play and has its own saves.

The signed bundle for Google Play:

```bash
npm run android:bundle
# android/app/build/outputs/bundle/release/app-release.aab
```

After a change of the goblin (`art/favicon/`): `npm run android:icons`. To look
at every size: `npx tsx scripts/art/android-icons.ts sheet <out.png>`.

## Signing

A release build needs a key. The key and its passwords live outside the
repository, in a folder that is backed up. Beside the key is a properties file:

```properties
storeFile=pulp-wars-upload.jks
storePassword=…
keyAlias=upload
keyPassword=…
```

`storeFile` is a full path, or relative to this file. Tell the build where the
file is in one of two ways:

- the environment variable `PULP_WARS_SIGNING_PROPERTIES`, or
- a line `pulpWars.signingProperties=/full/path/signing.properties` in the
  git-ignored `android/local.properties`.

Without it a release build stops at once and says what is missing. It also
stops when the key or the file is inside the repository.

The upload key exists: it was made on 2026-12-30 with the user's approval, is
kept outside the repository, and the user has a backup. Do not make another
one. This is how a key is made:

```bash
keytool -genkeypair -v -keystore pulp-wars-upload.jks -alias upload \
  -keyalg RSA -keysize 4096 -validity 10000
```

With Play App Signing this is only the upload key; Google can replace a lost
one.

## A new version

Players get it on their own, also in the middle of a match, which goes on
under the new rules ([SAVES.md](architecture/SAVES.md)). If the ruleset went
up since the last version, `npm run test:unit` has checked that its step is
there.

1. Raise `versionCode`, and `versionName` if players should see it.
2. `npm run android:bundle`.
3. Upload the `.aab` to the internal test track and try it on a phone.

## Before the first release

What only a real build and a real device can show:

- Gradle builds the debug app and the signed bundle, and a release build
  without the signing file stops with its message.
- The merged manifest has no permission but `androidx.core`'s own
  (`aapt2 dump permissions app-debug.apk`).
- The **release** build starts too: it is shortened by R8, the debug one is not.
- The merged manifest has `MetricsOptOut`, and its `InitializationProvider` has
  no `EmojiCompatInitializer`.
- First start in flight mode: menu, music, a first turn of a match.
- The splash is sharp and turns into the game without a white flash; the icon
  is right as a circle, a rounded square and a themed icon.
- Bars and cutout, upright and on both sides, with buttons and with gestures;
  nothing of the game lies under them.
- Turning, folding, split screen, dark theme and the largest font in a match:
  the page does not reload.
- Back, by button and by gesture, on every screen and with each kind of dialog.
- Home during music: silence at once, and music again on return. The same with
  a phone call and the screen lock.
- Home after a move, then "Force stop", then start: Continue has that move.
- Backup: win a mission, `adb shell bmgr backupnow <id>`, uninstall, install,
  start: the star is there.
- The links in About.
- A long match on a cheap phone: speed, heat and memory.

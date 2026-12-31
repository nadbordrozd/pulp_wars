# Licences and credits

What the web game and the Android app contain that others made or a service
generated, what the terms ask for, and where that is met (bead
`pulp_wars-ckkt.6`). All terms were read on 2026-12-29 and are paraphrased
here. This is a record, not legal advice.

## What ships

| What                                                                             | Made by, with                                   | In       | Terms                                                                                                                                                                                                                                                | What they ask for                                                                                                                                     | Where it is met                                                                                                                                                                                                                                  |
| -------------------------------------------------------------------------------- | ----------------------------------------------- | -------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Graphics, icon and splash                                                        | The user, with PixelLab                         | Web, app | [PixelLab terms](https://www.pixellab.ai/termsofservice), 2026-10-30, and the [CreativeML Open RAIL-M](https://github.com/CompVis/stable-diffusion/blob/main/LICENSE) licence they bring in (section 4.1), 2022-08-22                                | The user keeps the copyright; commercial use allowed. No credit asked for. The pictures may not train other models, nor be used for what RAIL-M lists | Nothing to carry. RAIL-M's duty to pass its text on is for the model, not for pictures made with it. A game does nothing its list forbids                                                                                                        |
| 39 jungle pictures                                                               | The user's game Border Marches                  | Web, app | The user's own ([record](art/IMPORTED_FROM_BORDER_MARCHES.md))                                                                                                                                                                                       | Nothing                                                                                                                                               | -                                                                                                                                                                                                                                                |
| 225 sound clips, 74 of them in the app ([list](audio/ELEVENLABS_SFX.md))         | The user, with ElevenLabs sound effects         | Web, app | [Terms for the EEA, the UK and Switzerland](https://elevenlabs.io/terms-of-use-eu), 2026-10-09; [ElevenCreative terms](https://elevenlabs.io/sound-effects-terms), Exhibit 4, 2026-12-18; [use policy](https://elevenlabs.io/use-policy), 2026-10-09 | A paid plan for commercial use. Only combined with other material, never as separate files or a library. Not in products directed at people under 18  | A paid plan ([the user, 2026-12-30](#what-the-user-has-stated)); the age is [declared as 18 and over](#elevenlabs-age-rule). No credit asked for; About names ElevenLabs. The separate files are [still to be confirmed](#still-to-be-confirmed) |
| 104 sound clips, 11 of them in the app ([list](audio/STOCK_SOUND_CHOICES.md))    | The studios of the Sonniss #GameAudioGDC bundle | Web, app | [Sonniss bundle licence 2.0](https://sonniss.com/gdc-bundle-license/), in force since 2026-08-27                                                                                                                                                     | Use and changes in games, commercial too, without credit. Not supplied to others as sound effects, changed or not. Not for training AI                | Only short clips under the game's own names ([rules](ui/SOUND.md#licence)). The separate files are [still to be confirmed](#still-to-be-confirmed)                                                                                               |
| 10 themes ([records](audio/THEME_MUSIC.md#records))                              | The user, with Suno                             | Web, app | [Suno terms](https://suno.com/terms), in force since 2026-09-03                                                                                                                                                                                      | Commercial use for music made on a paid tier and downloaded within the tier's allowance; it lasts after the subscription ends. Not for training AI    | A paid tier with commercial use ([the user, 2026-12-29](#what-the-user-has-stated)). No credit asked for; About names Suno                                                                                                                       |
| Bowlby One, Public Sans                                                          | Vernon Adams; the Public Sans Project Authors   | Web, app | SIL Open Font License 1.1, in each package                                                                                                                                                                                                           | The copyright line and the licence text come with the fonts                                                                                           | About > Licences                                                                                                                                                                                                                                 |
| Vite's functions that load files                                                 | VoidZero Inc. and contributors                  | Web, app | MIT, in the package                                                                                                                                                                                                                                  | Copyright line and text                                                                                                                               | About > Licences                                                                                                                                                                                                                                 |
| Capacitor and its App plugin                                                     | Drifty Co.; Ionic                               | App      | MIT, in the packages. Four files inside have licences of their own: two Apache 2.0 (Google, Android), one BSD (Chromium), one MIT (Ivan Pusic)                                                                                                       | Copyright lines and texts                                                                                                                             | About > Licences, in the app                                                                                                                                                                                                                     |
| AndroidX, Kotlin, JetBrains annotations, ListenableFuture and JSpecify libraries | Google, JetBrains and others                    | App      | Apache 2.0, by their Maven records                                                                                                                                                                                                                   | A copy of the licence and the notices                                                                                                                 | About > Licences, in the app                                                                                                                                                                                                                     |

Everything else is the game's own: the code, the interface's icons, the
synthesised sounds, the QR code. Development tools do not ship. Google's
Analytics script is not ours to pass on: the browser gets it from Google, and
only after consent.

The Android libraries come with others that Gradle adds. Gradle's own list of
the release build (2026-12-31, `./gradlew :app:dependencies --configuration
releaseRuntimeClasspath`) has 72 entries, two of them only lists of versions.
All are Apache 2.0 by their Maven records, and none carries a notice of its
own. They belong to `androidx.*`, `com.google.guava` (ListenableFuture),
`org.jetbrains` (annotations), `org.jetbrains.kotlin`, `org.jetbrains.kotlinx`
and `org.jspecify`; a library of any other group needs its own entry. Compare
again after a change in `android/variables.gradle` or of Capacitor's version.

The Sonniss bundle was downloaded on 2026-10-06. The PDF in it is an older
version of the licence; Sonniss says the version published on the day of the
download counts.

The game itself has no licence file, so nobody else has the right to reuse it.

## The texts in the game

About > **Licences** shows every text that must come with the game. The web
game has the first three, the app all of them. They are in the build, so the
app shows them offline; the web page keeps them after the first look.

`npm run licences -- render` writes `src/licences/*.json` from the installed
packages. `tests/unit/licences.test.ts` fails when a text is out of date, or
when a font, a package, an Android library or a borrowed file inside Capacitor
has none. What to do then: add an entry to
`scripts/licences/third-party-licences.ts` and render.

The app's build allows the few web addresses the texts name
(`ANDROID_ALLOWED_ADDRESSES`). They are words there, not links.

## What the user has stated

- **ElevenLabs, the plan** (2026-12-30, of the time the sounds were made,
  2026-10-13 to 2026-10-20): "I was on a paid plan for elevenlabs". The plan's
  name is not recorded.
- **Suno, the tier** (2026-12-29): "The suno music is all from a paid tier good
  for commercial use"; (2026-12-30): "the suno music is all instrumental". The
  tier's name is not recorded.

## ElevenLabs' age rule

The use policy forbids products directed at people under 18 without written
approval. The game is for a general audience and is declared on Google Play
with the target age 18 and over (2026-12-31). **Before that target age is
lowered, look at the rule again.**

## Still to be confirmed

- **Separate sound files:** the clips are separate files in this repository and
  in the web game. How the terms apply to that is to be confirmed with Sonniss
  and ElevenLabs.

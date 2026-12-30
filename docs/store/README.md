# Pictures for the Play Store

The listing's pictures are made by a script from the checked-in art and the
Android app's own build ([ANDROID.md](../ANDROID.md)). The texts and the
finished pictures are drafts until the user approves them, so neither is in
this repository.

```bash
npm run store:pictures -- <folder>                 # everything
npm run store:pictures -- <folder> icon feature-b  # only what begins so
```

The folder must be outside the repository. The script builds the app, needs
Chrome (`CHROME_PATH` names another one) and starts it headless and muted; it
serves the app to itself and asks nothing of the network. It fails when a
picture breaks a rule below or the page throws an error.

| File                             | What it is                                                                                                                                            |
| -------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------- |
| `icon-512.png`                   | The app icon's goblin on its plate, nine pixels to a pixel                                                                                            |
| `feature-a-*`, `feature-b-*.png` | Two feature graphics: the title scene, and a magazine cover with the nine giants                                                                      |
| `phone-1-*` to `phone-8-*.png`   | Screenshots of a phone of 432 x 768 at density 4                                                                                                      |
| `tablet-1-*` to `tablet-8-*.png` | Screenshots of a tablet of 1280 x 720 at density 2; one set for 7-inch and 10-inch                                                                    |
| `contact-sheet.png`              | All of them small, with the icon as Google cuts it and at 48 px. For looking at, not for the store. Made when the folder holds every one of the files |

The screenshots are the app as it is. What they show is hand-built:
`scripts/store/scenes.ts` holds three boards, campaign progress and stars, and
`scripts/store/shots.ts` says where each picture looks and presses. The boards
go through the mission builder's checks and the save loader and are opened with
Continue. No match is played. After a change to a screen or the art, run the
script again and look at every picture at full size.

## Rules it checks

`scripts/store/rules.ts` holds them, read from Google's pages on 30 December 2026. Read them again before an upload.

| Picture             | Rule                                                                                                          |
| ------------------- | ------------------------------------------------------------------------------------------------------------- |
| Icon                | 512 x 512, 32-bit PNG with alpha, sRGB, at most 1,024 KB; a full square, as Google rounds the corners         |
| Feature graphic     | 1024 x 500, 24-bit PNG without alpha. Google names no file size; the script allows 8 MB                       |
| Phone screenshots   | 2 to 8, each side 320 to 3,840 px, 9:16 or 16:9, at most 8 MB. The script asks for 1,080 px on the short side |
| Tablet screenshots  | At least 4, each side 1,080 to 7,680 px, 9:16 or 16:9. The script stays within 3,840 px                       |
| All of these images | No transparent pixel                                                                                          |

- [Preview assets](https://support.google.com/googleplay/android-developer/answer/9866151)
- [Icon design specifications](https://developer.android.com/distribute/google-play/resources/icon-design-specifications)
- [Metadata policy](https://support.google.com/googleplay/android-developer/answer/9898842),
  which a person has to check: no ranks, prices, awards or calls to install in
  the pictures
- [AI-generated assets](https://support.google.com/googleplay/android-developer/answer/17262077),
  declared in Play Console for each picture; the game's art is made with
  PixelLab ([LICENCES.md](../LICENCES.md))

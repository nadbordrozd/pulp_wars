# Imported from Border Marches

Bead `pulp_wars-i5xw`. The user, 2026-11-29: "have a look in
../border_marches. I like the look of the jungle terrain in that game. Copy
it". These 75 PNGs were copied byte for byte (no pixel edits, no PixelLab
calls) from the user's sibling game Border Marches,
`/Users/nadbor/projects/border_marches` (working tree of branch `main`,
commit `e5a34830cf909f3ca3f74679467fe37c81b1fda3`, 2026-11-29), into
`public/assets/chibi/terrain/jungle/`, keeping their file names. Border
Marches was only read: nothing was built, installed or run there. (Border
Marches had first imported Pulp Wars' Dinosaur ground and forest, its
`docs/art/IMPORTED_FROM_PULP_WARS.md`, and then replaced them with these.)

Both games draw on an 80 px cell, so every sprite is drawn 1:1: never
scaled, never mirrored (the sun is at the bottom left in both).

The registry with their sizes is
[`src/assets/jungle-look-manifest.ts`](../../src/assets/jungle-look-manifest.ts);
the machine-readable record of the table below is
[`scripts/art/jungle-look.json`](../../scripts/art/jungle-look.json), and
`npm run art:validate` checks every file against it
([`scripts/art/jungle-look.ts`](../../scripts/art/jungle-look.ts): the sha256
of each file, its size, and no PNG in the folder unlisted). The source and
destination hashes are identical: the files are copies.
`tests/unit/jungle-look-assets.test.ts` runs the same check and holds the
record and the manifest together.

How the board draws them: [the Dinosaur jungle look](factions/DINOSAUR.md#the-jungle-look-bead-pulp_wars-i5xw).

## Counts

| Category                                                               | Border Marches folder                   | Files  |
| ---------------------------------------------------------------------- | --------------------------------------- | ------ |
| Ground texture (12 x 12 cells) and its first cell                      | `public/assets/terrain/grounds/`        | 2      |
| Canopy trees: banana 4, broadleaf 12, palm 8                           | `public/assets/terrain/trees/jungle/`   | 24     |
| Karst peaks: foothill 10, peak 11, summit 10, massif 3, great massif 2 | `public/assets/terrain/peaks/jungle/`   | 36     |
| Undergrowth scenery: 5 clumps, 4 patches                               | `public/assets/terrain/scenery/jungle/` | 9      |
| Small doodads used as low clumps (fern, leaves, boulder, log)          | `public/assets/terrain/doodads/jungle/` | 4      |
| **Total**                                                              |                                         | **75** |

Not copied: the jungle doodad `palm-a` (a lone palm on open ground would
read as Forest, which is rules terrain), and every other ground's files.

## Files

Source paths are relative to the Border Marches repository, destination
paths to this one.

| Source                                                  | Destination                                                   | Size    | sha256                                                             |
| ------------------------------------------------------- | ------------------------------------------------------------- | ------- | ------------------------------------------------------------------ |
| `public/assets/terrain/grounds/jungle-swatch.png`       | `public/assets/chibi/terrain/jungle/ground/jungle-swatch.png` | 80x80   | `354d4596b4c2190167cefcae96ea2d7881b837cd28b54e60a4d151b7960b8d1b` |
| `public/assets/terrain/grounds/jungle.png`              | `public/assets/chibi/terrain/jungle/ground/jungle.png`        | 960x960 | `935751b1226ae4761d73634740e2a4ffd14c5b6c5bff99f8c1dae3cf6bd32a99` |
| `public/assets/terrain/trees/jungle/banana-1.png`       | `public/assets/chibi/terrain/jungle/trees/banana-1.png`       | 60x58   | `d494c5b4c8694312facc34b05255f8382b2b6006020bff7aee8ab40a0d39514a` |
| `public/assets/terrain/trees/jungle/banana-2.png`       | `public/assets/chibi/terrain/jungle/trees/banana-2.png`       | 59x60   | `c150bd4202ab5cd043c79cb43749b013874c35aa52274a65235e762987ad1ee4` |
| `public/assets/terrain/trees/jungle/banana-3.png`       | `public/assets/chibi/terrain/jungle/trees/banana-3.png`       | 58x59   | `30b3e3db0fbc3803fb9a764604fe83ad718d97dd61218d408d620646a3dd0b58` |
| `public/assets/terrain/trees/jungle/banana-4.png`       | `public/assets/chibi/terrain/jungle/trees/banana-4.png`       | 55x57   | `154451a75c56fbd5d21df7e8b64f4700b2c7b44ff270dc6e9609beb2ddf49363` |
| `public/assets/terrain/trees/jungle/broadleaf-1.png`    | `public/assets/chibi/terrain/jungle/trees/broadleaf-1.png`    | 56x59   | `714db937e0e96b6f19bebc7ef5e3ba9d2dac18686a0d2b6283318de5ef1528d6` |
| `public/assets/terrain/trees/jungle/broadleaf-2.png`    | `public/assets/chibi/terrain/jungle/trees/broadleaf-2.png`    | 55x59   | `74b6294c29a47e606a4b68bd53e4cec2bdfcb1238578cab98859532e69bf3a9e` |
| `public/assets/terrain/trees/jungle/broadleaf-3.png`    | `public/assets/chibi/terrain/jungle/trees/broadleaf-3.png`    | 55x59   | `33ee3da4e83c152cab6e64440b52e0f6aca88bdc904a2acb6f45ae4a0c1cd25d` |
| `public/assets/terrain/trees/jungle/broadleaf-4.png`    | `public/assets/chibi/terrain/jungle/trees/broadleaf-4.png`    | 55x59   | `e453dc82662eaa6ed1b0be59f31055eda8f5ad2157fc417097a89858433661a8` |
| `public/assets/terrain/trees/jungle/broadleaf-5.png`    | `public/assets/chibi/terrain/jungle/trees/broadleaf-5.png`    | 46x62   | `8230e76a2513408dc0b6abccf01bcc9be913ab3705de54fc50c3dab33010189e` |
| `public/assets/terrain/trees/jungle/broadleaf-6.png`    | `public/assets/chibi/terrain/jungle/trees/broadleaf-6.png`    | 44x62   | `b23667265f024b6a91abc59f132452606f2726b0a5c94fa3e6956e1d8ff7b3a6` |
| `public/assets/terrain/trees/jungle/broadleaf-7.png`    | `public/assets/chibi/terrain/jungle/trees/broadleaf-7.png`    | 45x62   | `adc70d2f1cecd2ea06b12402e9b9e5000bf71cc817d437f5865c19870edbf0ab` |
| `public/assets/terrain/trees/jungle/broadleaf-8.png`    | `public/assets/chibi/terrain/jungle/trees/broadleaf-8.png`    | 52x61   | `18c13b2bde7418ab2fb4fe0fa9613a3d4eed9887d8a80d46bbdc65adc1783fb0` |
| `public/assets/terrain/trees/jungle/broadleaf-9.png`    | `public/assets/chibi/terrain/jungle/trees/broadleaf-9.png`    | 61x47   | `b2ccb02aed62e5b34b3f25c2349088cbb783c36ffb3918334abcbdd6288510bb` |
| `public/assets/terrain/trees/jungle/broadleaf-10.png`   | `public/assets/chibi/terrain/jungle/trees/broadleaf-10.png`   | 61x47   | `842905ecbe5dfb975b92648f034632c4aaca54735e56d7355672f1c099e3a6c5` |
| `public/assets/terrain/trees/jungle/broadleaf-11.png`   | `public/assets/chibi/terrain/jungle/trees/broadleaf-11.png`   | 61x47   | `16aad47969d26a573ae3ca36fce278ae438ecdd0658506d73494108e457bc48d` |
| `public/assets/terrain/trees/jungle/broadleaf-12.png`   | `public/assets/chibi/terrain/jungle/trees/broadleaf-12.png`   | 61x48   | `84d26c847f086de09b856ad0f4ce943819595c3ca87d6fbfd6643e32d6b1af6f` |
| `public/assets/terrain/trees/jungle/palm-1.png`         | `public/assets/chibi/terrain/jungle/trees/palm-1.png`         | 30x47   | `a4fd4dc69d946e6492e67fcc331515e6deb9e3cb4e182154a1f6ed82d4c7ac64` |
| `public/assets/terrain/trees/jungle/palm-2.png`         | `public/assets/chibi/terrain/jungle/trees/palm-2.png`         | 33x47   | `6500ac6e963f1026c04ac004e906aaf0c537276468aad783d917df8657204e69` |
| `public/assets/terrain/trees/jungle/palm-3.png`         | `public/assets/chibi/terrain/jungle/trees/palm-3.png`         | 35x47   | `c7d1d213e31e326f0ef6c15438e705cd5069602c6146e7a0278a54c5e53c79c0` |
| `public/assets/terrain/trees/jungle/palm-4.png`         | `public/assets/chibi/terrain/jungle/trees/palm-4.png`         | 33x47   | `e24466a27bed411234f8b4f3968fcf7c4c0611334a505875fec21e400d6530c1` |
| `public/assets/terrain/trees/jungle/palm-5.png`         | `public/assets/chibi/terrain/jungle/trees/palm-5.png`         | 36x47   | `6fb3796fc6ec971f7175ad94b07b2e8b0978a74491de54394f3b728f58757226` |
| `public/assets/terrain/trees/jungle/palm-6.png`         | `public/assets/chibi/terrain/jungle/trees/palm-6.png`         | 37x50   | `4a18b7939f803033aebcc56dfb9a59d02ac55381539dc2d7968b556ea370f2af` |
| `public/assets/terrain/trees/jungle/palm-7.png`         | `public/assets/chibi/terrain/jungle/trees/palm-7.png`         | 36x48   | `2c4ef27bd23597124c21d297d65011c1cdcb95bdd52c81a44644a5713381f10e` |
| `public/assets/terrain/trees/jungle/palm-8.png`         | `public/assets/chibi/terrain/jungle/trees/palm-8.png`         | 37x52   | `99bb11ead3c49f31f34437acb7b233c3f0ed8a80e855c6722c831b67ac002e86` |
| `public/assets/terrain/peaks/jungle/foothill-1.png`     | `public/assets/chibi/terrain/jungle/peaks/foothill-1.png`     | 32x28   | `c0d430215c52aef5fb232d817dcf50044f489a149b159e435c1dba32130433d1` |
| `public/assets/terrain/peaks/jungle/foothill-2.png`     | `public/assets/chibi/terrain/jungle/peaks/foothill-2.png`     | 35x23   | `deef53bbb6a0f1ffa3d7983325a9db59a4181bb05f89e1ac3ed275ea3b5a9ff6` |
| `public/assets/terrain/peaks/jungle/foothill-3.png`     | `public/assets/chibi/terrain/jungle/peaks/foothill-3.png`     | 34x28   | `c7c008ea8c3834f8e12cd24b1f336420648bd9ee6b88a1234bcad355af82a6f6` |
| `public/assets/terrain/peaks/jungle/foothill-4.png`     | `public/assets/chibi/terrain/jungle/peaks/foothill-4.png`     | 36x22   | `4e619d1164e4a95db816c8bf2703a1f15d84ca7855ffe00db3f58e9cd8b1bd61` |
| `public/assets/terrain/peaks/jungle/foothill-5.png`     | `public/assets/chibi/terrain/jungle/peaks/foothill-5.png`     | 34x29   | `0fd4c9b20b11db9ee7221b008fed8e927c8361f30e6dcc3ee31a005556545a20` |
| `public/assets/terrain/peaks/jungle/foothill-6.png`     | `public/assets/chibi/terrain/jungle/peaks/foothill-6.png`     | 35x26   | `e1bb87a3e8664e8be39978da0d5297dd06049acdf352cdab4ac286ac063513d9` |
| `public/assets/terrain/peaks/jungle/foothill-7.png`     | `public/assets/chibi/terrain/jungle/peaks/foothill-7.png`     | 37x22   | `f300917c36fc2cea66dacecca185203635c9149a463bfcc58c58383473686250` |
| `public/assets/terrain/peaks/jungle/foothill-8.png`     | `public/assets/chibi/terrain/jungle/peaks/foothill-8.png`     | 31x31   | `cf5f24456ee3adb5e91ebdb1abc866a07e292cecd395514c7940d6193c319aa1` |
| `public/assets/terrain/peaks/jungle/foothill-9.png`     | `public/assets/chibi/terrain/jungle/peaks/foothill-9.png`     | 38x26   | `4ceade6e50e41e6e9e5de6f5f1fe45c6b9e2b2a10fd283ed2cbb281d8b755bf0` |
| `public/assets/terrain/peaks/jungle/foothill-10.png`    | `public/assets/chibi/terrain/jungle/peaks/foothill-10.png`    | 40x23   | `991d3a2d0cb53a6dd1224872660b949b91a4c0dd36d82a28d0158f5560786fdf` |
| `public/assets/terrain/peaks/jungle/great-1.png`        | `public/assets/chibi/terrain/jungle/peaks/great-1.png`        | 256x166 | `62de8caa5b939b1f8441f3a3faeebc93852877e69cfd32749cbda210fecd4791` |
| `public/assets/terrain/peaks/jungle/great-2.png`        | `public/assets/chibi/terrain/jungle/peaks/great-2.png`        | 256x158 | `c1585e0bd4c00d29258daea96b326d861ea66779b211b430a879954a1aa66b28` |
| `public/assets/terrain/peaks/jungle/massif-1.png`       | `public/assets/chibi/terrain/jungle/peaks/massif-1.png`       | 139x84  | `2bd4c960024ee3f8d60ac6df6d0d8f4f2d53759f5fb727be236c7baae33d0244` |
| `public/assets/terrain/peaks/jungle/massif-2.png`       | `public/assets/chibi/terrain/jungle/peaks/massif-2.png`       | 140x80  | `30eed3427bbd802ed8e633628515a27389fe3433644ea76cbaba38dd8f31fa8a` |
| `public/assets/terrain/peaks/jungle/massif-3.png`       | `public/assets/chibi/terrain/jungle/peaks/massif-3.png`       | 156x89  | `0aba7489a755303399a4b2049ce34c0bb9bbddcd742ee62ac2c276ac1510b74f` |
| `public/assets/terrain/peaks/jungle/peak-1.png`         | `public/assets/chibi/terrain/jungle/peaks/peak-1.png`         | 35x50   | `e946a19b85b982289cd7d6e2ae78a42459015dc079c0810222e2b8a263150086` |
| `public/assets/terrain/peaks/jungle/peak-2.png`         | `public/assets/chibi/terrain/jungle/peaks/peak-2.png`         | 38x50   | `4e2e8c0de8db209864dbb7c7f587bdb1954c8e0fa060a4116cd2a0b03e9afbc1` |
| `public/assets/terrain/peaks/jungle/peak-3.png`         | `public/assets/chibi/terrain/jungle/peaks/peak-3.png`         | 48x51   | `4a5ffe52e670ef23e8d72fa9e827950afba876fa97937177c642e6a99e2a004f` |
| `public/assets/terrain/peaks/jungle/peak-4.png`         | `public/assets/chibi/terrain/jungle/peaks/peak-4.png`         | 48x51   | `b92be997a02003daa8351b443f384399441ae9bec0ff4ee6431e660029229516` |
| `public/assets/terrain/peaks/jungle/peak-5.png`         | `public/assets/chibi/terrain/jungle/peaks/peak-5.png`         | 40x51   | `36d8ae6ca98a8f1385a0e94fadb4375edf7db5deb246488883ff1056ddf57eb9` |
| `public/assets/terrain/peaks/jungle/peak-6.png`         | `public/assets/chibi/terrain/jungle/peaks/peak-6.png`         | 48x52   | `dac329e79964353bfab9bf761de8a7a739a9ecc5a26ff6666c8c9b4d7f2312ab` |
| `public/assets/terrain/peaks/jungle/peak-7.png`         | `public/assets/chibi/terrain/jungle/peaks/peak-7.png`         | 42x48   | `7f39542ef4bfef1d7c1c07f36525ecf88e369ded523b388ed8b976ec4aef5d75` |
| `public/assets/terrain/peaks/jungle/peak-8.png`         | `public/assets/chibi/terrain/jungle/peaks/peak-8.png`         | 58x48   | `e6e4d22476f26a314b03568ed5f131ab775ebb7097ed59644b279f45f86257f7` |
| `public/assets/terrain/peaks/jungle/peak-9.png`         | `public/assets/chibi/terrain/jungle/peaks/peak-9.png`         | 50x49   | `ee7a15556fbb4abde1ff21052325340944c924ff8ee3e8e0b5a75b81643bd33a` |
| `public/assets/terrain/peaks/jungle/peak-10.png`        | `public/assets/chibi/terrain/jungle/peaks/peak-10.png`        | 42x49   | `fb05f76ab523febe01514dd798ecc780ccc16e16c064fdcbec717bca9fe2772a` |
| `public/assets/terrain/peaks/jungle/peak-11.png`        | `public/assets/chibi/terrain/jungle/peaks/peak-11.png`        | 64x49   | `f4eb93faeb81291c4cf51e77edc7a323f3196aded1dbb9faf688ea8293b4e7df` |
| `public/assets/terrain/peaks/jungle/summit-1.png`       | `public/assets/chibi/terrain/jungle/peaks/summit-1.png`       | 98x73   | `6a45c62ffca5ccc82913b67972bf2d2e457abaee12b2dd4b93d83d31046e6824` |
| `public/assets/terrain/peaks/jungle/summit-2.png`       | `public/assets/chibi/terrain/jungle/peaks/summit-2.png`       | 102x71  | `2839002089cfde24e3f44969f7a33a1d0488dc8425ff9ab4d66f8244305f9e46` |
| `public/assets/terrain/peaks/jungle/summit-3.png`       | `public/assets/chibi/terrain/jungle/peaks/summit-3.png`       | 75x75   | `2c2c7fc7131eb35c0a3d95908b23cf3c0d06d9b00bf3df1bbe0794b25df2a8a5` |
| `public/assets/terrain/peaks/jungle/summit-4.png`       | `public/assets/chibi/terrain/jungle/peaks/summit-4.png`       | 104x72  | `bf36749630e8d371551679326babb2ec8da94a879b59e19e3a7986683bf5d917` |
| `public/assets/terrain/peaks/jungle/summit-5.png`       | `public/assets/chibi/terrain/jungle/peaks/summit-5.png`       | 98x71   | `a3893d78788b5a2cc3f0fcd08df4ee20de3dca8bcda484e6d8763d438e553001` |
| `public/assets/terrain/peaks/jungle/summit-6.png`       | `public/assets/chibi/terrain/jungle/peaks/summit-6.png`       | 76x76   | `1b9e087a89bd6fe861a3f8e31ad91ea1e65757d0dff56d26d03b1f1d05e3335e` |
| `public/assets/terrain/peaks/jungle/summit-7.png`       | `public/assets/chibi/terrain/jungle/peaks/summit-7.png`       | 81x84   | `3c3cfbe656c6046e56656305e40104be7d886a831494490af9bdf8e3631a1fb6` |
| `public/assets/terrain/peaks/jungle/summit-8.png`       | `public/assets/chibi/terrain/jungle/peaks/summit-8.png`       | 92x72   | `fd778439624f9ea94538b7aad3116f585f41acbad510fc9a21b5048ab69cba97` |
| `public/assets/terrain/peaks/jungle/summit-9.png`       | `public/assets/chibi/terrain/jungle/peaks/summit-9.png`       | 102x74  | `2889033fc721e1ceb5493441484e52988d1bf6b27e87394cf2f103ef7e9ef2d9` |
| `public/assets/terrain/peaks/jungle/summit-10.png`      | `public/assets/chibi/terrain/jungle/peaks/summit-10.png`      | 94x74   | `a4648a8d9cabcce110fe8b66603848d61699df499ac4ea4a193b2d5d75442aa4` |
| `public/assets/terrain/scenery/jungle/big-leaves.png`   | `public/assets/chibi/terrain/jungle/scenery/big-leaves.png`   | 60x50   | `908e69bfa3d1093926dc15b534397e94b6593b0e80477d6d55637c3a0002052d` |
| `public/assets/terrain/scenery/jungle/broad-leaves.png` | `public/assets/chibi/terrain/jungle/scenery/broad-leaves.png` | 62x42   | `4bf751a42ee33c9d4e0813f01d4469baf0a179bbf4ef09637b83d508edfea1d3` |
| `public/assets/terrain/scenery/jungle/creepers.png`     | `public/assets/chibi/terrain/jungle/scenery/creepers.png`     | 128x37  | `f3c2d88c63003236b0e8ac7e96efdd9e9d06c9c8c86b6586473e0266f087a1a4` |
| `public/assets/terrain/scenery/jungle/curly-ferns.png`  | `public/assets/chibi/terrain/jungle/scenery/curly-ferns.png`  | 53x53   | `0fa9be38f8e98c1aaabc7decae5e103f6533feac82f16ea659372255687e7372` |
| `public/assets/terrain/scenery/jungle/flowers.png`      | `public/assets/chibi/terrain/jungle/scenery/flowers.png`      | 114x32  | `bb5a64cdf1424e3f0ac025de040706bef267ec087db3c0269d4661dea20de24c` |
| `public/assets/terrain/scenery/jungle/leaf-litter.png`  | `public/assets/chibi/terrain/jungle/scenery/leaf-litter.png`  | 123x28  | `766052e46bcc25b353f161a0b6d4cdcd53792572fbe3a3542b2ae87bf165a1e7` |
| `public/assets/terrain/scenery/jungle/lily-puddle.png`  | `public/assets/chibi/terrain/jungle/scenery/lily-puddle.png`  | 96x29   | `eb90524f4ccd0c8cee479a45df6565ecb02793f9a2a287bf862101911b4ce41c` |
| `public/assets/terrain/scenery/jungle/mossy-log.png`    | `public/assets/chibi/terrain/jungle/scenery/mossy-log.png`    | 57x47   | `ce7c66f5c4419e225b4b4dae33139f94e725da50ca0c5cedc4993a6f22e802b6` |
| `public/assets/terrain/scenery/jungle/red-blossoms.png` | `public/assets/chibi/terrain/jungle/scenery/red-blossoms.png` | 56x44   | `ee076209b5fd3d0823c15f474fb67fb2ebd770dbb372a70064164236c740b8d4` |
| `public/assets/terrain/doodads/jungle/boulder-a.png`    | `public/assets/chibi/terrain/jungle/doodads/boulder-a.png`    | 34x31   | `8d8427420445cfb2f754ff2a3f115a8d9e5576cb2041e46d65b8a4de5dcf0923` |
| `public/assets/terrain/doodads/jungle/fern-a.png`       | `public/assets/chibi/terrain/jungle/doodads/fern-a.png`       | 37x38   | `d4a96d2bb606846260858cdb847340f465edc363e9a8fdd843168231cccb8347` |
| `public/assets/terrain/doodads/jungle/leaves-a.png`     | `public/assets/chibi/terrain/jungle/doodads/leaves-a.png`     | 38x35   | `5e8b6c1c21db6a214d788dafb825a5d69f255e23d4f71bb3d493d298004c47a0` |
| `public/assets/terrain/doodads/jungle/log-a.png`        | `public/assets/chibi/terrain/jungle/doodads/log-a.png`        | 37x30   | `8bc6c97ffd73fb6d32bf5c9e6c40257f104c184503d36f02bf5f27edea222be2` |

# Imported from Border Marches

Bead `pulp_wars-i5xw`. The user, 2026-11-29: "have a look in
../border_marches. I like the look of the jungle terrain in that game. Copy
it". These 39 PNGs were copied byte for byte (no pixel edits, no PixelLab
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

| Category                                                      | Border Marches folder                   | Files  |
| ------------------------------------------------------------- | --------------------------------------- | ------ |
| Ground texture (12 x 12 cells) and its first cell             | `public/assets/terrain/grounds/`        | 2      |
| Canopy trees: banana 4, broadleaf 12, palm 8                  | `public/assets/terrain/trees/jungle/`   | 24     |
| Undergrowth scenery: 5 clumps, 4 patches                      | `public/assets/terrain/scenery/jungle/` | 9      |
| Small doodads used as low clumps (fern, leaves, boulder, log) | `public/assets/terrain/doodads/jungle/` | 4      |
| **Total**                                                     |                                         | **39** |

The 36 karst peaks first copied for the Dinosaur Mountains were removed
(bead `pulp_wars-8fm1`): the user found it weird for only one faction's
mountains to differ, so those draw the default mountains again.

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

## The Cult bog and the Snow (bead `pulp_wars-0ply`)

The user, 2026-12-23: "I don't like the look of the bog terrain. make it
nicer. you can copy from the border marches game in the same directory.
ditto for the snowy terrain." Unlike the jungle, these grounds are not
used as copied: Border Marches' swamp and snow are recoloured and dressed
in code. The 23 source PNGs were copied byte for byte from Border Marches
(commit `8caa58bc1ca1fbf4ba8839f4446d493318a40a49`, branch `main`,
2026-12-23) into `art/imports/border-marches/`, under their Border Marches
paths, so the derivation can be rerun and checked without Border Marches.
Border Marches was only read.

The derivation is
[`scripts/art/border-grounds.ts`](../../scripts/art/border-grounds.ts)
(`npm run art:border-grounds -- import <border-marches>`, `bake`, `check`);
its record, with every copy's and output's sha256 and the outputs' pixel
hashes, is
[`scripts/art/border-grounds.json`](../../scripts/art/border-grounds.json).
`npm run art:validate` and `tests/unit/border-grounds-assets.test.ts` check
that each copy is the recorded file, that every copy is used by a recipe,
that no unlisted PNG lies in the output folder, and that baking again from
the copies gives the same pixels. For each ground:

1. The 960 x 960 Border Marches ground (12 x 12 cells of 80 px, seamless)
   is recoloured channel by channel to a target mean, its contrast scaled.
2. Its scenery, decoration and doodad sprites are recoloured the same way
   (a little contrast kept, a little blend toward the target) and placed
   1:1, never scaled, by a seeded generator on the 960 px torus, so the
   texture stays seamless. No piece stands within the unit spot of a cell
   (a disc round the place where units stand, 18 to 24 px), and a piece
   either lies inside the first cell or clear of it, so that cell is a
   clean swatch.
3. The first 80 x 80 cell is written as the swatch (the Gallery, the tile
   dock).

| Output                                                        | Source ground                             | Target mean | Pieces                                                                                                |
| ------------------------------------------------------------- | ----------------------------------------- | ----------- | ----------------------------------------------------------------------------------------------------- |
| `public/assets/chibi/terrain/border-grounds/bog.png`, swatch  | `public/assets/terrain/grounds/swamp.png` | `#76805a`   | duckweed and lily pools; moss, marsh grass, bog bubbles, bog cotton; cattails, swamp reeds, low sedge |
| `public/assets/chibi/terrain/border-grounds/snow.png`, swatch | `public/assets/terrain/grounds/snow.png`  | `#c8d5e4`   | drifts, an ice puddle, pebbles; dry tufts, snow grass, snow tufts, two stones                         |

The bog keeps the mean of the six PixelLab bog tiles it replaces (the
rank, the spill, the forest bake and the foothills were tuned against
it). The snow is a pale blue-grey a step under the units' white
(`#f5f8fc`), so white units (the Frost Wyrm, the Yeti) keep an edge.

Copied (sources relative to Border Marches; each copy at
`art/imports/border-marches/<source>`):

| Source                                                  | sha256 (first 16)  |
| ------------------------------------------------------- | ------------------ |
| `public/assets/terrain/grounds/swamp.png`               | `d2a09559fbcf95bd` |
| `public/assets/terrain/grounds/snow.png`                | `1d29d4a428e1bc84` |
| `public/assets/terrain/scenery/swamp/duckweed-pool.png` | `32e48ccc5193a09d` |
| `public/assets/terrain/scenery/swamp/lily-pool.png`     | `e443e7f092a9564a` |
| `public/assets/terrain/scenery/swamp/low-sedge.png`     | `50ae8712c321c64d` |
| `public/assets/terrain/scenery/swamp/marsh-grass.png`   | `82ab2e42b505f2a8` |
| `public/assets/terrain/scenery/swamp/moss.png`          | `176fee25221b9c41` |
| `public/assets/terrain/decorations/bog-bubbles-1.png`   | `a5965b3343454353` |
| `public/assets/terrain/decorations/bog-bubbles-2.png`   | `957fdeb11438b689` |
| `public/assets/terrain/decorations/bog-cotton-1.png`    | `0fe7f158a0c63afa` |
| `public/assets/terrain/decorations/bog-cotton-2.png`    | `bcf160d59fdb7894` |
| `public/assets/terrain/decorations/cattails-1.png`      | `5a6eeacdc3cfe927` |
| `public/assets/terrain/decorations/cattails-2.png`      | `3a09dcefda5391cf` |
| `public/assets/terrain/decorations/swamp-reeds.png`     | `4b52f74421186698` |
| `public/assets/terrain/scenery/snow/drifts.png`         | `066e7e4ebcfa6417` |
| `public/assets/terrain/scenery/snow/dry-tufts.png`      | `8b55f4a1520145e2` |
| `public/assets/terrain/scenery/snow/ice-puddle.png`     | `63654caed7f9c70c` |
| `public/assets/terrain/scenery/snow/pebbles.png`        | `f3288c877bc0544b` |
| `public/assets/terrain/decorations/snow-tufts-1.png`    | `f19dd04d16e347d6` |
| `public/assets/terrain/decorations/snow-tufts-2.png`    | `af287ad6581fbf38` |
| `public/assets/terrain/doodads/snow/grass-a.png`        | `a7a0912c1eb64584` |
| `public/assets/terrain/doodads/snow/stones-a.png`       | `8441f956486e3359` |
| `public/assets/terrain/doodads/snow/stones-b.png`       | `8ad7d8a5a083e3f5` |

How the board draws them: the bog is the Cult's textured ground
([faction grass](FACTION_GRASS.md#the-bog-and-the-snow-from-border-marches-bead-pulp_wars-0ply));
the Snow overlay samples the snow texture by map place in place of its
white wash over the Grass. `?border-grounds=0` draws both as before.
Review: `npm run art:terrain-looks-review -- <out-dir>`; the before and
after sheets of the bead are in `art/reviews/terrain-looks-0ply/`.

## The Martian regolith (bead `pulp_wars-hqck`)

The Martian ground is painted from Border Marches' regolith ground
([textured grounds](TEXTURED_GROUNDS.md#painted-grounds-bead-pulp_wars-hqck)):
recoloured to the old regolith's mean `#b36a45`, its craters relit for the
south-west sun and a few rocks laid on it in code. The one source PNG was
copied byte for byte from Border Marches (commit
`8caa58bc1ca1fbf4ba8839f4446d493318a40a49`, the commit of bead
`pulp_wars-0ply`) to `art/imports/border-marches/`, under its Border
Marches path; Border Marches was only read. The derivation is
[`scripts/art/painted-grounds.ts`](../../scripts/art/painted-grounds.ts)
(`npm run art:painted-grounds -- import <border-marches>`, `bake`, `check`),
its record [`scripts/art/painted-grounds.json`](../../scripts/art/painted-grounds.json);
`npm run art:validate` checks the copy's hash and bakes again.

| Source                                       | sha256 (first 16)  | Output                                                             |
| -------------------------------------------- | ------------------ | ------------------------------------------------------------------ |
| `public/assets/terrain/grounds/regolith.png` | `fcc30fc85647d2be` | `public/assets/chibi/terrain/painted-grounds/regolith.png`, swatch |

`?painted-grounds=0` draws the old regolith.

# Characters (player + NPC crowd)

Code: `src/characters/characters.js`. Models in `public/assets/models/` (about 2.9 MB in total). Tests: `npm test`.

| file | used for | source |
|---|---|---|
| `player.glb` | the player (realistic, textured, 48k triangles) | your `player.glb`, rigged by `tools/rig-player.mjs` |
| `man-casual.glb`, `man-formal.glb` | male NPCs | Quaternius CC0 male characters 1354 / 1355 |
| `woman-casual.glb`, `woman-jacket.glb`, `woman-dress.glb`, `woman-shirt.glb` | female NPCs (45 % of the crowd) | Quaternius CC0 female characters 1349 / 1348 / 1350 / 1351 |

Only `man-casual` and `woman-casual` carry animations; the other NPC files share their clips (same skeleton).

## How it works
- `main.js` loads the GLBs before the game starts. If loading fails, or the page runs in `?lite` / without WebGL2,
  the old procedural people are used automatically (per person, so a missing NPC file does not break the player).
- NPCs: every person is a clone of one skinned mesh with its own tiny material. Skin, hair, shirt, pants and shoe colours
  are shader uniforms, so a few meshes give many different people for one draw call each.
- Player: keeps its own textures (face and body 1024 px, the rest 512 px), no colour tinting.
- Idle / Walk / Run clips are blended by speed. The walk cycle advances with distance travelled
  (`walkCycleLength` 1.78 m, `runCycleLength` 3.3 m, measured from the clips and scaled per model height),
  so feet do not slide. The player passes its real speed every frame, NPCs pass their path speed (0.87-1.47 m/s).
- Entering the mosque still removes shoes: NPC shoe colour becomes skin colour, the player's shoe mesh is hidden.

## Tuning
`CHARACTER_TUNING` at the top of `characters.js`: model list, heights, share of women, blend speeds.
Colour palettes are the arrays below it. To drop a model from the crowd, remove its line from `CHARACTER_TUNING.models`
(for example if you do not want the sleeveless / short outfits).

## How the player was rigged
`player.glb` had no skeleton. `tools/rig-player.mjs`:
1. scales the Quaternius skeleton and mesh into the player's proportions (0.405, arms shortened 12 %, z aligned);
2. gives every player vertex the skin weights of its nearest Quaternius vertices (eyes, teeth, lashes are rigid on the Head bone);
3. copies the Idle / Walk / Run clips with translation deltas scaled, builds the skin and compresses textures (WebP) and meshes (meshopt).

Run: `node tools/rig-player.mjs player.glb quaternius-male.glb public/assets/models/player.glb`

## Adding / replacing an NPC model
1. Rigged `.glb` on the same Quaternius skeleton (or with clips named Idle, Walk, Run).
2. `node tools/make-characters.mjs in.glb public/assets/models/out.glb [Material=region ...] [noanim]`
   (region table at the top of the script; `noanim` when another file already provides the clips).
3. Add a line to `CHARACTER_TUNING.models`.

## Not used
`dezyne_3d-man` (Daz Genesis 8): 45 MB, 353k triangles, 4K textures, no animations - it would need heavy decimation and a different rig.

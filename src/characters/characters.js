/**
 * characters/characters.js
 *
 * Rigged GLB people for the player and the NPC crowd.
 *
 * - The player is a textured, realistic avatar (`player.glb`, rigged by `tools/rig-player.mjs`).
 * - NPCs are Quaternius low-poly people (men and women, `tools/make-characters.mjs`): one skinned mesh,
 *   one material, colours baked into vertex colours and every vertex tagged with a clothing region.
 *   Each NPC gets its own tiny material whose region colours (skin / hair / shirt / pants / shoes ...)
 *   are uniforms, so a few meshes give hundreds of different people at one draw call each.
 * - Idle / Walk / Run clips are blended by speed and driven by distance walked, so feet do not slide.
 *
 * `createCharacterWalker()` returns the same shape as the old procedural walker
 * ({ root, shoes, feet, barefoot(), animate() }) plus `setPace(speed)`.
 * If no model could be loaded it returns null and the caller falls back to the procedural walker.
 */
import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { MeshoptDecoder } from "three/examples/jsm/libs/meshopt_decoder.module.js";
import { clone as cloneSkinned } from "three/examples/jsm/utils/SkeletonUtils.js";
import { Ct, createGroup, seededRandom } from "../render/scene-helpers.js";

export const CHARACTER_TUNING = {
  models: [
    // unitScale: size of this model's units relative to the Quaternius rig (used to scale the stride)
    { file: "assets/models/player.glb", role: "player", textured: true, modelHeight: 1.96, height: 1.78, unitScale: 1.96 / 4.84 },
    { file: "assets/models/man-casual.glb", gender: "male", clipSet: "male", modelHeight: 4.84 },
    { file: "assets/models/man-formal.glb", gender: "male", clipSet: "male", modelHeight: 4.84 },
    { file: "assets/models/woman-casual.glb", gender: "female", clipSet: "female", modelHeight: 4.65 },
    { file: "assets/models/woman-jacket.glb", gender: "female", clipSet: "female", modelHeight: 4.65 },
    { file: "assets/models/woman-dress.glb", gender: "female", clipSet: "female", modelHeight: 4.65 },
    { file: "assets/models/woman-shirt.glb", gender: "female", clipSet: "female", modelHeight: 4.65 },
  ],
  heightMale: 1.76, // metres, NPC height varies +-5 %
  heightFemale: 1.64,
  femaleShare: 0.45, // fraction of NPCs that are women
  referenceScale: 1.78 / 4.84, // model scale at which the stride lengths below were measured
  walkCycleLength: 1.78, // metres travelled per Walk clip cycle (measured from the clip)
  runCycleLength: 3.3, // metres travelled per Run clip cycle
  walkFrom: 0.05, // below this speed (m/s) the idle pose is used
  walkFull: 0.6,
  runFrom: 2.4, // Walk -> Run blend range (m/s)
  runFull: 3.6,
};

const SKINS = [0xc68642, 0xa8713f, 0x8d5524, 0xe0ac69, 0xb07b50, 0x7a4a2a, 0xd9a273];
const HAIRS = [0x0b0a09, 0x1b1410, 0x2a1d15, 0x3a2a1c, 0x14100c, 0x4a3727, 0x1f1f1f, 0x6b6b6b];
const SHIRTS = [
  0xc7c7c7, 0x2b3a67, 0xeeeeee, 0x3d6b4f, 0x7b2d26, 0x1d1d1d, 0x8fa8c8, 0xd9c7a1, 0x5a5a8a, 0xb35c3a,
  0x39484f, 0xe8d8c0,
];
const PANTS = [0x182643, 0x1c1c1c, 0x4d5b73, 0x6b5b45, 0x2d3b2f, 0x3a3a3a, 0x8a7d62];
const SHOES = [0x111111, 0x2a1d14, 0xdddddd, 0x3a3a3a];

const templates = [];
const clipSets = {};
const REGION_COUNT = 12;

/** Registers a parsed GLTF as a character template (also used by the tests). */
export function addTemplate(gltf, meta) {
  let ok = false;
  gltf.scene.traverse((o) => {
    if (!o.isSkinnedMesh) return;
    o.castShadow = o.receiveShadow = true;
    if (meta.textured) {
      ok = true;
      return;
    }
    const g = o.geometry;
    const region = g.getAttribute("_region");
    if (!region || !g.getAttribute("color")) return;
    g.setAttribute("region", region);
    g.deleteAttribute("_region");
    ok = true;
  });
  const clips = Object.fromEntries(gltf.animations.map((a) => [a.name, a]));
  const complete = clips.Idle && clips.Walk && clips.Run;
  if (complete && meta.clipSet && !clipSets[meta.clipSet]) clipSets[meta.clipSet] = clips;
  if (ok) templates.push({ ...meta, scene: gltf.scene, clips: complete ? clips : null });
  else console.warn("[characters] model skipped: missing mesh attributes", meta.file);
}

/** Loads the character GLBs. Resolves with the number of models available. */
export async function loadCharacterModels() {
  const loader = new GLTFLoader().setMeshoptDecoder(MeshoptDecoder);
  const results = await Promise.allSettled(CHARACTER_TUNING.models.map((m) => loader.loadAsync(m.file)));
  results.forEach((r, i) => {
    if (r.status === "fulfilled") addTemplate(r.value, CHARACTER_TUNING.models[i]);
    else console.warn("[characters] could not load", CHARACTER_TUNING.models[i].file, r.reason);
  });
  pruneTemplates();
  return templates.length;
}

/** Drops templates that have no animation set (their GLB had none and no sibling provided it). */
export function pruneTemplates() {
  for (let i = templates.length - 1; i >= 0; i--) if (!(templates[i].clips ?? clipSets[templates[i].clipSet])) templates.splice(i, 1);
}

export const charactersReady = () => templates.length > 0;

function makeMaterial(c) {
  const regions = Array.from({ length: REGION_COUNT }, () => new THREE.Vector4(0, 0, 0, 0));
  const set = (i, hex, mul = 1) => {
    const col = new THREE.Color(hex);
    regions[i].set(Math.min(1, col.r * mul), Math.min(1, col.g * mul), Math.min(1, col.b * mul), 1);
  };
  const apply = (barefoot) => {
    set(0, c.skin);
    set(2, c.hair);
    set(3, c.shirt);
    set(4, c.pants);
    set(5, barefoot ? c.skin : c.shoes);
    set(6, c.shirt, 0.72);
    set(7, c.hair, 1.25);
    set(8, barefoot ? c.skin : c.shoes, 1.8);
    set(9, c.hair, 0.6);
    set(10, c.inner);
    set(11, c.shirt, 1.35);
  };
  apply(false);
  const m = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.85, metalness: 0 });
  m.userData.setBarefoot = (b) => {
    apply(b);
    m.uniformsNeedUpdate = true;
  };
  m.onBeforeCompile = (sh) => {
    sh.uniforms.uRegion = { value: regions };
    sh.vertexShader = sh.vertexShader
      .replace("#include <common>", `#include <common>\nattribute float region;\nuniform vec4 uRegion[${REGION_COUNT}];`)
      .replace(
        "#include <color_vertex>",
        `#include <color_vertex>
#ifdef USE_COLOR
{ vec4 rc = uRegion[int(region + 0.5)]; vColor = mix(vColor, rc.rgb, rc.a); }
#endif`,
      );
  };
  m.customProgramCacheKey = () => "characterRegions" + REGION_COUNT;
  return m;
}

const smooth = (a, b, x) => {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
};

/**
 * @param parent    three.js object to add the person to
 * @param isPlayer  true for the player avatar
 * @param look      colours for the procedural fallback (ignored by the textured player)
 */
export function createCharacterWalker(parent, isPlayer = false, look = {}) {
  if (!templates.length || (!isPlayer && !templates.some((t) => !t.role))) return null; // caller falls back to procedural
  const T = CHARACTER_TUNING;
  // Draw exactly as many seeded random numbers as the old procedural walker did (5 for NPCs,
  // 0 for the player) so the rest of the world generation stays identical.
  const r = isPlayer ? [] : [seededRandom(), seededRandom(), seededRandom(), seededRandom(), seededRandom()];
  let seed = Math.floor((r[0] ?? 0.37) * 2 ** 31) ^ Math.floor((r[3] ?? 0.11) * 2 ** 20);
  const rnd = () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  const pick = (a) => a[Math.floor(rnd() * a.length)];

  let tpl;
  if (isPlayer) tpl = templates.find((t) => t.role === "player") ?? templates.find((t) => t.gender === "male") ?? templates[0];
  else {
    const crowd = templates.filter((t) => !t.role);
    const women = crowd.filter((t) => t.gender === "female"),
      men = crowd.filter((t) => t.gender !== "female");
    const pool = women.length && (rnd() < T.femaleShare || !men.length) ? women : men.length ? men : crowd;
    tpl = pick(pool);
  }
  const clips = tpl.clips ?? clipSets[tpl.clipSet];

  const root = createGroup(parent);
  const pivot = new THREE.Group();
  pivot.rotation.y = Math.PI; // models face +Z, the game's "forward" is -Z
  root.add(pivot);
  const model = cloneSkinned(tpl.scene);
  const baseHeight = tpl.height ?? (tpl.gender === "female" ? T.heightFemale : T.heightMale);
  const scale = (baseHeight * (isPlayer ? 1 : 0.95 + (r[4] ?? 0.5) * 0.1)) / tpl.modelHeight;
  model.scale.setScalar(scale);
  const strideScale = (scale * (tpl.unitScale ?? 1)) / T.referenceScale;
  pivot.add(model);

  let material = null;
  const shoeMeshes = [];
  if (tpl.textured) {
    model.traverse((o) => {
      if (o.isSkinnedMesh && /shoes/i.test(o.material?.name ?? "")) shoeMeshes.push(o);
    });
  } else {
    const colors = { skin: pick(SKINS), hair: pick(HAIRS), shirt: pick(SHIRTS), pants: pick(PANTS), shoes: pick(SHOES), inner: pick(SHIRTS) };
    if (isPlayer) Object.assign(colors, { skin: look.skin ?? colors.skin, shirt: look.shirt ?? colors.shirt, pants: look.pants ?? colors.pants });
    material = makeMaterial(colors);
    model.traverse((o) => {
      if (o.isSkinnedMesh) o.material = material;
    });
  }
  Ct(createGroup(root), 0, 0, 1.28, 1.17, 0.045); // soft contact shadow like the old walker

  const mixer = new THREE.AnimationMixer(model);
  const act = {};
  for (const name of ["Idle", "Walk", "Run"]) {
    act[name] = mixer.clipAction(clips[name]);
    act[name].play();
    act[name].setEffectiveWeight(name === "Idle" ? 1 : 0);
  }
  let cycle = rnd(); // 0..1 position inside the walk / run cycle
  let idleClock = rnd() * 4;
  let smoothSpeed = 0;
  let last = performance.now() / 1000;

  function setPace(speed) {
    const now = performance.now() / 1000;
    const dt = Math.min(0.1, Math.max(0, now - last));
    last = now;
    smoothSpeed += (speed - smoothSpeed) * Math.min(1, dt * 12);
    const s = Math.abs(smoothSpeed);
    const moving = smooth(T.walkFrom, T.walkFull, s);
    const runW = smooth(T.runFrom, T.runFull, s) * moving;
    const walkW = moving - runW;
    const idleW = 1 - moving;
    const stride = (T.walkCycleLength + (T.runCycleLength - T.walkCycleLength) * (runW / Math.max(moving, 1e-3))) * strideScale;
    cycle = (((cycle + (smoothSpeed * dt) / stride) % 1) + 1) % 1;
    idleClock += dt;
    act.Idle.time = idleClock % act.Idle.getClip().duration;
    act.Walk.time = cycle * act.Walk.getClip().duration;
    act.Run.time = cycle * act.Run.getClip().duration;
    act.Idle.setEffectiveWeight(idleW);
    act.Walk.setEffectiveWeight(walkW);
    act.Run.setEffectiveWeight(runW);
    mixer.update(0);
  }
  setPace(0);

  return {
    root,
    shoes: [],
    feet: [],
    textured: !!tpl.textured,
    barefoot: (b) => {
      material?.userData.setBarefoot(b);
      for (const m of shoeMeshes) m.visible = !b;
    },
    setPace,
    // legacy entry point used by the procedural walker's callers
    animate: (_phase, amp = 1) => setPace(1.3 * amp),
  };
}

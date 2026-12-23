// Headless check of the character system with the real GLB files (no WebGL here, so no pixels):
// loads the player + 6 NPC models, builds a crowd, drives the animation and verifies size, facing,
// skinning and the shader patch.
import assert from "node:assert/strict";
import fs from "node:fs";
const mk = () => new Proxy(function () {}, { get: (t, k) => (k === Symbol.toPrimitive ? () => 0 : k === "then" ? undefined : k === "length" ? 0 : k === Symbol.iterator ? function* () {} : mk()), set: () => true, apply: () => mk(), construct: () => mk(), has: () => true });
Object.assign(globalThis, { document: { createElement: mk, createElementNS: mk, getElementById: mk, querySelector: mk, querySelectorAll: () => [], body: mk(), documentElement: mk(), addEventListener() {}, head: mk(), fonts: mk() }, innerWidth: 1280, innerHeight: 720, devicePixelRatio: 1, addEventListener() {}, localStorage: { getItem: () => null, setItem() {} }, location: { search: "" }, requestAnimationFrame: () => 0, AudioContext: function () { return mk(); }, Image: function () { return mk(); } });
globalThis.window = globalThis;
Object.defineProperty(globalThis, "navigator", { value: { userAgent: "", maxTouchPoints: 0, hardwareConcurrency: 4 }, configurable: true });
const THREE = await import("three");
const { GLTFLoader } = await import("three/examples/jsm/loaders/GLTFLoader.js");
const { MeshoptDecoder } = await import("three/examples/jsm/libs/meshopt_decoder.module.js");
const { NodeIO } = await import("@gltf-transform/core");
const { ALL_EXTENSIONS } = await import("@gltf-transform/extensions");
const { MeshoptDecoder: GtDecoder } = await import("meshoptimizer");
const { addTemplate, pruneTemplates, createCharacterWalker, charactersReady, CHARACTER_TUNING } = await import("../src/characters/characters.js");

await GtDecoder.ready;
const io = new NodeIO().registerExtensions(ALL_EXTENSIONS).registerDependencies({ "meshopt.decoder": GtDecoder });
for (const meta of CHARACTER_TUNING.models) {
  assert.ok(fs.existsSync("public/" + meta.file), "model file exists: " + meta.file);
  // textures cannot be decoded without a browser, so strip them (geometry, rig and clips are what we test)
  const doc = await io.read("public/" + meta.file);
  doc.getRoot().listTextures().forEach((t) => t.dispose());
  doc.getRoot().listExtensionsUsed().filter((e) => /meshopt|webp/i.test(e.extensionName)).forEach((e) => e.dispose());
  const glb = await io.writeBinary(doc);
  const gltf = await new Promise((res, rej) => new GLTFLoader().setMeshoptDecoder(MeshoptDecoder).parse(glb.buffer.slice(glb.byteOffset, glb.byteOffset + glb.byteLength), "", res, rej));
  addTemplate(gltf, meta);
}
pruneTemplates();
assert.ok(charactersReady(), "templates registered");

const parent = new THREE.Group();
const crowd = Array.from({ length: 80 }, () => createCharacterWalker(parent, false));
const player = createCharacterWalker(parent, true, {});
parent.updateMatrixWorld(true);
assert.ok(player.textured, "player uses the textured realistic model");

// size + facing
const heightOf = (c) => { const b = new THREE.Box3().setFromObject(c.root); return b.max.y - b.min.y; };
const hp = heightOf(player);
assert.ok(hp > 1.65 && hp < 1.9, "player is human sized: " + hp);
const toesForward = (c) => { let foot, toe; c.root.traverse((o) => { if (o.name === "FootL") foot = o; if (o.name === "FootL_end") toe = o; }); return toe.getWorldPosition(new THREE.Vector3()).z < foot.getWorldPosition(new THREE.Vector3()).z - 0.02; };
assert.ok(toesForward(player), "player faces -Z (game forward)");
assert.ok(crowd.every(toesForward), "every NPC faces -Z");

// men and women both appear, women a bit shorter
const kinds = crowd.map((c) => { let g = "male"; c.root.traverse((o) => { if (o.isSkinnedMesh && o.geometry.getAttribute("region")) g = o.geometry.getAttribute("position").count < 14600 ? "female?" : "male"; }); return g; });
const heights = crowd.map(heightOf);
assert.ok(Math.min(...heights) > 1.45 && Math.max(...heights) < 1.95, "NPC heights plausible " + Math.min(...heights).toFixed(2) + "-" + Math.max(...heights).toFixed(2));
const tall = heights.filter((h) => h > 1.68).length, short = heights.filter((h) => h < 1.62).length;
assert.ok(tall > 10 && short > 5, `both men (${tall}) and women (${short}) are present`);

// animation changes the pose and blends by speed
const pose = (c) => { const v = []; c.root.traverse((o) => { if (o.isBone && /Thigh|UpperLeg|Foot|UpperArm/.test(o.name)) v.push(o.quaternion.x, o.quaternion.y, o.quaternion.z); }); return v; };
const dist = (a, b) => a.reduce((s, x, i) => s + Math.abs(x - b[i]), 0);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
player.setPace(0); await sleep(30); player.setPace(0); const idle = pose(player);
const poses = [];
for (const sp of [1.8, 1.8, 1.8, 4, 4, 4]) { player.setPace(sp); await sleep(70); poses.push(pose(player)); }
assert.ok(dist(idle, poses[2]) > 0.05, "walking differs from idle");
assert.ok(dist(poses[0], poses[2]) > 0.01, "walk cycle advances over time");
for (let i = 0; i < 30; i++) for (const c of crowd) c.setPace(1.0 + (i % 5) * 0.1);

// skinned vertices stay finite and inside a human-sized box while animating (no exploded rig)
for (const c of [player, ...crowd.slice(0, 12)]) {
  c.setPace(1.8); await sleep(20); c.setPace(1.8); parent.updateMatrixWorld(true);
  c.root.traverse((o) => {
    if (!o.isSkinnedMesh) return; o.skeleton.update();
    const n = o.geometry.getAttribute("position").count, v = new THREE.Vector3();
    for (let i = 0; i < n; i += 37) { o.getVertexPosition(i, v); v.applyMatrix4(o.matrixWorld); assert.ok(Number.isFinite(v.x + v.y + v.z) && v.y > -0.15 && v.y < 2.3 && Math.abs(v.x) < 1.3 && Math.abs(v.z) < 1.3, "vertex in range " + v.toArray().map((x) => x.toFixed(2))); }
  });
}

// shader patch applies to the real three.js vertex shader (NPC material)
let mat; crowd[0].root.traverse((o) => { if (o.isSkinnedMesh) mat = o.material; });
const sh = { uniforms: {}, vertexShader: THREE.ShaderLib.physical.vertexShader };
mat.onBeforeCompile(sh);
assert.ok(sh.vertexShader.includes("uRegion[int(region + 0.5)]") && sh.vertexShader.includes("attribute float region;"), "region shader patch inserted");
assert.equal(sh.uniforms.uRegion.value.length, 12);
// barefoot toggle: NPC shoe colour becomes skin, player shoes are hidden
const before = sh.uniforms.uRegion.value[5].toArray().join(); crowd[0].barefoot(true); assert.notEqual(before, sh.uniforms.uRegion.value[5].toArray().join());
let shoesHidden = 0; player.barefoot(true); player.root.traverse((o) => { if (o.isSkinnedMesh && /shoes/i.test(o.material?.name ?? "") && !o.visible) shoesHidden++; });
assert.ok(shoesHidden >= 1, "player shoes hidden when barefoot");
// outfit variety
const looks = new Set(); for (const c of crowd) c.root.traverse((o) => { if (o.isSkinnedMesh) { const s = { uniforms: {}, vertexShader: THREE.ShaderLib.physical.vertexShader }; o.material.onBeforeCompile(s); looks.add(s.uniforms.uRegion.value.map((v) => v.toArray().join()).join("|")); } });
assert.ok(looks.size > 60, "crowd has varied outfits: " + looks.size);
console.log("CHARACTER TESTS PASSED  player", hp.toFixed(2), "m, NPC heights", Math.min(...heights).toFixed(2) + "-" + Math.max(...heights).toFixed(2), "m, distinct looks", looks.size, "of 80");
process.exit(0);

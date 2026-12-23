// Rigs the static, textured player.glb onto the Quaternius skeleton so it can use Idle / Walk / Run.
//  1. the Quaternius mesh + skeleton are mapped into the player's proportions (scale 1.96/4.84, arms shortened, z aligned)
//  2. every player vertex copies the skin weights of its nearest mapped Quaternius vertices
//  3. the skeleton, its animations (translation deltas scaled) and the new skin are written next to the player meshes
// Usage: node tools/rig-player.mjs <player.glb> <quaternius-male.glb> <out.glb> [qa-out.glb]
import { NodeIO } from "@gltf-transform/core";
import { ALL_EXTENSIONS } from "@gltf-transform/extensions";
import { weld, resample, dedup, prune, textureCompress, meshopt } from "@gltf-transform/functions";
import { MeshoptEncoder } from "meshoptimizer";
import sharp from "sharp";
import * as THREE from "three";

const [, , playerFile, qFile, outFile, qaFile] = process.argv;
await MeshoptEncoder.ready;
const io = new NodeIO().registerExtensions(ALL_EXTENSIONS).registerDependencies({ "meshopt.encoder": MeshoptEncoder });
const P = await io.read(playerFile);
const Q = await io.read(qFile);

// ---------- Quaternius data ----------
const qRoot = Q.getRoot();
const qSkin = qRoot.listSkins()[0];
const qJoints = qSkin.listJoints();
const qJointIndex = new Map(qJoints.map((j, i) => [j, i]));
const qMesh = qRoot.listMeshes()[0];
const pushAll = (dst, src) => { for (let i = 0; i < src.length; i++) dst.push(src[i]); };
const qPos = [], qJ = [], qW = [];
for (const prim of qMesh.listPrimitives()) {
  pushAll(qPos, prim.getAttribute("POSITION").getArray());
  pushAll(qJ, prim.getAttribute("JOINTS_0").getArray());
  pushAll(qW, prim.getAttribute("WEIGHTS_0").getArray());
}
const nQ = qPos.length / 3;

// ---------- mapping Quaternius space -> player space ----------
const HP = 1.96, HQ = 4.84, S = HP / HQ;
const SHOULDER_Q = 0.467, TIP_Q = 2.594, TIP_P = 0.95;
const xmap = (x) => {
  const a = Math.abs(x), sh = SHOULDER_Q * S;
  const m = a <= SHOULDER_Q ? a * S : sh + ((a - SHOULDER_Q) * (TIP_P - sh)) / (TIP_Q - SHOULDER_Q);
  return Math.sign(x) * m;
};
// z alignment: compare body-centre z by height in both models
const slabs = (pts, yScale, xLimit, slab) => {
  const acc = new Map();
  for (let i = 0; i < pts.length; i += 3) {
    if (Math.abs(pts[i]) > xLimit) continue;
    const k = Math.floor((pts[i + 1] * yScale) / slab);
    const a = acc.get(k) ?? [0, 0]; a[0] += pts[i + 2]; a[1]++; acc.set(k, a);
  }
  return acc;
};
const pAll = [];
for (const m of P.getRoot().listMeshes()) {
  const n = m.getName?.() ?? "";
  for (const prim of m.listPrimitives()) {
    const mat = prim.getMaterial().getName();
    if (/Eyelash|Eyeball|Teeth/.test(mat)) continue;
    pushAll(pAll, prim.getAttribute("POSITION").getArray());
  }
}
const slab = 0.12;
const cQ = slabs(qPos, S, 0.5, slab), cP = slabs(pAll, 1, 0.2, slab);
const dzAt = (y) => {
  const k = Math.floor(y / slab);
  const get = (m, kk) => { const a = m.get(kk); return a ? a[0] / a[1] : undefined; };
  for (let d = 0; d < 6; d++) for (const kk of [k - d, k + d]) { const a = get(cP, kk), b = get(cQ, kk); if (a !== undefined && b !== undefined) return Math.max(-0.07, Math.min(0.07, a - S * b)); }
  return 0;
};
const dzTable = []; for (let y = 0; y <= HP + 0.01; y += 0.02) dzTable.push(dzAt(y));
const dz = (y) => dzTable[Math.max(0, Math.min(dzTable.length - 1, Math.round(y / 0.02)))];
const map = (x, y, z) => { const yy = y * S; return [xmap(x), yy, z * S + dz(yy)]; };

// ---------- weight transfer ----------
const mq = new Float32Array(nQ * 3);
for (let i = 0; i < nQ; i++) { const [x, y, z] = map(qPos[i * 3], qPos[i * 3 + 1], qPos[i * 3 + 2]); mq.set([x, y, z], i * 3); }
const CELL = 0.05, grid = new Map();
const key = (cx, cy, cz) => cx * 73856093 ^ cy * 19349663 ^ cz * 83492791;
for (let i = 0; i < nQ; i++) { const k = key(Math.floor(mq[i * 3] / CELL), Math.floor(mq[i * 3 + 1] / CELL), Math.floor(mq[i * 3 + 2] / CELL)); (grid.get(k) ?? grid.set(k, []).get(k)).push(i); }
const headIndex = qJoints.findIndex((j) => j.getName() === "Head");
function skinFor(x, y, z) {
  const cx = Math.floor(x / CELL), cy = Math.floor(y / CELL), cz = Math.floor(z / CELL);
  let cand = [];
  for (let r = 1; r <= 6 && cand.length < 4; r++) {
    cand = [];
    for (let a = -r; a <= r; a++) for (let b = -r; b <= r; b++) for (let c = -r; c <= r; c++) {
      const l = grid.get(key(cx + a, cy + b, cz + c)); if (!l) continue;
      for (const i of l) { const dx = mq[i * 3] - x, dy = mq[i * 3 + 1] - y, dzz = mq[i * 3 + 2] - z; cand.push([dx * dx + dy * dy + dzz * dzz, i]); }
    }
  }
  cand.sort((a, b) => a[0] - b[0]);
  const acc = new Map();
  for (const [d2, i] of cand.slice(0, 4)) {
    const w = 1 / (d2 + 1e-5);
    for (let k = 0; k < 4; k++) { const ww = qW[i * 4 + k]; if (ww > 0) acc.set(qJ[i * 4 + k], (acc.get(qJ[i * 4 + k]) ?? 0) + w * ww); }
  }
  const top = [...acc.entries()].sort((a, b) => b[1] - a[1]).slice(0, 4);
  const sum = top.reduce((s, t) => s + t[1], 0);
  const j = [0, 0, 0, 0], w = [0, 0, 0, 0];
  top.forEach(([ji, wi], k) => { j[k] = ji; w[k] = wi / sum; });
  return [j, w];
}

// ---------- skeleton in the player's proportions ----------
const nodeInfo = new Map(); // old node -> {oldWorldPos, oldWorldQuat, parent}
const armature = qRoot.listScenes()[0].listChildren().find((n) => n.getName() === "HumanArmature");
const skeletonRoots = armature.listChildren().filter((c) => !c.getMesh());
function walk(node, parent, pPos, pQuat) {
  const lq = new THREE.Quaternion(...node.getRotation()), lt = new THREE.Vector3(...node.getTranslation());
  const wq = pQuat.clone().multiply(lq);
  const wp = pPos.clone().add(lt.clone().applyQuaternion(pQuat));
  nodeInfo.set(node, { wp, wq, parent, oldLocalT: lt });
  for (const c of node.listChildren()) walk(c, node, wp, wq);
}
for (const r of skeletonRoots) walk(r, null, new THREE.Vector3(), new THREE.Quaternion());
const newNodes = new Map();
const newWorld = new Map();
const out = P.getRoot();
const scene = out.listScenes()[0];
const newArmature = P.createNode("HumanArmature");
scene.addChild(newArmature);
function build(node, parentNew, parentWP, parentWQ) {
  const info = nodeInfo.get(node);
  const [mx, my, mz] = map(info.wp.x, info.wp.y, info.wp.z);
  const nwp = new THREE.Vector3(mx, my, mz);
  const localT = nwp.clone().sub(parentWP).applyQuaternion(parentWQ.clone().invert());
  const n = P.createNode(node.getName()).setTranslation(localT.toArray()).setRotation(node.getRotation()).setScale(node.getScale());
  parentNew.addChild(n);
  newNodes.set(node, n);
  info.newLocalT = localT;
  const wm = new THREE.Matrix4().compose(nwp, info.wq, new THREE.Vector3(1, 1, 1));
  newWorld.set(node, wm);
  for (const c of node.listChildren()) build(c, n, nwp, info.wq);
}
for (const r of skeletonRoots) build(r, newArmature, new THREE.Vector3(), new THREE.Quaternion());

// ---------- skin + weights on the player meshes ----------
const buffer = out.listBuffers()[0];
const skin = P.createSkin("Armature");
qJoints.forEach((j) => skin.addJoint(newNodes.get(j)));
skin.setSkeleton(newNodes.get(skeletonRoots[0]));
const ibm = new Float32Array(qJoints.length * 16);
qJoints.forEach((j, i) => ibm.set(newWorld.get(j).clone().invert().elements, i * 16));
skin.setInverseBindMatrices(P.createAccessor().setType("MAT4").setArray(ibm).setBuffer(buffer));

const RIGID = /Eyelash|Eyeball|Teeth/;
let verts = 0;
scene.traverse((n) => {
  const m = n.getMesh(); if (!m) return;
  for (const prim of m.listPrimitives()) {
    const pos = prim.getAttribute("POSITION"), cnt = pos.getCount();
    const J = new Uint16Array(cnt * 4), W = new Float32Array(cnt * 4);
    const rigid = RIGID.test(prim.getMaterial().getName());
    const cache = new Map();
    for (let i = 0; i < cnt; i++) {
      const x = pos.getArray()[i * 3], y = pos.getArray()[i * 3 + 1], z = pos.getArray()[i * 3 + 2];
      if (rigid) { J[i * 4] = headIndex; W[i * 4] = 1; continue; }
      const k = x + "," + y + "," + z;
      let r = cache.get(k); if (!r) { r = skinFor(x, y, z); cache.set(k, r); }
      J.set(r[0], i * 4); W.set(r[1], i * 4);
    }
    prim.setAttribute("JOINTS_0", P.createAccessor().setType("VEC4").setArray(J).setBuffer(buffer));
    prim.setAttribute("WEIGHTS_0", P.createAccessor().setType("VEC4").setArray(W).setBuffer(buffer));
    verts += cnt;
  }
  n.setSkin(skin);
});
console.log("skinned vertices:", verts);

// ---------- animations ----------
const WANT = { _Idle: "Idle", _Walk: "Walk", _Run: "Run" };
for (const a of qRoot.listAnimations()) {
  const key = Object.keys(WANT).find((k) => a.getName().endsWith(k)); if (!key) continue;
  const anim = P.createAnimation(WANT[key]);
  for (const ch of a.listChannels()) {
    const target = newNodes.get(ch.getTargetNode()); if (!target) continue;
    const sIn = ch.getSampler();
    const input = P.createAccessor().setType("SCALAR").setArray(new Float32Array(sIn.getInput().getArray())).setBuffer(buffer);
    let arr = new Float32Array(sIn.getOutput().getArray());
    const path = ch.getTargetPath();
    if (path === "translation") {
      const info = nodeInfo.get(ch.getTargetNode());
      for (let i = 0; i < arr.length; i += 3) {
        const d = new THREE.Vector3(arr[i], arr[i + 1], arr[i + 2]).sub(info.oldLocalT).multiplyScalar(S);
        arr[i] = info.newLocalT.x + d.x; arr[i + 1] = info.newLocalT.y + d.y; arr[i + 2] = info.newLocalT.z + d.z;
      }
    }
    const output = P.createAccessor().setType(sIn.getOutput().getType()).setArray(arr).setBuffer(buffer);
    const sampler = P.createAnimationSampler().setInput(input).setOutput(output).setInterpolation(sIn.getInterpolation());
    anim.addSampler(sampler).addChannel(P.createAnimationChannel().setTargetNode(target).setTargetPath(path).setSampler(sampler));
  }
}

// ---------- materials ----------
for (const m of out.listMaterials()) {
  const n = m.getName();
  m.setMetallicFactor(0).setRoughnessFactor(/Eyeball/.test(n) ? 0.15 : /shoes/.test(n) ? 0.6 : /Teeth/.test(n) ? 0.35 : 0.8);
}

// optional QA export: same rig, flat colours instead of textures, no compression
if (qaFile) {
  const saved = new Map();
  const tint = { AvatarBody: [0.78, 0.52, 0.36], AvatarHead: [0.78, 0.52, 0.36], outfit_top: [0.18, 0.32, 0.55], outfit_bottom: [0.1, 0.12, 0.2], outfit_shoes: [0.08, 0.08, 0.08], AvatarLeftEyeball: [0.9, 0.9, 0.9], AvatarRightEyeball: [0.9, 0.9, 0.9], AvatarTeethLower: [0.9, 0.9, 0.85], AvatarTeethUpper: [0.9, 0.9, 0.85], AvatarEyelashes: [0.02, 0.02, 0.02] };
  for (const m of out.listMaterials()) { saved.set(m, [m.getBaseColorTexture(), m.getNormalTexture(), m.getBaseColorFactor()]); m.setBaseColorTexture(null).setNormalTexture(null).setBaseColorFactor([...(tint[m.getName()] ?? [0.5, 0.5, 0.5]), 1]); }
  await io.write(qaFile, P);
  for (const [m, [b, nrm, f]] of saved) m.setBaseColorTexture(b).setNormalTexture(nrm).setBaseColorFactor(f);
}

// textures: face + body colour stay 1024 px, everything else 512 px (keeps GPU memory low)
for (const m of out.listMaterials()) {
  const hd = /AvatarHead|AvatarBody/.test(m.getName());
  for (const t of [m.getBaseColorTexture(), m.getNormalTexture()]) if (t) { const tag = hd && t === m.getBaseColorTexture() ? "hd" : "sd"; t.setName(tag + "-" + m.getName()).setURI(tag + "-" + m.getName() + (t === m.getBaseColorTexture() ? "-base" : "-normal") + ".png"); }
}
await P.transform(
  weld(), resample(), dedup(), prune(),
  textureCompress({ encoder: sharp, targetFormat: "webp", resize: [1024, 1024], quality: 82, pattern: /^hd-/ }),
  textureCompress({ encoder: sharp, targetFormat: "webp", resize: [512, 512], quality: 80, pattern: /^sd-/ }),
  meshopt({ encoder: MeshoptEncoder, level: "high" }),
);
await io.write(outFile, P);
const tris = out.listMeshes().reduce((s, m) => s + m.listPrimitives().reduce((t, p) => t + p.getIndices().getCount() / 3, 0), 0);
console.log(outFile, "triangles:", tris, "meshes:", out.listMeshes().length, "anims:", out.listAnimations().map((a) => a.getName()).join(","));

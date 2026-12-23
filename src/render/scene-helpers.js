/**
 * render/scene-helpers
 * Scene/root group, mesh helper functions (addBox, addSphere...), materials, glow sprites, palette.
 * Auto-split from the production bundle; identifiers marked in docs/NAMING.md were renamed from minified names.
 */
import * as THREE from "three";
import { Nf, pI, yI } from "./shader-patches.js";
import { mergeGeometries } from "./geometry-utils.js";
export var MATH_PI = Math.PI;
export var TAU = 2 * MATH_PI;
export var vec3 = (...o) => new THREE.Vector3(...o);
var wI = 155;
export var seededRandom = () => (wI = (Math.imul(1664525, wI) + 1013904223) >>> 0) / 4294967296;
export var pickRandom = (o) => o[Math.floor(seededRandom() * o.length)];
export var campusScene = new THREE.Scene();
export var campusGroup = new THREE.Group();
campusScene.scale.x = -1;
campusScene.add(campusGroup);
export function createGroup(o, e = 0, t = 0, i = 0, n = 0) {
  let s = new THREE.Group();
  return (s.position.set(e, t, i), (s.rotation.y = n), o.add(s), s);
}
export function createCanvasTexture(o, e, t) {
  let i = document.createElement("canvas");
  ((i.width = o), (i.height = e), t(i.getContext("2d"), o, e));
  let n = new THREE.CanvasTexture(i);
  return (
    (n.colorSpace = THREE.SRGBColorSpace),
    (n.anisotropy = 8),
    (n.wrapS = n.wrapT = THREE.RepeatWrapping),
    n
  );
}
export var createMaterial = (o, e = {}) =>
  new THREE.MeshStandardMaterial({
    color: o,
    roughness: 0.89,
    ...e,
  });
var yh = new Map();
function G1(o) {
  return o.isMaterial ? o : (yh.has(o) || yh.set(o, createMaterial(o)), yh.get(o));
}
var b1 = new THREE.BoxGeometry();
var Q1 = new THREE.SphereGeometry(1, 12, 9);
var C1 = new THREE.DodecahedronGeometry(1);
var H1 = new THREE.IcosahedronGeometry(1);
var z1 = new THREE.PlaneGeometry();
var $f = new Map();
export function addMesh(o, e, t, i = 0, n = 0, s = 0) {
  let r = new THREE.Mesh(e, G1(t));
  return (r.position.set(i, n, s), o.add(r), (r.castShadow = r.receiveShadow = !0), r);
}
export function addBox(o, e, t, i, n, s, r, a) {
  let m = addMesh(o, b1, e, t, i, n);
  return (m.scale.set(s, r, a), m);
}
export function addSphere(o, e, t, i, n, s, r = s, a = s, m = 0) {
  let u = addMesh(o, m === 1 ? C1 : m === 2 ? H1 : Q1, e, t, i, n);
  return (u.scale.set(s, r, a), u);
}
export function addCylinder(o, e, t, i, n, s, r, a, m = 12) {
  let u = [s / r, m].join("_");
  $f.has(u) || $f.set(u, new THREE.CylinderGeometry(s / r, 1, 1, m));
  let c = addMesh(o, $f.get(u), e, t, i, n);
  return (c.scale.set(r, a, r), c);
}
export function addBeam(o, e, t, i, n, s = n, r = 8) {
  let a = vec3(...t),
    m = vec3(...i).sub(a);
  a.addScaledVector(m, 0.5);
  let u = addCylinder(o, e, ...a.toArray(), s, n, m.length(), r);
  return (u.quaternion.setFromUnitVectors(vec3(0, 1, 0), m.normalize()), u);
}
export function addPlane(o, e, t, i, n, s, r, a = 0) {
  let m = addMesh(o, z1, e, t, i, n);
  return ((m.rotation.y = a), m.scale.set(s, r, 1), (m.castShadow = !1), m);
}
export function addGroundPlane(o, e, t, i, n, s, r, a = 0) {
  let m = addPlane(o, e, t, i, n, s, r);
  return ((m.rotation.order = "YXZ"), m.rotation.set(-MATH_PI / 2, a, 0), m);
}
export function ct(o, e, t, i, n, s, r, a = "#162e56", m = "#fff9e9", u = 0) {
  let c = createCanvasTexture(768, Math.max(56, Math.round((768 * r) / s)), (l, f, h) => {
    (l.translate(f, 0),
      l.scale(-1, 1),
      (l.fillStyle = a),
      l.fillRect(0, 0, f, h),
      (l.fillStyle = m),
      (l.textAlign = "center"),
      (l.textBaseline = "middle"),
      (l.font =
        "bold " +
        Math.round(
          Math.min(h * 0.63, (f * 1.62) / (e.match(/[ء-ي]/) ? e.length * 0.59 : e.length)),
        ) +
        "px Arial"),
      l.fillText(e, f / 2, h * 0.52, f * 0.93));
  });
  return addPlane(
    o,
    createMaterial(16777215, {
      map: c,
      emissiveMap: c,
      emissive: 6316128,
    }),
    t,
    i,
    n,
    s,
    r,
    u,
  );
}
export function Vh(o) {
  return createCanvasTexture(128, 128, (e) => {
    let t = e.createRadialGradient(64, 64, 0, 64, 64, 64);
    (t.addColorStop(0, o),
      t.addColorStop(1, "transparent"),
      (e.fillStyle = t),
      e.fillRect(0, 0, 128, 128));
  });
}
var A1 = new THREE.MeshBasicMaterial({
  map: Vh("rgba(32,23,30,0.66)"),
  transparent: !0,
  depthWrite: !1,
});
export function Ct(o, e, t, i, n, s = 0.072) {
  return addGroundPlane(o, A1, e, s, t, i, n);
}
export function mergeStaticMeshes(o) {
  let e = new Map(),
    t = createMaterial(16777215, {
      vertexColors: !0,
    });
  (o === campusGroup && pI(t), o.updateWorldMatrix(!0, !0));
  let i = o.matrixWorld.clone().invert();
  (o.traverse((n) => {
    if (!n.isMesh) return;
    let s = n.material,
      r = yh.get(s.color?.getHex()) === s,
      a = (r ? "paint" : s.uuid) + n.castShadow;
    e.has(a) ||
      e.set(a, {
        mat: r ? t : s,
        cast: n.castShadow,
        arr: [],
      });
    let m = n.geometry.index ? n.geometry.toNonIndexed() : n.geometry.clone();
    if ((m.applyMatrix4(new THREE.Matrix4().multiplyMatrices(i, n.matrixWorld)), r)) {
      let u = new Float32Array(m.attributes.position.count * 3);
      for (let c = 0; c < u.length; c += 3) s.color.toArray(u, c);
      m.setAttribute("color", new THREE.BufferAttribute(u, 3));
    }
    (m.attributes.uv ||
      m.setAttribute(
        "uv",
        new THREE.Float32BufferAttribute(new Float32Array(m.attributes.position.count * 2), 2),
      ),
      e.get(a).arr.push(m));
  }),
    o.clear());
  for (let { mat: n, cast: s, arr: r } of e.values()) {
    let a = mergeGeometries(r),
      m = addMesh(o, a, n);
    ((m.castShadow = s), (m.receiveShadow = !n.isMeshBasicMaterial), r.forEach((u) => u.dispose()));
  }
  return o;
}
export var Ls = Vh("#ffdfa0");
export var Xf = new THREE.SpriteMaterial({
  map: Ls,
  depthWrite: !1,
  transparent: !0,
  blending: THREE.AdditiveBlending,
});
export var Rh = [];
var Jf = createCanvasTexture(256, 256, (o) => {
  let e = o.createRadialGradient(128, 128, 0, 128, 128, 128);
  (e.addColorStop(0, "rgba(255,214,150,1)"),
    e.addColorStop(0.18, "rgba(255,200,130,.72)"),
    e.addColorStop(0.45, "rgba(255,184,112,.28)"),
    e.addColorStop(0.75, "rgba(255,170,100,.08)"),
    e.addColorStop(1, "rgba(255,160,90,0)"),
    (o.fillStyle = e),
    o.fillRect(0, 0, 256, 256));
});
Jf.wrapS = Jf.wrapT = THREE.ClampToEdgeWrapping;
export var Mm = new THREE.MeshBasicMaterial({
  map: Jf,
  blending: THREE.AdditiveBlending,
  transparent: !0,
  depthWrite: !1,
  opacity: 0,
  fog: !0,
});
export function on(o, e, t, i = 4) {
  e > 4.3 && e < 12
    ? addGroundPlane(campusGroup, Mm, o, 0.084, t, 8 + e * 0.9, 8 + e * 0.9)
    : e >= 12 && addGroundPlane(campusGroup, Mm, o, 0.086, t, 30, 30);
  let n = new THREE.Sprite(Xf);
  (n.position.set(o, e, t), n.scale.setScalar(i), campusScene.add(n), Rh.push(n));
}
export var qt = createMaterial(16773829, {
  emissive: 16761961,
});
export var Jt = createMaterial(2511964, {
  metalness: 0.12,
  roughness: 0.3,
  emissive: 16760162,
});
export var Xt = createMaterial(1455170, {
  metalness: 0.12,
  roughness: 0.25,
});
yI(qt);
Nf(Jt, !0);
Nf(Xt, !1);
export var Ar = 15387551;
export var li = 16769716;
export var Wo = 16772041;
export var gn = 6570035;
export var wh = 1193307;
export var Ae = 2504259;
export var It = 16775659;
export var _h = 2778180;

/**
 * world/props
 * Lanes, trees, flags and small props (auto-labelled, verify).
 * Auto-split from the production bundle; identifiers marked in docs/NAMING.md were renamed from minified names.
 */
import * as THREE from "three";
import { $o, Lh, VEHICLE_ROADS, WALKWAYS, roadSegmentDistance } from "../data/campus-layout.js";
import { addCollider } from "../sim/ground-and-collision.js";
import { hI } from "../render/procedural-textures.js";
import { Ef } from "../render/shader-patches.js";
import {
  Ae,
  Ct,
  It,
  MATH_PI,
  TAU,
  Wo,
  addBeam,
  addBox,
  addCylinder,
  addGroundPlane,
  addMesh,
  addSphere,
  campusGroup,
  campusScene,
  createCanvasTexture,
  createGroup,
  createMaterial,
  li,
  on,
  pickRandom,
  qt,
  seededRandom,
  vec3,
} from "../render/scene-helpers.js";
import { Ds, Fo } from "./decor-and-characters.js";
import { $h, OV, SV, n5, tk } from "./happiness-center.js";
export function UV(o, e) {
  let [t, i] = n5(o, Fo, 0.032 + e * 4e-4),
    n = o[4],
    s = Math.floor(i),
    r = (a, m) =>
      vec3(a, 0, m)
        .applyAxisAngle(vec3(0, 1, 0), t.rotation.y)
        .add(t.position);
  for (let a of [-1, 1]) {
    let m = -1;
    for (let u = 0; u <= s; u++) {
      let c = u + 0.5 - i / 2,
        l = r(a * n * 0.5, c),
        f = r(a * (n * 0.5 + 1.1), c);
      if (!(u === s || Lh(l.x, l.z, e) || Lh(f.x, f.z, e)))
        (addBox(t, u % 2 ? 3815732 : 13081932, a * (n * 0.5 + 0.06), 0.09, c, 0.17, 0.18, 0.985),
          m < 0 && (m = u),
          u % 3 === 0 &&
            (addBox(
              t,
              7828074,
              a * (n * 0.5 + 1.02),
              $o + 0.001,
              c,
              1.72,
              0.004,
              0.022,
            ).castShadow = !1));
      else if (m >= 0) {
        let x = u - m,
          M = m + x / 2 - i / 2;
        (addBox(t, Ds, a * (n * 0.5 + 1.05), $o / 2, M, 1.82, $o, x),
          addBox(t, tk, a * (n * 0.5 + 2), $o / 2 + 0.006, M, 0.13, $o + 0.012, x),
          addGroundPlane(t, SV, a * (n * 0.5 - 0.2), 0.0345 + e * 4e-4, M, 0.36, x));
        for (let k of [-1, 1]) {
          let d = addBox(
            t,
            Ds,
            a * (n * 0.5 + 1.05),
            $o / 2 - 0.03,
            M + k * (x / 2 + 0.42),
            1.9,
            0.06,
            0.92,
          );
          d.rotation.x = k * 0.15;
        }
        for (let k = m + 7; k < u - 3; k += 19) {
          addBox(t, 2829356, a * (n * 0.5 - 0.2), 0.037 + e * 4e-4, k - i / 2, 0.26, 0.01, 0.44);
          for (let d = -3; d <= 3; d++)
            addBox(
              t,
              6974574,
              a * (n * 0.5 - 0.2),
              0.042 + e * 4e-4,
              k - i / 2 + d * 0.06,
              0.24,
              0.006,
              0.026,
            );
        }
        m = -1;
      }
    }
  }
  if (!(n < 7 || e === 0))
    for (let a = 2 - i / 2; a < i / 2 - 1; a += 5) {
      let m = r(0, a);
      VEHICLE_ROADS.some((u, c) => c !== e && roadSegmentDistance(m.x, m.z, u) < 1.5) ||
        addGroundPlane(t, 14210246, 0, 0.0525, a, 0.12, 2.4);
    }
}
export function YV(o, e) {
  let [t, i, n, s, r] = o,
    a = Math.hypot(t - n, i - s),
    m = createGroup(campusGroup, (t + n) / 2, 0, (i + s) / 2, Math.atan2(n - t, s - i));
  for (let u of [-1, 1]) {
    let c = -1;
    for (let l = 0; l <= Math.floor(a); l++) {
      let f = vec3(u * (r * 0.5), 0, l + 0.5 - a / 2)
        .applyAxisAngle(vec3(0, 1, 0), m.rotation.y)
        .add(m.position);
      if (!(
        l === Math.floor(a) ||
        VEHICLE_ROADS.some((x) => roadSegmentDistance(f.x, f.z, x) < 2.2) ||
        WALKWAYS.some((x, M) => M !== e && roadSegmentDistance(f.x, f.z, x) < 0.25) ||
        (Math.abs(f.x - 28) < 5 && f.z > -41 && f.z < 77)
      ))
        c < 0 && (c = l);
      else if (c >= 0) {
        let x = l - c;
        (x > 1 && addBox(m, tk, u * (r * 0.5), 0.045, c + x / 2 - a / 2, 0.12, 0.09, x), (c = -1));
      }
    }
  }
}
export var o5 = [3433012, 7902019, 4942645, 9872974, 3626796, 7374407];
var Lf = createCanvasTexture(512, 512, (o) => {
  let e = 84,
    t = () => (e = Math.imul(48271, e) >>> 0) / 4294967296;
  for (let i = 0; i < 82; i++) {
    let n = i * 2.3999,
      s = 60 + 155 * t(),
      r = 256 + s * Math.sin(n),
      a = 253 + s * Math.cos(n);
    ((o.strokeStyle = "#57462b"),
      (o.lineWidth = 1.8),
      o.beginPath(),
      o.moveTo(258, 296),
      o.lineTo(r, a),
      o.stroke());
    for (let m = 0; m < 31; m++) {
      let u = t() * 6.28,
        c = t() * 45,
        l = 13 + t() * 21;
      (o.save(),
        o.translate(r + Math.cos(u) * c, a + Math.sin(u) * c),
        o.rotate(u),
        (o.fillStyle = [
          "#718044",
          "#354a26",
          "#375027",
          "#a7b966",
          "#728940",
          "#556c2b",
          "#48652a",
        ][Math.floor(t() * 7)]),
        o.beginPath(),
        o.moveTo(-3, 0),
        o.bezierCurveTo(l * 0.35, -l * 0.39, l * 0.54, -l * 0.31, l, 0),
        o.quadraticCurveTo(0.59 * l, 0.56 * l, -3, 0),
        o.fill(),
        (o.strokeStyle = "#e6ecac77"),
        (o.lineWidth = 0.9),
        o.beginPath(),
        o.moveTo(0, 0),
        o.lineTo(l * 0.82, 0),
        o.stroke(),
        o.restore());
    }
  }
});
Lf.wrapS = Lf.wrapT = THREE.ClampToEdgeWrapping;
export var s5 = [15202524, 11849912, 16776143].map((o) =>
  Ef(
    createMaterial(o, {
      map: Lf,
      alphaTest: 0.45,
      side: THREE.DoubleSide,
      roughness: 0.93,
    }),
    0.11,
  ),
);
export var ik = new THREE.PlaneGeometry(1, 1, 3, 3);
var e5 = ik.attributes.normal;
for (let o = 0; o < e5.count; o++) {
  let e = vec3((o % 4) - 1.5, 2.3 - Math.floor(o / 4), 0.63).normalize();
  e5.setXYZ(o, e.x, e.y, e.z);
}
export function ym(o, e, t, i, n, s = 5) {
  for (let r = 0; r < s; r++) {
    let a = addMesh(
      o,
      ik,
      pickRandom(s5),
      e + (seededRandom() - 0.5) * n * 0.42,
      t + (seededRandom() - 0.5) * n * 0.36,
      i + (seededRandom() - 0.5) * n * 0.42,
    );
    (a.rotation.set(
      (seededRandom() - 0.5) * 1.37,
      r * 2.4 + seededRandom() * 0.43,
      seededRandom() * 0.8 - 0.4,
      "YXZ",
    ),
      a.scale.set(n * (0.93 + 0.24 * seededRandom()), n * (0.81 + seededRandom() * 0.37), 1));
  }
}
export function ao(o, e, t = 7) {
  let i = createGroup(campusGroup, o, 0, e);
  addCylinder(i, 6048060, 0, t * 0.29, 0, 0.137, 0.276, t * 0.58, 10);
  for (let n = 0; n < 11; n++) {
    let s = n * 2.4,
      r = n ? t * (0.13 + seededRandom() * 0.19) : 0,
      a = r * Math.cos(s),
      m = r * Math.sin(s),
      u = t * (n ? 0.55 + seededRandom() * 0.36 : 0.92);
    (addBeam(i, 5522229, [0, t * 0.28, 0], [a, u, m], 0.115, 0.036, 7),
      addBeam(
        i,
        6901303,
        [a * 0.68, u * 0.79, m * 0.68],
        [a * 0.67, u + 0.7, m * 0.61],
        0.06,
        0.022,
        6,
      ),
      ym(i, a, u, m, t * (0.37 + seededRandom() * 0.19), 5));
  }
  (Ct(i, 0, 0, t * 1.26, t * 1.41), addCollider(o, e, 0.6, 0.6, t * 0.52));
}
var WV = [3304248, 4490296, 6000958, 7706680, 2712386].map((o) =>
  Ef(
    createMaterial(o, {
      side: THREE.DoubleSide,
    }),
    0.3,
  ),
);
export function pm(o, e, t = 6) {
  let i = createGroup(campusGroup, o, 0, e, seededRandom() * TAU);
  (addCollider(o, e, 0.56, 0.56, t), addCylinder(i, 7494720, 0, t / 2, 0, 0.2, 0.29, t, 10));
  for (let n = 0; n < t; n += 0.43)
    addCylinder(
      i,
      n < 0.6 ? 14931127 : 5850673,
      0,
      n + 0.1,
      0,
      0.33 - n * 0.016,
      0.28 - n * 0.016,
      0.19,
      9,
    );
  for (let n = 0; n < 24; n++) {
    let s = n * 2.4,
      r = t + (n % 3) * 0.19,
      a = t * (0.46 + seededRandom() * 0.32),
      m = 0.21 + 0.474 * (n % 3) + 0.23 * seededRandom(),
      u = createGroup(i, 0, r, 0, s),
      c = (x, M = 0) => [
        x * a,
        a * (m * x - 0.968 * x * x) - Math.abs(M) * 0.73,
        M + 0.15 * Math.sin(x * 4),
      ],
      l = [],
      f = (...x) => l.push(...x.flat());
    for (let x = 0; x < 29; x++) {
      let M = x / 29,
        k = (x + 1) / 29,
        d = 0.018 * a * (1 - M * 0.84);
      f(c(M, d), c(M, -d), c(k, d), c(k, d), c(M, -d), c(k, -d));
      for (let K of [-1, 1]) {
        let I = (0.033 + Math.sin(MATH_PI * k) * 0.113) * a * K * (0.86 + 0.34 * seededRandom());
        f(c(M), c(k), c(M + 0.071, I), c(M), c(M + 0.071, I), c(M + 0.05, I * 0.92));
      }
    }
    let h = new THREE.BufferGeometry();
    (h.setAttribute("position", new THREE.Float32BufferAttribute(l, 3)),
      h.computeVertexNormals(),
      addMesh(u, h, WV[((n % 3) + Math.floor(seededRandom() * 2)) % 5]));
  }
  Ct(i, 0, 0, 4, 4);
}
export function ta(o, e, t, i) {
  addBox(campusGroup, 3623208, o, 0.291, e, t * 0.79, 0.55, i * 0.79);
  let n = Math.min(18, Math.ceil(Math.max(t, i)));
  for (let s = 0; s < n; s++) {
    let r = (s + 0.5) / n - 0.5;
    ym(campusGroup, o + (t > 1 ? t * r : 0), 0.52, e + (i > 1 ? i * r : 0), 1.29, 5);
  }
  Ct(campusGroup, o, e, t + 1, i + 1);
}
export function t5(o, e, t) {
  let i = createGroup(campusGroup, o, 0, e);
  (addBox(i, li, 0, 0.19, 0, t, 0.34, 1.07), addBox(i, $h, 0, 0.36, 0, t - 0.12, 0.04, 0.95));
  for (let n = 0; n < Math.ceil(t * 4); n++) {
    let s = (seededRandom() - 0.5) * (t - 0.32),
      r = (seededRandom() - 0.5) * 0.67;
    (addSphere(i, pickRandom(o5), s, 0.5, r, 0.33, 0.25, 0.27, 2),
      addSphere(
        i,
        pickRandom([16672090, 15610453, 16758560, 16775089, 15421563]),
        s,
        0.71 + seededRandom() * 0.11,
        r,
        0.155,
        0.14,
        0.155,
        2,
      ));
  }
  addCollider(o, e, t, 1.06, 0.76);
}
export function qh(o, e, t = 0) {
  let i = createGroup(campusGroup, o, 0, e, t);
  for (let n = 0; n < 4; n++) addBox(i, 12281912, 0, 0.49, n * 0.14 - 0.21, 2.26, 0.08, 0.118);
  for (let n = 0; n < 3; n++) addBox(i, 11492658, 0, 0.71 + n * 0.145, 0.27, 2.26, 0.12, 0.077);
  for (let n of [-1, 1])
    (addBox(i, Ae, n * 0.88, 0.55, 0.27, 0.076, 1, 0.077),
      addBox(i, Ae, n * 0.88, 0.23, -0.2, 0.076, 0.48, 0.077),
      addBox(i, Ae, n * 0.88, 0.43, 0.03, 0.102, 0.08, 0.62));
  (Ct(i, 0, 0, 3, 1.55), addCollider(o, e, t === 0 ? 2.2 : 0.6, t === 0 ? 0.6 : 2.2, 1.1));
}
export function gm(o, e, t = 5.3) {
  (addCylinder(campusGroup, Ae, o, t / 2, e, 0.062, 0.107, t, 8),
    addCylinder(campusGroup, Ae, o, 0.43, e, 0.14, 0.23, 0.82, 8),
    addCylinder(campusGroup, Ae, o, t - 0.38, e, 0.24, 0.1, 0.18, 8),
    addCylinder(campusGroup, qt, o, t, e, 0.29, 0.201, 0.62, 8),
    addCylinder(campusGroup, Ae, o, t + 0.43, e, 0.05, 0.44, 0.29, 8),
    on(o, t, e, 4.6),
    addCollider(o, e, 0.23, 0.23, t));
}
var r5 = [];
export function FV(o, e, t) {
  let i = createGroup(campusGroup, o, 0, e);
  (addCylinder(i, 13945270, 0, 3.73, 0, 0.039, 0.065, 7.46),
    addSphere(i, OV, 0, 7.52, 0, 0.105),
    addCylinder(i, Wo, 0, 0.18, 0, 0.28, 0.41, 0.35));
  let n = createCanvasTexture(288, 192, (a, m, u) => {
      (a.translate(m, 0), a.scale(-1, 1));
      let c = (h, x = 0, M = 0, k = m, d = u) => {
          ((a.fillStyle = h), a.fillRect(x, M, k, d));
        },
        l = (h, x, M, k) => {
          ((a.fillStyle = h), a.beginPath(), a.arc(x, M, k, 0, TAU), a.fill());
        },
        f = (h, x, M) => {
          a.beginPath();
          for (let k = 0; k < 10; k++)
            a.lineTo(
              h + Math.sin((k * MATH_PI) / 5) * M * (k % 2 ? 0.38 : 1),
              x - Math.cos((k * MATH_PI) / 5) * M * (k % 2 ? 0.38 : 1),
            );
          ((a.fillStyle = "#fff"), a.fill());
        };
      (c("#ffffff"),
        t === 0 &&
          (c("#00633e", 63), l("#fff", 172, 98, 57), l("#00633e", 190, 87, 52), f(201, 75, 20)),
        t === 1 &&
          (c("#e42230"), l("#fff", 119, 96, 52), l("#e42230", 134, 96, 42), f(179, 96, 21)),
        t === 2 &&
          (c("#0c3565"),
          (a.font = "bold 74px Georgia"),
          (a.fillStyle = "#fff"),
          a.fillText("UMT", 47, 120)),
        t === 3 && (c("#148040", 0, 0, m, 64), c("#121620", 0, 128), c("#e32631", 0, 0, 68)),
        t === 4 && (c("#006859"), l("#eb2542", 127, 92, 57)),
        t === 5 && (c("#16499d", 0, 0, 96), c("#ec3a32", 192)),
        t === 6 && (c("#ef3424"), f(62, 53, 25)),
        t === 7 && l("#cf1536", 144, 96, 53));
    }),
    s = new THREE.PlaneGeometry(2.16, 1.34, 24, 12);
  s.translate(1.08, 0, 0);
  let r = addMesh(
    campusScene,
    s,
    createMaterial(It, {
      map: n,
      alphaTest: 0.48,
      side: THREE.DoubleSide,
    }),
    o,
    6.69,
    e,
  );
  (r5.push({
    f: r,
    tex: n,
    torn: hI(n, Math.abs(o * 113) | 0),
  }),
    addCollider(o, e, 0.43, 0.43));
}
export function nk(o) {
  let e = campusScene.userData.outbreak;
  for (let { f: t, tex: i, torn: n } of r5) {
    let s = t.geometry.attributes.position,
      r = t.geometry.attributes.uv;
    t.material.map = e ? n : i;
    for (let a = 0; a < s.count; a++) {
      let m = s.getX(a),
        u = (r.getY(a) - 0.5) * 1.34,
        c = m * 4 - o * (e ? 4.9 : 3) + t.position.x,
        l = e ? 0.08 * m * Math.sin(c * 2.2 + u * 11) : 0;
      (s.setZ(a, 0.17 * m * Math.sin(c + 0.7 * u) + l),
        s.setY(a, u - (e ? 0.29 : 0.076) * m + 0.05 * m * Math.sin(m * 2 + o * 2) + l * 0.52));
    }
    ((s.needsUpdate = !0), t.geometry.computeVertexNormals());
  }
}
export function NV() {
  addGroundPlane(campusGroup, 13152377, -1, 0.012, 26, 20.5, 3.1);
  for (let o of [-1, 1]) {
    addGroundPlane(campusGroup, It, -1 + o * 8.9, 0.018, 26, 0.064, 3);
    for (let t = -1; t <= 1; t++)
      addCylinder(campusGroup, li, -1 + o * 9.62, 0.38, 26 + t * 0.14, 0.028, 0.028, 0.74, 6);
    let e = createGroup(campusGroup, -30 + o * 46, 0, 17, (o * MATH_PI) / 2);
    for (let t of [-1, 1])
      (addBeam(e, It, [t * 2, 0, 0], [t * 2, 2.1, 0], 0.047),
        addBeam(e, It, [t * 2, 2.1, 0], [t * 2, 0, 1.2], 0.04));
    addBeam(e, It, [-2, 2.1, 0], [2, 2.1, 0], 0.05);
    for (let t = -8; t <= 8; t++)
      addBeam(e, It, [t * 0.25, 0, 1.2], [t * 0.25, 2.1, 0], 0.01, 0.01, 4);
    for (let t = 1; t <= 6; t++)
      addBeam(e, It, [-2, 0.3 * t, 1.2 - 0.17 * t], [2, 0.3 * t, 1.2 - 0.17 * t], 0.01, 0.01, 4);
  }
  for (let [o, e] of [
    [-73, -36],
    [-88, 61],
    [22, 62],
    [22, -36],
  ]) {
    addCylinder(campusGroup, Ae, o, 9, e, 0.107, 0.21, 18);
    for (let t = 0; t < 2; t++)
      for (let i = -1; i <= 1; i++)
        (addBox(campusGroup, Ae, o + i * 0.7, 17.6 + t * 0.64, e, 0.66, 0.62, 0.36),
          addBox(campusGroup, qt, o + i * 0.7, 17.6 + t * 0.64, e, 0.56, 0.56, 0.39));
    (on(o, 18, e, 7), addCollider(o, e, 0.44, 0.44, 18));
  }
}

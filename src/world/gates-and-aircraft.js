/**
 * world/gates-and-aircraft
 * Gates, arcades and the Zero Point aircraft.
 * Auto-split from the production bundle; identifiers marked in docs/NAMING.md were renamed from minified names.
 */
import * as THREE from "three";
import { addCollider } from "../sim/ground-and-collision.js";
import {
  Ae,
  Ct,
  It,
  MATH_PI,
  TAU,
  Wo,
  Xt,
  addBeam,
  addBox,
  addCylinder,
  addGroundPlane,
  addMesh,
  addPlane,
  addSphere,
  campusGroup,
  createCanvasTexture,
  createGroup,
  createMaterial,
  ct,
  li,
  on,
  pickRandom,
  qt,
  seededRandom,
} from "../render/scene-helpers.js";
import { Dr, Fh, Wh, mV, uV } from "./jamia-masjid.js";
function QI(o, e, t, i, n = !0) {
  let s = createGroup(campusGroup, o, 0, e, i);
  (addBox(s, Fh, 0, 1.36, 0, t, 2.72, 0.36),
    addBox(s, 15261133, 0, 2.76, 0, t + 0.12, 0.15, 0.56),
    addBox(s, 7364943, 0, 0.17, 0, t, 0.34, 0.45));
  let r = Math.round(t / 3.55);
  for (let a = 0; a < r; a++) {
    let m = t * ((a + 0.5) / r - 0.5);
    (addBox(s, 12101004, m, 1.21, 0.193, 0.57, 1.29, 0.075),
      addSphere(s, 12101004, m, 1.85, 0.195, 0.286, 0.38, 0.045),
      addBox(s, 7956566, m, 1.24, 0.227, 0.48, 1.23, 0.065),
      addSphere(s, 7956566, m, 1.84, 0.211, 0.239, 0.332, 0.049),
      addBox(s, 13153945, m - t / (2 * r), 1.34, 0, 0.22, 2.71, 0.5));
    let u = o + m * Math.cos(i),
      c = e - m * Math.sin(i);
    addCollider(u, c, 0.51 + (Math.abs(Math.cos(i)) * t) / r, t / r + 0.06, 2.85);
  }
  if (n) {
    for (let a = 0; a <= r; a++) addBox(s, Ae, t * (a / r - 0.5), 4.18, 0, 0.079, 3.1, 0.113);
    (addBox(s, mV, 0, 4.46, 0, t, 2.77, 0.158),
      ct(s, "UMT", t * 0.39, 4.51, 0.108, t * 0.154, 1.78, "#183673"),
      ct(
        s,
        "University of Management and Technology",
        -t * 0.079,
        4.49,
        0.107,
        t * 0.73,
        1.71,
        "#183673",
      ),
      addBox(s, 13410899, 0, 3.155, 0.104, t, 0.049, 0.07));
  }
}
function cV(o, e) {
  let t = createGroup(campusGroup, o, 0, e, MATH_PI / 2);
  (addBox(t, Wh, 0, 0.207, 0, 1.4, 0.38, 0.63),
    addBox(t, Wh, 0, 0.67, 0, 1.31, 0.59, 0.26),
    addBox(t, Wh, 0, 1.15, 0, 1.26, 0.105, 0.22));
  for (let i of [-0.591, 0, 0.591]) addBox(t, Wh, i, 1, 0, 0.09, 0.28, 0.226);
  for (let i of [-0.442, 0, 0.442])
    (addBox(t, 16769452, i, 0.808, 0, 0.265, 0.054, 0.277),
      addSphere(t, 7221801, i, 0.463, 0, 0.059, 0.059, 0.143));
  for (let i of [-0.51, 0.51]) addBox(t, 15292481, i, 0.23, 0, 0.17, 0.44, 0.735);
  addCollider(o, e, 0.63, 1.37, 1.21);
}
function CI(o, e, t) {
  let i = createGroup(campusGroup, o, 0, e, MATH_PI / 2),
    n = t ? 2.38 : 2.13;
  for (let s of [-1, 1]) {
    (addBox(i, Fh, s * (n + 0.61), 1.43, 0, 1.23, 2.86, 1.03),
      addCollider(o, e - s * (n + 0.61), 1.03, 1.23, 2.86));
    for (let r of [-1.89, 1.33]) addBox(i, Dr, s * n, 1.39, r, 0.15, 2.78, 0.15);
    for (let r = 0; r < 15; r++) addBox(i, Dr, s * n, 1.33, 1.28 - r * 0.226, 0.06, 2.66, 0.064);
    for (let r = 0; r <= 10; r++) addBox(i, Dr, s * n, 0.16 + r * 0.234, -0.29, 0.089, 0.073, 3.43);
    for (let r = 0; r < 6; r++) addBox(i, Dr, s * (n - 0.15 * r), 1.265, 0.77, 0.068, 2.53, 0.066);
    for (let r of [0.11, 0.66, 1.24, 1.77, 2.46])
      addBox(i, Dr, s * (n - 0.37), r, 0.79, 0.89, 0.091, 0.083);
    (addCollider(o + 0.8, e - s * (n - 0.37), 0.16, 0.84, 2.6),
      addBox(i, 12568012, s * (n - 0.86), 0.56, 0.46, 0.19, 1.12, 0.58),
      addBox(i, Ae, s * (n - 0.86), 1.15, 0.48, 0.2, 0.126, 0.52),
      addBox(i, qt, s * (n - 0.86), 1.159, 0.752, 0.15, 0.048, 0.028));
  }
  (addBox(i, uV, 0, 2.98, -0.35, 2 * n + 2.77, 0.38, 4.72),
    addBox(i, 4216443, 0, 3.19, -0.35, 2 * n + 2.81, 0.06, 4.77),
    addBox(i, qt, 0, 2.763, 0.06, 2.53, 0.039, 0.153),
    addBox(i, Dr, 0, 2.58, 0.76, 2 * n, 0.225, 0.16),
    ct(i, t ? "BOYS GATE" : "GIRLS GATE", 0, 2.97, 2.03, 3.54, 0.375, "#152f60"),
    ct(
      i,
      t ? "NORTH GATE 1" : "NORTH GATE 2",
      0,
      2.97,
      -2.734,
      3.5,
      0.364,
      "#152f60",
      "#fff",
      MATH_PI,
    ),
    ct(i, t ? "MALE STUDENTS" : "FEMALE STUDENTS", n + 0.57, 1.83, 0.562, 1.11, 0.54, "#183789"),
    Ct(i, 0, 0, 8, 7));
}
export function buildMainGate() {
  let o = createGroup(campusGroup, 103, 0, 82, MATH_PI / 2),
    e = createMaterial(16645882, {
      metalness: 0.035,
      roughness: 0.49,
      emissive: 1513236,
    });
  e.userData.enamel = !0;
  for (let i of [-1, 1]) {
    (addBox(o, 14734784, i * 5.18, 1.52, 0, 0.65, 3.04, 0.91),
      addBox(o, It, i * 5.18, 3.07, 0, 0.79, 0.16, 1.05),
      addBox(o, Ae, i * 5.18, 3.23, 0, 0.41, 0.19, 0.42),
      addBox(o, qt, i * 5.18, 3.225, 0.219, 0.357, 0.129, 0.024),
      addCollider(103, 82 - i * 5.18, 0.92, 0.69, 3.32));
    let n = createGroup(o, i * 4.86, 0, 0, i * 0.966),
      s = (r, a, m, u, c, l) => addBox(n, e, -i * r, a, m, u, c, l);
    s(2.41, 1.12, 0, 4.82, 2.08, 0.105);
    for (let r = 0; r <= 32; r++) {
      let a = 0.15 * r;
      (s(a, 1.13, 0, 0.046, 2.047, 0.172),
        r % 2 === 0 &&
          (s(a, 2.52, 0, 0.033, 0.82, 0.047),
          addCylinder(n, e, -i * a, 2.967, 0, 0.004, 0.049, 0.159, 5)),
        r % 2 === 0 &&
          addCollider(
            103 + Math.sin(0.966) * a,
            82 - i * (4.86 - Math.cos(0.966) * a),
            0.39,
            0.39,
            3.05,
          ));
    }
    for (let r of [0.147, 2.15, 2.722]) s(2.41, r, 0, 4.91, 0.076, 0.206);
    (s(0.04, 1.46, 0, 0.129, 2.91, 0.184), s(4.78, 1.47, 0, 0.129, 2.91, 0.176));
    for (let r = 0; r < 9; r++)
      addBox(o, r % 2 ? 2565929 : 15577395, i * 4.11, 0.116, -1 - r * 0.65, 0.5, 0.227, 0.652);
    addBox(o, 12796722, i * 3.95, 0.54, -1.29, 0.5, 1.08, 0.42);
    for (let r = 0; r < 11; r++)
      addBeam(
        o,
        r % 2 ? It : 12203046,
        [i * (3.95 - r * 0.139), 1.04 + r * 0.392, -1.29],
        [i * (3.95 - (r + 1) * 0.139), 1.04 + (r + 1) * 0.392, -1.29],
        0.068,
      );
    for (let r = 0; r < 3; r++) {
      let a = i * (4.49 + r * 0.51);
      (addBox(o, r % 2 ? 2434593 : 15840063, a, 0.544, 3.41, 0.523, 1.086, 0.39),
        addBox(o, r % 2 ? 2434593 : 15840063, a, 0.132, 3.41, 0.523, 0.264, 0.717));
    }
  }
  let t = createGroup(o, 6.99, 0, 0);
  (addBox(t, 14141102, 0, 1.455, 0, 3.13, 2.91, 3.28),
    addCollider(103, 75.01, 3.28, 3.13, 2.91),
    addBox(t, 15393230, 0, 2.93, 0, 3.36, 0.19, 3.56));
  for (let i of [0, -MATH_PI / 2, MATH_PI]) {
    let n = createGroup(t, 0, 0, 0, i);
    (addBox(n, Ae, 0, 1.62, 1.655, 1.91, 1.49, 0.1),
      addBox(n, Xt, 0, 1.62, 1.714, 1.79, 1.37, 0.049),
      addBox(n, 10720638, 0, 0.872, 1.78, 2.06, 0.12, 0.51),
      addBox(n, 13090226, 0, 1.62, 1.755, 0.076, 1.48, 0.067));
  }
  (ct(t, "NOTICE", 0.55, 1.84, 1.766, 0.611, 0.35, "#e4e3dc", "#182536"),
    ct(t, "UMT", -1.257, 1.813, 1.678, 0.53, 0.69, "#1d3977"),
    addBox(o, Fh, 9.014, 1.41, 0, 1.29, 2.82, 0.5),
    addBox(o, Fh, -6.26, 1.41, 0, 1.81, 2.82, 0.5));
  for (let i = -6; i <= 6; i++) addGroundPlane(o, 15394519, i * 0.55, 0.079, 5.26, 0.305, 2.66);
  for (let i of [8.78, 11.32, 13.56]) {
    let n = createGroup(o, i, 0, 4.66);
    (addCylinder(n, 13977906, 0, 0.526, 0, 0.102, 0.181, 1.04),
      addCylinder(n, 16760149, 0, 0.693, 0, 0.137, 0.151, 0.18),
      addBox(n, 12075818, 0, 0.079, 0, 0.413, 0.155, 0.412));
  }
  (Ct(o, 7, 0, 7, 6), CI(103, 69.9, !1), CI(95, -48, !0), QI(103, 135, 92, MATH_PI / 2, !0));
  for (let [i, n] of [
    [45, 43],
    [1, 45],
    [-34, 19],
    [-81, 58],
  ])
    QI(100 + i * 0.1, i, n, MATH_PI / 2 + 0.0997, Math.abs(i) > 23);
  for (let i of [58, 62, 66, 70, 74, 90, 94, 98, 102, 106, 110, -34, -39, -43, -53, -58])
    cV(Math.min(114, 104.56 + 0.11 * i), i);
  for (let i = 0; i < 4; i++)
    addBeam(
      campusGroup,
      Ae,
      [106, 7.99 + i * 0.311, 112],
      [104, 7.73 + i * 0.311, 54],
      0.014,
      0.014,
      4,
    );
}
var Hf = 13752021;
var Eh = 11911102;
var er = 7832202;
var hV = 2369072;
var ea = 2370098;
var Nh = 1069885;
var AI = createMaterial(Hf, {
  roughness: 0.53,
  metalness: 0.14,
  side: THREE.DoubleSide,
});
var lV = createMaterial(4603449, {
  metalness: 0.28,
  roughness: 0.16,
});
var zf = createMaterial(16777215, {
  map: createCanvasTexture(256, 256, (o, e, t) => {
    ((o.fillStyle = "#36522b"), o.fillRect(0, 0, e, t));
    let i = 2308,
      n = () => (i = Math.imul(i, 16807) >>> 0) / 4294967296;
    for (let s = 0; s < 8900; s++)
      ((o.fillStyle = ["#293d1c", "#4a6429", "#92a24c", "#637c38", "#3b5620", "#b1ba6e"][
        Math.floor(6 * n())
      ]),
        o.beginPath(),
        o.ellipse(e * n(), t * n(), 0.8 + n() * 2, 2 + n() * 4, MATH_PI * n(), 0, TAU),
        o.fill());
  }),
});
function xV(o, e, t) {
  let i = [],
    n = [];
  for (let [a, m, u, c = 0] of e)
    for (let l = 0; l < 48; l++) {
      let f = (TAU * l) / 48;
      i.push(Math.sin(f) * m, c + u * Math.cos(f), a);
    }
  for (let a = 0; a < e.length - 1; a++)
    for (let m = 0; m < 48; m++) {
      let u = 48 * a + m,
        c = 48 * a + ((m + 1) % 48);
      n.push(u, u + 48, c, c, u + 48, c + 48);
    }
  let r = new THREE.BufferGeometry();
  (r.setAttribute("position", new THREE.Float32BufferAttribute(i, 3)),
    r.setIndex(n),
    r.computeVertexNormals(),
    addMesh(o, r, t));
}
function Cf(o, e, t, i = !1) {
  let n = [],
    s = [],
    r = 20;
  for (let [m, u, c, l, f] of t)
    for (let h = 0; h < r; h++) {
      let x = (h * TAU) / r,
        M = 0.5 - 0.5 * Math.cos(x),
        k = f * Math.sin(x) * (1.34 - M * 0.87);
      n.push(...(i ? [k, m, c + (l - c) * M] : [e * m, u + k, c + (l - c) * M]));
    }
  for (let m = 0; m < t.length - 1; m++)
    for (let u = 0; u < r; u++) {
      let c = r * m + u,
        l = r * m + ((u + 1) % r);
      s.push(c, l, l + r, c, l + r, c + r);
    }
  let a = new THREE.BufferGeometry();
  (a.setAttribute("position", new THREE.Float32BufferAttribute(n, 3)),
    a.setIndex(e < 0 || i ? s.reverse() : s),
    a.computeVertexNormals(),
    addMesh(o, a, AI));
}
function zI(o, e, t, i, n) {
  let s = e === 0 ? 1 : Math.sign(e);
  (addBeam(o, er, [e * 0.79, i + 1.39, t - 0.15], [e - 0.12 * s, i, t], 0.086),
    addBeam(o, Ae, [e * 0.63, i + 1.09, t - 0.54], [e - 0.13 * s, i + 0.24, t], 0.044),
    addBeam(o, ea, [e - 0.175 * s, i, t], [e + 0.09 * s, i, t], 0.077));
  let r = createGroup(o, e, i, t);
  addMesh(r, new THREE.TorusGeometry(n * 0.72, n * 0.28, 10, 32), hV).rotation.y = MATH_PI / 2;
  for (let [a, m, u] of [
    [0.55, 0.53, er],
    [0.42, 0.57, Ae],
    [0.26, 0.63, Eh],
    [0.11, 0.7, ea],
  ])
    addCylinder(r, u, 0, 0, 0, n * a, n * a, n * m, 18).rotation.z = MATH_PI / 2;
  for (let a = 0; a < 7; a++)
    addSphere(
      r,
      10396577,
      s * n * 0.306,
      Math.sin((a * TAU) / 7) * n * 0.33,
      Math.cos((a * TAU) / 7) * n * 0.33,
      0.022,
      0.022,
      0.022,
      2,
    );
}
function buildAircraft(o) {
  let e = createGroup(o, 0, 3.64, 0);
  ((e.rotation.x = -0.195),
    xV(
      e,
      [
        [-5.96, 0.51, 0.49, 0.14],
        [-5.7, 0.56, 0.53, 0.13],
        [-4.61, 0.64, 0.61, 0.1],
        [-2.42, 0.785, 0.75, 0.025],
        [0.16, 0.874, 0.889],
        [2.38, 0.85, 0.854, 0.02],
        [4.46, 0.75, 0.784, 0.025],
        [5.34, 0.716, 0.716, 0.01],
        [5.57, 0.685, 0.67, 0.014],
        [5.645, 0.631, 0.62, 0.014],
        [5.628, 0.571, 0.57, 0.012],
        [5.5, 0.548, 0.556, 0.012],
        [4.79, 0.497, 0.516, 0.012],
      ],
      AI,
    ));
  let t = createGroup(e, 0, 0.01, 5.59);
  ((addCylinder(t, 1053726, 0, 0, -0.79, 0.509, 0.51, 0.04, 42).rotation.x = MATH_PI / 2),
    addSphere(t, Eh, 0, 0, -0.36, 0.071, 0.572, 0.369),
    addBox(t, er, 0, 0, -0.52, 0.109, 1.04, 0.56));
  for (let i of [-5.96, -5.66, -4.66, 4.64, 5.41]) {
    let n = addMesh(
      e,
      new THREE.TorusGeometry(
        i < 0 ? (i === -5.96 ? 0.518 : i === -5.66 ? 0.572 : 0.65) : i > 5 ? 0.712 : 0.76,
        0.012,
        5,
        40,
      ),
      er,
      0,
      i < 0 ? 0.13 : 0.02,
      i,
    );
    n.scale.y = i === 4.64 ? 1.038 : 1;
  }
  ((addCylinder(e, ea, 0, 0.14, -5.955, 0.5, 0.5, 0.03, 36).rotation.x = MATH_PI / 2),
    addSphere(e, Eh, 0, 0.735, 1.51, 0.575, 0.501, 2.24),
    addSphere(e, lV, 0, 0.794, 1.63, 0.523, 0.517, 1.86));
  for (let i of [0.52, 1.56, 2.78]) {
    let n = Math.sqrt(1 - ((i - 1.63) / 1.86) ** 2),
      s = addMesh(
        e,
        new THREE.TorusGeometry(0.525 * n, 0.042, 8, 24, MATH_PI),
        i === 1.56 ? ea : Hf,
        0,
        0.79,
        i,
      );
    s.rotation.x = -0.12;
  }
  for (let i of [-1, 1]) {
    (addBeam(e, Hf, [i * 0.46, 0.875, 0.12], [i * 0.46, 0.858, 3.1], 0.054),
      Cf(e, i, [
        [0.49, -0.014, 2.26, -1.81, 0.204],
        [1.7, -0.082, 1.16, -2.13, 0.172],
        [3.9, -0.21, -0.7, -2.99, 0.094],
        [4.94, -0.292, -1.57, -3.26, 0.053],
        [5.13, -0.3, -1.87, -3.16, 0.013],
        [5.17, -0.306, -2.1, -2.99, 0.002],
      ]),
      Cf(e, i, [
        [0.01, 1.14, -4.35, -5.91, 0.086],
        [2.04, 1.09, -5.71, -6.42, 0.034],
        [2.17, 1.09, -5.94, -6.36, 0.001],
      ]));
    for (let r of [1.56, 2.42, 3.44])
      addBeam(
        e,
        er,
        [i * r, 0.124 - 0.053 * r, 2.62 - r * 0.864],
        [i * r, 0.122 - 0.053 * r, -1.26 - r * 0.38],
        0.017,
      );
    addBeam(e, er, [i * 2.21, -0.057, -1.85], [i * 4.84, -0.24, -2.92], 0.01);
    for (let r of [-1, 1]) {
      let a = createGroup(e, i * 3.94, -0.224 + 0.093 * r, -1.74);
      ((a.rotation.z = -i * 0.048),
        addCylinder(a, Nh, 0, 0, 0, 0.442, 0.442, 0.026, 30),
        addCylinder(a, It, 0, 0.016 * r, 0, 0.291, 0.291, 0.016, 30));
    }
    ((addCylinder(e, Nh, 0.744 * i, 0.14, -2.76, 0.354, 0.354, 0.054, 32).rotation.z = MATH_PI / 2),
      (addCylinder(e, It, 0.775 * i, 0.14, -2.76, 0.223, 0.223, 0.018, 32).rotation.z =
        MATH_PI / 2),
      (addBox(e, Eh, i * 1.61, -0.59, 0.34, 0.083, 0.91, 0.73).rotation.z = i * 0.18),
      addBox(e, ea, i * 1.96, -0.215, 0.23, 1.09, 0.13, 0.78),
      zI(e, 2.07 * i, 0.21, -1.68, 0.413));
    let n = createCanvasTexture(512, 180, (r, a, m) => {
        (r.translate(a, 0),
          r.scale(-1, 1),
          (r.fillStyle = "#1a2128"),
          (r.font = "900 150px Arial"),
          (r.textAlign = "center"),
          r.fillText("1203", a * 0.5, 145),
          r.clearRect(0, 83, a, 5));
      }),
      s = addPlane(
        e,
        createMaterial(16777215, {
          map: n,
          alphaTest: 0.42,
        }),
        i * 0.782,
        0.131,
        4.054,
        1.12,
        0.423,
        (i * MATH_PI) / 2,
      );
    ((s.rotation.order = "YXZ"),
      (s.rotation.y -= i * 0.078),
      (s.rotation.x = -0.14),
      addSphere(e, ea, i * 0.685, 0.31, 4.93, 0.052, 0.048, 0.051),
      addBeam(e, Ae, [i * 0.52, 0.53, 2.33], [i * 1.26, 0.86, 2.41], 0.024, 0.006));
  }
  (Cf(
    e,
    1,
    [
      [0.37, 0, -2.69, -5.82, 0.105],
      [1.56, 0, -4.08, -6.12, 0.086],
      [2.67, 0, -5.06, -6.14, 0.057],
      [2.76, 0, -5.21, -6.12, 0.004],
    ],
    !0,
  ),
    addBox(e, Nh, 0, 2.28, -5.45, 0.152, 0.45, 0.68));
  for (let i of [-1, 1])
    (addSphere(e, It, i * 0.082, 2.27, -5.46, 0.009, 0.158, 0.158),
      addSphere(e, Nh, i * 0.094, 2.32, -5.41, 0.008, 0.148, 0.148));
  (zI(e, 0, 4.05, -1.57, 0.258),
    (addBox(e, er, 0.167, -0.84, 4.73, 0.058, 0.278, 1.29).rotation.x = -0.022));
  for (let i of [-1, 1])
    (addCylinder(o, 14670795, 2.07 * i, 0.823, 0.532, 0.404, 0.435, 1.646, 24),
      addCylinder(o, 11906718, 2.07 * i, 1.63, 0.532, 0.437, 0.435, 0.084, 24),
      addCylinder(o, 12366499, 2.07 * i, 0.084, 0.532, 0.509, 0.56, 0.16, 24));
  (addCylinder(o, 12300184, 0, 0.42, -4.83, 0.414, 0.56, 0.84),
    addBeam(o, Ae, [0, 0.64, -4.83], [0, 2.49, -4.83], 0.067));
  for (let i of [-4.8, 0.45, 4.1]) Ct(o, 0, i, i === 0.45 ? 10 : 3.6, i === 0.45 ? 7 : 4.5);
}
function kV(o) {
  let e = (t, i, n, s) => {
    let r = (t + n) / 2,
      a = (i + s) / 2,
      m = Math.hypot(n - t, s - i),
      u = createGroup(o, r, 0, a, Math.atan2(n - t, s - i));
    addBox(u, zf, 0, 0.42, 0, 0.43, 0.772, m + 0.24);
    for (let c = 0; c < m * 6; c++)
      addSphere(
        u,
        zf,
        (seededRandom() - 0.5) * 0.13,
        0.756,
        (c + 0.5) / 6 - m / 2,
        0.222,
        0.12,
        0.165,
        1,
      );
    Ct(u, 0, 0, 0.94, m + 0.62);
  };
  for (let t of [-1, 1])
    (e(2.47 + t * 0.84, -1.25, 2.47 + t * 0.84, 0.73),
      e(2.47 + t * 0.84, 0.73, 2.47 + t * 0.53, 1.12),
      e(t * 0.86, 1.19, t * 0.86, -1.16),
      e(t * 0.86, -1.16, 0, 0.36));
  (e(1.94, 1.12, 3, 1.12), e(-3.55, -1.18, -1.51, -1.18), e(-2.53, -1.18, -2.53, 1.2));
}
export function PI() {
  let o = -93.25,
    e = 67.5,
    t = -0.59,
    i = createGroup(campusGroup, o, 0, e, t);
  buildAircraft(i);
  let n = (a, m) => [o + Math.cos(t) * a + Math.sin(t) * m, e - Math.sin(t) * a + Math.cos(t) * m];
  for (let a of [-1, 1]) addCollider(...n(a * 2.07, 0.532), 0.93, 0.93, 2.19);
  (addCollider(...n(0, -4.83), 1, 1, 2.57), kV(createGroup(i, 0, 0.012, 8.27)));
  for (let a = -3; a <= 3; a++) addCollider(...n(a, 8.27), 1.57, 2.29, 0.9);
  let s = createGroup(i, 0, 0, 6.53);
  (addBox(s, 2239281, 0, 0.55, 0, 1.36, 1.08, 0.84),
    (addBox(s, 1515043, 0, 1.123, 0, 1.45, 0.106, 1.06).rotation.x = 0.43),
    (addBox(s, 9672600, 0, 1.201, 0, 1.15, 0.033, 0.741).rotation.x = 0.43),
    (ct(s, "1203", 0, 1.239, 0.044, 0.7, 0.29, "#959996", "#282d30").rotation.x = -1.14),
    addCollider(...n(0, 6.53), 1.35, 1.22, 1.45));
  for (let a = 0; a < 21; a++) {
    let m = -1.03 + a * 0.101;
    addBox(
      i,
      a % 2 ? 2500650 : 15383346,
      5.38 * Math.sin(m),
      0.105,
      5.56 + 5.38 * Math.cos(m),
      0.56,
      0.21,
      0.23,
    ).rotation.y = m;
    for (let u = 0; u < 4; u++)
      addSphere(
        i,
        pickRandom([5732918, 8426813, 5401125]),
        4.99 * Math.sin(m + u * 0.024),
        0.16,
        5.56 + 4.99 * Math.cos(m + u * 0.024),
        0.12,
        0.2,
        0.112,
        2,
      );
  }
  for (let a of [-1, 1]) {
    let m = 5.67 * a;
    for (let u = 0; u < 4; u++)
      addSphere(i, zf, m, 0.58 + u * 0.47, 3.43, 1.01 - u * 0.178, 0.46, 0.88 - u * 0.132, 1);
    for (let u = 0; u < 87; u++)
      addSphere(
        i,
        pickRandom([11740258, 15484311, 15570881, 16366267, 6063401]),
        m + seededRandom() * 1.8 - 0.9,
        1.1 + seededRandom() * 1.3,
        3.1 + seededRandom() * 0.89,
        0.145,
        0.169,
        0.147,
        2,
      );
    addCollider(...n(m, 3.43), 1.55, 1.7, 2.21);
  }
  let r = createGroup(campusGroup, -91, 0, 77.06);
  addBox(r, 11677992, 0, 0.57, 0, 0.59, 1.14, 0.48);
  for (let a = 0; a < 10; a++)
    addBeam(
      r,
      a % 2 ? It : 12333353,
      [0, 1 + a * 0.411, 0.21 * a],
      [0, 1 + (a + 1) * 0.411, 0.21 * (a + 1)],
      0.053,
    );
  (addCollider(-91, 77.06, 0.64, 0.48, 1.35), on(-93, 1.12, 72, 2.1));
}
export var dV = 15643459;
export var No = 11635561;
export var BI = 9989969;
export var MV = createMaterial(16772562, {
  map: createCanvasTexture(384, 384, (o, e, t) => {
    ((o.fillStyle = "#261f1d"),
      o.fillRect(0, 0, e, t),
      (o.strokeStyle = "#594136"),
      (o.lineWidth = 1.8));
    for (let i = 0; i <= 12; i++)
      for (let n = 0; n <= 12; n++) {
        (o.save(), o.translate(n * 32, i * 32));
        for (let s = 0; s < 2; s++) (o.strokeRect(-12, -12, 24, 24), o.rotate(MATH_PI / 4));
        o.restore();
      }
  }),
});
export function tr(o, e, t, i, n, s, r) {
  let a = new THREE.ExtrudeGeometry(e, {
    depth: r,
    bevelEnabled: !1,
    curveSegments: 28,
  });
  return addMesh(o, a, t, i, n, s - r);
}
export function Af(o, e, t, i, n, s, r, a, m, u = 0, c = 0.2, l = 0.34) {
  let f = MATH_PI + l,
    h = -l,
    x = s - r * Math.sin(l),
    M = Math.cos(l) * r,
    k = new THREE.Shape();
  if (
    (k.moveTo(-i / 2, 0),
    k.lineTo(-i / 2, n),
    k.lineTo(i / 2, n),
    k.lineTo(i / 2, 0),
    k.lineTo(M, 0),
    k.lineTo(M, x),
    k.absarc(0, s, r, h, f, !1),
    k.lineTo(-M, 0),
    k.closePath(),
    tr(o, k, m, e, 0, t, a),
    u)
  )
    for (let d = 0; d < 9; d++) {
      let K = h + ((f - h) * d) / 9,
        I = h + ((f - h) * (d + 1)) / 9 + 1e-4,
        Z = new THREE.Shape();
      (Z.absarc(0, 0, r + c, K, I, !1),
        Z.absarc(0, 0, r - 0.012, I, K, !0),
        Z.closePath(),
        tr(o, Z, d % 2 ? u : li, e, s, t + 0.085, a + 0.1));
    }
}
export function ro(o, e, t, i, n, s = Wo) {
  addCylinder(o, s, e, i / 2, t, n * 0.91, n, i, 18);
  for (let [r, a, m] of [
    [0.17, 1.18, 0.34],
    [0.41, 1.07, 0.13],
    [i - 0.15, 1.18, 0.3],
    [i - 0.45, 1.06, 0.11],
  ])
    addCylinder(o, s, e, r, t, a * n, a * n, m, 16);
}
export function IV(o, e, t, i, n, s, r) {
  let a = new THREE.SphereGeometry(1, 40, 18, 0, TAU, 0, MATH_PI * 0.5);
  (addMesh(o, a, r, e, t, i).scale.set(n, s, n),
    addCylinder(o, r, e, t - 0.13, i, n * 1.008, n * 1.02, 0.28, 40));
}

/**
 * vehicles/rides
 * Walker avatar, bicycle and car models; rides group.
 * Auto-split from the production bundle; identifiers marked in docs/NAMING.md were renamed from minified names.
 */
import * as THREE from "three";
import { Ni } from "../data/campus-layout.js";
import { createCharacterWalker } from "../characters/characters.js";
import {
  addCollider,
  colliders,
  floodWeightAt,
  groundHeightAt,
  isClearGround,
} from "../sim/ground-and-collision.js";
import { qf, sharedUniforms } from "../render/shader-patches.js";
import {
  Ae,
  Ct,
  It,
  MATH_PI,
  addBeam,
  addBox,
  addCylinder,
  addMesh,
  addSphere,
  campusGroup,
  campusScene,
  createGroup,
  createMaterial,
  ct,
  mergeStaticMeshes,
  pickRandom,
  seededRandom,
  vec3,
  wh,
} from "../render/scene-helpers.js";
import { Fn, Xh, Z5, ia, ok, os } from "../world/campus-ground.js";
function buildBicycle() {
  let o = createGroup(campusScene),
    e = createGroup(o),
    t = [],
    i = [],
    n = 2446687;
  Ct(e, 0, 0, 1.2, 2.65, 0.05);
  for (let a of [-1, 1]) {
    let m = createGroup(o, 0, 0.37, a * 0.592);
    for (let [u, c, l] of [
      [0.325, 0.046, os],
      [0.294, 0.018, ok],
      [0.324, 0.006, 14859143],
    ]) {
      let f = addMesh(m, new THREE.TorusGeometry(u, c, 9, 40), l);
      ((f.rotation.y = MATH_PI / 2), c < 0.01 && (f.position.x = 0.046));
    }
    for (let u = 0; u < 18; u++) {
      let c = (u * MATH_PI) / 9;
      addBeam(
        m,
        ok,
        [u % 2 ? 0.044 : -0.044, 0, 0],
        [0, 0.297 * Math.sin(c), 0.297 * Math.cos(c)],
        0.004,
        0.004,
        4,
      );
    }
    (addBeam(m, Ae, [-0.09, 0, 0], [0.09, 0, 0], 0.053),
      addSphere(m, ia, 0, 0.245, 0, 0.019, 0.016, 0.055),
      t.push(mergeStaticMeshes(m)),
      addBeam(e, n, [a * 0.083, 0.37, 0.594], [a * 0.041, 0.41, 0], 0.023),
      addBeam(e, n, [a * 0.083, 0.37, 0.594], [a * 0.044, 0.89, 0.185], 0.022),
      addBeam(e, os, [a * 0.075, 0.37, -0.59], [a * 0.075, 0.75, -0.48], 0.027),
      addBeam(e, ok, [a * 0.075, 0.61, -0.52], [0, 0.86, -0.445], 0.018),
      addBeam(e, os, [a * 0.105, 0.379, 0.6], [a * 0.105, 0.38, 0.005], 0.011));
  }
  let s = (a, m, u, c = n) => addBeam(e, c, a, m, u);
  (s([0, 0.4, 0], [0, 1.02, 0.22], 0.047),
    s([0, 0.405, 0], [0, 0.79, -0.46], 0.05),
    s([0, 0.9, 0.18], [0, 0.865, -0.45], 0.038),
    s([0, 0.76, -0.462], [0, 1.06, -0.421], 0.038),
    s([0, 1.05, -0.419], [0, 1.104, -0.55], 0.03, os),
    s([-0.35, 1.104, -0.55], [0.35, 1.104, -0.55], 0.022, os),
    addSphere(e, os, 0, 1.02, 0.207, 0.144, 0.047, 0.21),
    addSphere(e, 16464417, 0, 0.86, 0.298, 0.056, 0.042, 0.03),
    addSphere(e, 12177872, 0, 1.045, -0.56, 0.068, 0.063, 0.071));
  let r = createGroup(e, 0, 1.07, 0.188);
  ((r.rotation.x = -0.47), K5(r, !0, !1, ia, Fn, Z5, !0));
  for (let a of [-1, 1]) {
    (s([a * 0.206, 1.49, -0.03], [a * 0.315, 1.23, -0.217], 0.092, ia),
      s([a * 0.315, 1.23, -0.217], [a * 0.303, 1.11, -0.52], 0.072, ia),
      addSphere(e, Fn, a * 0.307, 1.106, -0.539, 0.079, 0.073, 0.093));
    let m = createGroup(o),
      u = addCylinder(m, Fn, 0, 0, 0, 0.092, 0.115, 1, 10),
      c = addCylinder(m, 2570835, 0, 0, 0, 0.066, 0.092, 1, 10),
      l = addSphere(m, Fn, 0, 0, 0, 0.094, 0.097, 0.094),
      f = createGroup(m);
    (addBox(f, It, 0, 0, 0, 0.14, 0.052, 0.278),
      addBox(f, os, 0, -0.036, 0, 0.132, 0.04, 0.19),
      addSphere(f, It, 0, 0.039, 0, 0.079, 0.064, 0.147),
      addBox(f, 1142411, 0, 0.049, 0.119, 0.126, 0.068, 0.054));
    let h = addCylinder(m, Ae, 0, 0, 0, 0.022, 0.022, 1, 8),
      x = (M, k, d) => {
        (M.position.copy(k).lerp(d, 0.5),
          (M.scale.y = k.distanceTo(d)),
          M.quaternion.setFromUnitVectors(vec3(0, 1, 0), d.clone().sub(k).normalize()));
      };
    i.push((M) => {
      let k = vec3(a * 0.17, 0.475 + a * 0.18 * Math.cos(M), 0.06 + a * 0.18 * Math.sin(M)),
        d = vec3(0.14 * a, 1.103, 0.186),
        K = Math.sqrt(Math.max(0.003, 0.455 ** 2 - d.distanceToSquared(k) / 4)),
        I = d
          .clone()
          .lerp(k, 0.5)
          .addScaledVector(vec3(0.062 * a, d.z - k.z, k.y - d.y).normalize(), K);
      (x(u, d, I),
        x(c, I, k),
        l.position.copy(I),
        f.position.copy(k).add(vec3(0, -0.061, -0.05)),
        x(h, vec3(a * 0.112, 0.38, 0), f.position.clone().add(vec3(0, -0.04, 0))));
    });
  }
  return (
    mergeStaticMeshes(e),
    {
      root: o,
      animate: (a) => {
        (t.forEach((m) => (m.rotation.x = -a / 0.37)), i.forEach((m) => m(a * 1.53 + 0.85)));
      },
    }
  );
}
function K5(o, e, t, i, n, s, r = !1) {
  addSphere(o, n, 0, 0.04, 0, 0.201, 0.14, 0.15);
  let a = addCylinder(o, i, 0, 0.317, 0, 0.23, 0.197, 0.496, 10);
  ((a.scale.z *= 0.67),
    addSphere(o, i, 0, 0.54, 0, 0.263, 0.112, 0.143),
    addSphere(o, s, 0, 0.661, -0.02, 0.089, 0.153, 0.089));
  let m = createGroup(o, 0, 0.794, -0.032);
  (r && (m.rotation.x = 0.46),
    addSphere(m, s, 0, -0.012, -0.014, 0.137, 0.169, 0.14),
    addSphere(m, s, 0, -0.035, -0.154, 0.032, 0.032, 0.04, 1));
  for (let u of [-1, 1])
    (addSphere(m, s, u * 0.132, -0.012, 0.004, 0.028, 0.043, 0.032),
      addSphere(m, 16774359, u * 0.056, 0.002, -0.143, 0.026, 0.015, 0.009),
      addSphere(m, Xh, u * 0.055, 0.003, -0.152, 0.011, 0.013, 0.007),
      addBeam(m, Xh, [u * 0.028, 0.033, -0.151], [u * 0.078, 0.038, -0.127], 0.007, 0.005, 5),
      addBeam(m, 9259064, [0, -0.084, -0.145], [u * 0.038, -0.075, -0.139], 0.0055, 0.005, 5));
  if (
    (addSphere(m, Xh, 0, 0.085, 0.012, 0.159, 0.13, 0.155, 1),
    addSphere(m, Xh, 0, 0.022, 0.073, 0.147, 0.132, 0.09, 1),
    t &&
      (addSphere(m, i, 0, 0.04, 0.044, 0.178, 0.203, 0.16),
      addSphere(o, i, 0, 0.63, 0.069, 0.22, 0.21, 0.155, 1),
      (addCylinder(o, i, 0, 0.016, 0, 0.191, 0.258, 0.48).scale.z *= 0.79)),
    e)
  )
    if ((addSphere(o, 15108884, 0, 0.564, 0.109, 0.24, 0.157, 0.151), r)) {
      (addSphere(m, 1323857, 0, 0.105, 0.006, 0.178, 0.149, 0.188),
        addSphere(m, 2774379, 0, 0.119, -0.021, 0.18, 0.131, 0.194));
      for (let u of [-1, 1])
        (addSphere(m, 1058102, u * 0.075, 0.205, 0.018, 0.028, 0.057, 0.13),
          addBeam(m, Fn, [u * 0.147, 0.07, 0.092], [u * 0.121, -0.12, -0.07], 0.013));
      addBox(m, 16736321, 0, 0.064, 0.187, 0.108, 0.024, 0.02);
    } else
      (addSphere(m, Fn, 0, 0.133, 0.007, 0.177, 0.083, 0.168),
        addSphere(m, Fn, 0, 0.083, -0.155, 0.169, 0.018, 0.121));
  if (e || seededRandom() > 0.41) {
    for (let c of [-1, 1])
      (addBeam(o, Fn, [c * 0.165, 0.584, 0.035], [c * 0.142, 0.26, 0.174], 0.04),
        addBeam(o, Fn, [c * 0.154, 0.584, 0.038], [c * 0.147, 0.354, -0.102], 0.036));
    let u = e ? 1393501 : pickRandom([7683122, 2241096, 2316134]);
    if (
      (addSphere(o, u, 0, 0.324, 0.182, 0.218, 0.272, 0.134, 1),
      addBox(o, u, 0, 0.31, 0.214, 0.363, 0.354, 0.157),
      e)
    ) {
      (addBox(o, Fn, 0, 0.222, 0.302, 0.319, 0.173, 0.056),
        addBox(o, 3368320, 0, 0.206, 0.322, 0.306, 0.114, 0.04),
        addBox(o, 15510614, 0, 0.286, 0.335, 0.283, 0.013, 0.007),
        (addBox(o, 15115348, 0, 0.419, 0.309, 0.072, 0.072, 0.012).rotation.z = MATH_PI / 4));
      for (let c of [-1, 1]) addBox(o, Fn, c * 0.16, 0.39, 0.284, 0.034, 0.185, 0.036);
      (addCylinder(o, 6932953, 0.195, 0.251, 0.158, 0.034, 0.046, 0.19),
        addCylinder(o, It, 0.195, 0.359, 0.16, 0.033, 0.033, 0.039));
    }
  }
}
function buildWalker(o, e = !1) {
  // rigged GLB person if the models loaded, otherwise the procedural walker below
  const glb = createCharacterWalker(o, e, { shirt: ia, pants: Fn, skin: Z5 });
  if (glb) return glb;
  let t = createGroup(o),
    i = createGroup(t, 0, 0.904, 0),
    n = [],
    s = [],
    r = [],
    a = [],
    m = !e && seededRandom() < 0.43,
    u = e
      ? ia
      : pickRandom([
          13058867, 2512519, 2123102, 15382397, 11363974, 14803695, 3626343, 7228556, 7451834,
          2177367, 16184034,
        ]),
    c = e ? Fn : pickRandom([1650762, 4473164, 7688006, 3558234, 2367536]),
    l = e ? Z5 : pickRandom([9983024, 13206868, 12218433, 14129511]);
  (K5(i, e, m, u, c, l), mergeStaticMeshes(i));
  for (let h of [-1, 1]) {
    let x = createGroup(t, h * 0.106, 0.914, 0);
    if (
      (addCylinder(x, c, 0, -0.235, 0, 0.101, 0.088, 0.473, 8),
      addCylinder(x, c, 0, -0.638, 0, 0.089, 0.062, 0.411, 8),
      e || addBox(x, It, 0, -0.838, -0.049, 0.139, 0.124, 0.269),
      n.push(mergeStaticMeshes(x)),
      e)
    ) {
      let k = createGroup(x),
        d = createGroup(x);
      (addBox(k, It, 0, -0.83, -0.038, 0.138, 0.107, 0.216),
        addSphere(k, It, 0, -0.851, -0.133, 0.071, 0.047, 0.085),
        addBox(k, 12896199, 0, -0.885, -0.063, 0.144, 0.029, 0.284));
      for (let K = 0; K < 3; K++)
        addBox(k, 12831182, 0, -0.777, -0.03 - K * 0.032, 0.08, 0.008, 0.012);
      (r.push(mergeStaticMeshes(k)),
        addSphere(d, l, 0, -0.846, 0.01, 0.058, 0.057, 0.076),
        addSphere(d, l, 0, -0.864, -0.065, 0.062, 0.037, 0.105));
      for (let K = 0; K < 5; K++)
        addSphere(
          d,
          l,
          h * (K - 2) * 0.023,
          -0.881,
          -0.174 + K * 0.008,
          0.016 - K * 0.001,
          0.016,
          0.024,
        );
      (a.push(mergeStaticMeshes(d)), (d.visible = !1));
    }
    let M = createGroup(t, h * 0.224, 1.406, 0);
    (addBeam(M, u, [0, 0, 0], [h * 0.063, -0.31, 0.031], 0.088, 0.074),
      addBeam(
        M,
        e || m ? u : l,
        [h * 0.063, -0.31, 0.031],
        [h * 0.075, -0.531, -0.063],
        0.069,
        0.055,
      ),
      addSphere(M, l, h * 0.075, -0.571, -0.065, 0.054, 0.08, 0.064, 1),
      s.push(mergeStaticMeshes(M)));
  }
  let f = createGroup(t);
  return (
    Ct(f, 0, 0, 1.28, 1.17, 0.045),
    e || t.scale.setScalar(0.9 + seededRandom() * 0.142),
    {
      root: t,
      shoes: r,
      feet: a,
      barefoot(h) {
        for (let x of r) x.visible = !h;
        for (let x of a) x.visible = h;
      },
      animate: (h, x = 1) => {
        if (e) for (let M of s) M.visible = !sharedUniforms.outbreak.value;
        ((i.position.y = 0.904 + 0.041 * x * Math.abs(Math.sin(h * 3.7))),
          n.forEach((M, k) => {
            ((M.rotation.x = (k ? 1 : -1) * 0.5 * x * Math.sin(h * 3.7)),
              (s[k].rotation.x = -M.rotation.x * 0.86));
          }));
      },
    }
  );
}
var c5 = 1.36;
var Vm = (o, e) => {
  if (e <= o[0][0]) return o[0][1];
  for (let t = 1; t < o.length; t++)
    if (e <= o[t][0]) {
      let [i, n] = o[t - 1],
        [s, r] = o[t],
        a = o[t - 2] || o[t - 1],
        m = o[t + 1] || o[t],
        u = (e - i) / (s - i),
        c = s - i,
        l = ((r - a[1]) / (s - a[0] || 1)) * c,
        f = ((m[1] - n) / (m[0] - i || 1)) * c;
      return (
        (2 * u ** 3 - 3 * u * u + 1) * n +
        (u ** 3 - 2 * u * u + u) * l +
        (3 * u * u - 2 * u ** 3) * r +
        (u ** 3 - u * u) * f
      );
    }
  return o.at(-1)[1];
};
function h5(o, e, t, i, n, s) {
  let r = [],
    a = [],
    m = i + 1;
  for (let c = 0; c <= t; c++) {
    let l = o + (e - o) * (0.5 - 0.5 * Math.cos((MATH_PI * c) / t));
    for (let f = 0; f <= i; f++) r.push(...n(l, f / i), l);
  }
  for (let c = 0; c < t; c++)
    for (let l = 0; l < i; l++) {
      let f = c * m + l;
      a.push(f, f + 1, f + m, f + m, f + 1, f + m + 1);
    }
  if (s)
    for (let [c, l, f] of [
      [0, o, 0],
      [t, e, 1],
    ]) {
      let h = r.length / 3,
        x = 0;
      for (let M = 0; M <= i; M++) {
        let k = (c * m + M) * 3;
        (r.push(r[k], r[k + 1], l), (x += r[k + 1] / m));
      }
      r.push(0, x, l + (f ? 0.03 : -0.03));
      for (let M = 0; M < i; M++)
        f ? a.push(h + M, h + M + 1, h + m) : a.push(h + M + 1, h + M, h + m);
    }
  let u = new THREE.BufferGeometry();
  return (
    u.setAttribute("position", new THREE.Float32BufferAttribute(r, 3)),
    u.setIndex(a),
    u.computeVertexNormals(),
    u
  );
}
var g5 = [
  [-2.2, 0.66],
  [-2.1, 0.79],
  [-1.9, 0.875],
  [-1.36, 0.925],
  [0, 0.915],
  [1.3, 0.94],
  [1.85, 0.9],
  [2.1, 0.82],
  [2.22, 0.7],
];
var bV = [
  [-2.2, 0.66],
  [-2.08, 0.735],
  [-1.75, 0.81],
  [-1.1, 0.89],
  [-0.4, 0.95],
  [0.8, 0.97],
  [1.6, 1],
  [2.05, 1],
  [2.22, 0.93],
];
var QV = [
  [-2.2, 0.36],
  [-2.05, 0.26],
  [-1.4, 0.2],
  [1.4, 0.2],
  [2.05, 0.27],
  [2.22, 0.42],
];
var CV = [
  [-1.12, 0.86],
  [-0.75, 1.08],
  [-0.3, 1.31],
  [0.15, 1.425],
  [0.6, 1.445],
  [1.05, 1.39],
  [1.5, 1.24],
  [1.85, 1.07],
  [2, 0.98],
];
var mk = (o, e) => Math.sign(o) * Math.abs(o) ** e;
var HV = (o, e) => {
  let t = e * 2 * MATH_PI,
    i = Vm(g5, o),
    n = Vm(bV, o),
    s = Vm(QV, o),
    r = Math.sin(t);
  return [
    mk(Math.cos(t), 0.42) * i * (1 - 0.07 * Math.max(0, r) ** 3 - 0.05 * Math.max(0, -r) ** 2),
    (n + s) / 2 + (mk(r, 0.62) * (n - s)) / 2,
  ];
};
var sk = (o, e, t = 0) => {
  let i = e * MATH_PI,
    n = Vm(g5, o) * 0.9,
    s = Vm(CV, o),
    r = 0.84,
    a = Math.sin(i) ** 0.72;
  return [
    mk(Math.cos(i), 0.5) * n * (1 - (0.29 * a * (s - r)) / 0.6) * (1 + t),
    r + (s - r) * a + t * 0.2,
  ];
};
var l5;
var x5;
var f5;
var k5;
var rk = new Map();
var zV = (o) => (
  rk.has(o) ||
    rk.set(
      o,
      qf(
        createMaterial(o, {
          roughness: 0.3,
          metalness: 0.25,
          side: THREE.DoubleSide,
        }),
        0.85,
      ),
    ),
  rk.get(o)
);
var AV = qf(
  createMaterial(659220, {
    roughness: 0.12,
    metalness: 0.2,
    side: THREE.DoubleSide,
  }),
  1.25,
);
var d5 = createMaterial(16054527, {
  emissive: 14674687,
  emissiveIntensity: 0.95,
});
var M5 = createMaterial(16722466, {
  emissive: 16718352,
  emissiveIntensity: 0.95,
});
var PV = createMaterial(790290, {
  side: THREE.DoubleSide,
});
function buildCar(o, e, t = !1) {
  (l5 ?? (l5 = h5(-2.2, 2.22, 34, 44, HV, !0)),
    x5 ?? (x5 = h5(-1.1, 1.98, 24, 22, (m, u) => sk(m, u))),
    f5 ??
      (f5 = [0.135, 0.865].map((m) => {
        let u = [];
        for (let c = 0; c <= 18; c++) {
          let l = -1.06 + (3 * c) / 18,
            [f, h] = sk(l, m, 0.012);
          u.push(vec3(f, h, l));
        }
        return new THREE.TubeGeometry(new THREE.CatmullRomCurve3(u), 28, 0.026, 6);
      })),
    k5 ?? (k5 = new THREE.CircleGeometry(0.425, 26, -0.12, MATH_PI + 0.24)));
  let i = zV(e),
    n = 921876,
    s = createGroup(o),
    r = createGroup(s),
    a = [];
  (Ct(r, 0, 0, 3.5, 5.9, 0.05), addMesh(r, l5, i), addMesh(r, x5, AV));
  for (let m of f5) addMesh(r, m, i);
  (addBox(r, n, 0, 0.3, 0, 1.66, 0.12, 3.5),
    addBox(r, d5, 0, 0.612, -2.222, 1.16, 0.022, 0.03),
    addBox(r, n, 0, 0.45, -2.185, 0.98, 0.1, 0.06),
    addBox(r, 2764854, 0, 0.4, -2.21, 0.8, 0.012, 0.07),
    addBox(r, M5, 0, 0.83, 2.245, 1.26, 0.036, 0.03),
    addBox(r, n, 0, 0.48, 2.2, 1.16, 0.15, 0.09),
    addBox(r, n, 0, 0.66, 2.236, 0.62, 0.17, 0.025),
    addBox(r, It, 0, 0.66, 2.25, 0.54, 0.13, 0.012),
    addBeam(r, i, [-0.62, 1.015, 2.07], [0.62, 1.015, 2.07], 0.022, 0.022, 8));
  for (let m of [-1, 1]) {
    let u = createGroup(r, m * 0.755, 0.625, -2.105, m * -0.62);
    addBox(u, d5, 0, 0.012, -0.02, 0.2, 0.03, 0.05);
    let c = createGroup(r, m * 0.79, 0.832, 2.135, m * 0.75);
    (addBox(c, M5, 0, 0, 0.012, 0.24, 0.036, 0.05),
      addBox(r, n, m * 0.865, 0.255, 0, 0.07, 0.1, 2));
    for (let h of [-0.62, 0.4, 1.2]) addBox(r, n, m * 0.906, 0.62, h, 0.012, 0.4, 0.008);
    for (let h of [0.2, 1]) addBox(r, 12173510, m * 0.912, 0.79, h, 0.014, 0.018, 0.17);
    let [l, f] = sk(0.42, m > 0 ? 0.1 : 0.9, 0.004);
    (addBeam(r, n, [m * 0.83, 0.86, 0.42], [l * 0.9, f + 0.02, 0.42], 0.026, 0.02, 6),
      addBeam(r, n, [m * 0.82, 0.93, -0.62], [m * 0.95, 0.975, -0.64], 0.016),
      addSphere(r, i, m * 1, 0.995, -0.62, 0.095, 0.055, 0.062));
    for (let h of [-1, 1]) {
      let x = addMesh(r, k5, PV, m * 0.95, 0.35, h * c5);
      x.rotation.y = (m * MATH_PI) / 2;
      let M = createGroup(s, m * 0.862, 0.35, h * c5);
      for (let [d, K, I] of [
        [os, 0.35, 0.2],
        [1382427, 0.262, 0.208],
      ]) {
        let Z = addCylinder(M, d, 0, 0, 0, K, K, I, t ? 30 : 14);
        Z.rotation.z = MATH_PI / 2;
      }
      for (let d = 0; d < 5; d++)
        for (let K of t ? [-0.16, 0.16] : [0]) {
          let I = d * 1.2566 + K;
          addBox(
            M,
            12831182,
            0,
            0.145 * Math.cos(I),
            0.145 * Math.sin(I),
            0.222,
            0.235,
            t ? 0.026 : 0.06,
          ).rotation.x = I;
        }
      let k = addCylinder(M, 12831182, 0, 0, 0, 0.048, 0.048, 0.228, 12);
      if (((k.rotation.z = MATH_PI / 2), t)) {
        let d = addMesh(M, new THREE.TorusGeometry(0.254, 0.011, 6, 30), 12831182, m * 0.104, 0, 0);
        d.rotation.y = MATH_PI / 2;
      }
      a.push(t ? mergeStaticMeshes(M) : M);
    }
  }
  return (
    t &&
      (ct(r, "LEA  1990", 0, 0.66, 2.258, 0.5, 0.12, "#eeefe2", "#152e45"), mergeStaticMeshes(r)),
    {
      root: s,
      animate: (m) => a.forEach((u) => (u.rotation.x = -m / 0.35)),
    }
  );
}
function ak(o, e, t, i = !1) {
  let n = createGroup(campusScene, o, i ? Ni : 0.02, e, t),
    s = createGroup(n),
    r = i ? 2372688 : 3422269,
    a = 1447964,
    m = i ? 12394543 : 1184792,
    u = 13008206;
  for (let h of [-1, 1])
    (addCylinder(s, a, h * 0.1, 0.46, 0, 0.1, 0.086, 0.88, 8),
      addBox(s, 921362, h * 0.1, 0.07, 0.05, 0.15, 0.09, 0.28),
      addBox(s, r, h * 0.2, 1.4, 0, 0.14, 0.07, 0.16),
      addBeam(s, r, [h * 0.16, 1.36, -0.02], [h * 0.14, 0.78, -0.04], 0.068, 0.052),
      addSphere(s, u, h * 0.14, 0.72, -0.05, 0.048, 0.066, 0.048));
  let c = addCylinder(s, r, 0, 1.18, 0, 0.22, 0.19, 0.5, 10);
  if (
    ((c.scale.z *= 0.7),
    addBox(s, 1053206, 0, 0.96, 0, 0.4, 0.07, 0.2),
    addBox(s, 13017674, 0, 0.96, -0.1, 0.05, 0.045, 0.016),
    addBox(s, 13939034, 0.09, 1.26, -0.12, 0.055, 0.07, 0.014),
    addSphere(s, u, 0, 1.58, -0.01, 0.12, 0.145, 0.12),
    addSphere(s, 1841174, 0, 1.7, -0.01, 0.132, 0.07, 0.13),
    addCylinder(s, m, 0, 1.76, 0, 0.148, 0.155, 0.07, 10),
    i)
  ) {
    (addSphere(s, m, 0.034, 1.796, 0, 0.162, 0.06, 0.148),
      addBox(s, 13677413, 0, 1.761, -0.148, 0.036, 0.044, 0.009),
      addBox(s, It, -0.045, 1.173, -0.161, 0.072, 0.102, 0.011));
    for (let h of [-1, 1])
      addBeam(s, 1185314, [h * 0.096, 1.427, -0.12], [-0.045, 1.21, -0.162], 0.008);
  } else addBox(s, m, 0, 1.73, -0.13, 0.2, 0.022, 0.09);
  Ct(s, 0, 0, 1.15, 1.05, 0.04);
  let l = 1.7 + n.position.y;
  (mergeStaticMeshes(s), addCollider(o, e, 0.42, 0.42, l));
  let f = colliders[colliders.length - 1];
  return (h) => {
    ((n.visible = h), (f.h = h ? l : 0));
  };
}
export function buildRides() {
  let o = [buildWalker(campusScene, !0), buildBicycle(), buildCar(campusScene, 1920916, !0)];
  for (let r = 0; r < 12; r++)
    for (let [a, m] of [
      [47.4 + r * 2.8, 29],
      [47.4 + r * 2.8, 70],
      [21.4 + r * 2.8, 151],
      [21.4 + r * 2.8, 176],
    ]) {
      if ((m === 70 && a > 75) || !isClearGround(a, m, 1.6)) continue;
      (buildCar(
        campusGroup,
        pickRandom([14014680, 9279389, 1911608, 15658470, 7151396]),
      ).root.position.set(a, 0.049, m),
        addCollider(a, m, 2, 4.35, 1.64));
    }
  let e = [];
  function t(r, a, m, u, c, l) {
    let f = Math.hypot(u - a, c - m);
    for (let h = 0; h < r; h++) {
      let x = (seededRandom() - 0.5) * l,
        M = a + (x * (c - m)) / f,
        k = m - (x * (u - a)) / f,
        d = buildWalker(campusScene);
      e.push({
        ...d,
        x: M,
        z: k,
        dx: u - a,
        dz: c - m,
        phase: (h + seededRandom()) / r,
        speed: (0.87 + seededRandom() * 0.6) / f,
        len: f,
      });
    }
  }
  (t(12, -58, -44, 20, -44, 2.6),
    t(11, 1, -88, 1, -36, 4),
    t(6, 25.94, -37, 25.94, 72, 1.26),
    t(6, 30.06, -37, 30.06, 72, 1.28),
    t(10, -97, 74, 25, 74, 2.2),
    t(13, -96, 90, 93, 90, 2),
    t(5, 37, -40, 37, 66, 2.1),
    t(6, -49, 126, -98, 126, 1.7),
    t(6, 74, -102, 74, -54, 1.2),
    t(4, 4, -37, 16, -26, 4),
    t(3, -14, -26, -18, -38, 3),
    t(4, -73, 6, -26, 10, 14),
    t(3, 4, 34, -46, 56, 12));
  let i = [];
  for (let r = 0; r < e.length; r += 2) {
    let a = createGroup(e[r].root),
      m = pickRandom([wh, ia, 11806010, 3699568]),
      u = (c, l) => [
        0.75 * Math.sin(c * 1.26) * Math.cos((l * MATH_PI) / 5),
        2.34 - 0.49 * (1 - Math.cos(c * 1.26)),
        0.75 * Math.sin(c * 1.26) * Math.sin((l * MATH_PI) / 5),
      ];
    for (let c = 0; c < 10; c++) {
      let l = [];
      for (let h = 0; h < 5; h++) {
        let x = h / 5,
          M = (h + 1) / 5;
        (l.push(...u(x, c), ...u(M, c + 1), ...u(M, c), ...u(x, c), ...u(x, c + 1), ...u(M, c + 1)),
          addBeam(a, 4406851, u(x, c), u(M, c), 0.006, 0.006, 3));
      }
      let f = new THREE.BufferGeometry();
      (f.setAttribute("position", new THREE.Float32BufferAttribute(l, 3)),
        f.computeVertexNormals(),
        addMesh(a, f, m));
    }
    (addSphere(a, Ae, 0, 2.35, 0, 0.035),
      addBeam(a, Ae, [0.23, 1.23, -0.14], [0, 2.32, 0], 0.014),
      i.push(mergeStaticMeshes(a)));
  }
  let n = [],
    s = (r, a, m) => n.push(ak(r, a, m));
  n.push(ak(-8.38, 104.84, -0.48, !0), ak(-5.51, 105.17, 0.64, !0));
  for (let [r, a] of [
    [109.6, 77.2],
    [111.4, 85.7],
  ])
    s(r, a, -MATH_PI / 2);
  for (let [r, a] of [
    [108.4, 65.6],
    [108.4, 74.2],
  ])
    s(r, a, -MATH_PI / 2);
  for (let [r, a] of [
    [98.6, -52.4],
    [98.6, -43.6],
  ])
    s(r, a, -MATH_PI / 2);
  for (let [r, a] of [
    [-133.2, 143.2],
    [-133.2, 158.8],
  ])
    s(r, a, MATH_PI / 2);
  return {
    rides: o,
    umbrellas: i,
    people: e,
    staff(r) {
      for (let a of n) a(r);
    },
    blocked(r, a, m, u, c) {
      for (let { root: l } of e) {
        if (!l.visible) continue;
        let f = l.position,
          h = (r - f.x) ** 2 + (a - f.z) ** 2;
        if (h < (m + 0.28) ** 2 && h < (u - f.x) ** 2 + (c - f.z) ** 2) return !0;
      }
      return !1;
    },
    update(r, a, m, u) {
      for (let c of e) {
        let l = (2 * c.phase + r * c.speed) % 2,
          f = 1 - Math.abs(l - 1),
          h = c.x + c.dx * f,
          x = c.z + c.dz * f;
        if (
          ((c.root.visible =
            Math.hypot(h - a, x - m) < 85 &&
            isClearGround(h, x, 0.09) &&
            !(sharedUniforms.flood.value && floodWeightAt(h, x) > 0)),
          !c.root.visible)
        )
          continue;
        if (u && u.position.y < 3.3) {
          let d = -u.position.x,
            K = u.position.z,
            I = a - d,
            Z = m - K,
            V = Math.min(1, Math.max(0, ((h - d) * I + (x - K) * Z) / (I * I + Z * Z + 1e-4)));
          if (Math.hypot(h - d - V * I, x - K - V * Z) < 0.6 && V < 0.8) {
            c.root.visible = !1;
            continue;
          }
        }
        let M = Math.hypot(h - a, x - m),
          k = Math.max(0, 1 - M / 2.7);
        (c.root.position.set(
          h + ((h - a) / Math.max(0.01, M)) * k * 1.43,
          0.061 + groundHeightAt(h, x),
          x + ((x - m) / Math.max(0.01, M)) * k * 1.43,
        ),
          (c.root.rotation.y = Math.atan2(-c.dx, -c.dz) + (l > 1 ? MATH_PI : 0)),
          c.setPace ? c.setPace(c.speed * c.len) : c.animate(r * 1.4 + c.phase * 6));
      }
    },
  };
}
export var uk = `
 float h1(float n){return fract(sin(n*91.345)*47453.5453);}
 float h2(vec2 p){vec3 q=fract(p.xyx*vec3(.1031,.1030,.0973));q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}`;
export var y5 = `
 bool roofed(vec2 p){
  return abs(p.x-28.)<4.1&&p.y>-39.&&p.y<76.
   ||abs(p.x)<41.&&p.y<-53.&&p.y>-65.
   ||p.x>73.5&&p.x<82.&&abs(p.y+88.)<15.
   ||abs(p.x-103.)<2.4&&abs(p.y-69.9)<2.7
   ||abs(p.x-95.)<2.4&&abs(p.y+48.)<2.9
   ||abs(p.x)<6.8&&p.y<-49.&&p.y>-53.
   ||abs(p.x+7.)<5.1&&p.y>100.&&p.y<111.
   ||abs(p.x+7.)>8.43&&abs(p.x+7.)<19.5&&p.y>=111.&&p.y<126.
   ||abs(p.x+7.)<19.5&&p.y>125.6&&p.y<140.;
 }`;
export var Th = Array.from(
  {
    length: 12,
  },
  () => new THREE.Vector4(0, 0, -99, 0),
);
export var ck = new THREE.Vector4(999, 999, 0, 0.1);

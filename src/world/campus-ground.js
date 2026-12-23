/**
 * world/campus-ground
 * Ground plane, lawns and paving layout.
 * Auto-split from the production bundle; identifiers marked in docs/NAMING.md were renamed from minified names.
 */
import { VEHICLE_ROADS, WALKWAYS, ra } from "../data/campus-layout.js";
import { addCollider } from "../sim/ground-and-collision.js";
import {
  Ae,
  Ct,
  It,
  MATH_PI,
  Xt,
  addBeam,
  addBox,
  addCylinder,
  addGroundPlane,
  addMesh,
  addSphere,
  campusGroup,
  createGroup,
  ct,
  on,
  pickRandom,
  qt,
  seededRandom,
  wh,
} from "../render/scene-helpers.js";
import { oo, pn } from "./decor-and-characters.js";
import { n5 } from "./happiness-center.js";
import { FV, NV, UV, YV, ao, gm, ik, pm, qh, s5, t5, ta, ym } from "./props.js";
import { buildShuttle } from "./shuttle.js";
import {
  $V,
  Bf,
  buildPalmDriveMedian,
  buildRaisedFootpath,
  buildSolarWalk,
} from "./walkways-and-medians.js";
export function buildCampusGround() {
  addGroundPlane(campusGroup, oo, 0, 0, 0, 820, 820);
  for (let [n, s, r, a] of [
    [0, -66, 83, 53],
    [0, -45, 148, 10],
    [73, -85, 8, 48],
    [37, -20, 17, 60],
    [37, 36, 17, 61],
    [65, 50, 42, 49],
    [38, 162, 36, 34],
    [-74, 140, 55, 9],
    [-7, 98, 39, 10],
    [83, -28, 6, 25],
  ])
    addGroundPlane(campusGroup, pn, n, 0.011, s, r, a);
  (WALKWAYS.forEach((n, s) => {
    (n5(n, pn, 0.015 + s * 31e-5), YV(n, s));
  }),
    VEHICLE_ROADS.forEach(UV),
    $V(),
    buildRaisedFootpath(),
    buildPalmDriveMedian(),
    NV(),
    buildSolarWalk(),
    buildShuttle());
  for (let n = 0; n < 3; n++) {
    let s = 6 + n * 21,
      r = 122 + 0.11 * s;
    addBox(campusGroup, Ae, r, 3.28, s, 9.8, 0.161, 19.9).rotation.z = 0.08;
    for (let a = -9; a <= 9; a++)
      addBox(campusGroup, 3426401, r + 0.06, 3.373, s + a, 9.75, 0.043, 0.93).rotation.z = 0.08;
    for (let a of [-8, 0, 8])
      for (let m of [-1, 1])
        addBox(campusGroup, Ae, r + m * 3.55, 1.66, s + a, 0.141, 3.32 + 0.55 * m, 0.16);
    for (let a = -3; a <= 3; a++) {
      let m = createGroup(campusGroup, r, 0, s + a * 2.69, MATH_PI / 2);
      (addBox(m, pickRandom([It, wh, 7371650]), 0, 0.691, 0, 1.84, 0.84, 4.22),
        addBox(m, Xt, 0, 1.25, 0, 1.72, 0.68, 2.61),
        addBox(m, It, 0, 1.62, 0, 1.79, 0.068, 2.68),
        Ct(m, 0, 0, 3.27, 5.7));
    }
  }
  for (let n of [38, 48, 59, 89, 118]) ao(119, n, 8.95);
  for (let n of [-1, 1]) {
    for (let s = 0; s < 5; s++) FV(n * (24 + s * 3.35), -42.8, [0, 2, 1, 3, 4][s]);
    for (let s = 0; s < 4; s++) gm(n * (9 + 9.2 * s), -48.5);
    for (let s = 0; s < 2; s++) t5(n * (12 + s * 6.4), -47, 5.6);
    pm(n * 7.66, -46.3, 7.26);
    for (let s of [14, 22, 30]) (qh(n * s, -69), ao(n * s, -77, 4.9), ta(n * s, -79, 5.8, 1.3));
  }
  for (let n of [-1, 1]) {
    for (let s = 0; s < 3; s++) {
      let r = -7 + n * (6 + s * 6.1);
      (ta(r, 95.8, 4.9, 0.92), t5(r, 94.6, 4.7), s !== 2 && ao(r, 98.6, 4.42), gm(r + 1, 92.32));
    }
    for (let s = 0; s < 2; s++) ta(-74 + n * (6 + s * 6), 139.62, 5.96, 0.87);
    (pm(-74 + n * 10.33, 139.98, 9.21), gm(-74 + n * 12.21, 138.11));
    for (let s of [98, 107, 116, 124, 133]) {
      let r = n < 0 && s === 133;
      (ao(r ? -103.6 : -74 + n * 24, s, 7.33), ta(r ? -102.4 : -74 + n * 21.4, s, 1.12, 6.22));
    }
  }
  addGroundPlane(campusGroup, pn, 79, 0.049, 94.47, 32.46, 14.1);
  for (let n of [-1, 1]) {
    for (let s = 0; s < 13; s++) {
      let r = 79 + n * (4.83 + 0.65 * s);
      (ym(campusGroup, r, 0.322, 96.48, 0.79, 5),
        addSphere(campusGroup, s % 2 ? 4479273 : 3428651, r, 0.265, 96.49, 0.48, 0.238, 0.39, 1));
    }
    for (let s = 0; s < 8; s++)
      addBox(
        campusGroup,
        s % 2 ? 2763052 : 15576870,
        79 + n * (5.08 + s * 0.73),
        0.142,
        95.96,
        0.73,
        0.21,
        0.23,
      );
    for (let s = 0; s < 3; s++)
      addSphere(
        campusGroup,
        4879422,
        79 + n * 4.52,
        0.64 + s * 0.34,
        96.23,
        0.54 - s * 0.112,
        0.32,
        0.54 - s * 0.112,
        1,
      );
  }
  let o = (n, s, r, a) => addBeam(campusGroup, 5718836, n, s, r, a, 7),
    e = (n, s, r, a, m) => {
      let u = addMesh(campusGroup, ik, s5[m % 3], n, s, r);
      (u.rotation.set(0.45 + 0.56 * Math.sin(m * 3.8), m * 2.37, 0.46 * Math.sin(m * 7.2), "YXZ"),
        u.scale.set(a, a * 0.71, 1));
    },
    t = [-3.31, 4.32, 97.35];
  (o([-2.94, 0.045, 97.6], t, 0.187, 0.119),
    o(t, [-5.56, 5.66, 97.91], 0.139, 0.075),
    o([-5.56, 5.66, 97.91], [-9.14, 6.62, 97.41], 0.082, 0.019));
  for (let n = 0; n < 13; n++) {
    let s = n / 13,
      r = [
        -3.31 - 5.79 * s,
        4.32 + 2.28 * s + 0.49 * Math.sin(s * MATH_PI),
        97.35 + 0.4 * Math.sin(s * MATH_PI),
      ],
      a = [
        r[0] - 0.44 - 0.37 * Math.sin(n),
        r[1] + 0.32 + 0.45 * Math.sin(n * 4),
        r[2] + (n % 2 ? -1 : 1) * (1 + 0.77 * Math.cos(n)),
      ];
    o(r, a, 0.051, 0.017);
    for (let m = 0; m < 4; m++) {
      let u = [
        a[0] + 0.87 * Math.cos(m * 2.41 + n),
        a[1] - 0.38 * Math.sin(m * 1.7 + n),
        a[2] + 0.76 * Math.sin(m * 2.41 + n),
      ];
      (o(a, u, 0.018, 0.007),
        e(...u, 1.28, n * 4 + m),
        e((u[0] + a[0]) / 2, a[1] - 0.12, (u[2] + a[2]) / 2, 1.33, n * 4 + m + 8),
        e(...u, 1.09, n * 4 + m + 19),
        m < 2 && e((a[0] + r[0]) / 2, r[1] + 0.15, (a[2] + r[2]) / 2, 1.45, n * 3 + m));
    }
  }
  for (let n of [-1, 1]) {
    let s = -7 + n * 3.94;
    o([s, 0.04, 98.31], [s, 1.69, 98.31], 0.061, 0.026);
    for (let r = 0; r < 3; r++) {
      let a = 0.64 + 0.455 * r,
        m = 0.61 - 0.081 * r;
      addSphere(campusGroup, 3626278, s, a, 98.31, m, 0.263, m, 1);
      for (let u = 0; u < 12; u++)
        e(
          s + m * 0.73 * Math.cos(u * 2.4),
          a + 0.125 * Math.sin(u),
          98.31 + m * 0.73 * Math.sin(u * 2.4),
          0.665,
          u,
        );
    }
  }
  for (let n = -98; n < 91; n += 7.84)
    n > -88 &&
      [-74, -36, -7, 16, 28, 37, 58, 80].every((s) => Math.abs(s - n) > 4.1) &&
      (n > 65 && n < 70
        ? ao(68.34, 94.21, 9.48)
        : n < 65 &&
          ao(
            Math.abs(n + 7) < 7 ? -7 + 8 * Math.sign(n + 7) : n,
            92,
            6.73 + seededRandom() * 1.78,
          ));
  for (let n of [-7, 28, 79, -74])
    for (let s = -3; s <= 3; s++)
      addGroundPlane(campusGroup, 14342601, n + s * 0.59, 0.066, 82, 0.29, n > 57 ? 6.32 : 12.6);
  for (let n = 64; n < 95; n += 15) {
    let s = createGroup(campusGroup, n, 0, 77.3);
    (addCylinder(s, Ae, 0, 3.25, 0, 0.055, 0.108, 6.5),
      addBeam(s, Ae, [0, 6.3, 0], [0, 8.33, 2.04], 0.073, 0.049),
      addBox(s, Ae, 0, 8.37, 2.3, 0.39, 0.147, 0.92),
      addBox(s, qt, 0, 8.28, 2.37, 0.32, 0.051, 0.73),
      on(n, 8.28, 79.7, 3.5),
      addCollider(n, 77.3, 0.21, 0.21, 6.4));
  }
  for (let n = 0; n < 17; n++) {
    let s = -43 + n * 7,
      r = ra(s) + 6.2;
    (s < 60 && ao(r, s, 7 + seededRandom() * 3.6),
      ta(r + 1.03, s, 1, 6.7),
      n % 2 === 0 && gm(r + 1.4, s - 2),
      n % 3 === 1 && s < 58 && qh(r + 3.3, s, -MATH_PI / 2),
      n % 2 === 1 && Math.abs(s - 6) > 5 && Math.abs(s + 29) > 6 && ao(40.18, s, 5.97),
      n % 4 === 0 && qh(23.5, s, MATH_PI / 2));
  }
  for (let n of [-36, -20, -13, 17, 34, 54, 66])
    (pm(23, n, 5.24 + seededRandom() * 1.84), ta(23, n, 1.2, 4.3));
  for (let n of [-69, -62, -46, -38]) (pm(n, -46, 5.6), ao(n, -53, 7.43));
  for (let n of [-82, -51, -28, 8]) qh(n, 71.2);
  for (let n of [-59, 52, -84.2]) {
    let s = createGroup(campusGroup, n, 0, 74.75, MATH_PI / 2);
    (addBox(s, Ae, 0, 1.29, 0, 0.061, 2.58, 0.065), addBox(s, Ae, 0, 2.35, 0, 1.02, 1.19, 0.085));
    for (let r of [0, MATH_PI])
      (ct(s, "SPEED LIMIT", 0, 2.11, 0.06 * Math.cos(r), 0.94, 0.44, "#f6c444", "#161919", r),
        ct(s, "15", 0, 2.64, 0.06 * Math.cos(r), 0.94, 0.54, "#f6c444", "#171813", r));
    addCollider(n, 74.75, 0.2, 0.2, 2.95);
  }
  for (let [n, s] of [
    [-20, -41],
    [21, -41],
    [33, 15],
    [33, 53],
    [-65, 74],
    [55, 88],
    [-91, 125],
    [84, -12],
    [72, -62],
  ])
    (addCylinder(campusGroup, 2119495, n, 0.48, s, 0.335, 0.28, 0.9, 12),
      addCylinder(campusGroup, Ae, n, 0.97, s, 0.36, 0.36, 0.09, 12),
      ct(campusGroup, "UMT", n, 0.68, s + 0.35, 0.37, 0.18, "#1a5a46", "#ffffff"),
      addCollider(n, s, 0.66, 0.66, 1.3));
  for (let n of [-77, -82, -92, -97]) Bf(70.2, n);
  for (let n of [-32, -28, -24]) Bf(84.6, n);
  for (let n of [-91, -96, -101]) Bf(n, 135.9);
  for (let n = -107; n < 73; n += 14) gm(96 + 0.094 * n, n === -23 ? -29 : n);
  for (let n of [29, 70])
    for (let s = 0; s < 14; s++) addGroundPlane(campusGroup, It, 46 + s * 2.8, 0.036, n, 0.08, 5.2);
  for (let n of [151, 176])
    for (let s = 0; s < 13; s++) addGroundPlane(campusGroup, It, 20 + s * 2.8, 0.036, n, 0.08, 5.2);
  let i = [];
  for (let n = 0; n < 65; n++) {
    let s = n % 4,
      r = s === 0 ? 137 : s === 1 ? -182 : seededRandom() * 274 - 164,
      a = s === 2 ? -156 : s === 3 ? 221 : seededRandom() * 286 - 108,
      m = 4 + seededRandom() * 10,
      u = pickRandom([11375743, 12364697, 15257525, 13219746]);
    if (!i.some((c) => Math.abs(c[0] - r) < 16.2 && Math.abs(c[1] - a) < 15.4))
      if (
        (i.push([r, a]),
        addBox(campusGroup, u, r, m / 2, a, 15, m, 14),
        addBox(campusGroup, TV, r, m, a, 15.6, 0.24, 14.7),
        addBox(campusGroup, 8681056, r - 2.1, m + 0.83, a, 3, 1.7, 2.7),
        s === 0 || s === 1)
      )
        for (let c = 0; c < 4; c++)
          addBox(campusGroup, Xt, r, m * 0.67, a - 5 + c * 3.22, 15.14, 1.41, 1.51);
      else
        for (let c = 0; c < 4; c++)
          addBox(campusGroup, Xt, r - 5 + c * 3.22, m * 0.67, a, 1.51, 1.41, 14.14);
  }
}
var TV = 9598307;
export var Z5 = 13008206;
export var Xh = 2301476;
export var Fn = 1583171;
export var ia = 11890215;
export var os = 1448737;
export var ok = 11387846;

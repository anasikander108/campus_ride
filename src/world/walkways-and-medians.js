/**
 * world/walkways-and-medians
 * Solar walk, crossings, raised footpath, Palm Drive median.
 * Auto-split from the production bundle; identifiers marked in docs/NAMING.md were renamed from minified names.
 */
import { Bh, fk } from "../data/campus-layout.js";
import { addCollider } from "../sim/ground-and-collision.js";
import {
  Ae,
  Ct,
  It,
  MATH_PI,
  addBeam,
  addBox,
  addCylinder,
  addGroundPlane,
  addSphere,
  campusGroup,
  createGroup,
  ct,
  gn,
  on,
  pickRandom,
  qt,
  seededRandom,
} from "../render/scene-helpers.js";
import { pn } from "./decor-and-characters.js";
import { $h, Jh, ek, tk } from "./happiness-center.js";
import { ao, o5, pm, ym } from "./props.js";
export function buildSolarWalk() {
  for (let o of [25.93, 30.07]) addGroundPlane(campusGroup, pn, o, 0.049, 17, 3.79, 116);
  for (let o = 0; o < 23; o++) {
    let e = -36.5 + o * 5;
    if (![1, 2, 8, 9, 15, 16, 21, 22].includes(o)) {
      (addBox(campusGroup, $h, 28, 0.126, e, 0.94, 0.213, 4.95),
        addCollider(28, e, 1.24, 4.95, 0.48));
      for (let t = 0; t < 8; t++) {
        for (let i of [-1, 1])
          addBox(
            campusGroup,
            t % 2 ? 2434596 : 15381815,
            28 + 0.531 * i,
            0.166,
            e + (t - 3.5) * 0.619,
            0.17,
            0.256,
            0.621,
          );
        (addSphere(
          campusGroup,
          t % 2 ? 6849075 : 5206316,
          28,
          0.36,
          e + (t - 3.5) * 0.62,
          0.408,
          0.294,
          0.411,
          1,
        ),
          t % 2 === 0 &&
            addSphere(
              campusGroup,
              13860137,
              28,
              0.59,
              e + (t - 3.5) * 0.621,
              0.116,
              0.12,
              0.107,
              2,
            ));
      }
    }
  }
  for (let o of [-37, 74]) {
    addBox(campusGroup, It, 28, 3.66, o, 8.14, 0.58, 0.16);
    for (let e of [0, MATH_PI])
      ct(
        campusGroup,
        "C SOLAR",
        28,
        3.67,
        o + 0.11 * Math.cos(e),
        3.31,
        0.51,
        "#234773",
        "#fff",
        e,
      );
  }
  for (let o = 0; o < 24; o++) {
    let e = -39 + 5 * o;
    if (o < 23) {
      addBox(campusGroup, 5532797, 28, 3.74, e + 2.5, 8.1, 0.16, 5).rotation.z = -0.088;
      for (let t = -2; t <= 2; t++)
        addBox(campusGroup, 10070185, 28 + t, 3.646 - t * 0.088, e + 2.5, 0.034, 0.055, 5);
      for (let t = 0; t < 3; t++)
        addBox(campusGroup, 12108996, 28, 3.608, e + t * 1.667, 8, 0.072, 0.069).rotation.z =
          -0.088;
      for (let t = -2; t <= 2; t++)
        addBox(campusGroup, 6457250, 28 + t, 3.85 - 0.088 * t, e + 2.5, 0.025, 0.025, 5);
      ((addBox(campusGroup, It, 28, 3.87, e, 8.1, 0.063, 0.11).rotation.z = -0.088),
        addBox(campusGroup, Jh, 29.45, 3.39, e + 2.5, 0.085, 0.09, 4.96),
        addGroundPlane(campusGroup, ek, 28, 0.06, e + 2.5, 5, 5));
    }
    if (![2, 9, 16, 22].includes(o)) {
      for (let t of [-1, 1]) {
        let i = 28 + t * 3.91;
        (addBox(campusGroup, Ae, i, 3.58 - t * 0.344, e, 0.105, 0.235, 5.1),
          addBox(campusGroup, Ae, i, 1.59 - t * 0.172, e, 0.117, 3.37 - t * 0.344, 0.16));
        for (let n = 0; n < 7; n++) {
          let s = (r) => [
            i - t * 2.55 * (1 - Math.cos((r * MATH_PI) / 2)),
            1.18 + (2.33 - t * 0.22) * Math.sin((r * MATH_PI) / 2),
            e,
          ];
          addBeam(campusGroup, Ae, s(n / 7), s((n + 1) / 7), 0.076);
        }
        addCollider(i, e, 0.235, 0.236, 4);
      }
      o % 4 === 0 &&
        (ct(campusGroup, "UMT", 31.76, 1.276, e, 0.77, 1.23, "#184985", "#ffffff", -MATH_PI / 2),
        on(28, 3.26, e, 2));
    }
  }
}
export function Bf(o, e) {
  (addCylinder(campusGroup, gn, o, 0.87, e, 0.9, 0.9, 0.095),
    addCylinder(campusGroup, Ae, o, 0.44, e, 0.124, 0.15, 0.87));
  for (let t = 0; t < 4; t++) {
    let i = (t * MATH_PI) / 2,
      n = createGroup(campusGroup, o + Math.sin(i) * 1.21, 0, e + Math.cos(i) * 1.21, i);
    (addBox(n, Ae, 0, 0.51, 0, 0.47, 0.11, 0.47), addBox(n, Ae, 0, 0.78, 0.24, 0.47, 0.51, 0.06));
    for (let s of [-1, 1]) addBox(n, Ae, s * 0.19, 0.25, 0, 0.06, 0.5, 0.42);
  }
  addCollider(o, e, 2.4, 2.4, 1.1);
}
var i5 = 2026;
var yn = () => (i5 = (Math.imul(i5, 1664525) + 1013904223) >>> 0) / 4294967296;
var a5 = (o, e) =>
  addBeam(
    campusGroup,
    6245430,
    [o, 0, e],
    [o + (yn() - 0.5) * 0.05, 1.08 + yn() * 0.12, e + (yn() - 0.5) * 0.05],
    0.03,
    0.022,
    6,
  );
var Df = (o, e, t, i) => {
  for (let n of [0.36, 0.7, 1.02])
    addBeam(campusGroup, 6120294, [o, n, e], [t, n, i], 0.009, 0.009, 4);
};
export function $V() {
  let o = (m) => -98 + (74 - m) * 0.212,
    r = [
      [-4.2, -39.55, 4.2, -39.55],
      [24, 2.5, 24, 9.5],
    ],
    a = [-15, 13, 41, 69].map((m) => [23.5, m]);
  for (let [m, u, c, l, f] of [
    [o(-39.55), -39.55, 24, -39.55, "walk"],
    [24, -39.55, 24, 72.2, "walk"],
    [o(72.2), 72.2, o(-39.55), -39.55, "pave"],
  ]) {
    let h = c - m,
      x = l - u,
      M = Math.hypot(h, x),
      k = Math.atan2(h, x),
      d = Math.max(1, Math.round(M)),
      K = -x / M,
      I = h / M,
      Z = (m + c) / 2,
      V = (u + l) / 2;
    (Z + K + 36) * K + (V + I - 16) * I < 0 && ((K = -K), (I = -I));
    for (let j = 0; j < d; j++) {
      let S = (j + 0.5) / d;
      addBox(
        campusGroup,
        j % 2 ? 2302751 : 15905844,
        m + h * S,
        0.15,
        u + x * S,
        0.48,
        0.28,
        M / d + 0.04,
      ).rotation.y = k;
    }
    if (f === "pave") {
      addGroundPlane(
        createGroup(campusGroup, Z + K * 0.95, 0, V + I * 0.95, k),
        pn,
        0,
        0.034,
        0,
        1.6,
        M + 0.6,
      );
      continue;
    }
    let p = (j, S) => [m + h * j - K * S, u + x * j - I * S],
      v = (j, S) =>
        r.some(
          ([Y, N, T, Q]) =>
            Math.abs(j - (Y + T) / 2) <= Math.abs(T - Y) / 2 + 0.01 &&
            Math.abs(S - (N + Q) / 2) <= Math.abs(Q - N) / 2 + 0.01,
        );
    for (let j = 0; j < d; j++) {
      let S = (j + 0.5) / d,
        [Y, N] = p(S, 0.95);
      if (
        v(...p(S, 0)) ||
        (addGroundPlane(campusGroup, $h, Y, 0.02, N, 1.15, M / d + 0.02, k),
        a.some(([Q, G]) => Math.hypot(Y - Q, N - G) < 1.6))
      )
        continue;
      let T = 0.62 + yn() * 0.42;
      (ym(campusGroup, Y + (yn() - 0.5) * 0.45, T * 0.55, N + (yn() - 0.5) * 0.45, T, 3),
        yn() < 0.12 &&
          addBeam(
            campusGroup,
            7166531,
            [Y, 0, N],
            [Y + (yn() - 0.5) * 0.3, 1.1 + yn() * 0.6, N + (yn() - 0.5) * 0.3],
            0.02,
            0.012,
            4,
          ));
    }
    let _ = 1.58 / M,
      R = 1 - _,
      y = Math.max(1, Math.round((M * (R - _)) / 2.4)),
      w = null;
    for (let j = 0; j <= y; j++) {
      let S = _ + ((R - _) * j) / y,
        [Y, N] = p(S, 1.58),
        T = v(...p(S, 0));
      if ((T || a5(Y, N), w !== null && (T || j === y))) {
        let [Q, G] = p(w, 1.58),
          [B, ee] = T ? p(_ + ((R - _) * (j - 1)) / y, 1.58) : [Y, N];
        (Math.hypot(B - Q, ee - G) > 0.5 && Df(Q, G, B, ee), (w = null));
      }
      !T && w === null && (w = S);
    }
  }
}
export function buildRaisedFootpath() {
  let o = Bh,
    e = o.z1 - o.z0,
    t = (o.z0 + o.z1) / 2,
    i = 11052445,
    n = [o.x0, ...o.gaps.flatMap(([a, m]) => [a - m, a + m]), o.x1];
  for (let a = 0; a < n.length; a += 2) {
    let m = n[a],
      u = n[a + 1],
      c = u - m,
      l = (m + u) / 2;
    for (let h = 0; h < 6; h++) {
      let x = (o.rise * (h + 1)) / 6;
      addBox(campusGroup, i, l, x / 2, t - 0.15, c - (2 * o.ramp * h) / 5, x, e - 0.3);
    }
    let f = Math.round(c / 0.55);
    for (let h = 0; h < f; h++) {
      let x = m + ((h + 0.5) * c) / f,
        M = o.rise * Math.min(1, (x - m) / o.ramp, (u - x) / o.ramp);
      M < 0.03 ||
        (addBox(
          campusGroup,
          h % 2 ? 2500389 : 15117621,
          x,
          M / 2 + 0.008,
          o.z1 - 0.15,
          c / f + 0.004,
          M + 0.016,
          0.3,
        ),
        addBox(campusGroup, tk, x, M / 2 + 0.004, o.z0 + 0.05, c / f + 0.004, M + 0.008, 0.1),
        h % 4 === 0 &&
          M >= o.rise &&
          (addBox(
            campusGroup,
            9144448,
            x,
            o.rise + 0.001,
            t - 0.15,
            0.02,
            0.004,
            e - 0.5,
          ).castShadow = !1));
    }
  }
  let s = o.z0 - 0.16,
    r = [
      [o.x0 + 1, -9.8],
      [-4.2, 24 - 1.58],
    ];
  for (let [a, m] of r) {
    let u = Math.max(1, Math.round((m - a) / 2.4));
    for (let c = 0; c <= u; c++) a5(a + ((m - a) * c) / u, s);
    Df(a, s, m, s);
  }
  Df(24 - 1.58, 72.2 - 1.58, 24 - 1.58, s);
  for (let a = -90; a < 20; a += 8.6) {
    if (Math.abs(a + 7) < 5) continue;
    ao(a, 69.4, 7.4 + yn() * 2.2);
    let m = a + 4.3;
    if (Math.abs(m + 7) > 4 && m < 21)
      for (let u = 0; u < 3; u++)
        addSphere(
          campusGroup,
          pickRandom(o5),
          m + (yn() - 0.5) * 0.5,
          0.45 + u * 0.34,
          70.3,
          0.75 - u * 0.17,
          0.42,
          0.75 - u * 0.17,
          1,
        );
  }
  for (let a of [-87, -60, -36, -16, 3, 20]) {
    let m = createGroup(campusGroup, a, 0, 71.75);
    (addCylinder(m, 1922728, 0, 0.47, 0, 0.27, 0.24, 0.94, 14),
      addBox(m, 1525645, 0, 0.96, 0, 0.6, 0.06, 0.6),
      addCollider(a, 71.75, 0.6, 0.6, 1));
  }
}
export function buildPalmDriveMedian() {
  let { z: o, half: e, segments: t } = fk,
    i = 10177335;
  for (let [a, m] of t) {
    let u = m - a,
      c = (a + m) / 2;
    for (let l of [-1, 1])
      (addBox(campusGroup, i, c, 0.09, o + l * (e - 0.06), u, 0.18, 0.12),
        addBox(
          campusGroup,
          i,
          a + (m > a ? 0.06 : 0) + (l < 0 ? 0 : u - 0.12),
          0.09,
          o,
          0.12,
          0.18,
          e * 2,
        ));
    (addGroundPlane(campusGroup, $h, c, 0.17, o, u - 0.2, e * 2 - 0.2),
      addBox(campusGroup, 3825450, c, 0.55, o, u - 0.5, 0.76, e * 2 - 0.36));
    for (let l = a + 0.55; l < m - 0.5; l += 0.7)
      for (let f of [-1, 0, 1])
        ym(campusGroup, l + (yn() - 0.5) * 0.3, f ? 0.62 : 0.95, o + f * 0.42, 0.78, 2);
    (Ct(campusGroup, c, o, u, e * 2 + 0.8), addCollider(c, o, u, e * 2, 1.2));
    for (let l = a + 3; l < m - 2; l += 7.84) pm(l, o, 9.6 + seededRandom() * 2.2);
    for (let l = a + 8; l < m - 3; l += 17.4) {
      addCylinder(campusGroup, 2042703, l, 4.6, o, 0.07, 0.12, 9.2);
      for (let h of [-1, 1])
        (addBeam(campusGroup, 2042703, [l, 8.9, o], [l, 10.4, o + h * 2.3], 0.06, 0.045),
          addBox(campusGroup, 2042703, l, 10.42, o + h * 2.62, 0.36, 0.12, 0.82),
          addBox(campusGroup, qt, l, 10.35, o + h * 2.66, 0.28, 0.04, 0.66),
          on(l, 10.3, o + h * 2.7, 3.5));
      addCollider(l, o, 0.3, 0.3, 10);
    }
  }
  let n = -10.6 - 0.5,
    s = createGroup(campusGroup, n, 0, o, -MATH_PI / 2);
  for (let a of [-1, 1]) addBox(s, 3159610, a * 0.62, 1.6, 0, 0.07, 3.2, 0.07);
  let r = [
    "SOUTH GATE",
    "STD BUILDING",
    "MOSQUE",
    "ADMIN BUILDING",
    "MAIN BUILDING",
    "LIBRARY",
    "SEN BUILDING",
    "SST-2",
  ];
  addBox(s, 1785720, 0, 2.1, 0, 1.3, 2.25, 0.05);
  for (let [a, m] of r.entries())
    for (let u of [0, MATH_PI])
      ct(s, m, 0, 3.07 - a * 0.27, 0.03 * Math.cos(u), 1.18, 0.22, "#1d4a8c", "#fff", u);
}

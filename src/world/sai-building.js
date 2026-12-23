/**
 * world/sai-building
 * School of AI (SAI) building with steps and ramps.
 * Auto-split from the production bundle; identifiers marked in docs/NAMING.md were renamed from minified names.
 */
import * as THREE from "three";
import { Dh } from "../data/campus-layout.js";
import { addCollider } from "../sim/ground-and-collision.js";
import {
  Ct,
  It,
  Jt,
  MATH_PI,
  Xt,
  addBeam,
  addBox,
  addCylinder,
  addPlane,
  campusGroup,
  createCanvasTexture,
  createGroup,
  createMaterial,
  ct,
  qt,
} from "../render/scene-helpers.js";
import { ro, tr } from "./gates-and-aircraft.js";
import { ui } from "./main-building.js";
import { so } from "./academic-blocks.js";
export function buildSaiBuilding() {
  let {
      x: o,
      z: e,
      rise: t,
      run: i,
      half: n,
      span: s,
      steps: r,
      landing: a,
      rampFront: m,
      rampBack: u,
    } = Dh,
    c = createGroup(campusGroup, o, 0, e, MATH_PI),
    l = 15129022,
    f = 15918799,
    h = 9732974,
    x = 5259323,
    M = 4470328,
    k = 2435888,
    d = createMaterial(16774870, {
      emissive: 16763257,
      emissiveIntensity: 0.78,
    }),
    K = (w, j, S, Y, N) => addCollider(o - w, e - j, S, Y, N),
    I = (w, j, S, Y, N, T, Q) => addBox(c, Q, w, j, S, Y, N, T),
    Z = (w, j, S, Y, N, T = 0.04) => I(w, j, S, Y, N, T, h);
  function V(w, j, S, Y, N) {
    (I(w, j - 0.19, S, Y - 0.22, 0.29, N - 0.2, x),
      I(w, j, S, Y, 0.14, N, M),
      I(w, j + 0.092, S, Y - 0.07, 0.054, N - 0.06, 8876125));
    for (let T = 1; T <= Math.round(Y / 1.75); T++)
      addCylinder(
        c,
        d,
        w - Y / 2 + (Y * T) / (Math.round(Y / 1.75) + 1),
        j - 0.357,
        S + N * 0.3,
        0.053,
        0.053,
        0.025,
      );
  }
  function p(w, j, S, Y, N) {
    for (let T of [-1, 1])
      (I(w + T * (S / 2 + 0.085), j + Y / 2, N, S > 0.9 ? 0.16 : 0.085, Y, 0.19, f),
        Z(w + T * (S / 2 + 0.012), j + Y / 2, N + 0.092, 0.024, Y));
    (I(w, j + Y, N, S + 0.34, 0.14, 0.21, f),
      I(w, j - 0.025, N, S + 0.42, 0.14, 0.33, h),
      I(w, j + 0.044, N, S + 0.37, 0.056, 0.38, l));
  }
  function v(w, j, S, Y, N) {
    let T = S / 2,
      Q = Y - S * 0.55;
    (I(w, j + Y / 2, N, S + 0.04, Y, 0.09, Jt),
      I(w, j + Y / 2, N + 0.066, 0.045, Y - 0.04, 0.045, k));
    for (let G = j + 0.84; G < j + Q + 0.03; G += 1.17) I(w, G, N + 0.068, S, 0.047, 0.062, k);
    (so(c, w, N + 0.136, S + 0.07, Y, Q, T * 0.99, Y - Q - 0.014, x, 0.062, 0, j),
      so(c, w, N + 0.213, S + 0.16, Y + 0.045, Q + 0.036, T + 0.042, Y - Q, l, 0.092, 0, j),
      p(w, j, S + 0.15, Y + 0.12, N + 0.201));
  }
  function _(w, j, S, Y, N, T) {
    for (let Q = 0; Q < T; Q++) {
      let G = (Q * MATH_PI) / T,
        B = ((Q + 1) * MATH_PI) / T + 1e-4,
        ee = new THREE.Shape();
      (ee.absarc(0, 0, Y + N, G, B, !1),
        ee.absarc(0, 0, Y, B, G, !0),
        ee.closePath(),
        tr(c, ee, Q % 2 ? f : 6443596, w, j, S, 0.25),
        addBeam(
          c,
          x,
          [w + Y * Math.cos(G), j + Y * Math.sin(G), S + 0.004],
          [w + (Y + N) * Math.cos(G), j + (Y + N) * Math.sin(G), S + 0.004],
          0.012,
        ));
    }
  }
  for (let w of [-1, 1]) {
    let j = w * 11.65;
    (V(j, 19.89, 0.46, 11.38, 1.57),
      V(j, 16.28, 0.51, 11.34, 1.63),
      I(j, 1.1, 0.11, 10.7, 2.2, 0.28, 13086866));
    for (let S = 0; S < 18; S++) Z(j, 2.2 + S * 0.75, 0.018, 10.6, 0.019);
    for (let S = 0; S < 2; S++) {
      let Y = w * (7.27 + S * 1.03);
      for (let [N, T] of [
        [2.96, 5.06],
        [8.57, 7.09],
        [16.66, 2.43],
      ]) {
        (ui(c, Y, N - 0.08, 0.155, 0.68, T + 0.2, x), ui(c, Y, N, 0.199, 0.56, T, Jt));
        for (let Q of [-1, 1]) I(Y + Q * 0.333, N + T * 0.48, 0.253, 0.082, T - 0.19, 0.145, f);
        _(Y, N + T - 0.29, 0.292, 0.287, 0.112, 7);
        for (let Q = 1; Q < T - 0.36; Q += 1.19) I(Y, N + Q, 0.25, 0.56, 0.052, 0.06, k);
      }
    }
    for (let S of [2.83, 8.39]) I(w * 7.81, S, 0.32, 2.31, 0.17, 0.83, l);
    for (let S of [10.04, 12.83, 15.43]) {
      for (let Y = 0; Y < 3; Y++) {
        let N = 9.02 + Y * 3.61;
        (I(S * w, N, 0.12, 1.78, 1.94, 0.17, h),
          I(S * w, N, 0.224, 1.55, 1.68, 0.08, Y % 2 ? Jt : Xt),
          I(S * w, N, 0.283, 0.044, 1.68, 0.06, k),
          p(S * w, N - 0.91, 1.69, 1.84, 0.275));
      }
      (I(S * w, 17.8, 0.129, 1.23, 1.59, 0.2, Jt),
        p(S * w, 17, 1.28, 1.64, 0.26),
        ui(c, S * w, 1.79, 0.148, 1.65, 4.97, x),
        ui(c, S * w, 1.93, 0.222, 1.48, 4.72, Jt),
        _(S * w, 5.91, 0.383, 0.759, 0.19, 9));
      for (let Y = 1; Y < 4; Y++) I(S * w, 1.9 + Y, 0.29, 1.52, 0.06, 0.058, k);
      (I(S * w, 4.19, 0.29, 0.052, 4.49, 0.058, k), I(S * w, 1.83, 0.3, 1.93, 0.16, 0.58, l));
    }
  }
  (I(0, 13.36, 0.94, 12.57, 16.21, 1.88, l),
    V(0, 21.57, 1.63, 13.16, 3.63),
    v(0, 17.62, 2.47, 2.92, 1.94));
  for (let w of [-1, 1]) {
    let j = w * 4.64;
    (v(j, 16.41, 2.17, 3.96, 1.94),
      I(j, 16.27, 2.07, 2.75, 0.28, 0.58, 13350036),
      I(j, 10.52, 2.02, 2.42, 10.55, 0.34, h),
      ui(c, j, 5.44, 2.21, 2.14, 10.19, Jt));
    for (let S of [8.6, 11.83])
      (I(j, S, 2.27, 2.12, 0.87, 0.18, l), Z(j, S + 0.48, 2.37, 2.13, 0.066));
    for (let S of [7.33, 10.45, 13.39]) I(j, S, 2.26, 2.16, 0.052, 0.08, k);
    I(j, 10.43, 2.247, 0.046, 10.01, 0.052, k);
    for (let S of [-1, 1]) I(j + S * 1.16, 10.08, 2.26, 0.177, 9.83, 0.28, f);
    _(j, 14.55, 2.49, 1.063, 0.196, 9);
  }
  (I(0, 10.81, 2.041, 6.34, 11.21, 0.28, h), ui(c, 0, 5.16, 2.288, 4.49, 10.18, Jt));
  for (let w = -1; w <= 1; w++) I(w * 1.12, 10.01, 2.335, 0.048, 9.71, 0.075, k);
  for (let w = 0; w < 8; w++) {
    let j = 5.84 + 1.23 * w;
    I(0, j, 2.34, j > 14 ? 2.89 : 4.51, 0.06, 0.074, k);
  }
  for (let w = 0; w < 16; w++) {
    let j = (S) => [
      1.85 * Math.sin((S * MATH_PI) / 8),
      12.97 + 1.85 * Math.cos((S * MATH_PI) / 8),
      2.408,
    ];
    addBeam(c, 4603446, j(w), j(w + 5), 0.018, 0.018, 6);
  }
  _(0, 13.14, 2.77, 2.227, 0.78, 9);
  for (let w of [-1, 1]) {
    (I(w * 3.23, 10.87, 2.43, 0.39, 11.46, 1.16, l),
      I(w * 3.04, 10.75, 2.93, 0.086, 11.16, 0.18, f));
    let j = createGroup(c, w * 2.62, 5.37, 2.56);
    ro(j, 0, 0, 7.77, 0.37, l);
    for (let S of [0.23, 0.42, 7.34, 7.63]) addCylinder(j, f, 0, S, 0, 0.427, 0.427, 0.073, 28);
  }
  (I(0, 16.65, 2.44, 6.87, 0.61, 1.13, l),
    Z(0, 16.31, 2.98, 6.38, 0.083),
    I(0, 3.32, 0.1, 12.53, 3.61, 0.19, 3287077));
  for (let w = -5; w <= 5; w++) {
    let j = w * 1.12;
    (I(j, 3.03, 0.198, 1.083, 2.47, 0.05, Math.abs(w) > 2 ? 5783866 : Xt),
      I(j, 4.405, 0.198, 1.07, 0.394, 0.052, 4801605),
      I(j, 2.018, 0.243, 1.066, 0.045, 0.05, 9339250),
      I(j, 3.11, 0.248, 1.076, 0.065, 0.036, 10195845));
  }
  for (let w of [-1, 1]) {
    (I(w * 2.89, 3.17, 0.77, 0.35, 2.9, 1.47, l), I(w * 4.68, 3.3, 0.312, 1.98, 2.36, 0.12, x));
    for (let j = -5; j <= 5; j++) I(w * 4.68 + j * 0.164, 3.26, 0.39, 0.069, 2.35, 0.075, 9531478);
  }
  (I(0, 4.32, 1.35, 6.21, 0.61, 0.42, 11967871),
    ct(c, "SCHOOL OF ARTIFICIAL INTELLIGENCE", 0, 4.29, 1.58, 2.79, 0.28, "#19223c", "#ebdabd"));
  for (let w = -2; w <= 2; w++) I(w * 1.2, 3.994, 1.38, 0.57, 0.028, 0.068, qt);
  for (let w = -5; w <= 5; w++) I(w * 1.12, 3.37, 0.26, 0.058, 3.34, 0.126, x);
  for (let w of [-1.16, -0.14, 0.14, 1.16]) I(w, 2.79, 0.36, 0.047, 0.75, 0.079, 13216370);
  (I(0, 4.12, 0.26, 12.61, 0.081, 0.14, x),
    I(0, 4.99, 2.38, 12.96, 0.33, 4.9, 12955024),
    I(0, 5.27, 4.82, 13.08, 0.38, 0.24, M),
    I(0, 5.08, 5.04, 7.99, 0.8, 0.68, 6837320),
    I(0, 5.54, 5.047, 8.15, 0.14, 0.87, M),
    I(0, 4.68, 5.04, 8.06, 0.082, 0.79, 3089699));
  for (let w of [-1, 1])
    (I(w * 3.62, 3.31, 4.49, 0.57, 3.42, 0.65, l),
      I(w * 3.62, 4.65, 4.49, 0.76, 0.23, 0.83, f),
      K(w * 3.62, 4.49, 0.57, 0.65, 4.77),
      I(w * 6.1, 3.18, 1.14, 0.46, 3.49, 2.24, l),
      K(w * 6.1, 1.14, 0.46, 2.24, 5));
  for (let w = -3; w <= 3; w++)
    for (let j of [1.36, 3.52]) addCylinder(c, qt, w * 1.65, 4.806, j, 0.15, 0.15, 0.041, 16);
  let R = createCanvasTexture(1024, 328, (w) => {
    ((w.fillStyle = "#f5f5ee"),
      w.fillRect(0, 0, 1024, 328),
      w.translate(1024, 0),
      w.scale(-1, 1),
      (w.fillStyle = "#15274b"),
      (w.font = "900 209px Arial"),
      w.fillText("UMT", 51, 223, 453),
      w.fillRect(529, 54, 5, 172),
      (w.font = "500 198px Arial"),
      w.fillText("S A I", 570, 222, 392),
      (w.font = "bold 39px Arial"),
      w.fillText("SCHOOL OF ARTIFICIAL INTELLIGENCE", 59, 288, 908));
  });
  addPlane(
    c,
    createMaterial(It, {
      map: R,
      emissiveMap: R,
      emissive: 8948888,
    }),
    0,
    5.082,
    5.401,
    2.36,
    0.755,
  );
  for (let w of [-0.94, 0.94]) addBox(c, qt, w, 5.525, 5.53, 0.19, 0.045, 0.12);
  I(0, t / 2, a / 2, n * 2, t, a, l);
  let y = i / r;
  for (let w = 0; w < r; w++) {
    let j = (t * (w + 1)) / r,
      S = a + i - (w + 0.5) * y;
    (I(0, j / 2, S, n * 2, j, y + 0.002, 12889744),
      I(0, j - 0.018, S + 0.016, n * 2 + 0.015, 0.036, y + 0.037, f),
      Z(0, j - 0.052, S + y / 2 + 0.008, n * 2, 0.019, 0.017));
    for (let Y = -3; Y <= 3; Y++) Z(Y * 1.08, j + 0.002, S, 0.008, 0.003, y);
  }
  for (let w of [-1, 1]) {
    let j = Math.atan2(t, s),
      S = Math.hypot(s, t),
      Y = w * (n + s / 2),
      N = createGroup(c, Y, t / 2, (m + u) / 2);
    ((N.rotation.z = -w * j), addBox(N, l, 0, -0.12, 0, S, 0.24, m - u));
    for (let Q of [m, u])
      (addBox(N, l, 0, 0.135, Q - N.position.z, S, 0.42, 0.16),
        addBox(N, f, 0, 0.371, Q - N.position.z, S, 0.058, 0.19),
        K(Y, Q, s, 0.16, t + 0.4));
    for (let Q = -4; Q <= 4; Q++) addBox(N, h, (Q * S) / 10, 0.004, 0, 0.016, 0.009, m - u);
    for (let Q of [n + 0.34, n + s - 0.64]) I(w * Q, 0.39, 2.47, 0.24, 0.89, 1.89, x);
    (K(Y, u / 2, s, u, t), K(w * n, (a + m) / 2, 0.11, a - m, t), K(w * n, a + i / 2, 0.115, i, t));
    let T = 5328714;
    for (let Q = 0; Q <= 5; Q++)
      addBeam(
        c,
        T,
        [w * n, 0.13 + (t * Q) / 5, a + i * (1 - Q / 5)],
        [w * n, 0.94 + (t * Q) / 5, a + i * (1 - Q / 5)],
        0.027,
      );
    addBeam(c, T, [w * n, 0.94, a + i], [w * n, t + 0.94, a], 0.043);
  }
  Ct(c, 0, 4, 23, 12, 0.063);
}

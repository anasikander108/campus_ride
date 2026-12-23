/**
 * world/academic-blocks
 * Generic academic block builder (plain/tower/SEN/library).
 * Auto-split from the production bundle; identifiers marked in docs/NAMING.md were renamed from minified names.
 */
import * as THREE from "three";
import { BUILDING_FOOTPRINTS } from "../data/campus-layout.js";
import { addCollider } from "../sim/ground-and-collision.js";
import {
  Ae,
  Ar,
  Ct,
  It,
  Jt,
  MATH_PI,
  Wo,
  Xt,
  addBeam,
  addBox,
  addCylinder,
  addSphere,
  campusGroup,
  createGroup,
  ct,
  gn,
  li,
  qt,
  seededRandom,
} from "../render/scene-helpers.js";
import { buildJamiaMasjid } from "./jamia-masjid.js";
import { BI, No, PI, buildMainGate, dV, ro, tr } from "./gates-and-aircraft.js";
import { KV, Pf, buildMainBuilding, ui } from "./main-building.js";
import { buildSaiBuilding } from "./sai-building.js";
import { buildDesignSchool } from "./design-school.js";
import { buildSs2Building } from "./ss2.js";
import { buildCafeteria } from "./cafeteria.js";
import { buildHappinessCenter, vV } from "./happiness-center.js";
function buildAcademicBlock(o, e, t, i, n, s, r, a = "plain") {
  let m = createGroup(campusGroup, o, 0, e, s),
    u = i / 2,
    c = a === "tower",
    l = a === "sen" || a === "lib",
    f = c ? 14997694 : l ? 15127481 : 14799290;
  (addBox(m, f, 0, n / 2, 0, t, n, i), addBox(m, BI, 0, 0.29, 0, t + 0.28, 0.58, i + 0.28));
  for (let [x, M, k] of [
    [n - 0.36, 0.51, No],
    [n, 0.81, gn],
    [n + 0.22, 0.66, li],
  ])
    addBox(m, k, 0, x, 0, t + M, 0.24, i + M);
  if ((Pf(m, t, i, n), t > 17))
    for (let [x, M] of [
      [1, 1],
      [-1, -1],
    ])
      (addCylinder(
        m,
        x > 0 ? 1909286 : 3100538,
        x * (t / 2 - 1.1),
        n + 0.92,
        M * (i / 2 - 1.1),
        0.55,
        0.6,
        1.3,
        16,
      ),
        addCylinder(
          m,
          1382684,
          x * (t / 2 - 1.1),
          n + 1.62,
          M * (i / 2 - 1.1),
          0.2,
          0.28,
          0.12,
          12,
        ),
        addBox(m, 7170660, x * (t / 2 - 1.1), n + 0.3, M * (i / 2 - 1.1), 1.4, 0.12, 1.4));
  t > 24 &&
    !c &&
    (addBox(m, f, -(t / 2 - 1.6), n + 1.25, 0, 2.4, 2.2, 2.6),
    addBox(m, gn, -(t / 2 - 1.6), n + 2.4, 0, 2.7, 0.16, 2.9));
  for (let [x, M] of [
    [1, 1],
    [1, -1],
    [-1, 1],
    [-1, -1],
  ])
    addCylinder(m, 9406330, x * (t / 2 + 0.08), n / 2, M * (i / 2 + 0.08), 0.075, 0.075, n, 8);
  let h = Math.floor(n / 3.55);
  for (let x = 0; x < 4; x++) {
    let M = (x % 2 ? t : i) / 2,
      k = x % 2 ? i : t,
      d = createGroup(m, 0, 0, 0, (x * MATH_PI) / 2),
      K = Math.floor((k - 1) / 3.56);
    if (!(a === "sai" && x === 0))
      if (l && x !== 2) {
        let I = k / (K + 1);
        for (let Z = 1; Z <= K; Z++) {
          let V = I * Z - k / 2;
          if (x === 0 && Math.abs(V) < 5.1) continue;
          let p = x === 0 ? 1.18 : 2.17;
          (ui(d, V, 2.7, M + 0.12, p, n - 7.45, gn),
            ui(d, V, 2.83, M + 0.2, p - 0.26, n - 7.8, Jt));
          for (let v = 6; v < n - 5.6; v += 3.3)
            addBox(d, Ae, V, v, M + 0.25, p - 0.13, 0.12, 0.09);
          for (let v of [-0.5, 0.5]) ui(d, V + v, n - 3.07, M + 0.13, 0.52, 1.37, Ae);
        }
        addBox(d, No, 0, n - 3.95, M + 0.15, k, 0.17, 0.33);
      } else {
        for (let I = 0; I < K; I++) {
          let Z = k * ((I + 0.5) / K - 0.5);
          if (c && (I === 0 || I === K - 1)) {
            addBox(d, Jt, Z, n * 0.53, M + 0.17, 2.36, n * 0.87, 0.4);
            for (let V = 1; V < h; V++) addBox(d, Ae, Z, (V * n) / h, M + 0.42, 2.45, 0.16, 0.16);
            continue;
          }
          for (let V = 0; V < h; V++) {
            if (!x && V < 2 && Math.abs(Z) < 3) continue;
            let p = ((V + 0.54) * n) / h;
            ((c || V === h - 1) && x !== 2
              ? (ui(d, Z, p - 1.05, M + 0.1, 1.94, 2.45, No),
                ui(d, Z, p - 0.95, M + 0.18, 1.62, 2.21, V % 3 === 0 ? Jt : Xt))
              : (addBox(d, BI, Z, p, M + 0.05, 1.98, 1.96, 0.12),
                addBox(d, seededRandom() < 0.46 ? Jt : Xt, Z, p, M + 0.14, 1.72, 1.74, 0.12)),
              addBox(d, No, Z, p - 1, M + 0.16, 2.16, 0.13, 0.37),
              addBox(d, Ae, Z, p, M + 0.21, 0.072, 1.73, 0.08),
              !c &&
                x &&
                V > 0 &&
                KV(Math.sin(o * 1.7 + e * 3.1 + Z * 12.9 + p * 7.3 + x * 5.7) * 43758.5) < 0.24 &&
                (addBox(d, 14473421, Z + 0.55, p - 1.52, M + 0.42, 0.86, 0.56, 0.34),
                (addCylinder(
                  d,
                  3882818,
                  Z + 0.42,
                  p - 1.52,
                  M + 0.6,
                  0.19,
                  0.19,
                  0.02,
                  12,
                ).rotation.x = MATH_PI / 2),
                addBox(d, 10130826, Z + 0.55, p - 1.84, M + 0.3, 0.9, 0.05, 0.5)));
          }
        }
        if (c)
          for (let I = 1; I < h; I++)
            addBox(d, I % 3 ? No : gn, 0, (I * n) / h, M + 0.18, k, 0.21, 0.4);
      }
  }
  if (a === "sai") return m;
  if (l) {
    (addBox(m, li, 0, n * 0.45, u + 0.47, 11.4, n * 0.9, 1.27),
      addBox(m, gn, 0, n * 0.9, u + 0.57, 11.99, 0.38, 2));
    for (let x = -1; x <= 1; x++) {
      (ui(m, x * 2.46, 2.96, u + 1.21, 2.23, n * 0.9 - 6, gn),
        ui(m, x * 2.46, 3.12, u + 1.29, 1.96, n * 0.9 - 6.32, Jt));
      for (let M = 0; M < 4; M++) addBox(m, Ae, x * 2.46, 4 + M * 2.46, u + 1.39, 2, 0.1, 0.08);
      addBox(m, Ae, x * 2.46, 8.35, u + 1.38, 0.075, 10.3, 0.08);
    }
    for (let x of [-1, 1]) {
      for (let M = 0; M < 14; M++)
        addBox(
          m,
          Ar,
          x * (2.4 + M * 0.38),
          1.36 - M * 0.094,
          u + 2.62,
          0.39,
          2.72 - M * 0.188,
          2.59,
        );
      for (let M = 0; M <= 13; M++)
        addBeam(
          m,
          Ae,
          [x * (2.4 + M * 0.38), 2.6 - M * 0.188, u + 3.92],
          [x * (2.4 + M * 0.38), 3.61 - M * 0.188, u + 3.92],
          0.035,
        );
      (addBeam(m, Ae, [x * 2.4, 3.61, u + 3.92], [x * 7.54, 1.06, u + 3.92], 0.069),
        ct(m, x > 0 ? "UMT" : "1990", x * 4.67, 8, u + 1.19, 1.55, 8));
    }
    (addBox(m, Ar, 0, 2.72, u + 2.6, 4.72, 0.27, 2.73),
      addSphere(m, qt, 0, n * 0.9 - 1.58, u + 1.15, 0.62, 0.62, 0.1),
      addCollider(o - i / 2 - 1.88, e, 3.9, 15.7, 3.8));
  } else {
    (ui(m, 0, 0, u + 0.16, 5, 6.21, No), ui(m, 0, 0, u + 0.24, 4.44, 5.92, Xt));
    for (let x of [-1, 1]) ro(m, x * 2.71, u + 0.44, 5.42, 0.23);
    addBox(m, Wo, 0, 5.52, u + 0.4, 6.24, 0.24, 1.41);
  }
  addBox(m, Xt, 0, 1.39, u + 1.16, 3.8, 2.78, 0.24);
  for (let x = -2; x <= 2; x++) addBox(m, li, x * 0.9, 1.42, u + 1.32, 0.08, 2.81, 0.14);
  return (
    ct(m, r, 0, l ? 3.3 : 4, u + 1.46, Math.max(4.7, r.length * 0.42), 0.95),
    Ct(m, 0, u, t * 1.7, 9),
    c &&
      (addBox(m, li, 0, n + 1, 0, t * 0.77, 2, i * 0.7),
      ct(m, "UMT", 0, n - 1.67, u + 0.56, 5, 1.69)),
    m
  );
}
function LI(o, e, t, i, n = 0) {
  let s = createGroup(campusGroup, o, 0, e, n);
  (addBox(s, li, 0, 2.12, 0, t, 4.24, 6),
    addCollider(o, e, Math.abs(n) === MATH_PI / 2 ? 6 : t, Math.abs(n) === MATH_PI / 2 ? t : 6));
  for (let r of [0, MATH_PI]) {
    let a = createGroup(s, 0, 0, 0, r);
    (addBox(a, 3425362, 0, 2, 3.08, t - 0.6, 3.56, 0.2),
      addBox(a, Jt, 0, 1.54, 3.19, t - 1.4, 2.33, 0.09));
    for (let m = 0; m < t - 1; m++)
      addBox(a, m % 2 ? 1330786 : 16573629, m - t / 2 + 1, 3.24, 3.77, 1, 0.18, 1.82).rotation.x =
        0.2;
    ct(a, i, 0, 3.98, 3.27, t * 0.8, 0.83);
  }
  addBox(s, gn, 0, 4.49, 0, t + 0.33, 0.3, 6.54);
}
function pV(o, e, t, i) {
  let n = createGroup(campusGroup, o, 0, e, t);
  for (let s of [-1, 1]) {
    (addBox(n, 10047285, s * 6.8, 2.08, 0, 3, 4.16, 2.86),
      addBox(n, li, s * 6.8, 4.12, 0, 3.38, 0.23, 3.24),
      addBox(n, Xt, s * 6.8, 2, 0, 3.05, 1.52, 2.93),
      addCollider(o, e + s * 6.8, 3, 3));
    for (let r = 0; r < 6; r++)
      (addBox(n, r % 2 ? 2238003 : dV, s * 5.6, 0.42, r * 0.6 + 2, 0.52, 0.8, 0.6),
        addBox(n, Ae, s * 5, 0.97, r * 0.28, 0.09, 1.94, 0.1));
    for (let r = 0; r < 3; r++)
      (addCylinder(n, 15619109, s * 4.53, 0.4, 2 + r * 1.64, 0.095, 0.23, 0.74),
        addCylinder(n, It, s * 4.53, 0.52, 2 + r * 1.64, 0.126, 0.151, 0.11));
  }
  addBox(n, 2639713, 0, 4.56, 0, 16.55, 0.72, 2.18);
  for (let s of [0, MATH_PI])
    ct(n, "UMT   |   " + i, 0, 4.56, Math.cos(s) * 1.112, 8.5, 0.658, "#113669", "#fff", s);
}
export function DI() {
  (buildMainBuilding(), buildJamiaMasjid());
  function o(i, n, s, r, a) {
    let [m, u, c, l] = BUILDING_FOOTPRINTS[i];
    return (
      addCollider(m, u, c, l, n),
      buildAcademicBlock(m, u, s === -MATH_PI / 2 ? l : c, s === -MATH_PI / 2 ? c : l, n, s, r, a)
    );
  }
  (o(0, 18.4, 0, "SOUTH BLOCK"),
    o(1, 16, 0, "SOUTH"),
    o(2, 17, 0, "CENTRE BLOCK"),
    o(3, 16, 0, "NORTH"));
  let e = o(4, 18.4, 0, "NORTH BLOCK");
  (ct(e, "ADMISSIONS", 15.4, 4, 2, 9, 1.3, "#123765", "#fff", MATH_PI / 2),
    o(6, 20, -MATH_PI / 2, "LIBRARY"));
  let t = o(7, 21.6, -MATH_PI / 2, "SEN BUILDING", "sen");
  addBox(t, Ar, 0, 23.12, 0, 26.5, 2.7, 26);
  for (let i = -11; i <= 11; i += 2.2) addBox(t, Jt, i, 23.17, 13.07, 1.72, 1.61, 0.2);
  addBox(t, gn, 0, 24.57, 0, 27.33, 0.26, 26.93);
  for (let i = -1; i <= 1; i += 2) addBeam(t, Ae, [i, 24, 0], [0, 46, 0], 0.083);
  for (let i = 0; i < 14; i++)
    addBeam(t, It, [i % 2 ? 0.9 : -0.9, 24 + i, 0], [i % 2 ? -0.9 : 0.9, 25 + i, 0], 0.04);
  (addBox(t, qt, 0, 46, 0, 0.24, 0.28, 0.24),
    buildDesignSchool(),
    buildSs2Building(),
    o(12, 13.6, MATH_PI, "SCA"),
    o(14, 19.47, MATH_PI, "SAI", "sai"),
    buildSaiBuilding(),
    o(15, 12.4, MATH_PI, "ADMINISTRATION"),
    o(16, 8, -MATH_PI / 2, "HBL"),
    buildCafeteria(),
    vV(),
    buildHappinessCenter(),
    LI(79.2, -28, 15, "SYMPOSIUM", MATH_PI / 2),
    LI(-96, 140, 12, "SYMPOSIUM CAF\xC9", MATH_PI),
    buildMainGate(),
    PI(),
    pV(-129, 151, MATH_PI / 2, "SOUTH GATE"));
}
function yV(o, e, t, i, n = 0) {
  if ((o.lineTo(e, t), !n))
    (o.quadraticCurveTo(e, t + i * 0.62, 0, t + i), o.quadraticCurveTo(-e, t + i * 0.62, -e, t));
  else
    for (let s of [1, -1])
      for (let r = 0; r < n; r++) {
        let a = s === 1 ? r : n - r - 1,
          m = a / n,
          u = (a + 1) / n,
          c = (l) => s * e * (1 - 0.46 * l * l - 0.18 * l);
        (o.quadraticCurveTo(
          c(m) + s * e * 0.1,
          t + i * (m + u) * 0.44,
          c(s === 1 ? u : m),
          t + i * 0.8 * (s === 1 ? u : m),
        ),
          s === 1 &&
            r === n - 1 &&
            (o.quadraticCurveTo(0.3 * e, t + 0.97 * i, 0, t + i),
            o.quadraticCurveTo(-0.3 * e, t + 0.97 * i, c(1) * -1, t + 0.8 * i)));
      }
  o.lineTo(-e, 0);
}
export function so(o, e, t, i, n, s, r, a, m, u = 0.26, c = 0, l = 0) {
  let f = new THREE.Shape();
  return (
    f.moveTo(-i * 0.5, 0),
    f.lineTo(-i * 0.5, n),
    f.lineTo(i * 0.5, n),
    f.lineTo(i * 0.5, 0),
    yV(f, r, s, a, c),
    f.closePath(),
    tr(o, f, m, e, l, t, u)
  );
}

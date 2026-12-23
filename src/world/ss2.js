/**
 * world/ss2
 * SS2 / Cohort 2 building.
 * Auto-split from the production bundle; identifiers marked in docs/NAMING.md were renamed from minified names.
 */
import { BUILDING_FOOTPRINTS } from "../data/campus-layout.js";
import { addCollider } from "../sim/ground-and-collision.js";
import {
  Ae,
  Jt,
  MATH_PI,
  Xt,
  addBox,
  addCylinder,
  campusGroup,
  createGroup,
  ct,
  li,
  qt,
} from "../render/scene-helpers.js";
import { ro } from "./gates-and-aircraft.js";
import { Pf, ui } from "./main-building.js";
export function buildSs2Building() {
  let [o, e, t, i] = BUILDING_FOOTPRINTS[13],
    n = createGroup(campusGroup, o, 0, e, MATH_PI),
    s = 15260876,
    r = 5389880,
    a = 4340796,
    m = 11901311;
  (addBox(n, s, 0, 21, 0, t, 42, i), addCollider(o, e, t, i, 42));
  for (let u = 0; u < 4; u++) {
    let c = createGroup(n, 0, 0, 0, (u * MATH_PI) / 2),
      l = (u % 2 ? t : i) / 2,
      f = u % 2 ? i : t,
      h = f * 0.126;
    for (let x = 0.8; x < 42; x += 0.92) addBox(c, 13154727, 0, x, l + 0.008, f, 0.023, 0.03);
    for (let x of [-1, 1]) {
      let M = x * (f / 2 - 2.06);
      addBox(c, a, M, 19.1, l + 0.12, 3.65, 37.8, 0.25);
      for (let k = 0; k < 10; k++) {
        let d = 2.07 + k * 3.74;
        addBox(c, k % 3 ? Xt : Jt, M, d, l + 0.265, 3.43, 3.48, 0.13);
        for (let K = -1; K <= 1; K++)
          addBox(c, a, M + K * 1.18, d + 0.74, l + 0.36, 1.2, 0.076, 0.11);
        addBox(c, r, M, d + 1.78, l + 0.26, 3.88, 0.26, 0.46);
      }
      for (let k of [-1.72, -0.57, 0.57, 1.72])
        addBox(c, Ae, M + k, 19, l + 0.35, 0.068, 37.5, 0.12);
      for (let k of [-1.73, 1.73]) ro(createGroup(c, M + k, 35.53, l + 0.45), 0, 0, 2.5, 0.16, s);
      for (let k = 0; k < 13; k++)
        addBox(c, m, x * (f / 2 - 4.51), 1.4 + k * 2.87, l + 0.09, 0.16, 0.163, 0.11);
    }
    for (let x = 0; x < 4; x++) {
      let M = 4.81 + x * 8.26;
      for (let k = -1.5; k < 2; k++) {
        let d = k * h;
        for (let K of [0, 4.23]) {
          (ui(c, d, M + K, l + 0.16, h * 0.85, 3.84, r),
            ui(c, d, M + K + 0.13, l + 0.23, h * 0.736, 3.65, li),
            ui(c, d, M + K + 0.17, l + 0.31, h * 0.636, 3.44, K ? Xt : Jt));
          for (let I of [-0.109, 0.109])
            addBox(c, a, d + I * h, M + K + 1.62, l + 0.35, 0.061, 2.89, 0.083);
          (addBox(c, a, d, M + K + 2.32, l + 0.36, h * 0.63, 0.094, 0.093),
            addBox(c, m, d, M + K - 0.07, l + 0.39, h * 0.93, 0.18, 0.71));
        }
      }
      for (let k = -2; k <= 2; k++)
        ro(createGroup(c, k * h, M + 0.02, l + 0.46), 0, 0, 3.83, 0.142, s);
      for (let k of [0, 4.04])
        (addBox(c, r, 0, M + k - 0.19, l + 0.4, h * 4.28, 0.32, 1.03),
          addBox(c, m, 0, M + k - 0.055, l + 0.5, h * 4.33, 0.069, 1.06));
    }
    for (let x = -5; x <= 5; x++) {
      let M = (x * f) / 11;
      (ui(c, M, 38.55, l + 0.14, 1.23, 2.02, m),
        ui(c, M, 38.66, l + 0.22, 0.95, 1.84, Xt),
        addBox(c, qt, M, 41.54, l + 0.31, 0.36, 0.081, 0.43));
    }
    for (let x of [37.77, 41.81])
      (addBox(c, r, 0, x, l, f + 1.26, 0.38, 1.4),
        addBox(c, m, 0, x + 0.19, l, f + 1.33, 0.09, 1.52));
    addBox(c, Xt, 0, 2.1, l + 0.28, h * 4.16, 4.14, 0.42);
    for (let x = -5; x <= 5; x++) addBox(c, Ae, x * h * 0.411, 2.01, l + 0.54, 0.08, 3.96, 0.125);
    if (u < 2) {
      (addBox(c, r, 0, 3.74, l + 1, 9.6, 0.33, 2.35),
        ct(c, "SS2   \u2022   COHORT 2", 0, 3.84, l + 2.2, 6.55, 0.72));
      for (let x = -3; x <= 3; x++)
        addCylinder(c, qt, x * 1.22, 3.55, l + 1.78, 0.104, 0.104, 0.079);
    }
  }
  for (let u of [-1, 1])
    (addBox(n, s, u * 6.5, 42.81, 0, 8, 1.62, 14), Pf(createGroup(n, u * 6.5, 0, 0), 8, 14, 43.68));
}

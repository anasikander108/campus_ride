/**
 * world/cafeteria
 * Main cafeteria.
 * Auto-split from the production bundle; identifiers marked in docs/NAMING.md were renamed from minified names.
 */
import { addCollider } from "../sim/ground-and-collision.js";
import {
  Ae,
  Ar,
  Ct,
  MATH_PI,
  Wo,
  _h,
  addBox,
  addCylinder,
  addSphere,
  campusGroup,
  createGroup,
  ct,
  pickRandom,
  qt,
} from "../render/scene-helpers.js";
export function buildCafeteria() {
  let o = createGroup(campusGroup, 79, 0, -88, -MATH_PI / 2),
    e = 3354154,
    t = 5783346;
  (addBox(o, 15525855, 0, 0.016, 0, 30, 0.085, 6.22),
    addBox(o, Wo, 0, 2.16, -2.91, 30, 4.32, 0.18),
    addBox(o, 15789023, 0, 4.28, 0, 30, 0.28, 6.19),
    addBox(o, 7362630, 0, 4.46, 0, 30.45, 0.17, 6.43),
    addCollider(81.91, -88, 0.18, 30, 4.4));
  for (let i of [-1, 1]) {
    (addBox(o, Ar, i * 14.9, 2.1, 0, 0.22, 4.2, 6.01),
      addCollider(79, -88 + i * 14.9, 6, 0.22, 4.3),
      addBox(o, Ae, i * 8, 2.1, -2.78, 12.8, 3.92, 0.26));
    for (let n = 0; n < 25; n++)
      addBox(o, 9536890, i * 8, 0.26 + n * 0.153, -3.09, 12.77, 0.045, 0.18);
    (addBox(o, 4861987, i * 7.6, 0.76, -2.19, 13.28, 1.48, 0.86),
      addCollider(81.27, -88 + i * 7.6, 1.14, 13.32, 1.61));
    for (let n = 0; n < 4; n++) {
      let s = i * (2.87 + n * 3.18);
      addBox(o, 2367002, s, 2.27, -2.39, 2.69, 2.41, 0.82);
      for (let a = 0; a < 3; a++) {
        let m = 1.68 + a * 0.45;
        addBox(o, 8947324, s, m - 0.16, -1.94, 2.54, 0.05, 0.35);
        for (let u = -5; u <= 5; u++) {
          let c = pickRandom([2650987, 10041631, 13990434, 7744534, 11451849]);
          (addCylinder(o, c, s + 0.215 * u, m, -1.91, 0.049, 0.079, 0.264, 6),
            addCylinder(o, 15981982, s + 0.215 * u, m - 0.011, -1.91, 0.08, 0.083, 0.075, 6));
        }
      }
      addBox(o, qt, s, 3.8, -1.33, 2.26, 0.091, 0.13);
      let r = i * (2.08 + n * 3.51);
      (addBox(o, e, r, 0.82, 1.55, 1.45, 0.095, 1.13),
        addBox(o, Ae, r, 0.42, 1.55, 0.145, 0.83, 0.145),
        addCollider(77.42, -88 + r, 1.31, 2.44, 1.19));
      for (let a of [-1, 1]) {
        (addBox(o, t, r + a * 0.99, 0.53, 1.55, 0.51, 0.116, 0.54),
          addBox(o, t, r + a * 1.26, 0.8, 1.55, 0.07, 0.71, 0.54));
        for (let m of [-1, 1])
          addBox(o, e, r + a * 0.99, 0.28, 1.55 + 0.195 * m, 0.45, 0.52, 0.066);
      }
    }
    for (let n = 0; n < 3; n++) {
      let s = i * (3.01 + n * 5.63);
      (addBox(o, e, s, 2.09, 2.89, 0.33, 4.19, 0.33),
        addCollider(76.11, -88 + s, 0.35, 0.35, 4.3),
        addBox(o, qt, s, 3.81, 4.1, 1.35, 0.037, 0.14),
        addCylinder(o, 7684143, s, 0.3, 3.47, 0.35, 0.24, 0.58));
      for (let r = 0; r < 8; r++)
        addSphere(
          o,
          _h,
          s + 0.16 * Math.sin(r * 4),
          0.98,
          3.47 + 0.17 * Math.cos(r * 4),
          0.13,
          0.5,
          0.11,
          1,
        ).rotation.z = 0.62 * Math.sin(r);
    }
  }
  for (let i = -6; i <= 6; i++)
    for (let n of [-1, 1]) addCylinder(o, qt, i * 2.28, 4.09, n * 1.36, 0.129, 0.129, 0.1, 8);
  addBox(o, 4289894, 0, 3.94, 4.3, 29.95, 0.17, 2.64).rotation.x = 0.111;
  for (let i = 0; i < 66; i++)
    addCylinder(o, 6592902, (i - 32.5) * 0.45, 3.68, 5.62, 0.226, 0.226, 0.083, 10).rotation.x =
      MATH_PI / 2;
  (ct(o, "MAIN CAFETERIA", 0, 3.76, 5.69, 7.86, 0.79),
    ct(o, "UMT   |   CAFETERIA", 0, 3.42, -3.15, 5.4, 0.74, "#164487", "#fff", MATH_PI),
    addBox(o, Ae, 14.26, 1.44, 5.52, 0.09, 2.89, 0.09),
    addBox(o, Wo, 14.26, 2.36, 5.52, 1.68, 1.58, 0.09),
    ct(o, "CAFETERIA", 14.26, 2.66, 5.58, 1.59, 0.77, "#153b98"),
    ct(o, "\u2190", 14.26, 1.92, 5.58, 1.59, 0.72, "#153b98"),
    addCollider(73.48, -73.74, 0.11, 0.11, 3.1),
    Ct(o, 0, 0, 36, 10));
}

/**
 * world/shuttle
 * Electric shuttle.
 * Auto-split from the production bundle; identifiers marked in docs/NAMING.md were renamed from minified names.
 */
import { addCollider } from "../sim/ground-and-collision.js";
import {
  Ae,
  Ct,
  It,
  MATH_PI,
  Xt,
  addBox,
  addCylinder,
  campusGroup,
  createGroup,
  ct,
  qt,
} from "../render/scene-helpers.js";
export function buildShuttle() {
  let o = createGroup(campusGroup, 63, 0.05, 74.2, MATH_PI / 2),
    e = 1205932;
  (addBox(o, e, 0, 0.63, 0, 1.78, 0.62, 4.94),
    addBox(o, Ae, 0, 0.32, 0, 1.67, 0.16, 4.9),
    addBox(o, It, 0, 2.48, 0, 1.99, 0.15, 5.18));
  for (let t of [-1, 1]) {
    for (let i of [-2.34, -1.06, 0.2, 1.45, 2.34])
      addBox(o, Ae, t * 0.84, 1.69, i, 0.061, 1.53, 0.063);
    for (let i of [-1.68, 1.68])
      ((addCylinder(o, Ae, t * 0.881, 0.36, i, 0.339, 0.339, 0.201, 18).rotation.z = MATH_PI / 2),
        (addCylinder(o, It, t * 0.881, 0.36, i, 0.208, 0.208, 0.212, 18).rotation.z = MATH_PI / 2));
    (addBox(o, qt, t * 0.61, 0.73, 2.484, 0.414, 0.176, 0.031),
      addBox(o, It, t * 0.898, 0.816, 0, 0.024, 0.057, 4.82),
      ct(
        o,
        "UMT    \u2022    ELECTRIC SHUTTLE",
        0.906 * t,
        0.615,
        0,
        2.41,
        0.34,
        "#0a529a",
        "#fff",
        (t * MATH_PI) / 2,
      ));
  }
  for (let t of [-1.87, -0.68, 0.53, 1.71])
    (addBox(o, 3623776, 0, 1.023, t, 1.5, 0.18, 0.591),
      addBox(o, 3557981, 0, 1.32, t - 0.261, 1.5, 0.57, 0.129));
  (addBox(o, Xt, 0, 1.713, 2.359, 1.66, 1.28, 0.066),
    addBox(o, e, 0, 2.271, 2.41, 1.75, 0.293, 0.046),
    ct(o, "UMT", 0, 2.294, 2.454, 1, 0.243),
    Ct(o, 0, 0, 3.7, 7.6),
    addCollider(63, 74.2, 5.02, 1.91, 2.54));
}

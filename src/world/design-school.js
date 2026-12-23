/**
 * world/design-school
 * STD design & textiles building.
 * Auto-split from the production bundle; identifiers marked in docs/NAMING.md were renamed from minified names.
 */
import { addCollider } from "../sim/ground-and-collision.js";
import {
  Ae,
  Jt,
  MATH_PI,
  Xt,
  _h,
  addBeam,
  addBox,
  campusGroup,
  createCanvasTexture,
  createGroup,
  createMaterial,
} from "../render/scene-helpers.js";
import { ro } from "./gates-and-aircraft.js";
import { Pf, ui } from "./main-building.js";
import { so } from "./academic-blocks.js";
export function buildDesignSchool() {
  let o = createGroup(campusGroup, -74, 0, 164, MATH_PI),
    e = 15129028,
    t = 16774621,
    i = 12035466,
    n = 5519406,
    s = createMaterial(16773337, {
      map: createCanvasTexture(512, 512, (r) => {
        ((r.fillStyle = "#e7d5ba"), r.fillRect(0, 0, 512, 512));
        for (let a = 0; a < 9; a++)
          for (let m = 0; m < 9; m++) {
            (r.save(), r.translate(a * 64, m * 64));
            for (let u = 0; u < 8; u++)
              (r.rotate(MATH_PI / 4),
                r.beginPath(),
                r.moveTo(-22, -29),
                r.lineTo(0, -21),
                r.lineTo(22, -29),
                (r.strokeStyle = "#987956"),
                (r.lineWidth = 4),
                r.stroke(),
                r.translate(0, 2),
                (r.strokeStyle = "#fff3da"),
                (r.lineWidth = 2),
                r.stroke(),
                r.translate(0, -2));
            r.restore();
          }
      }),
    });
  (s.map.repeat.set(1 / 5.7, 1 / 5.7),
    (s.bumpMap = s.map),
    (s.bumpScale = 0.145),
    addBox(o, 14336930, 0, 9.36, -1.5, 53, 18.72, 34),
    addCollider(-74, 165.5, 53, 34, 19),
    Pf(o, 52, 34, 18.8));
  for (let r of [-1, 1]) {
    let a = createGroup(o, r * 17.5, 0, 0);
    for (let m = 0; m < 6; m++) {
      let u = (m - 2.5) * 2.77;
      addBox(a, Xt, u, 6.55, 15.61, 2.45, 12.1, 0.16);
      for (let c = 0; c < 4; c++)
        (addBox(a, e, u, c * 3.17 + 1, 15.78, 2.48, 1.12, 0.24),
          addBox(a, Ae, u, c * 3.17 + 2.3, 15.8, 0.06, 1.8, 0.05));
      so(a, u, 17, 2.8, 13.68, 10.41, 1.16, 2.79, t, 1.12, 4);
    }
    for (let m of [-1, 1]) {
      let u = createGroup(a, m * 3.86, 0, 0);
      addBox(u, n, 0, 16.19, 16.31, 7.36, 1.97, 1.5);
      for (let c = -1.5; c < 2; c++) {
        ui(u, c * 1.66, 15.61, 17.12, 1.26, 1.32, Xt);
        for (let l = -3; l <= 3; l++)
          addBox(u, n, c * 1.66 + 0.157 * l, 15.88, 17.22, 0.046, 0.57, 0.08);
        addBox(u, n, c * 1.66, 15.06, 16.34, 0.17, 0.65, 0.9);
      }
    }
    for (let m = -27; m <= 27; m++) addBox(a, n, m * 0.286, 14.28, 17.27, 0.044, 0.65, 0.046);
    addBox(a, n, 0, 14.61, 17.27, 15.74, 0.058, 0.061);
    for (let m of [13.61, 13.89, 18.37, 18.76]) addBox(a, t, 0, m, 16, 18.3, 0.21, 2.86);
    for (let m = -5; m <= 5; m++)
      for (let u = 0; u < 5; u++)
        addBox(o, Jt, r * 26.53, 2.1 + u * 3.37, m * 2.76 - 1, 0.22, 1.98, 1.5);
    for (let m = 0; m < 6; m++)
      addBox(a, Ae, (m - 2.5) * 2.76, 19.55, 11.9, 2.71, 0.14, 5.6).rotation.x = -0.18;
  }
  for (let r = 0; r < 6; r++)
    (addBox(o, e, 0, 0.08 * (r + 1), 21.54 - r * 0.35, 20, 0.16 * (r + 1), 0.39),
      addBox(o, t, 0, 0.16 * (r + 1), 21.56 - r * 0.35, 20.14, 0.052, 0.41));
  (addBox(o, t, 0, 0.47, 17.52, 20, 0.987, 4.56),
    addBox(o, 3881268, 0, 3.8, 15.63, 6.75, 5.75, 0.21),
    ui(o, 0, 0.96, 15.85, 3.2, 4.41, Xt));
  for (let r = 0; r < 10; r++)
    for (let a of [-1, 1]) addBox(o, 14468774, a * 5.5, 1.44 + r * 1.06, 16, 4.08, 1.036, 0.77);
  for (let r = 0; r < 4; r++) {
    let a = (r - 1.5) * 3.35;
    (addBox(o, Jt, a, 8.51, 16.49, 3.05, 2.94, 0.14),
      addBox(o, Ae, a, 8.46, 16.59, 0.076, 2.84, 0.064),
      so(o, a, 19.72, 3.37, 4.58, 0.62, 1.51, 3.27, t, 0.48, 3, 6.78));
  }
  for (let r = 0; r <= 4; r++) {
    let a = (r - 2) * 3.35;
    (addBox(o, e, a, 2.14, 19.24, 0.83, 2.39, 0.98),
      addBox(o, t, a, 2.16, 19.74, 0.63, 1.76, 0.081),
      addBox(o, e, a, 2.16, 19.8, 0.45, 1.57, 0.066));
    for (let m of [1.14, 3.18, 3.39]) addBox(o, t, a, m, 19.25, 0.96, 0.148, 1.12);
    for (let m of [-1, 1]) {
      let u = createGroup(o, a + m * 0.194, 3.33, 19.39);
      ro(u, 0, 0, 4.16, 0.148, t);
    }
  }
  (addBox(o, t, 0, 11.32, 18.1, 14.93, 0.61, 3.4),
    addBox(o, 4538678, 0, 13.83, 16.68, 10, 5.06, 1.7));
  for (let r = -2; r <= 2; r++) {
    for (let a of [-1, 1]) {
      let m = (u) => [
        r * 1.72 + a * 0.833 * (1 - u * u),
        13.57 + 1.73 * u * (1.24 - 0.24 * u),
        19.475,
      ];
      for (let u = 0; u < 12; u++) addBeam(o, i, m(u / 12), m((u + 1) / 12), 0.052, 0.052, 6);
    }
    (addBox(o, Jt, r * 1.72, 12.68, 17.56, 1.61, 1.9, 0.16),
      so(o, r * 1.72, 19.38, 1.74, 4.52, 1.91, 0.77, 1.64, t, 0.51, 0, 11.63));
  }
  for (let r = -2.5; r <= 2.5; r++) {
    let a = createGroup(o, r * 1.72, 11.56, 19.42);
    ro(a, 0, 0, 2.09, 0.101, t);
  }
  for (let r of [-1, 1]) addBox(o, t, r * 5.81, 13.68, 18.26, 3.06, 4.18, 2.26);
  (addBox(o, t, 0, 17.35, 18.22, 14.68, 3.1, 2.23),
    so(o, 0, 19.46, 16.1, 21.41, 11.57, 6.76, 6.33, e, 2.36),
    so(o, 0, 19.53, 17.48, 21.51, 11.57, 7.01, 6.64, s, 0.09),
    so(o, 0, 19.67, 16.25, 18.92, 11.57, 7.61, 7.04, t, 0.18),
    so(o, 0, 19.7, 16.23, 18.98, 11.57, 7.87, 7.34, s, 0.05));
  for (let r = 0; r < 3; r++) {
    let a = 17.67 + r * 0.48,
      m = 21.5 + r * 0.24;
    for (let u of [-1, 1])
      addBox(o, r === 1 ? e : t, (u * a) / 2, m / 2, 18.24, 0.29, m, 3.01 + 0.21 * r);
    addBox(o, r === 1 ? i : t, 0, m, 18.25, a, 0.24, 3.46 + 0.26 * r);
  }
  addBox(o, e, 0, 22.19, 17.2, 19.74, 0.36, 7.52);
  for (let r of [-1, 1]) {
    addBox(o, 4866356, r * 2.92, 1.54, 17.47, 0.57, 1.15, 0.57);
    for (let a = 0; a < 8; a++)
      addBeam(
        o,
        _h,
        [r * 2.92, 1.78, 17.47],
        [
          r * 2.92 + 0.32 * Math.sin(a * 5),
          2.64 + 0.4 * Math.sin(a),
          17.5 + 0.37 * Math.cos(a * 5),
        ],
        0.07,
        0.019,
        6,
      );
  }
  (addCollider(-74, 146.2, 19.3, 4.72, 22), addCollider(-74, 143.37, 20.1, 2.11, 0.98));
}

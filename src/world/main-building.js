/**
 * world/main-building
 * Main Building.
 * Auto-split from the production bundle; identifiers marked in docs/NAMING.md were renamed from minified names.
 */
import * as THREE from "three";
import { addCollider } from "../sim/ground-and-collision.js";
import {
  Ae,
  Ct,
  Jt,
  MATH_PI,
  Wo,
  Xt,
  _h,
  addBeam,
  addBox,
  addCylinder,
  addSphere,
  campusGroup,
  createCanvasTexture,
  createGroup,
  createMaterial,
  gn,
  li,
  on,
  qt,
} from "../render/scene-helpers.js";
import { Af, IV, MV, No, ro, tr } from "./gates-and-aircraft.js";
import { so } from "./academic-blocks.js";
export function buildMainBuilding() {
  let o = createGroup(campusGroup, 0, 0, -49);
  for (let t of [-24, 24]) Ct(o, t, -10, 56, 26);
  Ct(o, 0, -6, 24, 22);
  let e = 15195336;
  for (let t of [-1, 1]) {
    let i = createGroup(o, t * 6.72, 0, -4.4, (t * MATH_PI) / 2);
    Af(i, 0, 0, 8.8, 17.85, 9.65, 3.45, 0.48, e, gn, 0.66);
    for (let n of [0, -8.8]) ro(o, t * 4.08, n + 0.1, 8.75, 0.53, li);
    addCollider(t * 5.55, -53.4, 3.05, 8.95, 18);
  }
  for (let t of [0, -8.8]) {
    Af(o, 0, t, 13.8, 18, 10.85, 4.09, 0.82, e, 4929328, 1.26, 0.44);
    for (let i of [-1, 1]) addBox(o, li, i * 6.29, 8.16, t + 0.076, 1.22, 16.32, 0.16);
    (addBox(o, e, 0, 17.23, t + 0.09, 13.8, 1.67, 0.22),
      addBox(o, No, 0, 16.37, t + 0.01, 11.46, 0.067, 0.07));
  }
  (addBox(o, li, 0, 17.74, -4.45, 13.86, 0.62, 9.08), IV(o, 0, 18.06, -4.41, 4.04, 3.84, 15392711));
  for (let t of [-1, 1])
    for (let i = 0; i < 6; i++) {
      let n = t * (9.72 + 5.64 * i),
        s = -3.9;
      (addBox(o, e, n, 11.8, -10, 5.65, 7.5, 12.15),
        addBox(o, gn, n, 15.62, -10, 5.67, 0.28, 12.6),
        addBox(o, MV, n, 12.35, s + 0.04, 5.02, 5.81, 0.19));
      for (let a of [-1, 1]) {
        addBox(o, li, n + a * 2.55, 12.34, s + 0.09, 0.165, 5.94, 0.24);
        let m = n + a * 2.32;
        (ro(o, m, s, 4.51, 0.2, li), addCollider(m, -52.94, 0.43, 0.43, 10));
      }
      (addBox(o, No, n, 9.37, s + 0.06, 5.49, 0.12, 0.15),
        Af(o, n, s + 0.01, 5.64, 9.26, 5.5, 2.24, 0.6, e, 0, 0.2, 0.43),
        addBox(o, 9995118, n, 5.35, -9.26, 5.63, 1.48, 0.2));
      for (let a = 0; a < 14; a++)
        addBox(o, Ae, n - 2.58 + a * 0.394, 5.03, -7.26, 0.034, 1.09, 0.044);
      addBox(o, Ae, n, 5.57, -7.26, 5.68, 0.071, 0.068);
      for (let a of [-7.54, -12.36])
        (addBeam(o, Ae, [n - 1.47, 4.6, a], [n - 1.47, 3.88, a], 0.019),
          addBeam(o, Ae, [n + 1.47, 4.6, a], [n + 1.47, 3.88, a], 0.019),
          addBox(o, Ae, n, 3.96, a, 3.22, 0.1, 0.14),
          addBox(o, qt, n, 3.898, a, 3.2, 0.032, 0.13));
      (so(o, n, -10.32, 5.64, 4.57, 2.18, 2.48, 2.11, 15196113, 0.45),
        addBox(o, No, n, 4.48, -10.1, 5.63, 0.24, 6),
        addBox(o, Xt, n, 7.03, -9, 5.6, 2.7, 0.1),
        addBox(o, 13810073, n, 2.2, -15.65, 5.64, 4.4, 0.5),
        addBox(o, i % 2 ? Jt : Xt, n, 2.2, -15.34, 4.73, 3.5, 0.25),
        addBox(o, li, n, 2.12, -15.14, 0.11, 3.72, 0.14),
        addCollider(n, -64.6, 5.65, 0.55));
      let r = n + 2.81 * t;
      (addBox(o, li, r, 1.82, -10, 0.55, 3.64, 0.65),
        (addCylinder(o, li, r, 3.8, -10, 1, 0.38, 1.28, 4).rotation.y = MATH_PI / 4),
        addCollider(r, -59, 0.65, 0.65));
      for (let a of [-7.4, -13]) addBox(o, qt, n, 4.29, a, 3.8, 0.058, 0.12);
      if (i % 2 === 1) {
        (addBox(o, 8867897, n, 0.33, -8.3, 3.8, 0.64, 1.05),
          addBox(o, Wo, n, 0.66, -8.3, 3.93, 0.14, 1.15));
        for (let a = -1; a <= 1; a++) addSphere(o, _h, n + a, 0.95, -8.51, 0.55, 0.48, 0.38, 1);
        addCollider(n, -57.3, 3.95, 1.25, 1.22);
      }
      i % 2 === 0 && on(n, 4.15, -54, 4);
    }
  addBox(o, 9402470, 0, 10, -12.8, 13.86, 11, 5);
  for (let t = -8; t <= 8; t++) addBox(o, 7624778, t * 0.53, 11.9, -10.17, 0.075, 4.47, 0.06);
  for (let t = 0; t < 4; t++) addBox(o, 8084809, 0, 9.65 + t * 1.31, -10.15, 9.32, 0.087, 0.09);
  for (let t = -2; t <= 2; t++) addBox(o, Jt, t * 2.43, 7.92, -10.19, 2.27, 3.1, 0.16);
  (addBox(o, 14006159, 0, 5.07, -8.9, 13.8, 1.95, 0.55),
    addBox(o, Wo, 0, 4.08, -9, 13.82, 0.23, 0.77));
  for (let t of [-2.9, 2.9])
    (addBox(o, li, t, 2.15, -13, 0.41, 4.3, 0.51),
      addBox(o, Ae, t, 4.04, -9.64, 0.12, 0.135, 5.31));
  for (let t of [-3.6, 3.6]) (ro(o, t, -9, 4, 0.33), addCollider(t, -58, 0.7, 0.7));
  addBox(o, qt, 0, 4, -11.4, 4, 0.055, 0.12);
  for (let t of [-5.7, 5.7]) (addBox(o, qt, t, 0.14, 0.3, 0.64, 0.22, 0.22), on(t, 1, -48.5, 5));
}
export function ui(o, e, t, i, n, s, r) {
  let a = n / 2,
    m = new THREE.Shape();
  (m.moveTo(-a, 0),
    m.lineTo(a, 0),
    m.lineTo(a, s - a),
    m.absarc(0, s - a, a, 0, MATH_PI, !1),
    m.closePath(),
    tr(o, m, r, e, t, i, 0.14));
}
export function Pf(o, e, t, i) {
  let n = createMaterial(10726583, {
    map: createCanvasTexture(256, 256, (s) => {
      ((s.fillStyle = "#344461"), s.fillRect(0, 0, 256, 256), (s.fillStyle = "#7891a5"));
      for (let r = 0; r < 256; r += 16)
        (s.fillRect(r, 0, r % 64 ? 1 : 3, 256), s.fillRect(0, r, 256, r % 64 ? 1 : 3));
    }),
  });
  for (let s of [-1, 1])
    addBox(o, n, 0, i + 0.4, s * t * 0.23, e * 0.86, 0.12, t * 0.36).rotation.x = -0.075;
}
export var KV = (o) => o - Math.floor(o);

/**
 * world/happiness-center
 * Happiness Center and nearby details.
 * Auto-split from the production bundle; identifiers marked in docs/NAMING.md were renamed from minified names.
 */
import * as THREE from "three";
import { addCollider } from "../sim/ground-and-collision.js";
import {
  Ae,
  Ar,
  Ct,
  It,
  MATH_PI,
  TAU,
  Xt,
  addBeam,
  addBox,
  addCylinder,
  addGroundPlane,
  addPlane,
  addSphere,
  campusGroup,
  createCanvasTexture,
  createGroup,
  createMaterial,
  ct,
  on,
  qt,
} from "../render/scene-helpers.js";
import { ro, tr } from "./gates-and-aircraft.js";
export function vV() {
  let o = createGroup(campusGroup, 21, 0.2, 40, -MATH_PI / 2),
    e = 16776953;
  addBox(o, 10261116, 0, -0.104, 0, 8.51, 0.21, 1.13);
  let t = new THREE.Shape();
  (t.moveTo(-1.08, 2.34),
    t.lineTo(-0.56, 2.34),
    t.lineTo(-0.56, 1),
    t.bezierCurveTo(-0.56, 0.27, 0.56, 0.27, 0.56, 1),
    t.lineTo(0.56, 2.34),
    t.lineTo(1.08, 2.34),
    t.lineTo(1.08, 1),
    t.bezierCurveTo(1.08, -0.31, -1.08, -0.31, -1.08, 1),
    t.closePath(),
    tr(o, t, e, 2.68, 0, 0.25, 0.49));
  let i = new THREE.Shape();
  i.moveTo(-1.22, 0);
  for (let [n, s] of [
    [-1.22, 2.34],
    [-0.56, 2.34],
    [0, 1.17],
    [0.56, 2.34],
    [1.22, 2.34],
    [1.22, 0],
    [0.7, 0],
    [0.7, 1.45],
    [0.13, 0.37],
    [-0.13, 0.37],
    [-0.7, 1.45],
    [-0.7, 0],
  ])
    i.lineTo(n, s);
  (i.closePath(),
    tr(o, i, e, 0, 0, 0.25, 0.49),
    addBox(o, e, -2.68, 2.1, 0, 2.11, 0.48, 0.49),
    addBox(o, e, -2.68, 0.94, 0, 0.54, 1.9, 0.49),
    addCollider(21, 40, 1.13, 8.5, 2.6),
    Ct(o, 0, 0, 11, 2, -0.131));
}
export function buildHappinessCenter() {
  let o = createGroup(campusGroup, 96.4, 0, -23, -MATH_PI / 2),
    e = 15723744;
  (addBox(o, e, 0, 3.15, -0.43, 9.2, 6.3, 3.66), addCollider(96.83, -23, 3.66, 9.2, 6.3));
  for (let h of [-1, 1]) {
    (addBox(o, 1516074, 0.748 * h, 2.28, 1.42, 1.48, 3.61, 0.116),
      addBox(o, 3424577, 0.747 * h, 2.37, 1.49, 1.33, 3.21, 0.036),
      addBeam(o, 12699334, [0.174 * h, 1.79, 1.57], [0.174 * h, 2.68, 1.57], 0.036));
    for (let x = 0; x < 2; x++) {
      let M = h * (2.36 + x * 0.78);
      (ro(o, M, 2.4, 4.38, 0.266, e),
        addBox(o, It, M, 4.26, 2.4, 0.733, 0.24, 0.765),
        addBox(o, e, M, 0.31, 2.4, 0.782, 0.62, 0.783));
    }
    for (let x = 0; x < 5; x++) addSphere(o, 4219957, h * 4, 0.72, x * 0.82, 1.05, 0.741, 0.697, 1);
  }
  (addBox(o, e, 0, 4.98, 2.12, 7.72, 1.46, 2.32),
    addBox(o, It, 0, 5.71, 2.15, 8.16, 0.182, 2.79),
    ct(o, "UMT", 0, 5.31, 3.307, 0.87, 0.46, "#efeee9", "#144284"),
    ct(o, "Happiness Center", 0, 4.79, 3.303, 5.29, 0.66, "#efeee9", "#114589"));
  for (let h = 0; h < 4; h++)
    (addBox(o, 5789528, 0, 0.069 + h * 0.139, 3.9 - 0.37 * h, 5.77, 0.14, 0.39),
      addBox(o, It, 0, 0.121 + h * 0.139, 4.103 - 0.37 * h, 5.79, 0.043, 0.031));
  addCollider(93.7, -23, 2.84, 7.02, 0.68);
  for (let h of [-1, 1]) addCollider(94, -23 + h * 2.76, 1.15, 1.64, 4.4);
  on(92.9, 4.23, -23, 2.36);
  for (let [h, x, M, k] of [
    [66, 9, "JUICE CORNER", 2581835],
    [56, 9, "PHOTOCOPY", 1783905],
    [46.6, 9, "PRINT  &  BIND", 2439254],
  ]) {
    let d = createGroup(campusGroup, h, 0, -117.6);
    (addBox(d, 14272942, 0, 1.83, 0, x, 3.66, 4.12),
      addCollider(h, -117.6, x, 4.12, 3.66),
      addBox(d, 3157290, 0, 1.81, 2.09, x - 0.45, 2.89, 0.14),
      addBox(d, k, 0, 0.58, 2.47, x - 0.5, 1.16, 0.77),
      addBox(d, 13613732, 0, 1.17, 2.52, x - 0.33, 0.087, 1.04),
      (addBox(d, k, 0, 3.1, 2.98, x + 0.26, 0.16, 2.28).rotation.x = 0.2));
    for (let K = -7; K <= 7; K++)
      addBox(d, K % 2 ? k : 15984597, K * 0.61, 2.76, 4.085, 0.618, 0.26, 0.068);
    if (
      (ct(d, M, 0, 3.53, 4.134, x - 0.25, 0.79, h === 66 ? "#1b623b" : "#153b65", "#fff"),
      addBox(d, k, 0, 3.527, 4.04, x, 0.8, 0.17),
      addBox(d, qt, 0, 2.87, 2.57, 6, 0.063, 0.154),
      h === 66)
    ) {
      for (let K = -3; K <= 3; K++) {
        addBox(d, 8474673, K, 1.338, 2.79, 0.967, 0.23, 0.48);
        for (let I = 0; I < 8; I++)
          addSphere(
            d,
            [16232492, 10400824, 15360311, 13711137][(K + 3) % 4],
            K - 0.31 + 0.21 * (I % 4),
            1.536 + 0.05 * (I % 2),
            2.64 + 0.216 * (I >> 2),
            0.113,
            0.119,
            0.113,
            1,
          );
      }
      for (let K of [-3, 2, 3])
        (addCylinder(d, Ae, K, 1.44, 2.34, 0.163, 0.23, 0.44),
          addCylinder(d, 15185971, K, 1.88, 2.34, 0.27, 0.161, 0.46),
          addCylinder(d, It, K, 2.12, 2.34, 0.26, 0.28, 0.057));
    } else {
      for (let K of [-2.78, 1.7]) {
        addBox(d, 12172470, K, 0.65, 3.53, 1.05, 1.3, 0.844);
        for (let I = 0; I < 4; I++) addBox(d, Ae, K, 0.24 + I * 0.239, 3.97, 0.81, 0.052, 0.062);
        ((addBox(d, 14475999, K, 1.48, 3.49, 1.11, 0.134, 0.83).rotation.x = -0.29),
          addCollider(h + K, -114.11, 1.09, 0.87, 1.55));
      }
      for (let K = 0; K < 6; K++)
        addBox(d, K % 2 ? It : 8236501, -0.5, 1.23 + K * 0.052, 2.75, 0.61, 0.047, 0.37);
    }
    (addCollider(h, -115.08, 8.56, 0.92, 1.21), Ct(d, 0, 2, 10, 6));
  }
  let t = createGroup(campusGroup, 79, 0, -88, -MATH_PI / 2);
  (addBox(t, 12066848, 0, 1.21, -2.13, 1.27, 2.36, 1.09),
    addBox(t, Xt, 0, 1.11, -1.556, 1.071, 1.78, 0.034));
  for (let h = 0; h < 4; h++) addBox(t, 13226958, 0, 0.46 + 0.386 * h, -1.53, 1.06, 0.038, 0.055);
  (ct(t, "COLD DRINKS", 0, 2.22, -1.535, 1.16, 0.22, "#a11718"),
    addCollider(81.13, -88, 1.16, 1.27, 2.41));
  for (let h of [-1, 1])
    (addBox(t, 11843764, h * 7.6, 1.498, -1.72, 13.32, 0.079, 0.281),
      addBox(t, 7947058, h * 14.51, 0.53, -0.27, 0.631, 0.74, 3.73),
      addBox(t, 6502702, h * 14.74, 1.02, -0.27, 0.23, 0.69, 3.73));
  let i = createGroup(campusGroup, -43.3, 0, 155, MATH_PI),
    n = 16378835,
    s = 5451552;
  (addCollider(-43.3, 155, 7.7, 12, 6.68), addBox(i, n, 0, 3.35, -0.47, 7.7, 6.7, 11.06));
  for (let h of [-3.71, 3.71]) addBox(i, n, h, 3.35, 5.5, 0.28, 6.7, 1);
  for (let [h, x] of [
    [6.55, 0.33],
    [3.81, 0.49],
  ])
    addBox(i, n, 0, h, 5.52, 7.7, x, 1.03);
  addBox(i, 3089443, 0, 5.22, 5.1, 7.15, 2.36, 0.16);
  for (let h = -77; h <= 77; h++)
    (addBox(i, 7230793, h * 0.046, 5.22, 5.23, 0.017, 2.4, 0.1),
      addBox(i, s, h * 0.046, 3.02, 5.56, 0.023, 1.04, 0.18));
  let r = createCanvasTexture(1536, 512, (h) => {
    (h.translate(1536, 0), h.scale(-1, 1), (h.fillStyle = "#986e5b"));
    let x = (M, k, d, K, I) => {
      ((h.lineWidth = I),
        h.beginPath(),
        h.moveTo(M, k),
        h.lineTo(d, K),
        (h.strokeStyle = "#986e5b"),
        h.stroke());
    };
    (x(161, -12, 112, 535, 123),
      x(572, -15, 507, 532, 107),
      x(510, 466, 771, 466, 105),
      x(975, 538, 975, -8, 103),
      x(961, 11, 1198, 264, 102),
      x(1183, 265, 1280, 0, 101),
      x(1271, -6, 1465, 542, 110),
      (h.globalCompositeOperation = "destination-out"));
    for (let M = 0; M < 140; M++)
      for (let k = 0; k < 48; k++)
        (h.beginPath(), h.arc(11 * M + (k % 2) * 5, 11 * k, 4.4, 0, TAU), h.fill());
  });
  (addPlane(
    i,
    createMaterial(16777215, {
      map: r,
      emissiveMap: r,
      emissive: 9798784,
      alphaTest: 0.3,
      side: THREE.DoubleSide,
    }),
    0,
    5.22,
    5.7,
    7.12,
    2.36,
  ),
    addBox(i, n, 1.04, 2.19, 5.69, 5.05, 1.51, 0.21));
  let a = createMaterial(16773068, {
    emissive: 16756811,
    emissiveIntensity: 1.08,
  });
  for (let h = 0; h < 15; h++) {
    let x = -0.1 + h * 0.175 + (h > 8 ? 0.18 : 0);
    (addBox(i, 10123349, x, 2.18, 5.81, 0.098, 1.15, 0.045),
      addBox(i, a, x, 1.96, 5.84, 0.048, 0.72, 0.035));
  }
  addBox(i, 3156519, 1.04, 0.85, 5.58, 5.05, 1.28, 0.16);
  for (let h = 0; h < 9; h++)
    (addBox(i, 11770233, h * 0.478 - 0.75, 1.11, 5.683, 0.338, 0.204, 0.025),
      addBox(i, 4801345, h * 0.478 - 0.75, 1.11, 5.703, 0.306, 0.172, 0.025));
  let m = createCanvasTexture(128, 256, (h) => {
    (h.translate(128, 0),
      h.scale(-1, 1),
      (h.fillStyle = "#f0d6a9"),
      h.fillRect(0, 0, 128, 256),
      (h.fillStyle = "#543b2b"),
      (h.font = "bold 22px Georgia"),
      h.fillText("ILM", 62, 56),
      h.beginPath(),
      h.arc(33, 49, 19, 0, TAU),
      h.fill());
    for (let x = 0; x < 17; x++) h.fillRect(12, 85 + x * 8, 100 - (x % 5) * 4, 3);
  });
  addPlane(
    i,
    createMaterial(It, {
      map: m,
      emissiveMap: m,
      emissive: 16766619,
    }),
    -1.13,
    0.92,
    5.74,
    0.5,
    1.02,
  );
  for (let h of [-1, 1]) {
    let x = -2.52 + h * 0.49;
    addBox(i, s, x, 1.42, 5.53, 0.975, 2.29, 0.14);
    for (let M = 0; M < 21; M++)
      addBox(
        i,
        M % 2 ? 7619371 : 6698785,
        x,
        0.54 + M * 0.086,
        5.612,
        0.9,
        0.05,
        0.024,
      ).rotation.z = -h * 0.21;
    addBox(i, 13215596, -2.52 + h * 0.068, 1.43, 5.66, 0.03, 0.63, 0.066);
  }
  for (let h = -3; h <= 3; h++) addBox(i, qt, h, 3.542, 5.84, 0.085, 0.043, 0.09);
  for (let h = 0; h < 3; h++)
    addBox(i, 3354162, 0, 0.05 + h * 0.11, 5.9 - h * 0.21, 7.68, 0.105, 1.47);
  for (let [h, x, M] of [
    [3.04, 0.48, 0.38],
    [3.22, 0.91, 0.24],
    [3.05, 1.31, 0.19],
  ])
    (addCylinder(i, s, h, x / 2, 6.82, 0.023, 0.046, x),
      addSphere(i, 4808760, h, x, 6.82, M, M * 0.61, M, 1));
  let u = createCanvasTexture(1536, 1536, (h) => {
    let x = 47,
      M = () => (x = (Math.imul(1664525, x) + 1013904223) >>> 0) / 4294967296;
    ((h.fillStyle = "#ada69f"), h.fillRect(0, 0, 1536, 1536));
    for (let k = -1; k <= 7; k++)
      for (let d = -1; d <= 4; d++) {
        let K = 384 * d + (k % 2) * 192,
          I = k * 174;
        for (let Z = 268; Z >= 10; Z -= 20) {
          let V = MATH_PI / Math.floor(Z * 0.127 + 0.95),
            p = M() * V;
          for (let v = 0; v < MATH_PI + V; v += V) {
            let _ = 148 + M() * 51;
            ((h.fillStyle = "rgb(" + _ + "," + (_ - 6) + "," + (_ - 11) + ")"),
              h.beginPath(),
              h.arc(K, I, Z, v - p, v + V - p),
              h.arc(K, I, Math.max(0, Z - 20), v + V - p, v - p, !0),
              h.closePath(),
              h.fill(),
              (h.strokeStyle = "#756d69"),
              (h.lineWidth = 1.5 + M() * 1.3),
              h.stroke());
          }
        }
      }
    for (let k = 0; k < 76e3; k++)
      ((h.fillStyle = k % 2 ? "#342b272e" : "#ffffff28"), h.fillRect(M() * 1536, M() * 1536, 2, 3));
  });
  (addGroundPlane(
    i,
    createMaterial(16777215, {
      map: u,
    }),
    0,
    0.038,
    12.1,
    7.67,
    11,
  ),
    addBox(i, 6649157, 0.99, 0.056, 7.45, 5.18, 0.035, 1.59));
  let c = createGroup(campusGroup, -123, 0, 161, MATH_PI);
  (addBox(c, Ar, 0, 1.88, 0, 5, 3.76, 5),
    addCollider(-123, 161, 5, 5, 3.76),
    addBox(c, Xt, 0, 1.68, 2.53, 4.02, 1.64, 0.12),
    addBox(c, 4940648, 0, 3.83, 0, 5.66, 0.23, 5.62),
    ct(c, "RECEPTION", 0, 3.15, 2.58, 4.03, 0.69));
  let l = createGroup(campusGroup, 96.63, 0, 161, MATH_PI / 2);
  addBox(l, 32115, 0, 2.72, 0, 17.54, 5.44, 0.18);
  for (let h = -4; h <= 4; h++) addBox(l, Xt, h * 1.79, 1.83, 0.119, 1.67, 3.42, 0.1);
  (ct(l, "HBL", 0, 4.56, 0.128, 6.19, 1.57, "#007d73"),
    ct(l, "ATM", -6.7, 4.56, 0.228, 2.32, 0.85, "#007d73"),
    addBox(l, 12567745, -6.7, 1, 0.45, 1.29, 2, 0.64),
    addBox(l, Ae, -6.7, 1.34, 0.785, 0.76, 0.56, 0.061),
    addCollider(97.06, 167.7, 0.94, 1.24, 2.2));
  let f = createCanvasTexture(768, 205, (h, x, M) => {
    (h.translate(x, 0),
      h.scale(-1, 1),
      (h.fillStyle = "#1c3776"),
      (h.font = "italic 900 203px Arial"),
      h.fillText("U M T", 47, 181, 684));
  });
  for (let h of [-3, 0, 3]) addBox(campusGroup, Ae, 68, 19.73, -84 + h, 0.063, 2.83, 0.066);
  addPlane(
    campusGroup,
    createMaterial(16777215, {
      map: f,
      alphaTest: 0.4,
      side: THREE.DoubleSide,
    }),
    68.11,
    19.86,
    -84,
    10.7,
    2.94,
    MATH_PI / 2,
  );
  for (let h of [130, 136, 142, 148, 154, 160])
    addBox(campusGroup, It, 105, 0.062, h, 4.42, 0.034, 0.078);
}
export var OV = 16497721;
export var $h = 8934199;
export var Jh = createMaterial(7723775, {
  emissive: 3558399,
});
export var ek = new THREE.MeshBasicMaterial({
  color: 2313215,
  transparent: !0,
  opacity: 0.35,
  depthWrite: !1,
});
export function n5([o, e, t, i, n], s, r) {
  let a = Math.hypot(o - t, e - i),
    m = createGroup(campusGroup, (o + t) / 2, 0, (e + i) / 2, Math.atan2(t - o, i - e));
  return (addGroundPlane(m, s, 0, r, 0, n, a + n * 0.51), [m, a]);
}
export var tk = 10722704;
export var SV = 7302504;

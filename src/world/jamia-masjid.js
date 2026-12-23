/**
 * world/jamia-masjid
 * Jamia Masjid and its stairs.
 * Auto-split from the production bundle; identifiers marked in docs/NAMING.md were renamed from minified names.
 */
import * as THREE from "three";
import { Ni, co, jn } from "../data/campus-layout.js";
import { addCollider, womensArea } from "../sim/ground-and-collision.js";
import {
  MATH_PI,
  TAU,
  addBeam,
  addBox,
  addCylinder,
  addGroundPlane,
  addMesh,
  addSphere,
  campusGroup,
  createCanvasTexture,
  createGroup,
  createMaterial,
  ct,
  on,
} from "../render/scene-helpers.js";
export function buildJamiaMasjid() {
  let o = Ni - 0.055,
    e = createGroup(campusGroup, -7, o, 122, MATH_PI);
  (aV(),
    addBox(campusGroup, 12167570, -7, o / 2, 122, 39, o + 0.07, 36),
    addBox(campusGroup, 4276547, -7, (Ni - 0.008) / 2, (104 + co) / 2, 6, Ni - 0.008, 104 - co));
  let t = 16182746,
    i = 16775142,
    n = 14069606,
    s = 7423794,
    r = 3556171,
    a = createMaterial(16767607, {
      roughness: 0.49,
      metalness: 0.13,
      emissive: 5322770,
    }),
    m = createMaterial(2636608, {
      roughness: 0.25,
      metalness: 0.18,
      emissive: 1579806,
    }),
    u = createMaterial(16774102, {
      emissive: 16767900,
      emissiveIntensity: 1.16,
    });
  function c(U, X, z, re, J, b, ae = t) {
    (addBox(e, ae, U, X, z, re, J, b), addCollider(-7 - U, 122 - z, re, b, J));
  }
  function l(U, X, z, re, J, b, ae, ke = n, _e = 0.16, oe = 0.665) {
    let Me = new THREE.Shape(),
      E = J * 0.373,
      Xe = E + _e,
      Ie = b * 0.94,
      ge = b * oe;
    function Ue(F, O, A) {
      (F.lineTo(-O, ge),
        F.quadraticCurveTo(-O, A - b * 0.09, 0, A),
        F.quadraticCurveTo(O, A - b * 0.09, O, ge),
        F.lineTo(O, 0));
    }
    function Le(F, O, A, me) {
      addMesh(
        U,
        new THREE.ExtrudeGeometry(F, {
          depth: me,
          bevelEnabled: !1,
          curveSegments: 22,
        }),
        O,
        X,
        z,
        re + A - me,
      );
    }
    (Me.moveTo(-J / 2, 0),
      Me.lineTo(-E, 0),
      Ue(Me, E, Ie),
      Me.lineTo(J / 2, 0),
      Me.lineTo(J / 2, b),
      Me.lineTo(-J / 2, b),
      Me.closePath(),
      Le(Me, t, 0, ae));
    let Se = new THREE.Shape();
    (Se.moveTo(-Xe, 0),
      Ue(Se, Xe, Ie + _e),
      Se.lineTo(E, 0),
      Se.lineTo(E, ge),
      Se.quadraticCurveTo(E, Ie - b * 0.09, 0, Ie),
      Se.quadraticCurveTo(-E, Ie - b * 0.09, -E, ge),
      Se.lineTo(-E, 0),
      Se.closePath(),
      Le(Se, ke, 0.055, 0.078));
  }
  function f(U, X, z, re, J) {
    let b = new THREE.SphereGeometry(1, 64, 28, 0, TAU, 0, MATH_PI / 2);
    (addMesh(
      e,
      b,
      createMaterial(14792278, {
        roughness: 0.47,
        metalness: 0.22,
        emissive: 8802316,
      }),
      U,
      X,
      z,
    ).scale.set(re, J, re),
      addMesh(e, new THREE.CylinderGeometry(re * 1.01, re * 1.025, 0.21, 56, 1, !0), n, U, X, z),
      addCylinder(e, a, U, X + J + 0.34, z, 0.018, 0.089, 0.92));
    for (let ae = 0; ae < 3; ae++) addSphere(e, a, U, X + J + ae * 0.18, z, 0.14 - 0.034 * ae);
  }
  let h = createCanvasTexture(512, 512, (U) => {
      ((U.fillStyle = "#755832"), U.fillRect(0, 0, 512, 512));
      for (let X = 0; X <= 8; X++)
        for (let z = 0; z <= 8; z++) {
          (U.save(), U.translate(X * 64, z * 64));
          for (let re = 0; re < 2; re++)
            ((U.strokeStyle = "#edc987"),
              (U.lineWidth = 3.5),
              U.strokeRect(-22, -22, 44, 44),
              U.rotate(MATH_PI / 4));
          U.restore();
        }
    }),
    x = createMaterial(16769442, {
      map: h,
      emissiveMap: h,
      emissive: 2563085,
    }),
    M = createCanvasTexture(768, 768, (U) => {
      ((U.fillStyle = "#e9e6e0"), U.fillRect(0, 0, 768, 768));
      for (let X = 0; X < 130; X++) {
        ((U.strokeStyle = X % 2 ? "#988d8211" : "#ffffff42"),
          (U.lineWidth = (X % 8) + 1),
          U.beginPath());
        for (let z = 0; z < 170; z++)
          U.lineTo(
            z * 5,
            X * 13 - 730 + z * 3 + Math.sin(z * 0.16 + X) * 13 + Math.sin(z * 1.3) * 3,
          );
        U.stroke();
      }
      ((U.strokeStyle = "#aca69c"), (U.lineWidth = 2));
      for (let X = 0; X < 768; X += 192)
        for (let z = 0; z < 768; z += 192) U.strokeRect(X, z, 192, 192);
    });
  M.repeat.set(5, 7);
  let k = createMaterial(16777215, {
    map: M,
    roughness: 0.39,
    emissiveMap: M,
    emissive: 4275251,
  });
  addGroundPlane(e, k, 0, 0.051, 7, 18.1, 22.1);
  for (let U = -5; U <= 5; U++) addBox(e, r, 0, 0.053, 3.63 + U * 1.48, 18, 0.003, 0.048);
  for (let U of [-1, 1]) addBox(e, r, U * 2.54, 0.055, 14.52, 0.05, 0.004, 7);
  function d(U, X, z) {
    let re = createGroup(e, U, 0.059, X);
    (re.scale.setScalar(z),
      addCylinder(re, 11034432, 0, 0.24, 0, 0.31, 0.206, 0.48),
      addCylinder(re, 13928280, 0, 0.46, 0, 0.341, 0.34, 0.089),
      addCylinder(re, 5322796, 0, 0.5, 0, 0.302, 0.3, 0.015));
    for (let J = 0; J < 12; J++) {
      let b = J * 2.4,
        ae = 0.89 + 0.13 * (J % 4),
        ke = createGroup(re, 0, 0.49, 0, b);
      (addBeam(ke, 4678457, [0, 0, 0], [0.27, ae - 0.52, 0], 0.015),
        (addSphere(
          ke,
          J % 2 ? 5403964 : 7837773,
          0.285,
          ae - 0.48,
          0,
          0.29,
          0.056,
          0.109,
          1,
        ).rotation.z = 0.36 - J * 0.058));
    }
  }
  for (let U of [-1, 1]) {
    (c(U * 16.02, 5, 5.85, 6.98, 10, 20.3),
      addBox(e, i, U * 10.96, 7.23, 3.5, 3.72, 5.46, 15.1),
      addBox(e, i, U * 10.66, 4.43, 3.5, 4.39, 0.3, 15.1),
      addGroundPlane(e, k, U * 10.62, 0.054, 3.51, 4.34, 15.3),
      addBox(e, r, U * 11.98, 0.071, 3.41, 0.66, 0.04, 14.64));
    for (let b = 0; b < 14; b++) {
      let ae = -3 + b * 0.99;
      (addBox(e, t, U * 11.22, 0.24, ae, 0.44, 0.38, 0.42),
        addBox(e, i, U * 11.22, 0.447, ae, 0.49, 0.05, 0.47),
        addBeam(e, r, [U * 12.57, 0.89, ae], [U * 12.21, 0.89, ae], 0.023),
        addBeam(e, r, [U * 12.21, 0.89, ae], [U * 12.21, 0.79, ae], 0.026),
        addSphere(e, n, U * 12.31, 0.94, ae, 0.04, 0.036, 0.075));
    }
    (addCollider(-7 - U * 11.38, 118.5, 1.1, 14.72, 0.5),
      c(U * 8.48, 5, 14, 8.08, 10, 6),
      addBox(e, t, U * 12.05, 5, 16.5, 14.94, 10, 1.03),
      addBox(e, t, U * 10.69, 3.11, 17.38, 11.72, 6.22, 0.86),
      addBox(e, 13351578, U * 10.68, 6.23, 17.67, 11.82, 0.148, 0.61),
      addBox(e, r, U * 12.4, 5.17, 17.84, 1.7, 0.36, 0.06),
      addBox(e, t, U * 6.18, 4.91, 17.93, 3.44, 9.82, 0.28),
      addBox(e, m, U * 6.18, 2.2, 18.11, 2.44, 4.4, 0.11),
      l(e, U * 6.18, 0, 18.31, 3.55, 6.51, 0.22, a, 0.139, 0.826),
      addBox(e, r, U * 6.18, 1.14, 18.38, 2.52, 2.28, 0.083));
    for (let b = 0; b < 3; b++)
      addBox(e, b === 1 ? 13416848 : i, U * 12.05, 9.56 + b * 0.17, 16.95, 15.04, 0.131, 0.47);
    for (let b = 0; b < 5; b++) addBox(e, s, U * 6.14, 0.08 + b * 0.343, 18.72, 2.52, 0.045, 0.53);
    for (let b = -2; b <= 2; b++) addBox(e, r, U * 6.14 + b * 0.62, 0.76, 18.74, 0.033, 1.5, 0.55);
    addCollider(-7 - U * 6.14, 103.55, 3.18, 1.24, 6);
    let X = createGroup(e, U * 19.51, 0, -0.8, (U * MATH_PI) / 2);
    for (let b = -3; b <= 3; b++)
      b !== 0 &&
        (addBox(X, m, b * 4.29, 4, 0.05, 3.14, 7.57, 0.13),
        l(X, b * 4.29, 0.26, 0.34, 4.29, 8.45, 0.21, i),
        addBox(X, t, b * 4.29, 4.68, 0.29, 3.49, 0.59, 0.16));
    let z = createGroup(X, 0, -o, 0);
    for (let b = 0; b < 17; b++) {
      addBox(z, t, 2 - b * 0.24, 0.127 + b * 0.218, 0.95, 0.27, 0.254 + b * 0.218, 1.9);
      for (let ae of [0, 1.86])
        addBeam(
          z,
          r,
          [2 - b * 0.24, 1.1 + b * 0.218, ae],
          [1.76 - b * 0.24, 1.318 + b * 0.218, ae],
          0.035,
        );
      b % 2 === 0 &&
        addBeam(
          z,
          r,
          [2 - b * 0.24, 0.15 + b * 0.218, 1.86],
          [2 - b * 0.24, 1.11 + b * 0.218, 1.86],
          0.021,
        );
    }
    addCollider(-7 - U * 20.49, 122.8, 2.05, 4.1, 4.65);
    let re = createGroup(e, U * 8.98, 0, 3.51, (-U * MATH_PI) / 2);
    for (let b = -1; b <= 1; b++) {
      let ae = b * 5;
      (addBox(re, 3749690, ae, 7.37, 0.11, 4.97, 4.59, 0.19),
        l(re, ae, 5.18, 0.61, 5, 4.66, 0.43, i, 0.093),
        addBox(re, x, ae, 5.53, 0.58, 3.89, 0.81, 0.117),
        addBox(re, n, ae, 5.98, 0.62, 3.89, 0.062, 0.119),
        addBox(re, i, ae - 2.27, 2.35, 0.23, 0.46, 4.7, 0.66),
        addCollider(-7 - U * 8.76, 118.49 + U * (ae - 2.27), 0.74, 0.46, 5),
        addBox(re, i, ae, 4.91, 0.35, 5, 0.49, 0.68),
        d(U * 8.03, 3.51 + ae - 1.89, 0.95));
    }
    for (let b of [-3.08, 10.05]) d(U * 7.68, b, 1.24);
    for (let b = 0; b < 2; b++) f(U * 13, 10.03, 10 - b * 10, 1.63, 1.31);
    for (let b = 0; b < 12; b++) addBox(e, i, U * 9.4, 10.45, b * 1.2 - 3, 0.3, 0.8, 0.68);
    (addBox(e, i, U * 9.4, 10.84, 3.65, 0.36, 0.27, 14),
      addCollider(-7 - U * 3.91, 104.11, 1.91, 7.76),
      addBox(e, t, U * 3.86, 5.31, 15.64, 1.75, 10.62, 3.31),
      addBox(e, 12167570, U * 3.88, -o / 2, 17.59, 1.74, o + 0.01, 1.19),
      addBox(e, r, U * 3.04, 0.18, 17.71, 0.05, 0.36, 7.67),
      addBox(e, t, U * 3.07, 2.33, 15.63, 1.62, 4.66, 1.15),
      addCollider(-7 - U * 3.07, 106.37, 1.62, 1.15, 5),
      addBox(e, 4736324, U * 3.47, -o / 2, 19.92, 0.935, o + 0.025, 4.18),
      addCollider(-7 - U * 3.47, 101.97, 0.94, 4.21, 12.4 + o),
      on(-7 + U * 4, 2, 100, 4));
    let J = createGroup(e, U * 3.12, 0.06, 18, (-U * MATH_PI) / 2);
    addBox(J, 3417630, 0, 0.663, 0, 5.46, 1.326, 0.081);
    for (let b = 0; b <= 10; b++) addBox(J, s, -2.7 + b * 0.54, 0.664, 0.216, 0.044, 1.329, 0.42);
    for (let b = 0; b <= 4; b++) addBox(J, s, 0, 0.032 + b * 0.32, 0.216, 5.46, 0.061, 0.46);
    for (let b = 0; b < 10; b++)
      for (let ae = 0; ae < 3; ae++)
        if ((b + ae * 7 + U) % 4 === 0)
          for (let ke of [-1, 1])
            addSphere(
              J,
              ae % 2 ? 2434086 : 8151372,
              -2.43 + b * 0.54 + 0.077 * ke,
              0.13 + 0.32 * ae,
              0.237,
              0.065,
              0.061,
              0.16,
              1,
            );
    addCollider(-7 - U * 3.11, 104, 0.88, 5.56, 1.36);
    for (let b = 0; b <= 4; b++)
      addBox(e, 5464422, U * 4.43, 0.17 + b * 0.42 - o, 20.05, 0.62, 0.043, 2.67);
    for (let b of [-1, 1])
      for (let ae = -1; ae <= 1; ae++)
        addBox(e, r, U * 4.43 + b * 0.293, 0.99 - o, 20.05 + 1.3 * ae, 0.043, 1.97, 0.042);
    (addCollider(-7 - U * 4.43, 101.95, 0.65, 2.72, 1.98), d(U * 2.1, 15.13, 1.03));
  }
  function K(U, X, z, re, J, b) {
    let _e = new THREE.Shape();
    (_e.moveTo(-U, z),
      _e.lineTo(-U, 10.24),
      _e.bezierCurveTo(-U, X - 0.69, -2.47, X - 0.51, 0, X),
      _e.bezierCurveTo(2.47, X - 0.51, U, X - 0.69, U, 10.24),
      _e.lineTo(U, z),
      _e.lineTo(3, z),
      _e.lineTo(3, 10.24),
      _e.bezierCurveTo(3, 11.11, 2.04, 11.32, 0, 11.76),
      _e.bezierCurveTo(-2.04, 11.32, -3, 11.11, -3, 10.24),
      _e.lineTo(-3, z),
      _e.closePath(),
      addMesh(
        e,
        new THREE.ExtrudeGeometry(_e, {
          depth: re,
          curveSegments: 26,
          bevelEnabled: !1,
        }),
        b,
        0,
        0,
        J - re,
      ));
  }
  (K(3.91, 12.62, 0, 7.93, 21.93, t),
    K(
      3.92,
      12.63,
      -0.48,
      0.1,
      22.025,
      createMaterial(16767606, {
        roughness: 0.61,
        emissive: 7624741,
      }),
    ),
    addBox(e, t, 0, 11.79, 14.03, 9.5, 1.45, 5.66),
    addBox(e, t, 0, 12.49, 13.84, 9.59, 0.19, 4.91),
    f(0, 12.61, 15.73, 3.77, 3.23),
    addBox(e, t, 0, 8.04, 15.38, 6.26, 6.91, 0.72),
    addBox(e, i, 0, 4.66, 13.23, 8.92, 0.21, 5.26),
    l(e, 0, 4.57, 16.05, 6.08, 1.53, 0.29, t, 0.021, 0.27));
  let I = 122 - co - 14.98;
  addGroundPlane(
    e,
    createMaterial(5855060, {
      roughness: 0.35,
      emissive: 2105380,
    }),
    0,
    0.057,
    14.98 + I / 2,
    6,
    I,
  );
  for (let U = 0; U < 3; U++) addBox(e, r, 0, 0.058, 15.36 + U * 1.71, 5.96, 0.003, 0.013);
  for (let U of [-1, 1])
    for (let X = 0; X < 3; X++) {
      let z = createGroup(
        e,
        U * (1.11 + X * 0.39),
        0.064,
        19.84 - 0.21 * (X % 2),
        U * (0.16 + X * 0.43),
      );
      for (let re of [-1, 1])
        (addSphere(z, X === 1 ? 5125164 : 2367262, re * 0.069, 0.051, 0, 0.06, 0.055, 0.145),
          addSphere(z, 1381913, re * 0.069, 0.086, 0.042, 0.041, 0.031, 0.07));
    }
  for (let U of [-1, 1]) {
    for (let z = 0; z < 4; z++)
      addCylinder(e, u, U * 1.76, 4.55, 11.05 + z * 1.36, 0.078, 0.078, 0.064, 14);
    let X = createGroup(e, 0, -o, 0);
    addBox(X, 5730098, U * 4.89, 0.05, 25.9, 3.06, 0.088, 7.75);
    for (let z = 0; z < 4; z++) {
      let re = U * (4.11 + z * 0.65);
      addSphere(X, 4217637, re, 0.38, 26.51, 0.46, 0.36, 0.39, 1);
      for (let J = 0; J < 11; J++)
        addSphere(
          X,
          J % 2 ? 16570674 : 14329629,
          re + 0.35 * Math.sin(J * 2.4),
          0.655 + 0.08 * Math.sin(J),
          26.5 + 0.25 * Math.cos(J * 2.4),
          0.084,
          0.093,
          0.086,
          1,
        );
    }
  }
  let Z = createMaterial(10660525, {
      metalness: 0.26,
      roughness: 0.5,
      emissive: 3685184,
    }),
    V = createGroup(e, 0, 0.055, 13.82);
  for (let U of [-1, 1]) {
    (addBox(V, Z, U * 0.777, 1.146, 0, 0.087, 2.29, 0.59),
      addBox(V, r, U * 0.777, 0.054, 0, 0.155, 0.108, 0.774),
      addBox(V, r, U * 0.777, 1.15, 0.304, 0.058, 2.26, 0.022),
      addCollider(-7 - U * 0.777, 108.18, 0.135, 0.692, Ni + 2.33));
    let X = createGroup(e, U * 1.47, 3.87, 11.69);
    (addCylinder(X, r, 0, 0.338, 0, 0.018, 0.018, 0.68),
      addCylinder(X, r, 0, 0, 0, 0.133, 0.106, 0.131));
    for (let z = 0; z < 3; z++)
      addBox(
        createGroup(X, 0, 0, 0, (z * TAU) / 3),
        r,
        0.368,
        0,
        0,
        0.58,
        0.028,
        0.126,
      ).rotation.x = 0.13;
  }
  (addBox(V, Z, 0, 2.21, 0, 1.57, 0.24, 0.51),
    addBox(V, r, 0, 2.104, 0.265, 1.49, 0.036, 0.036),
    addBox(V, 4681080, -0.47, 2.23, 0.265, 0.186, 0.035, 0.017));
  for (let [U, X, z, re] of [
    [
      16.31,
      1.78,
      "\u0627\u0644\u0644\u0647\u0645 \u0627\u0641\u062A\u062D \u0644\u064A \u0623\u0628\u0648\u0627\u0628 \u0631\u062D\u0645\u062A\u0643",
      3.41,
    ],
    [11.33, 3.06, "\u062C\u0627\u0645\u0639 \u0645\u0633\u062C\u062F", 3.18],
  ]) {
    for (let J of [-1, 1]) addBox(e, r, J * X * 0.266, (4.72 + re) / 2, U, 0.046, 4.72 - re, 0.061);
    (addBox(e, 1512985, 0, re, U, X, 0.85, 0.086),
      addBox(e, 11511195, 0, re, U + 0.05, X - 0.166, 0.69, 0.029),
      addBox(e, 3419683, 0, re, U + 0.071, X - 0.22, 0.632, 0.016),
      ct(e, z, 0, re, U + 0.088, X - 0.266, 0.57, "#fff5ce", "#292318"));
  }
  let p = createGroup(e, 3.97, -o, 29.19);
  (addCylinder(p, 8556693, 0, 0.794, 0, 0.042, 0.055, 1.59),
    addBox(p, 1316896, 0, 1.969, 0, 1.33, 1.16, 0.065),
    addBox(p, 15198826, 0, 2.192, 0.037, 1.293, 0.68, 0.024));
  let v = createGroup(p, 0, 2.235, 0.061, -0.01);
  ((addBox(v, 1514534, 0.054, 0.047, 0, 0.62, 0.237, 0.044).rotation.z = -0.263),
    (addCylinder(v, 1514534, 0.353, -0.024, 0.025, 0.129, 0.129, 0.041, 22).rotation.x =
      MATH_PI / 2),
    (addCylinder(v, 15198826, 0.353, -0.024, 0.051, 0.079, 0.079, 0.016, 22).rotation.x =
      MATH_PI / 2),
    addBeam(v, 1514534, [-0.16, 0.037, 0], [-0.223, -0.125, 0], 0.042),
    addBeam(v, 1514534, [-0.223, -0.125, 0], [-0.413, -0.194, 0], 0.042),
    addBox(v, 1514534, -0.419, -0.164, 0, 0.064, 0.24, 0.039),
    ct(p, "MONITORED BY", 0, 1.727, 0.052, 1.281, 0.201, "#141820"),
    ct(p, "VIDEO CAMERA", 0, 1.543, 0.052, 1.281, 0.195, "#141820"),
    ct(e, "BOYS\u2019 ENTRANCE", 3.45, 1.28, 22.04, 0.81, 0.201),
    ct(e, "WALK ONLY", 3.45, 1.087, 22.04, 0.81, 0.18));
  for (let U of [-1, 1]) {
    (c(U * 10.71, 5.8, -4.23, 17.59, 11.6, 0.59), c(U * 19.29, 5.8, -11.08, 0.42, 11.6, 13.64));
    for (let X = 0; X < 2; X++) {
      let z = U * (5.49 + 2.41 * X);
      (addBox(e, m, z, 6.6, -3.85, 2.15, 3.95, 0.16),
        l(e, z, 4.79, -3.49, 2.44, 4.45, 0.28, i, 0.08),
        addBox(e, m, z, 2.22, -3.83, 2.14, 4.43, 0.19),
        addBox(e, x, z, 5.21, -3.56, 1.92, 0.79, 0.18));
    }
    (addBox(e, i, U * 3.48, 3.19, -3.48, 1.59, 6.38, 0.53),
      addBox(e, a, U * 4.08, 3.28, -3.26, 0.31, 6.55, 0.21),
      addBox(e, a, U * 3.21, 6.47, -3.26, 1.97, 0.31, 0.21),
      addBox(e, m, U * 2.36, 1.87, -3.58, 0.87, 3.7, 0.095),
      addBox(e, s, U * 1.89, 1.88, -3.39, 0.14, 3.76, 0.32),
      d(U * 3.37, -2.58, 0.83));
  }
  (c(0, 5.8, -17.79, 39, 11.6, 0.42),
    addBox(e, m, 0, 7.35, -4.02, 5.91, 7.36, 0.46),
    l(e, 0, 0, -3.41, 6.34, 10.38, 0.31, a, 0.328),
    addBox(e, i, 0, 4.37, -3.5, 5.39, 1.37, 0.45),
    addBox(e, x, 0, 5.44, -3.44, 4.76, 0.806, 0.11));
  for (let U = -2; U <= 2; U++) addBox(e, n, U * 1.16, 5.43, -3.346, 0.055, 0.89, 0.074);
  addBox(e, t, 0, 10.91, -3.64, 17.93, 1.32, 0.595);
  for (let U = -19; U <= 19; U++) addBox(e, i, U * 0.46, 12.03, -4, 0.289, 0.89, 0.6);
  addBox(e, t, 0, 12.49, -4, 18, 0.19, 0.66);
  let _ = womensArea,
    R = createGroup(e, -7 - _.left, 0, 122 - (_.front + _.back) / 2, MATH_PI / 2),
    y = createMaterial(10990255, {
      metalness: 0.36,
      roughness: 0.48,
      emissive: 1645595,
    }),
    w = createMaterial(4741984, {
      metalness: 0.3,
      roughness: 0.48,
    }),
    j = _.back - _.front;
  (addCollider((_.left + _.right) / 2, (_.front + _.back) / 2, _.right - _.left, j, _.ceiling),
    addBox(R, y, 0, 2.356, 0, j, 4.71, 0.11));
  for (let U = 0; U < 9; U++) {
    let X = j * ((U + 0.5) / 9 - 0.5);
    addBox(R, w, X - j / 18, 2.35, 0.066, 0.059, 4.67, 0.076);
    for (let z = -5; z <= 5; z++) {
      let re = X + (z * j) / 108;
      if ((addBox(R, y, re, 1.28, 0.061, 0.039, 2.39, 0.045), z % 4 === 0))
        for (let J of [0.19, 2.36]) addSphere(R, w, re, J, 0.092, 0.015);
    }
    addBox(R, x, X, 3.48, 0.066, j / 9 - 0.11, 1.78, 0.04);
  }
  for (let U of [0.12, 2.47, 4.47]) addBox(R, w, 0, U, 0.077, j, 0.092, 0.08);
  (ct(R, "WOMEN\u2019S PRAYER AREA", -2.96, 1.75, 0.12, 2.1, 0.34, "#163e40"),
    ct(R, "PRIVATE", -2.96, 1.43, 0.12, 1.39, 0.25, "#163e40", "#ffe2a0"));
  let S = createCanvasTexture(512, 512, (U) => {
    ((U.fillStyle = "#cba76c"), U.fillRect(0, 0, 512, 512));
    for (let X = 0; X < 512; X += 4)
      ((U.fillStyle = X % 8 ? "#efd29459" : "#a4825855"), U.fillRect(X, 0, 2, 512));
    for (let X of [0, 471]) {
      ((U.fillStyle = "#8b352d"),
        U.fillRect(0, X, 512, 41),
        (U.strokeStyle = "#f1d9a1"),
        (U.lineWidth = 3));
      for (let z = 0; z < 16; z++)
        (U.beginPath(),
          U.moveTo(z * 32, X + 21),
          U.lineTo(z * 32 + 16, X + 7),
          U.lineTo(z * 32 + 32, X + 21),
          U.lineTo(z * 32 + 16, X + 35),
          U.closePath(),
          U.stroke());
    }
    ((U.fillStyle = "#a08b55"), U.fillRect(0, 0, 4, 512), U.fillRect(252, 0, 4, 512));
  });
  (S.repeat.set(22, 10),
    addGroundPlane(
      e,
      createMaterial(16777215, {
        map: S,
        emissiveMap: S,
        emissive: 8549472,
      }),
      0,
      0.056,
      -10.78,
      38.66,
      13.99,
    ),
    addBox(e, s, 0, 2.22, -17.32, 3.6, 4.44, 0.5),
    addBox(e, x, 0, 2.09, -17.01, 2.31, 4.08, 0.13),
    l(e, 0, 0, -16.84, 3.58, 4.53, 0.17, n, 0.135),
    addCollider(-7, 139.27, 3.67, 1.51, 4.62));
  for (let U of [-1, 1]) {
    for (let X = 0; X < 4; X++) {
      let z = U * (4.21 + 3.8 * X);
      addBox(e, i, z, 1.24, -17.35, 0.81, 2.34, 0.42);
      for (let re = 0; re < 8; re++)
        addBox(e, r, z, 2.25 - re * 0.047, -17.126, 0.66, 0.025, 0.014);
      addBox(e, r, z, 1.59, -17.114, 0.117, 0.052, 0.034);
      for (let re = 0; re < 5; re++)
        addBox(e, 9078393, z, 0.31 + re * 0.046, -17.127, 0.67, 0.017, 0.023);
      addCollider(-7 - z, 139.35, 0.81, 0.54, 2.47);
    }
    (addBox(e, 1584201, U * 12.69, 6.12, -11, 13.6, 2.11, 12.91),
      addBox(e, i, U * 12.69, 4.87, -11, 13.81, 0.42, 13.18));
    for (let X = 0; X < 8; X++) {
      let z = U * (6.02 + X * 1.76);
      for (let re = -3; re <= 3; re++) {
        let J = -11 + re * 1.76;
        (addBox(e, i, z, 4.58, J, 1.75, 0.22, 0.18),
          addBox(e, t, z, 4.57, J, 0.16, 0.21, 1.79),
          re % 2 === 0 &&
            X % 2 === 0 &&
            addCylinder(e, u, z + 0.44, 4.59, J + 0.41, 0.119, 0.119, 0.054));
      }
    }
    for (let X of [-5.86, -15.71])
      (addCylinder(e, i, U * 6.35, 5.71, X, 0.24, 0.31, 11.39, 20),
        addCollider(-7 - U * 6.35, 122 - X, 0.63, 0.63, 11.5));
  }
  let Y = createGroup(e, 2.68, 0.063, -16.74);
  for (let U = 0; U < 3; U++)
    addBox(Y, s, 0, 0.095 + U * 0.089, 0.81 - 0.35 * U, 1.06, 0.19 + U * 0.178, 0.357);
  addBox(Y, s, 0, 1, -0.13, 1.06, 1.9, 0.19);
  for (let U of [-1, 1])
    (addBox(Y, 10315842, U * 0.53, 0.66, 0.33, 0.103, 1.31, 1.05),
      addBox(Y, s, U * 0.53, 1.33, 0.33, 0.159, 0.086, 1.15));
  (addCollider(-9.68, 138.26, 1.2, 1.52, 2),
    addBeam(e, r, [1.76, 0.06, -15.97], [1.76, 1.38, -15.97], 0.021),
    addBeam(e, r, [1.76, 1.38, -15.97], [2.24, 1.46, -16.44], 0.02),
    addSphere(e, r, 2.26, 1.46, -16.45, 0.065));
  let N = createGroup(e, -3.09, 3.45, -17.26, 0);
  for (let [U, X, z] of [
    [0.427, 0, r],
    [0.378, 0.065, i],
  ])
    addCylinder(N, z, 0, 0, X, U, U, 0.085, 40).rotation.x = MATH_PI / 2;
  for (let U = 0; U < 12; U++) {
    let X = (TAU * U) / 12;
    addBox(N, r, 0.323 * Math.sin(X), 0.323 * Math.cos(X), 0.122, 0.017, 0.058, 0.017).rotation.z =
      -X;
  }
  (addBeam(N, r, [0, 0, 0.133], [0.22, 0.168, 0.133], 0.014),
    addBeam(N, r, [0, 0, 0.133], [-0.146, 0.099, 0.133], 0.023));
  let T = createCanvasTexture(512, 512, (U) => {
    ((U.fillStyle = "#faf5e8"),
      U.fillRect(0, 0, 512, 512),
      U.translate(256, 256),
      (U.strokeStyle = "#b88b47"),
      (U.lineWidth = 6));
    for (let X = 0; X < 10; X++) {
      (U.rotate(MATH_PI / 5), U.beginPath());
      for (let [z, re] of [
        [0, -85],
        [-77, -154],
        [-63, -210],
        [0, -227],
        [63, -210],
        [77, -154],
        [0, -85],
      ])
        U.lineTo(z, re);
      U.stroke();
    }
    ((U.strokeStyle = "#cdbfa6"), U.strokeRect(-248, -248, 496, 496));
  });
  T.repeat.set(8, 7);
  let Q = createMaterial(16777215, {
    map: T,
    emissive: 7828326,
    emissiveMap: T,
    side: THREE.DoubleSide,
  });
  for (let U of [-1, 1]) {
    addGroundPlane(e, Q, U * 12.67, 4.64, -11, 13.71, 13.05);
    for (let X = 0; X < 3; X++) {
      let z = createGroup(e, U * 8.29, 4.06, -6.83 - X * 4.14);
      (addCylinder(z, i, 0, 0.307, 0, 0.025, 0.025, 0.64),
        addCylinder(z, i, 0, 0, 0, 0.169, 0.124, 0.143));
      for (let re = 0; re < 3; re++)
        addBox(
          createGroup(z, 0, 0, 0, (re * TAU) / 3),
          i,
          0.455,
          0,
          0,
          0.65,
          0.036,
          0.15,
        ).rotation.x = 0.146;
    }
    addBox(e, n, U * 5.89, 5.43, -11, 0.24, 0.66, 13.04);
    for (let X = 0; X < 25; X++)
      addBox(e, s, U * 5.738, 5.43, -4.8 - X * 0.52, 0.034, 0.26, 0.26).rotation.x = MATH_PI / 4;
  }
  for (let U of [-1, 1])
    (addBox(e, i, 0, 5.12, -11 + U * 5.992, 11.75, 0.99, 1.43),
      addBox(e, n, 0, 5.46, -11 + U * 5.244, 11.75, 0.56, 0.073),
      addBox(e, 1912134, 0, 6.17, -11 + U * 5.797, 11.75, 0.92, 1));
  let G = new THREE.Shape();
  (G.moveTo(-19.5, -7), G.lineTo(19.5, -7), G.lineTo(19.5, 7), G.lineTo(-19.5, 7), G.closePath());
  let B = new THREE.Path();
  (B.absarc(0, 0, 5.28, 0, TAU, !0),
    G.holes.push(B),
    (addMesh(
      e,
      new THREE.ShapeGeometry(G, 48),
      createMaterial(t, {
        side: THREE.DoubleSide,
      }),
      0,
      11.53,
      -11,
    ).rotation.x = -MATH_PI / 2),
    f(0, 11.59, -11, 5.44, 4.33),
    f(9.7, 11.59, -11, 1.79, 1.5));
  let ee = createCanvasTexture(1024, 1024, (U) => {
      ((U.fillStyle = "#d9a372"), U.fillRect(0, 0, 1024, 1024), U.translate(512, 512));
      for (let [X, z, re, J] of [
        [492, 33, "#8c472c", 72],
        [436, 55, "#d9ae6a", 64],
        [363, 65, "#c88941", 48],
        [292, 33, "#59312b", 48],
        [218, 84, "#174379", 24],
        [150, 48, "#9c4a29", 24],
        [84, 83, "#263052", 16],
      ]) {
        ((U.strokeStyle = re),
          (U.lineWidth = z),
          U.beginPath(),
          U.arc(0, 0, X, 0, TAU),
          U.stroke());
        for (let b = 0; b < J; b++) {
          (U.save(), U.rotate((TAU * b) / J), U.translate(0, X));
          for (let ae = 0; ae < 2; ae++)
            (U.rotate(MATH_PI / 4),
              (U.strokeStyle = ae ? "#f2e5c1" : "#322536"),
              (U.lineWidth = 3),
              U.strokeRect(-z * 0.27, -z * 0.27, z * 0.54, z * 0.54));
          U.restore();
        }
      }
      for (let [X, z, re] of [
        [456, 36, 19],
        [393, 36, 24],
        [326, 36, 21],
        [256, 28, 15],
        [180, 24, 12],
      ])
        for (let J = 0; J < z; J++) {
          (U.save(), U.rotate((TAU * J) / z), U.translate(0, X));
          for (let b = 0; b < 8; b++)
            (U.rotate(MATH_PI / 4),
              U.beginPath(),
              U.moveTo(0, 0),
              U.quadraticCurveTo(-re * 0.62, -re * 0.58, 0, -re),
              U.quadraticCurveTo(re * 0.62, -re * 0.58, 0, 0),
              (U.fillStyle = b % 2 ? "#712e22" : "#833a26"),
              U.fill(),
              (U.lineWidth = 1.3),
              (U.strokeStyle = "#ffde93"),
              U.stroke());
          U.restore();
        }
    }),
    D = new THREE.SphereGeometry(1, 72, 40, 0, TAU, 0, MATH_PI / 2),
    xe = D.attributes.position;
  for (let U = 0; U < xe.count; U++)
    D.attributes.uv.setXY(U, 0.5 + 0.5 * xe.getX(U), 0.5 + 0.5 * xe.getZ(U));
  addMesh(
    e,
    D,
    createMaterial(16777215, {
      side: THREE.BackSide,
      map: ee,
      emissiveMap: ee,
      emissive: 15057054,
    }),
    0,
    11.51,
    -11,
  ).scale.set(5.33, 4.18, 5.33);
  for (let U = 0; U < 30; U++)
    addSphere(
      e,
      u,
      5.23 * Math.cos((U * TAU) / 30),
      11.47,
      -11 + 5.23 * Math.sin((U * TAU) / 30),
      0.065,
    );
}
function aV() {
  let o = jn,
    e = o.stairs - o.start,
    t = Ni - o.steps * o.riser,
    i = createMaterial(3158326, {
      roughness: 0.42,
      metalness: 0.12,
      emissive: 1316122,
    }),
    n = createCanvasTexture(1024, 1024, (l) => {
      let f = 61,
        h = () => (f = (Math.imul(f, 1664525) + 1013904223) >>> 0) / 4294967296;
      ((l.fillStyle = "#625d57"), l.fillRect(0, 0, 1024, 1024));
      for (let x = 0; x < 4; x++)
        for (let M = 0; M < 4; M++) {
          (l.save(),
            l.translate(M * 256 + 128, x * 256 + 128),
            l.beginPath(),
            l.rect(-128, -128, 256, 256),
            l.clip());
          for (let k = 0; k <= 10; k++) {
            let d = k * 17,
              K = Math.max(1, Math.round((TAU * (d + 8)) / 21)),
              I = TAU / K,
              Z = h() * I;
            for (let V = 0; V < K; V++) {
              let p = Z + V * I,
                v = 137 + Math.floor(57 * h());
              (l.beginPath(),
                l.arc(0, 0, d + 16.6, p, p + I),
                l.arc(0, 0, d + 0.25, p + I, p, !0),
                l.closePath(),
                (l.fillStyle = "rgb(" + v + "," + (v - 5) + "," + (v - 10) + ")"),
                l.fill(),
                (l.lineWidth = 0.9),
                (l.strokeStyle = "#6b645d"),
                l.stroke(),
                l.beginPath(),
                l.arc(0, 0, d + 1.2, p, p + I),
                (l.strokeStyle = "#fff9eb88"),
                l.stroke());
            }
          }
          l.restore();
        }
      for (let x = 0; x < 94e3; x++)
        ((l.fillStyle = x % 2 ? "#fff4db40" : "#2a261d29"),
          l.fillRect(h() * 1024, h() * 1024, 2, 1));
    });
  n.repeat.set(1, 1.333);
  let s = createMaterial(12945016, {
      roughness: 0.64,
      emissive: 4465696,
    }),
    r = createMaterial(9983817, {
      emissive: 3217167,
    });
  function a(l, f, h, x, M, k, d, K) {
    let I = new THREE.BoxGeometry(h, d, x),
      Z = I.attributes.position;
    for (let V = 0; V < Z.count; V++) Z.setY(V, Z.getY(V) + ((k - M) * Z.getZ(V)) / x);
    (I.computeVertexNormals(), addMesh(campusGroup, I, K, l, (M + k - d) / 2, f + x / 2));
  }
  a(
    o.x,
    o.start,
    2 * o.half,
    e,
    o.base,
    t,
    t,
    createMaterial(16777215, {
      map: n,
      emissiveMap: n,
      emissive: 5328977,
    }),
  );
  let m = createMaterial(6645092, {
      emissive: 2500394,
    }),
    u = o.half + o.strip,
    c = o.x + (o.strip - o.half) / 2;
  for (let l = 0; l < o.steps; l++) {
    let f = o.stairs + l * o.tread,
      h = t + (l + 1) * o.riser;
    (addBox(campusGroup, i, c, h / 2, f + o.tread / 2, u, h, o.tread),
      addBox(campusGroup, m, c, h - 0.018, f - 0.013, u + 0.008, 0.036, 0.034));
    for (let x = 0; x < 3; x++)
      addBox(campusGroup, 1052949, c, h + 0.001, f + 0.045 + 0.017 * x, u - 0.08, 0.002, 0.008);
  }
  a(
    o.x + u / 2,
    o.stairs,
    o.half - o.strip,
    co - o.stairs,
    t,
    Ni,
    Ni,
    createMaterial(7763575, {
      emissive: 2697258,
    }),
  );
  for (let l of [-1, 1]) {
    let f = o.x + l * (o.half + 0.112);
    for (let x = 0; x < 20; x++) {
      let M = e / 20,
        k = o.start + M * x,
        d = o.base + o.slope * (k - o.start) + 0.134;
      a(f, k, 0.224, M, d, d + o.slope * M, t + 0.18, x % 2 ? 2631465 : 15183153);
    }
    addCollider(f, o.start + e / 2, 0.224, e, t + 0.16);
    let h = o.x + l * 2.48;
    for (let x = 0; x < 3; x++) {
      let M = o.stairs - 1.21 - 2.37 * x,
        k = o.base + o.slope * (M - o.start) + 0.501;
      for (let [d, K, I, Z, V] of [
        [-0.104, 0.523, 2.22, 0.048, s],
        [-0.069, 0.598, 2.26, 0.024, r],
        [-0.032, 0.63, 2.311, 0.05, s],
      ])
        addBox(campusGroup, V, h, k + d, M, K, Z, I);
      for (let d of [-1, 1]) {
        let K = M + d * 0.932,
          I = o.base + (K - o.start) * o.slope - 0.011,
          Z = k - I - 0.12,
          V = new THREE.Shape();
        (V.moveTo(-0.272, 0),
          V.lineTo(-0.133, 0),
          V.lineTo(-0.133, Z * 0.4),
          V.quadraticCurveTo(-0.133, Z * 0.68, 0, Z * 0.85),
          V.quadraticCurveTo(0.133, Z * 0.68, 0.133, Z * 0.4),
          V.lineTo(0.133, 0),
          V.lineTo(0.272, 0),
          V.lineTo(0.272, Z),
          V.lineTo(-0.272, Z),
          V.closePath(),
          addMesh(
            campusGroup,
            new THREE.ExtrudeGeometry(V, {
              depth: 0.153,
              bevelEnabled: !1,
              curveSegments: 9,
            }),
            s,
            h,
            I,
            K - 0.0765,
          ),
          addBox(campusGroup, r, h, I + Z - 0.016, K, 0.559, 0.04, 0.187));
        for (let p of [-1, 1])
          (addBox(campusGroup, r, h + p * 0.2, I + 0.039, K, 0.146, 0.063, 0.177),
            addCylinder(
              campusGroup,
              s,
              h + p * 0.21,
              I + Z * 0.47,
              K - 0.067,
              0.042,
              0.056,
              Z * 0.69,
              8,
            ));
      }
      addCollider(h, M, 0.63, 2.311, k);
    }
  }
}
export var Dr = 1136025;
export var mV = 1586803;
export var Fh = 14272943;
export var uV = 1457013;
export var Wh = 14107700;

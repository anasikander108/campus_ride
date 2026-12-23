/**
 * render/software-renderer
 * Canvas-2D fallback renderer used when WebGL2 is unavailable (?lite).
 * Auto-split from the production bundle; identifiers marked in docs/NAMING.md were renamed from minified names.
 */
import * as THREE from "three";
import { sharedUniforms } from "./shader-patches.js";
import { Jt, Xt, campusGroup, qt } from "./scene-helpers.js";
import { Fo, oo, pn } from "../world/decor-and-characters.js";
import { JI, Sh, Yh, rV, sV } from "../game/game-mode.js";
export function createSoftwareRenderer(o, e = !1) {
  let t = o.getContext("2d", {
      alpha: !1,
    }),
    i,
    n,
    s,
    r,
    a,
    m,
    u = 1,
    c = new THREE.Matrix4(),
    l = new THREE.Matrix4(),
    f = new THREE.Frustum(),
    h = new THREE.Vector3();
  function x(J, b) {
    let ae = e ? 1 : Math.min(1, Math.sqrt(31e4 / (J * b)));
    ((i = o.width = Math.round(J * ae)),
      (n = o.height = Math.round(b * ae)),
      (s = t.createImageData(i, n)),
      (r = new Uint32Array(s.data.buffer)),
      (a = new Float32Array(r.length)));
  }
  let M = e ? 2304 : 896,
    k = e ? 108 : 90,
    d = new Float32Array(M * M),
    K = new Uint32Array(M * M),
    I = new THREE.OrthographicCamera(-k / 2, k / 2, k / 2, -k / 2, 1, 370),
    Z = new THREE.Vector3(1e3, 0, 0),
    V = new THREE.Vector3(),
    p = new THREE.Matrix4(),
    v = !1,
    _ = -1;
  function R(J, b) {
    if (N || Q) return;
    (b.getWorldDirection(V), (V.y = 0), V.multiplyScalar(e ? 18 : 6).add(b.position), (V.y = 0));
    let ae = M / k;
    if (e || Z.distanceToSquared(V) > 625 || Y !== _) {
      (Z.copy(V),
        (_ = Y),
        I.position.set(73, Y ? 29 : 71, 53).add(Z),
        I.lookAt(Z),
        I.updateMatrixWorld(),
        c.copy(I.matrixWorldInverse),
        f.setFromProjectionMatrix(l.multiplyMatrices(I.projectionMatrix, c)));
      let Me = [r, a, m, i, n];
      ((a = d),
        a.fill(0),
        (r = K),
        (m = ae),
        (i = n = M),
        (v = !0),
        (e ? J : campusGroup).traverseVisible(z),
        (v = !1),
        ([r, a, m, i, n] = Me));
    }
    let ke = p.multiplyMatrices(I.matrixWorldInverse, b.matrixWorld).elements,
      _e = (e ? 0.093 : 0.204) * (Y ? 1.7 : 1),
      oe = 0.5 * M;
    for (let Me = 0, E = 0; Me < n; Me++) {
      let Xe = (n * 0.5 - Me) / m,
        Ie = Xe * ke[4] - ke[8],
        ge = Xe * ke[5] - ke[9],
        Ue = Xe * ke[6] - ke[10];
      for (let Le = 0; Le < i; Le++, E++) {
        if (!a[E]) continue;
        let Se = 1 / a[E],
          F = (Le - i * 0.5) / m,
          O = oe + ae * (ke[12] + Se * (Ie + ke[0] * F)),
          A = oe - ae * (ke[13] + Se * (ge + ke[1] * F));
        if (O < 1 || A < 1 || O > M - 2 || A > M - 2) continue;
        let me = (A | 0) * M + (O | 0),
          Ze = 400 + ke[14] + Se * (Ue + ke[2] * F) + _e,
          fe = e
            ? ((d[me] > Ze) + (d[me + 1] > Ze) + (d[me + M] > Ze) + (d[me + M + 1] > Ze)) / 4
            : +(d[me] > Ze);
        if (fe === 0) continue;
        let Ge = r[E],
          Je =
            (1 -
              0.65 *
                (Math.max(0, Math.min(Ge & 255, (Ge >> 8) & 255, (Ge >> 16) & 255) - 195) / 60)) *
            fe *
            Math.min(1, O / 90, A / 90, (M - O) / 90, (M - A) / 90);
        r[E] = Sh(
          (Ge & 255) * (1 - 0.36 * Je),
          ((Ge >> 8) & 255) * (1 - 0.31 * Je),
          ((Ge >> 16) & 255) * (1 - 0.209 * Je),
        );
      }
    }
  }
  let y, w, j, S, Y, N, T, Q, G, B, ee, D;
  function xe(J, b, ae, ke, _e, oe, Me, E, Xe) {
    let Ie = J[0],
      ge = J[1],
      Ue = b[0],
      Le = b[1],
      Se = ae[0],
      F = ae[1],
      O = Math.max(0, Math.ceil(Math.min(Ie, Ue, Se))),
      A = Math.min(i - 1, Math.max(Ie, Ue, Se) | 0),
      me = Math.max(0, Math.ceil(Math.min(ge, Le, F))),
      Ze = Math.min(n - 1, Math.max(ge, Le, F) | 0);
    if (A < O || Ze < me) return;
    let fe = (Le - F) * (Ie - Se) + (Se - Ue) * (ge - F);
    if (Math.abs(fe) < 0.21) return;
    let Ge = (Le - F) / fe,
      $e = (Se - Ue) / fe,
      Je = (F - ge) / fe,
      rt = (Ie - Se) / fe,
      Re = Ge * (O - Se) + $e * (me - F),
      Te = Je * (O - Se) + rt * (me - F),
      Be = ae[2],
      De = J[2] - Be,
      be = b[2] - Be,
      lt = ae[3] * Be,
      at = J[3] * J[2] - lt,
      Zt = b[3] * b[2] - lt,
      C = ae[4] * Be,
      Fe = J[4] * J[2] - C,
      ce = b[4] * b[2] - C,
      Ke = Sh(ke, _e, oe);
    for (let ye = me; ye <= Ze; ye++, Re += $e, Te += rt) {
      let je = Re,
        tt = Te,
        ft = ye * i + O;
      for (let St = O; St <= A; St++, ft++, je += Ge, tt += Je) {
        if (je < -1e-6 || tt < -1e-6 || je + tt > 1.000001) continue;
        let _t = Be + De * je + be * tt;
        if (_t <= a[ft]) continue;
        if (!Me) {
          ((r[ft] = Ke), (a[ft] = _t));
          continue;
        }
        let ti = (lt + at * je + Zt * tt) / _t,
          vt = (C + Fe * je + ce * tt) / _t,
          At =
            4 *
            ((((ti - Math.floor(ti)) * Me.w) | 0) +
              (((1 - vt + Math.floor(vt)) * (Me.h - 0.001)) | 0) * Me.w),
          Oi = Me.data;
        Oi[At + 3] < E ||
          ((a[ft] = _t),
          (r[ft] = Sh((ke * Oi[At]) / 255, (_e * Oi[At + 1]) / 255, (oe * Oi[At + 2]) / 255)));
      }
    }
  }
  let U = Array.from(
    {
      length: 7,
    },
    () => new Float64Array(5),
  );
  function X(J) {
    if (v) {
      ((J[0] = i * 0.5 + m * J[0]), (J[1] = n * 0.5 - m * J[1]), (J[2] = 400 - J[2]));
      return;
    }
    let b = 1 / J[2];
    ((J[0] = i * 0.5 + m * J[0] * b), (J[1] = n * 0.5 - m * J[1] * b), (J[2] = b));
  }
  function z(J) {
    let b = J.material,
      ae = J.geometry;
    if (
      !J.isMesh ||
      !ae.attributes.position ||
      b.isShaderMaterial ||
      J.isInstancedMesh ||
      b.transparent ||
      b.opacity === 0 ||
      (v && (!J.castShadow || b === oo || b === Fo || b === pn)) ||
      (ae.boundingSphere || ae.computeBoundingSphere(), !f.intersectsObject(J))
    )
      return;
    let { vs: ke, rgb: _e, ids: oe, bounds: Me, norm: E, uv: Xe } = JI.get(ae) || sV(ae),
      Ie = J.matrixWorld.elements,
      ge = l.multiplyMatrices(c, J.matrixWorld).elements,
      Ue = Yh(b.color.r),
      Le = Yh(b.color.g),
      Se = Yh(b.color.b),
      F = rV(b),
      O = Math.max(2, 255 * b.alphaTest),
      A = b === oo ? 1 : b === Fo ? 2 : b === pn ? 3 : 0,
      me = b === qt || b.emissiveMap || b.emissiveIntensity > 1.6,
      Ze = J.matrixWorld.getMaxScaleOnAxis();
    for (let fe = 0; fe < Me.length; fe++) {
      let Ge = Me[fe],
        $e = Ge[2],
        Je = Ge[3],
        rt = Ge[4],
        Re = Ge[5] * Ze,
        Te = -(ge[2] * $e + ge[6] * Je + ge[10] * rt + ge[14]);
      if (v) {
        if (
          Math.abs(ge[0] * $e + ge[4] * Je + ge[8] * rt + ge[12]) > k / 2 + Re ||
          Math.abs(ge[1] * $e + ge[5] * Je + ge[9] * rt + ge[13]) > k / 2 + Re
        )
          continue;
      } else if (
        Te + Re < 0.08 ||
        Te - Re > 520 ||
        Math.abs(ge[0] * $e + ge[4] * Je + ge[8] * rt + ge[12]) >
          ((i * 0.5) / m) * (Te + Re) + Re ||
        Math.abs(ge[1] * $e + ge[5] * Je + ge[9] * rt + ge[13]) > ((n * 0.5) / m) * (Te + Re) + Re
      )
        continue;
      if (!(!e && !v && Re * m < Te * 1.6))
        for (let Be = Ge[0]; Be < Ge[1]; Be += 3) {
          let De = oe ? oe[Be] : Be,
            be = De * 3,
            lt = 0,
            at = 0;
          for (let vt = 0; vt < 3; vt++) {
            let At = U[vt],
              Oi = oe ? oe[Be + vt] : Be + vt,
              ii = Oi * 3,
              rn = ke[ii],
              Fi = ke[ii + 1],
              Vn = ke[ii + 2];
            ((At[0] = ge[0] * rn + ge[4] * Fi + ge[8] * Vn + ge[12]),
              (At[1] = ge[1] * rn + ge[5] * Fi + ge[9] * Vn + ge[13]),
              (At[2] = -(ge[2] * rn + ge[6] * Fi + ge[10] * Vn + ge[14])),
              At[2] < 0.08 && lt++,
              (at += At[2]),
              (At[3] = A ? rn * (A === 1 ? 0.19 : 0.224) : Xe ? Xe[2 * Oi] : 0),
              (At[4] = A ? Vn * (A === 1 ? 0.19 : 0.224) : Xe ? Xe[2 * Oi + 1] : 0));
          }
          if (lt === 3) continue;
          let Zt = U[0],
            C = U[1],
            Fe = U[2];
          if (!lt) {
            if (
              (X(Zt),
              X(C),
              X(Fe),
              (Zt[0] < 0 && C[0] < 0 && Fe[0] < 0) ||
                (Zt[0] > i && C[0] > i && Fe[0] > i) ||
                (Zt[1] < 0 && C[1] < 0 && Fe[1] < 0) ||
                (Zt[1] > n && C[1] > n && Fe[1] > n))
            )
              continue;
            let vt = (C[0] - Zt[0]) * (Fe[1] - Zt[1]) - (Fe[0] - Zt[0]) * (C[1] - Zt[1]);
            if (
              Math.abs(vt) < 0.21 ||
              (vt < 0 && b.side === THREE.FrontSide && J.matrixWorld.determinant() < 0)
            )
              continue;
          }
          if (v) {
            lt || xe(Zt, C, Fe, 0, 0, 0, b.alphaTest > 0 ? F : null, O);
            continue;
          }
          let ce = E?.[be] || 0,
            Ke = E?.[be + 1] || 0,
            ye = E?.[be + 2] || 0,
            je = 0.667 + 0.125 * Ke + 0.317 * Math.max(0, -0.636 * ce + 0.558 * Ke + 0.529 * ye),
            tt = _e ? _e[be] : Ue,
            ft = _e ? _e[be + 1] : Le,
            St = _e ? _e[be + 2] : Se;
          ((b === Jt || b === Xt) &&
            ((tt = 35 + Ke * 13),
            (ft = b === Jt ? 107 : 68),
            (St = b === Jt ? 104 : 76),
            N && b === Jt && ((tt = 246), (ft = 187), (St = 77), (je = 1.5))),
            A === 1 && ((tt = 196), (ft = 219), (St = 174), (je = 0.94)),
            A === 2 && ((tt = 233), (ft = 235), (St = 241), (je = 0.76)),
            A === 3 && (je = 0.94),
            A && T && (je *= 0.69),
            b.userData.enamel && (je = 0.72 + 0.27 * je),
            (tt *= je * B),
            (ft *= je * ee),
            (St *= je * D),
            me &&
              ((tt = Math.max(Ue * 0.9, tt)),
              (ft = Math.max(Le * 0.88, ft)),
              (St = Math.max(Se * 0.859, St))));
          let _t = A ? 0 : Math.min(0.95, Math.max(0, (at * G) / 3 - 0.045));
          if (((tt += _t * (y - tt)), (ft += _t * (w - ft)), (St += _t * (j - St)), !lt)) {
            xe(Zt, C, Fe, tt, ft, St, F, O);
            continue;
          }
          let ti = 3;
          for (let vt = 0; vt < 3; vt++) {
            let At = U[vt],
              Oi = U[(vt + 1) % 3];
            if ((At[2] >= 0.08 && U[ti++].set(At), At[2] < 0.08 != Oi[2] < 0.08)) {
              let ii = (0.08 - At[2]) / (Oi[2] - At[2]),
                rn = U[ti++];
              for (let Fi = 0; Fi < 5; Fi++) rn[Fi] = At[Fi] + (Oi[Fi] - At[Fi]) * ii;
            }
          }
          for (let vt = 3; vt < ti; vt++) X(U[vt]);
          (xe(U[3], U[4], U[5], tt, ft, St, F, O),
            ti === 7 && xe(U[3], U[5], U[6], tt, ft, St, F, O));
        }
    }
  }
  function re(J, b) {
    (J.updateMatrixWorld(),
      b.updateMatrixWorld(),
      c.copy(b.matrixWorldInverse),
      f.setFromProjectionMatrix(l.multiplyMatrices(b.projectionMatrix, c)),
      (m = 0.5 * n * b.projectionMatrix.elements[5]),
      a.fill(0),
      (N = sharedUniforms.night.value),
      (Y = sharedUniforms.dusk.value),
      (T = sharedUniforms.rain.value),
      (Q = sharedUniforms.grey.value),
      ([y, w, j] = N ? [53, 77, 119] : Q ? [187, 199, 203] : Y ? [255, 182, 134] : [206, 229, 241]),
      ([B, ee, D] = N
        ? [0.32, 0.412, 0.618]
        : Q
          ? [0.78, 0.837, 0.89]
          : Y
            ? [1.134, 0.853, 0.693]
            : [1.068, 1.041, 1]),
      (G = (J.fog?.density || 0.00335) * 0.74));
    let ae = N ? [6, 14, 34] : Q ? [90, 109, 137] : Y ? [81, 90, 161] : [41, 129, 199];
    for (let ke = 0; ke < n; ke++) {
      let _e = Math.min(
        1,
        Math.max(0, Math.sin(b.rotation.x + Math.atan((n * 0.5 - ke) / m)) * 1.36),
      );
      r.fill(
        Sh(y + (ae[0] - y) * _e, w + (ae[1] - w) * _e, j + (ae[2] - j) * _e),
        ke * i,
        (ke + 1) * i,
      );
    }
    if ((J.traverseVisible(z), R(J, b), t.putImageData(s, 0, 0), T)) {
      ((t.strokeStyle = "rgba(208,234,253,.35)"), (t.lineWidth = 0.71), t.beginPath());
      for (let ke = 0; ke < i * 0.72; ke++) {
        let _e = (ke * 137.23) % i,
          oe = (ke * 91.23 + sharedUniforms.t.value * (311 + (ke % 118))) % n;
        (t.moveTo(_e, oe), t.lineTo(_e - 1.2, oe + 8));
      }
      t.stroke();
    }
  }
  return {
    setSize: x,
    render: re,
    setPixelRatio() {},
    shadowMap: {},
    software: !0,
  };
}

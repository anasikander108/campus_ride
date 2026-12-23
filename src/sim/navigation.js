/**
 * sim/navigation
 * Navigation grid, road snapping and route finding (Dijkstra) for walking/driving auto-routes.
 * Auto-split from the production bundle; identifiers marked in docs/NAMING.md were renamed from minified names.
 */
import { LANDMARKS, VEHICLE_ROADS, WALKWAYS, roadSegmentDistance } from "../data/campus-layout.js";
import { isClearGround, isClearGroundOutsideMosque } from "./ground-and-collision.js";
export var Ti = LANDMARKS[10];
var Pi = 284;
var W5 = 332;
var hn = Pi * W5;
var sa = new Uint8Array(hn);
var qo = (o, e) => (Math.round(e) + 135) * Pi + Math.round(o) + 154;
var un = (o) => (o % Pi) - 154;
var cn = (o) => Math.floor(o / Pi) - 135;
var zh = [-1, 1, Pi, -Pi, Pi - 1, Pi + 1, -Pi - 1, -Pi + 1];
var xk = !1;
function kk() {
  if (!xk) {
    for (let o of [WALKWAYS, VEHICLE_ROADS])
      for (let e of o) {
        let [t, i, n, s, r] = e,
          a = r / 2 + 1.25;
        for (let m = Math.floor(Math.min(t, n) - a); m <= Math.max(t, n) + a; m++)
          for (let u = Math.floor(Math.min(i, s) - a); u <= Math.max(i, s) + a; u++) {
            let c = roadSegmentDistance(m, u, e);
            c < 0.15
              ? (sa[qo(m, u)] = o === VEHICLE_ROADS ? 2 : 1)
              : !sa[qo(m, u)] && c < 1.6 && o === VEHICLE_ROADS && (sa[qo(m, u)] = 1);
          }
      }
    xk = !0;
  }
}
var as;
var Ah = new Uint8Array(hn);
function Ph(o, e, t, i) {
  for (let n = 1; n < 12; n++) if (!vm(o + ((t - o) * n) / 12, e + ((i - e) * n) / 12)) return !1;
  return !0;
}
export var vm = (o, e) =>
  isClearGroundOutsideMosque(o, e, 1.29) &&
  !(o > 92.7 && o < 97.7 && Math.abs(e + 48) < 4.8) &&
  !(o > 100.2 && o < 106 && Math.abs(e - 69.9) < 4.7) &&
  VEHICLE_ROADS.some((t) => roadSegmentDistance(o, e, t) <= -1.16);
function dk() {
  if (as) return as;
  let o = new Uint8Array(hn),
    e = [qo(100, 82)];
  for (let t = 0; t < hn; t++) sa[t] === 2 && vm(un(t), cn(t)) && (o[t] = 1);
  for (let t = 0; t < hn; t++)
    if (o[t])
      for (let i = 0; i < 8; i++) {
        let n = t + zh[i];
        o[n] && Ph(un(t), cn(t), un(n), cn(n)) && (Ah[t] |= 1 << i);
      }
  ((as = new Uint8Array(hn)), (as[e[0]] = 1));
  for (let t = 0; t < e.length; t++)
    for (let i of [-1, 1, Pi, -Pi]) {
      let n = e[t] + i;
      o[n] && !as[n] && Ah[e[t]] & (1 << zh.indexOf(i)) && ((as[n] = 1), e.push(n));
    }
  return as;
}
export function snapToCarRoad(o, e) {
  kk();
  let t = dk(),
    i = qo(o, e);
  if (t[i]) return [un(i), cn(i)];
  let n = 1 / 0,
    s;
  for (let r = 0; r < hn; r++)
    if (t[r]) {
      let a = (un(r) - o) ** 2 + (cn(r) - e) ** 2;
      a < n && ((n = a), (s = r));
    }
  return [un(s), cn(s)];
}
export function createRouteFinder(o, e = !1) {
  let t = o > 0.35 || e ? isClearGroundOutsideMosque : isClearGround;
  kk();
  let i = new Float32Array(hn),
    n = o > 1 ? [6, 3, 1] : o > 0.35 ? [1.84, 1, 1] : [1.28, 1, 1.1];
  for (let x = 0; x < hn; x++)
    (o > 1 ? dk()[x] : t(un(x), cn(x), Math.max(0.54, o + 0.075))) && (i[x] = n[sa[x]]);
  let s = new Int32Array(hn),
    r = new Float64Array(hn),
    a = new Int32Array(hn + 1),
    m = new Int32Array(hn),
    u = 0,
    c = null;
  function l(x, M) {
    r[x] = M;
    let k = m[x] || ++u;
    for (; k > 1 && M < r[a[k >> 1]];) ((a[k] = a[k >> 1]), (m[a[k]] = k), (k >>= 1));
    ((a[k] = x), (m[x] = k));
  }
  function f() {
    let x = a[1],
      M = a[u--];
    if (((m[x] = -1), u)) {
      let k = 1;
      for (; k * 2 <= u;) {
        let d = k * 2;
        if ((d < u && r[a[d + 1]] < r[a[d]] && d++, r[M] <= r[a[d]])) break;
        ((a[k] = a[d]), (m[a[k]] = k), (k = d));
      }
      ((a[k] = M), (m[M] = k));
    }
    return x;
  }
  function h(x) {
    ((c = x), s.fill(-1), r.fill(1 / 0), m.fill(0), (u = 0));
    let [M, k] = o > 1 ? snapToCarRoad(x.x, x.z) : [x.x, x.z];
    for (let d = -5; d <= 5; d++)
      for (let K = -5; K <= 5; K++) {
        let I = qo(M + d, k + K),
          Z = Math.hypot(M - un(I), k - cn(I));
        i[I] && Z <= (o > 1 ? 1.25 : 5.8) && l(I, Z * 1.22);
      }
    for (; u;) {
      let d = f();
      for (let K = 0; K < 8; K++) {
        let I = zh[K],
          Z = d + I;
        if (
          !i[Z] ||
          m[Z] === -1 ||
          (o > 1 && !(Ah[d] & (1 << K))) ||
          (K >= 4 && (!i[d + Math.sign(I) * Pi] || !i[Z - Math.sign(I) * Pi]))
        )
          continue;
        let V = r[d] + (i[d] + i[Z]) * (K >= 4 ? 0.70710678 : 0.5);
        V >= r[Z] || ((s[Z] = d), l(Z, V));
      }
    }
  }
  return (x, M, k) => {
    c !== k && h(k);
    let d = qo(x, M);
    if (!Number.isFinite(r[d]) || (o > 1 && !Ph(x, M, un(d), cn(d)))) {
      let I = 1 / 0;
      for (let Z = -3; Z <= 3; Z++)
        for (let V = -3; V <= 3; V++) {
          let p = qo(x + Z, M + V),
            v = Math.hypot(x - un(p), M - cn(p));
          if (!Number.isFinite(r[p]) || v >= I) continue;
          let _ = o <= 1 || Ph(x, M, un(p), cn(p));
          for (let R = 1; R <= 6; R++)
            if (!t(x + ((un(p) - x) * R) / 6, M + ((cn(p) - M) * R) / 6, o)) {
              _ = !1;
              break;
            }
          _ && ((d = p), (I = v));
        }
    }
    let K = [];
    for (; d !== -1 && Number.isFinite(r[d]);) (K.push([un(d), cn(d)]), (d = s[d]));
    return K;
  };
}

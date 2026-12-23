/**
 * sim/ground-and-collision
 * Ground height, flood weight, mosque/women's-area zones, AABB colliders and walkability tests.
 * Auto-split from the production bundle; identifiers marked in docs/NAMING.md were renamed from minified names.
 */
import {
  $o,
  Dh,
  Dt,
  LANDMARKS,
  Ni,
  VEHICLE_ROADS,
  WALKWAYS,
  Y5,
  co,
  di,
  ra,
  roadSegmentDistance,
} from "../data/campus-layout.js";
import { snapToCarRoad } from "./navigation.js";
export function groundHeightAt(o, e) {
  if (e >= Dt.start && e < co && Math.abs(o - Dt.x) <= Dt.half) {
    if (e < Dt.stairs) return Dt.base + (e - Dt.start) * Dt.slope;
    let a = (e - Dt.stairs) / Dt.tread;
    return Ni - (Dt.steps - (o - Dt.x > Dt.strip ? a : Math.floor(a) + 1)) * Dt.riser;
  }
  if (
    isInsideMosque(o, e) &&
    e >= co &&
    (Math.abs(o - Dt.x) <= Dt.half || (e >= 104 && Math.abs(o - Dt.x) <= 19.5))
  )
    return Ni;
  let t = Dh,
    i = Math.abs(o - t.x),
    n = t.z - e;
  if (n >= 0 && n <= t.landing + t.run) {
    if (i <= t.half) return t.rise * di((t.landing + t.run - n) / t.run + 0.5 / t.steps, 0, 1);
    if (i <= t.half + t.span && n >= t.rampBack && n <= t.rampFront)
      return t.rise * (1 - (i - t.half) / t.span);
  }
  let s = Y5(o, e);
  if (s >= 0) return s;
  let r = !1;
  for (let a of VEHICLE_ROADS) {
    let m = roadSegmentDistance(o, e, a);
    if (m < 0.1) return 0;
    m < 2 && (r = !0);
  }
  return r && !WALKWAYS.some((a) => roadSegmentDistance(o, e, a) < -0.15) ? $o - 0.035 : 0;
}
export function floodWeightAt(o, e) {
  let t = Math.min(o + 97.15 - (74 - e) * 0.212, 23.3 - o, e + 38.85, 71.5 - e);
  return t <= 0 ? 0 : Math.min(1, 0.45 + t / 14);
}
export var mosqueSolids = [
  {
    x: -7,
    z: 102.5,
    w: 5.42,
    d: 2.5,
    h: 1 / 0,
  },
  {
    x: -7,
    z: 122,
    w: 19.64,
    d: 18,
    h: 1 / 0,
  },
];
export function isInsideMosque(o, e, t = 0) {
  return mosqueSolids.some((i) => Math.abs(o - i.x) <= i.w + t && Math.abs(e - i.z) <= i.d + t);
}
export var womensArea = {
  left: -0.03,
  right: 12.5,
  front: 126.22,
  back: 139.85,
  ceiling: 4.88 + Ni,
  roof: 11.6 + Ni,
};
export function isInsideWomensArea(o, e, t = 0) {
  let i = womensArea;
  return o >= i.left - t && o <= i.right + t && e >= i.front - t && e <= i.back + t;
}
export var ar = LANDMARKS[13];
export var colliders = [];
export function addCollider(o, e, t, i, n = 12) {
  colliders.push({
    x: o,
    z: e,
    w: t / 2,
    d: i / 2,
    h: n,
  });
}
export function isClearGround(o, e, t = 0.33, i = 0) {
  if (
    o < ra(e) - 4 + t ||
    o > Math.min(119, 110 + 0.11 * e) - t ||
    e < Math.max(-132, -126 - o * 0.083) - t ||
    e > 192 - t
  )
    return !1;
  for (let n of colliders)
    if (n.h > i && Math.abs(o - n.x) < n.w + t && Math.abs(e - n.z) < n.d + t) return !1;
  return !0;
}
export function isClearGroundOutsideMosque(o, e, t = 0.33, i = 0) {
  return !isInsideMosque(o, e, t) && isClearGround(o, e, t, i);
}
export function cs(o, e, t, i = isClearGround) {
  if (t > 1) return snapToCarRoad(o, e);
  if (i(o, e, t)) return [o, e];
  for (let n = 0.25; n < 40; n += 0.25)
    for (let s = 0; s < 6.28; s += 0.19)
      if (i(o + n * Math.sin(s), e + n * Math.cos(s), t))
        return [o + n * Math.sin(s), e + n * Math.cos(s)];
  return [0, -25];
}
export var Jo = [
  10, 12, 33, 32, 24, 16, 36, 13, 11, 22, 14, 35, 29, 15, 34, 17, 40, 18, 28, 39, 1, 37, 2, 23, 0,
  3, 4, 31, 30, 9, 20, 19, 8, 26, 21, 5, 41, 6, 7, 27, 38, 25,
];

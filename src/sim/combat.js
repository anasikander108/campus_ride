/**
 * sim/combat
 * Game Mode: weapons, levels, enemy pathfinding and combat logic.
 * Auto-split from the production bundle; identifiers marked in docs/NAMING.md were renamed from minified names.
 */
import {
  colliders,
  cs,
  groundHeightAt,
  isClearGroundOutsideMosque,
  isInsideMosque,
  mosqueSolids,
} from "./ground-and-collision.js";
export var COMBAT_LEVELS = [
  ["UMT Greens", -7, -10, -0.17, 12],
  ["Palm Drive", -15, 82, 1.57, 18],
  ["South Block", -50, -35, 3.06, 24],
  ["Cricket Pitch", -13, 26, 1.57, 30],
  ["Solar Crossing", 24, -44, 1.57, 36],
  ["Zero Point", -99, 82, -1.57, 42],
  ["Library Walk", 31, -27, 1.53, 48],
  ["South Drive", -94, 31, -0.21, 54],
  ["Flag Area", -13, -31, 2.84, 60],
  ["Main Gate", 97, 82, 1.57, 75],
].map(([o, e, t, i, n]) => ({
  name: o,
  x: e,
  z: t,
  yaw: i,
  count: n,
}));
export var WEAPONS = [
  {
    name: "Pistol",
    size: 15,
    delay: 0.24,
    reload: 1.1,
    damage: 56,
    range: 52,
  },
  {
    name: "Assault rifle",
    size: 36,
    delay: 0.105,
    reload: 1.55,
    damage: 52,
    range: 60,
  },
  {
    name: "Shotgun",
    size: 8,
    delay: 0.72,
    reload: 1.95,
    damage: 160,
    range: 19,
  },
];
var hs = (o, e) => Math.hypot(o.x - e.x, o.z - e.z);
var Mk = (o) => Math.atan2(Math.sin(o), Math.cos(o));
var il = (o, e) => Math.atan2(o.x - e.x, o.z - e.z);
function En(o, e, t = 0, i = 0.95) {
  let n = e.x - o.x,
    s = e.z - o.z;
  for (let r = -mosqueSolids.length; r < colliders.length; r++) {
    let a = r < 0 ? mosqueSolids[r + mosqueSolids.length] : colliders[r];
    if (a.h <= i) continue;
    let m = a.x - o.x,
      u = a.z - o.z,
      c = a.w + t,
      l = a.d + t;
    if (
      Math.abs(m) > c + Math.abs(n) ||
      Math.abs(u) > l + Math.abs(s) ||
      (!n && Math.abs(m) >= c) ||
      (!s && Math.abs(u) >= l)
    )
      continue;
    let f = n ? (m - c) / n : -1 / 0,
      h = n ? (m + c) / n : 1 / 0,
      x = s ? (u - l) / s : -1 / 0,
      M = s ? (u + l) / s : 1 / 0;
    if (Math.max(0, Math.min(f, h), Math.min(x, M)) < Math.min(1, Math.max(f, h), Math.max(x, M)))
      return !1;
  }
  return !0;
}
function createEnemyNavigator() {
  let i = [1, -1, 97, -97],
    n = new Map(),
    s = new Int32Array(9409),
    r = new Int32Array(9409),
    a,
    m,
    u = (h) => 4704 + Math.round(h.x) - a + (Math.round(h.z) - m) * 97,
    c = (h) => ({
      x: a + (h % 97) - 48,
      z: m + Math.floor(h / 97) - 48,
    });
  function l(h) {
    if (a === Math.round(h.x) && m === Math.round(h.z)) return;
    ((a = Math.round(h.x)), (m = Math.round(h.z)), s.fill(-1));
    let x = 0;
    for (let M = 0; M <= 2 && !x; M++)
      for (let k = -M; k <= M; k++)
        for (let d = -M; d <= M; d++) {
          let K = 4704 + k + d * 97,
            I = c(K);
          isClearGroundOutsideMosque(I.x, I.z, 0.4) &&
            En(h, I, 0.21, 0) &&
            ((s[K] = K), (r[x++] = K));
        }
    for (let M = 0; M < x; M++) {
      let k = r[M];
      if (!(k < 97 || k >= 9312 || k % 97 === 0 || k % 97 === 96))
        for (let d of i) {
          let K = k + d;
          if (s[K] !== -1) continue;
          let I = c(K),
            Z = I.x + I.z * 512;
          if ((n.has(Z) || n.set(Z, isClearGroundOutsideMosque(I.x, I.z, 0.4)), !n.get(Z))) {
            s[K] = -2;
            continue;
          }
          ((s[K] = k), (r[x++] = K));
        }
    }
  }
  function f(h, x) {
    if (En(h, x, 0.24, 0)) return x;
    let M = u(h),
      k = null;
    if (s[M] < 0) {
      if (((M = i.map((d) => M + d).find((d) => s[d] >= 0 && En(h, c(d), 0.21, 0))), M == null))
        return null;
      k = c(M);
    }
    for (let d = 0; d < 5 && s[M] !== M; d++) {
      M = s[M];
      let K = c(M);
      if (!En(h, K, 0.21, 0)) break;
      k = K;
    }
    return k;
  }
  return {
    refresh: l,
    target: f,
    reachable: (h) => s[u(h)] >= 0,
  };
}
export function createCombatGame(o = () => {}, e = Math.random) {
  let t = createEnemyNavigator(),
    i = {
      phase: "home",
    };
  function n(h, x = COMBAT_LEVELS[h]) {
    if (isInsideMosque(x.x, x.z)) return !1;
    let [M, k] = cs(x.x, x.z, 0.27, isClearGroundOutsideMosque);
    (Object.assign(i, {
      phase: "fight",
      level: h,
      x: M,
      z: k,
      yaw: x.yaw,
      eye: null,
      pitch: -0.035,
      health: 100,
      enemies: [],
      bombs: [],
      grenades: h < 3 ? 3 : 5,
      kills: 0,
      spawned: 0,
      serial: 0,
      headshots: 0,
      weapon: 1,
      ammo: WEAPONS.map((d) => d.size),
      reload: 0,
      cool: 0,
      hurt: 0,
      elapsed: 0,
      steps: 0,
      mode: 0,
      velocity: 0,
      nextSpawn: 3.6,
      invincible: 0,
      hit: 0,
      recoil: 0,
      bombDelay: 0,
    }),
      t.refresh(i));
    for (let d = 0; d < 9 + h; d++) s(!0);
    o("start");
  }
  function s(h = !1) {
    let x;
    for (let M = 0; M < 96; M++) {
      let k = [0, -0.28, 0.39, -1.35, 1.38, 2.58, -2.46, 0.17, 3.08],
        d = h && i.spawned < k.length ? k[i.spawned] : i.serial * 2.4,
        K = i.yaw + d + (M === 0 ? 0 : (e() - 0.5) * Math.min(6.28, M * 0.16)),
        I = h && i.spawned === 0 ? 12 : h && i.spawned < 3 ? 15 + e() * 5 : 18 + e() * 11;
      if (
        ((x = {
          x: i.x - I * Math.sin(K),
          z: i.z - I * Math.cos(K),
        }),
        !isClearGroundOutsideMosque(x.x, x.z, 0.42) ||
          !t.reachable(x) ||
          i.enemies.some((v) => hs(x, v) < 1.15) ||
          (M < (i.spawned < 3 ? 32 : 6) && !En(i, x, 0.24, 0)))
      )
        continue;
      i.spawned++;
      let Z = ++i.serial,
        V = i.level >= 3 && Z % 9 === 0,
        p = !V && Z % 5 === 0;
      i.enemies.push({
        ...x,
        id: Z,
        brute: V,
        fast: p,
        scale: V ? 1.33 : p ? 0.94 : 1,
        hp: V ? 270 : p ? 76 : 100,
        speed: (3.05 + i.level * 0.14 + e() * 0.8) * (p ? 1.37 : V ? 0.86 : 1),
        flank: (Z % 3) - 1,
        charge: 0,
        rest: 0,
        yaw: K + Math.PI,
        stride: e() * 6.28,
        wind: 0,
        flash: 0,
        stuck: 0,
        ground: groundHeightAt(x.x, x.z),
      });
      return;
    }
  }
  function r(h) {
    i.phase !== "fight" ||
      h === i.weapon ||
      !WEAPONS[h] ||
      (h === 2 && i.level < 2) ||
      ((i.weapon = h), (i.reload = 0), (i.cool = 0.19), o("equip"), i.ammo[h] || a());
  }
  function a() {
    i.phase === "fight" &&
      !i.reload &&
      i.ammo[i.weapon] < WEAPONS[i.weapon].size &&
      ((i.reload = WEAPONS[i.weapon].reload), o("reload"));
  }
  function m(h, x, M = !1) {
    ((h.hp -= x),
      (h.flash = 0.12),
      (i.hit = 0.135),
      h.hp <= 0
        ? (i.kills++,
          M && i.headshots++,
          i.enemies.splice(i.enemies.indexOf(h), 1),
          o("kill", h, M),
          i.kills % 12 === 0 &&
            i.kills < COMBAT_LEVELS[i.level].count &&
            ((i.health = Math.min(100, i.health + 18)), i.grenades++, o("supply")))
        : o("impact", h));
  }
  function u() {
    let h = i.weapon,
      x = WEAPONS[h];
    if (i.cool > 0 || i.reload || !i.ammo[h]) return;
    ((i.cool = x.delay), i.ammo[h]--, (i.recoil = 1), o("fire", h));
    let M = [];
    for (let k of i.enemies) {
      let d = i.eye || i,
        K = hs(d, k),
        I = Math.abs(Mk(il(d, k) - i.yaw)),
        Z = (d.y ?? 1.6 + groundHeightAt(i.x, i.z)) + Math.tan(i.pitch) * K - k.ground,
        V = h === 2 ? 0.24 : 0.047;
      if (
        K > x.range ||
        I > V + Math.atan2(0.39 * k.scale, K) ||
        Z < -0.035 * K ||
        Z > 1.91 * k.scale + 0.035 * K ||
        !En(i, k) ||
        !En(d, k)
      )
        continue;
      let p = Z / k.scale > 1.43 && Z / k.scale < 1.86 && I < Math.atan2(0.21 * k.scale, K) + 0.009;
      M.push({
        e: k,
        d: K,
        head: p,
        rank: K + I * 30,
      });
    }
    M.sort((k, d) => k.rank - d.rank);
    for (let { e: k, d, head: K } of M.slice(0, h === 2 ? 6 : 1))
      m(k, x.damage * (K ? 2.2 : 1) * (h === 2 && d > 12 ? 0.56 : 1), K);
    i.ammo[h] || a();
  }
  function c() {
    i.phase !== "fight" ||
      !i.grenades ||
      i.bombDelay > 0 ||
      (i.grenades--,
      (i.bombDelay = 0.6),
      i.bombs.push({
        x: i.x,
        z: i.z,
        y: groundHeightAt(i.x, i.z) + 1.45,
        vx: -Math.sin(i.yaw) * 14,
        vz: -Math.cos(i.yaw) * 14,
        vy: 2 + i.pitch * 6,
        life: 0.86,
      }),
      o("throw"));
  }
  function l(h) {
    if (isInsideMosque(h.x, h.z)) return !1;
    (Object.assign(i, {
      x: h.x,
      z: h.z,
      yaw: h.yaw,
      bombs: [],
      enemies: [],
      spawned: i.kills,
    }),
      t.refresh(i));
    for (let x = 0; x < Math.min(9 + i.level, COMBAT_LEVELS[i.level].count - i.kills); x++) s(!0);
    i.nextSpawn = i.elapsed + 2.6;
  }
  function f(h, x, M) {
    if (i.phase === "fight") {
      i.elapsed += h;
      for (let k of ["cool", "invincible", "hurt", "hit", "bombDelay"])
        i[k] = Math.max(0, i[k] - h);
      if (
        ((i.recoil = Math.max(0, i.recoil - h * 7)),
        i.reload > 0 &&
          (i.reload = Math.max(0, i.reload - h)) === 0 &&
          ((i.ammo[i.weapon] = WEAPONS[i.weapon].size), o("equip")),
        M && !isInsideMosque(M.x, M.z))
      ) {
        let k = i.steps;
        ((i.steps += Math.min(1.6, hs(i, M))),
          Object.assign(i, M),
          i.mode === 0 && Math.floor(i.steps / 1.95) > Math.floor(k / 1.95) && o("step"));
      }
      (t.refresh(i), (x.tap || x.fire || x[" "]) && u());
      for (let k of [...i.bombs]) {
        let d = {
          x: k.x + k.vx * h,
          z: k.z + k.vz * h,
        };
        if (
          ((k.life -= h),
          (k.vy -= 11 * h),
          (k.y += k.vy * h),
          !isClearGroundOutsideMosque(d.x, d.z, 0.07, k.y) || !En(k, d, 0, k.y)
            ? (k.life = 0)
            : Object.assign(k, d),
          k.life <= 0 ||
            k.y < groundHeightAt(k.x, k.z) + 0.15 ||
            i.enemies.some((K) => hs(k, K) < 1.25))
        ) {
          (i.bombs.splice(i.bombs.indexOf(k), 1), o("blast", k));
          for (let K of [...i.enemies]) hs(k, K) < 8.6 && En(k, K) && m(K, 400);
        }
      }
      if (i.kills === COMBAT_LEVELS[i.level].count) {
        ((i.phase = i.level === COMBAT_LEVELS.length - 1 ? "won" : "clear"), o(i.phase));
        return;
      }
      if (i.elapsed >= i.nextSpawn) {
        let k = Math.min(
          COMBAT_LEVELS[i.level].count - i.spawned,
          12 + i.level * 2 - i.enemies.length,
          3 + Math.floor(i.level * 0.65),
        );
        for (let d = 0; d < k; d++) s();
        i.nextSpawn = i.elapsed + (k > 0 ? 2.7 - i.level * 0.11 : 0.45);
      }
      for (let k of [...i.enemies]) {
        k.flash = Math.max(0, k.flash - h);
        let d = hs(i, k),
          K = t.target(k, i);
        if (!K || d > 43 || k.stuck > 2.4) {
          (i.enemies.splice(i.enemies.indexOf(k), 1), i.spawned--, s());
          continue;
        }
        let I = i.mode === 2 ? 2.18 : i.mode === 1 ? 1.57 : 1.27 * k.scale;
        if (i.mode === 2 && Math.abs(i.velocity) > 5 && d < 2.06 && En(i, k)) {
          m(k, 500);
          continue;
        }
        ((k.rest = Math.max(0, k.rest - h)),
          (k.charge = Math.max(0, k.charge - h)),
          !k.rest &&
            K === i &&
            d > I + 0.4 &&
            d < (k.fast ? 7 : 4.25) &&
            ((k.charge = 0.5), (k.rest = 3.2), o("lunge", k)));
        let Z = K === i && d > 5 && d < 16 ? k.flank * 0.48 * Math.sin((d - 5) * 0.285) : 0,
          V = il(k, K) + Z;
        if (((k.yaw += Mk(V - k.yaw) * Math.min(1, h * 11)), d < I && En(i, k))) {
          if (
            ((k.wind += h),
            k.wind > (k.charge ? 0.13 : 0.29) &&
              ((k.wind = -0.52),
              !i.invincible &&
                ((i.health = Math.max(0, i.health - (k.brute ? 26 : k.fast ? 17 : 14))),
                (i.hurt = 0.44),
                (i.hurtFrom = il(i, k)),
                (i.invincible = 0.48),
                o("hurt", k),
                !i.health)))
          ) {
            ((i.phase = "lost"), o("lost"));
            return;
          }
          continue;
        }
        k.wind = 0;
        let p = -Math.sin(V),
          v = -Math.cos(V);
        for (let j of i.enemies) {
          if (k === j) continue;
          let S = hs(k, j);
          if (S < 0.85 && S > 0.001) {
            let Y = ((0.85 - S) * 1.32) / S;
            ((p += (k.x - j.x) * Y), (v += (k.z - j.z) * Y));
          }
        }
        let _ =
            (k.speed * (k.charge ? 1.73 : 1) * (k.flash && !k.brute ? 0.39 : 1) * h) /
            Math.max(1, Math.hypot(p, v)),
          R = k.x,
          y = k.z;
        (isClearGroundOutsideMosque(k.x + p * _, k.z, 0.22) && (k.x += p * _),
          isClearGroundOutsideMosque(k.x, k.z + v * _, 0.22) && (k.z += v * _));
        let w = Math.hypot(k.x - R, k.z - y);
        ((k.stuck = w < h * 0.24 ? k.stuck + h : 0),
          (k.stride += w * (k.fast ? 3.55 : 3.02)),
          (k.ground = groundHeightAt(k.x, k.z)));
      }
    }
  }
  return {
    s: i,
    start: n,
    update: f,
    grenade: c,
    reload: a,
    equip: r,
    relocate: l,
  };
}

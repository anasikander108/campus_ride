/**
 * game/game-mode
 * Game Mode controller UI/logic.
 * Auto-split from the production bundle; identifiers marked in docs/NAMING.md were renamed from minified names.
 */
import { di } from "../data/campus-layout.js";
import { isInsideMosque } from "../sim/ground-and-collision.js";
import { COMBAT_LEVELS, WEAPONS, createCombatGame } from "../sim/combat.js";
import { campusScene } from "../render/scene-helpers.js";
import { YI } from "../world/decor-and-characters.js";
import { WI } from "../audio/ambient-audio.js";
import { byId, mi } from "../ui/hud.js";
import { Km, qI } from "../ui/map-and-radar.js";
export function createGameModeController({
  canvas: o,
  camera: e,
  cast: t,
  player: i,
  held: n,
  clearKeys: s,
  audio: r,
  toggle: a,
  transition: m,
  rotate: u,
  cycle: c,
  changeCam: l,
  openMap: f,
  weather: h,
}) {
  let x = createCombatGame(ee),
    { s: M } = x,
    k = byId("combat"),
    d = byId("interlude"),
    K,
    I,
    Z = 0,
    V = 0,
    p = null,
    v = !1,
    _ = null,
    R = !1;
  try {
    Z = di(parseInt(localStorage.getItem(qI)) || 0, 0, COMBAT_LEVELS.length);
  } catch {}
  function y() {
    let { ctx: J, master: b } = r();
    (J && !I && (I = WI(J, b)), I?.active(!v));
  }
  function w() {
    ((p = null),
      s(),
      (byId("stick").firstElementChild.style.transform = ""),
      document.pointerLockElement === o && document.exitPointerLock());
  }
  function j() {
    if (document.pointerLockElement) {
      document.exitPointerLock();
      return;
    }
    try {
      o.requestPointerLock?.()?.catch(() => B("Drag to aim"));
    } catch {
      B("Drag to aim");
    }
  }
  function S(J) {
    if (J && isInsideMosque(i.x, i.z)) {
      mi("Leave the mosque to start Game Mode");
      return;
    }
    (w(),
      (R = J),
      (v = !1),
      (M.phase = "home"),
      (_ = null),
      (d.hidden = !0),
      (k.hidden = !J),
      (campusScene.userData.outbreak = J),
      document.body.classList.toggle("playing", J),
      byId("gameMode").setAttribute("aria-pressed", String(J)),
      (byId("gameMode").lastElementChild.textContent = J ? "Exit game" : "Game Mode"),
      K && (K.root.visible = J),
      m(J),
      J ? Y(Z % COMBAT_LEVELS.length) : I?.active(!1));
  }
  function Y(J) {
    (w(), (v = !1), y(), (d.hidden = !0), K || (K = YI()));
    for (let b of t.people) b.root.visible = !1;
    (x.start(J, {
      ...i,
      yaw: -e.rotation.y,
    }),
      K.reset(M),
      B(
        J === 2 ? "Shotgun unlocked  \xB7  Press 3" : "Watch all sides  \xB7  Hold fire to shoot",
        2.6,
      ));
  }
  function N() {
    R && (x.relocate(i), K.reset(M));
  }
  ((byId("survivalMenu").onclick = () => {
    (byId("menu").close(), S(!0));
  }),
    (byId("gameMode").onclick = () => S(!R)),
    (byId("leave").onclick = () => S(!1)),
    (byId("proceed").onclick = () => _?.()));
  function T(J, b, ae, ke, _e) {
    (w(),
      (d.hidden = !1),
      (byId("chapter").textContent = J),
      (byId("result").textContent = b),
      (byId("summary").textContent = ae),
      (byId("instructions").hidden = byId("levelList").hidden = !0),
      (byId("proceed").textContent = ke),
      (byId("choose").hidden = !1),
      (_ = _e),
      byId("proceed").focus());
  }
  byId("choose").onclick = () => {
    (T("Zombie survival", "Select level", "Start a wave at your current location.", "Back", () => {
      ((v = !1), G());
    }),
      (byId("choose").hidden = !0));
    let J = byId("levelList");
    ((J.hidden = !1),
      J.replaceChildren(),
      COMBAT_LEVELS.forEach((b, ae) => {
        let ke = document.createElement("button");
        ((ke.innerHTML =
          "<b>" + Km(ae + 1) + "</b>" + b.count + " infected" + (ae < Z ? " \u2713" : "")),
          (ke.disabled = ae > Z),
          (ke.title = ke.disabled ? "Locked" : b.count + " infected"),
          (ke.onclick = () => Y(ae)),
          J.appendChild(ke));
      }));
  };
  function Q() {
    ((v = !1), (d.hidden = !0), s(), y());
  }
  function G() {
    !R ||
      M.phase !== "fight" ||
      v ||
      byId("map").open ||
      !byId("climate").hidden ||
      ((v = !0),
      I?.active(!1),
      T(
        "Level " + Km(M.level + 1) + " / " + byId("where").lastElementChild.textContent,
        "Paused",
        "",
        "Resume",
        Q,
      ),
      (byId("instructions").hidden = !1));
  }
  (addEventListener("blur", G),
    document.addEventListener("visibilitychange", () => {
      document.hidden && G();
    }));
  function B(J, b = 1.35) {
    ((byId("combatNote").textContent = J), (V = M.elapsed + b));
  }
  function ee(J, b, ae) {
    if (
      (I?.cue(J, b, M),
      (J === "blast" || J === "kill" || J === "impact") && K.effect(J, b),
      J === "kill" && ae && M.elapsed > V && B("Headshot", 0.46),
      J === "supply" && B("Resupplied  \xB7  Health + frag"),
      !["won", "clear", "lost"].includes(J))
    )
      return;
    let ke = J === "lost",
      _e = J === "won";
    if (((byId("choose").hidden = !0), !ke)) {
      Z = Math.max(Z, M.level + 1);
      try {
        localStorage.setItem(qI, String(Z));
      } catch {}
    }
    (T(
      "Level " + Km(M.level + 1) + " / " + byId("where").lastElementChild.textContent,
      ke ? "You died" : _e ? "You survived" : "Level clear",
      (_e ? "All 10 levels cleared. " : "") +
        M.kills +
        " kills  \xB7  " +
        M.headshots +
        " headshots  \xB7  " +
        Math.ceil(M.elapsed) +
        "s",
      ke ? "Retry level" : _e ? "Play again" : "Next level",
      () => Y(ke ? M.level : _e ? 0 : M.level + 1),
    ),
      (byId("choose").hidden = !0));
  }
  function D(J, b, ae = !1) {
    let ke = ae ? 3.45 / Math.min(innerWidth, 850) : 0.0028;
    u(J * ke, -b * ke * 0.74);
  }
  let xe = () => R && !v && M.phase === "fight" && !byId("map").open && byId("climate").hidden;
  (o.addEventListener("pointerdown", (J) => {
    xe() &&
      (document.pointerLockElement || o.setPointerCapture(J.pointerId),
      (p = [J.pointerId, J.clientX, J.clientY]),
      J.pointerType === "mouse" && J.button === 0 && (n.fire = n.tap = !0));
  }),
    o.addEventListener("pointermove", (J) => {
      !xe() ||
        document.pointerLockElement ||
        p?.[0] !== J.pointerId ||
        (D(J.clientX - p[1], J.clientY - p[2], !0), (p = [J.pointerId, J.clientX, J.clientY]));
    }),
    document.addEventListener("mousemove", (J) => {
      xe() && document.pointerLockElement === o && D(J.movementX, J.movementY);
    }),
    document.addEventListener("mousedown", (J) => {
      xe() && document.pointerLockElement === o && J.button === 0 && (n.fire = n.tap = !0);
    }),
    addEventListener("mouseup", () => {
      n.fire = !1;
    }));
  for (let J of ["pointercancel", "pointerup"])
    o.addEventListener(J, (b) => {
      p?.[0] === b.pointerId && ((p = null), b.pointerType === "mouse" && (n.fire = !1));
    });
  let U = byId("stick");
  function X(J) {
    let b = U.getBoundingClientRect(),
      ae = J.clientX - b.left - b.width / 2,
      ke = J.clientY - b.top - b.height / 2,
      _e = Math.hypot(ae, ke),
      oe = 38 / Math.max(38, _e);
    ((U.firstElementChild.style.transform = "translate(" + ae * oe + "px," + ke * oe + "px)"),
      Object.assign(n, {
        a: ae < -13,
        d: ae > 13,
        w: ke < -13,
        s: ke > 13,
        shift: _e > 38,
      }));
  }
  ((U.onpointerdown = (J) => {
    (U.setPointerCapture(J.pointerId), X(J));
  }),
    (U.onpointermove = (J) => {
      U.hasPointerCapture(J.pointerId) && X(J);
    }),
    (U.onlostpointercapture = () => {
      U.firstElementChild.style.transform = "";
      for (let J of ["w", "a", "s", "d", "shift"]) n[J] = !1;
    }),
    (byId("shoot").onpointerdown = (J) => {
      (J.preventDefault(), byId("shoot").setPointerCapture(J.pointerId), (n.fire = n.tap = !0));
    }),
    (byId("shoot").onlostpointercapture = () => (n.fire = !1)),
    (byId("swap").onclick = () => x.equip((M.weapon + 1) % (M.level >= 2 ? 3 : 2))),
    (byId("load").onclick = x.reload),
    (byId("bomb").onclick = x.grenade));
  function z(J) {
    let b = J.key.toLowerCase();
    if (b === "escape" && !J.repeat) {
      (J.preventDefault(), v ? Q() : M.phase === "fight" ? G() : S(!1));
      return;
    }
    xe() &&
      ([" ", "arrowup", "arrowdown", "arrowright", "arrowleft", "enter"].includes(b) &&
        J.preventDefault(),
      (n[b] = !0),
      !J.repeat &&
        (b === " " && (n.tap = !0),
        b === "g" && x.grenade(),
        b === "r" && x.reload(),
        b === "f" && a(),
        b === "b" && c(),
        b === "q" && u(Math.PI, 0),
        b === "c" && l(),
        b === "l" && j(),
        b === "m" && (w(), f()),
        b === "t" && (w(), h()),
        ["1", "2", "3"].includes(b) &&
          (b === "3" && M.level < 2 ? B("Shotgun unlocks in level 3") : x.equip(+b - 1))));
  }
  function re(J, b, ae) {
    if (!xe()) return;
    !I && r().ctx && y();
    let ke = {
      x: -e.position.x,
      z: e.position.z,
      y: e.position.y,
    };
    (Math.hypot(i.x - M.x, i.z - M.z) > 6 && N(),
      x.update(J, n, {
        ...i,
        mode: b,
        eye: ke,
        pitch: e.rotation.x,
        yaw: -e.rotation.y,
      }),
      (n.tap = !1),
      K.draw(M, J, ae),
      xe() && I?.update(M),
      (byId("roundName").textContent = "Level " + Km(M.level + 1) + " / 10"),
      (byId("tally").textContent = COMBAT_LEVELS[M.level].count - M.kills + " infected left"),
      (byId("hp").textContent = M.health),
      (byId("health").firstElementChild.style.width = M.health + "%"),
      (byId("gunName").textContent = WEAPONS[M.weapon].name),
      (byId("bullets").textContent = Km(M.ammo[M.weapon])),
      (byId("mag").textContent = " / " + WEAPONS[M.weapon].size),
      (byId("explosives").textContent = M.grenades + " frag"),
      (byId("combatNote").hidden = M.elapsed >= V),
      (byId("hitmark").hidden = !M.hit),
      (byId("reloading").hidden = !M.reload),
      (byId("hurt").style.opacity = Math.max(
        M.hurt * 2,
        M.health <= 30 ? 0.19 + 0.09 * Math.sin(M.elapsed * 6) : 0,
      )));
    let _e = [];
    for (let oe of M.enemies) {
      let Me = Math.hypot(oe.x - M.x, oe.z - M.z);
      if (Me > 12) continue;
      let E = Math.atan2(M.x - oe.x, M.z - oe.z) - M.yaw;
      Math.cos(E) > 0.79 ||
        _e.push(
          "conic-gradient(from " +
            (E - 0.22) +
            "rad,transparent,rgba(255,58,26," +
            Math.min(1, 1.4 - Me / 10) +
            ") .22rad,transparent .44rad)",
        );
    }
    byId("bearing").style.background = _e.join(",");
  }
  return {
    get active() {
      return R;
    },
    get fighting() {
      return xe();
    },
    get enemies() {
      return M.enemies;
    },
    get recoil() {
      return M.recoil;
    },
    draw: re,
    keydown: z,
    arrive: N,
    setMode: S,
    pause: G,
    release: w,
    note: B,
  };
}
var Uh = (o) => (o < 0 ? 0 : o > 255 ? 255 : o | 0);
export var Sh = (o, e, t) => (255 << 24) | (Uh(t) << 16) | (Uh(e) << 8) | Uh(o);
export var Yh = (o) => (o < 0.00313 ? 3294.6 * o : 269.025 * o ** 0.41667 - 14.025);
export var JI = new WeakMap();
var Qf = new WeakMap();
export function sV(o) {
  let e = o.attributes.position.array,
    t = o.attributes.color?.array,
    i = o.index?.array,
    n = i ? i.length : e.length / 3,
    s = [],
    r;
  if (t) {
    r = new Uint8Array(t.length);
    for (let m = 0; m < r.length; m++) r[m] = Uh(Yh(t[m]));
  }
  for (let m = 0; m < n; m += 192) {
    let u = 1e6,
      c = u,
      l = u,
      f = -u,
      h = f,
      x = f,
      M = Math.min(m + 192, n);
    for (let k = m; k < M; k++) {
      let d = 3 * (i ? i[k] : k),
        K = e[d],
        I = e[d + 1],
        Z = e[d + 2];
      ((u = Math.min(u, K)),
        (f = Math.max(f, K)),
        (c = Math.min(c, I)),
        (h = Math.max(h, I)),
        (l = Math.min(l, Z)),
        (x = Math.max(x, Z)));
    }
    s.push([m, M, (f + u) / 2, (h + c) / 2, (x + l) / 2, Math.hypot(f - u, h - c, x - l) / 2]);
  }
  let a = {
    vs: e,
    rgb: r,
    ids: i,
    bounds: s,
    norm: o.attributes.normal?.array,
    uv: o.attributes.uv?.array,
  };
  return (JI.set(o, a), a);
}
export function rV(o) {
  if (Qf.has(o)) return Qf.get(o);
  let e = o.map?.image;
  if (!e?.width) return null;
  try {
    let t = e.width,
      i = e.height,
      n = document.createElement("canvas");
    ((n.width = t), (n.height = i));
    let s = n.getContext("2d");
    s.drawImage(e, 0, 0);
    let r = {
      w: t,
      h: i,
      data: s.getImageData(0, 0, t, i).data,
    };
    return (Qf.set(o, r), r);
  } catch {
    return null;
  }
}

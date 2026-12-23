/**
 * app/campus-ride
 * Main app: renderer setup, input, camera, walk/bike/car movement, UI wiring, main loop.
 * Auto-split from the production bundle; identifiers marked in docs/NAMING.md were renamed from minified names.
 */
import { TUNING, createMotion, stepGround, takeSteps, reconcile, topSpeed, speedFov } from "../systems/movement.js";
import * as THREE from "three";
import {
  BUILDING_FOOTPRINTS,
  LANDMARKS,
  VEHICLE_ROADS,
  WALKWAYS,
  co,
  di,
  jn,
  roadSegmentDistance,
} from "../data/campus-layout.js";
import {
  Jo,
  ar,
  colliders,
  cs,
  floodWeightAt,
  groundHeightAt,
  isClearGround,
  isClearGroundOutsideMosque,
  isInsideMosque,
  isInsideWomensArea,
  womensArea,
} from "../sim/ground-and-collision.js";
import { Ti, createRouteFinder, snapToCarRoad, vm } from "../sim/navigation.js";
import { ZI, sharedUniforms } from "../render/shader-patches.js";
import {
  MATH_PI,
  campusGroup,
  campusScene,
  mergeStaticMeshes,
  vec3,
} from "../render/scene-helpers.js";
import { EI, Lr, byId, mi } from "../ui/hud.js";
import { drawPlanOrRadar } from "../ui/map-and-radar.js";
import { createPauseMenu } from "../ui/pause-menu.js";
import { createGameModeController } from "../game/game-mode.js";
import { createSoftwareRenderer } from "../render/software-renderer.js";
import { createGrassField } from "../render/grass.js";
import { createFrameRenderer } from "../render/frame-renderer.js";
import { DI } from "../world/academic-blocks.js";
import { nk } from "../world/props.js";
import { buildCampusGround } from "../world/campus-ground.js";
import { buildRides } from "../vehicles/rides.js";
import { R5 } from "../render/sky-and-lighting.js";
import { O5 } from "../audio/vehicle-audio.js";
export function startCampusRide() {
  let o,
    e = byId("view"),
    t = {
      antialias: !0,
      powerPreference: "high-performance",
    },
    i = !new URLSearchParams(location.search).has("lite") && e.getContext("webgl2", t),
    n = i
      ? new THREE.WebGLRenderer({
          canvas: e,
          context: i,
          ...t,
        })
      : createSoftwareRenderer(e),
    s = new THREE.PerspectiveCamera(60, 1, 0.045, 740),
    r = Math.min(1.5, devicePixelRatio, Math.max(1, Math.sqrt(28e5 / (innerWidth * innerHeight)))),
    a,
    m = r;
  function u() {
    (n.setPixelRatio(sharedUniforms.performance ? Math.min(0.83, m) : m),
      n.setSize(innerWidth, innerHeight, !1),
      (s.aspect = innerWidth / innerHeight),
      (s.fov = o?.active ? (s.aspect < 0.8 ? 85 : 71) : s.aspect < 0.8 ? 72 : 60),
      s.updateProjectionMatrix(),
      a?.resize());
  }
  (u(), addEventListener("resize", u), DI(), buildCampusGround());
  let c = buildRides();
  mergeStaticMeshes(campusGroup);
  let l = R5(n, s),
    f = n.software ? null : createGrassField(),
    h = LANDMARKS.map(($) => snapToCarRoad($.x, $.z));
  function x($, he, Ye) {
    if (V !== 2) return Math.hypot($ - Ye.x, he - Ye.z) < 6.6;
    let [pe, xt] = h[Ye.i];
    return Math.hypot($ - pe, he - xt) < 1.35;
  }
  let M = {
      x: 0,
      z: 0,
      y: 40,
      yaw: 0,
    },
    k = byId("height"),
    d = 0,
    K = -12;
  function I() {
    byId("record").textContent =
      "Game fines \xB7 " +
      d +
      "   /   Gate speed limit \xB7 15 km/h   /   " +
      (i ? "WebGL 2" : "Lightweight graphics");
  }
  (I(), (a = createFrameRenderer(n, s)));
  let Z = {
      x: -8,
      z: 3,
      yaw: -0.154,
      velocity: 0,
    },
    V = 1,
    p = 0,
    v = 0,
    _ = 0,
    R = 0,
    y = 0,
    w = 0,
    j = 0,
    S = 1,
    Y = !1,
    N = [],
    T = -2,
    Q = LANDMARKS[0],
    G = LANDMARKS[0],
    B,
    ee = 0,
    D = null,
    xe = 0,
    U = {},
    X = new Set(),
    z = () => [0.28, 0.42, 1.29][V],
    re = ["walk", "bike", "car"],
    J = [
      "Follow camera",
      "First person",
      "Aerial view",
      "Top view",
      "Free flight \xB7 E up, Q down",
    ];
  try {
    for (let $ of JSON.parse(localStorage.getItem("umt.discover.1") || "[]"))
      LANDMARKS[$] && X.add($);
  } catch {}
  function b() {
    byId("count").textContent = X.size + " / " + LANDMARKS.length;
  }
  b();
  let ae = 0,
    ke = !1,
    _e = !1,
    oe = [],
    Me = 0,
    E = 0,
    Xe = null;
  function Ie($) {
    ((_e = $),
      (oe = []),
      (Me = 0),
      (Xe = null),
      (E = 0),
      byId("tour").setAttribute("aria-pressed", String($)),
      (byId("tour").lastElementChild.textContent = $ ? "Stop tour" : "Guided tour"),
      $ &&
        (be(),
        (p = 0),
        (G = Ti),
        Le(Ti.sx, Ti.sz, MATH_PI / 2),
        (y = Ti.yaw - MATH_PI / 2),
        mi("Guided tour \xB7 Steer or brake to take control")));
  }
  byId("tour").onclick = () => Ie(!_e);
  function ge() {
    ((y = w = 0), (S = 1), (D = null));
  }
  let Ue = [
    0.127, 0.028, 0.21, 0.23, 0.21, 0.19, 0.22, 0, 0.055, 0, 0.052, 0.14, 0.19, 0.096, 0.23, 0.18,
    0.31, 0, 0, 0.15, 0, 0, 0.18, 0.1, 0, 0.069, 0.14, -0.045, 0.12, 0.195, 0.105, 0.095, 0.208,
    0.16, 0.139, 0.154, 0.025, 0.021, 0, 0.01, 0.01, 0.08,
  ];
  function Le($, he, Ye) {
    ((ke = !1),
      (ae = 0),
      ([Z.x, Z.z] = cs($, he, z(), V || o?.active ? isClearGroundOutsideMosque : isClearGround)),
      (Z.yaw = Ye),
      (Z.velocity = 0),
      (j = 0),
      (T = -2),
      ge());
  }
  function Se() {
    (Ie(!1), (G = LANDMARKS[0]), Le(-8, 3, -0.154), me(1), (p = 0), (y = -0.064), (w = 0.048));
  }
  let F = !1,
    O = -10;
  function A() {
    let $ = V === 0 && isInsideMosque(Z.x, Z.z);
    F !== $ &&
      ((F = $),
      c.rides[0].barefoot($),
      document.body?.classList.toggle("mosque", $),
      (byId("mosqueStatus").hidden = !$),
      $ ? mi("Jamia Masjid \xB7 Shoes removed") : mi("Shoes back on"));
  }
  function me($) {
    if ($ !== 0 && isInsideMosque(Z.x, Z.z)) {
      mi("Walk outside before switching rides");
      return;
    }
    ((ke = !1),
      p === 4 && (p = 0),
      (oe = []),
      (V = $),
      document.querySelectorAll("[data-mode]").forEach((he, Ye) => {
        (he.classList.toggle("selected", $ === Ye),
          he.setAttribute("aria-pressed", String($ === Ye)));
      }),
      (byId("gear").innerHTML = "<i>" + Lr(re[V]) + "</i>"),
      (Z.velocity = 0),
      ([Z.x, Z.z] = cs(Z.x, Z.z, z(), $ || o?.active ? isClearGroundOutsideMosque : isClearGround)),
      (B = createRouteFinder(z(), o?.active)),
      (T = -2),
      ge());
  }
  (me(1),
    (y = -0.064),
    (w = 0.048),
    document
      .querySelectorAll("[data-mode]")
      .forEach(($) => ($.onclick = () => me(+$.dataset.mode))));
  function Ze($) {
    if (((ke = !1), o?.active)) {
      ((p = p === 0 ? 1 : 0), (D = 0), (w = 0), o.note(J[p]));
      return;
    }
    ((p = typeof $ == "number" ? $ : (p + 1) % J.length),
      p === 4 &&
        (Ie(!1),
        Object.assign(M, {
          x: Z.x,
          z: Z.z,
          y: 48,
          yaw: Z.yaw,
        }),
        (Z.velocity = 0)),
      ge(),
      mi(J[p]));
  }
  byId("camera").onclick = Ze;
  let fe = ["Day", "Sunset", "Night"],
    Ge = ["Clear", "Cloudy", "Monsoon", "Fog"],
    $e = ["sun", "sunset", "moon"],
    Je = ["sun", "cloud", "rain", "fog"];
  function rt() {
    (l.set(v, _),
      o?.active &&
        ((campusScene.fog.density = Math.max(campusScene.fog.density, 0.0105)),
        campusScene.fog.color.lerp(new THREE.Color(8741970), v === 2 ? 0.12 : 0.25)),
      c.umbrellas.forEach((he) => (he.visible = _ === 2)));
    let $ = byId("weather");
    (($.firstElementChild.innerHTML = Lr(_ === 0 ? $e[v] : Je[_])),
      ($.children[1].textContent = Ge[_]),
      ($.children[3].textContent = fe[v]));
    for (let [he, Ye] of [
      [v, "clocks"],
      [_, "weathers"],
    ])
      Array.from(byId(Ye).children).forEach((pe, xt) => {
        (pe.classList.toggle("selected", he === xt),
          pe.setAttribute("aria-pressed", String(he === xt)));
      });
  }
  for (let [$, he, Ye] of [
    [fe, $e, "clocks"],
    [Ge, Je, "weathers"],
  ])
    $.forEach((pe, xt) => {
      let de = document.createElement("button");
      ((de.innerHTML = "<i>" + Lr(he[xt]) + "</i>" + pe),
        (de.onclick = () => {
          (Ye === "clocks" ? (v = xt) : (_ = xt), rt());
        }),
        byId(Ye).appendChild(de));
    });
  rt();
  function Re($) {
    ((sharedUniforms.performance = $),
      f && (f.visible = !$),
      n.software ||
        ((n.shadowMap.enabled = !$),
        (n.shadowMap.needsUpdate = !0),
        (sharedUniforms.hasReflection.value = 0)));
    for (let [he, Ye] of [
      ["realistic", !$],
      ["fast", $],
    ])
      (byId(he).classList.toggle("selected", Ye),
        byId(he).setAttribute("aria-pressed", String(Ye)));
    ((m = r), u());
  }
  ((byId("realistic").onclick = () => Re(!1)),
    (byId("fast").onclick = () => Re(!0)),
    n.software && ((byId("realistic").disabled = !0), Re(!0)));
  function Te($) {
    ($ && o?.active && o.release(),
      (byId("climate").hidden = !$),
      byId("weather").setAttribute("aria-expanded", String($)));
  }
  ((byId("weather").onclick = () => Te(byId("climate").hidden)),
    document.addEventListener("pointerdown", ($) => {
      $.target.closest("#climate,#weather") || Te(!1);
    }));
  let Be = byId("map"),
    De = byId("menu");
  function be() {
    for (let $ in U) U[$] = !1;
    document.querySelectorAll(".held").forEach(($) => $.classList.remove("held"));
  }
  function lt($) {
    (be(), Te(!1), (Z.velocity = 0), $.showModal());
  }
  function at($) {
    let he = o?.active && $ === ar;
    ((byId("travel").disabled = byId("route").disabled = !!he),
      (Q = $),
      (byId("destination").textContent = $.name),
      (byId("description").textContent = he
        ? "The mosque is open for walking tours only. Exit Game Mode to visit."
        : $.note),
      document
        .querySelectorAll("#list button")
        .forEach((Ye) => Ye.classList.toggle("selected", +Ye.dataset.i === $.i)),
      drawPlanOrRadar(!0, Z, G, X, Q, he ? [] : B(Z.x, Z.z, $), o?.active ? o.enemies : null));
  }
  function Zt() {
    let $ = byId("find").value.trim().toLowerCase(),
      he = 0;
    byId("list").replaceChildren();
    let Ye = (pe) =>
      pe.name.toLowerCase().startsWith($) ||
      (pe.i === 28 && /^(plain|plane|jet|aircraft|airplane|aeroplane)/.test($))
        ? 0
        : pe.name.toLowerCase().includes($)
          ? 1
          : 2;
    for (let pe of $ ? [...LANDMARKS].sort((xt, de) => Ye(xt) - Ye(de)) : LANDMARKS) {
      if (
        !(
          pe.name +
          " " +
          pe.note +
          ({
            28: " aeroplane plane area plain area fighter jet aircraft airplane zero point",
            8: " boys gate blue metal male students",
            10: " main gate white car gate vehicle entrance",
            25: " girls gate blue metal female students",
            1: " ground lawn field",
            13: " UMT Grand Mosque Jamia Masjid mosque",
            9: " canteen food court",
            18: " plane area plain area",
            14: " SDT design textile",
            39: " neher canal",
          }[pe.i] || "") +
          (pe.i === 12 ? " SST1 CB1 artificial intelligence AI" : "") +
          (pe.i === 16 ? " CB2 SST2 SST-2 SST 2 SS 2 Cohort II" : "") +
          (pe.i === 26 ? " happiness centre psychology" : "") +
          (pe.i === 25 ? " female gate girls gate north gate 2" : "") +
          (pe.i === 7 ? " c solar walking solar walkway" : "") +
          (pe.i === 22 ? " SDT2 STD 2" : "")
        )
          .toLowerCase()
          .includes($)
      )
        continue;
      let de = document.createElement("button");
      ((de.dataset.i = pe.i),
        (de.innerHTML =
          "<b>" +
          (pe.i + 1) +
          "</b>" +
          pe.name +
          "<small>" +
          (X.has(pe.i) ? "\u2713" : Math.round(Math.hypot(Z.x - pe.x, Z.z - pe.z)) + " m") +
          "</small>"),
        (de.onclick = () => at(pe)),
        byId("list").appendChild(de),
        he++);
    }
    he || (byId("list").textContent = "No matching stops");
  }
  byId("find").oninput = () => {
    (Zt(),
      byId("list").firstElementChild?.dataset.i !== void 0 &&
        at(LANDMARKS[+byId("list").firstElementChild.dataset.i]));
  };
  function C() {
    (o?.active && o.release(),
      De.open && De.close(),
      lt(Be),
      (byId("find").value = ""),
      Zt(),
      at(G || LANDMARKS[0]),
      byId("list").querySelector(".selected")?.scrollIntoView({
        block: "nearest",
      }));
  }
  byId("plan").onclick = ($) => {
    let he = $.currentTarget.getBoundingClientRect(),
      Ye = (400 - (($.clientX - he.left) * 800) / he.width) / 2.27 - 16,
      pe = ((($.clientY - he.top) * 840) / he.height - 412) / 2.27 + 31,
      xt = LANDMARKS.reduce((de, Oe) =>
        Math.hypot(Oe.x - Ye, Oe.z - pe) < Math.hypot(de.x - Ye, de.z - pe) ? Oe : de,
      );
    ((byId("find").value = ""),
      Zt(),
      at(xt),
      byId("list").querySelector(".selected")?.scrollIntoView({
        block: "nearest",
      }));
  };
  for (let $ of ["mini", "progress", "marker", "openMap"]) byId($).onclick = C;
  byId("route").onclick = () => {
    (o?.active && Q === ar) ||
      ((ke = !1),
      Ie(!1),
      p === 4 && (p = 0),
      (G = Q),
      (T = -2),
      Be.close(),
      mi("Follow the blue route \xB7 " + G.name));
  };
  function Fe($) {
    if (!(o?.active && $ === ar)) {
      if (
        (Be.open && Be.close(),
        De.open && De.close(),
        Ie(!1),
        (p === 3 || p === 4) && (p = 0),
        (G = $),
        V === 2 && $ !== Ti)
      ) {
        let [he, Ye] = h[$.i],
          pe = Math.atan2(he - $.x, Ye - $.z),
          xt = 1 / 0,
          de = 0;
        for (let Oe of VEHICLE_ROADS) {
          let nt = roadSegmentDistance(he, Ye, Oe);
          nt < xt && ((xt = nt), (de = Math.atan2(Oe[0] - Oe[2], Oe[1] - Oe[3])));
        }
        (Math.cos(de - pe) < 0 && (de += MATH_PI),
          Le(he, Ye, de),
          (y = Math.atan2(Math.sin(pe - de), Math.cos(pe - de))));
      } else
        (Le($.sx, $.sz, $ === Ti ? MATH_PI / 2 : $.yaw), $ === Ti && (y = $.yaw - MATH_PI / 2));
      if (o?.active) {
        ((ke = !0), (w = 0), o.arrive(), o.note($.name));
        return;
      }
      ((ke = !0),
        (w = p === 1 ? Ue[$.i] - 0.03 : p === 0 ? Ue[$.i] * 0.5 : 0),
        $ === ar && p < 2 && (w = p === 1 ? 0.257 : V === 2 ? 0.343 : 0.182),
        $.i === 16 && p < 2 && (w = p === 1 ? 0.368 : V === 2 ? 0.492 : 0.343),
        $.i === 15 && p < 2 && (w = p === 1 ? 0.245 : V === 2 ? 0.363 : 0.204),
        $.i === 11 && p < 2 && (w = p === 1 ? 0.315 : V === 2 ? 0.47 : 0.29),
        $.i === 12 && p < 2 && (w = p === 1 ? 0.292 : V === 2 ? 0.33 : 0.188),
        mi($.name));
    }
  }
  byId("travel").onclick = () => Fe(Q);
  for (let [$, he] of [
    ["jumpGate", 10],
    ["jumpGirls", 25],
    ["jumpBoys", 8],
    ["jumpJet", 28],
  ])
    byId($).onclick = () => Fe(LANDMARKS[he]);
  byId("fly").onclick = () => {
    (De.close(), Ze(4));
  };
  let ce = 0;
  ((byId("restart").onclick = () => {
    if (!ce) {
      ((byId("restart").textContent = "Clear all progress?"),
        (ce = setTimeout(() => {
          ((ce = 0), (byId("restart").textContent = "Restart game"));
        }, 4e3)));
      return;
    }
    (clearTimeout(ce), (ce = 0), (byId("restart").textContent = "Restart game"), X.clear(), b());
    try {
      localStorage.removeItem("umt.discover.1");
    } catch {}
    ((d = 0), I(), (v = _ = 0), rt(), De.close(), Se(), mi("New ride \xB7 Progress cleared"));
  }),
    (byId("help").onclick = () => (o?.active ? o.pause() : pause.show())),
    (byId("home").onclick = () => {
      (De.close(), Se());
    }),
    (byId("fromGate").onclick = () => {
      (De.close(),
        Ie(!1),
        (p = 0),
        (G = Ti),
        Le(116, 82, MATH_PI / 2),
        me(2),
        mi("Main Gate \xB7 Enter along the palms"));
    }),
    (byId("resume").onclick = () => De.close()));
  for (let $ of [De, Be])
    (($.querySelector(".close").onclick = () => $.close()),
      ($.onclick = (he) => {
        he.target === $ && he.offsetX < 0 && $.close();
      }));
  byId("full").onclick = async () => {
    try {
      (document.fullscreenElement
        ? await document.exitFullscreen()
        : await document.documentElement.requestFullscreen(),
        De.close());
    } catch {
      (De.close(), mi("Use your browser\u2019s full-screen control"));
    }
  };
  function Ke($) {
    ((Y = $),
      De.close(),
      (byId("hud").hidden = $),
      (byId("photoTools").hidden = !$),
      $ && (Z.velocity = 0));
  }
  ((byId("photo").onclick = () => Ke(!0)),
    (byId("closePhoto").onclick = () => Ke(!1)),
    (byId("shutter").onclick = () => {
      (a.draw(),
        e.toBlob(($) => {
          let he = document.createElement("a");
          ((he.href = URL.createObjectURL($)),
            (he.download = "UMT-Lahore-" + fe[v] + ".png"),
            he.click(),
            setTimeout(() => URL.revokeObjectURL(he.href), 2e3));
        }));
    }));
  let ye,
    je,
    tt,
    ft,
    St,
    _t,
    ti,
    vt = !1,
    At = -10;
  function Oi($) {
    let he = $ * 4,
      Ye = new Float32Array(he),
      pe = 0,
      xt = 0;
    for (let Oe = 0; Oe < he; Oe++) {
      let nt = Math.random() * 2 - 1;
      ((pe = pe * 0.992 + nt * 0.02),
        (xt = xt * 0.62 + nt * 0.38),
        (Ye[Oe] = pe * 1.15 + xt * 0.22));
    }
    for (let Oe = 0; Oe < 720; Oe++) {
      let nt = (Math.random() * he) | 0,
        Vt = 0.08 + Math.random() ** 2 * 0.7,
        xi = ($ * (0.004 + Math.random() * 0.012)) | 0;
      for (let Kt = 0; Kt < xi; Kt++) {
        let fi = Kt / xi;
        Ye[(nt + Kt) % he] += (Math.random() * 2 - 1) * Vt * Math.sin(fi * Math.PI) * (1 - fi);
      }
    }
    let de = 0;
    for (let Oe of Ye) de = Math.max(de, Math.abs(Oe));
    return {
      data: Ye,
      peak: de,
      len: he,
    };
  }
  let ii = !0;
  try {
    ii = localStorage.getItem("umt.sound.1") !== "0";
  } catch {}
  let rn = () => {
    ((byId("audio").innerHTML = Lr(ii ? "sound" : "mute")),
      byId("audio").setAttribute("aria-pressed", String(ii)));
  };
  function Fi() {
    if (!ye) {
      ((ye = new AudioContext()), (je = ye.createGain()), je.connect(ye.destination));
      let $ = ye.createBuffer(1, ye.sampleRate * 3, ye.sampleRate),
        he = ye.createBufferSource(),
        Ye = $.getChannelData(0);
      for (let xi = 0; xi < Ye.length; xi++) Ye[xi] = Math.random() * 2 - 1;
      ((he.buffer = $), (he.loop = !0));
      let pe = ye.createBiquadFilter();
      ((pe.frequency.value = 900),
        (tt = ye.createGain()),
        he.connect(pe).connect(tt).connect(je),
        he.start());
      let xt = Oi(ye.sampleRate),
        de = ye.createBuffer(1, xt.len, ye.sampleRate),
        Oe = ye.createBufferSource();
      (xt.data.forEach((xi, Kt) => (de.getChannelData(0)[Kt] = (xi / xt.peak) * 0.9)),
        (Oe.buffer = de),
        (Oe.loop = !0));
      let nt = ye.createBiquadFilter();
      ((nt.type = "highpass"),
        (nt.frequency.value = 420),
        (ft = ye.createGain()),
        (ft.gain.value = 0),
        Oe.connect(nt).connect(ft).connect(je),
        Oe.start());
      let Vt = ye.createBiquadFilter();
      ((Vt.frequency.value = 90),
        (Vt.Q.value = 0.7),
        (ti = ye.createGain()),
        (ti.gain.value = 0),
        he.connect(Vt).connect(ti).connect(je),
        (St = O5(ye, je)));
    }
    !document.hidden && ye.state !== "running" && ye.resume();
  }
  function Vn($ = !ii) {
    ((ii = $), rn());
    try {
      localStorage.setItem("umt.sound.1", ii ? "1" : "0");
    } catch {}
    (ii && Fi(), (vt = ii), je && (je.gain.value = vt ? 0.34 : 0));
  }
  function ss() {
    if (!(!ii || !globalThis.AudioContext || (vt && ye.state === "running")))
      try {
        (Fi(), (vt = !0), (je.gain.value = vt ? 0.34 : 0));
      } catch ($) {
        console.warn("Sound unavailable", $);
      }
  }
  for (let $ of ["pointerup", "touchend", "keydown", "click"])
    document.addEventListener(
      $,
      (he) => {
        !he.target.closest?.("#audio") && he.key?.toLowerCase() !== "f" && ss();
      },
      !0,
    );
  (document.addEventListener("visibilitychange", () => {
    ye && (document.hidden ? ye.suspend() : vt && ye.resume());
  }),
    rn());
  function an($, he, Ye, pe = $, xt = 0) {
    if (!vt) return;
    let de = ye.createOscillator(),
      Oe = ye.createGain(),
      nt = ye.currentTime + xt;
    (de.frequency.setValueAtTime($, nt),
      de.frequency.exponentialRampToValueAtTime(pe, nt + Ye),
      Oe.gain.setValueAtTime(he, nt),
      Oe.gain.exponentialRampToValueAtTime(1e-4, nt + Ye),
      de.connect(Oe).connect(je),
      de.start(nt),
      de.stop(nt + Ye + 0.02));
  }
  function ir() {
    R - At < 0.7 ||
      (vt || Vn(!0),
      (At = R),
      V === 2
        ? (an(320, 0.45, 0.52), an(405, 0.34, 0.45))
        : (an(1890, 0.24, 0.93), an(2520, 0.11, 0.6, 2520, 0.14)));
  }
  byId("audio").onclick = () => Vn();
  let zi = null,
    rs = -3,
    nr,
    wm = new THREE.Raycaster(),
    bh = [
      2, 2, 3, 4, 4, 0, 5, 6, 9, 13, 14, 22, 15, 16, 12, 11, 32, 21, 35, 29, 30, 31, 26, 34, 36,
    ];
  function W($, he) {
    if (Y) return;
    let Ye = e.getBoundingClientRect();
    wm.setFromCamera(
      {
        x: (2 * ($ - Ye.left)) / Ye.width - 1,
        y: 1 - (2 * (he - Ye.top)) / Ye.height,
      },
      s,
    );
    let pe = wm
      .intersectObjects(campusGroup.children, !1)
      .find((Kt) => !Kt.object.material.transparent);
    if (!pe) return;
    let { x: xt, z: de, y: Oe } = pe.point;
    xt = -xt;
    let nt = 1 / 0,
      Vt;
    for (let Kt of LANDMARKS) {
      let fi = Math.hypot(xt - Kt.x, de - Kt.z);
      fi < nt && ((Vt = Kt), (nt = fi));
    }
    let xi = BUILDING_FOOTPRINTS.findIndex(
      ([Kt, fi, Rn, ki]) => Math.abs(xt - Kt) < Rn * 0.5 + 1 && Math.abs(de - fi) < ki * 0.5 + 1,
    );
    if (Math.hypot(xt + 93.25, de - 67.5) < 7) Vt = LANDMARKS[28];
    else if (xi >= 0 && Oe > 0.5) Vt = LANDMARKS[bh[xi]];
    else if (nt > 10) return;
    (C(),
      at(Vt),
      byId("list").querySelector(".selected")?.scrollIntoView({
        block: "nearest",
      }));
  }
  ((e.onpointerup = ($) => {
    o?.active ||
      (zi && nr && Math.hypot($.clientX - nr[0], $.clientY - nr[1]) < 5 && W($.clientX, $.clientY));
  }),
    (e.onpointerdown = ($) => {
      o?.active ||
        $.button > 0 ||
        (e.setPointerCapture($.pointerId),
        (nr = [$.clientX, $.clientY]),
        (zi = [$.clientX, $.clientY, $.pointerId]));
    }),
    (e.onpointermove = ($) => {
      if (o?.active || !zi || zi[2] !== $.pointerId) return;
      let he = 4 / Math.min(innerWidth, 875);
      ((y += ($.clientX - zi[0]) * he),
        (w = di(w - ($.clientY - zi[1]) * he, -0.48, F ? 1.45 : 0.73)),
        (zi = [$.clientX, $.clientY, $.pointerId]),
        (rs = R));
    }),
    (e.onlostpointercapture = () => {
      ((zi = null), (rs = R));
    }),
    (e.onwheel = ($) => {
      o?.active || (S = di(S + $.deltaY * 0.0015, 0.6, 2.5));
    }));
  for (let $ of document.querySelectorAll("[data-key]"))
    (($.onpointerdown = (he) => {
      (he.preventDefault(),
        $.setPointerCapture(he.pointerId),
        (U[$.dataset.key] = !0),
        $.classList.add("held"));
    }),
      ($.onlostpointercapture = () => {
        ((U[$.dataset.key] = !1), $.classList.remove("held"));
      }));
  let P = ($) =>
      ({
        arrowup: "w",
        arrowdown: "s",
        arrowleft: "a",
        arrowright: "d",
      })[$.key.toLowerCase()] || $.key.toLowerCase();
  (addEventListener("keydown", ($) => {
    if ($.altKey || $.metaKey || $.ctrlKey) return;
    let he = P($);
    if (pause.open) return;
    if (Be.open || De.open) {
      he === "m" && Be.open && $.target !== byId("find") && Be.close();
      return;
    }
    if (o?.active && !byId("climate").hidden) {
      (he === "escape" || he === "t") && Te(!1);
      return;
    }
    if (he === "z" && !Y && !$.repeat && (!o?.active || o.fighting)) {
      o?.setMode(!o.active);
      return;
    }
    if (o?.active) return o.keydown($);
    if (he === "escape") {
      Y ? Ke(!1) : byId("climate").hidden ? ($.preventDefault(), pause.show()) : Te(!1);
      return;
    }
    ($.target.tagName === "BUTTON" && he === "enter") ||
      (["w", "a", "s", "d", " "].includes(he) && $.preventDefault(),
      (U[he] = !0),
      !$.repeat &&
        (he === "c" && Ze(),
        !Y &&
          (he === "m" && C(),
          he === "f" && Vn(),
          he === "h" && ir(),
          he === "r" && Se(),
          he === "j" && Fe(LANDMARKS[28]),
          he === "g" && Fe(Ti),
          he === "v" && Ze(4),
          he === "p" && Ke(!0),
          ["1", "2", "3"].includes(he) && me(+he - 1))));
  }),
    addEventListener("keyup", ($) => {
      o?.active ? (U[$.key.toLowerCase()] = !1) : (U[P($)] = !1);
    }),
    addEventListener("blur", be));
  // Movement system (src/systems/movement.js). Add ?legacy to the URL to use the old movement for comparison.
  const LEGACY_MOVEMENT = new URLSearchParams(location.search).has("legacy");
  const motion = createMotion();
  let se = -10,
    L = performance.now(),
    We = -10,
    He = 0,
    it = 0;
  function ot($, he) {
    (V === 0 ? (Z.yaw += $) : (y += $), (w = di(w + he, -0.75, 0.76)));
  }
  function kt($) {
    let he = o?.active;
    he && ot((+!!U.arrowright - +!!U.arrowleft) * $ * 2.45, (+!!U.arrowup - +!!U.arrowdown) * $);
    let Ye = +!!U.w - +!!U.s,
      pe = +!!U.a - +!!U.d,
      xt = z(),
      { x: de, z: Oe, velocity: nt, yaw: Vt } = Z,
      xi = VEHICLE_ROADS.some((Pe) => roadSegmentDistance(de, Oe, Pe) < 0.6),
      Kt =
        !(xi || WALKWAYS.some((Pe) => roadSegmentDistance(de, Oe, Pe) < 0)) &&
        Oe > -40 &&
        Oe < 73 &&
        de < 24,
      fi = sharedUniforms.flood.value * floodWeightAt(de, Oe),
      Rn =
        [he ? (U.shift ? 8.35 : 5) : U.shift ? 6.8 : 3.3, U.shift ? 12 : 8.2, U.shift ? 36 : 25][
          V
        ] *
        (Kt && V === 2 ? 0.5 : 1) *
        (_ === 2 ? 0.83 : 1) *
        (1 - 0.5 * fi);
    ((Ye || pe || _e) && (ke = !1), _e && (Ye || pe || U[" "]) && Ie(!1));
    let ki = (Pe, ht) =>
      F && isInsideWomensArea(Pe, ht, xt)
        ? (R - O > 2.5 && ((O = R), mi("Women\u2019s prayer area \xB7 Private")), !1)
        : (V !== 0 || he) && isInsideMosque(Pe, ht, xt)
          ? (R - O > 2.5 &&
              ((O = R),
              he
                ? o.note("Mosque \xB7 Tour only")
                : mi("Jamia Masjid \xB7 Switch to Walk to enter")),
            !1)
          : V === 2
            ? vm(Pe, ht)
            : isClearGround(Pe, ht, xt);
    if (p === 4) {
      ((nt = 0), (M.yaw -= pe * $ * 1.45));
      let Pe = (U.shift ? 55 : 25) * $ * Ye,
        ht = M.yaw + y;
      ((M.x = di(M.x - Pe * Math.sin(ht), -152, 138)),
        (M.z = di(M.z - Pe * Math.cos(ht), -150, 208)),
        (M.y = di(M.y + (+!!U.e - +!!U.q) * $ * 23, 3, 220)),
        M.y < womensArea.roof + 0.25 &&
          isInsideWomensArea(M.x, M.z, 0.25) &&
          (M.y = womensArea.roof + 0.25),
        (k.textContent = Math.round(M.y) + " m"));
    } else if (_e && !Y) {
      ee = 0;
      let Pe = Vt;
      if (R < Me)
        ((nt = 0),
          Xe && Math.hypot(Xe.x - de, Xe.z - Oe) > 0.5 && (Pe = Math.atan2(de - Xe.x, Oe - Xe.z)));
      else {
        for (
          Xe = null, oe.length || (oe = B(de, Oe, G));
          oe.length && Math.hypot(oe[0][0] - de, oe[0][1] - Oe) < 0.001;
        )
          oe.shift();
        if (oe.length) {
          let Ft = oe[Math.min(4, oe.length - 1)];
          Pe = Math.atan2(de - Ft[0], Oe - Ft[1]);
          let Ht = Math.max(0, Math.cos(Pe - Vt)),
            Bt = Math.min(Rn, [3.3, 6.15, 9.3][V]) * Ht;
          nt += di(Bt - nt, -14 * $, 7 * $);
          let Lt = nt * $;
          for (; Lt > 1e-5 && oe.length;) {
            let [mn, Cn] = oe[0],
              _m = Math.hypot(mn - de, Cn - Oe),
              uo = Math.min(1, Lt / Math.max(1e-5, _m)),
              hk = de + (mn - de) * uo,
              lk = Oe + (Cn - Oe) * uo;
            if (!ki(hk, lk)) {
              ((nt = 0), Ie(!1), mi("Route blocked \xB7 Take the controls"));
              break;
            }
            ((de = hk), (Oe = lk), uo === 1 && oe.shift(), (Lt -= _m));
          }
        } else x(de, Oe, G) || ((nt = 0), Ie(!1), mi("Choose another approach on the map"));
      }
      let ht = Math.atan2(Math.sin(Pe - Vt), Math.cos(Pe - Vt));
      Vt += di(ht * $ * 5, -2.15 * $, 2.15 * $);
    } else if (_e) nt = 0;
    else if (he && V === 0) {
      let Pe = (Rn * $) / Math.max(1, Math.hypot(Ye, pe)),
        ht = pe * Pe,
        Ft = de - Ye * Pe * Math.sin(Vt) + ht * Math.cos(Vt),
        Ht = Oe - Ye * Pe * Math.cos(Vt) - ht * Math.sin(Vt);
      (ki(Ft, Oe) && (de = Ft),
        ki(de, Ht) && (Oe = Ht),
        (nt = Math.hypot(de - Z.x, Oe - Z.z) / Math.max($, 0.001)));
    } else if (!LEGACY_MOVEMENT) {
      // New fixed-step movement: see src/systems/movement.js
      const mods = (Kt && V === 2 ? 0.5 : 1) * (_ === 2 ? 0.83 : 1) * (1 - 0.5 * fi);
      reconcile(motion, nt, Vt);
      const pose = { x: de, z: Oe, yaw: Vt };
      const input = {
        mode: V,
        throttle: Ye,
        steer: pe,
        handbrake: !he && !!U[" "],
        vmax: topSpeed(V, !!U.shift) * mods,
      };
      const canMove = (nx, nz, fromX, fromZ) => ki(nx, nz) && !c.blocked(nx, nz, xt, fromX, fromZ);
      for (let steps = takeSteps(motion, $); steps-- > 0; ) {
        const hit = stepGround(motion, pose, input, canMove, TUNING.fixedStep);
        if (hit.impact > 5 && R - (motion.crashAt ?? -9) > 0.5) {
          motion.crashAt = R;
          an(110, 0.2, Math.min(0.6, hit.impact * 0.04), 52);
        }
      }
      ((de = pose.x), (Oe = pose.z), (Vt = pose.yaw), (nt = motion.display), (ee = motion.steer));
      if (he && V > 0 && nt > 0.5 && !pe) {
        y = Math.atan2(Math.sin(y), Math.cos(y));
        let Ht = y * Math.min(1, $ * 2.4);
        ((Vt += Ht), (y -= Ht));
      }
      !he &&
        V === 2 &&
        Math.abs(nt) > 15 / 3.6 &&
        Math.hypot(de - 103, Oe - 82) < 5.4 &&
        R - K > 10 &&
        ((K = R),
        d++,
        I(),
        mi("Guard whistle \xB7 Slow down to 15 km/h \xB7 Game fine #" + d),
        an(2370, 0.27, 0.26, 2640),
        an(2590, 0.28, 0.3, 2240, 0.26),
        (nt = Math.sign(nt) * 3.8));
    } else {
      let Pe = Ye > 0 ? Rn : Ye < 0 ? -Rn * 0.46 : 0,
        ht =
          !he && U[" "]
            ? 28
            : nt * Ye < 0
              ? 14
              : Ye
                ? V === 2
                  ? Math.max(3.4, 9 - Math.max(0, Math.abs(nt) - 12) * 0.24)
                  : [13, 6.2][V]
                : [15, 4.8, 5.9][V];
      if (
        ((nt += di((!he && U[" "] ? 0 : Pe) - nt, -ht * $, ht * $)),
        (ee += (pe - ee) * Math.min(1, $ * 11)),
        (Vt -=
          (ee * $ * [2.62, 2.05, 1.59][V] * (nt < -0.2 && V > 0 ? -1 : 1)) /
          (1 + Math.abs(nt) * 0.024)),
        he && V > 0 && nt > 0.5 && !pe)
      ) {
        y = Math.atan2(Math.sin(y), Math.cos(y));
        let Ht = y * Math.min(1, $ * 2.4);
        ((Vt += Ht), (y -= Ht));
      }
      let Ft = Math.max(1, Math.ceil((Math.abs(nt) * $) / 0.3));
      for (let Ht = 0; Ht < Ft; Ht++) {
        let Bt = de - (Math.sin(Vt) * nt * $) / Ft,
          Lt = Oe - (Math.cos(Vt) * nt * $) / Ft;
        (ki(Bt, Oe) && !c.blocked(Bt, Oe, xt, de, Oe) && (de = Bt),
          ki(de, Lt) && !c.blocked(de, Lt, xt, de, Oe) && (Oe = Lt));
      }
      (!he &&
        V === 2 &&
        Math.abs(nt) > 15 / 3.6 &&
        Math.hypot(de - 103, Oe - 82) < 5.4 &&
        R - K > 10 &&
        ((K = R),
        d++,
        I(),
        mi("Guard whistle \xB7 Slow down to 15 km/h \xB7 Game fine #" + d),
        an(2370, 0.27, 0.26, 2640),
        an(2590, 0.28, 0.3, 2240, 0.26),
        (nt = Math.sign(nt) * 3.8)),
        Math.abs(de - Z.x) + Math.abs(Oe - Z.z) < 0.15 * Math.abs(nt * $) && (nt = 0));
    }
    (!he && !zi && R - rs > 1.25 && Math.abs(nt) > 0.32 && !Y && (w *= Math.exp(-$ * 2.7)),
      !he &&
        !zi &&
        R - rs > 1.1 &&
        (Math.abs(nt) > 0.3 || pe) &&
        !Y &&
        (y = Math.atan2(Math.sin(y), Math.cos(y)) * Math.exp(-$ * 4)),
      (j += $ * nt),
      Object.assign(Z, {
        x: de,
        z: Oe,
        yaw: Vt,
        velocity: nt,
      }),
      A());
    let Ai = c.rides[V];
    c.rides.forEach((Pe, ht) => (Pe.root.visible = ht === V && p !== 1 && !Y));
    let wn = groundHeightAt(de, Oe) - 0.11 * sharedUniforms.flood.value * floodWeightAt(de, Oe);
    xe += (wn - xe) * Math.min(1, $ * 13);
    let na = V === 0 && Math.abs(de - jn.x) < jn.half && Oe >= jn.start && Oe < co + 0.5,
      Qh = xe;
    if (na && ((Qh = wn), Oe > jn.stairs - 0.2 && de < jn.x + jn.strip)) {
      let Pe = (Oe - jn.stairs) / jn.tread,
        ht = di((Pe - Math.floor(Pe) - 0.64) / 0.36, 0, 1);
      Qh += (groundHeightAt(de, Oe + 0.155) - wn) * ht * ht * (3 - 2 * ht);
    }
    (Ai.root.position.set(de, (F || na ? 0 : 0.061) + Qh, Oe),
      (Ai.root.rotation.order = "YXZ"),
      Ai.root.rotation.set(
        0,
        Vt,
        V === 1 ? -ee * nt * 0.019 : V === 2 && !LEGACY_MOVEMENT ? motion.roll : 0,
      ),
      Ai.setPace ? Ai.setPace(nt) : Ai.animate(j, Math.min(1, Math.abs(nt))));
    let Ki = Vt + y,
      or = V === 2 ? 1.41 : 1.61,
      mo = (p === 0 ? [5.35, 6, 8.37][V] : p === 1 ? 0 : 16) * S,
      _n = p === 1 ? or : p === 2 ? 29 * S : (V === 2 ? 3.1 : 1.98) + (S - 1) * 1.4;
    he && p === 0 && ((mo = [3.15, 4.75, 6.8][V]), (_n = [1.92, 2.17, 2.84][V]));
    let vn = mo;
    if (p === 0) {
      let Pe = (Bt) => {
          for (let Lt = mo; Lt > 0.9; Lt -= 0.22) {
            let mn = de + Lt * Math.sin(Bt),
              Cn = Oe + Lt * Math.cos(Bt),
              _m = or + ((_n - or) * Lt) / mo;
            if (
              colliders.every(
                (uo) =>
                  uo.h <= _m ||
                  Math.abs(mn - uo.x) >= uo.w + 0.2 ||
                  Math.abs(Cn - uo.z) >= uo.d + 0.2,
              )
            )
              return Lt;
          }
          return 0.85;
        },
        ht = Math.min(mo, [2.6, 3.2, 4.6][V]),
        Ft = 0,
        Ht = Pe(Ki);
      if (Ht < ht)
        for (let Bt = 1; Bt <= 10 && Ht < ht; Bt++)
          for (let Lt of (D || 0) < 0 ? [-1, 1] : [1, -1]) {
            let mn = Pe(Ki + Lt * Bt * 0.3);
            if ((mn > Ht + 0.2 && ((Ht = mn), (Ft = Lt * Bt * 0.3)), Ht >= ht)) break;
          }
      if (he) {
        Ft = 0;
        for (let Bt = 0.4; Bt < mo; Bt += 0.19) {
          let Lt = de + Bt * Math.sin(Ki),
            mn = Oe + Bt * Math.cos(Ki);
          if (
            isInsideMosque(Lt, mn, 0.17) ||
            colliders.some(
              (Cn) =>
                Cn.h > or && Math.abs(Lt - Cn.x) < Cn.w + 0.13 && Math.abs(mn - Cn.z) < Cn.d + 0.13,
            )
          ) {
            mo = Math.max(0.03, Bt - 0.22);
            break;
          }
        }
      }
      ((D = D === null ? Ft : D + (Ft - D) * Math.min(1, $ * 5)),
        (Ki += D),
        (vn = he ? mo : Pe(Ki)));
    }
    if (p === 0 && F) {
      for (let Pe = 0.14; Pe < vn; Pe += 0.12)
        if (!isClearGround(de + Pe * Math.sin(Ki), Oe + Pe * Math.cos(Ki), 0.14, or)) {
          vn = Math.max(0.02, Pe - 0.14);
          break;
        }
    }
    (!he && p < 2 && (_n += xe),
      !he && ke && G?.i === 12 && p === 0 ? (ae = V === 1 ? 2.15 : 1.88) : (ae *= Math.exp(-$ * 6)),
      !he && p === 0 && (_n += ae),
      p === 0 && vn < (he && V === 2 ? 2.57 : 1.05) && (Ai.root.visible = !1));
    let oa = p === 1 ? 0.03 : p === 2 ? -1.01 : V === 2 ? -0.138 : 0.006;
    if (
      (_e &&
        Xe &&
        p !== 2 &&
        Xe !== Ti &&
        (oa += 0.29 * Math.min(1, Math.max(0, (Me - R) * 2), Math.max(0, (3.4 - Me + R) * 2))),
      p === 0)
    ) {
      oa -= di((S - 1) * 0.12, 0, 0.27);
      let Pe = or + (F ? xe : 0);
      _n = Pe + ((_n - Pe) * vn) / mo;
    }
    let sr = 0;
    if (he)
      if (
        ((oa = p === 1 ? -0.025 : [-0.074, -0.086, -0.134][V]),
        (oa += o.recoil * 0.018),
        (_n += xe),
        p === 0)
      ) {
        sr = Math.min(0.82, vn * 0.24);
        let Pe = de + vn * Math.sin(Ki) - sr * Math.cos(Ki),
          ht = Oe + vn * Math.cos(Ki) + sr * Math.sin(Ki);
        ((isInsideMosque(Pe, ht, 0.17) ||
          colliders.some(
            (Ft) =>
              Ft.h > _n && Math.abs(Pe - Ft.x) < Ft.w + 0.16 && Math.abs(ht - Ft.z) < Ft.d + 0.16,
          )) &&
          (sr = 0),
          (_n = Math.max(0.55, _n - Math.sin(w) * vn)),
          (vn *= Math.cos(w)));
      } else _n += 0.012 * Math.sin(j * 2.4);
    if (!LEGACY_MOVEMENT && !he) {
      // speed-sensitive field of view (small kick while driving / cycling)
      const baseFov = s.aspect < 0.8 ? 72 : 60,
        wantFov = p === 0 ? speedFov(baseFov, V, nt) : baseFov;
      Math.abs(s.fov - wantFov) > 0.02 &&
        ((s.fov += (wantFov - s.fov) * Math.min(1, $ * 4)), s.updateProjectionMatrix());
    }
    if (
      (s.position.set(
        -de - vn * Math.sin(Ki) + sr * Math.cos(Ki),
        _n,
        Oe + vn * Math.cos(Ki) + sr * Math.sin(Ki),
      ),
      (s.rotation.order = "YXZ"),
      s.rotation.set(di(oa + w, -1.49, F ? 1.47 : 1.1), -Ki, 0),
      p === 3 && (s.position.set(-de, 98 * S, Oe), s.rotation.set(-MATH_PI / 2, -MATH_PI / 2, 0)),
      p === 4 &&
        (s.position.set(-M.x, M.y, M.z), s.rotation.set(di(-0.55 + w, -1.56, 1.08), -M.yaw - y, 0)),
      (byId("flyKeys").hidden = p !== 4),
      s.updateMatrixWorld(),
      l.update(R, $, p === 4 ? M : Z, V),
      he ? o.draw($, V, p) : c.update(R, de, Oe, s),
      nk(R),
      vt)
    ) {
      let Pe = _ === 2,
        ht = ((R + 3.72) % 21.5) - 6.45;
      (tt.gain.setTargetAtTime(Pe ? 0.045 : 0.028 + Math.abs(nt) * 0.004, ye.currentTime, 0.25),
        ft.gain.setTargetAtTime(
          Pe ? (sharedUniforms.cover ? 0.12 : 0.52) + Math.sin(R * 1.7) * 0.03 : 0,
          ye.currentTime,
          0.4,
        ),
        ti.gain.setTargetAtTime(
          Pe && ht >= 0 ? Math.exp(-ht * 0.86) * (2.4 + 0.59 * Math.sin(ht * 18)) : 0,
          ye.currentTime,
          0.09,
        ),
        St.update(Math.abs(nt), V === 2 ? Math.abs(Ye) : 0, V === 2, $, p !== 4),
        !he &&
          Math.random() < $ * 0.34 &&
          _ !== 2 &&
          v !== 2 &&
          (an(1600, 0.036, 0.24, 2900), an(2e3, 0.038, 0.17, 3150, 0.18)));
    }
    if (he) {
      if (R - We > 0.075) {
        We = R;
        let Pe = LANDMARKS.reduce((Ft, Ht) =>
            Math.hypot(Ht.x - de, Ht.z - Oe) < Math.hypot(Ft.x - de, Ft.z - Oe) ? Ht : Ft,
          ),
          ht = LANDMARKS.find((Ft) => Math.abs(Ft.sx - de) < 0.8 && Math.abs(Ft.sz - Oe) < 0.8);
        ((byId("where").lastElementChild.textContent =
          ke && G
            ? G.name
            : ht
              ? ht.name
              : Kt && Math.hypot(Pe.x - de, Pe.z - Oe) > 13
                ? "UMT Greens"
                : Pe.name),
          G && x(de, Oe, G) && ((G = null), (N = [])),
          T + 0.4 < R && ((T = R), (N = G ? B(de, Oe, G) : [])),
          drawPlanOrRadar(!1, Z, G, X, Q, N, o.enemies));
      }
      byId("marker").hidden = !0;
      return;
    }
    if (Y || p === 4) {
      byId("marker").hidden = !0;
      return;
    }
    let Ch = null,
      Hh = 1e5;
    for (let Pe of LANDMARKS) {
      let ht = Math.hypot(de - Pe.x, Oe - Pe.z);
      ht < Hh && ((Ch = Pe), (Hh = ht));
      let Ft = G === Pe && x(de, Oe, Pe);
      if ((ht < 6.6 || (Ft && _e)) && !X.has(Pe.i)) {
        (X.add(Pe.i), b());
        try {
          localStorage.setItem("umt.discover.1", JSON.stringify([...X]));
        } catch {}
        (mi(
          X.size === LANDMARKS.length
            ? "Tour complete \xB7 All stops discovered"
            : "Discovered \xB7 " + Pe.name,
        ),
          an(660, 0.19, 0.4),
          an(990, 0.15, 0.48, 990, 0.14));
      }
      if (Ft && R >= Me) {
        if (_e) {
          (E++,
            (Xe = Pe),
            (Me = R + (E === 1 ? 0.95 : 3.4)),
            (oe = []),
            (Z.velocity = 0),
            E === Jo.length
              ? (Ie(!1), (G = null), mi("Tour complete \xB7 All " + LANDMARKS.length + " stops"))
              : ((G = LANDMARKS[Jo[E]]),
                (byId("tour").lastElementChild.textContent =
                  "Stop tour \xB7 " + E + "/" + Jo.length),
                mi(E + " / " + Jo.length + " \xB7 " + Pe.name)),
            (T = -2),
            (N = []));
          continue;
        }
        if (ke || F) continue;
        if (V === 2 && ht >= 6.6) {
          R - se > 5 && ((se = R), mi("Parked \xB7 Switch to Walk to visit " + Pe.name));
          continue;
        }
        let Ht = Jo.indexOf(Pe.i) + 1;
        ((G =
          LANDMARKS[
            Jo.slice(Ht)
              .concat(Jo.slice(0, Ht))
              .find((Bt) => !X.has(Bt))
          ] || null),
          (T = -2),
          (N = []));
      }
    }
    We + 0.09 < R &&
      ((We = R),
      EI(nt, [7, 12, 36][V]),
      (byId("where").lastElementChild.textContent = F
        ? ar.name
        : ke && G
          ? G.name
          : Hh < 12
            ? Ch.name
            : Kt
              ? "UMT Greens"
              : xi
                ? "Campus Drive"
                : Ch.name),
      T + 0.27 < R && ((T = R), (N = G ? B(de, Oe, G) : [])),
      drawPlanOrRadar(!1, Z, G, X, Q, N));
    let Eo = byId("marker");
    if (G && R >= Me && p !== 3 && !ke && !F) {
      let Pe = Math.hypot(de - G.x, Oe - G.z),
        ht = vec3(-G.x, 5.4 + Math.min(4, Pe * 0.045), G.z);
      (G.i === 12 && p < 2 && (ht.x += Math.min(5.8, Pe * 0.47)),
        G.i === 0 &&
          Oe > -46 &&
          p !== 2 &&
          innerWidth > 735 &&
          ((ht.x += Math.min(14, Pe * 0.32)), (ht.y = Math.min(16.8, Pe * 0.39))),
        ht.project(s));
      let Ft = ht.z > 1 || Math.abs(ht.x) > 0.94 || Math.abs(ht.y) > 0.86;
      if (
        ((Eo.hidden = !1),
        Eo.classList.toggle("off", Ft),
        (Eo.firstElementChild.textContent =
          (V === 2 && !_e && x(de, Oe, G) && Pe >= 6.6 ? "Walk \xB7 " : "") + G.name),
        (Eo.lastElementChild.textContent = Math.round(Pe) + " m"),
        Ft)
      ) {
        let Ht = G.x - de,
          Bt = G.z - Oe,
          Lt = Ht * Math.cos(Ki) - Bt * Math.sin(Ki) > 0;
        Eo.classList.toggle("left", Lt);
        let mn = innerWidth < 700 ? Math.min(72, Math.max(58, innerWidth * 0.2)) : 77;
        Eo.style.transform =
          "translate(-50%,-50%) translate(" +
          (Lt ? mn : innerWidth - mn) +
          "px," +
          innerHeight * (innerWidth < 700 ? 0.34 : 0.424) +
          "px)";
      } else {
        let Ht = innerWidth < 700 ? Math.min(72, Math.max(58, innerWidth * 0.2)) : 86,
          Bt = innerWidth < 700 ? 220 : 137,
          Lt = di(
            (1 - ht.y) * innerHeight * 0.5,
            Math.min(innerWidth < 700 ? 108 : 145, innerHeight * 0.28),
            innerHeight - Bt,
          );
        Eo.style.transform =
          "translate(-50%,-50%) translate(" +
          di((1 + ht.x) * innerWidth * 0.5, Ht, innerWidth - Ht) +
          "px," +
          Lt +
          "px)";
      }
    } else Eo.hidden = !0;
  }
  const pause = createPauseMenu({
    places: LANDMARKS,
    drawMap: (canvas, place) =>
      drawPlanOrRadar(!0, Z, G, X, place, B(Z.x, Z.z, place), null, canvas),
    route: (place) => {
      Q = place;
      byId("route").onclick();
    },
    travel: (place) => Fe(place),
    header: () => [fe[v] + ", " + Ge[_], byId("where").lastElementChild.textContent],
    stats: () => {
      let cleared = 0;
      try {
        cleared = +localStorage.getItem("umt.outbreak.cleared") || 0;
      } catch {}
      return [
        ["Places discovered", X.size + " of " + LANDMARKS.length],
        ["Current ride", ["Walking", "Bike", "Car"][V]],
        ["Gate speeding fines", String(d)],
        ["Zombie levels cleared", cleared + " of 10"],
      ];
    },
    onOpen: () => {
      be();
      Te(!1);
      je && (je.gain.value = 0);
    },
    mute: () => je && (je.gain.value = 0),
    onClose: () => {
      be();
      je && (je.gain.value = vt ? 0.34 : 0);
    },
  });
  function dt($) {
    let he = Math.max(0, Math.min(0.071, ($ - L) / 1e3));
    if (((L = $), !De.open && !Be.open && !pause.open && !document.hidden)) {
      if (o?.active && !o.fighting) {
        (byId("climate").hidden || ((R += he), l.update(R, he, Z, V), nk(R), a.draw()),
          (it = $),
          (He = 0),
          requestAnimationFrame(dt));
        return;
      }
      ((R += he),
        kt(he),
        a.draw(),
        ++He === 75 &&
          ($ - it > 3600 && !n.software && m > 0.73 && ((m = Math.max(0.73, m - 0.22)), u()),
          (He = 0),
          (it = $)));
    }
    requestAnimationFrame(dt);
  }
  ((byId("hud").inert = !1),
    (p = 0),
    (G = Ti),
    Le(Ti.sx, Ti.sz, MATH_PI / 2),
    (y = Ti.yaw - MATH_PI / 2),
    (ke = !0),
    (it = performance.now()),
    kt(0),
    a.draw(),
    document.documentElement &&
      (o = createGameModeController({
        canvas: e,
        camera: s,
        cast: c,
        player: Z,
        held: U,
        clearKeys: be,
        rotate: ot,
        changeCam: Ze,
        openMap: C,
        cycle: () => me((V + 1) % 3),
        weather: () => Te(!0),
        audio: () => ({
          ctx: ye,
          master: je,
          enabled: ii,
        }),
        toggle: () => Vn(),
        transition($) {
          ((sharedUniforms.outbreak.value = +$),
            c.staff(!$),
            (B = createRouteFinder(z(), $)),
            Ie(!1),
            Te(!1),
            (zi = null),
            (ee = 0),
            (Z.velocity = 0),
            p > 1 && (p = 0),
            V === 0 && ((Z.yaw += y), (y = 0)),
            (w = 0),
            (D = 0),
            (T = -2),
            (We = -10),
            $ ? ((G = null), (ke = !1), (N = []), rt()) : (ge(), rt()),
            u());
        },
      })),
    requestAnimationFrame(dt));
  let Tt = () => window.dispatchEvent(new Event("campus:ready"));
  n.software ? Tt() : Promise.race([ZI, new Promise(($) => setTimeout($, 6e3))]).then(Tt);
}

/**
 * ui/map-and-radar
 * 2D plan map and radar drawing.
 * Auto-split from the production bundle; identifiers marked in docs/NAMING.md were renamed from minified names.
 */
import {
  BUILDING_FOOTPRINTS,
  LANDMARKS,
  VEHICLE_ROADS,
  WALKWAYS,
  ra,
} from "../data/campus-layout.js";
import { byId } from "./hud.js";
export function drawPlanOrRadar(o, e, t, i, n, s, r, target) {
  let a = target || byId(o ? "plan" : "radar"),
    m = a.getContext("2d"),
    u = o ? 2.27 : 2.56,
    c = o ? 400 : 189,
    l = o ? 412 : 189,
    f = (V) => c - u * (V - (o ? -16 : e.x)),
    h = (V) => l + u * (V - (o ? 31 : e.z));
  function x(V, p, v, _) {
    ((m.fillStyle = _), m.beginPath(), m.arc(V, p, v, 0, Math.PI * 2), m.fill());
  }
  function M(V, p, v, _, R, y) {
    ((m.strokeStyle = y),
      (m.lineWidth = R * u),
      m.beginPath(),
      m.moveTo(f(V), h(p)),
      m.lineTo(f(v), h(_)),
      m.stroke());
  }
  ((m.fillStyle = "#aec0b7"), m.fillRect(0, 0, 800, 840));
  for (let V = -250; V < 240; V += 20)
    (M(V, -200, V, 250, 1.6, "#d8dfd5"), M(-250, V, 240, V, 1.6, "#d8dfd5"));
  ((m.fillStyle = "#94c48b"), m.beginPath());
  for (let [V, p] of [
    [-62, -122],
    [88, -134],
    [113, 82],
    [116, 190],
    [-139, 190],
    [-107, 82],
  ])
    m.lineTo(f(V), h(p));
  (m.closePath(), m.fill());
  for (let [V, p, v, _, R] of WALKWAYS) M(V, p, v, _, R, "#d1dfbd");
  for (let [V, p, v, _, R] of VEHICLE_ROADS)
    (M(V, p, v, _, R + 1, "#86a89f"), M(V, p, v, _, R, "#fdf6e7"));
  for (let [V, p, v, _] of BUILDING_FOOTPRINTS.filter((R, y) => y !== 11))
    ((m.fillStyle = "#8e9ca5"),
      m.fillRect(f(V - v / 2) + 1, h(p - _ / 2) + 3, v * u, _ * u),
      (m.fillStyle = "#f1d5ab"),
      m.fillRect(f(V - v / 2), h(p - _ / 2), v * u, _ * u));
  ((m.fillStyle = "#f1d5ab"),
    m.fillRect(f(-6.8), h(-55), 13.6 * u, 8 * u),
    M(28, -41, 28, 78, 7, "#729dbd"),
    M(-12, 26, 10, 26, 3, "#c2bd88"));
  for (let V = -98; V < 95; V += 7.9) x(f(V), h(76), 4.7, "#529864");
  for (let V = -33; V < 59; V += 7) x(f(ra(V) + 7), h(V), 4.8, "#529864");
  if (
    (o &&
      ((m.textAlign = "center"),
      (m.fillStyle = "#38724c"),
      (m.font = "bold 17px Arial"),
      m.fillText("UMT GREENS", f(-43), h(28))),
    s?.length)
  ) {
    (m.save(),
      m.setLineDash([8, 6]),
      (m.strokeStyle = "#14639e"),
      (m.lineWidth = 5),
      m.beginPath(),
      m.moveTo(f(e.x), h(e.z)));
    for (let [V, p] of s) m.lineTo(f(V), h(p));
    (m.stroke(), m.restore());
  }
  (M(103, 77.3, 103, 86.7, 2.7, "#fff"),
    M(103, 67.8, 103, 72, 2.7, "#144d99"),
    M(95, -50.5, 95, -45.5, 2.7, "#144d99"),
    M(-90, 62, -96, 72, 1.4, "#e5ecf1"),
    M(-89, 70, -98, 64, 1.1, "#e5ecf1"));
  let k = o ? n : t;
  for (let V of k ? [...LANDMARKS.filter((p) => p !== k), k] : LANDMARKS) {
    let p = f(V.x),
      v = h(V.z),
      _ = (o ? n : t) === V;
    if (!o && !_) {
      (x(p, v, 6, "#fff"), x(p, v, 4, i.has(V.i) ? "#017665" : "#284765"));
      continue;
    }
    let R = o && _ ? 15 : 12;
    (_ && x(p, v, R + 5, "#ffd052"),
      x(p, v, R + 1, "#fff"),
      x(p, v, R, _ ? "#ffd052" : i.has(V.i) ? "#167b71" : "#1d3f5c"),
      (m.textAlign = "center"),
      (m.font = "bold 16px Arial"),
      (m.fillStyle = _ ? "#122033" : "white"),
      m.fillText(o ? V.i + 1 : "\u2022", p, v + 5));
  }
  for (let V of r || []) {
    let p = f(V.x),
      v = h(V.z);
    (x(p, v, o ? 8 : 10, "#420e16"), x(p, v, o ? 6 : 8, V.brute ? "#f87d12" : "#ff2826"));
  }
  let d = f(e.x),
    K = h(e.z);
  (m.save(), m.translate(d, K), m.rotate(e.yaw));
  let I = o ? 0.72 : 1;
  (m.scale(I, I),
    x(0, 0, 24, "#1c68b832"),
    m.beginPath(),
    m.moveTo(0, -23),
    m.lineTo(-15, 16),
    m.lineTo(0, 10),
    m.lineTo(15, 16),
    m.closePath(),
    (m.fillStyle = "#1365ca"),
    (m.strokeStyle = "#fff"),
    (m.lineWidth = 5),
    m.stroke(),
    m.fill(),
    m.restore());
  let Z = o ? 53 : 37;
  (x(Z, o ? 52 : 187, 19, "#142e4b"),
    (m.fillStyle = "#fff"),
    (m.textAlign = "center"),
    (m.font = "bold 21px Arial"),
    m.fillText("N", Z, o ? 59 : 194));
}
export var Km = (o) => String(o).padStart(2, "0");
export var qI = "umt.outbreak.cleared";

/**
 * ui/hud
 * HUD icons, speedometer ticks and notification helper.
 * Auto-split from the production bundle; identifiers marked in docs/NAMING.md were renamed from minified names.
 */
export var byId = (o) => document.getElementById(o);
var oV = {
  sun: "M12 1v3m0 16v3M1 12h3m16 0h3M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2 M17 12a5 5 0 1 1-10 0 5 5 0 0 1 10 0",
  moon: "M20 15A9 9 0 0 1 9 3a9 9 0 1 0 11 12Z",
  sunset: "M2 17h20M6 21h12M6 14a6 6 0 0 1 12 0 M12 2v3M3 6l2 2m16-2-2 2",
  cam: "M3 6h4l2-3h6l2 3h4q1 0 1 2v10q0 2-2 2H4q-2 0-2-2V8q0-2 1-2M16 13a4 4 0 1 1-8 0 4 4 0 1 1 8 0",
  menu: "M4 6h16M4 12h16M4 18h16",
  down: "M6 9l6 6 6-6",
  left: "M15 5l-7 7 7 7",
  right: "M9 5l7 7-7 7",
  back: "M5 8l7 7 7-7",
  forward: "M5 16l7-7 7 7",
  mute: "M11 4 6 9H2v6h4l5 5zM16 10l5 5m0-5-5 5",
  sound: "M11 4 6 9H2v6h4l5 5zM15 8q4 4 0 8m3-11q7 7 0 14",
  pin: "M20 10q0 5-8 12Q4 15 4 10a8 8 0 1 1 16 0M14.5 10a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0",
  walk: "M15 4a1.6 1.6 0 1 1-3.2 0A1.6 1.6 0 1 1 15 4M6 12l1-4 5-1 4 5h3m-7-5-2 7 4 3 1 5m-5-8-2 5-3 2",
  bike: "M9 16.5a4 4 0 1 1-8 0 4 4 0 1 1 8 0M23 16.5a4 4 0 1 1-8 0 4 4 0 1 1 8 0M5 16.5 9 9h7l3 7.5M9 9l3 7.5H5m7 0L16 9l-1-4h-3M7 7h4",
  car: "M3 11l2.2-5q.4-1 2-1h9.6q1.6 0 2 1l2.2 5M2 13q0-2 2-2h16q2 0 2 2v5H2zM4 18v2h2v-2m12 0v2h2v-2M5 14h2m10 0h2M3 10 1 9m20 1 2-1",
  expand: "M9 4H4v5m11-5h5v5m0 6v5h-5M4 15v5h5",
  flag: "M5 22V4q4-3 8 0t7 0v10q-4 3-8 0t-7 0",
  mouse: "M5 9a7 7 0 1 1 14 0v6a7 7 0 1 1-14 0ZM12 6v4",
  x: "M5 5l14 14M19 5 5 19",
  map: "M2 5 9 2l6 3 7-3v17l-7 3-6-3-7 3ZM9 2v17m6-14v17",
  home: "M3 11l9-8 9 8v10h-6v-7H9v7H3Z",
  cloud: "M7 18a5 5 0 0 1-1-10 6 6 0 0 1 11 1 4.5 4.5 0 1 1 1 9Z",
  rain: "M5 14A5 5 0 0 1 6 5a6 6 0 0 1 11 1 4 4 0 0 1 2 8M8 12l-2 5m7-5-3 9m8-5-2 5",
  fog: "M4 9Q2 5 8 5q6-6 10 1 3 0 3 3M1 13h16m-11 4h16M3 21h14",
};
export var Lr = (o) =>
  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="' +
  oV[o] +
  '"/></svg>';
document.querySelectorAll("[data-icon]").forEach((o) => (o.innerHTML = Lr(o.dataset.icon)));
for (let o = 0; o <= 32; o++) {
  let e = (((o / 32) * 240 - 120) * Math.PI) / 180,
    t = o % 4 ? 57 : 53;
  byId("ticks").innerHTML +=
    '<path stroke="#fff" opacity=".8" stroke-width="1.4" d="M' +
    (82 + 60 * Math.sin(e)) +
    " " +
    (82 - 60 * Math.cos(e)) +
    "L" +
    (82 + t * Math.sin(e)) +
    " " +
    (82 - t * Math.cos(e)) +
    '"/>';
}
var NI = (66 * Math.PI * 4) / 3;
byId("fill").setAttribute("stroke-dasharray", NI);
byId("fill").style.stroke = "#ffd052";
byId("base").style.stroke = "inherit";
byId("base").parentElement.style.stroke = "#ffffff66";
export function EI(o, e) {
  ((byId("speed").textContent = Math.round(Math.abs(o) * 3.6)),
    byId("fill").setAttribute(
      "stroke-dashoffset",
      NI * (1 - Math.min(1, Math.abs(o) / e + 0.012)),
    ));
}
var FI;
export function mi(o) {
  (clearTimeout(FI),
    (byId("notification").textContent = o),
    byId("notification").classList.add("show"),
    (FI = setTimeout(() => byId("notification").classList.remove("show"), 2600)));
}

/**
 * render/procedural-textures
 * Procedural canvas textures and the image asset URLs.
 * Auto-split from the production bundle; identifiers marked in docs/NAMING.md were renamed from minified names.
 */
import * as THREE from "three";
export function Wf() {
  let o = document.createElement("canvas"),
    e = 1536;
  o.width = o.height = e;
  let t = o.getContext("2d"),
    i = 618,
    n = () => (i = (Math.imul(i, 1664525) + 1013904223) >>> 0) / 4294967296;
  ((t.fillStyle = "#eeeeee"), t.fillRect(0, 0, e, e));
  function s(a, m, u, c, l, f) {
    let h = [[a, m]];
    for (let x = 0; x < c; x++) {
      let M = u + (n() - 0.5) * 1.98,
        k = 4 + n() * 15;
      ((a += Math.cos(M) * k),
        (m += Math.sin(M) * k),
        h.push([a, m]),
        f &&
          n() < 0.108 &&
          s(
            a,
            m,
            u + (n() < 0.5 ? -1 : 1) * (0.5 + n() * 0.9),
            Math.max(4, (c - x) * 0.59),
            l * 0.49,
            f - 1,
          ),
        (u += (n() - 0.5) * 0.42));
    }
    for (let [x, M, k] of [
      [5, 0, "#86746644"],
      [2, 0, "#66584da0"],
      [1.1, 0.45, "#ffffff"],
      [1, 0, "#130f0e"],
    ]) {
      ((t.strokeStyle = k), (t.lineCap = "round"));
      for (let d = 1; d < h.length; d++) {
        let [K, I] = h[d - 1],
          [Z, V] = h[d],
          p = l * (1 - (d / h.length) * 0.92) * (0.7 + n() * 0.6);
        t.lineWidth = Math.max(0.45, p * x);
        let v = -e * Math.floor(K / e),
          _ = -e * Math.floor(I / e),
          R = K + v,
          y = I + _;
        for (let w of R < 60 ? [0, e] : R > e - 60 ? [0, -e] : [0])
          for (let j of y < 60 ? [0, e] : y > e - 60 ? [0, -e] : [0])
            (t.beginPath(),
              t.moveTo(R + w + M * p, y + j + p * M),
              t.lineTo(Z + v + w + M * p, V + _ + j + p * M),
              t.stroke(),
              x === 1 &&
                p > 2 &&
                n() < 0.35 &&
                ((t.fillStyle = "#372f2b"),
                t.beginPath(),
                t.moveTo(R + w, y + j),
                t.lineTo(R + w + p * (n() - 0.5) * 4, y + j + p * n()),
                t.lineTo(Z + v + w, V + _ + j),
                t.fill()));
      }
    }
  }
  for (let a = 0; a < 23; a++) s(n() * e, n() * e, n() * 6.28, 22 + n() * 65, 3 + n() * 7, 2);
  let r = new THREE.CanvasTexture(o);
  return ((r.wrapS = r.wrapT = THREE.RepeatWrapping), (r.anisotropy = 4), r);
}
export function hI(o, e) {
  let t = document.createElement("canvas");
  ((t.width = 288), (t.height = 192));
  let i = t.getContext("2d"),
    n = () => (e = (Math.imul(e, 1664525) + 1013904223) >>> 0) / 4294967296;
  (i.drawImage(o.image, 0, 0), (i.fillStyle = "#49302866"), i.fillRect(0, 0, 288, 192));
  for (let a = 0; a < 1150; a++)
    ((i.fillStyle = n() < 0.4 ? "#1f120f60" : "#bd956636"),
      i.fillRect(n() * 288, n() * 192, n() * 12, n() * 3));
  ((i.globalCompositeOperation = "destination-out"), (i.fillStyle = "black"));
  let s = 12;
  for (let a = 0; a < 192; a++)
    (n() < 0.11 && (s = 12 + n() * 77), i.fillRect(288 - s - n() * 16, a, 132, 1));
  for (let a = 0; a < 16; a++) {
    let m = 288,
      u = n() * 192;
    (i.beginPath(), i.moveTo(m, u));
    let c = 50 + n() * 154;
    for (let l = 0; l < c; l += 6) i.lineTo(m - l, (u += n() * 5 - 2.5));
    (i.lineTo(m, u + 2 + n() * 9), i.fill());
  }
  for (let a = 0; a < 34; a++)
    (i.beginPath(),
      i.ellipse(48 + n() * 224, n() * 192, 1 + n() * 9, 0.5 + n() * 4, n() - 0.5, 0, Math.PI * 2),
      i.fill());
  let r = new THREE.CanvasTexture(t);
  return ((r.colorSpace = THREE.SRGBColorSpace), (r.anisotropy = 4), r);
}
export var lI = "assets/images/road-albedo.jpg";
export var xI = "assets/images/road-normal.jpg";
export var fI = "assets/images/grass-dark-albedo.jpg";
export var kI = "assets/images/grass-albedo.jpg";

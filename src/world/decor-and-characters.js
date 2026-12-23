/**
 * world/decor-and-characters
 * Procedural surface textures, decorative effects and character/figure builders (auto-labelled, verify).
 * Auto-split from the production bundle; identifiers marked in docs/NAMING.md were renamed from minified names.
 */
import * as THREE from "three";
import { VEHICLE_ROADS } from "../data/campus-layout.js";
import {
  colliders,
  cs,
  groundHeightAt,
  isClearGroundOutsideMosque,
  isInsideMosque,
} from "../sim/ground-and-collision.js";
import { WEAPONS } from "../sim/combat.js";
import { KI, sharedUniforms } from "../render/shader-patches.js";
import {
  Ct,
  Ls,
  Vh,
  addBeam,
  addBox,
  addCylinder,
  addGroundPlane,
  addMesh,
  addSphere,
  campusScene,
  createCanvasTexture,
  createGroup,
  createMaterial,
  ct,
  mergeStaticMeshes,
  seededRandom,
} from "../render/scene-helpers.js";
function vh(o) {
  let e = createCanvasTexture(512, 512, (i, n, s) => {
      let r = o === "grass",
        a = o === "road";
      if (
        ((i.fillStyle = r ? "#78aa45" : a ? "#77787a" : "#bfa890"),
        i.fillRect(0, 0, n, s),
        !a && !r)
      )
        for (let m = 0; m < 512; m += 32)
          for (let u = -(m % 64); u < 512; u += 64) {
            let c = Math.floor(seededRandom() * 19);
            ((i.fillStyle = "rgb(" + (220 + c) + "," + (197 + c) + "," + (171 + c) + ")"),
              i.fillRect(u + 1, m + 1, 62, 30),
              (i.fillStyle = "#ffefdc"),
              i.fillRect(u + 1, m + 1, 62, 1));
          }
      for (let m = 0; m < 56e3; m++)
        ((i.fillStyle = seededRandom() > 0.5 ? "rgba(255,244,209,.12)" : "rgba(29,32,45,.115)"),
          i.fillRect(seededRandom() * n, seededRandom() * s, r ? 2 : 1.5, r ? 5 : 1.5));
    }),
    t = createMaterial(16777215, {
      map: e,
    });
  return KI(t, o);
}
export var oo = vh("grass");
export var pn = vh("stone");
export var Fo = vh("road");
export var Ds = vh("walk");
var _I = "assets/images/enemy-faces.jpg";
var B1 = [
  [101, 78.8, 0],
  [84, 86.6, 0],
  [63, 71.7, 0],
  [8, 78.8, 0],
  [-66, 85, 0],
  [-101, 72, 0],
  [16, -40, 0],
  [-23, -40.6, 0],
  [-55, -48, 0],
  [32, 26, 0],
  [74, -64, 0],
  [70, 143, 0],
  [34, -43.4, 0],
  [-88, 128, 0],
  [-45, 119, 0],
  [5.5, -50.7, 17.82],
  [-29, -53.8, 15.54],
  [53, -69, 18.34],
  [85, 107, 26.2],
  [46, -31, 19.82],
  [-3, 151, 42.2],
  [-64, 157, 19.2],
];
function L1(o, e) {
  let t = new THREE.Mesh(
    new THREE.PlaneGeometry(4.8, 4.4),
    new THREE.ShaderMaterial({
      transparent: !0,
      depthWrite: !1,
      side: THREE.DoubleSide,
      forceSinglePass: !0,
      uniforms: {
        clock: {
          value: e,
        },
      },
      vertexShader: `varying vec2 st;
   void main(){st=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
      fragmentShader: `varying vec2 st;
   uniform float clock;
   float hash(vec2 p){
    vec3 a=fract(p.xyx*vec3(.113,.173,.109));
    a+=dot(a,a.yzx+19.19);return fract((a.x+a.y)*a.z);
   }
   float noise(vec2 p){
    vec2 f=fract(p),i=floor(p);f=f*f*(3.-2.*f);
    return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);
   }
   void main(){
    float y=st.y,x=st.x-.5;
    vec2 p=st*vec2(6.2,3.9)-vec2(0.,clock*2.75);
    p.x+=noise(p*.79)*1.6+y*sin(clock*3.+y*9.);
    float n=.56*noise(p)+.29*noise(p*2.4)+.15*noise(p*5.9);
    float v=1.16-1.33*y-1.47*abs(x)+(n-.59)*1.5;
    float alpha=smoothstep(.06,.28,v)*(1.-smoothstep(.31,.49,abs(x)))*(1.-smoothstep(.77,.99,y));
    vec3 col=mix(vec3(1.1,.041,.003),vec3(3.7,.52,.015),smoothstep(.06,.5,v));
    col=mix(col,vec3(5.7,3.2,.53),smoothstep(.52,.97,v));
    gl_FragColor=vec4(col,alpha);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
   }`,
    }),
  );
  return ((t.position.y = 1.97), (t.renderOrder = 2), o.add(t), t);
}
function D1() {
  return createCanvasTexture(256, 256, (o) => {
    let e = 62,
      t = () => (e = (Math.imul(1664525, e) + 1013904223) >>> 0) / 4294967296;
    for (let i = 0; i < 450; i++) {
      let n = t() * 6.283,
        s = Math.sqrt(t()) * 85,
        r = 128 + Math.sin(n) * s,
        a = 128 + Math.cos(n) * s,
        m = 8 + t() * 31,
        u = o.createRadialGradient(r, a, 0, r, a, m);
      (u.addColorStop(0, "rgba(255,255,255," + 0.18 * (1 - s / 96) + ")"),
        u.addColorStop(1, "rgba(255,255,255,0)"),
        (o.fillStyle = u),
        o.fillRect(r - m, a - m, m * 2, m * 2));
    }
  });
}
function vI(o) {
  let e = D1(),
    t = Vh("rgba(24,16,13,.95)"),
    i = createGroup(o);
  function n(f, h, x, M = !1) {
    let k = new THREE.Sprite(
      new THREE.SpriteMaterial({
        map: h,
        color: x,
        depthWrite: !1,
        transparent: !0,
        blending: M ? THREE.AdditiveBlending : THREE.NormalBlending,
      }),
    );
    return (f.add(k), k);
  }
  let s = B1.map(([f, h, x], M) => {
    let k = createGroup(o, f, x + 0.12, h),
      d = Array.from(
        {
          length: 9,
        },
        (Z, V) => n(k, e, V % 2 ? 2367521 : 3749430),
      ),
      K = L1(k, M),
      I = n(k, Ls, 16733457, !0);
    if (((I.position.y = 1), !x)) {
      addGroundPlane(
        i,
        new THREE.MeshBasicMaterial({
          map: t,
          transparent: !0,
          depthWrite: !1,
        }),
        f,
        0.078,
        h,
        9,
        8,
      );
      for (let Z = 0; Z < 17; Z++) {
        let V = Z * 2.42,
          p = 0.1 + 0.092 * Z;
        addBox(
          i,
          Z % 3 ? 2499110 : 5389108,
          f + Math.cos(V) * p,
          0.14 + Math.random() * 0.28,
          h + Math.sin(V) * p,
          0.24 + Math.random(),
          0.22,
          0.39,
        ).rotation.set(V * 0.32, V, 0.35);
      }
    }
    return {
      x: f,
      z: h,
      y: x,
      i: M,
      base: k,
      smoke: d,
      flame: K,
      glow: I,
    };
  });
  for (let f = 0; f < 760; f++) {
    let h = Math.random() * 210 - 102,
      x = Math.random() * 240 - 84;
    if (!isClearGroundOutsideMosque(h, x, 0.12)) continue;
    let M = groundHeightAt(h, x) + 0.081;
    addBox(
      i,
      [9011829, 3551018, 5392185, 12169120][f % 4],
      h,
      M,
      x,
      0.21,
      0.012,
      0.285,
    ).rotation.set(0.04, f, 0.05);
  }
  mergeStaticMeshes(i);
  let r = [new THREE.PointLight(16730898, 0, 17, 1.8), new THREE.PointLight(16725004, 0, 15, 1.8)];
  o.add(...r);
  let a = new THREE.BufferGeometry(),
    m = new THREE.BufferAttribute(new Float32Array(600 * 3), 3);
  a.setAttribute("position", m);
  let u = new THREE.Points(
    a,
    new THREE.PointsMaterial({
      size: 0.029,
      color: 14074275,
      transparent: !0,
      depthWrite: !1,
      opacity: 0.78,
    }),
  );
  ((u.frustumCulled = !1), o.add(u));
  let c = createGroup(o);
  for (let f = 0; f < 2; f++) {
    let h = n(c, Ls, 16721940, !0);
    (h.scale.set(3, 2.2, 1), (h.position.x = f ? 0.54 : -0.54));
  }
  function l(f) {
    let h = f.elapsed;
    for (let x of s) {
      if (
        ((x.distance = Math.hypot(x.x - f.x, x.z - f.z, x.y)),
        (x.base.visible = x.distance < 116),
        !x.base.visible)
      )
        continue;
      let M = h + x.i * 3.79,
        k = 1 + 0.115 * Math.sin(M * 16) + 0.085 * Math.sin(M * 31);
      (x.glow.scale.setScalar(k * 6.7),
        (x.glow.material.opacity = 0.45),
        x.smoke.forEach((d, K) => {
          let I = (M * 0.157 + K / 9) % 1,
            Z = 4.2 + 11 * I;
          (d.position.set(
            I * I * 7 + Math.sin(K * 2 + I * 6) * 0.73,
            1 + I * 14,
            Math.cos(K + I * 6) * I * 2,
          ),
            d.scale.setScalar(Z),
            (d.material.rotation = K + I * 1.4),
            (d.material.opacity = (1 - I) * 0.93));
        }),
        (x.flame.material.uniforms.clock.value = M),
        (x.flame.rotation.y = Math.atan2(f.eye.x - x.x, f.eye.z - x.z)));
    }
    (s.sort((x, M) => x.distance - M.distance),
      r.forEach((x, M) => {
        let k = s[M];
        (x.position.set(k.x, k.y + 1.25, k.z),
          (x.intensity =
            Math.max(0, 1 - k.distance / 44) *
            (85 + 14 * Math.sin(h * 14 + M) + 10 * Math.sin(h * 31))));
      }),
      c.position.set(63, 1.85, 75.38),
      (c.visible = Math.sin(h * 6) > 0.42));
    for (let x = 0; x < m.count; x++) {
      let M = f.x + ((x * 45.19 + h * 1.15) % 29) - 14.5,
        k = f.z + ((x * 3.847) % 31) - 15.5 + Math.sin(h + x);
      m.setXYZ(
        x,
        M,
        isInsideMosque(M, k) ? -1 : 10 - ((x * 21.07 + h * (0.64 + 0.3 * Math.sin(x))) % 10),
        k,
      );
    }
    m.needsUpdate = !0;
  }
  return {
    update: l,
  };
}
var jI = 9071;
var wt = () => (jI = (Math.imul(1664525, jI) + 1013904223) >>> 0) / 4294967296;
var Pr = (o, e) => isInsideMosque(o, e) || (Math.abs(o + 7) < 24 && e > 95 && e < 145);
function OI(o) {
  return createCanvasTexture(256, 256, (e, t, i) => {
    let n = 31 + o * 7,
      s = () => (n = (Math.imul(1664525, n) + 1013904223) >>> 0) / 4294967296;
    for (let r = 0; r < 46; r++) {
      let a = 128 + (s() - 0.5) * 150 * s(),
        m = 128 + (s() - 0.5) * 150 * s(),
        u = 4 + s() * 30 * (1 - Math.hypot(a - 128, m - 128) / 140);
      ((e.fillStyle = `rgba(${o ? 96 : 150},${o ? 12 : 14},${o ? 10 : 12},${0.45 + s() * 0.4})`),
        e.beginPath(),
        e.arc(a, m, Math.max(1, u), 0, 6.283),
        e.fill());
    }
    for (let r = 0; r < 70; r++) {
      let a = s() * 6.283,
        m = 60 + s() * 62,
        u = 128 + Math.cos(a) * m,
        c = 128 + Math.sin(a) * m;
      ((e.fillStyle = `rgba(130,12,12,${0.4 + s() * 0.5})`),
        e.beginPath(),
        e.arc(u, c, 0.8 + s() * 3.2, 0, 6.283),
        e.fill());
    }
  });
}
function eV() {
  return createCanvasTexture(128, 512, (o, e, t) => {
    let i = 77,
      n = () => (i = (Math.imul(1664525, i) + 1013904223) >>> 0) / 4294967296;
    for (let s = 0; s < t; s += 2) {
      let r = 1 - s / t,
        a = 64 + Math.sin(s * 0.03) * 14;
      for (let m = 0; m < 3; m++)
        ((o.fillStyle = `rgba(110,12,11,${(0.12 + 0.3 * n()) * r})`),
          o.fillRect(a - 18 + m * 12 + n() * 6, s, 5 + n() * 8, 3));
    }
  });
}
function SI(o) {
  let e = createGroup(o),
    t = createGroup(o),
    i = [13351060, 10129280, 7169371, 9063479, 4143412, 11774096],
    n = createMaterial(16777215, {
      map: OI(1),
      transparent: !0,
      depthWrite: !1,
      polygonOffset: !0,
      polygonOffsetFactor: -2,
      roughness: 0.35,
    }),
    s = createMaterial(16777215, {
      map: OI(0),
      transparent: !0,
      depthWrite: !1,
      polygonOffset: !0,
      polygonOffsetFactor: -2,
      roughness: 0.2,
    }),
    r = createMaterial(16777215, {
      map: eV(),
      transparent: !0,
      depthWrite: !1,
      polygonOffset: !0,
      polygonOffsetFactor: -2,
      roughness: 0.3,
    }),
    a = (_, R) => groundHeightAt(_, R);
  function m(_, R, y, w) {
    let j = a(_, R),
      S = createGroup(e, _, j, R, w),
      Y = 8 + Math.floor(y * 6);
    for (let N = 0; N < Y; N++) {
      let T = wt() * 6.283,
        Q = Math.sqrt(wt()) * y,
        G = 0.12 + wt() * 0.32 * y;
      addSphere(
        S,
        i[Math.floor(wt() * i.length)],
        Math.cos(T) * Q,
        G * 0.35 * (1.2 - Q / y),
        Math.sin(T) * Q,
        G * 1.3,
        G * (0.5 + wt() * 0.5),
        G,
        1,
      ).rotation.set(wt() * 3, wt() * 3, wt() * 3);
    }
    for (let N = 0; N < 1 + y; N++)
      addBox(
        S,
        i[N % 2 ? 1 : 5],
        (wt() - 0.5) * y,
        0.2 + wt() * 0.2,
        (wt() - 0.5) * y,
        0.9 + wt() * y,
        0.14,
        0.6 + wt() * 0.5,
      ).rotation.set((wt() - 0.5) * 0.9, wt() * 3, (wt() - 0.5) * 0.7);
    for (let N = 0; N < 3; N++) {
      let T = (wt() - 0.5) * y,
        Q = (wt() - 0.5) * y;
      addBeam(
        S,
        5977124,
        [T, 0.1, Q],
        [T + (wt() - 0.5) * 0.9, 0.6 + wt() * 0.8, Q + (wt() - 0.5) * 0.9],
        0.014,
        0.014,
        5,
      );
    }
  }
  for (let _ of colliders) {
    if (_.h < 6 || Math.min(_.w, _.d) < 3 || Pr(_.x, _.z)) continue;
    let R = [
      [1, 0, _.w, _.d],
      [-1, 0, _.w, _.d],
      [0, 1, _.d, _.w],
      [0, -1, _.d, _.w],
    ];
    for (let [y, w, j, S] of R) {
      let Y = Math.min(4, Math.floor(S / 7));
      for (let N = 0; N < Y; N++) {
        if (wt() < 0.3) continue;
        let T = (wt() * 2 - 1) * S * 0.9,
          Q = j + 0.6 + wt() * 0.9,
          G = _.x + y * Q + (w ? T : 0),
          B = _.z + w * Q + (y ? T : 0);
        !isClearGroundOutsideMosque(G, B, 0.3) || Pr(G, B) || m(G, B, 0.8 + wt() * 1.4, wt() * 6);
      }
    }
  }
  let u = createMaterial(1906967, {
      roughness: 0.95,
    }),
    c = createMaterial(6041632, {
      roughness: 0.9,
    }),
    l = createMaterial(789259, {
      roughness: 1,
    });
  function f(_, R, y, w) {
    let j = a(_, R),
      S = createGroup(t, _, j, R, y),
      Y = createGroup(S, 0, w ? 0.9 : 0.05, 0);
    (w && (Y.rotation.x = (Math.PI / 2) * 0.96),
      addBox(Y, u, 0, 0.55, 0, 4.2, 0.62, 1.75),
      addBox(Y, c, 0.2, 0.88, 0, 2.3, 0.08, 1.6),
      addBox(Y, l, -0.2, 1.12, 0, 2, 0.52, 1.52));
    for (let N of [-1.35, 1.3])
      for (let T of [-0.8, 0.8])
        addCylinder(Y, 2433568, N, 0.3, T, 0.27, 0.27, 0.18, 10).rotation.x = Math.PI / 2;
    ((addBox(Y, c, 1.95, 0.5, 0, 0.3, 0.36, 1.6).rotation.z = 0.4),
      w || (S.rotation.z = (wt() - 0.5) * 0.08));
  }
  let h = createMaterial(11644065),
    x = createMaterial(15843866, {
      emissive: 3154432,
    }),
    M = createMaterial(9206360, {
      roughness: 0.97,
    });
  function k(_, R, y) {
    let w = a(_, R),
      j = createGroup(t, _, w, R, y);
    for (let Y = -1; Y <= 1; Y++) {
      let N = createGroup(j, Y * 2.1, 0, (wt() - 0.5) * 0.4, (wt() - 0.5) * 0.25);
      (addBox(N, h, 0, 0.25, 0, 2, 0.5, 0.62),
        addBox(N, h, 0, 0.68, 0, 2, 0.38, 0.3),
        addBox(N, 11545122, -0.5, 0.6, 0.16, 0.45, 0.18, 0.01),
        addBox(N, 11545122, 0.5, 0.6, 0.16, 0.45, 0.18, 0.01));
    }
    for (let Y = 0; Y < 7; Y++) addSphere(j, M, -3.2 + Y * 0.5, 0.16, 0.9, 0.3, 0.15, 0.2);
    for (let Y = 0; Y < 5; Y++) addSphere(j, M, -3 + Y * 0.5, 0.42, 0.9, 0.29, 0.14, 0.2);
    for (let Y of [-4, 4]) addCylinder(j, 3815992, Y, 0.55, -0.6, 0.03, 0.04, 1.1);
    let S = addBox(j, x, 0, 0.95, -0.6, 8, 0.05, 0.01);
    ((S.rotation.z = 0.02),
      (S.castShadow = !1),
      ct(j, "QUARANTINE \xB7 NO ENTRY", 0, 1.45, 0.36, 2.6, 0.42, "#8e1712", "#fff3e0"));
  }
  let d = [];
  (VEHICLE_ROADS.forEach((_, R) => {
    if (d.length >= 11) return;
    let [y, w, j, S, Y] = _,
      N = Math.hypot(j - y, S - w);
    if (N < 30) return;
    let T = 0.25 + wt() * 0.5,
      Q = (j - y) / N,
      G = (S - w) / N,
      B = wt() < 0.5 ? -1 : 1,
      ee = y + (j - y) * T - G * B * (Y / 2 - 1.3),
      D = w + (S - w) * T + Q * B * (Y / 2 - 1.3);
    Pr(ee, D) || d.push([ee, D, Math.atan2(Q, G), R]);
  }),
    d.forEach(([_, R, y, w], j) => {
      j % 3 === 2 ? k(_, R, y + Math.PI / 2) : f(_, R, y + (wt() - 0.5) * 0.6, j % 4 === 1);
    }));
  for (let _ = 0, R = 0; _ < 6 && R < 200; R++) {
    let y = wt() * 190 - 95,
      w = wt() * 220 - 80;
    if (!isClearGroundOutsideMosque(y, w, 1.5) || Pr(y, w)) continue;
    let j = a(y, w),
      S = wt() * 6.28;
    (addBeam(
      t,
      2504259,
      [y, j + 0.12, w],
      [y + Math.cos(S) * 5.2, j + 0.25, w + Math.sin(S) * 5.2],
      0.06,
      0.1,
      8,
    ),
      addBox(t, 2504259, y + Math.cos(S) * 5.4, j + 0.22, w + Math.sin(S) * 5.4, 0.5, 0.2, 0.5),
      _++);
  }
  for (let _ = 0, R = 0; _ < 70 && R < 600; R++) {
    let y = wt() * 200 - 98,
      w = wt() * 230 - 82;
    if (!isClearGroundOutsideMosque(y, w, 0.4) || Pr(y, w)) continue;
    let j = a(y, w) + 0.09,
      S = addGroundPlane(e, n, y, j, w, 1.2 + wt() * 2.2, 1.2 + wt() * 2.2, wt() * 6.28);
    if (((S.receiveShadow = !0), _ % 3 === 0)) {
      let Y = wt() * 6.28;
      addGroundPlane(e, r, y + Math.sin(Y) * 2.6, j + 0.002, w + Math.cos(Y) * 2.6, 0.9, 5, Y);
    }
    _++;
  }
  (mergeStaticMeshes(e), mergeStaticMeshes(t));
  let K = Array.from(
      {
        length: 36,
      },
      () => {
        let _ = addGroundPlane(o, s, 0, -50, 0, 1, 1);
        return ((_.visible = !1), (_.castShadow = !1), _);
      },
    ),
    I = 0;
  function Z(_, R) {
    if (Pr(_, R)) return;
    let y = K[I++ % K.length],
      w = 1.1 + Math.random() * 1.3;
    (y.position.set(_, groundHeightAt(_, R) + 0.1, R),
      (y.rotation.y = Math.random() * 6.28),
      y.scale.set(w, w * (0.7 + Math.random() * 0.6), 1),
      (y.visible = !0));
  }
  let V = new THREE.Sprite(
    new THREE.SpriteMaterial({
      map: createCanvasTexture(256, 256, (_) => {
        let R = _.createRadialGradient(128, 128, 0, 128, 128, 128);
        (R.addColorStop(0, "rgba(255,120,90,1)"),
          R.addColorStop(0.2, "rgba(220,60,40,1)"),
          R.addColorStop(0.24, "rgba(160,30,24,.55)"),
          R.addColorStop(0.5, "rgba(120,16,12,.16)"),
          R.addColorStop(1, "rgba(80,0,0,0)"),
          (_.fillStyle = R),
          _.fillRect(0, 0, 256, 256));
        for (let y = 0; y < 14; y++)
          ((_.fillStyle = "rgba(90,20,14,.28)"),
            _.beginPath(),
            _.arc(
              100 + Math.sin(y * 2.3) * 20,
              108 + Math.cos(y * 1.7) * 18,
              3 + (y % 5) * 2,
              0,
              6.283,
            ),
            _.fill());
      }),
      fog: !1,
      depthWrite: !1,
      transparent: !0,
      blending: THREE.AdditiveBlending,
    }),
  );
  (V.scale.setScalar(120), o.add(V));
  let p = new THREE.Vector3(-73, 71, 53).normalize().multiplyScalar(420);
  function v(_) {
    ((V.visible = sharedUniforms.night.value > 0.5 || sharedUniforms.dusk.value > 0.5),
      V.position.set(_.eye.x + p.x, _.eye.y + p.y, _.eye.z + p.z),
      (V.material.opacity = sharedUniforms.night.value ? 1 : 0.45),
      (o.parent.userData.fear = Math.min(1, Math.max(0, (55 - _.health) / 45) + _.hurt * 1.4)));
  }
  return {
    update: v,
    splatter: Z,
  };
}
var Gf = (o, e = 2) =>
  createMaterial(o, {
    emissive: o,
    emissiveIntensity: e,
  });
var Zm = Gf(16733200, 5);
var bf = Gf(16718087, 4);
var UI = Gf(16758597, 5);
var Im = 4082256;
var sn = 1448480;
var jh = 2304045;
var ns;
function Br(o, e, t, i, n = 14, s = !1) {
  let r = [],
    a = [],
    m = [],
    [u, c, l, f] = i,
    h = t[0][0],
    x = t.at(-1)[0] - h;
  for (let [k, [d, K, I, Z = 0]] of t.entries()) {
    let V = (d - h) / x;
    for (let p = 0; p <= n; p++) {
      let v = (p / n - 0.5) * Math.PI * 2,
        _ = Math.sin(v),
        R = Math.cos(v),
        y = K * _,
        w = Z - I * R;
      if (s && R > 0) {
        let Y = Math.exp(-_ * _ * 39 - 72 * (V - 0.46) ** 2),
          N = Math.exp(-((Math.abs(_) - 0.42) ** 2) * 52 - 340 * (V - 0.605) ** 2);
        w += 0.013 * N - 0.036 * Y;
      }
      let S = R > 0 ? 0.5 + 0.49 * _ : 0.94 + 0.03 * R;
      if ((r.push(y, d, w), a.push(u + l * S, 1 - (c + f * (1 - V))), p && k)) {
        let Y = k * (n + 1) + p;
        m.push(Y - n - 2, Y - 1, Y, Y - n - 2, Y, Y - n - 1);
      }
    }
  }
  let M = new THREE.BufferGeometry();
  return (
    M.setAttribute("position", new THREE.Float32BufferAttribute(r, 3)),
    M.setAttribute("uv", new THREE.Float32BufferAttribute(a, 2)),
    M.setIndex(m),
    M.computeVertexNormals(),
    addMesh(o, M, e)
  );
}
var Tf = new Map();
function tV(o) {
  !ns &&
    typeof Image < "u" &&
    ((ns = new THREE.TextureLoader().load(_I)),
    (ns.colorSpace = THREE.SRGBColorSpace),
    (ns.anisotropy = 8));
  let e = new THREE.Group();
  function t(h, x, ...M) {
    let k = createGroup(h, ...M);
    return ((k.name = x), k);
  }
  let i = t(e, "torso", 0, 0.91, 0),
    n = t(i, "skull", 0, 0.68, -0.079),
    s = o === 1 || o === 4,
    r = o === 1 || o === 2,
    a = createMaterial(16447726, {
      map: ns,
      roughness: 0.81,
    }),
    m = createMaterial([14347232, 11515837, 15185827, 12033159, 8490134][o], {
      map: ns,
    }),
    u = s ? 9731184 : 8615521,
    c = o % 2 ? 3684153 : 2698803,
    l = r ? 0.505 : 0.005;
  if (
    (Br(
      i,
      m,
      [
        [-0.068, 0.174, 0.119],
        [0.038, 0.178, 0.128],
        [0.075, 0.187, 0.12],
        [0.11, 0.169, 0.114],
        [0.15, 0.174, 0.127],
        [0.24, 0.17, 0.115],
        [0.34, 0.198, 0.14],
        [0.424, 0.222, 0.15],
        [0.495, 0.24, 0.119],
        [0.524, 0.212, 0.103],
        [0.585, 0.097, 0.08],
        [0.59, 0.058, 0.067],
      ],
      [l, 0.504, 0.489, 0.49],
      24,
    ),
    (addCylinder(i, u, 0, 0.61, -0.031, 0.082, 0.093, 0.163, 12).rotation.x = -0.29),
    o === 4)
  ) {
    for (let h of [-1, 1])
      addBox(i, sn, 0.133 * h, 0.389, 0, 0.067, 0.374, 0.268).rotation.z = -h * 0.21;
    for (let h = -1; h < 2; h++) addBox(i, 4999230, h * 0.122, 0.21, -0.124, 0.107, 0.142, 0.051);
  }
  Br(
    n,
    a,
    [
      [-0.106, 0.031, 0.038, -0.064],
      [-0.086, 0.064, 0.063, -0.045],
      [-0.048, 0.088, 0.093, -0.026],
      [-0.013, 0.099, 0.111, -0.008],
      [0.029, 0.11, 0.123],
      [0.053, 0.112, 0.119],
      [0.072, 0.111, 0.114],
      [0.09, 0.115, 0.126],
      [0.115, 0.118, 0.127],
      [0.145, 0.108, 0.116],
      [0.17, 0.094, 0.097],
      [0.191, 0.063, 0.078],
      [0.208, 0.006, 0.007],
    ],
    [s ? 0.579 : 0.113, 0.006, s ? 0.348 : 0.307, 0.482],
    32,
    !0,
  );
  let f = 2170138;
  if (!s) {
    (addSphere(n, f, 0, 0.151, 0.025, 0.132, 0.095, 0.146, 1),
      addSphere(n, f, 0, 0.065, 0.082, 0.119, 0.139, 0.085, 1));
    for (let h = 0; h < 22; h++) {
      let x = h * 2.4;
      addBeam(
        n,
        f,
        [Math.sin(x) * 0.087, 0.196, 0.078 * Math.cos(x)],
        [Math.sin(x + 0.19) * 0.145, 0.132 + 0.062 * Math.sin(h * 7), Math.cos(x) * 0.153],
        0.043,
        0.003,
        5,
      );
    }
  }
  for (let h of [-1, 1])
    (addSphere(n, u, h * 0.111, 0.035, -0.005, 0.022, 0.045, 0.027),
      addSphere(n, o === 3 ? bf : Zm, h * (s ? 0.048 : 0.041), 0.082, -0.106, 0.011, 0.006, 0.009));
  (mergeStaticMeshes(n), Ct(e, 0, 0, 1.72, 1.33, 0.04));
  for (let h of [-1, 1]) {
    let x = t(e, "hip" + h, h * 0.095, 0.91, 0),
      M = t(x, "knee" + h, 0, -0.432, 0),
      k = createMaterial(c, {
        map: ns,
      });
    (Br(
      x,
      k,
      [
        [-0.466, 0.073, 0.08],
        [-0.42, 0.083, 0.092],
        [-0.38, 0.082, 0.079],
        [-0.34, 0.077, 0.088],
        [-0.24, 0.092, 0.098],
        [-0.14, 0.105, 0.112],
        [0.018, 0.11, 0.125],
        [0.045, 0.088, 0.091],
      ],
      [0.514, 0.634, 0.097, 0.338],
    ),
      Br(
        M,
        k,
        [
          [-0.4, 0.052, 0.071],
          [-0.345, 0.068, 0.069],
          [-0.319, 0.06, 0.074],
          [-0.292, 0.072, 0.082],
          [-0.191, 0.078, 0.085, 0.018],
          [-0.122, 0.08, 0.089, 0.018],
          [-0.059, 0.073, 0.08],
          [0.025, 0.08, 0.083],
        ],
        [0.82, 0.614, 0.146, 0.337],
      ),
      addSphere(M, sn, 0, -0.37, -0.044, 0.073, 0.074, 0.156, 1),
      addBox(M, 3749424, 0, -0.423, -0.05, 0.137, 0.029, 0.278));
    for (let Z = 0; Z < 4; Z++)
      addBox(M, 6512209, 0, -0.321, -0.077 - Z * 0.018, 0.069, 0.011, 0.009);
    mergeStaticMeshes(M);
    let d = t(i, "shoulder" + h, h * 0.218, 0.486, 0),
      K = t(d, "arm" + h, 0, -0.313, 0);
    Br(
      d,
      m,
      [
        [-0.326, 0.061, 0.063],
        [-0.255, 0.078, 0.084],
        [-0.225, 0.074, 0.078],
        [-0.208, 0.083, 0.088],
        [-0.15, 0.076, 0.077],
        [-0.047, 0.091, 0.096],
        [0.023, 0.088, 0.094],
        [0.069, 0.064, 0.069],
        [0.077, 0.009, 0.014],
      ],
      [l + 0.016, 0.569, 0.117, 0.334],
    );
    let I = createMaterial(s ? 15193802 : 12501417, {
      map: ns,
    });
    (Br(
      K,
      I,
      [
        [-0.27, 0.038, 0.038],
        [-0.214, 0.043, 0.042],
        [-0.123, 0.056, 0.059],
        [-0.056, 0.065, 0.066],
        [0.026, 0.057, 0.056],
      ],
      [0.645, 0.032, 0.161, 0.068],
    ),
      addSphere(K, u, 0, -0.297, 0, 0.057, 0.084, 0.037, 1));
    for (let Z = -2; Z <= 2; Z++) {
      let V = -0.43 + 0.01 * Z * Z;
      (addBeam(K, u, [Z * 0.018, -0.317, 0], [Z * 0.03, V + 0.031, -0.017], 0.014, 0.011, 6),
        addBeam(K, u, [Z * 0.03, V + 0.031, -0.017], [Z * 0.03, V, -0.043], 0.012, 0.005, 5));
    }
    mergeStaticMeshes(K);
  }
  return e;
}
function iV(o) {
  Tf.has(o) || Tf.set(o, tV(o));
  let e = Tf.get(o).clone(),
    t = (a) => e.getObjectByName(a),
    i = t("torso"),
    n = t("skull"),
    s = [-1, 1].map((a) => ({
      side: a,
      hip: t("hip" + a),
      knee: t("knee" + a),
      shoulder: t("shoulder" + a),
      arm: t("arm" + a),
    }));
  function r(a, m = 0) {
    let u = a.stride,
      c = Math.sin(u),
      l = a.flash * 2.5,
      f = a.charge ? Math.sin(a.charge * 5) : Math.max(0, a.wind) * 3.2,
      h = 0.875 + 0.064 * Math.abs(c) - 0.12 * f;
    (e.position.set(a.x, 0.046 + a.ground + m * 0.12, a.z),
      e.rotation.set(m * 1.53, a.yaw, m * 0.21, "YXZ"),
      e.scale.setScalar(a.scale),
      (i.position.y = h),
      i.rotation.set(
        -0.29 - 0.28 * f + l + 0.049 * Math.cos(u * 2),
        0.21 * c,
        0.093 * Math.cos(u) + 0.07 * Math.sin(a.id),
      ),
      n.rotation.set(0.22 + 0.085 * Math.sin(u * 2), -0.186 * c, 0.17 * Math.sin(u * 0.47 + a.id)));
    for (let { side: x, hip: M, knee: k, shoulder: d, arm: K } of s)
      ((M.position.y = h + 0.015),
        (M.rotation.x = 0.26 + x * 0.73 * c - m * 0.16),
        (k.rotation.x = -0.27 - 1.02 * Math.max(0, x * Math.cos(u))),
        d.rotation.set(
          0.76 - x * 0.79 * c + f * 0.72 + Math.sin(a.id + x) * 0.33,
          0,
          x * (0.19 + 0.19 * f),
        ),
        (K.rotation.x = 0.68 + x * 0.28 * Math.sin(u + 0.8) + (a.fast ? 0.32 : 0) - 0.46 * f));
  }
  return {
    root: e,
    pose: r,
  };
}
function nV(o, e) {
  let t = createGroup(o),
    i = e === 0,
    n = e === 2,
    s = n ? 6702641 : Im,
    r = i ? 0.27 : n ? 0.76 : 0.62;
  (addBox(t, sn, 0, -0.035, 0, 0.084, 0.122, 0.29),
    addBox(t, s, 0, 0.026, 0, 0.088, 0.071, 0.3),
    (addBox(t, jh, 0, -0.119, 0.065, 0.079, 0.163, 0.112).rotation.x = -0.27),
    addBox(t, sn, 0, 0.065, 0, 0.065, 0.014, 0.28));
  for (let a = 0; a < 9; a++) addBox(t, Im, 0, 0.077, 0.121 - a * 0.029, 0.073, 0.011, 0.016);
  for (let a of [-1, 1]) {
    (addBox(t, sn, a * 0.033, 0.09, 0.114, 0.016, 0.043, 0.027),
      addBox(t, Zm, a * 0.033, 0.097, 0.129, 0.007, 0.007, 0.004),
      addBox(t, Im, a * 0.042, 0.012, 0.066, 0.009, 0.02, 0.075));
    for (let m = 0; m < 6; m++)
      addBox(t, sn, a * 0.044, 0.041, 0.13 - m * 0.01, 0.004, 0.036, 0.005);
  }
  if (
    (addBox(t, sn, 0, 0.087, -0.123, 0.012, 0.031, 0.014),
    addBox(t, Zm, 0, 0.094, -0.114, 0.008, 0.01, 0.004),
    !i)
  )
    if (
      (addBox(t, sn, 0, -0.038, 0.254, 0.082, 0.092, 0.265),
      addBox(t, jh, 0, -0.08, 0.338, 0.1, 0.2, 0.13),
      addBeam(t, Im, [0, 0.018, -0.132], [0, 0.018, -r], 0.021, 0.021),
      addBeam(t, sn, [0, 0.018, -r], [0, 0.018, -r - 0.074], 0.031),
      addBox(t, sn, 0, 0.067, -r + 0.08, 0.017, 0.091, 0.024),
      n)
    ) {
      addBeam(t, sn, [0, -0.027, -0.126], [0, -0.027, -0.704], 0.019);
      for (let a = 0; a < 12; a++)
        addBox(t, a % 2 ? s : 8934964, 0, -0.026, -0.264 - a * 0.019, 0.084, 0.069, 0.018);
    } else {
      addBox(t, sn, 0, -0.144, -0.083, 0.063, 0.218, 0.098).rotation.x = 0.2;
      for (let a = 0; a < 10; a++) addBox(t, jh, 0, 0.004, -0.161 - a * 0.032, 0.094, 0.11, 0.026);
      for (let a of [-1, 1]) addBox(t, sn, a * 0.042, 0.112, 0.008, 0.012, 0.078, 0.081);
      (addBox(t, Im, 0, 0.154, 0.008, 0.094, 0.014, 0.081),
        addSphere(t, bf, 0, 0.117, 0.01, 0.005));
    }
  for (let a of [-1, 1]) {
    let m = a > 0 && !i ? -0.34 : 0.056,
      u = a > 0 && !i ? -0.072 : -0.129;
    (addBeam(t, 3753021, [a * 0.16, -0.28, 0.34], [a * 0.054, u, m], 0.084, 0.058),
      addSphere(t, jh, a * 0.043, u, m, 0.063, 0.065, 0.101, 1));
    for (let c = -1; c <= 2; c++)
      addSphere(t, sn, a * 0.059, u + 0.028, m + c * 0.032, 0.031, 0.038, 0.018, 1);
  }
  return (mergeStaticMeshes(t), t);
}
export function YI() {
  let o = createGroup(campusScene),
    e = createGroup(o),
    t = createGroup(e),
    i = vI(o),
    n = SI(o),
    s = WEAPONS.map((j, S) => nV(t, S)),
    r = new THREE.SpotLight(14940927, 64, 36, 0.48, 0.75, 1.55);
  o.add(r, r.target);
  let a = new THREE.PointLight(16742961, 0, 9),
    m = new THREE.PointLight(16732948, 0, 16);
  o.add(a, m);
  let u = new THREE.PointLight(12050431, 0.62, 1.85);
  (e.add(u), u.position.set(0.28, 0.36, -0.38));
  let c = createGroup(e);
  for (let j of [-1, 1]) {
    let S = [j * 0.211, -0.04, 0],
      Y = [j * 0.16 - 0.13, -0.31, -0.079];
    (addBeam(c, 11890215, S, Y, 0.101, 0.083),
      addSphere(c, 11890215, ...S, 0.105, 0.1, 0.107),
      addSphere(c, 3753021, ...Y, 0.085, 0.082, 0.091));
  }
  mergeStaticMeshes(c);
  let l = createGroup(t);
  for (let j = 0; j < 7; j++)
    addSphere(l, j % 2 ? Zm : UI, 0, 0, 0, 0.023, 0.025, 0.158, 2).rotation.set(
      Math.sin(j) * 0.61,
      Math.cos(j) * 0.71,
      0,
    );
  mergeStaticMeshes(l);
  let f = [],
    h = [],
    x = [],
    M = [],
    k = [];
  function d(j, S, Y) {
    let N = new THREE.Sprite(
      new THREE.SpriteMaterial({
        map: Ls,
        color: Y,
        transparent: !0,
        opacity: 0.78,
        blending: THREE.AdditiveBlending,
        depthWrite: !1,
      }),
    );
    return (N.scale.setScalar(S), j.add(N), N);
  }
  for (let j = 0; j < 4; j++) {
    let S = createGroup(o),
      Y = new THREE.PointLight(16720140, 16, 12);
    (j < 2 && S.add(Y), addCylinder(S, bf, 0, 0.18, 0, 0.04, 0.05, 0.34));
    let N = d(S, 5, 16722712);
    ((N.position.y = 0.4),
      addGroundPlane(
        S,
        new THREE.MeshBasicMaterial({
          map: Ls,
          color: 16720917,
          transparent: !0,
          blending: THREE.AdditiveBlending,
          depthWrite: !1,
        }),
        0,
        0.09,
        0,
        7,
        7,
      ),
      M.push({
        obj: S,
        light: Y,
        halo: N,
      }));
  }
  let K = new THREE.BufferGeometry(),
    I = new THREE.BufferAttribute(new Float32Array(468), 3);
  K.setAttribute("position", I);
  let Z = new THREE.Points(
    K,
    new THREE.PointsMaterial({
      color: 16738337,
      transparent: !0,
      size: 0.036,
      depthWrite: !1,
      blending: THREE.AdditiveBlending,
    }),
  );
  ((Z.frustumCulled = !1), o.add(Z));
  let V = createGroup(o),
    p = d(V, 12, 16745256),
    v = Array.from(
      {
        length: 32,
      },
      (j, S) => {
        let Y = d(V, 1, 16742677);
        Y.material.blending = THREE.NormalBlending;
        let N = S * 2.4,
          T = 0.3 + Math.random() * 1.9;
        return (Y.position.set(Math.sin(N) * T, Math.random() * 2.5 - 0.4, Math.cos(N) * T), Y);
      },
    ),
    _ = 0;
  function R(j) {
    for (let S of f) ((S.owner = null), (S.root.visible = !1));
    ((h.length = 0),
      (_ = 0),
      x.forEach((S) => (S.life = 0)),
      M.forEach(({ obj: S }, Y) => {
        let N = j.yaw + (Y % 2 ? 1 : -1) * (Y < 2 ? 0.52 : 2.44),
          [T, Q] = cs(
            j.x - Math.sin(N) * 13,
            j.z - Math.cos(N) * 13,
            0.62,
            isClearGroundOutsideMosque,
          );
        S.position.set(T, 0.05 + groundHeightAt(T, Q), Q);
      }));
  }
  function y(j, S) {
    if (j === "kill") {
      let Y = f.find((N) => N.owner === S);
      (Y &&
        h.push({
          p: Y,
          e: S,
          time: 0,
        }),
        n.splatter(S.x, S.z));
    }
    if (
      (j === "blast" &&
        ((_ = 0.85),
        m.position.set(S.x, groundHeightAt(S.x, S.z) + 1, S.z),
        V.position.copy(m.position)),
      !!["blast", "kill", "impact"].includes(j))
    )
      for (let Y = 0; Y < (j === "blast" ? 32 : 7); Y++) {
        let N = x.find((Q) => Q.life <= 0);
        N ||
          ((N = {
            obj: addSphere(o, UI, 0, 0, 0, 0.025, 0.025, 0.065, 2),
          }),
          x.push(N));
        let T = j === "blast" ? 19 : 5;
        (N.obj.position.set(S.x, groundHeightAt(S.x, S.z) + 1.35, S.z),
          (N.life = T * 0.031),
          (N.v = new THREE.Vector3(
            (Math.random() - 0.5) * T,
            Math.random() * T * 0.6,
            (Math.random() - 0.5) * T,
          )));
      }
  }
  function w(j, S, Y) {
    (i.update(j, S),
      n.update(j),
      (r.intensity = sharedUniforms.night.value ? 78 : sharedUniforms.grey.value ? 13 : 3));
    let N = 1 / 0;
    for (let D of j.enemies) N = Math.min(N, Math.hypot(D.x - j.x, D.z - j.z));
    (N < 10 &&
      Math.sin(j.elapsed * 37 + Math.sin(j.elapsed * 11) * 4) > 0.55 + N * 0.05 &&
      (r.intensity *= 0.08),
      (e.visible = Y === 1 || j.mode === 0),
      (c.visible = Y === 0),
      (u.intensity = sharedUniforms.night.value ? 1.25 : 0.78));
    for (let D of j.enemies) {
      let xe = f.find((U) => U.owner === D);
      if (!xe) {
        let U = D.brute ? 4 : D.fast ? 3 : D.id % 3;
        ((xe = f.find((X) => !X.owner && X.type === U)),
          xe ||
            ((xe = {
              ...iV(U),
              type: U,
            }),
            f.push(xe),
            o.add(xe.root)),
          (xe.root.visible = !0),
          (xe.owner = D));
      }
      xe.pose(D);
    }
    for (let D of f)
      D.owner &&
        !j.enemies.includes(D.owner) &&
        !h.some((xe) => xe.p === D) &&
        ((D.owner = null), (D.root.visible = !1));
    for (let D of [...h])
      ((D.time += S),
        D.p.pose(D.e, Math.min(1, D.time * 2.7)),
        D.time > 0.85 && ((D.p.root.visible = !1), (D.p.owner = null), h.splice(h.indexOf(D), 1)));
    for (let D of x)
      ((D.obj.visible = (D.life -= S) > 0),
        D.obj.visible && ((D.v.y -= 14 * S), D.obj.position.addScaledVector(D.v, S)));
    for (; k.length < j.bombs.length;) k.push(addSphere(o, Zm, 0, 0, 0, 0.098, 0.128, 0.098, 1));
    (k.forEach((D, xe) => {
      let U = j.bombs[xe];
      ((D.visible = !!U), U && D.position.set(U.x, U.y, U.z));
    }),
      (_ = Math.max(0, _ - S)));
    let T = 0.85 - _;
    ((m.intensity = 380 * Math.exp(-T * 9) * (_ > 0)),
      (V.visible = _ > 0),
      V.scale.setScalar(0.24 + Math.sqrt(T) * 1.56),
      (p.material.opacity = Math.max(0, 1 - T * 3.4)),
      _ &&
        v.forEach((D, xe) => {
          (D.scale.setScalar(3 + T * 3),
            (D.material.opacity = _),
            D.material.color
              .set(xe % 2 ? 16737032 : 16763730)
              .lerp(new THREE.Color(2566956), Math.min(1, T * T * 9 + xe * 0.009)));
        }),
      M.forEach(({ light: D, halo: xe }, U) => {
        ((D.intensity = 38 + 8 * Math.cos(j.elapsed * 23 + U)),
          (xe.material.opacity = D.intensity / 52));
      }));
    for (let D = 0; D < I.count; D++) {
      let xe = M[D % 4].obj.position,
        U = (j.elapsed * (0.82 + (D % 5) * 0.12) + D * 1.633) % 4.85;
      I.setXYZ(
        D,
        xe.x + U * (0.44 + 0.46 * Math.sin(D)) + Math.sin(U * 3 + D) * 0.16,
        xe.y + 0.37 + U,
        xe.z + U * Math.cos(D * 2) * 0.38,
      );
    }
    I.needsUpdate = !0;
    let Q = j.eye.y,
      G = j.pitch;
    (e.position.set(j.x, Q, j.z),
      e.rotation.set(G, j.yaw, 0, "YXZ"),
      r.position.set(0, 0.09, -1.53).applyQuaternion(e.quaternion).add(e.position),
      r.target.position.set(0, -0.42, -7).applyQuaternion(e.quaternion).add(e.position));
    let B = Math.sin((Math.PI * j.reload) / WEAPONS[j.weapon].reload),
      ee = Math.min(1, (innerWidth / innerHeight) * 1.36);
    (t.position.set(
      -0.185 * ee + 0.009 * Math.sin(j.steps * 1.31),
      -0.213 - 0.18 * B + 0.005 * Math.sin(j.elapsed * 2),
      -0.576 + j.recoil * 0.055,
    ),
      t.rotation.set(0.055 + j.recoil * 0.117 + 0.49 * B, -0.15 * ee, 0.71 * B),
      Y === 0 &&
        j.mode === 0 &&
        ((e.position.y = groundHeightAt(j.x, j.z) + 1.47),
        t.position.set(-0.13, -0.037 - 0.12 * B, -0.42 + j.recoil * 0.06),
        (t.rotation.y = -0.035)),
      s.forEach((D, xe) => (D.visible = xe === j.weapon)),
      (l.visible = j.recoil > 0.51),
      l.position.set(0, 0.02, [-0.276, -0.814, -0.954][j.weapon]),
      (a.intensity = l.visible ? 17 : 0),
      a.position.set(0, 0.13, -1.3).applyQuaternion(e.quaternion).add(e.position),
      Y === 0 && (a.position.y = groundHeightAt(j.x, j.z) + 1.52));
  }
  return {
    root: o,
    reset: R,
    effect: y,
    draw: w,
  };
}

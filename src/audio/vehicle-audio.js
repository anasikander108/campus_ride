/**
 * audio/vehicle-audio
 * Engine / vehicle audio synth.
 * Auto-split from the production bundle; identifiers marked in docs/NAMING.md were renamed from minified names.
 */
import { Gh, Rm, j5, tR } from "../render/sky-and-lighting.js";
export function O5(o, e) {
  let t = o.createGain();
  ((t.gain.value = 0), t.connect(e));
  let i = (Q) => {
      let G = o.createGain();
      return ((G.gain.value = Q), G);
    },
    n = (Q, G, B = 0.7) => {
      let ee = o.createBiquadFilter();
      return ((ee.type = Q), (ee.frequency.value = G), (ee.Q.value = B), ee);
    },
    s = (Q) =>
      fetch(Q)
        .then((G) => G.arrayBuffer())
        .then((G) => new Promise((B, ee) => o.decodeAudioData(G, B, ee))),
    r = o.createWaveShaper(),
    a = new Float32Array(1024);
  for (let Q = 0; Q < 1024; Q++) {
    let G = Q / 511.5 - 1;
    a[Q] = Math.tanh(G * 1.6) / Math.tanh(1.6);
  }
  r.curve = a;
  let m = i(1),
    u = n("lowpass", 2400, 0.5),
    c = n("peaking", 95, 0.9),
    l = i(0);
  ((c.gain.value = 3), m.connect(r).connect(u).connect(c).connect(l).connect(t));
  let f = tR.map(([Q, G, B, ee]) => {
      let D = i(0),
        xe = {
          g: D,
          ref: ee,
          src: null,
        };
      return (
        D.connect(m),
        s(Q)
          .then((U) => {
            let X = o.createBufferSource();
            ((X.buffer = U),
              (X.loop = !0),
              (X.loopStart = G),
              (X.loopEnd = B),
              X.connect(D),
              X.start(0, G + Math.random() * (B - G)),
              (xe.src = X));
          })
          .catch(() => {}),
        xe
      );
    }),
    h = null;
  s(j5)
    .then((Q) => (h = Q))
    .catch(() => {});
  let x = o.sampleRate * 2,
    M = o.createBuffer(1, x, o.sampleRate),
    k = M.getChannelData(0);
  for (let Q = 0; Q < x; Q++) k[Q] = Math.random() * 2 - 1;
  let d = () => {
      let Q = o.createBufferSource();
      return ((Q.buffer = M), (Q.loop = !0), Q.start(0, Math.random() * 1.5), Q);
    },
    K = n("lowpass", 480, 0.6),
    I = i(0);
  d().connect(K).connect(I).connect(t);
  let Z = n("bandpass", 1300, 0.5),
    V = i(0);
  d().connect(Z).connect(V).connect(t);
  function p() {
    let Q = o.currentTime,
      G = d(),
      B = n("bandpass", 700 + Math.random() * 900, 1.4),
      ee = i(0);
    (G.connect(B).connect(ee).connect(t),
      ee.gain.setValueAtTime(0, Q),
      ee.gain.linearRampToValueAtTime(0.16, Q + 0.003),
      ee.gain.exponentialRampToValueAtTime(1e-4, Q + 0.06),
      G.stop(Q + 0.1));
  }
  let v = 900,
    _ = 1,
    R = 0,
    y = 0,
    w = 0,
    j = 0,
    S = !1,
    Y = 9,
    N = 0;
  function T(Q, G, B, ee, D = !0) {
    let xe = o.currentTime;
    if (!B) {
      (t.gain.setTargetAtTime(0, xe, 0.12), (S = !1), (Y += ee), (v = 900), (_ = 1));
      return;
    }
    if (!S) {
      if (((S = !0), Y > 1.5 && h && D)) {
        let _e = o.createBufferSource();
        ((_e.buffer = h), _e.connect(t), _e.start(), (N = xe + 1.15), (v = 900));
      }
      Y = 0;
    }
    t.gain.setTargetAtTime(D ? 1 : 0, xe, 0.08);
    let U = ee > 0 ? (Q - R) / ee : 0;
    R = Q;
    let X = Math.max(G > 0 ? 1 : 0, Math.min(1, Math.max(0, U / 5)));
    for (y += (X - y) * Math.min(1, ee * (X > y ? 8 : 3.5)); _ < 5 && Q > Rm[_] + 0.4;)
      (_++, (w = 0.22));
    for (; _ > 1 && Q < Rm[_ - 1] - 0.8;) _--;
    let z = Rm[_] - Rm[_ - 1],
      re = Math.max(0, Math.min(1.08, (Q - Rm[_ - 1]) / z)),
      J = Q < 0.4 ? 900 + y * 1900 : 1800 + re * 4500 + y * 300;
    (w > 0 && ((w -= ee), (J *= 0.7)), (v += (J - v) * Math.min(1, ee * (J > v ? 4.5 : 6))));
    let b = [1 - Gh(v, 1150, 1900), Gh(v, 1150, 1900) * (1 - Gh(v, 2900, 3800)), Gh(v, 2900, 3800)];
    f.forEach((_e, oe) => {
      (_e.g.gain.setTargetAtTime(Math.sqrt(b[oe]), xe, 0.06),
        _e.src &&
          _e.src.playbackRate.setTargetAtTime(Math.max(0.6, Math.min(2.2, v / _e.ref)), xe, 0.04));
    });
    let ae = Math.min(1, v / 6500),
      ke = xe < N;
    (m.gain.setTargetAtTime(0.9 + 0.9 * y, xe, 0.05),
      u.frequency.setTargetAtTime(1300 + y * 3800 + ae * 3500, xe, 0.06),
      l.gain.setTargetAtTime(
        ke ? 0 : (0.9 + 0.45 * y) * (0.75 + 0.4 * ae) * (w > 0 ? 0.72 : 1) * 0.78,
        xe,
        ke ? 0.02 : 0.12,
      ),
      I.gain.setTargetAtTime(Math.min(0.06, Q * 0.0026), xe, 0.2),
      V.gain.setTargetAtTime(Math.min(0.035, Q * Q * 5e-5), xe, 0.2),
      y < 0.15 && v > 3400 && xe > j && Math.random() < ee * 6 && ((j = xe + 0.07), p()));
  }
  return {
    update: T,
  };
}

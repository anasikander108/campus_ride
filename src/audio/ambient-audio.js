/**
 * audio/ambient-audio
 * WebAudio ambience builder.
 * Auto-split from the production bundle; identifiers marked in docs/NAMING.md were renamed from minified names.
 */
export function WI(o, e) {
  let t = o.createGain(),
    i = o.createDynamicsCompressor();
  ((i.threshold.value = -12), (i.ratio.value = 5), t.connect(i).connect(e));
  let n = o.createBuffer(1, o.sampleRate * 3, o.sampleRate),
    s = n.getChannelData(0);
  for (let d = 0; d < s.length; d++) s[d] = Math.random() * 2 - 1;
  function r(d, K, I, Z, V, p = 0, v = 0, _ = 0, R = 0.006) {
    let y = o.currentTime + p,
      w = o.createGain(),
      j = o.createStereoPanner();
    j.pan.value = v;
    let S = d === "noise" ? o.createBufferSource() : o.createOscillator();
    if (
      (d === "noise"
        ? ((S.buffer = n), (S.loop = !0))
        : ((S.type = d),
          S.frequency.setValueAtTime(K, y),
          S.frequency.exponentialRampToValueAtTime(I, y + Z)),
      _)
    ) {
      let Y = o.createBiquadFilter();
      ((Y.type = d === "noise" ? "bandpass" : "lowpass"),
        Y.frequency.setValueAtTime(_, y),
        Y.frequency.exponentialRampToValueAtTime(_ * 0.43, y + Z),
        (Y.Q.value = d === "noise" ? 0.74 : 2),
        S.connect(Y).connect(w));
    } else S.connect(w);
    (w.gain.setValueAtTime(0, y),
      w.gain.linearRampToValueAtTime(V, y + R),
      w.gain.exponentialRampToValueAtTime(1e-4, y + Z),
      w.connect(j).connect(t),
      S.start(y, d === "noise" ? Math.random() * 2 : 0),
      S.stop(y + Z + 0.02));
  }
  let a = (d, K, I, Z = 0, V = 0, p = 0.003) => r("noise", 1, 1, K, I, Z, V, d, p);
  function m(d, K, I) {
    switch (d) {
      case "fire": {
        let Z = [1, 0.87, 1.6][K];
        (a(3300, 0.17 * Z, 1.3),
          a(670, 0.56 * Z, 1.9),
          a(1250, 0.65 * Z, 0.42, 0.095, -0.43),
          a(875, 0.85 * Z, 0.22, 0.19, 0.51),
          r("triangle", 172 / Z, 38, 0.38 * Z, 1.1),
          a(5230, 0.12, 0.28, 0.17, 0.51));
        break;
      }
      case "blast":
        (r("sine", 125, 22, 1.67, 1.55),
          a(1500, 0.98, 2.2),
          a(256, 2.74, 3.2, 0.04),
          a(3400, 1.7, 0.48, 0.23, 0.32));
        break;
      case "throw":
        (a(1800, 0.4, 0.43), a(6320, 0.1, 0.53, 0.12));
        break;
      case "impact":
      case "kill":
        (a(823, 0.23, 0.64), r("triangle", 116, 44, 0.18, 0.33));
        break;
      case "step":
        (a(310, 0.21, 0.51), a(2400, 0.16, 0.086, 0.03));
        break;
      case "lunge": {
        let Z = Math.sin(Math.atan2(I.x - K.x, I.z - K.z) - I.yaw),
          V = K.fast ? 187 : K.brute ? 78 : 123;
        for (let p of [V, V * 0.51, V * 1.026])
          r("sawtooth", p, p * 0.36, 0.72, 0.175, 0, Z, 1020, 0.08);
        a(1840, 0.68, 0.36, 0.02, Z, 0.08);
        for (let p = 0; p < 5; p++) a(572 - p * 47, 0.125, 0.37, p * 0.076, Z);
        break;
      }
      case "hurt":
        (r("sawtooth", 125, 31, 0.41, 0.47, 0, 0, 440), a(504, 0.39, 0.86));
        break;
      case "reload":
        (a(1600, 0.22, 0.47), a(4580, 0.15, 0.34, 0.15), a(1200, 0.27, 0.64, 0.64));
        break;
      case "equip":
        (a(2900, 0.18, 0.41), a(1570, 0.105, 0.61, 0.086));
        break;
      case "supply":
        (r("sine", 570, 590, 0.28, 0.16), r("sine", 870, 925, 0.39, 0.16, 0.08));
        break;
      case "lost":
      case "start":
        (r("sawtooth", 88, 29, 2.7, 0.51, 0, 0, 186, 0.12), a(231, 2.8, 0.6));
        break;
      case "won":
      case "clear":
        for (let [Z, V] of [110, 165, 220, 277, 330].entries())
          r("triangle", V, V, 2.7, 0.37, Z * 0.15, 0, 0, 0.065);
    }
  }
  function u(d) {
    let K = Math.random() * 1.6 - 0.8;
    if (d === 0) {
      let I = 700 + Math.random() * 350;
      for (let Z of [1, 1.013, 0.497])
        r("sawtooth", I * Z, I * Z * 0.42, 1.6 + Math.random() * 0.6, 0.05, 0, K, 2300, 0.12);
      a(2600, 1.4, 0.08, 0, K, 0.1);
    } else if (d === 1)
      for (let I = 0; I < 4; I++)
        (r("sine", 620, 790, 0.95, 0.045, I * 1.9, K, 0, 0.4),
          r("sine", 790, 620, 0.95, 0.045, I * 1.9 + 0.95, K, 0, 0.3));
    else if (d === 2)
      (r("triangle", 190, 52, 0.9, 0.32, 0, K, 900),
        a(2100, 0.5, 0.35, 0, K),
        a(5200, 1.3, 0.07, 0.05, K, 0.01),
        r("triangle", 140, 47, 0.7, 0.16, 0.32, K, 700));
    else
      for (let I = 0; I < 9; I++)
        a(
          2400 + Math.random() * 1500,
          0.18 + Math.random() * 0.2,
          0.11,
          I * 0.17 + Math.random() * 0.1,
          K * 1.2,
          0.06,
        );
  }
  let c = 0,
    l = 0,
    f = 0,
    h = 0,
    x = 6;
  function M(d) {
    if (
      (d.elapsed <= h && ((c = l = f = 0), (x = d.elapsed + 6)),
      (h = d.elapsed),
      d.elapsed >= x &&
        ((x = d.elapsed + 9 + Math.random() * 13), u(Math.floor(Math.random() * 4))),
      d.elapsed >= f)
    ) {
      f = d.elapsed + 4.8;
      for (let K of [49, 49.65, 73.4, 103.7]) r("triangle", K, K * 0.986, 9, 0.092, 0, 0, 0, 2.47);
      (a(407, 8, 0.22, 0, -0.25, 2.2), r("sawtooth", 289, 236, 5, 0.029, 1, 0.57, 460, 1.25));
    }
    if (d.elapsed >= l && d.health <= 40) {
      l = d.elapsed + 0.72;
      for (let K of [0, 0.17]) r("sine", 88, 38, 0.31, 0.54, K);
    }
    if (d.elapsed >= c && d.enemies.length) {
      let K = 1 / 0,
        I = 0;
      for (let p of d.enemies) {
        let v = d.x - p.x,
          _ = d.z - p.z,
          R = Math.hypot(v, _);
        R >= K || ((K = R), (I = Math.sin(Math.atan2(v, _) - d.yaw)));
      }
      c = d.elapsed + 0.52 + Math.min(1.85, K * 0.109) + Math.random() * 0.48;
      let Z = 0.5 / (1 + K * 0.122),
        V = 71 + Math.random() * 42;
      for (let p of [1, 1.042, 0.497])
        r("sawtooth", V * p, V * p * 0.52, 1.27, Z * 0.51, 0, I, 670, 0.19);
      a(945, 1.25, Z * 0.92, 0.08, I, 0.26);
      for (let p = 0; p < 8; p++) a(580 - p * 32, 0.15, Z * 0.68, 0.12 + p * 0.066, I);
    }
  }
  function k(d) {
    t.gain.setTargetAtTime(+d, o.currentTime, 0.027);
  }
  return {
    cue: m,
    update: M,
    active: k,
  };
}

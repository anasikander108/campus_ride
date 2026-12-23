import assert from "node:assert/strict";
import { TUNING, createMotion, stepGround, takeSteps, reconcile, topSpeed } from "../src/systems/movement.js";

const free = () => true;
function run(mode, seconds, inputFn, { dt = 1 / 60, canMove = free, start = {} } = {}) {
  const m = createMotion(), p = { x: 0, z: 0, yaw: 0, ...start };
  if (start.speed) { m.vx = -Math.sin(p.yaw) * start.speed; m.vz = -Math.cos(p.yaw) * start.speed; m.lastDisplay = start.speed; }
  const log = [];
  for (let i = 0, N = Math.round(seconds / dt); i < N; i++) { const t = i * dt;
    const inp = { mode, vmax: topSpeed(mode, false), throttle: 0, steer: 0, handbrake: false, ...inputFn(t, m) };
    const n = takeSteps(m, dt);
    for (let i = 0; i < n; i++) stepGround(m, p, inp, canMove, TUNING.fixedStep);
    log.push({ t, x: p.x, z: p.z, yaw: p.yaw, v: m.display, vl: m.lateral });
  }
  return { m, p, log };
}
const timeTo = (log, f) => log.find(f)?.t;
const results = {};

// 1. car acceleration
{
  const { log } = run(2, 15, () => ({ throttle: 1 }));
  results.car_0_60kmh_s = timeTo(log, (r) => r.v >= 60 / 3.6);
  results.car_0_90kmh_s = timeTo(log, (r) => r.v >= 0.95 * 25);
  assert.ok(results.car_0_60kmh_s > 1.5 && results.car_0_60kmh_s < 5, "0-60 should feel like a normal car");
  assert.ok(log.at(-1).v <= 25.01, "never exceeds top speed");
}
// 2. walking ramps (no instant start/stop)
{
  const { log } = run(0, 3, (t) => ({ throttle: t < 1.5 ? 1 : 0 }), { });
  results.walk_to_full_s = timeTo(log, (r) => r.v >= 1.79) ;
  const stop = log.find((r) => r.t > 1.5 && r.v < 0.01);
  results.walk_stop_s = stop.t - 1.5;
  assert.ok(results.walk_to_full_s > 0.15 && results.walk_to_full_s < 0.5);
  assert.ok(results.walk_stop_s > 0.1 && results.walk_stop_s < 0.4);
}
// 3. frame-rate independence
{
  const ends = [30, 60, 144, 240].map((fps) => { const { p } = run(2, 6, (t) => ({ throttle: 1, steer: t > 3 ? 0.4 : 0 }), { dt: 1 / fps }); return p; });
  const ref = ends[1];
  for (const e of ends) { assert.ok(Math.hypot(e.x - ref.x, e.z - ref.z) < 0.6, "position matches across fps: " + JSON.stringify(e)); assert.ok(Math.abs(e.yaw - ref.yaw) < 0.02); }
  results.fps_spread_m = Math.max(...ends.map((e) => Math.hypot(e.x - ref.x, e.z - ref.z))).toFixed(3);
}
// 4. turning radius at constant speed (cruise control)
for (const kmh of [10, 30, 50]) {
  const v = kmh / 3.6;
  const { log } = run(2, 8, (t, m) => ({ throttle: m.display < v ? 1 : 0, steer: 1 }), { start: { speed: v } });
  const b = log.at(-1), l1 = log[log.length - 61];
  const rate = Math.abs(b.yaw - l1.yaw); // rad per second
  results[`car_turn_radius_${kmh}kmh_m`] = +(Math.abs(b.v) / rate).toFixed(1);
}
assert.ok(results.car_turn_radius_10kmh_m < 8 && results.car_turn_radius_10kmh_m > 2.5);
assert.ok(results.car_turn_radius_50kmh_m > results.car_turn_radius_30kmh_m);
// 5. cannot turn while stationary
{
  const { p } = run(2, 2, () => ({ steer: 1 }));
  assert.ok(Math.abs(p.yaw) < 1e-6, "car does not rotate on the spot");
  const w = run(0, 1, () => ({ steer: 1 }));
  assert.ok(Math.abs(w.p.yaw) > 1.2, "walker can turn on the spot");
}
// 6. handbrake drift
{
  const grip = run(2, 3, () => ({ throttle: 0.2, steer: 0.6 }), { start: { speed: 20 } });
  const drift = run(2, 3, () => ({ throttle: 0.2, steer: 0.6, handbrake: true }), { start: { speed: 20 } });
  const maxSlip = Math.max(...drift.log.map((r) => Math.abs(r.vl)));
  const maxGrip = Math.max(...grip.log.map((r) => Math.abs(r.vl)));
  results.slip_grip_ms = +maxGrip.toFixed(2); results.slip_handbrake_ms = +maxSlip.toFixed(2);
  assert.ok(maxSlip > 2.5 && maxSlip > maxGrip * 2, "handbrake creates a real slide");
}
// 7. collisions: wall at x > 10 and wall at z < -10
{
  const wall = (x, z) => x < 10 && z > -10;
  const car = run(2, 3, () => ({ throttle: 1 }), { canMove: wall, start: { yaw: -Math.PI / 2 } }); // heading +x
  assert.ok(car.p.x <= 10.001, "car stopped by wall");
  const hit = [];
  { const m = createMotion(), p = { x: 9, z: 0, yaw: -Math.PI / 2 }; m.vx = 20; m.lastDisplay = 20;
    let imp = 0; for (let i = 0; i < 60; i++) imp = Math.max(imp, stepGround(m, p, { mode: 2, vmax: 25, throttle: 0, steer: 0, handbrake: false }, wall, TUNING.fixedStep).impact);
    results.crash_impact_ms = +imp.toFixed(1); assert.ok(imp > 8, "hard crash reports impact"); }
  // walker slides along a wall instead of sticking
  const w = run(0, 2, () => ({ throttle: 1 }), { canMove: wall, start: { yaw: -Math.PI / 2 - 0.5 } });
  assert.ok(Math.abs(w.p.z) > 0.5, "walker slides along wall");
}
// 8. external speed changes (autopilot / speed trap) are respected
{
  const m = createMotion(); reconcile(m, 3.8, 0.3);
  assert.ok(Math.abs(Math.hypot(m.vx, m.vz) - 3.8) < 1e-9);
}
console.log("ALL MOVEMENT TESTS PASSED");
console.log(results);

/**
 * systems/movement.js
 *
 * Ground movement for the three ride modes (0 = walk, 1 = bike, 2 = car).
 *
 * Replaces the old "set speed straight towards a target" model with:
 *   - a fixed physics step (frame-rate independent),
 *   - engine / brake / drag forces for wheeled modes,
 *   - kinematic bicycle-model steering whose lock shrinks with speed,
 *   - a world-space velocity vector plus tyre grip, so the car can slide
 *     (handbrake drift, understeer at the limit) instead of rotating on rails,
 *   - bounce / wall-slide collision response,
 *   - walking with acceleration ramps (no instant start/stop).
 *
 * Everything here is pure maths (no DOM, no three.js) so it can be unit tested.
 * All numbers you may want to tune live in TUNING.
 *
 * Conventions (same as the original game):
 *   heading `yaw`:  forward vector f = (-sin yaw, -cos yaw)
 *   steer input:    +1 = "A" (left), -1 = "D"; the yaw changes by -rate * dt
 */

export const TUNING = {
  /** physics step in seconds (rendering still runs at the display rate) */
  fixedStep: 1 / 120,
  /** safety cap: never simulate more than this many steps per frame */
  maxStepsPerFrame: 8,

  walk: {
    cruise: 1.8, //  m/s  normal walk  (~6.5 km/h)
    sprint: 4.2, //  m/s  Shift = jog / run (~15 km/h), matches the Run clip
    reverseScale: 0.46,
    accel: 7.0, //   m/s^2 speeding up   (full walking pace in ~0.25 s)
    decel: 11.0, //  m/s^2 slowing down
    turnRate: 2.62, // rad/s at standstill
    turnSpeedFalloff: 0.05, // turn rate /= 1 + speed * this
    steerRamp: 9.0, //   1/s how fast the A/D input ramps in
    steerReturn: 12.0, // 1/s how fast it returns to 0
    grip: 60, //     1/s feet are planted: velocity follows heading almost at once
    gripLimit: 1e9, // m/s^2
  },

  bike: {
    cruise: 7.0, //  m/s (~25 km/h)
    sprint: 10.5, // m/s Shift
    reverseScale: 0.25,
    accel: 3.4,
    taper: 1.3, //   engine/pedal force fades as (v/top)^taper -> 1
    brake: 8.0,
    coast: 1.4,
    aero: 0.0016,
    wheelbase: 1.05,
    maxLock: 0.6, // rad
    lockSpeed: 7.0, // m/s at which lock is halved
    lateralTarget: 10.0, // m/s^2 the steering limiter aims to stay under
    minTurnSpeed: 1.0, // lets you pivot slowly when almost stopped
    steerRamp: 7.0,
    steerReturn: 9.0,
    grip: 14,
    gripLimit: 8.5,
    handbrakeDecel: 6.0,
    handbrakeGrip: 4,
    handbrakeGripLimit: 4.0,
  },

  car: {
    cruise: 25, //   m/s (90 km/h)
    sprint: 36, //   m/s (130 km/h) Shift = boost
    reverseScale: 0.3,
    accel: 8.5,
    taper: 1.6,
    brake: 13.0,
    coast: 1.6, //   engine braking + rolling resistance
    aero: 0.0009, // * v^2
    wheelbase: 2.7,
    maxLock: 0.62, // rad (~35 deg) at walking speed
    lockSpeed: 9.0, // m/s at which lock is halved
    lateralTarget: 8.5, // m/s^2 (~0.87 g) steering limiter
    minTurnSpeed: 0, // a car cannot rotate while stationary
    steerRamp: 4.5, // 1/s : ~0.22 s to full lock
    steerReturn: 6.5,
    grip: 12, //     1/s tyre stiffness
    gripLimit: 9.5, // m/s^2 tyre friction limit
    handbrakeDecel: 7.5,
    handbrakeGrip: 2.2, // rear tyres locked -> slides
    handbrakeGripLimit: 3.2,
    restitution: 0.18,
    crashScrub: 0.6,
  },
};

const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);
const PROFILES = () => [TUNING.walk, TUNING.bike, TUNING.car];

/** Top speed (m/s) for a mode, before surface/weather modifiers. */
export function topSpeed(mode, boost) {
  const p = PROFILES()[mode];
  return boost ? p.sprint : p.cruise;
}

export function createMotion() {
  return {
    vx: 0,
    vz: 0,
    steer: 0, // smoothed steering input, -1..1
    speed: 0, // |velocity|
    forward: 0, // signed speed along heading
    display: 0, // signed speed for HUD / audio / animation
    lateral: 0, // sideways speed (slip) in m/s
    roll: 0, // suggested body roll (rad) for cars
    clock: 0, // fixed-step accumulator
    lastDisplay: 0,
  };
}

/**
 * If something outside changed the speed (autopilot, speed-trap, teleport),
 * rebuild the velocity vector along the heading so physics continues from it.
 */
export function reconcile(m, externalSpeed, yaw) {
  if (Math.abs(externalSpeed - m.lastDisplay) > 0.05) {
    m.vx = -Math.sin(yaw) * externalSpeed;
    m.vz = -Math.cos(yaw) * externalSpeed;
    m.display = m.forward = externalSpeed;
    m.speed = Math.abs(externalSpeed);
    m.lateral = 0;
    m.lastDisplay = externalSpeed;
  }
}

/** Returns how many fixed steps to run for this frame (and keeps the remainder). */
export function takeSteps(m, dt) {
  m.clock += dt;
  const fs = TUNING.fixedStep;
  let n = Math.floor(m.clock / fs);
  if (n > TUNING.maxStepsPerFrame) {
    n = TUNING.maxStepsPerFrame;
    m.clock = 0;
  } else m.clock -= n * fs;
  return n;
}

function approach(v, target, up, down, dt) {
  // accelerate (`up`) while moving away from rest in the target direction, otherwise `down`
  const speedingUp = v === 0 || (Math.sign(target) === Math.sign(v) && Math.abs(target) > Math.abs(v));
  const rate = (speedingUp ? up : down) * dt;
  return v + clamp(target - v, -rate, rate);
}

/**
 * One fixed physics step.
 *   m     motion state (createMotion)
 *   p     {x, z, yaw}  mutated
 *   inp   {mode, throttle, steer, handbrake, vmax}
 *   canMove(x, z, fromX, fromZ) -> boolean  (collision / zone rules)
 * returns {impact}  speed (m/s) lost in a collision during this step (0 if none)
 */
export function stepGround(m, p, inp, canMove, dt) {
  const prof = PROFILES()[inp.mode];
  const walking = inp.mode === 0;
  const vTop = Math.max(0.01, inp.vmax);

  // ---- steering input smoothing
  const sTarget = clamp(inp.steer, -1, 1);
  const sRate = Math.abs(sTarget) > Math.abs(m.steer) ? prof.steerRamp : prof.steerReturn;
  m.steer += clamp(sTarget - m.steer, -sRate * dt, sRate * dt);

  // ---- split velocity into heading-aligned components
  let fx = -Math.sin(p.yaw),
    fz = -Math.cos(p.yaw);
  let lx = Math.cos(p.yaw),
    lz = -Math.sin(p.yaw);
  let vf = m.vx * fx + m.vz * fz;
  let vl = m.vx * lx + m.vz * lz;

  // ---- longitudinal dynamics
  if (walking) {
    const target = inp.throttle > 0 ? vTop : inp.throttle < 0 ? -vTop * prof.reverseScale : 0;
    vf = approach(vf, target, prof.accel, prof.decel, dt);
  } else {
    const revTop = vTop * prof.reverseScale;
    if (inp.throttle > 0) {
      if (vf < -0.3) vf = Math.min(0, vf + prof.brake * dt);
      else if (vf < vTop) vf += prof.accel * (1 - Math.pow(Math.max(0, vf) / vTop, prof.taper)) * dt;
    } else if (inp.throttle < 0) {
      if (vf > 0.3) vf = Math.max(0, vf - prof.brake * dt);
      else if (vf > -revTop)
        vf -= prof.accel * 0.45 * (1 - Math.pow(Math.max(0, -vf) / revTop, prof.taper)) * dt;
    } else {
      const drag = prof.coast + prof.aero * vf * vf;
      vf -= Math.sign(vf) * Math.min(Math.abs(vf), drag * dt);
    }
    if (inp.handbrake) vf -= Math.sign(vf) * Math.min(Math.abs(vf), prof.handbrakeDecel * dt);
    // speed cap lowered by surface / weather: ease down instead of snapping
    if (vf > vTop) vf = Math.max(vTop, vf - 8 * dt);
    if (vf < -revTop - 0.01) vf = Math.min(-revTop, vf + 8 * dt);
  }
  m.vx = vf * fx + vl * lx;
  m.vz = vf * fz + vl * lz;

  // ---- yaw rate
  let yawRate;
  if (walking) {
    yawRate = (m.steer * prof.turnRate) / (1 + Math.abs(vf) * prof.turnSpeedFalloff);
  } else {
    const av = Math.abs(vf);
    const lock = Math.min(
      prof.maxLock / (1 + (av / prof.lockSpeed) ** 2),
      (prof.lateralTarget * prof.wheelbase) / Math.max(av * av, 0.1),
    );
    const vEff = vf >= 0 ? Math.max(vf, av > 0.05 ? prof.minTurnSpeed : 0) : Math.min(vf, -prof.minTurnSpeed);
    yawRate = (vEff / prof.wheelbase) * Math.tan(m.steer * lock);
  }
  p.yaw -= yawRate * dt;

  // ---- tyre grip: the world-space velocity is pulled towards the new heading
  fx = -Math.sin(p.yaw);
  fz = -Math.cos(p.yaw);
  lx = Math.cos(p.yaw);
  lz = -Math.sin(p.yaw);
  vf = m.vx * fx + m.vz * fz;
  vl = m.vx * lx + m.vz * lz;
  const hb = !walking && inp.handbrake;
  const grip = hb ? prof.handbrakeGrip : prof.grip;
  const limit = hb ? prof.handbrakeGripLimit : prof.gripLimit;
  const corr = clamp(vl * grip, -limit, limit) * dt;
  vl = Math.abs(corr) >= Math.abs(vl) ? 0 : vl - corr;
  if (!walking && Math.abs(vl) > 0.5) vf *= 1 - 0.35 * Math.min(1, Math.abs(vl) / 6) * dt; // sliding scrubs speed
  m.vx = vf * fx + vl * lx;
  m.vz = vf * fz + vl * lz;

  // ---- integrate position with collision response
  const dx = m.vx * dt,
    dz = m.vz * dt;
  const n = Math.max(1, Math.ceil(Math.hypot(dx, dz) / 0.3));
  let hitX = false,
    hitZ = false;
  const speedBefore = Math.hypot(m.vx, m.vz);
  for (let i = 0; i < n; i++) {
    const nx = p.x + dx / n;
    if (!hitX && canMove(nx, p.z, p.x, p.z)) p.x = nx;
    else hitX = true;
    const nz = p.z + dz / n;
    if (!hitZ && canMove(p.x, nz, p.x, p.z)) p.z = nz;
    else hitZ = true;
    if (hitX && hitZ) break;
  }
  let impact = 0;
  if (hitX || hitZ) {
    const e = walking ? 0 : prof.restitution ?? 0.1;
    if (hitX) m.vx = -m.vx * e;
    if (hitZ) m.vz = -m.vz * e;
    if (!walking) {
      const k = hitX && hitZ ? 0.35 : prof.crashScrub ?? 0.6;
      m.vx *= k;
      m.vz *= k;
    }
    impact = Math.max(0, speedBefore - Math.hypot(m.vx, m.vz));
  }

  // ---- outputs
  vf = m.vx * -Math.sin(p.yaw) + m.vz * -Math.cos(p.yaw);
  vl = m.vx * Math.cos(p.yaw) + m.vz * -Math.sin(p.yaw);
  m.speed = Math.hypot(m.vx, m.vz);
  m.forward = vf;
  m.lateral = vl;
  m.display = (vf >= -0.02 ? 1 : -1) * m.speed;
  if (m.speed < 0.04 && inp.throttle === 0) {
    m.vx = m.vz = 0;
    m.speed = m.display = m.forward = 0;
  }
  m.lastDisplay = m.display;
  // car body roll leans away from the turn; clamp so it stays subtle
  const rollTarget = inp.mode === 2 ? clamp(m.steer * m.forward * 0.0042, -0.07, 0.07) : 0;
  m.roll += (rollTarget - m.roll) * Math.min(1, dt * 8);
  return { impact };
}

/** Camera field-of-view kick that adds a sense of speed. */
export function speedFov(baseFov, mode, speed) {
  const s = Math.abs(speed);
  if (mode === 2) return baseFov + 9 * clamp((s - 8) / 24, 0, 1);
  if (mode === 1) return baseFov + 4 * clamp((s - 4) / 7, 0, 1);
  return baseFov;
}

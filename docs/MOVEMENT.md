# Movement system

Code: `src/systems/movement.js` (pure maths, unit tested: `npm test`).
Hooked into `src/app/campus-ride.js` (search for `LEGACY_MOVEMENT`).

Open the game with `?legacy` in the URL (e.g. `http://localhost:5173/?legacy`) to get the old movement and compare.

## What changed
- Fixed 120 Hz physics step, independent of display frame rate (no more speed/jitter changes when FPS drops).
- Walking: 1.8 m/s walk, 4.6 m/s with Shift, ~0.25 s ramp up, ~0.17 s stop, can turn on the spot.
- Bike and car: engine force that fades near top speed, brakes, rolling resistance + air drag, engine braking.
- Steering: bicycle model, lock reduces with speed, limited by tyre grip. A car cannot rotate while stationary.
- Grip model: velocity is a world-space vector pulled toward the heading by the tyres, so the handbrake (Space) gives real slides.
- Collisions: car bounces and loses speed (thud sound on hard hits); walker slides along walls.
- Car body roll, and a small camera FOV kick with speed.
- Game Mode on-foot strafing and the tour autopilot are untouched.

## Tuning
Everything is in `TUNING` at the top of `movement.js` (speeds, accelerations, steering lock, grip, handbrake...).

## Not covered yet
Suspension pitch (needs the car model's axis checked in a browser), tyre smoke/skid marks, camera lag while drifting.

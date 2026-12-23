# Module map

| file | what it holds |
|---|---|
| `src/data/campus-layout.js` | Landmarks, vehicle roads, walkways, building footprints and layout constants. |
| `src/sim/ground-and-collision.js` | Ground height, flood weight, mosque/women's-area zones, AABB colliders and walkability tests. |
| `src/sim/navigation.js` | Navigation grid, road snapping and route finding (Dijkstra) for walking/driving auto-routes. |
| `src/sim/combat.js` | Game Mode: weapons, levels, enemy pathfinding and combat logic. |
| `src/render/procedural-textures.js` | Procedural canvas textures and the image asset URLs. |
| `src/render/shader-patches.js` | Shared uniforms, texture loader and onBeforeCompile shader patches (grass, road, damage, wind...). |
| `src/render/geometry-utils.js` | mergeGeometries / mergeAttributes (BufferGeometryUtils copy). |
| `src/render/scene-helpers.js` | Scene/root group, mesh helper functions (addBox, addSphere...), materials, glow sprites, palette. |
| `src/world/decor-and-characters.js` | Procedural surface textures, decorative effects and character/figure builders (auto-labelled, verify). |
| `src/audio/ambient-audio.js` | WebAudio ambience builder. |
| `src/ui/hud.js` | HUD icons, speedometer ticks and notification helper. |
| `src/ui/map-and-radar.js` | 2D plan map and radar drawing. |
| `src/game/game-mode.js` | Game Mode controller UI/logic. |
| `src/render/software-renderer.js` | Canvas-2D fallback renderer used when WebGL2 is unavailable (?lite). |
| `src/render/grass.js` | Instanced grass blades. |
| `src/render/frame-renderer.js` | Frame rendering pipeline (reflection/post pass). |
| `src/world/jamia-masjid.js` | Jamia Masjid and its stairs. |
| `src/world/gates-and-aircraft.js` | Gates, arcades and the Zero Point aircraft. |
| `src/world/main-building.js` | Main Building. |
| `src/world/academic-blocks.js` | Generic academic block builder (plain/tower/SEN/library). |
| `src/world/sai-building.js` | School of AI (SAI) building with steps and ramps. |
| `src/world/design-school.js` | STD design & textiles building. |
| `src/world/ss2.js` | SS2 / Cohort 2 building. |
| `src/world/cafeteria.js` | Main cafeteria. |
| `src/world/happiness-center.js` | Happiness Center and nearby details. |
| `src/world/props.js` | Lanes, trees, flags and small props (auto-labelled, verify). |
| `src/world/shuttle.js` | Electric shuttle. |
| `src/world/walkways-and-medians.js` | Solar walk, crossings, raised footpath, Palm Drive median. |
| `src/world/campus-ground.js` | Ground plane, lawns and paving layout. |
| `src/vehicles/rides.js` | Walker avatar, bicycle and car models; rides group. |
| `src/render/weather.js` | Weather / atmosphere effects (auto-labelled, verify). |
| `src/render/sky-and-lighting.js` | Sun, sky and shadow lighting. |
| `src/audio/vehicle-audio.js` | Engine / vehicle audio synth. |
| `src/app/campus-ride.js` | Main app: renderer setup, input, camera, walk/bike/car movement, UI wiring, main loop. |
| `src/main.js` | Entry point. |

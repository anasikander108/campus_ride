/**
 * main
 * Entry point: show the loading screen first, then load the game.
 */
import { createLoadingScreen } from "./ui/loading-screen.js";

const loader = createLoadingScreen();

async function boot() {
  await loader.paint();
  loader.progress(0.35, "Loading campus files…", 8);
  const { startCampusRide, loadCharacterModels } = await import("./game-entry.js");

  // The canvas-2D fallback renderer cannot draw skinned meshes, so it keeps the procedural people.
  const canvas = document.createElement("canvas");
  const glb = !new URLSearchParams(location.search).has("lite") && !!canvas.getContext("webgl2");
  loader.progress(0.6, "Loading people…", 10);
  if (glb) await loadCharacterModels().catch((e) => console.warn("[characters] using procedural people", e));

  loader.progress(0.95, "Building the campus. This can take a while…", 30);
  await loader.paint();
  window.addEventListener("campus:ready", loader.done, { once: true });
  startCampusRide();
}

boot().catch((e) => {
  console.error(e);
  loader.fail("Unable to open Campus Ride. Try a current browser. " + e.message);
});

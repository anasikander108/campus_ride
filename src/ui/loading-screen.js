/**
 * ui/loading-screen
 * Full-screen photo, progress bar and the "not responding" note.
 */
const IMAGE = "assets/images/loading-bg.jpg";

export function createLoadingScreen() {
  document.getElementById("gate")?.remove();
  document.documentElement.classList.add("onboarded");

  let root = document.getElementById("loading");
  if (!root) {
    root = document.body.appendChild(document.createElement("div"));
    root.id = "loading";
  }
  root.hidden = false;
  root.style.backgroundImage = `linear-gradient(transparent 35%, rgba(8,22,38,.92)), url("${IMAGE}")`;
  root.innerHTML = `
    <div class="loadMain">
      <h2>UMT Campus Ride</h2>
      <p id="status" role="status">Starting…</p>
      <div class="loadTrack" role="progressbar" aria-label="Game loading"><i></i></div>
    </div>
    <aside class="loadNote">Your browser may say <b>“Page is not responding”</b>. Ignore it and click <b>Wait</b>. The game will load soon.</aside>`;

  const bar = root.querySelector(".loadTrack i");
  const status = root.querySelector("#status");

  function progress(value, text, seconds = 0.4) {
    bar.style.transitionDuration = seconds + "s";
    bar.style.transform = `scaleX(${value})`;
    if (text) status.textContent = text;
  }

  return {
    progress,
    /** wait until the browser has drawn the latest change */
    paint: () => new Promise((r) => requestAnimationFrame(() => setTimeout(r, 0))),
    done() {
      progress(1, "Ready", 0.3);
      setTimeout(() => (root.hidden = true), 400);
    },
    fail(message) {
      status.textContent = message;
      root.querySelector(".loadTrack").hidden = true;
      root.querySelector(".loadNote").hidden = true;
    },
  };
}

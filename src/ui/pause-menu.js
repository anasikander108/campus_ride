/**
 * ui/pause-menu
 * Tabbed pause screen: Map, Stats, Settings, Game.
 */
const el = (id) => document.getElementById(id);
const make = (tag, props = {}, ...kids) => {
  const n = Object.assign(document.createElement(tag), props);
  n.append(...kids);
  return n;
};
const button = (text, onclick, cls = "") => make("button", { type: "button", textContent: text, onclick, className: cls });
const TABS = ["Map", "Stats", "Settings", "Game"];

export function createPauseMenu(api) {
  const dialog = make("dialog", { id: "pause" });
  dialog.setAttribute("aria-label", "Game paused");
  const info = make("div", { className: "pInfo" });
  const nav = make("nav", { className: "pTabs" });
  const body = make("div", { className: "pBody" });
  const keys = make("p", { className: "pKeys", textContent: "Q / E  switch tabs     Enter  select     Esc  resume" });
  dialog.append(
    make("div", { className: "pFrame" },
      make("header", {}, make("h2", { textContent: "UMT Campus Ride" }), info), nav, body, keys));
  document.body.append(dialog);

  let tab = 0, selected = null, restartArmed = false;
  const tabs = TABS.map((name, i) => nav.appendChild(button(name, () => open(i))));

  /** close the menu, then press one of the game's existing buttons */
  const press = (id) => { dialog.close(); el(id)?.click(); };

  const pages = [
    function map() {
      const canvas = make("canvas", { width: 800, height: 840 });
      const name = make("h3"), list = make("div", { className: "pList" });
      const route = button("Set route", () => { dialog.close(); api.route(selected); }, "pMain");
      const travel = button("Travel here", () => { dialog.close(); api.travel(selected); });
      const select = (place) => {
        selected = place;
        name.textContent = place.name;
        api.drawMap(canvas, place);
        [...list.children].forEach((b, i) => b.classList.toggle("on", api.places[i] === place));
      };
      api.places.forEach((p) => list.append(button(p.name, () => select(p))));
      canvas.onclick = (e) => {
        const r = canvas.getBoundingClientRect();
        const x = (400 - ((e.clientX - r.left) * 800) / r.width) / 2.27 - 16;
        const z = (((e.clientY - r.top) * 840) / r.height - 412) / 2.27 + 31;
        const dist = (p) => Math.hypot(p.x - x, p.z - z);
        select(api.places.reduce((a, b) => (dist(b) < dist(a) ? b : a)));
      };
      body.append(make("div", { className: "pMap" }, canvas), make("aside", {}, name, route, travel, list));
      select(selected || api.places[0]);
    },
    function stats() {
      const rows = make("dl", { className: "pStats" });
      for (const [k, v] of api.stats()) rows.append(make("div", {}, make("dt", { textContent: k }), make("dd", { textContent: v })));
      body.append(rows);
    },
    function settings() {
      // mirror the game's own setting buttons so there is one source of truth
      const group = (title, sources) => {
        const row = make("div", { className: "pRow" });
        sources.forEach((src) => {
          const on = src.getAttribute("aria-pressed") === "true";
          const b = button(src.textContent.trim(), () => { src.click(); open(2); }, on ? "on" : "");
          b.disabled = src.disabled;
          row.append(b);
        });
        return [make("h3", { textContent: title }), row];
      };
      const sound = el("audio").getAttribute("aria-pressed") === "true";
      body.append(make("div", { className: "pPanel" },
        ...group("Graphics", [el("realistic"), el("fast")]),
        ...group("Time of day", [...el("clocks").children]),
        ...group("Weather", [...el("weathers").children]),
        make("h3", { textContent: "Sound" }),
        make("div", { className: "pRow" }, button(sound ? "On" : "Off", () => { el("audio").click(); api.mute(); open(2); }, sound ? "on" : ""))));
    },
    function game() {
      const restart = button("Restart game", () => {
        if (!restartArmed) { restartArmed = true; restart.textContent = "Clear all progress?"; return; }
        dialog.close();
        el("restart").click();
        el("restart").click();
      });
      body.append(make("div", { className: "pPanel pGrid" },
        button("Resume", () => dialog.close(), "pMain"),
        button("Photo mode", () => press("photo")),
        button("Free flight", () => press("fly")),
        button("Zombie game mode", () => press("survivalMenu")),
        button("Go to start", () => press("home")),
        button("Full screen", () => press("full")),
        restart));
    },
  ];

  function open(i) {
    tab = (i + TABS.length) % TABS.length;
    restartArmed = false;
    tabs.forEach((b, n) => b.classList.toggle("on", n === tab));
    info.replaceChildren(...api.header().map((t) => make("span", { textContent: t })));
    body.replaceChildren();
    pages[tab]();
  }

  dialog.addEventListener("keydown", (e) => {
    const k = e.key.toLowerCase();
    if (k === "q" || k === "e") { open(tab + (k === "e" ? 1 : -1)); tabs[tab].focus(); }
  });
  dialog.addEventListener("close", api.onClose);

  return {
    get open() { return dialog.open; },
    show() {
      if (dialog.open) return;
      api.onOpen();
      dialog.showModal();
      open(0);
    },
  };
}

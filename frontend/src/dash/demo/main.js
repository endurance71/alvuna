// The website's demo of the Dom panel (site/dom/, built by frontend/build-site.mjs): the real alvuna-dashboard card on
// the same made-up home as the TV demo (src/tv/demo), so a phone, a laptop and a wall tablet can try the dashboard
// without a Home Assistant. A small stand-in for HA's `hass` object answers the card; ha-icon draws MDI icons from the
// site's own copy of HA's icon chunks. /dom/?lang=en speaks English, like /app/?lang=en.
import { connect, call } from "../../tv/demo/ha.js";
import { layout, forecast, LANG, tr } from "../../tv/demo/home.js";
import "../alvuna-dashboard.js";
import LOOK from "./demo.css";

document.documentElement.lang = LANG;

// <ha-icon icon="mdi:…">, as HA's own element draws it: an SVG sized by --mdc-icon-size, in the current colour.
const chunks = new Map();
let meta = null;
async function pathFor(icon) {
  const name = icon.replace(/^mdi:/, "");
  meta ||= fetch("/static/mdi/iconMetadata.json").then((r) => r.json());
  const m = await meta;
  let file = m.parts[0].file;
  for (const p of m.parts) if (p.start && p.start <= name) file = p.file;
  if (!chunks.has(file)) chunks.set(file, fetch(`/static/mdi/${file}.json`).then((r) => r.json()));
  return (await chunks.get(file))[name] || "";
}
class HaIcon extends HTMLElement {
  static get observedAttributes() { return ["icon"]; }
  set icon(v) { this.setAttribute("icon", v || ""); }
  get icon() { return this.getAttribute("icon") || ""; }
  connectedCallback() { this._draw(); }
  attributeChangedCallback() { if (this.isConnected) this._draw(); }
  async _draw() {
    const name = this.icon;
    if (name === this._drawn) return;
    this._drawn = name;
    const d = name.startsWith("mdi:") ? await pathFor(name).catch(() => "") : "";
    if (this._drawn !== name) return;
    this.innerHTML = d ? `<svg viewBox="0 0 24 24" style="width:var(--mdc-icon-size,24px);height:var(--mdc-icon-size,24px);fill:currentColor;display:block" aria-hidden="true"><path d="${d}"/></svg>` : "";
  }
}
if (!customElements.get("ha-icon")) customElements.define("ha-icon", HaIcon);

// Answers for the few WebSocket calls the card makes: the forecast, the waste calendar, the washer's month, empty history.
const ymd = (d) => d.toISOString().slice(0, 10);
async function callWS(msg) {
  if (msg.type === "call_service" && msg.domain === "weather") {
    const f = forecast();
    return { response: { [msg.target?.entity_id || "weather.dom"]: { forecast: msg.service_data?.type === "hourly" ? f.hourly : f.daily } } };
  }
  if (msg.type === "call_service" && msg.domain === "calendar") {
    const d = new Date(); d.setDate(d.getDate() + 1);
    const e = new Date(d); e.setDate(e.getDate() + 1);
    const ids = [].concat(msg.target?.entity_id || []);
    return { response: Object.fromEntries(ids.map((id) => [id, { events: [{ start: ymd(d), end: ymd(e), summary: tr("Papier") }] }])) };
  }
  // This month's kWh on an appliance's energy meter (the washer sheet's "Ten miesiąc" and its cost).
  if (msg.type === "recorder/statistic_during_period") return { change: 14.6 };
  if (msg.type === "todo/item/list") return { items: [] };
  if (msg.type === "camera/capabilities") return { frontend_stream_types: [] };
  return {};
}

const connection = {
  subscribeMessage: async (cb, msg) => {
    if (msg.type === "alvuna/layout/subscribe") setTimeout(() => cb({ source: "auto", config: layout() }));
    return () => {};
  },
  subscribeEvents: async () => () => {},
  sendMessagePromise: async () => null,
  addEventListener() {},
};

const base = {
  connection, connected: true, entities: {}, devices: {}, areas: {},
  language: LANG,
  locale: { language: LANG, number_format: "language", time_format: "24" },
  config: { currency: LANG === "en" ? "EUR" : "PLN", unit_system: { temperature: "°C" }, location_name: tr("Dom") },
  user: { name: "Anna", is_admin: false },
  themes: { darkMode: true },
  // Camera stills are the site's own pictures (img/cam), as in the TV demo.
  hassUrl: (p = "") => p.replace(/^\/api\/camera_proxy\/(camera\.[a-z_]+)\?token=[^&]*.*$/, "/img/cam/$1.jpg"),
  formatEntityState: (st) => st.state,
  callService: (domain, service, data = {}, target) => call(null, domain, service, data, target),
  callWS,
};

const card = document.createElement("alvuna-dashboard");
// The covers are the site's own (img/media): no iTunes lookups from a demo page.
card.setConfig({ artwork_lookup: false });
document.body.appendChild(card);
// The demo's look (demo.css) goes into the card's shadow root once the card has drawn it.
const look = () => {
  if (!card.shadowRoot) return requestAnimationFrame(look);
  card.shadowRoot.appendChild(Object.assign(document.createElement("style"), { textContent: LOOK }));
};
look();
connect({ onStates: (states) => { card.hass = { ...base, states }; }, onStatus() {} });

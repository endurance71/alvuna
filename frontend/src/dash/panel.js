// The Dom panel in Home Assistant's sidebar (every user, frontend.py): the Alvuna dashboard on a page of its own, for a
// phone in the Home Assistant app, a laptop's browser, or a wall tablet whose kiosk app opens a panel. It is the
// `custom:alvuna-dashboard` card with no config, so it shows the layout the integration builds, and nothing else: no
// Lovelace view around it, no header. On a narrow screen HA hides its sidebar, so the panel keeps HA's menu button.
import "./alvuna-dashboard.js";

class AlvunaHomePanel extends HTMLElement {
  set hass(hass) {
    this._hass = hass;
    this._build();
    this._card.hass = hass;
    if (this._menu) this._menu.hass = hass;
  }

  set narrow(narrow) {
    this._narrow = !!narrow;
    this.toggleAttribute("narrow", this._narrow);
    if (this._menu) Object.assign(this._menu, { narrow: this._narrow, hidden: !this._narrow });
  }

  _build() {
    if (this._card) return;
    // No HA header above the panel, so the deck fills the screen from the top.
    this.style.cssText = "display:block;position:relative;min-height:100%;--header-height:0px";
    this._card = document.createElement("alvuna-dashboard");
    this._card.setConfig({});
    this.appendChild(this._card);
    // HA's own menu button, which opens the sidebar, in the deck's top right corner above the weather and the gear.
    // Only on a narrow screen (a phone), where HA hides the sidebar; on a tablet it would sit on the gear.
    this._menu = document.createElement("ha-menu-button");
    Object.assign(this._menu, { hass: this._hass, narrow: !!this._narrow, hidden: !this._narrow });
    this._menu.style.cssText = "position:absolute;top:calc(8px + env(safe-area-inset-top));right:8px;z-index:5;color:#fff";
    this.appendChild(this._menu);
  }
}

if (!customElements.get("alvuna-home-panel")) customElements.define("alvuna-home-panel", AlvunaHomePanel);

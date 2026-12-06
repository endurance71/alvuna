"""Serves Alvuna's frontend: the TV app, the Alvuna panel and the Dom dashboard in Home Assistant's sidebar."""

from __future__ import annotations

import hashlib
import logging
from pathlib import Path

from aiohttp import web

from homeassistant.components import panel_custom
from homeassistant.components.frontend import add_extra_js_url, async_remove_panel, remove_extra_js_url
from homeassistant.components.http import HomeAssistantView, StaticPathConfig
from homeassistant.core import HomeAssistant, callback

from .const import DASHBOARD_FILE, DASHBOARD_PANEL, DOMAIN, PANEL_FILE, URL_STATIC, URL_TV

_LOGGER = logging.getLogger(__name__)

WWW = Path(__file__).parent / "www"
DATA_PATHS = f"{DOMAIN}_static_paths"
DATA_PANEL = f"{DOMAIN}_panel"
DATA_DASHBOARD = f"{DOMAIN}_dashboard"


def _file_hash(path: Path) -> str:
    return hashlib.sha256(path.read_bytes()).hexdigest()[:10]


async def async_register_frontend(hass: HomeAssistant) -> None:
    """Register the static paths (once per run) and the sidebar panel."""
    if not (WWW / "tv" / "index.html").is_file():
        _LOGGER.error("Alvuna's frontend is missing (%s); reinstall the integration", WWW)
        return
    if not hass.data.get(DATA_PATHS):
        # The view goes in before the static path, so /alvuna/tv/ is the app's page and not the folder.
        hass.http.register_view(TvIndexView(WWW / "tv" / "index.html"))
        # Every file under these paths changes only with its name (content hash) or ?v=, so a long cache is safe.
        await hass.http.async_register_static_paths(
            [
                StaticPathConfig(URL_STATIC, str(WWW / "static"), True),
                StaticPathConfig(URL_TV, str(WWW / "tv"), True),
            ]
        )
        hass.data[DATA_PATHS] = True
    # The Alvuna panel in the sidebar (administrators only): the automatic layout, with hiding, names, order, additions.
    panel = WWW / "static" / PANEL_FILE
    if panel.is_file():
        panel_version = await hass.async_add_executor_job(_file_hash, panel)
        await panel_custom.async_register_panel(
            hass,
            webcomponent_name="alvuna-panel",
            frontend_url_path=DOMAIN,
            module_url=f"{URL_STATIC}/{PANEL_FILE}?v={panel_version}",
            sidebar_title="Alvuna",
            sidebar_icon="mdi:view-dashboard-variant-outline",
            require_admin=True,
        )
        hass.data[DATA_PANEL] = True
    # The Dom dashboard (every user): a panel of its own, and the same file as a Lovelace card on every dashboard.
    dashboard = WWW / "static" / DASHBOARD_FILE
    if dashboard.is_file():
        url = f"{URL_STATIC}/{DASHBOARD_FILE}?v={await hass.async_add_executor_job(_file_hash, dashboard)}"
        await panel_custom.async_register_panel(
            hass,
            webcomponent_name="alvuna-home-panel",
            frontend_url_path=DASHBOARD_PANEL,
            module_url=url,
            sidebar_title="Dom" if (hass.config.language or "").startswith("pl") else "Home",
            sidebar_icon="mdi:home-variant-outline",
            require_admin=False,
        )
        add_extra_js_url(hass, url)
        hass.data[DATA_DASHBOARD] = url


@callback
def async_unregister_frontend(hass: HomeAssistant) -> None:
    """Take the panels out of the sidebar and the card out of Lovelace."""
    if hass.data.pop(DATA_PANEL, None):
        async_remove_panel(hass, DOMAIN)
    if url := hass.data.pop(DATA_DASHBOARD, None):
        async_remove_panel(hass, DASHBOARD_PANEL)
        remove_extra_js_url(hass, url)


class TvIndexView(HomeAssistantView):
    """The TV app's page. Never cached: it names the current content-hashed scripts. Open to all: the app signs in
    itself, the page holds no data."""

    url = f"{URL_TV}/"
    extra_urls = [URL_TV]
    name = "alvuna:tv"
    requires_auth = False

    def __init__(self, index: Path) -> None:
        self._index = index

    async def get(self, request: web.Request) -> web.StreamResponse:
        if not request.path.endswith("/"):
            # The page loads its scripts by relative paths, so it must be served from the folder.
            query = f"?{request.query_string}" if request.query_string else ""
            raise web.HTTPFound(f"{URL_TV}/{query}")
        return web.FileResponse(self._index, headers={"Cache-Control": "no-cache"})

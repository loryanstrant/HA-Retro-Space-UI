"""Lifecycle for local Retro Space UI assets, themes and Lovelace resources."""

from __future__ import annotations

import asyncio
import json
import logging
from copy import deepcopy
from pathlib import Path
from typing import Any

from homeassistant.components import frontend, persistent_notification
from homeassistant.components.http import StaticPathConfig
from homeassistant.components.lovelace.resources import ResourceStorageCollection
from homeassistant.config_entries import ConfigEntry
from homeassistant.const import EVENT_THEMES_UPDATED
from homeassistant.core import HomeAssistant, callback
from homeassistant.exceptions import ConfigEntryNotReady, HomeAssistantError
from homeassistant.helpers import config_validation as cv
from homeassistant.helpers.storage import Store

from .compat import lovelace_value
from .const import DOMAIN, FONT_URL, RESOURCE_URL, STATIC_URL, STYLES

_LOGGER = logging.getLogger(__name__)
_ASSETS = Path(__file__).parent / "frontend"
CONFIG_SCHEMA = cv.config_entry_only_config_schema(DOMAIN)


def _read_themes() -> dict[str, Any]:
    with (_ASSETS / "themes.json").open(encoding="utf-8") as handle:
        themes = json.load(handle)
    if not isinstance(themes, dict) or set(themes) != set(STYLES.values()):
        raise ValueError("themes.json must contain exactly the ten Retro Space themes")
    for style, name in STYLES.items():
        if not isinstance(themes[name], dict) or themes[name].get("retro-space-style") != style:
            raise ValueError(f"Theme {name} must declare retro-space-style: {style}")
    for asset in ("retro-space-ui.js", "fonts.css"):
        if not (_ASSETS / asset).is_file():
            raise ValueError(f"Required frontend asset is missing: {asset}")
    return themes


class Runtime:
    """An entry's removable ownership; the static route is process-lifetime."""

    def __init__(self, hass: HomeAssistant, entry: ConfigEntry) -> None:
        self.hass = hass
        self.entry = entry
        self.lock = asyncio.Lock()
        self.store = Store(hass, 1, f"{DOMAIN}.ownership")
        self.ledger: dict[str, Any] = {"dashboards": [], "resources": []}
        self.themes: dict[str, Any] = {}
        self.inserted: dict[str, Any] = {}
        self.unsubscribe = None
        self.resources = None
        self.resource_ids: set[str] = set()
        self.active = True

    async def async_save_ledger(self) -> None:
        await self.store.async_save(self.ledger)

    @callback
    def insert_themes(self) -> None:
        """Use object identity to distinguish our definitions from a user's copy."""
        current = self.hass.data[frontend.DATA_THEMES]
        collisions = [
            name
            for name in self.themes
            if name in current and current[name] is not self.inserted.get(name)
        ]
        if collisions:
            raise HomeAssistantError("Retro Space theme name collision: " + ", ".join(collisions))
        changed = False
        for name, definition in self.themes.items():
            if name not in current:
                owned = deepcopy(definition)
                current[name] = owned
                self.inserted[name] = owned
                changed = True
        if changed:
            self.hass.bus.async_fire(EVENT_THEMES_UPDATED)

    @callback
    def themes_updated(self, event) -> None:
        if not self.active:
            return
        try:
            self.insert_themes()
        except HomeAssistantError as err:
            _LOGGER.error("Cannot restore Retro Space themes after reload: %s", err)
            persistent_notification.async_create(
                self.hass,
                f"{err}. Rename the conflicting theme and reload themes.",
                title="Retro Space UI theme collision",
                notification_id=f"{DOMAIN}_themes",
            )

    async def async_register_resources(self) -> None:
        resources = lovelace_value(self.hass, "resources")
        if not isinstance(resources, ResourceStorageCollection):
            persistent_notification.async_create(
                self.hass,
                "Lovelace uses YAML resources. Register these manually: "
                f"{RESOURCE_URL} (type: module) and {FONT_URL} (type: css). "
                "Retro Space UI has not changed your YAML resources.",
                title="Retro Space UI manual resources",
                notification_id=f"{DOMAIN}_resources",
            )
            return
        self.resources = resources
        if not resources.loaded:
            await resources.async_load()
            resources.loaded = True
        for url, resource_type in ((RESOURCE_URL, "module"), (FONT_URL, "css")):
            items = list(resources.async_items())
            matches = [
                item
                for item in items
                if item.get("url", "").split("?", 1)[0] == url.split("?", 1)[0]
            ]
            if matches:
                if len(matches) != 1 or matches[0].get("type") != resource_type:
                    raise HomeAssistantError(
                        f"Conflicting Lovelace resource; resolve manually: {url}"
                    )
                item = matches[0]
                owned = next(
                    (record for record in self.ledger["resources"] if record == item), None
                )
                if item.get("url") != url:
                    if owned is None:
                        raise HomeAssistantError(
                            f"Conflicting Lovelace resource; resolve manually: {url}"
                        )
                    # Upgrade only a fingerprint this integration previously created.
                    item = await resources.async_update_item(item["id"], {"url": url})
                    self.ledger["resources"].remove(owned)
                    self.ledger["resources"].append(dict(item))
                    await self.async_save_ledger()
                # An exact pre-existing resource is usable, but not ours to remove.
                if owned is not None:
                    self.resource_ids.add(item["id"])
                continue
            item = await resources.async_create_item({"res_type": resource_type, "url": url})
            self.resource_ids.add(item["id"])
            self.ledger["resources"].append(dict(item))
            await self.async_save_ledger()

    async def async_cleanup(self) -> None:
        self.active = False
        if self.unsubscribe is not None:
            self.unsubscribe()
            self.unsubscribe = None
        current = self.hass.data.get(frontend.DATA_THEMES, {})
        changed = False
        for name, owned in self.inserted.items():
            # In-place edits also relinquish ownership; never erase a user's changes.
            if current.get(name) is owned and owned == self.themes[name]:
                del current[name]
                changed = True
        self.inserted.clear()
        if changed:
            self.hass.bus.async_fire(EVENT_THEMES_UPDATED)
        if self.resources is not None:
            for record in list(self.ledger["resources"]):
                if record["id"] not in self.resource_ids:
                    continue
                item = next(
                    (item for item in self.resources.async_items() if item["id"] == record["id"]),
                    None,
                )
                if item == record:
                    try:
                        await self.resources.async_delete_item(record["id"])
                    except Exception:
                        _LOGGER.exception("Could not remove owned resource %s", record["id"])
                        continue
                self.ledger["resources"].remove(record)
            await self.async_save_ledger()
        # Dashboards, their bindings and the durable audit ledger deliberately survive.


async def async_setup(hass: HomeAssistant, config: dict[str, Any]) -> bool:
    """No YAML configuration or automatic dashboard creation."""
    hass.data.setdefault(DOMAIN, {"static_registered": False})
    return True


async def async_setup_entry(hass: HomeAssistant, entry: ConfigEntry) -> bool:
    data = hass.data.setdefault(DOMAIN, {"static_registered": False})
    runtime = Runtime(hass, entry)
    try:
        runtime.themes = await hass.async_add_executor_job(_read_themes)
        stored = await runtime.store.async_load()
        if stored is not None:
            runtime.ledger = stored
        if not data["static_registered"]:
            await hass.http.async_register_static_paths(
                [
                    StaticPathConfig(STATIC_URL, str(_ASSETS), cache_headers=False),
                ]
            )
            data["static_registered"] = True
        runtime.insert_themes()
        runtime.unsubscribe = hass.bus.async_listen(
            EVENT_THEMES_UPDATED,
            runtime.themes_updated,
        )
        await runtime.async_register_resources()
    except BaseException as err:
        try:
            await runtime.async_cleanup()
        except Exception:
            _LOGGER.exception("Cleanup after Retro Space UI setup failure failed")
        if isinstance(err, Exception):
            raise ConfigEntryNotReady(str(err)) from err
        raise
    data["runtime"] = runtime
    return True


async def async_unload_entry(hass: HomeAssistant, entry: ConfigEntry) -> bool:
    data = hass.data[DOMAIN]
    runtime = data.get("runtime")
    if runtime is not None:
        async with runtime.lock:
            await runtime.async_cleanup()
            data.pop("runtime", None)
    return True


async def async_remove_entry(hass: HomeAssistant, entry: ConfigEntry) -> None:
    """Keep every generated dashboard and the ownership ledger after removal."""
    _LOGGER.info("Retro Space UI removed; starter dashboards and ownership ledger retained")

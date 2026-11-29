"""Opt-in starter composition and collision-safe storage creation."""

from __future__ import annotations

import logging
from copy import deepcopy
from typing import Any
from uuid import uuid4

from homeassistant.components.lovelace.const import ConfigNotFound
from homeassistant.exceptions import HomeAssistantError
from homeassistant.util import slugify

from .compat import dashboard_collection, lovelace_value
from .const import DOMAIN, STYLES

_LOGGER = logging.getLogger(__name__)


class DashboardCollision(HomeAssistantError):
    """A requested name or path already exists."""


def build_dashboard(selection: dict[str, Any], path: str) -> dict[str, Any]:
    """Build only bound cards; do not invent entities, readings or actions."""
    style = selection["style"]

    def card(kind: str, title: str, **config: Any) -> dict[str, Any]:
        return {
            "type": "custom:retro-space-card",
            "kind": kind,
            "style": "auto",
            "title": title,
            **config,
        }

    cards = [card("heading", selection["name"])]
    cards.append(
        card(
            "navigation",
            "Views",
            items=[
                {"label": "Family Area", "path": f"/{path}/family-area"},
                {"label": "Mobile", "path": f"/{path}/mobile"},
            ],
        )
    )
    for key, title in (("weather", "Weather"), ("climate", "Climate")):
        if entity := selection.get(key):
            cards.append(card(key, title, entity=entity))
    for key, title in (("presence", "Presence"), ("status", "Status"), ("energy", "Energy")):
        if entities := selection.get(key):
            cards.append(card(key, title, entities=list(entities)))
    for entity in selection.get("goals", []):
        cards.append(card("goal", "Goal", entity=entity, goal=selection["goal"]))
    return {
        "title": selection["name"],
        "views": [
            {
                "title": "Family Area",
                "path": "family-area",
                "theme": STYLES[style],
                "type": "panel",
                "cards": [
                    {"type": "custom:retro-space-layout", "style": "auto", "cards": deepcopy(cards)}
                ],
            },
            {
                "title": "Mobile",
                "path": "mobile",
                "theme": STYLES[style],
                "type": "panel",
                "cards": [
                    {"type": "custom:retro-space-layout", "style": "auto", "cards": deepcopy(cards)}
                ],
            },
        ],
    }


async def async_create_dashboard(hass, entry, selection: dict[str, Any]) -> str:
    """Serialize requests and roll back only this attempt's new dashboard."""
    runtime = hass.data[DOMAIN]["runtime"]
    async with runtime.lock:
        if not runtime.active or hass.data.get(DOMAIN, {}).get("runtime") is not runtime:
            raise HomeAssistantError(
                "Retro Space UI was unloaded; reload it before creating a dashboard"
            )
        dashboards = lovelace_value(hass, "dashboards")
        collection = dashboard_collection(hass)
        name = selection["name"].strip()
        slug = slugify(name).replace("_", "-")
        if not slug:
            raise DashboardCollision("Choose a name containing letters or numbers")
        path = f"retro-space-{slug}"
        existing = list(collection.async_items())
        # Include YAML dashboards and the default dashboard, not just storage items.
        if path in dashboards or any(
            item.get("url_path") == path
            or item.get("title", "").strip().casefold() == name.casefold()
            for item in existing
        ):
            raise DashboardCollision("A dashboard already uses this name or path")
        for dashboard in dashboards.values():
            config = getattr(dashboard, "config", None)
            if isinstance(config, dict) and config.get("title", "").casefold() == name.casefold():
                raise DashboardCollision("A dashboard already uses this name")
        # Persist an intent before creating anything, for interrupted-write diagnosis.
        token = uuid4().hex
        record = {
            "token": token,
            "entry_id": entry.entry_id,
            "url_path": path,
            "title": name,
            "selection": deepcopy(selection),
            "state": "pending",
        }
        runtime.ledger["dashboards"].append(record)
        await runtime.async_save_ledger()
        created = None
        dashboard = None
        save_started = False
        expected = build_dashboard(selection, path)
        try:
            created = deepcopy(
                await collection.async_create_item(
                    {
                        "url_path": path,
                        "title": name,
                        "icon": "mdi:rocket-launch",
                        "show_in_sidebar": True,
                        "require_admin": False,
                    }
                )
            )
            record["id"] = created["id"]
            dashboard = dashboards[path]
            await runtime.async_save_ledger()
            # Registration is visible to native editors while ledger I/O is in flight.
            # A new but already edited configuration is no longer ours to initialise.
            try:
                await dashboard.async_load(False)
            except ConfigNotFound:
                pass
            else:
                raise HomeAssistantError("New dashboard was edited; its contents were preserved")
            current = next(
                (item for item in collection.async_items() if item["id"] == created["id"]), None
            )
            if current != created or dashboards.get(path) is not dashboard:
                raise HomeAssistantError("New dashboard was modified; its contents were preserved")
            save_started = True
            await dashboard.async_save(expected)
            record["state"] = "created"
            await runtime.async_save_ledger()
        except BaseException:
            if created is not None:
                # The collection allocated this ID in this transaction; never delete by title.
                current = next(
                    (item for item in collection.async_items() if item["id"] == created["id"]), None
                )
                config_owned = False
                owned_dashboard = dashboard or dashboards.get(path)
                if owned_dashboard is not None:
                    try:
                        config_owned = (
                            save_started and await owned_dashboard.async_load(False) == expected
                        )
                        if not save_started:
                            # Even before our first save, a native editor may have written.
                            await owned_dashboard.async_load(False)
                    except ConfigNotFound:
                        config_owned = not save_started
                    except Exception:
                        # An uncertain or unreadable config is not permission to delete it.
                        config_owned = False
                if current == created and config_owned and dashboards.get(path) is owned_dashboard:
                    try:
                        await collection.async_delete_item(created["id"])
                        record["state"] = "rolled_back"
                    except Exception:
                        record["state"] = "rollback_failed"
                        _LOGGER.exception("Could not roll back new dashboard %s", path)
                else:
                    record["state"] = "rollback_skipped_modified"
            else:
                record["state"] = "creation_failed"
            try:
                await runtime.async_save_ledger()
            except Exception:
                _LOGGER.exception("Could not persist dashboard rollback status")
            raise
        return path

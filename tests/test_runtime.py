"""Ownership-sensitive theme and real Lovelace resource lifecycle tests."""

from copy import deepcopy

import pytest
from homeassistant.components import frontend
from homeassistant.components.lovelace.resources import ResourceStorageCollection
from homeassistant.exceptions import HomeAssistantError

from custom_components.retro_space_ui import Runtime
from custom_components.retro_space_ui.const import FONT_URL, RESOURCE_URL


async def test_theme_collision_is_atomic(hass, runtime):
    unrelated = {"primary-color": "green"}
    collision = {"primary-color": "user choice"}
    # DATA_THEMES itself is the theme-name -> definition mapping in HA 2025.1.
    current = {"Unrelated": unrelated, "Occupied": collision}
    hass.data[frontend.DATA_THEMES] = current
    runtime.themes = {"New": {"primary-color": "red"}, "Occupied": {}}
    with pytest.raises(HomeAssistantError, match="collision"):
        runtime.insert_themes()
    assert current == {"Unrelated": unrelated, "Occupied": collision}
    assert current["Occupied"] is collision
    assert runtime.inserted == {}


async def test_theme_identity_cleanup_preserves_user_changes(hass, runtime):
    unrelated = {"primary-color": "green"}
    current = {"Unrelated": unrelated}
    hass.data[frontend.DATA_THEMES] = current
    runtime.themes = {name: {"primary-color": "orange"} for name in ("Owned", "Replaced", "Edited")}
    runtime.insert_themes()
    owned = current["Owned"]
    assert owned is not runtime.themes["Owned"]
    runtime.insert_themes()
    assert current["Owned"] is owned
    replacement = deepcopy(current["Replaced"])
    current["Replaced"] = replacement
    current["Edited"]["primary-color"] = "user choice"
    runtime.ledger["dashboards"] = [{"id": "keep-audit"}]
    await runtime.async_cleanup()
    assert "Owned" not in current
    assert current["Replaced"] is replacement
    assert current["Edited"]["primary-color"] == "user choice"
    assert current["Unrelated"] is unrelated
    assert runtime.ledger["dashboards"] == [{"id": "keep-audit"}]
    assert runtime.inserted == {}
    assert not runtime.active
    await runtime.async_cleanup()
    assert current["Unrelated"] is unrelated


async def test_theme_reload_restores_only_missing_owned_definitions(hass, runtime):
    current = {}
    hass.data[frontend.DATA_THEMES] = current
    runtime.themes = {"Owned": {"primary-color": "orange"}}
    runtime.insert_themes()
    del current["Owned"]
    runtime.themes_updated(None)
    assert current["Owned"] == runtime.themes["Owned"]
    await runtime.async_cleanup()
    runtime.themes_updated(None)
    assert current == {}


async def test_resource_registration_is_repeatable_and_cleanup_is_owned_only(
    hass, runtime, lovelace_storage
):
    resources = lovelace_storage["resources"]
    assert isinstance(resources, ResourceStorageCollection)
    if not resources.loaded:
        await resources.async_load()
    unrelated = dict(
        await resources.async_create_item(
            {
                "url": "/local/unrelated.js",
                "res_type": "module",
            }
        )
    )
    preexisting = dict(
        await resources.async_create_item(
            {
                "url": RESOURCE_URL,
                "res_type": "module",
            }
        )
    )
    await runtime.async_register_resources()
    await runtime.async_register_resources()
    items = list(resources.async_items())
    assert len(items) == 3
    assert sum(item["url"] == FONT_URL for item in items) == 1
    assert runtime.resource_ids == {item["id"] for item in items if item["url"] == FONT_URL}
    assert len(runtime.ledger["resources"]) == 1
    await runtime.async_cleanup()
    assert list(resources.async_items()) == [unrelated, preexisting]
    assert runtime.ledger["resources"] == []


async def test_reload_reclaims_only_exact_persisted_resource_ownership(
    hass, config_entry, runtime, lovelace_storage
):
    resources = lovelace_storage["resources"]
    await runtime.async_register_resources()
    saved_ledger = deepcopy(runtime.ledger)
    before = deepcopy(list(resources.async_items()))
    reloaded = Runtime(hass, config_entry)
    reloaded.ledger = saved_ledger
    await reloaded.async_register_resources()
    assert list(resources.async_items()) == before
    assert reloaded.resource_ids == {item["id"] for item in before}
    assert reloaded.ledger == runtime.ledger
    await reloaded.async_cleanup()
    assert list(resources.async_items()) == []
    assert reloaded.ledger["resources"] == []


async def test_user_edited_owned_resource_survives_cleanup(runtime, lovelace_storage):
    resources = lovelace_storage["resources"]
    await runtime.async_register_resources()
    owned = next(item for item in resources.async_items() if item["url"] == RESOURCE_URL)
    edited = dict(
        await resources.async_update_item(
            owned["id"], {"url": "/local/user-edited.js", "res_type": "module"}
        )
    )
    await runtime.async_cleanup()
    assert list(resources.async_items()) == [edited]


@pytest.mark.parametrize("conflict", ["version", "type", "duplicate"])
async def test_resource_conflicts_never_rewrite_existing_entries(
    runtime, lovelace_storage, conflict
):
    resources = lovelace_storage["resources"]
    if not resources.loaded:
        await resources.async_load()
    await resources.async_create_item(
        {
            "url": RESOURCE_URL.split("?", 1)[0] + "?v=other"
            if conflict == "version"
            else RESOURCE_URL,
            "res_type": "css" if conflict == "type" else "module",
        }
    )
    if conflict == "duplicate":
        await resources.async_create_item({"url": RESOURCE_URL, "res_type": "module"})
    before = deepcopy(list(resources.async_items()))
    with pytest.raises(HomeAssistantError, match="Conflicting Lovelace resource"):
        await runtime.async_register_resources()
    assert list(resources.async_items()) == before
    assert runtime.resource_ids == set()
    assert runtime.ledger["resources"] == []


async def test_upgrade_updates_only_exact_owned_resource(runtime, lovelace_storage):
    resources = lovelace_storage["resources"]
    await resources.async_load()
    resources.loaded = True
    old = dict(
        await resources.async_create_item(
            {
                "url": RESOURCE_URL.split("?", 1)[0] + "?v=previous",
                "res_type": "module",
            }
        )
    )
    unrelated = dict(
        await resources.async_create_item(
            {
                "url": "/local/unrelated.js",
                "res_type": "module",
            }
        )
    )
    runtime.ledger["resources"] = [old]
    await runtime.async_register_resources()
    upgraded = next(item for item in resources.async_items() if item["id"] == old["id"])
    assert upgraded["url"] == RESOURCE_URL
    assert unrelated in resources.async_items()
    assert dict(upgraded) in runtime.ledger["resources"]
    await runtime.async_cleanup()
    assert resources.async_items() == [unrelated]


async def test_theme_event_does_not_depend_on_frontend_reexport(hass, runtime, monkeypatch):
    monkeypatch.delattr(frontend, "EVENT_THEMES_UPDATED", raising=False)
    hass.data[frontend.DATA_THEMES] = {}
    runtime.themes = {"Owned": {"primary-color": "orange"}}
    runtime.insert_themes()
    assert hass.data[frontend.DATA_THEMES]["Owned"] == runtime.themes["Owned"]
    await runtime.async_cleanup()
    assert not hass.data[frontend.DATA_THEMES]

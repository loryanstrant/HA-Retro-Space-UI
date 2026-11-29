"""Bound-only dashboard composition and real-collection transaction coverage."""

from copy import deepcopy
from unittest.mock import AsyncMock, patch

import pytest
from homeassistant.components.lovelace.const import ConfigNotFound

from custom_components.retro_space_ui.const import STYLES
from custom_components.retro_space_ui.dashboard import (
    DashboardCollision,
    async_create_dashboard,
    build_dashboard,
)


@pytest.mark.parametrize("style", STYLES)
def test_empty_dashboard_has_only_heading_and_real_navigation(style):
    selection = {"name": "Test Flight", "style": style}
    result = build_dashboard(selection, "retro-space-test-flight")
    assert result["title"] == selection["name"]
    assert [view["path"] for view in result["views"]] == ["family-area", "mobile"]
    for view in result["views"]:
        assert view["theme"] == STYLES[style]
        assert [card["kind"] for card in view["cards"][0]["cards"]] == ["heading", "navigation"]
        assert all(card["style"] == "auto" for card in view["cards"][0]["cards"])
        assert view["cards"][0]["cards"][1]["items"] == [
            {"label": "Family Area", "path": "/retro-space-test-flight/family-area"},
            {"label": "Mobile", "path": "/retro-space-test-flight/mobile"},
        ]
    result["views"][0]["cards"][0]["cards"][0]["title"] = "Edited"
    assert result["views"][1]["cards"][0]["cards"][0]["title"] == "Test Flight"


def test_bound_dashboard_preserves_entities_and_omits_unselected_groups():
    selection = {
        "name": "Test Flight",
        "style": "tour",
        "weather": "weather.test",
        "climate": "climate.test",
        "presence": ["person.test"],
        "status": ["sensor.test_status"],
        "energy": ["sensor.test_energy"],
        "goals": ["sensor.test_progress", "counter.test_progress"],
        "goal": 25,
    }
    before = deepcopy(selection)
    result = build_dashboard(selection, "retro-space-test-flight")
    cards = result["views"][0]["cards"][0]["cards"]
    assert [card["kind"] for card in cards] == [
        "heading",
        "navigation",
        "weather",
        "climate",
        "presence",
        "status",
        "energy",
        "goal",
        "goal",
    ]
    assert cards[2]["entity"] == selection["weather"]
    assert cards[3]["entity"] == selection["climate"]
    for index, group in ((4, "presence"), (5, "status"), (6, "energy")):
        assert cards[index]["entities"] == selection[group]
    assert [card["entity"] for card in cards if card["kind"] == "goal"] == selection["goals"]
    assert all(card["goal"] == 25 for card in cards if card["kind"] == "goal")
    assert not any("actions" in card or "tap_action" in card for card in cards)
    cards[4]["entities"].append("person.another_test")
    assert selection == before
    assert result["views"][1]["cards"][0]["cards"][4]["entities"] == before["presence"]
    partial = build_dashboard({"name": "Partial", "style": "tour", "status": []}, "partial")
    assert [card["kind"] for card in partial["views"][0]["cards"][0]["cards"]] == [
        "heading",
        "navigation",
    ]


async def test_real_dashboard_creation_and_duplicate_preserve_user_edits(
    hass, config_entry, runtime, lovelace_storage
):
    collection = lovelace_storage["dashboards_collection"]
    assert type(collection).__name__ == "DashboardsCollection"
    selection = {"name": "Test Flight", "style": "tour", "status": ["sensor.test"]}
    path = await async_create_dashboard(hass, config_entry, selection)
    assert path == "retro-space-test-flight"
    dashboard = lovelace_storage["dashboards"][path]
    assert await dashboard.async_load(False) == build_dashboard(selection, path)
    edited = {"title": "User edits", "views": []}
    await dashboard.async_save(edited)
    before = deepcopy(list(collection.async_items()))
    with pytest.raises(DashboardCollision):
        await async_create_dashboard(hass, config_entry, selection)
    assert list(collection.async_items()) == before
    assert await dashboard.async_load(False) == edited
    assert len(runtime.ledger["dashboards"]) == 1
    assert runtime.ledger["dashboards"][0]["state"] == "created"
    assert runtime.ledger["dashboards"][0]["selection"] == selection
    await runtime.async_cleanup()
    assert await dashboard.async_load(False) == edited
    assert list(collection.async_items()) == before


@pytest.mark.parametrize("collision", ["path", "title"])
async def test_unique_name_and_path_collisions_do_not_touch_existing_dashboard(
    hass, config_entry, runtime, lovelace_storage, collision
):
    collection = lovelace_storage["dashboards_collection"]
    item = await collection.async_create_item(
        {
            "url_path": "retro-space-test-flight" if collision == "path" else "other-flight",
            "title": "Other" if collision == "path" else "TEST FLIGHT",
            "icon": "mdi:home",
            "show_in_sidebar": True,
            "require_admin": False,
        }
    )
    dashboard = lovelace_storage["dashboards"][item["url_path"]]
    expected = {"title": "Keep this dashboard", "views": []}
    await dashboard.async_save(expected)
    before = deepcopy(list(collection.async_items()))
    with pytest.raises(DashboardCollision):
        await async_create_dashboard(hass, config_entry, {"name": "Test Flight", "style": "tour"})
    assert list(collection.async_items()) == before
    assert await dashboard.async_load(False) == expected
    assert runtime.ledger["dashboards"] == []


@pytest.mark.parametrize("modification", ["none", "config", "metadata"])
async def test_save_failure_rolls_back_only_unchanged_transaction_owned_dashboard(
    hass, config_entry, runtime, lovelace_storage, modification
):
    collection = lovelace_storage["dashboards_collection"]
    unrelated = dict(
        await collection.async_create_item(
            {
                "url_path": "unrelated-flight",
                "title": "Unrelated",
                "icon": "mdi:home",
                "show_in_sidebar": True,
                "require_admin": False,
            }
        )
    )
    unrelated_dashboard = lovelace_storage["dashboards"]["unrelated-flight"]
    unrelated_config = {"title": "Unrelated user edits", "views": []}
    await unrelated_dashboard.async_save(unrelated_config)
    dashboard_type = type(unrelated_dashboard)
    original_save = dashboard_type.async_save
    edited_config = {"title": "Concurrent user edit", "views": []}
    path = "retro-space-test-flight"

    async def failing_save(dashboard, config):
        # Fail after a real durable write, as an interrupted transaction can.
        await original_save(dashboard, config)
        if modification == "config":
            await original_save(dashboard, edited_config)
        elif modification == "metadata":
            created = next(item for item in collection.async_items() if item["url_path"] == path)
            await collection.async_update_item(created["id"], {"title": "User renamed"})
        raise OSError("injected dashboard save failure")

    with patch.object(dashboard_type, "async_save", new=failing_save):
        with pytest.raises(OSError, match="injected dashboard save failure"):
            await async_create_dashboard(
                hass, config_entry, {"name": "Test Flight", "style": "tour"}
            )
    assert unrelated in list(collection.async_items())
    assert await unrelated_dashboard.async_load(False) == unrelated_config
    record = runtime.ledger["dashboards"][0]
    if modification == "none":
        assert record["state"] == "rolled_back"
        assert list(collection.async_items()) == [unrelated]
        assert path not in lovelace_storage["dashboards"]
    else:
        assert record["state"] == "rollback_skipped_modified"
        assert len(list(collection.async_items())) == 2
        assert path in lovelace_storage["dashboards"]
        if modification == "config":
            assert await lovelace_storage["dashboards"][path].async_load(False) == edited_config
        else:
            assert (
                next(item for item in collection.async_items() if item["url_path"] == path)["title"]
                == "User renamed"
            )


async def test_unreadable_config_after_save_failure_is_not_permission_to_delete(
    hass, config_entry, runtime, lovelace_storage
):
    collection = lovelace_storage["dashboards_collection"]
    unrelated = dict(
        await collection.async_create_item(
            {
                "url_path": "unrelated-flight",
                "title": "Unrelated",
                "icon": "mdi:home",
                "show_in_sidebar": True,
                "require_admin": False,
            }
        )
    )
    dashboard = lovelace_storage["dashboards"]["unrelated-flight"]
    unrelated_config = {"title": "Unrelated edits", "views": []}
    await dashboard.async_save(unrelated_config)
    with (
        patch.object(type(dashboard), "async_save", new_callable=AsyncMock) as save,
        patch.object(type(dashboard), "async_load", new_callable=AsyncMock) as load,
    ):
        save.side_effect = OSError("injected save failure")
        load.side_effect = [ConfigNotFound(), OSError("injected unreadable config")]
        with pytest.raises(OSError, match="injected save failure"):
            await async_create_dashboard(
                hass, config_entry, {"name": "Test Flight", "style": "tour"}
            )
    assert unrelated in list(collection.async_items())
    assert await dashboard.async_load(False) == unrelated_config
    assert len(list(collection.async_items())) == 2
    assert "retro-space-test-flight" in lovelace_storage["dashboards"]
    assert runtime.ledger["dashboards"][0]["state"] == "rollback_skipped_modified"


@pytest.mark.parametrize("ledger_failure", [False, True])
async def test_native_edit_before_initial_save_is_never_overwritten_or_deleted(
    hass, config_entry, runtime, lovelace_storage, ledger_failure
):
    from homeassistant.exceptions import HomeAssistantError

    original_save = runtime.async_save_ledger
    edited = {"title": "Native edit before initialization", "views": []}
    path = "retro-space-test-flight"
    calls = 0

    async def ledger_with_concurrent_edit():
        nonlocal calls
        calls += 1
        if calls == 2:
            await lovelace_storage["dashboards"][path].async_save(edited)
            if ledger_failure:
                raise OSError("ledger failed after native edit")
        await original_save()

    with patch.object(runtime, "async_save_ledger", new=ledger_with_concurrent_edit):
        with pytest.raises((HomeAssistantError, OSError)):
            await async_create_dashboard(
                hass, config_entry, {"name": "Test Flight", "style": "tour"}
            )
    assert await lovelace_storage["dashboards"][path].async_load(False) == edited
    assert runtime.ledger["dashboards"][0]["state"] == "rollback_skipped_modified"

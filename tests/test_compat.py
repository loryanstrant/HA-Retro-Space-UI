"""Use HA's existing collection across old and dataclass Lovelace shapes."""

from types import SimpleNamespace

import pytest
from homeassistant.exceptions import HomeAssistantError

from custom_components.retro_space_ui.compat import dashboard_collection, lovelace_value


async def test_existing_registered_collection_is_reused(hass, lovelace_storage):
    original = lovelace_storage["dashboards_collection"]
    # Emulate the newer dataclass without a collection field, keeping real handlers.
    hass.data["lovelace"] = SimpleNamespace(
        resources=lovelace_storage["resources"], dashboards=lovelace_storage["dashboards"]
    )
    assert dashboard_collection(hass) is original
    assert lovelace_value(hass, "resources") is lovelace_storage["resources"]


async def test_missing_handler_fails_without_creating_store(hass):
    hass.data["lovelace"] = SimpleNamespace(dashboards={}, resources=None)
    with pytest.raises(HomeAssistantError, match="unavailable"):
        dashboard_collection(hass)
    assert hass.data["lovelace"].dashboards == {}

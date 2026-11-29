"""Real Home Assistant fixtures for Retro Space UI's storage contracts."""

from unittest.mock import AsyncMock, patch

import pytest
from homeassistant.setup import async_setup_component
from pytest_homeassistant_custom_component.common import MockConfigEntry

from custom_components.retro_space_ui import Runtime
from custom_components.retro_space_ui.const import DOMAIN


@pytest.fixture(autouse=True)
def custom_integrations(enable_custom_integrations):
    """Allow Home Assistant to discover this custom integration."""


@pytest.fixture
def config_entry(hass):
    entry = MockConfigEntry(domain=DOMAIN, title="Retro Space UI", unique_id=DOMAIN)
    entry.add_to_hass(hass)
    return entry


@pytest.fixture
def runtime(hass, config_entry, hass_storage):
    instance = Runtime(hass, config_entry)
    hass.data[DOMAIN] = {"runtime": instance, "static_registered": False}
    return instance


@pytest.fixture
async def lovelace_storage(hass, hass_storage):
    """Let HA wire real resource/dashboard stores and their change listeners."""
    assert await async_setup_component(hass, "frontend", {})
    assert await async_setup_component(hass, "lovelace", {"lovelace": {"mode": "storage"}})
    await hass.async_block_till_done()
    # HA 2025.1 uses a dict; newer HA exposes equivalent dataclass attributes.
    data = hass.data["lovelace"]
    if isinstance(data, dict):
        return data
    return {
        "resources": data.resources,
        "dashboards_collection": data.dashboards_collection,
        "dashboards": data.dashboards,
    }


@pytest.fixture(autouse=True)
def prevent_live_http_socket():
    """Exercise real HA setup/stores without binding any live network listener."""
    with patch("homeassistant.components.http.HomeAssistantHTTP.start", new_callable=AsyncMock):
        yield

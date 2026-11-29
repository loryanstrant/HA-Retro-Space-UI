"""Setup stays minimal; starter creation requires the full optional wizard."""

from unittest.mock import AsyncMock, patch

import pytest
from homeassistant.data_entry_flow import FlowResultType
from pytest_homeassistant_custom_component.common import MockConfigEntry

from custom_components.retro_space_ui.config_flow import RetroSpaceOptionsFlow
from custom_components.retro_space_ui.const import DOMAIN
from custom_components.retro_space_ui.dashboard import DashboardCollision


async def test_user_setup_defaults_to_assets_only_and_single_instance(hass):
    with (
        patch(
            "custom_components.retro_space_ui.async_setup_entry",
            new_callable=AsyncMock,
            return_value=True,
        ),
        patch(
            "custom_components.retro_space_ui.config_flow.async_create_dashboard",
            new_callable=AsyncMock,
        ) as create,
    ):
        result = await hass.config_entries.flow.async_init(DOMAIN, context={"source": "user"})
        assert result["type"] is FlowResultType.FORM
        assert result["step_id"] == "user"
        assert result["data_schema"]({}) == {}
        result = await hass.config_entries.flow.async_configure(result["flow_id"], {})
        await hass.async_block_till_done()
        assert result["type"] is FlowResultType.CREATE_ENTRY
        assert result["data"] == {}
        assert result["result"].unique_id == DOMAIN
        create.assert_not_awaited()
        duplicate = await hass.config_entries.flow.async_init(DOMAIN, context={"source": "user"})
        assert duplicate["type"] is FlowResultType.ABORT
        assert duplicate["reason"] == "already_configured"


async def test_options_default_does_not_create_dashboard(hass):
    entry = MockConfigEntry(domain=DOMAIN, options={"retained": "value"})
    entry.add_to_hass(hass)
    with patch(
        "custom_components.retro_space_ui.config_flow.async_create_dashboard",
        new_callable=AsyncMock,
    ) as create:
        result = await hass.config_entries.options.async_init(entry.entry_id)
        assert result["step_id"] == "init"
        assert result["data_schema"]({}) == {"create_starter": False}
        result = await hass.config_entries.options.async_configure(result["flow_id"], {})
        assert result["type"] is FlowResultType.CREATE_ENTRY
        assert result["data"] == entry.options
        create.assert_not_awaited()


@pytest.mark.parametrize("collision", [False, True])
async def test_starter_entities_confirm_order(hass, config_entry, runtime, collision):
    with patch(
        "custom_components.retro_space_ui.config_flow.async_create_dashboard",
        new_callable=AsyncMock,
        side_effect=DashboardCollision("occupied") if collision else None,
        return_value="retro-space-test-flight",
    ) as create:
        result = await hass.config_entries.options.async_init(config_entry.entry_id)
        flow_id = result["flow_id"]
        result = await hass.config_entries.options.async_configure(
            flow_id, {"create_starter": True}
        )
        assert result["step_id"] == "starter"
        result = await hass.config_entries.options.async_configure(
            flow_id, {"name": "   ", "style": "tour"}
        )
        assert result["errors"] == {"name": "invalid_name"}
        result = await hass.config_entries.options.async_configure(
            flow_id, {"name": " Test Flight ", "style": "mars"}
        )
        assert result["step_id"] == "entities"
        result = await hass.config_entries.options.async_configure(flow_id, {})
        assert result["step_id"] == "confirm"
        assert result["description_placeholders"]["name"] == "Test Flight"
        assert result["description_placeholders"]["sections"] == "Heading and navigation only"
        create.assert_not_awaited()
        result = await hass.config_entries.options.async_configure(flow_id, {"confirm": False})
        assert result["errors"] == {"base": "confirmation_required"}
        create.assert_not_awaited()
        result = await hass.config_entries.options.async_configure(flow_id, {"confirm": True})
        create.assert_awaited_once_with(
            hass, config_entry, {"name": "Test Flight", "style": "mars"}
        )
        if collision:
            assert result["step_id"] == "starter"
            assert result["errors"] == {"name": "dashboard_exists"}
        else:
            assert result["type"] is FlowResultType.CREATE_ENTRY


@pytest.mark.parametrize("goal", [None, 0, -1, float("nan"), float("inf"), "10"])
async def test_goal_bindings_require_positive_finite_target(hass, goal):
    # Exercise the handler too: selectors are not the only validation boundary.
    flow = RetroSpaceOptionsFlow()
    flow.hass = hass
    flow.selection = {"name": "Test Flight", "style": "tour"}
    selection = {"goals": ["sensor.test_progress"]}
    if goal is not None:
        selection["goal"] = goal
    result = await flow.async_step_entities(selection)
    assert result["step_id"] == "entities"
    assert result["errors"] == {"goal": "goal_required"}


async def test_valid_goal_is_in_confirmation_summary(hass):
    flow = RetroSpaceOptionsFlow()
    flow.hass = hass
    flow.selection = {"name": "Test Flight", "style": "tour"}
    result = await flow.async_step_entities({"goals": ["sensor.test_progress"], "goal": 10})
    assert result["step_id"] == "confirm"
    assert result["description_placeholders"]["sections"] == "goals: 1"
    assert flow.selection["goal"] == 10

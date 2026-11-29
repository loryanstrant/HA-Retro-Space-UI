"""Native, single-instance setup and explicitly confirmed starter wizard."""

from __future__ import annotations

import logging
import math
from typing import Any

import voluptuous as vol
from homeassistant import config_entries
from homeassistant.core import callback
from homeassistant.helpers import selector

from .const import DOMAIN, STYLES
from .dashboard import DashboardCollision, async_create_dashboard

_LOGGER = logging.getLogger(__name__)


def _entity(domains: list[str] | None = None, *, multiple: bool = False):
    config: dict[str, Any] = {"multiple": multiple}
    if domains:
        config["domain"] = domains
    return selector.EntitySelector(selector.EntitySelectorConfig(**config))


class RetroSpaceConfigFlow(config_entries.ConfigFlow, domain=DOMAIN):
    """Install assets only; do not select themes or generate dashboards."""

    VERSION = 1

    async def async_step_user(self, user_input=None):
        await self.async_set_unique_id(DOMAIN)
        self._abort_if_unique_id_configured()
        if user_input is not None:
            return self.async_create_entry(title="Retro Space UI", data={})
        return self.async_show_form(step_id="user", data_schema=vol.Schema({}))

    @staticmethod
    @callback
    def async_get_options_flow(config_entry):
        return RetroSpaceOptionsFlow()


class RetroSpaceOptionsFlow(config_entries.OptionsFlow):
    """Optional entity groups followed by a separate confirmation step."""

    def __init__(self) -> None:
        self.selection: dict[str, Any] = {}
        self.created_path: str | None = None

    async def async_step_init(self, user_input=None):
        if user_input is not None:
            if user_input.get("create_starter", False):
                return await self.async_step_starter()
            return self.async_create_entry(title="", data=dict(self.config_entry.options))
        return self.async_show_form(
            step_id="init",
            data_schema=vol.Schema(
                {
                    vol.Required("create_starter", default=False): selector.BooleanSelector(),
                }
            ),
        )

    async def async_step_starter(self, user_input=None):
        errors = {}
        if user_input is not None:
            if not user_input["name"].strip():
                errors["name"] = "invalid_name"
            else:
                self.selection = {**user_input, "name": user_input["name"].strip()}
                return await self.async_step_entities()
        return self.async_show_form(
            step_id="starter",
            errors=errors,
            data_schema=vol.Schema(
                {
                    vol.Required("name", default="Retro Space"): selector.TextSelector(),
                    vol.Required("style", default="tour"): selector.SelectSelector(
                        selector.SelectSelectorConfig(
                            options=[
                                {"value": style, "label": name} for style, name in STYLES.items()
                            ],
                            mode=selector.SelectSelectorMode.DROPDOWN,
                        ),
                    ),
                }
            ),
        )

    async def async_step_entities(self, user_input=None):
        errors = {}
        if user_input is not None:
            goal = user_input.get("goal")
            if user_input.get("goals") and (
                not isinstance(goal, (int, float)) or not math.isfinite(goal) or goal <= 0
            ):
                errors["goal"] = "goal_required"
            else:
                self.selection.update(user_input)
                return await self.async_step_confirm()
        return self.async_show_form(
            step_id="entities",
            errors=errors,
            data_schema=vol.Schema(
                {
                    vol.Optional("weather"): _entity(["weather"]),
                    vol.Optional("climate"): _entity(["climate"]),
                    vol.Optional("presence"): _entity(
                        ["person", "device_tracker", "binary_sensor"], multiple=True
                    ),
                    vol.Optional("status"): _entity(multiple=True),
                    vol.Optional("goals"): _entity(
                        ["sensor", "number", "input_number", "counter"], multiple=True
                    ),
                    vol.Optional("goal"): selector.NumberSelector(
                        selector.NumberSelectorConfig(
                            min=0.000001,
                            mode=selector.NumberSelectorMode.BOX,
                            step="any",
                        )
                    ),
                    vol.Optional("energy"): _entity(["sensor"], multiple=True),
                }
            ),
        )

    async def async_step_confirm(self, user_input=None):
        if not self.selection:
            return await self.async_step_starter()
        if self.created_path is not None:
            return self.async_abort(reason="already_created")
        errors = {}
        if user_input is not None:
            if not user_input.get("confirm"):
                errors["base"] = "confirmation_required"
            elif "runtime" not in self.hass.data.get(DOMAIN, {}):
                errors["base"] = "integration_unavailable"
            else:
                try:
                    self.created_path = await async_create_dashboard(
                        self.hass,
                        self.config_entry,
                        self.selection,
                    )
                except DashboardCollision:
                    return await self.async_step_starter_with_collision()
                except Exception:
                    _LOGGER.exception("Retro Space starter dashboard creation failed")
                    errors["base"] = "creation_failed"
                else:
                    return self.async_create_entry(title="", data=dict(self.config_entry.options))
        groups = []
        for key in ("weather", "climate", "presence", "status", "goals", "energy"):
            if value := self.selection.get(key):
                groups.append(f"{key}: {len(value) if isinstance(value, list) else 1}")
        return self.async_show_form(
            step_id="confirm",
            errors=errors,
            description_placeholders={
                "name": self.selection["name"],
                "style": STYLES[self.selection["style"]],
                "sections": ", ".join(groups) or "Heading and navigation only",
            },
            data_schema=vol.Schema(
                {
                    vol.Required("confirm", default=False): selector.BooleanSelector(),
                }
            ),
        )

    async def async_step_starter_with_collision(self):
        result = await self.async_step_starter()
        result["errors"] = {"name": "dashboard_exists"}
        return result

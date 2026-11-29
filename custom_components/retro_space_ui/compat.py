"""Guarded access to HA's existing Lovelace collections; never create a second store."""

from inspect import unwrap

from homeassistant.components.lovelace.dashboard import DashboardsCollection
from homeassistant.exceptions import HomeAssistantError


def lovelace_value(hass, name):
    """HA moved Lovelace data from a dictionary to a dataclass."""
    data = hass.data["lovelace"]
    return data.get(name) if isinstance(data, dict) else getattr(data, name, None)


def dashboard_collection(hass):
    """Reuse the collection backing HA's admin dashboard commands."""
    collection = lovelace_value(hass, "dashboards_collection")
    if collection is None:
        registration = hass.data.get("websocket_api", {}).get("lovelace/dashboards/create")
        handler = registration[0] if registration else None
        owner = getattr(unwrap(handler), "__self__", None) if handler else None
        collection = getattr(owner, "storage_collection", None)
    if not isinstance(collection, DashboardsCollection):
        raise HomeAssistantError(
            "Home Assistant dashboard storage is unavailable. "
            "Create a dashboard manually or check integration compatibility."
        )
    return collection

"""Parent-only offline lifecycle check against the saved checkpoint."""

from homeassistant.components import frontend
from homeassistant.config_entries import ConfigEntryState

from custom_components.retro_space_ui.const import DOMAIN, FONT_URL, RESOURCE_URL, STYLES


async def test_parent_real_setup_reload_unload(hass, config_entry, lovelace_storage):
    resources = lovelace_storage["resources"]
    unrelated = dict(
        await resources.async_create_item(
            {"url": "/local/parent-unrelated.js", "res_type": "module"}
        )
    )
    assert await hass.config_entries.async_setup(config_entry.entry_id)
    await hass.async_block_till_done()
    assert config_entry.state is ConfigEntryState.LOADED
    assert hass.data[DOMAIN]["static_registered"]
    assert all(name in hass.data[frontend.DATA_THEMES] for name in STYLES.values())
    items = list(resources.async_items())
    assert len(items) == 3
    assert {item["url"] for item in items} == {unrelated["url"], RESOURCE_URL, FONT_URL}
    assert not hass.data[DOMAIN]["runtime"].ledger["dashboards"]

    assert await hass.config_entries.async_reload(config_entry.entry_id)
    await hass.async_block_till_done()
    assert config_entry.state is ConfigEntryState.LOADED
    assert len(list(resources.async_items())) == 3
    assert all(name in hass.data[frontend.DATA_THEMES] for name in STYLES.values())

    assert await hass.config_entries.async_unload(config_entry.entry_id)
    await hass.async_block_till_done()
    assert list(resources.async_items()) == [unrelated]
    assert all(name not in hass.data[frontend.DATA_THEMES] for name in STYLES.values())
    assert "runtime" not in hass.data[DOMAIN]

"""Installable assets have local, namespaced resources and no sample state."""

import hashlib
import json
from pathlib import Path

from custom_components.retro_space_ui import _read_themes
from custom_components.retro_space_ui.const import STYLES

ROOT = Path(__file__).resolve().parents[1]
COMPONENT = ROOT / "custom_components/retro_space_ui"


def test_runtime_assets_and_theme_names():
    themes = _read_themes()
    assert set(themes) == set(STYLES.values())
    for identifier, name in STYLES.items():
        assert themes[name]["retro-space-style"] == identifier
    script = (COMPONENT / "frontend/retro-space-ui.js").read_text()
    assert "customElements.get" in script
    assert "add_extra_js_url" not in script
    assert "https://" not in script
    assert "No history available" in script


def test_fonts_match_verified_upstream_and_licences_ship():
    for item in json.loads((ROOT / "docs/design-reference/font-inventory.json").read_text()):
        assert item["redistribution_verified"]
        assert (
            hashlib.sha256((COMPONENT / "frontend/fonts" / item["file"]).read_bytes()).hexdigest()
            == item["sha256"]
        )
    for filename in ["Barlow-OFL.txt", "BebasNeue-OFL.txt"]:
        text = (COMPONENT / "frontend/fonts" / filename).read_text()
        assert "SIL OPEN FONT LICENSE Version 1.1" in text
        assert "Copyright" in text


def test_translations_and_agent_instructions_match():
    assert json.loads((COMPONENT / "strings.json").read_text()) == json.loads(
        (COMPONENT / "translations/en.json").read_text()
    )
    assert (ROOT / "AGENTS.md").read_text() == (
        ROOT / ".github/copilot-instructions.md"
    ).read_text()

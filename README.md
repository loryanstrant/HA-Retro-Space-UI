# Retro Space UI

Ten retro-space themes for Home Assistant, with distinctive typography, instrument-style controls and responsive dashboard layouts. Choose anything from warm space-age print design to an analogue control room or an early computer terminal.

![Retro Space UI](custom_components/retro_space_ui/brand/icon.png)

- **Ten complete styles:** each has its own panel shapes, navigation treatment and colour palette.
- **Matching cards:** weather, people, climate, status, goals, energy and navigation, plus a responsive layout.
- **Local fonts:** Bebas Neue and Barlow are bundled; no external font service or additional card dependency is required.
- **Optional starter dashboards:** choose your entities and create a new dashboard without replacing an existing one.

[Install](#installation) · [Themes and screenshots](#themes) · [Available cards](#available-cards) · [User guide](docs/user/README.md) · [Latest release](https://github.com/loryanstrant/HA-Retro-Space-UI/releases/latest)

## Installation

Requires **Home Assistant 2025.1 or later**.

### HACS

1. Open **HACS**, then its menu and **Custom repositories**.
2. Add `https://github.com/loryanstrant/HA-Retro-Space-UI` with category **Integration**.
3. Find **Retro Space UI** in HACS and download the latest release.
4. Restart Home Assistant.
5. Open **Settings > Devices & services > Add integration** and search for **Retro Space UI**.
6. Complete setup, then select a **Retro Space - ...** theme in your profile or dashboard view settings.

This repository is installed as a HACS custom repository; it is not included in the default HACS catalogue.

### Manual download

1. Download `retro_space_ui.zip` and its checksum from the [latest release](https://github.com/loryanstrant/HA-Retro-Space-UI/releases/latest).
2. Back up your Home Assistant configuration and verify the downloaded checksum.
3. Extract the ZIP contents into `custom_components/retro_space_ui/` in your configuration directory. `manifest.json` must sit directly inside that folder.
4. Restart Home Assistant, then add **Retro Space UI** under **Settings > Devices & services**.
5. Choose a theme in your profile or dashboard view settings.

Setup registers the themes, local fonts and card resources. It does not change your selected theme or create a dashboard automatically. See the [user guide](docs/user/README.md) for updates, YAML resource configuration and removal.

## Themes

These screenshots show installed Home Assistant cards. Demonstration entities provide the readings; weather and presence show **Not configured** until entities are selected. Every style is responsive, with desktop and phone versions available in the [full gallery](docs/theme-gallery.md).

### Grand Tour

Cream, mint and orange printed panels, bold shadows, capsule navigation and orbital linework.

![Grand Tour dashboard](docs/screenshots/tour-desktop.png)

[Full desktop image](docs/screenshots/tour-desktop.png) · [Phone image](docs/screenshots/tour-phone.png)

### Mars Modern

Red, gold and turquoise geometry, heavy outlines and strong dividing lines.

![Mars Modern dashboard](docs/screenshots/mars-desktop.png)

[Full desktop image](docs/screenshots/mars-desktop.png) · [Phone image](docs/screenshots/mars-phone.png)

### Mission Control

An analogue console with inset frames, instrument labels and mechanical-looking controls.

![Mission Control dashboard](docs/screenshots/console-desktop.png)

[Full desktop image](docs/screenshots/console-desktop.png) · [Phone image](docs/screenshots/console-phone.png)

### Atomic Home

Starbursts, slanted headings, asymmetric panels and curved enamel-style modules.

![Atomic Home dashboard](docs/screenshots/atomic-desktop.png)

[Full desktop image](docs/screenshots/atomic-desktop.png) · [Phone image](docs/screenshots/atomic-phone.png)

### Lunar Transit

Spaceport wayfinding, route lines, station numbering and bold directional panels.

![Lunar Transit dashboard](docs/screenshots/transit-desktop.png)

[Full desktop image](docs/screenshots/transit-desktop.png) · [Phone image](docs/screenshots/transit-phone.png)

### Deep Space

Midnight blue and amber, celestial-chart geometry and circular instruments.

![Deep Space dashboard](docs/screenshots/deep-desktop.png)

[Full desktop image](docs/screenshots/deep-desktop.png) · [Phone image](docs/screenshots/deep-phone.png)

### Solar Disco

Sunset bands, warm rust and gold, oversized lettering and rounded modules.

![Solar Disco dashboard](docs/screenshots/disco-desktop.png)

[Full desktop image](docs/screenshots/disco-desktop.png) · [Phone image](docs/screenshots/disco-phone.png)

### Orbital Blueprint

Drafting grids, outlined headings, dimension lines and engineering-style cells.

![Orbital Blueprint dashboard](docs/screenshots/blueprint-desktop.png)

[Full desktop image](docs/screenshots/blueprint-desktop.png) · [Phone image](docs/screenshots/blueprint-phone.png)

### Cosmic Streamline

Portholes, speed lines, double frames and symmetrical instruments inspired by early visions of the future.

![Cosmic Streamline dashboard](docs/screenshots/streamline-desktop.png)

[Full desktop image](docs/screenshots/streamline-desktop.png) · [Phone image](docs/screenshots/streamline-phone.png)

### Space Terminal

Vector-computer graphics, monospace readings, segmented bars and hardware-style keys.

![Space Terminal dashboard](docs/screenshots/terminal-desktop.png)

[Full desktop image](docs/screenshots/terminal-desktop.png) · [Phone image](docs/screenshots/terminal-phone.png)

## Available cards

Add **Retro Space UI** from the dashboard card picker and choose a card type in its visual editor. Nine types share `custom:retro-space-card`; use `kind` to choose the content. The separate `custom:retro-space-layout` arranges those cards responsively.

| Card | Configuration | What it provides |
| --- | --- | --- |
| Heading | `kind: heading` | Title, subtitle and decorative orbital linework. |
| Navigation | `kind: navigation` | Labelled links to dashboard views, with the current destination identified. |
| Shortcuts | `kind: shortcuts` | Compact room or dashboard links with optional icons. |
| Weather | `kind: weather` | A weather entity's temperature, condition, humidity and wind readings. |
| People at home | `kind: presence` | Selected people or presence entities, with names, locations and initials or icons. |
| Climate control | `kind: climate` | Current and target temperatures, supported mode selection and temperature adjustment. |
| Status readings | `kind: status` | Entity readings, labels and icons; optional explicitly configured actions for supported entities. |
| Goal | `kind: goal` | A numeric reading against a positive target, with a progress meter. |
| Energy | `kind: energy` | Selected readings and recorded values for the first entity over the last 24 hours. |
| Responsive layout | `type: custom:retro-space-layout` | Style-specific desktop arrangements that stack on smaller screens. |

Cards follow the selected dashboard theme by default. You can choose an individual style override or let a nested card use its layout's style. Ordinary Home Assistant cards share the theme colours and fonts; the matching Retro Space cards provide the distinctive shapes and instruments shown above.

### Example card

```yaml
type: custom:retro-space-card
kind: climate
entity: climate.living_room
title: Living room
style: auto
```

Replace the example entity with one from your Home Assistant. `style: auto` follows the dashboard theme. To override it, use `tour`, `mars`, `console`, `atomic`, `transit`, `deep`, `disco`, `blueprint`, `streamline` or `terminal`.

The energy chart displays recorded values, **not calculated hourly consumption**. Missing or unavailable entities are labelled clearly. Climate controls honour the selected entity's supported features, units, bounds and temperature step. See [card behaviour and configuration](docs/user/README.md#matching-cards) for details.

## Starter dashboards

Open the integration's **Configure** action, enable **Create starter dashboard**, choose a new name and style, then select your entities. Review and confirm creation.

The wizard creates a separate dashboard with **Family Area** and **Mobile** views. Optional sections can be skipped. Existing dashboards are never overwritten, and later edits to starter dashboards are preserved during updates.

## Support and compatibility

Use [GitHub issues](https://github.com/loryanstrant/HA-Retro-Space-UI/issues) to report problems. Include your Home Assistant and Retro Space UI versions and a configuration example with personal details removed.

Desktop and phone-width browser layouts have been checked. Actual Home Assistant companion-app/device testing has not been completed. See the [user guide](docs/user/README.md) for supported behaviour and limitations.

The 0.1.3 contrast patch has been checked with standard Home Assistant cards, Mushroom, Button Card and Mini Graph Card. Number-input values and units, and the Mars Modern Mushroom subtitle, are readable at rest in the tested desktop/phone light/dark combinations. Additional hovered/focused input checks required the 0.1.4 follow-up. Ordinary cards keep their own geometry. See the [mixed-card compatibility report](docs/card-compatibility.md) for forty actual comparison images, tested versions and limits.

## Licence

Project code and original brand artwork use the [MIT licence](LICENSE). Bundled Bebas Neue and Barlow fonts retain their original SIL Open Font Licences and attribution; see [font provenance](docs/font-provenance.md).

# Historical mixed-card results: Retro Space UI 0.1.2

These are the original findings before the contrast patch. See [current results](card-compatibility.md) for the 0.1.3 checks.

# Using Retro Space themes with other cards

**All ten themes render the tested standard and custom cards on desktop and phone, but not every combination is readable.** The tests found two problems in Retro Space UI 0.1.2: low-contrast number inputs when a view theme and Home Assistant's overall appearance differ, and a low-contrast Mushroom subtitle in Mars Modern.

The tests did not change the released themes. The screenshots below show the current behaviour, including the problems.

## What was tested

Tested on 30 November 2026 with Home Assistant **2026.11.0** and Retro Space UI **0.1.2**, on a separate test dashboard. No household devices or existing dashboards were used for the controls.

| Cards | Version |
| --- | --- |
| Home Assistant Markdown, Tile, Entities, Button, Thermostat, Gauge, History graph and Sensor | 2026.11.0 |
| [Mushroom](https://github.com/piitaya/lovelace-mushroom/releases/tag/v5.3.0) Title, Entity, Climate and Number | 5.3.0 |
| [Button Card](https://github.com/custom-cards/button-card/releases/tag/v7.1.0) | 7.1.0 |
| [Mini Graph Card](https://github.com/kalkih/mini-graph-card/releases/tag/v0.13.0) | 0.13.0 |
| Matching Retro Space status card, for comparison | 0.1.2 |

Each of the ten views contained the same fifteen cards. All were checked at **1440px desktop** and **380px phone**; an additional **360px fitting check** was performed. The three custom-card files served by the tester matched the exact published downloads.

The controls used isolated showcase helpers and one additional temporary temperature sensor. Graphs used recorded history from both the numeric helper and the sensor, not fabricated chart data.

## What carries over

- Standard cards and the tested custom cards inherit the view's card colours and body font. Barlow is used by nine styles; Space Terminal uses a monospace font.
- Those cards retain their own shapes, sizes, headings and control layouts. They do **not** gain Retro Space's orbital decorations, console panels or instrument styling.
- The matching Retro Space card has its own theme-specific geometry and heading treatment. The responsive Retro Space layout also provides its own arrangements.
- A theme selected for a dashboard view does not restyle the whole Home Assistant sidebar or toolbar.

## Rendering and layout results

All fifteen cards rendered in all ten themes at each tested width. No error cards or horizontal card overflow were observed. Some long labels use the cards' normal ellipsis behaviour, particularly with Space Terminal's wider monospace lettering.

The browser logged a pre-existing unrelated resource-load error during the tests. That resource was not changed, and the tested card set still rendered. This is **not** a claim that the browser console was error-free.

| Card group | Result in this test |
| --- | --- |
| Markdown, Tile, Button, Thermostat, Gauge, History graph and Sensor | Rendered and fitted all ten themes. |
| Entities | Rendered and fitted; number-input readability depends on the overall light/dark appearance, below. |
| Mushroom Entity, Climate and Number | Rendered and fitted all ten themes. |
| Mushroom Title | Rendered and fitted; the smaller subtitle fails the text-contrast check in Mars Modern. |
| Button Card and Mini Graph Card | Rendered and fitted all ten themes. |
| Matching Retro Space status card | Rendered with the corresponding Retro Space styling. |

Two controls in the built-in Entities card were exercised: the switch was turned off and restored on, and the temperature was changed from 21 to 22 and restored to 21. Home Assistant's recorded history and a final state comparison confirmed the changes and restoration. The linked sensor followed the number change.

The Thermostat, Mushroom Climate and Mushroom Number buttons, and Button Card tap actions were **not** exercised. Their appearance was checked; this report is not a complete functional test of those cards. A complete clickable-area, keyboard or screen-reader audit was not performed.

## Problem 1: number-input contrast

In the tested Entities card, the number input's fill followed Home Assistant's overall light/dark appearance while its text followed the selected view theme. The observed light fill was `#f3f3f3`; the observed dark fill was `#363636`. Some text/fill combinations have very low contrast.

Ordinary text is assessed against **4.5:1** contrast; large text uses **3:1**. The numbers below are contrast ratios, not a complete accessibility score.

| View theme | Overall light appearance | Overall dark appearance |
| --- | --- | --- |
| Grand Tour | 12.65 — Pass | 1.16 — Fail |
| Mars Modern | 16.94 — Pass | 1.56 — Fail |
| Mission Control | 1.11 — Fail | 9.80 — Pass |
| Atomic Home | 10.46 — Pass | 1.04 — Fail* |
| Lunar Transit | 11.71 — Pass | 1.07 — Fail* |
| Deep Space | 1.12 — Fail | 9.69 — Pass |
| Solar Disco | 12.03 — Pass | 1.10 — Fail* |
| Orbital Blueprint | 1.02 — Fail | 10.63 — Pass* |
| Cosmic Streamline | 10.38 — Pass | 1.05 — Fail* |
| Space Terminal | 1.20 — Fail | 9.05 — Pass* |

**Evidence boundary:** all ten inputs were observed in light appearance. Both overall appearances were exercised on Grand Tour, Mars Modern, Mission Control and Deep Space. The six dark-appearance figures marked **\*** are calculations using those themes' observed text colours and the dark fill measured on the four representatives; those six combinations were not separately photographed.

The four dark view themes have nearly invisible values when Home Assistant uses light appearance. The representative light view themes have the reverse problem in dark appearance. A rendering pass does not resolve this readability problem.

## Problem 2: Mars Modern subtitle

Mushroom Title has a transparent background. In Mars Modern, its smaller subtitle uses `#4e4142` directly on the red page background `#e9402d`: **2.43:1**, below the ordinary-text threshold. The larger title measures **4.69:1**.

The other nine observed Mushroom subtitles measured **5.80–9.67:1** against their actual page backgrounds. Earlier estimates that treated transparent titles as sitting on Home Assistant's default background were discarded; the final result uses the painted background.

## Screenshots of all ten themes

These are installed-card screenshots, not mockups. They were captured with Home Assistant's overall appearance set to **light**. The dark-theme number-input problems are visible in that configuration. The calculated reverse cases in dark appearance are not shown here.

Desktop images show the full page at 1440px, with the sidebar hidden. Phone images show the full scrollable page at 380px. Dimensions and file hashes are in the [screenshot manifest](screenshots/mixed-cards/manifest.json).

| Theme | Desktop | Phone |
| --- | --- | --- |
| Grand Tour | [Desktop](screenshots/mixed-cards/tour-desktop.png) | [Phone](screenshots/mixed-cards/tour-phone.png) |
| Mars Modern | [Desktop](screenshots/mixed-cards/mars-desktop.png) | [Phone](screenshots/mixed-cards/mars-phone.png) |
| Mission Control | [Desktop](screenshots/mixed-cards/console-desktop.png) | [Phone](screenshots/mixed-cards/console-phone.png) |
| Atomic Home | [Desktop](screenshots/mixed-cards/atomic-desktop.png) | [Phone](screenshots/mixed-cards/atomic-phone.png) |
| Lunar Transit | [Desktop](screenshots/mixed-cards/transit-desktop.png) | [Phone](screenshots/mixed-cards/transit-phone.png) |
| Deep Space | [Desktop](screenshots/mixed-cards/deep-desktop.png) | [Phone](screenshots/mixed-cards/deep-phone.png) |
| Solar Disco | [Desktop](screenshots/mixed-cards/disco-desktop.png) | [Phone](screenshots/mixed-cards/disco-phone.png) |
| Orbital Blueprint | [Desktop](screenshots/mixed-cards/blueprint-desktop.png) | [Phone](screenshots/mixed-cards/blueprint-phone.png) |
| Cosmic Streamline | [Desktop](screenshots/mixed-cards/streamline-desktop.png) | [Phone](screenshots/mixed-cards/streamline-phone.png) |
| Space Terminal | [Desktop](screenshots/mixed-cards/terminal-desktop.png) | [Phone](screenshots/mixed-cards/terminal-phone.png) |

## Limits

- Only the listed cards and versions were checked, with default configurations and no additional CSS or card-mod overrides.
- The full matrix used view-level themes in one desktop browser engine. Whole-profile theme selection was not separately tested.
- Phone-width browser checks are **not** actual phone, tablet or Home Assistant companion-app tests.
- Dark appearance was exercised on four representatives, not the entire ten-theme matrix.
- No exhaustive accessibility, unavailable-entity, large-dashboard or third-party action test is claimed.

The original theme gallery demonstrates the matching Retro Space cards. Use this report when assessing an existing dashboard containing other cards. See the [test plan](test-plan.md) for the broader verification scope.

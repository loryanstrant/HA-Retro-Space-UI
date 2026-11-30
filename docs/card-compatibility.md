# Using Retro Space themes with other cards

**The number-input values and unit labels, and the Mars Modern Mushroom subtitle, are readable in the tested Retro Space UI 0.1.3 candidate at rest.** All ten themes were measured with Home Assistant's overall appearance set to both light and dark, on desktop and phone widths.

These checks cover the named cards and configurations below, not every third-party card or every Home Assistant screen. The [original 0.1.2 findings](card-compatibility-0.1.2.md) remain available as a historical comparison.

## What was tested

Tested on 30 November 2026 with Home Assistant **2026.11.0** and Retro Space UI **0.1.3**. The same fifteen cards appeared in each of ten view-themed test pages. Every theme was captured at **1440px desktop** and **380px phone** in **both overall appearances**: forty actual captures, not calculated substitutes.

| Cards | Tested version |
| --- | --- |
| Home Assistant Markdown, Tile, Entities, Button, Thermostat, Gauge, History graph and Sensor | 2026.11.0 |
| [Mushroom](https://github.com/piitaya/lovelace-mushroom/releases/tag/v5.3.0) Title, Entity, Climate and Number | 5.3.0 |
| [Button Card](https://github.com/custom-cards/button-card/releases/tag/v7.1.0) | 7.1.0 |
| [Mini Graph Card](https://github.com/kalkih/mini-graph-card/releases/tag/v0.13.0) | 0.13.0 |
| Matching Retro Space status card, for comparison | 0.1.3 |

The installed theme objects and served theme/card files match the tested candidate. Third-party card files use the same exact release assets as the original test. Controls use isolated demonstration entities, not household devices.

## What changed

Number inputs now receive each theme's card background and text colours instead of combining themed text with Home Assistant's overall light/dark input fill. Unit suffixes also use the theme's secondary text colour. These values are declared through theme variables; no third-party card files or global styling shim were changed.

Mars Modern secondary text is now `#141018`, matching its existing primary text. The Mushroom Title subtitle reaches **4.69:1** on the unchanged red background `#e9402d`, compared with **2.43:1** before the patch. Secondary text also remains readable on the cream card surface. Mars Modern's primary and secondary text no longer differ by colour; the card still uses its normal size and hierarchy.

Existing page/card palettes, local fonts and the matching Retro Space cards' geometry are unchanged.

## Input contrast results

Each row gives the lowest ratio across the theme's four actual desktop/phone and light/dark captures. The ordinary-text threshold is **4.5:1**. Foreground colours were read from the rendered element; backgrounds were checked against the actual painted image. Small antialiased glyph edge pixels are not used as a separate accessibility score.

| Theme | Number value | Unit label |
| --- | --- | --- |
| Grand Tour | 12.32 | 6.99 |
| Mars Modern | 16.20 | 16.20 |
| Mission Control | 9.20 | 6.72 |
| Atomic Home | 10.52 | 6.63 |
| Lunar Transit | 12.26 | 7.17 |
| Deep Space | 11.19 | 8.15 |
| Solar Disco | 11.84 | 7.74 |
| Orbital Blueprint | 8.43 | 6.79 |
| Cosmic Streamline | 10.49 | 6.85 |
| Space Terminal | 11.32 | 7.87 |

All tested number values and unit labels meet this threshold. All fifteen cards rendered in every captured combination without an error card or horizontal card overflow. Final images were checked to contain all fifteen card bounds; incomplete earlier phone captures were excluded.

## What carries over

- Standard and tested custom cards inherit the theme's colours and body font.
- Those cards retain their own shapes, controls and layout. They do **not** acquire the matching Retro Space cards' orbital ornaments, console panels or instruments.
- Matching Retro Space cards provide those distinctive shapes and headings.
- View-level themes apply to the view, not the whole sidebar, toolbar or dialogs outside that view.

Some long labels use normal ellipsis, particularly with Space Terminal's monospace font. The contrast checks do not establish exhaustive keyboard, touch-target or screen-reader accessibility.

## Actual comparison images

Each link shows the actual **Entities control and Mushroom Title** captured under the named theme and appearance. The two card crops are stacked for comparison; this is **not the original dashboard layout**. Account names, unrelated dashboards and internal test labels have been excluded.

Desktop captures used a 1440px viewport; the visible dashboard area was narrower with the sidebar open. Phone captures used a 380px viewport. [Image dimensions, capture widths and hashes](screenshots/contrast-fix/manifest.json) are recorded separately.

| Theme | Desktop and phone comparisons |
| --- | --- |
| Grand Tour | [Light Desktop](screenshots/contrast-fix/tour-light-1440.png) · [Light Phone](screenshots/contrast-fix/tour-light-380.png) · [Dark Desktop](screenshots/contrast-fix/tour-dark-1440.png) · [Dark Phone](screenshots/contrast-fix/tour-dark-380.png) |
| Mars Modern | [Light Desktop](screenshots/contrast-fix/mars-light-1440.png) · [Light Phone](screenshots/contrast-fix/mars-light-380.png) · [Dark Desktop](screenshots/contrast-fix/mars-dark-1440.png) · [Dark Phone](screenshots/contrast-fix/mars-dark-380.png) |
| Mission Control | [Light Desktop](screenshots/contrast-fix/console-light-1440.png) · [Light Phone](screenshots/contrast-fix/console-light-380.png) · [Dark Desktop](screenshots/contrast-fix/console-dark-1440.png) · [Dark Phone](screenshots/contrast-fix/console-dark-380.png) |
| Atomic Home | [Light Desktop](screenshots/contrast-fix/atomic-light-1440.png) · [Light Phone](screenshots/contrast-fix/atomic-light-380.png) · [Dark Desktop](screenshots/contrast-fix/atomic-dark-1440.png) · [Dark Phone](screenshots/contrast-fix/atomic-dark-380.png) |
| Lunar Transit | [Light Desktop](screenshots/contrast-fix/transit-light-1440.png) · [Light Phone](screenshots/contrast-fix/transit-light-380.png) · [Dark Desktop](screenshots/contrast-fix/transit-dark-1440.png) · [Dark Phone](screenshots/contrast-fix/transit-dark-380.png) |
| Deep Space | [Light Desktop](screenshots/contrast-fix/deep-light-1440.png) · [Light Phone](screenshots/contrast-fix/deep-light-380.png) · [Dark Desktop](screenshots/contrast-fix/deep-dark-1440.png) · [Dark Phone](screenshots/contrast-fix/deep-dark-380.png) |
| Solar Disco | [Light Desktop](screenshots/contrast-fix/disco-light-1440.png) · [Light Phone](screenshots/contrast-fix/disco-light-380.png) · [Dark Desktop](screenshots/contrast-fix/disco-dark-1440.png) · [Dark Phone](screenshots/contrast-fix/disco-dark-380.png) |
| Orbital Blueprint | [Light Desktop](screenshots/contrast-fix/blueprint-light-1440.png) · [Light Phone](screenshots/contrast-fix/blueprint-light-380.png) · [Dark Desktop](screenshots/contrast-fix/blueprint-dark-1440.png) · [Dark Phone](screenshots/contrast-fix/blueprint-dark-380.png) |
| Cosmic Streamline | [Light Desktop](screenshots/contrast-fix/streamline-light-1440.png) · [Light Phone](screenshots/contrast-fix/streamline-light-380.png) · [Dark Desktop](screenshots/contrast-fix/streamline-dark-1440.png) · [Dark Phone](screenshots/contrast-fix/streamline-dark-380.png) |
| Space Terminal | [Light Desktop](screenshots/contrast-fix/terminal-light-1440.png) · [Light Phone](screenshots/contrast-fix/terminal-light-380.png) · [Dark Desktop](screenshots/contrast-fix/terminal-dark-1440.png) · [Dark Phone](screenshots/contrast-fix/terminal-dark-380.png) |

## Hover and focus follow-up

The 0.1.3 test candidate passed the normal-state matrix above, but an additional check found Grand Tour input text unreadable while hovered or focused in overall dark appearance: 1.58:1 on the default `#4a4a4a` fill. That candidate was not promoted. The 0.1.4 follow-up sets `ha-color-form-background-hover` to the same theme-matched input surface. All ten installed themes were directly checked at rest, on hover and with input focus, in both overall appearances at 1440px and 380px. The background remains theme-matched in every state; values and unit labels meet 4.5:1. [Forty actual focused-control images and measurements](screenshots/input-focus/manifest.json) record the final package. The earlier comparisons remain evidence for its unchanged normal-state colours.

A controlled built-in number-input change from 21 to 22 and back was confirmed against the entity state. All ten views were additionally measured at an actual 360px width without horizontal card overflow. Keyboard access to the number input was exercised; this is not a full focus-indicator or keyboard accessibility audit.

## Verification boundary

The final forty-image matrix verifies normal rendered input values, unit suffixes and the Mushroom Title subtitle in the listed versions. Controlled input interactions, reload preservation and narrow-width checks are recorded in the [test plan](test-plan.md); do not infer a functional pass for every third-party action from screenshots.

Whole-profile theme selection, actual phone/companion-app use, disabled/invalid inputs, arbitrary custom CSS/card-mod overrides and unlisted custom cards are not covered by this matrix. The Thermostat, Mushroom and Button Card action controls were not comprehensively exercised. No blanket compatibility or accessibility guarantee is made.

# Theme gallery

These are actual installed Retro Space UI cards from the **Retro Space Showcase** dashboard on TEST1, not HTML mockups. All ten views use their selected `Retro Space - ...` Home Assistant theme. The layout and child cards follow the view theme rather than hardcoding individual card styles.

The screenshots use dedicated test helpers, not household devices or personal readings. Weather and presence deliberately show **Not configured**. The climate changes only a test temperature helper and test relay. The energy chart contains actual recorder history for the test energy helper, not fabricated bars.

## Compare all ten

Desktop is above phone in each column. These contact sheets resize copies for comparison; the original full-height PNGs are linked below.

![Grand Tour, Mars Modern, Mission Control, Atomic Home and Lunar Transit](screenshots/comparison-1-5.jpg)

![Deep Space, Solar Disco, Orbital Blueprint, Cosmic Streamline and Space Terminal](screenshots/comparison-6-10.jpg)

| Style | Desktop | Phone |
| --- | --- | --- |
| Grand Tour | [Full image](screenshots/tour-desktop.png) | [Full image](screenshots/tour-phone.png) |
| Mars Modern | [Full image](screenshots/mars-desktop.png) | [Full image](screenshots/mars-phone.png) |
| Mission Control | [Full image](screenshots/console-desktop.png) | [Full image](screenshots/console-phone.png) |
| Atomic Home | [Full image](screenshots/atomic-desktop.png) | [Full image](screenshots/atomic-phone.png) |
| Lunar Transit | [Full image](screenshots/transit-desktop.png) | [Full image](screenshots/transit-phone.png) |
| Deep Space | [Full image](screenshots/deep-desktop.png) | [Full image](screenshots/deep-phone.png) |
| Solar Disco | [Full image](screenshots/disco-desktop.png) | [Full image](screenshots/disco-phone.png) |
| Orbital Blueprint | [Full image](screenshots/blueprint-desktop.png) | [Full image](screenshots/blueprint-phone.png) |
| Cosmic Streamline | [Full image](screenshots/streamline-desktop.png) | [Full image](screenshots/streamline-phone.png) |
| Space Terminal | [Full image](screenshots/terminal-desktop.png) | [Full image](screenshots/terminal-phone.png) |

## Capture and verification

Captured from installed integration 0.1.0 on Home Assistant 2026.11.0. The public 0.1.1 candidate has the same rendering bundle apart from its card-version constant; packaging adds public metadata, branding and licensing, not different theme geometry. The desktop browser width was measured at 1440 CSS pixels, with the 256-pixel Home Assistant sidebar excluded from the resulting 1184-pixel dashboard-only image. Phone images are 380 CSS pixels wide. Viewport heights were expanded to capture the full layout, not presented as a fixed-height screen. PNG dimensions and hashes are recorded in [the screenshot manifest](screenshots/manifest.json).

Each view rendered all nine matching card kinds, selected its intended style through actual theme inheritance and had no measured horizontal slot overflow. Existing readable dashboard configurations matched their pre-showcase fingerprints. A dashboard already unreadable at baseline was not claimed as content-verified.

## Visual review and capture correction

The first image set was rejected during independent visual review for an exposed sidebar in phone images and clipped desktop bottoms. That unreviewed commit was removed from the mirrorable branch before public sync; GitHub read-back confirmed no gallery branch or screenshot directory. None of those rejected images is included here.

These replacement PNGs use browser-protocol capture after checking actual width, theme identity, sidebar exclusion and final-card bounds. Independent image inspection of every replacement is required before this gallery may be merged or synced publicly. The consultant quota notice and the ordinary helper's unavailable image reader were not counted as visual reviews.

## Open the showcase

On TEST1, open **Retro Space Showcase** in Home Assistant's sidebar. Ten tabs correspond to these styles. Previous/next controls move between views, with a quick comparison row linking Grand Tour, Orbital Blueprint and Space Terminal. The dashboard and its dedicated helpers are intentionally retained for inspection; stopping TEST1 does not delete them. TEST1 normally stays stopped when testing finishes, so start the test instance before opening the showcase.

The reusable [showcase configuration](../examples/test1-showcase.json) is a reference for the dedicated tester only. Its `retro_space_showcase` entities must exist or be replaced with your chosen entities before using a copy. It does not provision helpers, contains no credentials and must not replace an existing dashboard. The package's normal starter wizard remains the recommended path for your own household bindings.

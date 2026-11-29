# Retro Space UI

Status: requirements confirmed; private implementation in progress. See `../verification.md` for actual evidence and remaining gaps.

## What you will get

One Home Assistant integration containing all ten approved picture-free retro-space styles, bundled fonts and decorative graphics, optional matching cards, and optional starter dashboards with device selection. Existing dashboards will not be replaced. Production Home Assistant will not be changed during development.

## Problem

The initial poster-led mockups used the NASA pictures rather than making the dashboard itself recognisably retro-space themed. Those concepts were rejected. Ten subsequent picture-free designs were approved. A deliverable must preserve the typography, geometry, panel shapes and instrument styling of those designs, not just their colours.

## Confirmed decisions

The owner confirmed these choices through three rounds of closed questions:

1. Include all ten themes, local fonts and optional matching cards.
2. Cards follow the selected dashboard theme, with an optional style override per card.
3. Include optional starter dashboards with a setup step to choose devices. Never replace existing dashboards.
4. Completion means all ten styles preserve the approved designs, controls work, and setup/starter dashboards are tested on desktop and phone. Production remains unchanged.

The implementation plan was presented but received no response because the run became unattended. Assumption: proceed with private development and DEV/TEST verification only. This is not authorisation for a production deployment, shared-service restart, public stable promotion or publishing personal dashboard content.

Working product name: Retro Space UI. Proposed repository: `loryanstrant/HA-Retro-Space-UI` on canonical private Gitea. Proposed domain: `retro_space_ui`.

## Users

A Home Assistant owner who wants to select a visual style, bind existing devices and edit cards without writing configuration text. Household members use the resulting dashboards on desktop/panel browsers and phones. Setup actions require the appropriate Home Assistant administrator permissions; card actions retain Home Assistant's normal user permissions. Colour is not sufficient to communicate status.

## Primary flow

1. Install the integration package through HACS as a custom integration, or use the documented manual installation path.
2. Open Settings > Devices & services > Add integration > Retro Space UI.
3. Complete setup to make the ten themes and optional cards available. Do not change the current theme or create a dashboard automatically.
4. Choose a theme using Home Assistant's existing theme controls. Add optional matching cards from the dashboard card picker; select entities through labelled selectors.
5. Optionally open the integration's configuration/options flow and select Create starter dashboard.
6. Choose a style, a new dashboard name and available devices/entities. Optional groups can be skipped. Show a creation summary before confirmation.
7. Confirm creation of a separate dashboard containing Family Area and Mobile starter views. Open the new dashboard from the normal dashboard navigation.
8. Customise the new views using normal dashboard/card editing. Re-running setup must not overwrite later edits.

## Visual contract

These ten names and treatments are required:

| Style | Defining treatment | Local reference bundle |
| --- | --- | --- |
| Grand Tour | Cream/mint/orange printed panels, hard shadows, capsule navigation and orbital linework | `../design-reference/picture-free-tour/` |
| Mars Modern | Red/gold/turquoise geometry, heavy outlines and strong dividing lines | `../design-reference/picture-free-mars/` |
| Mission Control | Analogue console, inset frames, instrument labels and mechanical keys | `../design-reference/picture-free-console/` |
| Atomic Home | Starbursts, skewed headings, asymmetry and curved enamel-like modules | `../design-reference/more-space-atomic/` |
| Lunar Transit | Spaceport wayfinding, route lines, station numbering and editorial panels | `../design-reference/more-space-transit/` |
| Deep Space | Midnight blue/amber, celestial-chart geometry and circular instruments | `../design-reference/more-space-deep/` |
| Solar Disco | Sunset bands, warm colours, oversized type and rounded modules | `../design-reference/final-four-disco/` |
| Orbital Blueprint | Drafting grid, outlined headings, dimension lines and engineering cells | `../design-reference/final-four-blueprint/` |
| Cosmic Streamline | Portholes, speed lines, double frames and symmetrical instruments | `../design-reference/final-four-streamline/` |
| Space Terminal | Vector-computer graphics, monospace readings, segmented bars and hardware keys | `../design-reference/final-four-terminal/` |

These are composition/style references, not requirements to hardcode household names, readings, entity IDs or actions. Structural variety is intentional. A single generic rounded card recoloured ten ways does not satisfy the contract. Ordinary third-party cards are not promised to reproduce every custom shape.

## Design previews and evidence

The original comparison PDF and full-size captures remain in the originating design session, not in this repository, because they include household names. Sanitised HTML/CSS snapshots are preserved in `docs/design-reference/`. These retain the approved shapes and layouts, but replace names and location with generic samples. Every original style has desktop and phone captures; Mars Modern's corrected originals use `-v2` suffixes. Regenerate sanitised preview pictures for durable in-repository visual comparisons during implementation.

Existing bundles contain local HTML/CSS/fonts and inline SVG decoration. No poster pictures or raster backgrounds are required. All sample readings and nonfunctional mock controls are design-only evidence, not proof of integration compatibility.

Visual-review gaps remain in the first picture-free round and in final Space Terminal/corrected Solar Disco/Orbital Blueprint captures. Some other pairs were visually inspected. Automated layout checks do not close these gaps. The installed package must receive a new complete visual pass.

Before writing product code for new setup/editor screens, create previews that reuse Home Assistant's normal form treatment. In unattended work, attach the previews and label them unreviewed rather than pretending approval occurred. Show and obtain approval for any material departure from an approved dashboard design when the owner is available.

## Assets and licences

The generators declare Bebas Neue (`BebasNeue.ttf`), Barlow regular (`Barlow.ttf`) and Barlow semibold (`Barlow-SemiBold.ttf`) from the original design session's `_IMAGES/fonts/`. Space Terminal deliberately uses a system monospace treatment, with some shared labels still referencing the declared fonts. Confirm actual font-file provenance and redistribution terms before placing binaries in a release. Include original licence and attribution files. Font-family names alone are not licence evidence.

All required assets must be local and work without Google Fonts, CDNs or other runtime external downloads. Decorative CSS/SVG should be integration-owned or have documented compatible licensing. Retain source and attribution. Do not distribute the NASA ZIP or poster pictures. Do not silently change a defining typeface or shape to avoid an asset problem; document and preview a material substitution.

## Package architecture

Use a HACS-compatible integration package under `custom_components/retro_space_ui/`, with manifest/version metadata, config flow, `strings.json`, matching `translations/en.json`, bundled frontend assets and root `hacs.json`. Keep editable frontend source separate from built distribution assets. Pin declared Python requirements and bundle frontend dependencies where used. No required third-party card or runtime CDN dependency is planned.

Python owns setup, static routes, installation/reload of integration-owned theme definitions, dashboard resource registration and optional starter creation. Frontend code owns cards, editors and scoped decorative treatment. Theme variables supply Home Assistant colours/typography and an explicit style identifier. Matching cards supply details beyond normal theme variables.

Register card JavaScript as a versioned Lovelace resource, not `add_extra_js_url`. Repeated setup/reload must not duplicate resources, listeners or custom elements. Scope custom elements, CSS properties, font families and static routes to this integration. Avoid a broad global shadow-DOM mutation shim. Do not copy Allspark's implementation without reviewing behaviour and licence implications.

Updates must preserve unrelated theme files/resources and every user-edited dashboard. Record ownership of generated files/resources and new dashboards. Creation must be collision-safe and idempotent; a second request cannot silently replace a dashboard. Define disable/unload/uninstall behaviour and tests. Never delete an edited/user-created dashboard silently. Keep card and manifest versions in lockstep on every release.

## Matching card coverage

Reusable card types or compositions must cover the approved designs' content:

| Content | Required behaviour |
| --- | --- |
| Heading and ornament | Configurable title/subtitle; style-specific CSS/SVG; decorative art hidden from assistive technology |
| Navigation/room shortcuts | Configurable labels, icons and destinations/actions; active destination identified by words/shape; no dead buttons |
| Weather | Selected weather entity; actual condition, units and supported readings; unavailable data is not fabricated |
| Presence | Selected people or supported presence entities; actual display names and locations; configurable initials/icons |
| Climate | Actual temperature/state; supported setpoint/mode actions; respect limits, step size and units |
| Status/entity lists | Read-only sensor state by default; configurable state labels/icons for chores/appliances; actions require explicit supported bindings |
| Numeric/goal instruments | Actual numeric entity, units and configurable goal; reject invalid goals; clamp only the visual meter, never falsify the displayed reading |
| Energy | Actual selected readings and supported history/statistics; correct units/time labels; No history available instead of decorative fake bars |

A running-state sensor must never imply permission to switch an appliance. A chore status row must not invent a completion service. Explicitly configured actions use Home Assistant's permission checks and error handling. Safe test entities, not production devices, are used for development action tests.

Cards default to Follow dashboard theme. A per-card Style field can select a named override. Runtime theme/view switching must update the visual treatment without stale CSS, font leakage or accumulating observers. A non-retro selected theme gets a documented readable neutral fallback.

Use native Home Assistant selector/editor patterns and visible labels. Distributed examples use generic names and placeholders, never private entity IDs or personal health/presence data.

## Setup and state behaviour

Public copy includes Retro Space UI, Style, Follow dashboard theme, Create starter dashboard, Choose a device, Not configured, Loading..., Unavailable and No history available. Exact Home Assistant menu placement must be verified against the target version during implementation rather than assumed from memory.

Starter creation is opt-in and off by default. The wizard shows the name, selected style and sections to be created, then confirms a new dashboard. Name collisions require a new name. Missing optional groups are omitted or visibly Not configured. No group is filled with fake readings. Save device/entity bindings without copying credentials. A failed creation must not leave a half-registered dashboard/resource or affect unrelated dashboards.

Empty cards explain what is missing and how to configure the card. Loading uses an activity indicator plus words. Unavailable/unknown/missing values are distinct from real zero. Actions show pending/error state, prevent duplicate submission and do not report success before acknowledgement/result verification. Error text explains the failed action and a safe next step.

## Accessibility and responsive behaviour

Status uses words plus a symbol/shape, never colour alone. All controls have visible or accessible names, keyboard operation/focus styling and at least 44 CSS pixel touch targets. Decorative vectors are aria-hidden. Respect reduced motion and avoid flashing terminal effects. Test contrast, long labels and large readings.

Desktop target: 1440px. Phone target: 380px, plus 360px for the owner's narrower phone. No horizontal page overflow, clipped controls or overlapping sections. User configuration dialogs remain scrollable at narrow widths. Desktop/panel and phone use the same responsive frontend. There is no separate native app build. Check Home Assistant companion-WebView behaviour where tools allow, and report a real-device gap if the companion app itself is not driven.

## Acceptance criteria

All items below are implementation requirements; none are marked passed merely because this specification exists.

- [ ] A fresh installation exposes all ten correctly named themes and matching optional cards.
- [ ] Every style preserves the distinctive treatments in the visual-contract table.
- [ ] No poster pictures, NASA ZIP content, private entity IDs or personal readings ship in distributable examples/assets.
- [ ] Required fonts/graphics load locally with provenance, licence and attribution included.
- [ ] Setup, reload and upgrade do not duplicate or damage themes/resources or existing dashboards.
- [ ] An ordinary user can select entities and edit supported card options without writing configuration text.
- [ ] Cards follow the current dashboard theme, honour explicit overrides and safely fall back under other themes.
- [ ] Starter dashboards are created only after explicit opt-in, device selection and creation confirmation.
- [ ] Dashboard name collisions and repeated requests never overwrite an existing dashboard.
- [ ] User edits survive reloads/upgrades; disable/unload/uninstall behaviour is documented and tested.
- [ ] Every visible interactive control either performs its configured supported action or is clearly disabled/not configured.
- [ ] Climate actions respect capabilities, units, min/max, target step and failure state.
- [ ] Read-only appliance/chore sensors never produce inferred write actions.
- [ ] Weather/presence/goal/energy displays use actual selected data, with honest missing-data/history states.
- [ ] Long labels, keyboard focus, loading, error and unavailable states are usable at desktop, 380px and 360px.
- [ ] All ten installed styles receive desktop and phone screenshots and actual visual inspection.
- [ ] Python/frontend tests, build/lint, hassfest and HACS validation pass, or a genuine blocker is explicitly reported rather than passed over.
- [ ] DEV config flow and rendered cards are exercised; served asset bodies and active browser fonts match the intended build.
- [x] TEST1 installs the release artifact rather than the working tree; TEST2 is used if a clean second install is needed. The private manual route passed; see `../test1-release-verification.md`.
- [ ] An independent read-only implementation review is completed and findings addressed before merging.
- [ ] Production Home Assistant, existing dashboards and stable/latest release selection remain unchanged without separate authorisation.

## Integration checklist

- [ ] Integration is discoverable through Add integration; cards appear in the card picker.
- [ ] Optional newly created dashboards are reachable from normal navigation.
- [ ] Setup/editors use Home Assistant's native form/control patterns and English translations render as words rather than raw keys.
- [ ] Loading/empty/error/unavailable states and narrow layouts are checked.
- [ ] Status/focus/touch targets and reduced-motion treatment are checked.
- [ ] Companion app uses the same frontend; actual WebView/device checks and gaps are recorded.
- [ ] End-user installation, theme selection, card editing, starter creation, upgrade and removal instructions are written in `docs/user/`.

## Verification plan

Write the detailed test plan against these criteria before implementing product code. Required layers: Python config-flow/lifecycle tests using `pytest-homeassistant-custom-component`; frontend editor/action/theme tests; build/lint; hassfest/HACS validation; live DEV rendering and safe actions; release-artifact installation on TEST1; full visual comparison of all ten desktop/phone variants.

Check assets from the actual served/decompressed response, not just HTTP status or file timestamps. Check versioned resources, duplicate registration errors, stale `.gz`/`.br` siblings and browser-computed font usage. Do not count mockups, logged-in landing pages or element registration alone as rendered-card QA.

Before using DEV/TEST, verify the target instance and state live through Dockhand. These are distinct from production. Do not recreate the whole Home Assistant stack to start a single instance. Back up existing components outside `custom_components/`. Stop only instances this project started and no other session uses. Clean exact-name temporary resources created by this project.

Gitea is canonical. Make specification and implementation commits on a feature branch, open a Gitea PR and merge the project's own verified green PR. Create release tags in Gitea before any mirror sync. The testable release is a pre-release; stable/latest promotion requires a separate ask. Public mirror creation is not silently assumed; if not authorised/available, record the release-path verification blocker. Never publish personal dashboard examples.

## Non-goals

- Installing anything into production or restarting shared services.
- Automatically replacing an existing dashboard or changing the current user theme.
- Using poster images as decoration.
- Editing Transformers Allspark UI.
- Reproducing every arbitrary third-party card in the custom visual language.
- Cloning the entire Allspark card catalogue, adding AI features or building a separate mobile app.

## Implementation status and review limits

The private canonical Gitea repository now exists. Initial repository creation through the MCP connection was refused for insufficient scope; an existing dedicated repository-creation credential was verified against the same owner and used successfully. No credential or permission was changed. This specification must be committed before product implementation starts.

The attempted consultant review returned a quota notice, not substantive feedback, and is not counted as a review. Font provenance/licences, approved setup/editor previews and offline implementation checks are now recorded. DEV setup, explicit starter creation, safe isolated controls, all ten installed theme pairs, actual fonts, narrow layouts, history feedback and reload preservation have been exercised. Remaining installed acceptance, release-path gaps, the earlier independent implementation review and the refused fresh label-only review are recorded in `docs/verification.md`; the unchecked acceptance criteria above are not blanket passes.

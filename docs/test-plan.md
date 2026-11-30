# Retro Space UI test plan

Status: final-runtime offline, scoped DEV and private manual release-install checks on TEST1 pass. Public HACS delivery and actual-device coverage remain unverified. This plan precedes product code and tests the specification, not merely the existence of files. Implementation records must name actual commands, artifacts, target versions, results and gaps.

## Package and assets

- Run hassfest and HACS validation; assert manifest domain/path/version and translation parity.
- Build frontend distribution from editable source; lint/test the build and installable archive.
- Check the actual archive contains every runtime asset and no personal identifiers or secrets.
- Verify font provenance/licence/attribution, hashes, local font-face paths and offline font loading.
- Assert all ten names and style identifiers exist. Check each defining decoration/shape, not only palette tokens.

## Python integration lifecycle

Use pytest-homeassistant-custom-component, with real HA fixtures where possible.

- First config flow succeeds; repeated setup/reload is idempotent; unsupported/invalid input produces useful translated errors.
- Only integration-owned theme files/resources change; unrelated themes/resources and selected user theme survive.
- Startup scheduling handles HA/Lovelace readiness without resource races or duplicate registration.
- Disable/unload/reload and failures clean up owned listeners correctly; re-enable works.
- Upgrade preserves user-edited dashboards and entity bindings.
- Permissions prevent unauthorised setup/dashboard creation.

## Starter dashboards

- Initial setup creates no dashboard by default.
- Device/entity selectors permit optional groups to be skipped; absent groups never receive sample readings.
- Creation summary matches the chosen style/name/sections. Only explicit confirmation writes a new dashboard.
- Collision, duplicate confirmation, interrupted creation and simultaneous requests never overwrite a dashboard.
- Creation failure rolls back this attempt's owned state without affecting unrelated state.
- Family Area and Mobile views are reachable; subsequent edits survive options/reload/upgrade.

## Frontend behaviour

- Card picker registrations and visual editors work with entity selectors and versioned resources.
- Theme inheritance, override and neutral fallback update during runtime/view switches without stale observers or global CSS leakage.
- Weather/presence/status/goal/energy values match fixture states and configured units; unknown/unavailable is never zero.
- Climate actions respect capabilities, min/max, step size, target units and pending/error state. Exercise success, rejection and failure.
- Read-only appliance/chore sensors issue no writes. Supported actions require explicit binding and normal HA permission checks.
- Navigation resolves intended views; invalid/missing targets show an actionable configuration state rather than a dead button.
- Goal rendering handles zero/invalid goals and out-of-range actual values honestly.
- Energy history shows actual supported data with units/time labels, or No history available; no static fake bars.
- Long/escaped labels, invalid config and entity removal do not inject HTML or break sibling cards.
- Loading/pending/failure/unavailable states have words and symbols, accessible names, visible keyboard focus and safe retries.

## Visual and live DEV checks

- Render setup/editor previews using native HA patterns before implementing unseen screens; unattended previews remain labelled unreviewed.
- Inspect every style at 1440px desktop and 380px phone; repeat tight/long-label/control cases at 360px.
- Compare installed cards with the sanitised approved references: typography, geometry, card composition, spacing and decorative treatment.
- Check no horizontal overflow, clipping, overlap or targets under 44px; check keyboard and reduced-motion behaviour.
- Save and actually inspect screenshots of all ten styles, including empty/error/unavailable states. Record the image paths.
- Against a live checked DEV target, run setup/reload, theme switching, card edits, safe test actions and starter creation. Verify resulting state, not just successful responses.
- Verify served/decompressed JS/CSS/font bodies and browser font use; inspect browser errors and HA logs.
- Check companion WebView if available; otherwise explicitly record actual-device coverage as missing.

## Release-path test and review

- Install the published pre-release artifact, or private draft artifact for the documented manual route, into checked TEST1, not the working tree; use TEST2 if a fresh install is needed.
- Verify archive/release/tag identity and actual served build on the tester.
- Require an independent read-only diff review; fix findings and record verified CI/local gates before merging.
- Do not promote stable/latest or touch production without separate authorisation.
- Stop only project-started DEV/TEST instances that no other session uses. Clean only exact-name temporary resources this project created.

## Current evidence

Offline HA baseline tests, frontend state/capability/editor tests, build/lint/archive checks and official hassfest have run. Installed DEV setup, explicit starter creation, collision rejection, unchanged existing dashboards, native editor inheritance and isolated QA controls have successful evidence. All ten installed themes have inspected desktop-and-phone evidence. Narrow-phone long-heading/touch-target checks, actual glyph fonts, installed history retry/error/empty states, target reload preservation and final editor labels are recorded. The downloaded private release passed TEST1 setup, served-body comparison, starter creation, reload preservation and exact cleanup; see the [release-test receipt](test1-release-verification.md). Public HACS delivery, actual companion-device coverage and exhaustive real-device/accessibility coverage remain explicit gaps. The earlier private-install receipt did not include TEST1 paired screenshots. Subsequent mixed-card testing on Home Assistant 2026.11.0 and Retro Space UI 0.1.2 covers all ten view themes with eight built-in card types, four Mushroom types, Button Card, Mini Graph Card and a matching Retro Space status card. All fifteen rendered at 1440px and 380px, with 360px fitting checks. Twenty screenshots and observed contrast failures are recorded in [card compatibility](card-compatibility.md). Overall light/dark preference was exercised on four representatives; remaining dark-appearance ratios are calculations, not a full photographed matrix. Two built-in Entities controls were operated and restored; other custom-card actions were not exercised. This report changes no runtime code. See [the verification record](verification.md) for exact commands, image paths, blockers and cleanup ownership. Static sources and design previews are not installed QA. The earlier independent implementation review is recorded separately; a fresh label-only review was refused before dispatch.

## Mixed-card contrast regressions

For the 0.1.3 patch, test editable/built theme parity, explicit input foreground/background tokens in all ten definitions, and ordinary-text contrast of at least 4.5:1. Mars Modern secondary text must pass on both its unchanged red page and cream card backgrounds. The installed retest must measure all ten view themes in both actual overall appearances at 1440px and 380px, plus 360px fitting checks. Verify actual painted input fill, the unit suffix secondary-text colour, and subtitle background, representative focus/hover and theme switches, numeric state changes/restoration, and unchanged unrelated dashboard configurations/resources after reload and cleanup. Source-level contrast tests alone do not establish installed compatibility; keep the 0.1.2 findings until installed evidence replaces them.

## Release automation regressions

Before implementing release automation, define and exercise: read-only validation and strict HACS checks; published-release-only packaging; complete deterministic integration-only archives; missing/extra/nested/duplicate/mismatched zip-file rejection; matching version/test-tag acceptance and wrong-version rejection; public manifest URLs, local branding and licence inclusion; generated-build drift; and download checksum/byte comparison. Run the real HA fixtures, frontend lint/build/tests, Ruff and official hassfest. Record hosted HACS and actual published-download checks separately rather than counting local schema checks as hosted delivery. See [release operations](releases.md).

## Hover and focus follow-up

The 0.1.3 normal-state matrix does not cover the default hovered/focused background. The 0.1.4 patch must verify `ha-color-form-background-hover` is consumed by the actual input in every theme, both appearances and desktop/phone widths, with actual foreground and painted fill contrast at least 4.5:1. Check that normal theme colours and layouts remain identical apart from this added input-state token and versioned resource URLs. Repeat controlled value restoration and exact integration reload preservation.

Final 0.1.4 installed evidence: all ten live theme objects and served assets match the candidate. Rest/hover/focus colour measurements and focused control screenshots cover both appearances at 1440px and 380px; all input values and units meet 4.5:1 with actual painted backgrounds. Earlier normal-state screenshot colours are unchanged. Actual 360px measurements contain fifteen cards without horizontal overflow. The built-in input value change/restoration was confirmed against real state. Keyboard reachability was checked, not an exhaustive focus-indicator audit. Cleanup/reload preservation is recorded separately.

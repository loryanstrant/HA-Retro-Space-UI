# Retro Space UI - Project Instructions

<!-- navgen:start-here:begin -->
## Start here (generated)

1. Read [NAVIGATION.md](NAVIGATION.md) - the repository map: docs, headings,
   entry points, public symbols, operations.
2. Use [`.agent/navigation.json`](.agent/navigation.json) when structured paths
   are easier to consume than prose.
3. Use the Gitea MCP server for live state: issues, pull requests, CI results.

Do not hand-edit `NAVIGATION.md` or `.agent/navigation.json`; they are generated
by navgen (`tools/navgen/navgen repo` in dev-standards) and refreshed nightly.
<!-- navgen:start-here:end -->


## Goal and contract

Home Assistant custom integration `retro_space_ui`: ten picture-free retro-space themes, local fonts and SVG/CSS decoration, optional matching cards and opt-in starter dashboards. Gitea is canonical; the repository is private. Read `docs/specs/retro-space-ui.md` before implementation. Write a test plan before product code. The sanitised design sources are in `docs/design-reference/`.

## Boundaries

- Preserve all ten distinctive designs; do not reduce the collection to palette swaps.
- Never place NASA poster pictures in dashboards or ship personal names, entity IDs, readings or credentials in examples.
- Do not modify Transformers Allspark UI. Its source is only a structural reference.
- No production installation, dashboard replacement, shared-service restart or stable/latest promotion without separate authorisation.
- Starter creation is optional, explicit and collision-safe; updates must preserve user edits and unrelated resources.

## Implementation

- Use HACS integration layout and config flow; ship matching `strings.json` and `translations/en.json`.
- Scope resources, routes, custom elements and CSS. Register card JavaScript as a Lovelace resource, not `add_extra_js_url`.
- Cards follow the selected theme with an optional override. Use native entity selectors/editors and real device state.
- Never infer appliance write actions from running-state sensors. Respect climate capabilities, bounds, temperature step and units.
- No fake history or sample readings on installed live cards. Missing data must be explicit.
- Verify font provenance/redistribution licences before committing font binaries or releasing. Bundle dependencies locally, not from CDNs.
- Keep manifest and every card version in lockstep. Keep editable frontend source separate from built assets.
- Keep this file and `.github/copilot-instructions.md` in sync.

## Verification and operations

- Run pytest with `pytest-homeassistant-custom-component`, frontend tests/build/lint, hassfest and HACS validation. Record gaps honestly.
- Look at real rendered cards/setup at desktop 1440px and phone 380px, plus 360px layout checks. All ten installed styles require screenshots and visual inspection. Mockups are not installed-package QA.
- DEV/TEST instance operations use Dockhand MCP, checked live, by container name. Expected DEV/TEST environment is 3; production `HomeAssistant` is separate and forbidden here. Verify before writes.
- Use only the documented recursive component-copy exception over SSH; backups stay outside `custom_components/`. Do not recreate the whole HA stack to start one tester.
- TEST1 installs the published release artifact, not the working tree. Report release-path blockers if a public test mirror is not authorised/available.
- Stop only instances this project started and no other session uses. Delete only exact-name temporary resources this project created.
- Obtain independent read-only implementation review before merging. Open a Gitea PR and merge this project's own green PR; never merge on GitHub.
- Create tags in Gitea first. Publishing a test pre-release and stable/latest promotion are different actions; promotion asks.

## Documentation

Keep the specification, test plan, user instructions, changelog and architecture decisions aligned. Do not claim the integration is built, installed or checked until that exact result is verified. During unattended runs, attach previews and flag unreviewed design changes rather than inventing approval.

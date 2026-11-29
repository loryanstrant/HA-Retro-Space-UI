# Verification record

Development in progress. This record deliberately separates offline results from installed-package evidence.

## Offline evidence (30 November 2026, AEDT)

- Exact upstream font binaries match all three approved originals by SHA-256. Original OFL licences and attribution are bundled; see [font provenance](font-provenance.md).
- `devenv --link` builds the isolated pinned test environment. Local Python is 3.12; `pytest-homeassistant-custom-component==0.13.205` supplies HA 2025.1.4, with its exact frontend package. This is a baseline, NOT the DEV target.
- `.venv/bin/python -m pytest -q --tb=short --disable-warnings`: 49 tests passed at this milestone, including real frontend/Lovelace collections, collisions, preservation, rollback, wrapped handler compatibility and font/translation packaging checks.
- `node --test tests/frontend/*.test.js`: 25 state/capability, editor and card lifecycle tests passed, including deferred-request/action regressions. Real browser action/editor coverage remains outstanding.
- `npm run build` and `python scripts/package.py`: local-only frontend build and deterministic integration-root ZIP created. Archive root, translations and every font/licence hash verified from archive contents.
- Python lint passes after formatting. Official hassfest passes without warnings using `ghcr.io/home-assistant/hassfest:latest` against the verified host worktree mount. HACS official validation remains unrun because the required public repository/release path is not authorised.

## Design previews

Revised setup/editor proposal: `_IMAGES/setup-editor-plain-labels-d8cbb79538674df79bbc274ded2c3b79-1440x1000.png` and `-380x800.png`. Both are proposals, not built UI. The owner explicitly approved this revised design through the parent session. Design approval is not installed verification or deployment authorisation. Phone browser capture `_IMAGES/mcp-browser_take_screenshot-1795957684951886742-1-f03bedbe.png` was visually inspected; labels fit and phone page had no horizontal overflow. Desktop browser transport terminated; that check did not pass. Consultant returned only a quota notice, not a visual review.

## Live boundaries and gaps

Live Dockhand environment 3 listed HomeAssistant-DEV as `created`, with image label HA 2026.11.3. DEV was started by this project and the component copied after confirming no existing Retro Space UI component. Initial setup form completed, but the entry remained in setup_retry due to our use of a removed frontend constant re-export. The import was corrected to homeassistant.const and regression-tested. The next routed restart returned an uncertain DiscoveryError. A later exact process-start check proved that restart had not occurred. A fresh Dockhand DEV-only restart succeeded; actual WebSocket state now reports loaded, ten themes and both resources. The parent independently observed the same loaded registrations. TEST1/TEST2 remain untouched. Production is outside scope.

Pending: installed setup/editor verification, real target config/options flow, resource/theme reload, safe actions, starter creation/collision, served decompressed asset bodies, browser-used fonts, all ten installed styles at 1440px and 380px plus 360px checks, keyboard/accessibility and companion-WebView coverage. Mockups do not count as those checks.

Private manual release-artifact testing on TEST1 will use a Gitea draft with an attached integration ZIP, downloaded rather than host-copied from the working tree. This route does not require a public mirror. Public HACS/GitHub delivery remains unauthorised/unverified; no mirror is created. No TEST1 result is claimed yet.

Independent read-only checkpoint review completed; its four findings were fixed with regressions. See [review evidence](review-checkpoint.md). No second review or parent diff QA is claimed. A source-equivalence regression verifies that the generated CSS literal exactly matches the complete editable stylesheet that was reviewed. [Draft HA-Retro-Space-UI #2](https://gitea.strant.casa/loryanstrant/HA-Retro-Space-UI/pulls/2) is open, not merged. Project-started DEV remains running during the ongoing installed test; it must be stopped when this project finishes unless shared use requires leaving it running. The exact temporary preview process and disposable hassfest image were removed after checking.

## Installed native editor checkpoint

On HA 2026.11.3, the installed bundle registers both card and editor elements. A browser-only panel uses real HA native forms and the real DEV hass object; no saved dashboard is altered. Actual ha-form value-changed events verify that unrelated title edits retain omitted nested style, explicit auto is saved and passed through to the runtime child, and choosing inherit removes the override. Filling the visible Title field at 380px updates the nested config without losing inheritance; measured panel horizontal overflow is false. Desktop screenshot `_IMAGES/mcp-browser_take_screenshot-1795980466866981488-1-74ab0501.png` was visually inspected. This is installed component/editor evidence, not starter-dashboard or action QA.

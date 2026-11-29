# Verification record

Private development remains incomplete. Offline checks, installed DEV behaviour and release-path acceptance are separate results. No production or stable-release approval is implied.

## Offline evidence (30 November 2026, AEDT)

- Exact upstream font binaries match all three approved originals by SHA-256. Original OFL licences and attribution are bundled; see [font provenance](font-provenance.md).
- `devenv --link` builds the isolated pinned environment. Local Python is 3.12; `pytest-homeassistant-custom-component==0.13.205` supplies HA 2025.1.4 and its exact frontend package. This is a baseline, NOT the DEV target.
- Evidence checkpoint before the retry fix: `npm run build`, `npm run lint`, `npm test`, `.venv/bin/python -m pytest -q --tb=short --disable-warnings`, `.venv/bin/ruff check custom_components tests scripts/package.py` and `python scripts/package.py` all pass. Python: 49 tests. Frontend: 25 tests.
- Coverage includes real baseline Lovelace collections, setup/reload/unload, collisions, preservation, rollback/native-edit races, target compatibility adapter, font/translation packaging, editor inheritance, deferred history, stale action results and duplicate layout slots. Baseline tests do not prove target-version compatibility.
- The build produces a dependency-free frontend and deterministic integration-root ZIP. Archive root, translations and bundled font/licence hashes were checked at the earlier packaging checkpoint. The final command rebuilt `dist/retro_space_ui.zip`; that local archive is not evidence of release installation.
- Official hassfest passed without warnings at the earlier checkpoint using `ghcr.io/home-assistant/hassfest:latest` and the verified worktree mount. HACS official validation remains unrun; public GitHub/HACS delivery has not been authorised or tested.

## Design previews

Revised setup/editor proposals are `_IMAGES/setup-editor-plain-labels-d8cbb79538674df79bbc274ded2c3b79-1440x1000.png` and `-380x800.png`. The owner explicitly approved this revised design through the parent session. These are proposals, not built UI or deployment authorisation. Consultant quota responses are not counted as reviews.

## Installed DEV target and boundaries

Dockhand environment 3 on BLASTER reports HomeAssistant-DEV running HA 2026.11.3. DEV was started by this project. No existing Retro Space UI component was present before the component copy. An initial setup_retry caused by a removed frontend constant re-export was corrected and regression-tested. After verifying an uncertain restart had not occurred, a fresh DEV-only Dockhand restart succeeded. WebSocket state then reported the integration loaded, ten themes and both Lovelace resources; the parent independently observed those registrations.

No production operation occurred. TEST1 was used only for the separately recorded private release-path attempt and is stopped; no successful release-install acceptance is claimed. TEST2 remains untouched and stopped. The private Gitea draft archive was independently checked by the parent, but an available archive is not an installed-package result. Public mirror creation and stable/latest promotion remain outside scope.

## Installed setup, editor and safe controls

The saved successful browser results from this session establish the following on DEV:

- Native options open with Create starter dashboard off by default. Desktop dialog and 380px full-screen dialog were captured; the phone dialog measured no horizontal overflow. Choosing optional devices uses native entity selectors. The creation summary requires a separate confirmation; submitting without confirmation stayed on that step with a validation error.
- An explicitly confirmed temporary starter created separate Family Area and Mobile views with the selected theme and bindings. Before creation, all five existing dashboards had configurations captured. Afterwards, none of those configurations changed. A repeat request with the same name returned `dashboard_exists`, and exactly one temporary dashboard remained.
- Installed native `ha-form` value-changed events preserved omitted nested style during unrelated edits, saved explicit `auto`, passed `auto` to the runtime child and removed the override on selecting inheritance. A visible Title edit at 380px retained inheritance and measured no panel overflow. Screenshots: `_IMAGES/mcp-browser_take_screenshot-1795980466866981488-1-74ab0501.png` (desktop) and `_IMAGES/mcp-browser_take_screenshot-1795980534983715684-1-713e6cdd.png` (phone).
- Isolated QA climate control changed a helper-backed target from 20 to 20.5 and reported State updated after the observed state change. Heat mode changed only the QA relay to on. Increment/decrement controls were disabled at the configured upper/lower bounds. An explicitly bound QA status action changed that relay from on to off. No household device action was used.
- The temporary dashboard contains all nine card kinds: heading, navigation, weather, presence, climate, status, energy, goal and shortcuts. Missing selections remain explicit; this does not establish real weather, presence or recorded-history correctness.

Setup screenshots: `_IMAGES/mcp-browser_take_screenshot-1795980980949217549-1-1c007a72.png` (desktop optional starter), `_IMAGES/mcp-browser_take_screenshot-1795981055504818019-1-06578f8b.png` (phone optional starter), `_IMAGES/mcp-browser_take_screenshot-1795981341785873350-1-459a1af5.png` (name/style), `_IMAGES/mcp-browser_take_screenshot-1795981592359043307-1-4e15d633.png` (native entity selector), `_IMAGES/mcp-browser_take_screenshot-1795981713515495053-1-b68ed078.png` (explicit confirmation).

These image paths are session artefacts, not shipped product assets. The shorter final label Use layout style passes offline tests but has not received a fresh installed screenshot; the editor screenshots show its longer preceding wording.

## Installed theme screenshot matrix

Screenshots use desktop 1440x1000 and phone 380x800, the repository's configured screenshot sizes. Each recorded measurement below found no overflowing card root. Geometry/style identifiers changed on the installed dashboard, not merely in a mockup. The first six paired styles were visually inspected during the earlier pass; this continuation audited their saved measurements and paths rather than claiming a new visual inspection.

| Style | Desktop session image | Phone session image | Evidence limit |
| --- | --- | --- | --- |
| Grand Tour | `mcp-browser_take_screenshot-1795982074928209623-1-fa2c5b2a.png` | `mcp-browser_take_screenshot-1795982139281042715-1-51ef0a14.png` | Both captured; no measured card overflow |
| Mars Modern | `mcp-browser_take_screenshot-1795982350267733611-1-0a9c17c6.png` | `mcp-browser_take_screenshot-1795982415689174133-1-676899a4.png` | Both captured; no measured card overflow |
| Mission Control | `mcp-browser_take_screenshot-1795982453349489402-1-8178f87d.png` | `mcp-browser_take_screenshot-1795982529480657948-1-63c9d412.png` | Both captured; no measured card overflow |
| Atomic Home | `mcp-browser_take_screenshot-1795982588189782174-1-0a725c4d.png` | `mcp-browser_take_screenshot-1795982897237573747-1-0bf95b7d.png` | Both captured; no measured card overflow |
| Lunar Transit | `mcp-browser_take_screenshot-1795982969081497003-1-e4a66aac.png` | `mcp-browser_take_screenshot-1795983001086664424-1-a56cc5dd.png` | Both captured; native fixed toolbar hidden only in browser for unobstructed image |
| Deep Space | `mcp-browser_take_screenshot-1795983040514687721-1-a881a5be.png` | `mcp-browser_take_screenshot-1795983141612595501-1-0949706a.png` | Both captured; no measured card overflow |
| Solar Disco | `mcp-browser_take_screenshot-1795983187123657283-1-f282e4df.png` | Pending | Desktop captured/measured; final pair inspection incomplete |
| Orbital Blueprint | Pending | Pending | Installed acceptance incomplete |
| Cosmic Streamline | Pending | Pending | Installed acceptance incomplete |
| Space Terminal | Pending | Pending | Installed acceptance incomplete |

All matrix images are under this session's `_IMAGES/`. Long-label/control edge checks at 360px remain outstanding. No actual companion app/WebView test was performed.

## Font evidence and limits

On the installed Grand Tour dashboard, `document.fonts` reported all three faces loaded: Retro Space Display weight 400 and Retro Space Barlow weights 400/600. Computed heading/body family declarations matched Retro Space Display and Retro Space Barlow respectively. Those observations establish loaded faces and requested CSS families, NOT the actual glyph font used for every rendered label. Platform-font/glyph inspection remains an acceptance gap. The retry follow-up below records final served/decompressed asset equality. Space Terminal's intended monospace rendering is also unverified.

## Blockers and remaining acceptance

A fresh continuation first probed the browser read-only and found `about:blank`. The next exact discovered `playwright/playwright-browser_run_code_unsafe` action, intended only to reopen the temporary DEV dashboard, was refused by the router with `DiscoveryError: router search failed; use explicit selection, not guessed tools; no automatic retry`. No automatic retry, login replay, dashboard save or restart followed. This is an action-transport failure, not evidence that Home Assistant is unavailable.

Remaining: Solar Disco phone and final pair inspection; Blueprint/Streamline/Terminal both widths; 360px edge cases; actual glyph fonts; native reload/resource preservation on target; real history/error/empty-state checks; full keyboard/focus/touch-target/contrast checks; installed release-artifact acceptance on TEST1; HACS delivery validation; companion-WebView coverage.

The existing independent implementation review and fixed findings are in [review-checkpoint.md](review-checkpoint.md). A fresh read-only review of the pending four-substitution label change was refused before dispatch because writer recovery is pending. The named recovery journal confirms the prior editor/test file writes and lists preserved Python/test cache changes; no recovery journal was modified. This is not a completed second review. A tiny consultant fallback also returned only a quota notice (job `76628752-c9da-4980-8d35-575fdf602faa`), not findings. The parent subsequently read the full `8082a9e` diff and reported no findings for the trivial label change; this is not review or installed acceptance of the later retry fix.

[Draft HA-Retro-Space-UI #2](https://gitea.strant.casa/loryanstrant/HA-Retro-Space-UI/pulls/2) must remain unmerged pending installed acceptance and parent QA.

## Cleanup handoff

At the live continuation check: DEV running, TEST1/TEST2 stopped. DEV is retained for ongoing acceptance by the parent session, not silently shut down while work remains active. No TEST1/TEST2 start or restart was performed in this continuation. Earlier temporary preview process and disposable hassfest image were removed. No new container, volume, server or build cache was created by this continuation.

Before project completion, remove only confirmed project-owned QA resources: temporary dashboard title `Retro Space QA f1b338`, id `retro_space_retro_space_qa_f1b338`, URL path `retro-space-retro-space-qa-f1b338`; QA entities `climate.retro_space_qa_f1b338_climate`, `input_boolean.retro_space_qa_f1b338_relay`, `input_number.retro_space_qa_f1b338_temperature` and `sensor.retro_space_qa_f1b338_reading`. Resolve owning helper/config entries live before removal; never infer ownership from a name filter. Preserve unrelated dashboard contents, helpers and the integration's ownership ledger. Cleanup has not been verified and is not claimed complete. Stop DEV through Dockhand only once the parent finishes and confirms no other session needs DEV.

## Confirmed history retry follow-up (30 November 2026, AEDT)

This finding is separate from the earlier 49-Python/25-frontend-test receipt. Both this session and the parent reproduced the old retry behaviour with the real card class and a deferred history response: retry retained an empty history array, did not schedule Loading feedback and allowed the retry handler to start another request by clearing its key.

The fix tracks an in-flight history request independently of its cached key, sets history to Loading and schedules feedback before awaiting, and guards the actual retry handler before clearing the key. Reconfiguration and disconnect invalidate the generation and release the pending guard so a replacement is possible. An obsolete result cannot clear the replacement's pending guard. The regression also verifies that repeated retry clicks do not cause an extra automatic fetch after the first response completes.

Two new frontend regressions failed before the fix and pass afterwards. Current offline gate: `npm run build`, `npm run lint`, `npm test` (27 passed), `.venv/bin/python -m pytest -q --tb=short --disable-warnings` (49 passed), Python lint and `python scripts/package.py` all pass. Existing reconnect coverage still proves replacement after disconnect. This is offline rendered-markup/lifecycle evidence, not a newly completed installed screenshot test.

DEV's frontend was checked for compressed siblings (none), backed up outside custom_components at `/config/_component_backups/retro_space_ui_frontend_f1b338_20261129T204032Z`, then updated using the documented recursive directory-copy exception. No Home Assistant restart occurred. The first copy's cleanup failed after copying because docker cp created root-owned temporary backup files; that exact staging directory was inspected and removed with sudo. The final retry-handler revision was then copied, and its distinct staging directory was removed by its cleanup trap. No copy with an uncertain outcome was replayed.

The actual served/decompressed module, font CSS, theme JSON and all three font binaries match the final editable build's generated files byte-for-byte. The six asset hashes and encoding results are in session artefact `_IMAGES/dev-served-history-retry.json`. This closes served-body equality only, not browser rendering or glyph-font acceptance.

Fresh explicit native browser navigation succeeded but redirected to DEV sign-in; previous browser authentication did not survive. A single consuming `ha-dev-token` placeholder call was refused before dispatch by this session's reader with You are not logged in. No token was printed, no query result was obtained, no further read or unlock prompt followed. The proposed real QA query is restricted to `sensor.retro_space_qa_f1b338_reading`. Whether actual compact rows contain lc without lu remains a hypothesis; the parser is unchanged and no timestamp-format defect is claimed.

A bounded read-only review attempt for the retry diff was refused before dispatch by the same pending writer-recovery guard. The journal was not modified and the helper was not retried. The full source/test/generated diff is session artefact `_IMAGES/history-retry-review.diff` for parent independent QA. The earlier label-only review does not cover this new behaviour. Installed retry/error screenshots and the remaining visual/history checks remain outstanding.

# Verification record

DEV verification is completed for the private implementation within the scope below. The later [TEST1 manual release-install check](test1-release-verification.md) also passes and supersedes the historical credential blocker recorded below. Public HACS delivery and physical-device coverage are not passed. Production and stable/latest selection remain unchanged.

The final runtime is `7cca2fdeea8fa1ae5b8f7acbc8deaee438c5b4c7`. Later evidence-only commits do not change its installable files. [Machine-readable evidence](verification-evidence.json) records exact screenshot dimensions, glyph fonts, narrow-layout measurements, asset hashes, retry/reload results and cleanup.

## Offline and independent checks

- Final runtime gate: `npm run build`, `npm run lint`, `npm test` (27 passed), `.venv/bin/python -m pytest -q --tb=short --disable-warnings` (49 passed), `.venv/bin/ruff check custom_components tests scripts/package.py` and `python scripts/package.py` pass. The parent independently reproduced the runtime bundle, tests, lint and package from the immutable final commit.
- The Python baseline is HA 2025.1.4, supplied by the pinned pytest plugin on Python 3.12. Baseline tests are not target compatibility proof. Installed checks below ran on DEV HA 2026.11.3.
- Official hassfest passed without warnings at the earlier implementation checkpoint. Official HACS validation/public delivery remains unrun and is not represented as green.
- Font provenance/licences and exact original binary hashes are recorded in [font-provenance.md](font-provenance.md). The installable archive contains local runtime assets and licences, not session screenshots or household dashboard data.
- The earlier 49-Python/25-frontend receipt predates the history retry correction. The two new retry regressions failed before the fix and pass afterwards; the final frontend total is 27. Earlier checkpoint review findings were fixed with regressions. The parent read and independently tested the retry fix at `17425bb` and the final scoped Streamline change at `7cca2fd`, with no new code findings. See [review-checkpoint.md](review-checkpoint.md). Fresh helper review attempts were refused before dispatch by writer recovery; consultant quota notices are not reviews. Parent final documentation QA is still required before merge.

## Installed setup, starter and controls

The project started DEV after live Dockhand environment 3 verification. Initial setup exposed ten themes and two Lovelace resources without creating a dashboard or selecting a user theme. An initial removed-constant import error was fixed and regression-tested; the corrected entry loaded on target. An uncertain restart was checked before a fresh DEV-only restart; no uncertain action was blindly replayed. No production or shared-service restart occurred.

Installed native setup/editor checks established:

- Create starter dashboard is off by default. Native optional entity selectors work, and the summary requires a separate explicit confirmation. Submitting without confirmation remains on that step with an error.
- Confirmed creation produced a separate Family Area and Mobile starter with selected bindings. All five pre-existing dashboard configurations captured before creation were unchanged afterwards. A repeat name returned `dashboard_exists` and did not duplicate or replace the dashboard.
- Native editor events preserve omitted nested style on unrelated edits, retain explicit Follow dashboard theme, and remove an override when inheritance is selected. A visible phone Title edit retained inheritance. Final installed native forms display Use layout style at desktop and phone widths without overflow. The final captures use a browser-only panel containing the real installed editor and real hass object, not a saved dashboard change.
- Isolated QA climate controls changed a helper-backed target by its actual step, confirmed the resulting state, respected upper/lower bounds and changed only the QA relay for mode/action tests. A status sensor did not infer a write action. No household device action was used.
- All nine card kinds rendered in the temporary starter. Weather and presence were explicitly Not configured, not fictional readings. Energy and goal cards used the real QA helper/sensor state.

Final editor screenshots: `_IMAGES/mcp-browser_take_screenshot-1795986215438815819-1-7ebd51d8.png` (1440x1000 viewport) and `_IMAGES/mcp-browser_take_screenshot-1795986233865184039-1-d0567fec.png` (380x800 viewport). Both were visually inspected. Earlier setup, selector and confirmation captures remain in the session artefacts and prior commit history.

## Installed theme matrix

All ten pairs were captured and visually inspected. Desktop viewport is 1440x1000; the element screenshots crop the 1184px dashboard content beside Home Assistant's 256px sidebar. Phone viewport is 380x800 and dashboard crop width is 380px. Full-content image heights may exceed viewport heights. The JSON includes each PNG's actual IHDR dimensions, checked independently by the parent. Representative final Terminal measurements matched window, visualViewport and CDP layout widths in the same call.

A transient 800px browser layout did not match the recorded desktop viewport and was not accepted as desktop evidence. Cycling the two required viewport sizes restored agreement before recapture. No shared-browser restart occurred. The native fixed toolbar was hidden only in the browser for unobstructed tall element captures; no saved dashboard setting changed.

| Style | Desktop session image | Phone session image | Result |
| --- | --- | --- | --- |
| Grand Tour | `mcp-browser_take_screenshot-1795982074928209623-1-fa2c5b2a.png` | `mcp-browser_take_screenshot-1795982139281042715-1-51ef0a14.png` | Inspected; no card overflow |
| Mars Modern | `mcp-browser_take_screenshot-1795982350267733611-1-0a9c17c6.png` | `mcp-browser_take_screenshot-1795982415689174133-1-676899a4.png` | Inspected; no card overflow |
| Mission Control | `mcp-browser_take_screenshot-1795982453349489402-1-8178f87d.png` | `mcp-browser_take_screenshot-1795982529480657948-1-63c9d412.png` | Inspected; no card overflow |
| Atomic Home | `mcp-browser_take_screenshot-1795982588189782174-1-0a725c4d.png` | `mcp-browser_take_screenshot-1795982897237573747-1-0bf95b7d.png` | Inspected; no card overflow |
| Lunar Transit | `mcp-browser_take_screenshot-1795982969081497003-1-e4a66aac.png` | `mcp-browser_take_screenshot-1795983001086664424-1-a56cc5dd.png` | Inspected; no card overflow |
| Deep Space | `mcp-browser_take_screenshot-1795983040514687721-1-a881a5be.png` | `mcp-browser_take_screenshot-1795983141612595501-1-0949706a.png` | Inspected; no card overflow |
| Solar Disco | `mcp-browser_take_screenshot-1795985969369272117-1-5e33725f.png` | `mcp-browser_take_screenshot-1795985179495972610-1-ea2654bc.png` | Inspected; no card overflow |
| Orbital Blueprint | `mcp-browser_take_screenshot-1795985200826817929-1-521df84b.png` | `mcp-browser_take_screenshot-1795985225804112104-1-69727198.png` | Inspected; no card overflow |
| Cosmic Streamline | `mcp-browser_take_screenshot-1795985445956550936-1-c56535c5.png` | `mcp-browser_take_screenshot-1795985476949929392-1-2ad61fad.png` | Inspected; no card overflow |
| Space Terminal | `mcp-browser_take_screenshot-1795985534853534946-1-9b0c27a2.png` | `mcp-browser_take_screenshot-1795985558231202712-1-4f1fcdc2.png` | Inspected; no card overflow |

All matrix image files are under this session's `_IMAGES/`; they are audit artefacts, not distributed product images. Cosmic Streamline's first desktop capture revealed a light heading crossing its curved dark edge. A single scoped alignment rule corrected the heading, and both corrected captures were inspected. No other product change was needed during this final pass.

All ten styles also ran at the explicitly requested 360x780 edge size with long headings. Each showed nine visible cards, no page/card horizontal overflow and no active control smaller than 44 CSS pixels. Browser-only long-heading substitutions were restored after each check; no device readings were fabricated or saved. Keyboard Tab reached the Mobile link and climate Mode selector with visible 3px focus outlines without activating a device action. Reduced-motion emulation disabled the spinner animation and was restored afterwards. This is scoped accessibility evidence, not an exhaustive certification.

## Actual fonts and served assets

CDP CSS.getPlatformFontsForNode over the complete pierced shadow DOM identified actual glyph fonts, not merely requested CSS families. The nine non-terminal headings use custom Bebas Neue. Ordinary body and bold labels use custom Barlow; Blueprint's editorial subtitle deliberately uses DejaVu Sans Mono. Space Terminal's heading/body/bold labels use the intended system monospace treatment (Liberation Mono on this browser). All three bundled faces were also observed loaded through document.fonts.

The served/decompressed module, font CSS, theme JSON and all three font binaries match final-runtime build files byte-for-byte. The parent independently compared the same six served assets with the final private candidate. Hashes in the JSON agree with both the worktree and immutable `7cca2fd`; an apparent stale-hash concern was checked and withdrawn, not silently papered over.

## History retry, error and empty states

Both this session and the parent reproduced the old retry defect with the real card class and deferred responses. The corrected pending latch exposes Loading immediately, prevents the retry handler clearing the request key while pending, and permits replacement after configuration/disconnect invalidation without accepting obsolete results. Offline regressions cover these cases, including no extra fetch after the first response completes.

Installed card verification used a browser-only simulated failure and deferred response for the exact owned QA binding. The error displayed Retry. Three immediate Retry activations produced one new pending request, Loading words and spinner, and no Retry button. Desktop and phone captures were inspected. Completing the held request with actual QA history yielded one recorded row and one rendered bar, with pending/Loading cleared. An explicit empty response displayed No history available, without an error or Retry button. The fault wrapper was removed and actual history restored before cleanup.

Images: `_IMAGES/mcp-browser_take_screenshot-1795985758242148071-1-a00af5ea.png` (simulated error), `_IMAGES/mcp-browser_take_screenshot-1795985795425022524-1-447ec708.png` (desktop Loading), `_IMAGES/mcp-browser_take_screenshot-1795985830502677378-1-81c05582.png` (phone Loading), `_IMAGES/mcp-browser_take_screenshot-1795985931617413866-1-ab42eca4.png` (phone empty). These are installed-card UI checks with explicitly simulated transport outcomes, not claims of an actual HA permission failure.

The actual owned QA sensor history response contained one row with keys `lu,s`; the unchanged parser accepted that row. No `lc`-without-`lu` row was observed, so the proposed timestamp-format defect remains unconfirmed and no parser change was made. One observed response does not certify every possible future wire format.

The earlier sign-in redirect was interim: a later read-only check found the dashboard fully authenticated and queried the QA history through its existing hass connection. The prior report's authentication-blocked visual/history state is superseded. One consuming token read had been refused by this session's reader before dispatch; no token was printed, no further credential read or unlock prompt followed, and no production credential was used.

## Target integration reload and preservation

The first reload request used an incorrect URL missing the entry segment. Its recorded HTTP response was 404; current state was inspected before any further write, and no reload was claimed from that request. The exact HA 2026.11.3 source was read to verify the correct `/api/config/config_entries/entry/{entry_id}/reload` route.

The fresh, correct DEV-only Retro Space UI reload returned require_restart=false and the entry loaded. All seven captured dashboard configurations were unchanged, unrelated resources were byte-for-byte unchanged, all theme definitions were unchanged, and exactly two owned URLs remained with no duplicates. New owned resource IDs prove that removal/re-registration occurred rather than a successful-response-only claim. Home Assistant itself was not restarted.

## Private release receipt and remaining gaps

The parent created canonical tag `v0.1.0-test.2` at final runtime `7cca2fd` and private draft release 495 with asset 269. [Private test candidate](https://gitea.strant.casa/loryanstrant/HA-Retro-Space-UI/releases/tag/v0.1.0-test.2). The parent independently downloaded the attachment and compared it byte-for-byte. Archive SHA-256: `08eb377e46f8b2a218f887b54ad685b43206a900436d1e2b5440bb79d8bb2990`. The earlier test.1/0737 artifact is historical, not the final runtime.

The TEST1 follow-up resolves the earlier release-install blocker. These limits remain explicit:

1. TEST1 now passes manual installation of this exact private artifact; the earlier credential-reader blocker is resolved. Extra TEST1 desktop/phone captures were not obtained because the browser reset between requests. The complete visual matrix remains the DEV evidence above.
2. Official public HACS delivery validation is unauthorised/unrun. No public mirror was created and no stable/latest promotion occurred.
3. Actual companion WebView/device testing is unrun; browser checks are not a real-device claim.
4. Real weather/presence device bindings and an exhaustive contrast/accessibility audit are not claimed. Those cards' missing-data states were visually checked and their data logic has offline coverage.

[HA-Retro-Space-UI #2](https://gitea.strant.casa/loryanstrant/HA-Retro-Space-UI/pulls/2) remains unmerged pending parent final documentation QA and green checks; this report does not grant stable or production approval.

## Cleanup and live instance state

After evidence was saved, cleanup removed only the exact temporary QA dashboard and four QA entities. Both template entries were checked live to own only their exact QA entity; the two input helpers' IDs and names were checked before deletion. Read-back verified zero corresponding registry entries, states or template entries, and no QA dashboard. All six remaining captured dashboard configurations were unchanged. Retro Space UI remains loaded with ten themes and two resources. The ownership audit ledger is preserved.

Temporary browser editor/fault helpers were removed. Temporary copy staging directories were removed by exact name; the first root-owned backup cleanup failure was resolved without replaying the successful copy. No scratch container, volume or server remains from this continuation. The recovery backup remains outside custom_components at `/config/_component_backups/retro_space_ui_frontend_f1b338_20261129T204032Z`.

DEV is deliberately left running because another Home Assistant session is active. TEST1/TEST2 were last live-confirmed stopped; this final continuation made no tester writes. No broad cleanup, shared-service restart or production action occurred.

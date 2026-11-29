# Verification record

Development in progress. This record deliberately separates offline results from installed-package evidence.

## Offline evidence (30 November 2026, AEDT)

- Exact upstream font binaries match all three approved originals by SHA-256. Original OFL licences and attribution are bundled; see [font provenance](font-provenance.md).
- `devenv --link` builds the isolated pinned test environment. Local Python is 3.12; `pytest-homeassistant-custom-component==0.13.205` supplies HA 2025.1.4, with its exact frontend package. This is a baseline, NOT the DEV target.
- `.venv/bin/python -m pytest -q --tb=short --disable-warnings`: 47 tests passed at this milestone, including real frontend/Lovelace collections, collisions, preservation, rollback, wrapped handler compatibility and font/translation packaging checks.
- `node --test tests/frontend/*.test.js`: 12 state/capability and card lifecycle tests passed, including deferred-request/action regressions. Real browser action/editor coverage remains outstanding.
- `npm run build` and `python scripts/package.py`: local-only frontend build and deterministic integration-root ZIP created. Archive root, translations and every font/licence hash verified from archive contents.
- Python lint passes after formatting. Official hassfest passes without warnings using `ghcr.io/home-assistant/hassfest:latest` against the verified host worktree mount. HACS official validation remains unrun because the required public repository/release path is not authorised.

## Design previews

Revised setup/editor proposal: `_IMAGES/setup-editor-plain-labels-d8cbb79538674df79bbc274ded2c3b79-1440x1000.png` and `-380x800.png`. Both are proposals, not built UI. Owner approval is pending in the parent session. Phone browser capture `_IMAGES/mcp-browser_take_screenshot-1795957684951886742-1-f03bedbe.png` was visually inspected; labels fit and phone page had no horizontal overflow. Desktop browser transport terminated; that check did not pass. Consultant returned only a quota notice, not a visual review.

## Live boundaries and gaps

Live Dockhand environment 3 listed HomeAssistant-DEV as `created`, with image label HA 2026.11.3. DEV has NOT been started or changed by this project. TEST1/TEST2 remain untouched. Production is outside scope.

Pending: approved setup/editor implementation, real target config/options flow, resource/theme reload, safe actions, starter creation/collision, served decompressed asset bodies, browser-used fonts, all ten installed styles at 1440px and 380px plus 360px checks, keyboard/accessibility and companion-WebView coverage. Mockups do not count as those checks.

Published-GitHub-release installation on TEST1 is blocked by the absence of an authorised public mirror/release path. No mirror is silently created and no TEST1 result is claimed. A private Gitea artifact can be published for manual testing once reviewed; private artifact testing is not HACS/GitHub delivery verification.

Independent read-only checkpoint review completed; its four findings were fixed with regressions. See [review evidence](review-checkpoint.md). No second review or parent diff QA is claimed. A source-equivalence regression verifies that the generated CSS literal exactly matches the complete editable stylesheet that was reviewed. [Draft HA-Retro-Space-UI #2](https://gitea.strant.casa/loryanstrant/HA-Retro-Space-UI/pulls/2) is open, not merged. No project-started HA instance needs shutdown at this milestone. The exact temporary preview process and disposable hassfest image were removed after checking.

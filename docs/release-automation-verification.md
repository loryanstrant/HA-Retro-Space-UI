# Release automation verification

Checked 30 November 2026 (AEDT). This receipt covers the automation branch, not
GitHub publication, TEST1 installation or final screenshots.

## Executed checks

- `npm run lint`, `npm run build`, `npm test`: pass; all 27 frontend tests pass.
- `git diff --exit-code -- custom_components/retro_space_ui/frontend` after build:
  no uncommitted generated changes after staging the version update.
- `.venv/bin/python -m pytest -q`: all 67 tests pass against the repository's
  pinned pytest-homeassistant-custom-component / HA2025.1.4 baseline.
- `.venv/bin/ruff check custom_components tests scripts/package.py scripts/check_release.py scripts/build_brand.py`:
  pass.
- `python scripts/package.py` and
  `python scripts/check_release.py --tag v0.1.1-test.1`: pass. Tests build twice
  and compare bytes; reject missing, extra, changed, nested and duplicate files;
  and exercise matching and mismatching test tags. Archive root includes the
  manifest, frontend, fonts/OFLs, MIT licence and local brand images.
- Actual manifest and hacs.json passed the exact schemas extracted from HACS
  commit `8a543828351b963438a1613a6f06332138e4f4d6`, not a handwritten substitute.
  Schema source is linked in [release operations](releases.md).
- Official `ghcr.io/home-assistant/hassfest:latest`, digest
  `sha256:83464e98ea3337974103c7db2431c070e6d7f774b78eb0cf86e8a14edb1e9fac`:
  one integration, zero invalid integrations, exit zero, no final warnings.
  The first run caught an ordering error and documentation inside the brand
  folder; manifest order was corrected and the document moved into `docs/`.
- Pillow decoded both icons as RGBA PNGs at 256 and 512 pixels with transparent
  corners. Official hassfest's brand-image validation passed. These are file
  checks, not a claim of independent visual review.

The exact-name disposable hassfest container and the newly pulled validator image
were removed. No live HA instance, browser, mirror, tag or release was touched by
this session. The project Python environment was reused via `devenv --link`.

## Independent review

A read-only helper reviewed the full-diff artefact and all actual changed textual
lines and binary patches. No blocking release-logic/security findings were reported.
The helper could not claim complete whole-file review of the generated JS because
an unchanged minified CSS line was clipped by the reading tool. The only generated
JS change is the card version; `npm run build` reproduced the committed bundle.

One non-blocking gap was noted: tests do not assert cross-file version lockstep.
The current manifest, Python constant, editable/built card and package version were
inspected as 0.1.1. Lockstep remains a documented release step rather than a new CI
guard, consistent with the Home Assistant release skill. Parent QA remains required
before merge. A delegated icon-design review returned only a quota notice and is
not counted as visual review.

## Not checked here

Hosted HACS validation requires the parent's configured public mirror and correct
GitHub repository settings. Hosted GitHub workflow execution, actual release upload
and download, installed TEST1 rendering, and companion-device coverage are not
claimed by this receipt. The parent owns those checks and the theme gallery.
The README gallery link depends on that parent-owned documentation landing before
the public candidate is published. Production and stable/latest remain unchanged.

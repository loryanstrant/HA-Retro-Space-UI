# Checking and publishing Retro Space UI

Test downloads are separate from stable releases. Publishing a test candidate does
not authorise installation into production or promotion to the version everyone gets.

Current local results and remaining hosted gaps are recorded in the
[automation verification receipt](release-automation-verification.md).

## Automated checks

GitHub's **Validate integration** workflow runs on branch pushes, pull requests,
manual requests and a weekly schedule. HACS validates this repository as an
integration with no ignored checks and no pull-request comments. hassfest checks
the integration manifest and configuration. A separate job runs the Python HA
fixtures, frontend lint/build/tests, committed-build comparison and archive checks.
Validation uses read-only repository permissions, not `pull_request_target`.
The canonical Gitea offline workflow remains in place.

HACS also checks repository-side settings: description, topics, enabled issues and
an OSI licence. Keep those settings on the public mirror; files alone do not prove
those checks passed. MIT covers project code and original branding; bundled fonts
remain covered by their original OFL licences and attribution. The local
`custom_components/retro_space_ui/brand/icon.png` satisfies HACS branding without
an external brands submission. HACS custom-repository support is not a claim of
inclusion in the default HACS catalogue.

## Release procedure

1. Run all offline gates and inspect the built archive. Update the manifest,
   Python version constant, frontend card version and package version together;
   rebuild and commit generated assets. The public test candidate uses runtime
   `0.1.1` and tag `v0.1.1-test.1`.
2. Merge the reviewed, green pull request into canonical Gitea main. Create the
   release tag in Gitea at the final commit, then create the matching Gitea release.
3. Sync the authorised one-way GitHub mirror and verify the tag resolves to the
   same commit on both hosts. Never create a GitHub-only tag or merge on GitHub.
4. Publish a GitHub **pre-release** on that existing tag. Do not use a draft for
   HACS testing, do not create the tag through the release API, and do not promote
   stable/latest. Publication triggers **Package published release** from the
   tagged commit; simply pushing a tag does not package a release.
5. Check the workflow result. Download `retro_space_ui.zip` and
   `retro_space_ui.zip.sha256`, verify the checksum and inspect the archive. Install
   that downloaded archive into TEST1, then verify setup, served assets, reload
   preservation and rendered cards. Parent-owned verification records track these
   live checks; a green packaging workflow alone is not installed-package QA.
6. Ask separately before making this release stable/latest or changing production.

## Download contract and recovery

`python scripts/package.py` creates `dist/retro_space_ui.zip`, using the existing
deterministic package builder. The zip contains the **contents** of the integration,
with `manifest.json` directly at its root. Frontend assets, fonts, licences and
local brand assets are included; Python bytecode and caches are excluded.
`python scripts/check_release.py --tag v0.1.1-test.1` verifies the tag's base version,
HACS filename, complete file list and exact file bytes. Accepted tags are
`v<manifest version>` or `v<manifest version>-test.<positive integer>`.

The workflow rebuilds and tests frontend source, refuses generated-file changes,
checks the archive, uploads the zip and checksum to the **existing** published
release, downloads both assets and compares the downloaded bytes. Only that job
gets `contents: write`; the token is exposed only to upload/download steps.
The workflow never creates tags/releases, changes pre-release/latest flags or
installs into Home Assistant. An identical tag must not be moved after publishing.

Existing same-name assets are **not overwritten**. If a retry encounters an asset
already attached, inspect the existing release and workflow logs first. Verify
existing bytes against the tagged build; do not blindly delete an asset or rerun
an uncertain upload. If the candidate needs changed files, publish a new test tag
from the corrected canonical commit instead. Release-asset upload is not atomic:
a failed upload can leave just the zip or just the checksum attached.

## Upstream references checked

Checked 30 November 2026 (AEDT):

- [HACS action inputs](https://github.com/hacs/action/blob/1ebf01c408f29afcb6406bd431bc98fd8cbb15aa/action.yml).
- [HACS integration schema](https://github.com/hacs/integration/blob/8a543828351b963438a1613a6f06332138e4f4d6/custom_components/hacs/utils/validate.py).
- [Local-brand validator](https://github.com/hacs/integration/blob/8a543828351b963438a1613a6f06332138e4f4d6/custom_components/hacs/validate/brands.py).
- [hassfest action](https://github.com/home-assistant/actions/blob/9e9565e68f5a70d874202871f4c4064d23814235/hassfest/action.yml).
- [GitHub CLI upload behavior](https://github.com/cli/cli/blob/aec38089147ae38264668843fa6126022c56a0e4/pkg/cmd/release/upload/upload.go).

GitHub setup/checkout actions use verified immutable commits with version comments;
Dependabot proposes monthly updates. HACS `main` and hassfest `master` follow the
validators' maintained entry points so upstream validation rules remain current.

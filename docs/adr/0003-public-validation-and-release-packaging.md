# ADR 0003: Validate the public mirror and package published releases

Date: 30 November 2026 (AEDT).
Status: accepted; hosted execution and installed release evidence recorded separately.

## Decision

Keep Gitea canonical and the existing Gitea offline gate. Add GitHub validation for
HACS integration compatibility, official hassfest and the same offline test suite.
Run on branch pushes, pull requests, manual requests and weekly to detect upstream
validation changes. Do not ignore brands, licence or any other HACS check. Disable
PR comments so validation remains read-only even on fork pull requests.

Package only when an existing GitHub release is published, including pre-releases.
Check out the event commit, rebuild frontend source and reject generated drift.
Use the existing deterministic integration-only zip builder, verify every runtime
file and the tag's manifest base version, attach the zip/checksum without clobbering
existing assets, then download and compare the actual release bytes. The publishing
job alone has contents-write permission. No tags, releases, promotions or live HA
operations are created by these workflows.

Use runtime version 0.1.1 throughout the Python/frontend/package metadata and test
candidate tag v0.1.1-test.1. The GitHub pre-release flag distinguishes test delivery;
a test-tag suffix need not alter the runtime version. Keep fonts under their OFLs;
project code and original brand geometry use the explicitly approved MIT licence.
Ship local brand assets, avoiding an unnecessary external brands submission.

## Alternatives and trade-offs

A GitHub-only tag can be pruned by the canonical push mirror, so tags remain Gitea
first. A draft does not trigger published-release packaging and is not a HACS test
candidate. Source-archive installs can hide a broken release-zip path, so check the
actual zip. Replacing same-name assets would make a retry mutate an already-tested
release; fail instead and inspect before recovery. Uploads can partially succeed,
so retries are deliberately not blind or automatically destructive.

Follow HACS main and hassfest master to test current compatibility; pin the general
GitHub setup actions to reviewed commits and enable update proposals. Hosted HACS
checks require the public repository and correct repository settings. Passing local
schema checks cannot substitute for that hosted result or TEST1 installation.

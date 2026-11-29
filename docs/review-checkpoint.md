# Independent implementation review checkpoint

Date: 30 November 2026 (AEDT). Reviewed checkpoint: `0c3a5b0`.
Reviewer: bounded read-only helper `b3e69d10c00e`.

This is an incomplete private implementation review, not release approval. The reviewer received the complete 230289-byte textual diff as `_IMAGES/implementation-review.diff` plus the contract. The generated bundle's single-line CSS exceeded the tool cap; the reviewer read the full editable CSS instead. The reviewer did not run tests or inspect the installed target. Native collection atomicity and history wire format remain target checks. Known incomplete editor/approval/DEV/release-path work was explicitly excluded from newly discovered findings.

## Findings and fixes

1. **High: native edits before initial dashboard save could be overwritten or deleted.** Registration becomes visible while the ownership ledger is being saved. Creation now loads the just-registered dashboard before initialization and requires an unconfigured result; already configured or unreadable content is preserved. It rechecks registration identity immediately before its first save. Rollback also checks for native edits even when this integration's first save never began. Regression cases insert a native configuration during the post-registration ledger write, exercising both successful and failed ledger writes; both preserve the edit. Existing tests cover edits after generated save, metadata edits, unreadable state, unrelated dashboards and collisions. Cross-process/native modification is not a general atomic transaction; target verification is still required.
2. **Medium: invalidated history requests could leave Loading after reconnect.** Disconnect now clears the history request key while invalidating the generation. A deferred-request regression reconnects, discards the old result and completes a replacement request.
3. **Medium: action feedback could be attributed to a newly configured entity.** Configuration changes increment an action generation and clear feedback. Already-sent calls are not claimed cancelled; obsolete results are suppressed and pending submission still prevents duplicates. Regressions cover configuration changes during service execution, during state verification, and after completed acknowledgement.
4. **Medium: duplicate card kinds overlapped at desktop.** Only the first card of a fixed-position kind receives that primary slot; additional cards auto-place. The slot assignment regression covers duplicate weather, status and climate cards. Actual desktop bounding-box and screenshot checks remain pending with browser verification.

## Retest

`.venv/bin/python -m pytest -q --tb=short --disable-warnings`: 47 passed on baseline HA2025.1.4.
`npm run build`, `npm run lint`, `npm test`: passed, including 12 frontend model/lifecycle tests.
No second review pass is claimed. Parent QA must read the fixes and the full current diff before merging. No release, DEV install or production operation occurred.

Generated CSS/source equivalence is now covered by a Python regression. The reviewer did not independently rerun that regression; no additional review pass is claimed. Rollback also requires the same newly allocated in-memory dashboard object, captured before post-registration ledger I/O, to avoid treating a replacement object as owned.

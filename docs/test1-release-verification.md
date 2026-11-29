# TEST1 private release-install verification

Done for the private manual-install route. The credential-reader blocker is resolved. This does not publish the package, promote a stable release or authorise production installation.

## Exact artifact and target

- Source runtime: `7cca2fdeea8fa1ae5b8f7acbc8deaee438c5b4c7`.
- [Private test candidate](https://gitea.strant.casa/loryanstrant/HA-Retro-Space-UI/releases/tag/v0.1.0-test.2): release 495, attachment 269, `retro_space_ui.zip`.
- Downloaded archive SHA-256: `08eb377e46f8b2a218f887b54ad685b43206a900436d1e2b5440bb79d8bb2990`.
- Target: HomeAssistant-TEST1, Dockhand environment 3 on BLASTER, actual HA 2026.11.0. DEV's earlier full visual matrix used HA 2026.11.3.

## What actually ran

1. The supported reader reported unlocked; the exact TEST1 item was resolved by ID and consumed without printing or storing the token. TEST1 started through Dockhand by name. Authenticated configuration confirmed the version and absence of a loaded Retro Space UI integration. Dockhand's directory listing confirmed no existing component to overwrite.
2. Existing dashboard, theme and resource preservation fingerprints were captured. Four dashboard configurations were readable; one configuration was already unreadable at baseline. The same error remained after installation and reload. No preservation claim is made about unreadable configuration contents.
3. The private attachment was downloaded again and checked against the exact archive hash. Only its extracted component was copied through the documented directory-copy exception, not a working tree. Exact temporary staging was removed. TEST1 alone restarted through Dockhand.
4. The native user config flow returned its confirmation form and completed as create_entry. Read-back found one loaded entry, all ten exact theme names and both versioned resources. No dashboard was created automatically. Unrelated theme/resource fingerprints, dashboard registry and readable dashboard configurations matched the baseline.
5. The actual served/decompressed module, theme JSON, font CSS and all three font binaries matched the downloaded archive byte-for-byte.
6. The real options flow traversed init, starter, entities, confirm and create_entry. A separately confirmed temporary starter used Cosmic Streamline, skipped all device groups and created Family Area and Mobile views. The browser loaded the starter, registered the release card and rendered one actual layout plus heading/navigation cards. No household device action or fake reading was used.
7. Before deleting the exact temporary dashboard, its ID, title, path and complete configuration hash were checked. Deletion was read back. The integration-only reload returned require_restart=false. The final loaded state, ten themes, two resources and all preservation fingerprints passed again.
8. TEST1 was stopped through Dockhand and a fresh container list confirmed exited with exit code 0. TEST2 stayed stopped and untouched. DEV remained running for the other active HA session. The verified integration remains installed on the persistent tester; the temporary dashboard is gone and no test device helpers were created.

## Evidence and limits

[Machine-readable result](test1-release-evidence.json) contains hashes and whitelisted results, not tokens, personal dashboard contents or user device bindings. The source session retains detailed preservation fingerprints and served-asset receipts under `_IMAGES/test1-*.json`.

The initial authenticated landing page requested no Retro Space resources and was not counted as card rendering. The temporary starter did load the module and render actual card shadow DOM. The observed viewport was 800x600 despite the requested desktop size. A subsequent request found a blank page; no blank page, incorrect width or DOM-only measurement is claimed as a screenshot inspection. Additional TEST1 desktop/phone captures were not obtained. All ten paired visual inspections, narrow-phone checks and actual glyph-font measurements remain the completed DEV evidence for the same byte-verified runtime.

Public HACS delivery/official HACS validation, actual companion WebView/device testing, real weather/presence bindings and exhaustive accessibility/contrast certification remain unverified. No public mirror, stable/latest promotion or production deployment occurred. No runtime code or archive was changed by this follow-up.

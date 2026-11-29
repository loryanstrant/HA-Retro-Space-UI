# Using Retro Space UI

## Development status

This is a test build, not a stable release. Scoped installed checks on the DEV target now cover setup, all ten styles, native editors, safe QA controls, history feedback and reload preservation. The downloaded private test.2 archive also passed manual release installation on TEST1; see the [release-test receipt](../test1-release-verification.md). Read [verification](../verification.md) before installing. A public GitHub mirror and test pre-release are authorised; publication and HACS installation must be checked separately. Do not add the private Gitea address as a GitHub custom repository in HACS.

## Manual installation (test build)

1. Download `retro_space_ui.zip` from the published [GitHub test release](https://github.com/loryanstrant/HA-Retro-Space-UI/releases), when available. Verify the accompanying SHA-256 checksum before installing. The earlier private test archive remains historical test evidence.
2. Back up your Home Assistant configuration. Extract the archive contents into `custom_components/retro_space_ui/` under your configuration directory. The manifest must be directly inside that folder, not in a second nested component folder.
3. Restart your own Home Assistant, then open Settings > Devices & services > Add integration and search for Retro Space UI.
4. Confirm setup. Setup adds themes and card resources; setup does not select your theme or create a dashboard.
5. Use Home Assistant's existing profile or dashboard-view theme control to select a `Retro Space - ...` theme. Ordinary cards inherit normal colours and fonts, but detailed retro shapes are provided by the matching cards.

HACS packaging is prepared, but public release installation remains unverified until a published candidate is actually installed. Use the public GitHub repository address, not Gitea, if adding an Integration custom repository in HACS; test candidates require pre-releases to be enabled. The [release procedure](../releases.md) describes the exact delivery checks. The private manual-install path, setup and explicitly confirmed starter creation were exercised on TEST1. DEV retains the full desktop/phone visual matrix and device-selector/control checks. TEST1 paired screenshots were not captured; rendering there was observed through the installed DOM only.

## Matching cards

Add a Retro Space UI card in the dashboard card picker. The native editor offers labelled fields, entity selectors and style selection. Installed desktop/phone editor evidence is recorded separately in the verification log.

Card kinds cover headings, navigation, shortcuts, weather, people at home, climate controls, status readings, goals and energy. The default Style follows the selected dashboard theme. A per-card style override is available in configuration. Inside a layout, Use layout style preserves inheritance; Follow dashboard theme explicitly ignores the layout override. Under a non-retro theme the card uses readable neutral Home Assistant colours.

Unavailable, unknown, missing and zero are different states. A status sensor is read-only. Only explicitly configured, supported actions are offered. Climate controls use the selected entity's capabilities, temperature bounds, step and units; unsupported single-temperature controls are explained rather than inferred. A request accepted by Home Assistant without a confirming device state is labelled as unconfirmed, not as a completed state change.

Energy cards show selected readings and actual recorded history for the first selected entity over the last 24 hours. Bars are recorded values, not hourly energy consumption or fabricated samples. Units come from the selected entity. When Home Assistant has no accessible numeric history, the card says No history available. History permission failures offer a retry. While a history request is pending, the card shows Loading history and does not offer another retry. This behaviour has offline regressions and installed desktop/phone checks with simulated transport failures and real QA history completion.

## Starter dashboards

The native wizard was exercised on DEV, including explicit confirmation, device selection and collision rejection. Existing dashboard configurations were unchanged. The revised screen design was explicitly approved; exact installed evidence and remaining limits are recorded in the verification log.

1. Open Retro Space UI's integration options/Configure action.
2. Enable Create starter dashboard. Leaving this off changes nothing.
3. Choose a new dashboard name and one of the ten styles.
4. Choose optional groups. Each selected entity must exist in your Home Assistant. Goals require a positive target, applied initially to each selected goal card.
5. Review the name, style and chosen groups. Explicitly confirm creation of a new dashboard.
6. Open the newly added dashboard from Home Assistant's dashboard navigation. Family Area and Mobile are separate views with the same initial bindings.

A name/path already in use is rejected. Repeated confirmation does not replace or duplicate the existing dashboard. Skipped sections contain no fictional readings. Normal updates never regenerate existing dashboards, so your edits survive. Interrupted or failed creation can leave a newly allocated but uncertain dashboard preserved for safety; inspect the dashboard list and logs before retrying. The local ownership ledger records the attempt.

## Updates, disable and removal

Back up before updating. Replace the component directory with the new archive, restart your own instance, then reload your browser. Every release keeps the manifest and card version aligned. The integration updates only resources whose exact ownership fingerprint matches its ledger; a manually edited resource is never silently replaced.

Disabling/unloading removes unedited integration-owned theme definitions and unedited owned Lovelace resources. Exact pre-existing resources and unrelated themes remain. Edited/replaced definitions remain. The static route remains registered until Home Assistant restarts because the HTTP router has no per-entry route removal. Re-enabling restores owned themes/resources without selecting a theme.

Removing the integration deliberately keeps every starter dashboard, its user edits and the local ownership ledger. Cards on those dashboards need the integration installed; this is not a standalone export. If you want to remove a dashboard, delete that dashboard explicitly in Home Assistant after checking its contents. Do not delete unrelated dashboards or resources. Select a different theme before removing Retro Space UI.

YAML resource mode is never edited automatically. A notification lists the versioned JavaScript module and font stylesheet to register manually through your normal YAML resource configuration. No extra global JavaScript module is injected.

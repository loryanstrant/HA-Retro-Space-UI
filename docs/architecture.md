# Retro Space UI architecture

## Package and lifecycle

`custom_components/retro_space_ui` is the installable integration. Python owns native config/options flows, static asset registration, in-memory themes, Lovelace resources and optional starter creation. Editable frontend source lives in `frontend/`; `npm run build` creates the local dependency-free module, font stylesheet and theme definitions. The build fails if editor source is missing. Original fonts and licences ship unmodified; provenance is in [font-provenance.md](font-provenance.md).

Initial setup is single-instance and creates no dashboard, selects no theme and changes no user profile. A process-lifetime `StaticPathConfig` serves `/retro_space_ui` with cache headers disabled. The static-route flag survives entry reload; static routing ends on HA process restart rather than per-entry unload.

## Themes and card composition

`hass.data[frontend.DATA_THEMES]` is the direct name-to-definition mapping, not a nested `themes` dictionary. Setup inserts exactly the ten owned definitions. A pre-existing foreign name is a collision even if its content is equal. Object identity plus content snapshots prevent cleanup from deleting replaced or edited definitions. Theme reload notifications restore missing definitions without changing the selected theme or unrelated definitions. Unload detaches the listener before removing unchanged owned definitions.

Cards use namespaced custom elements, card-local shadow CSS and local font-family aliases. A per-card override is optional; otherwise the inherited `--retro-space-style` determines geometry. The layout and child cards observe ancestor theme changes and disconnect observers on removal. Dark panels recompute their own text colour after overriding palette tokens. Cosmic Streamline centres climate headings inside the arched dark panel to keep the label on its contrasting background. A neutral style follows native HA variables. The responsive layout varies panel positions by style; extra cards auto-place instead of painting over fixed primary slots.

The native `ha-form` editors use entity/style/icon selectors and normal config-changed events. Layout editing contains labelled nested card editors with add/remove/reorder controls. Unknown metadata and sibling bindings survive edits. Actions are explicit, domain-matched and restricted to supported registered services. Sensor readings never imply write permission. Presence supports initials or a configured icon. Climate setpoints respect supported features, units, bounds and step; accepted-but-unconfirmed changes are labelled accordingly. Energy history is recorded data or an explicit empty/error state, never sample bars. History fetches expose Loading immediately and use a separate pending guard; retry cannot clear the cache key while pending. Configuration/disconnect invalidation allows a replacement request without letting an obsolete response clear the new guard.

## Lovelace resources and ownership

Only the existing `ResourceStorageCollection` is written. Resources are `/retro_space_ui/retro-space-ui.js?v=0.1.1` (module) and `/retro_space_ui/fonts.css?v=0.1.1` (CSS). Exact pre-existing resources are reused without ownership. A persisted exact owned fingerprint can be reclaimed or upgraded to a new version URL; a foreign/edited/conflicting resource is not silently changed. YAML resource configuration is never modified; a notification provides manual URLs.

A version-1 `Store`, `retro_space_ui.ownership`, records exact resource fingerprints and dashboard creation audit records. Unload removes only unchanged owned resources and themes. Every generated dashboard, its edits and the audit ledger survive disable/remove/update. Cards still require the integration; removal is not a standalone export. See the user instructions before removal.

## Native dashboard storage compatibility

The integration reuses HA's single existing `DashboardsCollection`; it never creates a second manager or writes `.storage` directly. On baseline HA2025.1 the collection is a dictionary field. Target HA2026.11.3 source uses `LovelaceData` with `resources` and `dashboards`, without a `dashboards_collection` attribute. The guarded adapter unwraps the registered `lovelace/dashboards/create` handler and obtains its existing `storage_collection`, checking the exact collection type. If that private API shape is unavailable, optional creation fails safely with an actionable error.

Pinned supporting source URLs and trade-offs are in [ADR0002](adr/0002-own-resources-and-reuse-ha-storage.md). This is a private HA API dependency requiring target testing, not a promise that every future release has the same internals. Admin-only native options flow is the sole creation entry point; no unauthenticated creation API is exposed.

## Starter transaction

Creation is opt-in, asks for optional bindings and requires a separate confirmation summary. Missing groups are omitted. A lock serializes this integration's creation requests and unload. Case-insensitive names and prefixed URL paths are checked for collisions, including YAML/native dashboards. A durable intent precedes native registration.

The exact newly registered dashboard object and metadata are captured before further ledger I/O. Before the first configuration save, the dashboard must still be unconfigured and its registration unchanged; intervening native edits are preserved. The two panel views, Family Area and Mobile, receive independent responsive card configurations that inherit their selected view theme. Subsequent reloads/upgrades never regenerate user dashboards.

Failure rolls back only this attempt's exact registration and in-memory dashboard object when configuration ownership is certain: still unconfigured before its first save, or equal to the generated content after saving began. Edited, replaced or unreadable content is preserved and recorded for inspection. A crash can leave an uncertain new dashboard and a pending audit entry; automatic deletion is deliberately avoided. The lock is not a cross-process transaction with native HA editing.

## Verification boundary

Real baseline HA fixtures exercise full setup/reload/unload, existing-resource preservation, collisions, transaction failures and native-edit races. Frontend tests cover state/capability rules and editor/configuration lifecycle. These are not installed target or visual checks. [verification.md](verification.md) records exact executed gates, installed evidence and outstanding gaps. The private Gitea draft artifact passed [manual TEST1 installation](test1-release-verification.md); public HACS/GitHub delivery remains a separate verification path. The public mirror and test publication are authorised, but completed delivery must be evidenced separately. See [release operations](releases.md). Production deployment and stable/latest promotion are outside this work.

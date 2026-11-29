# Retro Space UI backend architecture

Version: 0.1.0. Implementation exists; no execution or installed-package verification is claimed.

## Boundaries and assets

The Python backend uses Home Assistant's native config/options flow. Initial setup is single-instance and makes no dashboard, theme selection or user-profile change. The existing specification, ADR and test plan were read in full before implementation. No frontend assets, fonts, themes or tests are owned by this implementation slice.

`frontend/themes.json` must contain exactly the ten names in `const.STYLES`, with matching `retro-space-style` values. Setup reads JSON in HA's executor and checks that the JavaScript and font stylesheet exist. Frontend source/build, font licensing and CSS/font URL correctness belong to the parent session.

A process-lifetime `StaticPathConfig` maps `/retro_space_ui` to the integration's frontend directory with cache headers disabled. The registration flag stays in `hass.data` across entry unload/reload: HA does not support removing these paths. Integration removal therefore does not revoke static URLs until HA restarts. No broad route or global JavaScript injection is used.

## Theme ownership

The backend inserts definitions into `hass.data[frontend.DATA_THEMES]`, without changing default/current theme settings. All names are checked before insertion; an existing foreign definition, even an equal copy, is a collision rather than permission to overwrite it. Owned dictionaries are tracked by identity plus content. Unload removes only dictionaries still identical and unedited. User-replaced or in-place-edited definitions survive.

`frontend.EVENT_THEMES_UPDATED` is used for change notification and reload restoration. The callback is synchronous and only emits if it inserted definitions, making its own notification a no-op on the next pass. A reload collision is logged and creates a persistent notification without overwriting any foreign definition. Unload detaches the listener before cleanup. Theme definitions are in-memory only; no YAML theme files are written.

## Lovelace resources

Only `ResourceStorageCollection` is written. The JavaScript module URL is `/retro_space_ui/retro-space-ui.js?v=0.1.0`; the font CSS resource is `/retro_space_ui/fonts.css?v=0.1.0`. The stylesheet is always registered because themes also need local fonts. Existing exact entries are reused without claiming ownership. An exact owned resource can be upgraded to a new versioned URL. A foreign conflicting version/type or duplicate URL base fails clearly for manual resolution rather than updating/deleting resources. Unrelated resources are not modified.

YAML resource mode is not edited: a persistent notification supplies both URLs and resource types. Dashboard creation remains possible in this mode, but the administrator must register resources manually for rendering.

Resource fingerprints (including allocated IDs) and dashboard audit records live in a version-1 HA `Store` named `retro_space_ui.ownership`. A previously recorded exact resource can be reclaimed after restart. Unload deletes only exact owned fingerprints; edited entries survive. Failed deletion retains ownership for a later retry. This metadata is intentionally retained after integration removal. Generated dashboards remain in HA storage, but cards need the integration and its resources to render; removal is not a standalone export.

## Starter transaction

The options flow defaults Create starter dashboard to off. The opt-in wizard collects name/style, optional native entity selectors and a separate explicit confirmation. Goal entities require a positive shared goal target; users can edit individual cards afterwards. Optional groups are omitted, not populated with fictional states. Cards use the supplied `custom:retro-space-card` type and `kind`, with inherited styles. Both Family Area and Mobile panel views get independent responsive layout/card configurations and matching HA themes. Their card styles follow the view theme; changing the selected view theme updates the geometry. Navigation targets are absolute paths to these two new views. No appliance write action is inferred or configured.

A runtime lock serializes starter requests and unload. Name comparison is case-insensitive and URL paths use a `retro-space-` prefix plus a slug. Checks include storage collection records and the registered Lovelace dashboards (including YAML paths). A durable pending intent precedes creation, then a collection-created ID is recorded before dashboard configuration is saved. Successful writes mark the intent created. No subsequent load or update regenerates dashboard content.

Creation checks that a just-registered dashboard is still unconfigured before its initial save and preserves any intervening native edit. Failure attempts to delete only the collection ID allocated by that attempt, and only if the registration still matches a deep snapshot of the returned registration. Rollback always checks configuration ownership: before our first save it must still be unconfigured; after our save starts it must match the generated configuration. Uncertain, unreadable or user-edited configurations are preserved. Rollback failures or modified registrations are retained in the audit ledger, never reported as success; delete failures are also logged. Pending audit records are not automatically deleted on restart: an interrupted attempt may have been user-edited, so recovery must inspect it rather than guess ownership. Reconfirmation after successful creation cannot recreate the dashboard; another flow using the same name encounters a collision.

## HA APIs to verify against the parent's target version

This scoped helper had repository source only, not an installed HA source tree or verified standard-reference API snapshots. These are implementation assumptions, not verified runtime evidence:

- `frontend.DATA_THEMES` contains a dictionary with `themes`, and `frontend.EVENT_THEMES_UPDATED` fires on theme reload and prompts frontend refresh.
- `hass.http.async_register_static_paths([StaticPathConfig(...)])` accepts a directory and `cache_headers=False`.
- `hass.data["lovelace"]` is modern Lovelace data exposing `resources`, `dashboards`, and **`dashboards_collection`**. In particular confirm the dashboard collection accessor; if absent, starter creation deliberately raises an unavailable error rather than constructing another collection or modifying private storage files.
- `ResourceStorageCollection.loaded`, `async_load`, `async_items`, `async_create_item({"res_type": ..., "url": ...})` and `async_delete_item` have current HA semantics; returned fingerprints use `type` rather than `res_type`.
- Dashboard collection `async_create_item` creates/registers a dashboard with the supplied `url_path`, validates collisions atomically against concurrent native HA requests, and returns an item containing `id`. `lovelace.dashboards[path].async_save(config)` writes its configuration, `async_load(False)` returns its current config for rollback ownership comparison, and collection deletion removes both registration and this attempt's stored config.
- Modern `OptionsFlow.config_entry` is injected by HA; entity/select/number selector schemas and the goal selector's `step: any` are supported. HA config/options manager enforces administrator access; this code exposes no separate service or unauthenticated creation endpoint.

## Remaining checks and risks

No tests, imports, Python compilation, JSON parsing, lint, hassfest, HACS validation or HA instance operations were run by this helper (scope forbids tests and interpreters). Parent must run the repository test plan and validate these APIs before describing the backend as working. In particular exercise startup before HA started, theme reload event ordering, resource collection loading, setup failure cleanup, YAML mode, repeated reload, collisions, external native-dashboard creation racing this wizard, cancellation, storage failures and restart during each transaction stage.

There is no cross-process transaction with native HA dashboard editing. Rollback checks registration and configuration fingerprints, but a native edit between the final comparison and deletion is still a race to verify before release. A failed config save with unreadable data deliberately preserves an incomplete new dashboard rather than risking a user edit. Durable pending records allow diagnosis but do not provide automated crash recovery. The persistent ledger contains the user's selected entity IDs as local configuration, never readings or credentials; do not distribute it. Resource edits relinquish ownership; changed themes are preserved and can intentionally cause a collision on later reload.

The manifest's documentation URL is a conventional repository URL supplied from the project name, not a verified public documentation endpoint, and `codeowners` is empty pending the parent selecting a verified maintainer. Validate HACS/hassfest requirements and the actual canonical documentation link before publishing. This slice does not claim frontend version lockstep, valid asset contents, selector preview approval, font licence verification, release availability, visual QA or production readiness.

# ADR 0002: Reuse Home Assistant storage and scope frontend treatment

Date: 30 November 2026 (AEDT).
Status: implemented locally; target verification pending.

## Decision

Ship dependency-free web components with editable source in `frontend/` and a deterministic build under the integration's `frontend/` directory. Use card-local CSS, namespaced fonts and a responsive composition component rather than a global shadow-DOM styling shim. All ten approved visual treatments have distinct geometry. No poster assets are shipped.

Theme definitions are inserted in Home Assistant's in-memory theme dictionary. Object identity and a content snapshot distinguish inserted definitions from user replacements or in-place edits. Resources use HA's existing ResourceStorageCollection with a durable fingerprint ledger. Exact integration-owned old-version URLs can be upgraded; foreign/edited resources are not adopted. Unload removes only unchanged owned assets. Every generated dashboard survives unload, remove and upgrade.

Starter creation uses the already-running native DashboardsCollection. HA 2025.1 exposes this in the Lovelace dictionary. The DEV target source (2026.11.3) uses a dataclass without that field; a guarded adapter unwraps the registered `lovelace/dashboards/create` handler and reuses its `storage_collection`. The adapter fails with an actionable error when that expected object is absent or has the wrong type. It NEVER creates a second collection over the same Store. The config/options-flow manager is the administrator-only entry point; no unauthenticated service or creation route is added.

## Private API dependency

The collection adapter depends on HA handler registration details, not a supported integration extension API. Exact source checked:

- https://github.com/home-assistant/core/blob/2026.11.3/homeassistant/components/lovelace/__init__.py
- https://github.com/home-assistant/core/blob/2026.11.3/homeassistant/helpers/collection.py
- https://github.com/home-assistant/core/blob/2026.11.3/homeassistant/components/websocket_api/__init__.py
- https://github.com/home-assistant/core/blob/2026.11.3/homeassistant/components/frontend/__init__.py

Local tests use a real native collection and wrapped registered handlers; a dataclass-shaped fixture removes the old dictionary accessor. Those tests do not prove exact-target compatibility. DEV creation/removal, reload and unrelated-dashboard preservation must still be driven.

## Alternatives and trade-offs

A second collection instance could race and overwrite native dashboard storage, so it is rejected. Direct writes to `.storage` are rejected for the same reason. A standalone private dashboard registry would bypass native dashboard editing. A custom authenticated websocket wizard could route through the browser's native APIs but adds a separate setup UI and lifecycle; the native options flow is smaller and follows the approved contract.

Creation is locked within this integration, records intent, rejects collisions and only rolls back the exact newly allocated registration whose content still matches. Cross-process/native editing is not transactionally locked; uncertain content is preserved rather than erased. An interrupted write may therefore need manual inspection. Stable release requires target smoke testing this dependency.

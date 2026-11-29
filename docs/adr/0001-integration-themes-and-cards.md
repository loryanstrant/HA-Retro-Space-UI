# ADR 0001: Package themes, fonts and optional matching cards together

Status: accepted requirements; implementation pending.

## Context

Ten approved designs depend on local fonts and detailed panel shapes, instruments and CSS/SVG ornaments. The owner rejected poster pictures and approved all ten picture-free directions. Existing dashboards must remain intact.

## Decision

Use one Home Assistant integration to manage owned static assets, theme definitions and Lovelace resources. Supply optional matching cards for the detailed appearance and opt-in, device-bound starter dashboards. Cards inherit theme style by default, with per-card overrides. Keep the integration namespace separate from Transformers Allspark UI, which is a structural reference only.

## Alternatives

Themes-only distribution is simpler but does not commit to reproducing the custom instruments and shapes. Ten separate integrations multiply installation/upgrade work. A global shadow-DOM styling shim couples unrelated cards to internal frontend structure. None is chosen.

## Consequences

The package needs Python lifecycle tests, frontend/action/editor tests, verified font redistribution licences and actual installed visual checks. Updates and cleanup must track owned assets without overwriting user changes. Normal third-party cards may share colours/fonts without matching every custom shape. No production change or stable promotion is authorised by this architecture decision.

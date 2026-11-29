# Retro Space UI

Ten picture-free retro-space themes with locally bundled fonts, matching home-control cards and optional starter dashboards.

**Test build, not a stable release.** Scoped DEV checks cover all ten styles, setup, native editors, safe QA controls, history feedback and reload preservation. Manual installation of the downloaded private release passes on TEST1; see the [release-test receipt](docs/test1-release-verification.md). Public HACS delivery and actual companion-device testing remain unverified. A public GitHub mirror and test pre-release are authorised; stable/latest promotion and production installation are not.

- [Installed theme gallery](docs/theme-gallery.md)
- [Release checks and publishing](docs/releases.md)
- [User instructions and limitations](docs/user/README.md)
- [Build specification](docs/specs/retro-space-ui.md)
- [Approved design references](docs/design-reference/README.md)
- [Test plan](docs/test-plan.md) and [actual evidence](docs/verification.md)
- [Verified font provenance](docs/font-provenance.md)

Styles: Grand Tour, Mars Modern, Mission Control, Atomic Home, Lunar Transit, Deep Space, Solar Disco, Orbital Blueprint, Cosmic Streamline and Space Terminal. Each has different panel/instrument geometry, not just a colour palette.

## Development

Run `devenv --link`, `.venv/bin/python -m pytest -q`, `npm run build`, `npm test`, `npm run lint`, `.venv/bin/ruff check custom_components tests scripts/package.py scripts/check_release.py scripts/build_brand.py`, `python scripts/package.py` and `python scripts/check_release.py`. The archive is `dist/retro_space_ui.zip`. Editable frontend lives in `frontend/`; never hand-edit the built bundle.

The local Python baseline is HA2025.1.4 because the current toolbox uses Python3.12. Exact-target installed verification is a separate required check, not implied by local tests. No runtime frontend dependencies or CDN requests are required.

## Licence

Project code and [original brand artwork](docs/brand-assets.md) use the [MIT licence](LICENSE). Bundled Bebas Neue and Barlow fonts retain their original SIL Open Font Licences and attribution.

![Retro Space UI icon](custom_components/retro_space_ui/brand/icon.png)

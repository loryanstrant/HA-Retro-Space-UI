# GitHub push mirror

Gitea is the canonical repository. GitHub is the public, one-way push destination:

- Source: `loryanstrant/HA-Retro-Space-UI` on Gitea.
- Destination: <https://github.com/loryanstrant/HA-Retro-Space-UI>.
- Intended interval: eight hours; sync on commit disabled. Release publication uses an explicit sync after merging and creating the tag in Gitea.
- Credentials are supplied to Gitea from the shared credential vault, never committed here.
- Code changes and pull requests land on Gitea. Public issues and releases use GitHub. Never create a release tag only on GitHub: the mirror owns the refs and may prune unmatched tags.

## Initial GitHub content

The owner-created GitHub repository contained one initial commit, `87d5636e24ac19c97f271916b3f849c12c50de6e`, with this README:

```markdown
# HA-Retro-Space-UI
Retro-space themes, bundled fonts and optional matching cards for Home Assistant.
```

That original commit is joined into the canonical history before the initial mirror sync. The fuller Gitea README is retained as the working README; the original content and commit remain preserved. No unique GitHub work is discarded.

## Release boundary

Published test builds are pre-releases. Stable/latest promotion is separate and requires the owner's approval. The GitHub release workflow attaches the integration-only `retro_space_ui.zip` to an existing mirrored tag; screenshots and development tooling do not belong in that archive.

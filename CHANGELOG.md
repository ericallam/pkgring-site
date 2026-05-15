# pkgring changelog

<!-- entries inserted below this marker by scripts/add-changelog-entry.mjs -->

## v0.3.1 — 2026-05-15

> Released on the **0.3.x** line. Not the latest version. Pin via `@pkgring/core@release-0.3`.

Released from `release/0.3.x` at `d973471`.

> **Note:** This is a release on the **0.3.x** line. It is _not_ the latest version — `npm install @pkgring/core` will not pick this up. Pin to this line via `@pkgring/core@release-0.3` if you need it.

## Packages

- `@pkgring/cli@0.3.1`
- `@pkgring/core@0.3.1`
- `@pkgring/sdk@0.3.1`

## Docker image

- `ghcr.io/ericallam/pkgring-sandbox:v0.3.1`
- `ghcr.io/ericallam/pkgring-sandbox:release-0.3` (line-pinned tag)
- [GHCR](https://github.com/ericallam/pkgring-sandbox/pkgs/container/pkgring-sandbox)

## Helm chart

```bash
helm upgrade --install pkgring \
  oci://ghcr.io/ericallam/charts/pkgring \
  --version "0.3.1"
```

[GitHub release →](https://github.com/ericallam/pkgring-sandbox/releases/tag/v0.3.1)



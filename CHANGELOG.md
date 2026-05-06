# pkgring changelog

<!-- entries inserted below this marker by scripts/add-changelog-entry.mjs -->

## v0.2.4 — 2026-05-06

> Released on the **0.2.x** line. Not the latest version. Pin via `@pkgring/core@release-0.2`.

Released from `release/0.2.x` at `500c69c`.

> **Note:** This is a release on the **0.2.x** line. It is _not_ the latest version — `npm install @pkgring/core` will not pick this up. Pin to this line via `@pkgring/core@release-0.2` if you need it.

## Packages

- `@pkgring/cli@0.2.4`
- `@pkgring/core@0.2.4`
- `@pkgring/sdk@0.2.4`

## App changes

- Add a `Cache-Control: no-store` header to the index response. Test fixture for verifying app-notes flow into the dispatched changelog payload.

## Docker image

- `ghcr.io/ericallam/pkgring-sandbox:v0.2.4`
- `ghcr.io/ericallam/pkgring-sandbox:release-0.2` (line-pinned tag)
- [GHCR](https://github.com/ericallam/pkgring-sandbox/pkgs/container/pkgring-sandbox)

## Helm chart

```bash
helm upgrade --install pkgring \
  oci://ghcr.io/ericallam/charts/pkgring \
  --version "0.2.4"
```

[GitHub release →](https://github.com/ericallam/pkgring-sandbox/releases/tag/v0.2.4)



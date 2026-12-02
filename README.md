# Sights example library

A minimal, static-first fixture for testing package installation and explicit
library registration. Contains exactly one of each:

- Component: `example--message` — escaped heading and plain-text body.
- Purpose: `example--confirm-installation` — editorial installation-test guidance.
- Template: `example--landing` — resolves to the message component.

## Install in a Sights site

Requires Sights `>=0.32.0 <0.33.0`, foundation `>=0.1.0 <0.2.0`, and Astro `^7.2.9`.
The library API landed in Sights main; check that compatible engine/foundation
packages are actually released before relying on registry installation.
Private repository installs require GitHub access. No npm release of this
example package is required for a Git installation.

```sh
pnpm add 'github:firstandthird/sights-example-library#v0.1.0'
```

Register in the existing trusted `site.config.ts` (keep all other site settings):

```ts
import { exampleLibrary } from '@firstandthird/sights-example-library';
// Inside defineSite({ ... }):
// libraries: [exampleLibrary],
```

Copy `examples/page.json` to `content/pages/example-library.json`, then run:

```sh
pnpm exec sights sync-docs
pnpm exec sights validate
pnpm exec astro build
```

Confirm the generated library/component/template/purpose catalogs include the
`example` contributions. The template page renders at `/example-library/`.
The site supplies its normal page heading/shell. The message uses an h2.
Installation alone does not register code, change themes, or create pages.
The linked template can change when its library version changes.

For a composed page, use a section with `component: "example--message"` and
`props: { "heading": "Library installed", "body": "Example message." }`.

## Local development and packaging

```sh
pnpm install
pnpm test
pnpm pack
```

For an unreleased Sights checkout, install public dependencies with
`pnpm install --config.auto-install-peers=false` and link its
`packages/sights-foundation` as `node_modules/@firstandthird/sights-foundation`.
This is a development-only link; it is not part of the package or lockfile.
The consumer can install the resulting tarball with `pnpm add /path/to/file.tgz`.
Tests cover contribution references, renderer existence, strict content schema,
and template resolution. No client scripts, server handlers, or external assets.

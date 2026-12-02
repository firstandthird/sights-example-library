# Create a component library

## 1. Copy the public template

Use **Use this template → Create a new repository** on
[firstandthird/sights-example-library](https://github.com/firstandthird/sights-example-library).
Choose your own repository visibility. Clone your new repository normally.
Install Node 22.12+ and pnpm 10.33.0, then run:

```sh
pnpm install --frozen-lockfile
pnpm check
```

No Sights account, private source checkout, GitHub token, or npm account is needed.
The kit and all transitive dependencies are public. Do not add the private
`@firstandthird/sights` or `@firstandthird/sights-foundation` as development peers.

## 2. Establish identities

Rename all of these together; search the whole repository for old values:

| Identity | Example | Your choice |
| --- | --- | --- |
| package name and renderer resolution anchor | `@firstandthird/sights-example-library` | `@your-org/sights-notices` |
| library id | `example` | `notices` |
| component | `example--message` | `notices--message` |
| purpose | `example--confirm-installation` | `notices--explain-status` |
| template | `example--landing` | `notices--status` |
| export | `exampleLibrary` | `noticesLibrary` |

Update package repository metadata, preview imports/renderer map, test imports,
example page JSON, and references in documentation. Keep the package name in
`import.meta.resolve()` exactly equal to `package.json`'s name. Use lowercase
slug ids. All contributions must use `<library-id>--<local-name>`.
Run `pnpm install` to refresh lockfile metadata after renaming.

## 3. Implement the component

Keep a strict TypeBox object schema (`additionalProperties: false`). Define
bounded content fields and semantic variants, not arbitrary styles/classes,
HTML, scripts, or secrets. Escape text normally in Astro; never use `set:html`
for user content. Components own markup, layout and heading semantics.

Every manifest needs API version, name, resolved renderer, category, group,
tags, summary, use/avoid guidance, semantic thumbnail, schema, accessibility
requirements, motion/runtime declarations and valid examples. Use
`libraryFile('./Message.astro', import.meta.resolve('<your package name>'))`.
Keep renderer paths relative to the exported entrypoint and include those files
in the package allowlist. Import bundled CSS and images through Astro normally.

Default to `clientRuntime: 'none'`, `serverRuntime: 'none'`, and `motion: []`.
If adding client code, declare the asset source with `libraryFile()` and a
public path under `/_sights/libraries/<id>/`; reference that path from the
manifest runtime. The standalone preview does not automatically install host
motion runtimes or declared asset delivery. Test those in the host before release.

## 4. Add purpose and template

A purpose answers a visitor question, states an outcome, lists presentations,
required content and suitability. It is editorial guidance, not executable code.
Reference only your own components in presentations; `propGuidance` names must
exist in their schema. Shared purpose contributions are allowed but the host
must check that the shared purpose exists.

A template is a maintained linked composition, not a copy-on-create page.
Use a strict data schema and `defineTemplate({ ..., resolve: ({ data }) => [...] })`.
Return stable section ids and your own component names. Do not access private
site APIs, evaluate content as code, or implement implicit deep merges.
Test both valid data and invalid input/output via `resolveTemplate()`.

## 5. Preview and verify

```sh
pnpm check        # typecheck, unit checks, Astro gallery build, output assertions
pnpm dev          # local gallery, not a Sights site or production theme
pnpm pack         # inspect the allowlisted archive before publishing
```

Add each renderer to the preview's trusted map. Review phone/tablet/desktop,
long content, 200% zoom, keyboard/focus, reduced motion, meaningful heading
order, and screen-reader names. Test every declared variant. Static libraries
must emit no scripts. Add accessibility/browser coverage when adding interactions.
The reference preview tokens are test values, not a production brand.

## 6. Release

Choose a version, update BOTH package version and library version, run checks,
commit the lockfile, inspect `pnpm pack`, and tag the checked commit. Do not move
existing tags. Exact-pin tagged Git installs or publish a normal npm package
if you control an npm publisher account; no marketplace is needed.
Never publish `.npmrc`, tokens, client facts, or private dependencies.
CI validates authoring but does not publish automatically.

The host maintainer installs your exact library version, explicitly registers
its export in `site.config.ts` under `libraries`, runs `sights sync-docs`,
`sights validate`, and a real site build. They must have a compatible engine
release; library authors do not need engine access. Installation alone does
not create pages or change themes. Provide the example page and compatibility
range in your README. Reject incompatible engines rather than guessing.

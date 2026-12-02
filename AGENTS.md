# Library author instructions

This is a standalone component-library repository, not a Sights site.
Read README.md and docs/authoring.md before editing. Everything needed to author,
validate and preview is public. Never request private Sights source or add a
private engine/foundation dependency to make checks pass.

1. Rename package identity, library id, all namespaced contributions, renderer
   `import.meta.resolve()` anchor, preview renderer map and test/example imports
   together. Update repository metadata and regenerate the lockfile.
2. Keep content schemas strict and bounded; no raw HTML, scripts, arbitrary
   CSS/classes/styles, client claims, or secrets in declarative data.
3. Every component needs suitability, semantic thumbnail, accessibility guidance,
   runtime declarations, valid examples and a packaged Astro renderer.
4. Purpose = visitor need and required content. Template = maintained composition.
   Use static output by default; third-party server components are unsupported.
5. Run `pnpm check` and `pnpm pack`. Test invalid input, output escaping,
   template resolution and package-relative renderer paths. Inspect the tarball.
6. Use the standalone preview for visual/accessibility review. It is not proof
   of production theme/host behavior. Report manual/browser checks honestly.
7. Keep package version and library version equal. Commit the lockfile. Exact-pin
   releases. Do not auto-publish, alter remote visibility or deploy without authorization.

Host maintainers install/register libraries explicitly and run full site checks.
Do not add a registry, marketplace or scaffolding service.

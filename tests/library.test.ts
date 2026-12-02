import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { Value } from "@sinclair/typebox/value";
import { exampleLibrary, message, messageSchema, landing } from "../src/index";
test("one component, purpose, and template with valid references", () => {
  assert.equal(exampleLibrary.components.length, 1);
  assert.equal(exampleLibrary.templates.length, 1);
  assert.equal(exampleLibrary.purposes.length, 1);
  assert.equal(exampleLibrary.purposes[0].presentations[0].component, message.name);
  assert.equal(landing.purposes[0], exampleLibrary.purposes[0].id);
  assert.ok(existsSync(message.renderer));
});
test("strict schema accepts examples and rejects invalid data", () => {
  assert.ok(Value.Check(messageSchema, message.examples[0].props));
  for (const data of [{ heading: 5, body: "test" }, { heading: " ", body: "test" }, { heading: "ok", body: "test", html: "no" }]) assert.equal(Value.Check(messageSchema, data), false);
});
test("template resolves the example component", () => {
  const data = { heading: "Installed", body: "Example body" };
  const sections = landing.resolve({ data } as Parameters<typeof landing.resolve>[0]);
  assert.equal(sections[0].component, message.name);
  assert.deepEqual(sections[0].props, data);
});

import { validateLibrary, resolveTemplate } from "@firstandthird/sights-library-kit";
test("public kit validates the complete package", () => validateLibrary(exampleLibrary));
test("public kit validates template input and resolved props", () => {
  assert.equal(resolveTemplate(exampleLibrary, landing.name, { heading: "Installed", body: "Public kit" }).length, 1);
  assert.throws(() => resolveTemplate(exampleLibrary, landing.name, { heading: 5, body: "Public kit" }), /heading/);
});
test("package and manifest versions agree without private runtime peers", async () => {
  const { readFile } = await import("node:fs/promises");
  const pkg = JSON.parse(await readFile(new URL("../package.json", import.meta.url), "utf8"));
  assert.equal(pkg.name, exampleLibrary.packageName);
  assert.equal(pkg.version, exampleLibrary.version);
  for (const name of Object.keys({ ...pkg.dependencies, ...pkg.peerDependencies, ...pkg.devDependencies })) {
    assert.ok(!["@firstandthird/sights", "@firstandthird/sights-foundation", "@firstandthird/sights-core-components"].includes(name));
  }
});

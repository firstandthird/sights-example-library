import { Type } from "@sinclair/typebox";
import { defineComponent } from "@firstandthird/sights-library-kit/component-contract";
import { defineLibrary, libraryFile } from "@firstandthird/sights-library-kit/library-contract";
import { defineTemplate } from "@firstandthird/sights-library-kit/extensions";

export const messageSchema = Type.Object({
  heading: Type.String({ minLength: 1, maxLength: 160, pattern: "\\S" }),
  body: Type.String({ minLength: 1, maxLength: 1000, pattern: "\\S" }),
}, { additionalProperties: false });

export const message = defineComponent({
  apiVersion: 1, name: "example--message",
  renderer: libraryFile("./Message.astro", import.meta.resolve("@firstandthird/sights-example-library")),
  category: "content", group: "page-structure", tags: ["example", "installation-test"],
  summary: "A static heading and plain-text message for installation tests.",
  useWhen: ["Testing that an installed library renders structured content."],
  avoidWhen: ["Rich text, actions, forms, or media are required."],
  thumbnail: { preset: "callout" }, schema: messageSchema,
  accessibility: ["Place the level-two heading after a page heading.", "Astro escapes text; no raw HTML rendering."],
  motion: [], clientRuntime: "none", serverRuntime: "none",
  examples: [{ id: "installed", name: "Installed library", props: { heading: "Library installed", body: "This message comes from the example Sights library." } }],
});
export const landing = defineTemplate({
  apiVersion: 1, name: "example--landing",
  summary: "A linked template containing one example message.",
  useWhen: ["Verifying an installed template resolves a library component."],
  avoidWhen: ["A production landing page needs richer composition."],
  purposes: ["example--confirm-installation"], schema: messageSchema,
  resolve: ({ data }) => [{ id: "example-message", component: message.name, props: { heading: data.heading, body: data.body } }],
});
export const exampleLibrary = defineLibrary({
  apiVersion: 1, id: "example", packageName: "@firstandthird/sights-example-library",
  version: "0.2.0", sights: ">=0.32.0 <0.33.0",
  summary: "Minimal component, purpose, and template for installation testing.",
  components: [message], templates: [landing],
  purposes: [{ schemaVersion: 1, id: "example--confirm-installation", name: "Confirm library installation",
    visitorQuestion: "Is this example library available on this site?",
    outcome: "See a message rendered by an explicitly registered library.",
    presentations: [{ component: message.name, useWhen: "Testing installation and registration.", requiredContent: ["Heading", "Plain-text message"] }],
    guidance: ["Use synthetic content, not client claims.", "Registration does not create pages automatically."],
    avoidWhen: ["Production-specific visitor guidance is required."],
  }],
});

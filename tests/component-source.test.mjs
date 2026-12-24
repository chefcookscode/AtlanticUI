// Run with Node 24 from the project root using node --test.
import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import { test } from "node:test";
import * as snippets from "../src/lib/code-snippets.ts";

const directory = new URL("../src/components/ui/", import.meta.url);
const exceptions = {
  "stacked-card-gallery.tsx": "stackedGalleryCode",
  "morphing-dropdown-nav.tsx": "morphingDropdownCode",
};

function snippetName(file) {
  const name = file.slice(0, -4).replace(/-([a-z])/g, (_, letter) => letter.toUpperCase());
  return exceptions[file] ?? name + "Code";
}

function normalize(source) {
  return source.replaceAll("\r\n", "\n").trimEnd();
}

for (const file of readdirSync(directory).filter((name) => name.endsWith(".tsx"))) {
  test(`Copy Code matches ${file}`, () => {
    const name = snippetName(file);
    const source = readFileSync(new URL(file, directory), "utf8");
    assert.equal(typeof snippets[name], "string", `Missing ${name} in src/lib/code-snippets.ts`);
    assert.equal(normalize(snippets[name]), normalize(source), `Update ${name} in src/lib/code-snippets.ts`);
  });
}

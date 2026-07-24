import assert from "node:assert/strict";
import { readFile, stat } from "node:fs/promises";
import test from "node:test";

test("exports a deployable GitHub Pages homepage", async () => {
  const indexPath = new URL("../out/index.html", import.meta.url);
  const page = await readFile(indexPath, "utf8");
  const details = await stat(indexPath);

  assert.ok(details.size > 0);
  assert.match(page, /Immobilien, die jeden Tag überzeugen/i);
  assert.match(page, /Der Unterschied liegt im Detail/i);
});

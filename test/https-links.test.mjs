import assert from "node:assert/strict";
import test from "node:test";
import Eleventy from "@11ty/eleventy";

test("rendered pages avoid HTTP links and resources", async () => {
  const pages = await new Eleventy().toJSON();
  const html = pages.filter(page => page.outputPath?.endsWith(".html"));
  assert.ok(html.some(page => page.url === "/"), "Missing homepage");

  // Check URL attributes, leaving XML namespaces in embedded SVGs alone.
  const insecure = /\b(?:href|src|action|formaction|poster|data|srcset)\s*=\s*["']?\s*http:\/\/[^\s"'<>]*/gi;
  const violations = html.flatMap(({ url, content }) =>
    (content.match(insecure) ?? []).map(match => `${url} ${match}`)
  );
  assert.deepEqual(violations, []);
});

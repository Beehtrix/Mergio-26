import assert from "node:assert/strict";
import { test } from "node:test";

import { excerpt } from "../components/projects/markdown";

test("excerpt keeps hyphens inside words", () => {
  assert.equal(
    excerpt("An open-source, self-hosted tool for small teams."),
    "An open-source, self-hosted tool for small teams.",
  );
});

test("excerpt still removes list markers", () => {
  assert.equal(excerpt("- first item\n- second item"), "first item second item");
  assert.equal(excerpt("1. first item\n2. second item"), "first item second item");
});

test("excerpt still removes horizontal rules", () => {
  assert.equal(excerpt("before\n\n---\n\nafter"), "before after");
  assert.equal(excerpt("before\n\n- - -\n\nafter"), "before after");
});

test("excerpt keeps hyphens when it truncates a meta description", () => {
  const text = excerpt(
    "A self-hosted, open-source project card excerpt that keeps its hyphens when the text is cut short.",
    60,
  );
  assert.ok(text.endsWith("…"));
  assert.match(text, /self-hosted/);
  assert.match(text, /open-source/);
});

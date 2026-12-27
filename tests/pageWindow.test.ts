import test from "node:test";
import assert from "node:assert/strict";
import { pageWindow } from "../src/lib/pageWindow";

test("pagination stays bounded for large tables", () => {
  assert.deepEqual(pageWindow(1, 0), []);
  assert.deepEqual(pageWindow(3, 4), [1, 2, 3, 4]);
  assert.deepEqual(pageWindow(1, 4000), [1, 2, 3, 4, null, 4000]);
  assert.deepEqual(pageWindow(250, 4000), [1, null, 249, 250, 251, null, 4000]);
  assert.deepEqual(pageWindow(4000, 4000), [1, null, 3997, 3998, 3999, 4000]);
});

test("current and adjacent pages remain reachable", () => {
  for (let page = 1; page <= 4000; page++) {
    const pages = pageWindow(page, 4000);
    assert.ok(pages.length <= 7);
    assert.ok(pages.includes(page));
    if (page > 1) assert.ok(pages.includes(page - 1));
    if (page < 4000) assert.ok(pages.includes(page + 1));
  }
});

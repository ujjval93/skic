import { test } from "node:test";
import assert from "node:assert/strict";
import { temporaryPassword, validDrafts } from "../src/lib/loginDraft";

test("short temporary passwords meet the same rules as edits", () => {
  for (let i = 0; i < 100; i++) {
    const value = temporaryPassword();
    assert.equal(value.length, 12);
    assert.ok(validDrafts([value], 1));
  }
  const edited = "Leaf9Breeze4";
  assert.ok(validDrafts([edited], 1));
  assert.ok(!validDrafts([edited, edited], 2));
  assert.ok(!validDrafts([edited], 2));
  for (const invalid of ["", "01012026", "Skic12345678", "Short1", "JustLettersHere"]) {
    assert.ok(!validDrafts([invalid], 1));
  }
});

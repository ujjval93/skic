import { test } from "node:test";
import assert from "node:assert/strict";
import { temporaryPassword, validDrafts } from "../src/lib/loginDraft";

test("short temporary passwords meet the same rules as edits", () => {
  for (let i = 0; i < 100; i++) {
    const value = temporaryPassword();
    assert.match(value, /^\d{8}$/);
    assert.ok(validDrafts([value], 1));
  }
  const edited = "03749281";
  assert.ok(validDrafts([edited], 1));
  assert.ok(!validDrafts([edited, edited], 2));
  assert.ok(!validDrafts([edited], 2));
  for (const invalid of ["", "1234567", "123456789", "1234abcd", " 1234567", "Skic12345678", "Short1", "JustLettersHere"]) {
    assert.ok(!validDrafts([invalid], 1));
  }
});

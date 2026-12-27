import { test } from "node:test";
import assert from "node:assert/strict";
import { registerClass, gradeLabel } from "../src/lib/schoolClass";

test("English classes and Hindi sections stay separate", () => {
  for (const label of ["1","10A","10B","11A","12B","LKG","UKG", ...Array.from({length:10},(_,i)=>i+1+"E")]) {
    const group = registerClass("Class " + label + " Girls 2026-2027");
    assert.equal(group.label, label);
    assert.equal(gradeLabel(group.level), label.replace(/(\d)[A-Z]$/, "$1"));
  }
  assert.equal(registerClass("Class 2 English Medium").label, "2E");
  assert.equal(registerClass("Class 10 E").label, "10E");
  assert.equal(registerClass("Class 2 Boys").label, "2");
  assert.throws(() => registerClass("Class 11E"));
  assert.throws(() => registerClass("Class 12 English Medium"));
});

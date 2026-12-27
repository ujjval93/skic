import { registerKey } from "../src/lib/studentIdentity";
import { studentSchema } from "../src/lib/formValidationSchemas";
import { test } from "node:test";
import assert from "node:assert/strict";
import { validBatch, provision, productionAccounts } from "../src/lib/studentLogin";

test("reject duplicates, invalid usernames, empty batches and multi-user resets", () => {
  assert.ok(validBatch(["0001", "0002"], "create"));
  assert.ok(validBatch(["0001"], "reset"));
  for (const rolls of [[], ["0001", "0001"], ["admin"], Array.from({ length: 11 }, (_, i) => String(1000 + i))])
    assert.equal(validBatch(rolls, "create"), false);
  assert.equal(validBatch(["0001", "0002"], "reset"), false);
});

test("development keys cannot issue school logins", () => {
  process.env.CLERK_SECRET_KEY = "sk_test_example";
  process.env.SKIC_STUDENT_ACCOUNTS = "enabled";
  assert.ok(!productionAccounts());
});

test("two simulated accounts get different passwords and a reset before linking", async () => {
  const calls: string[] = [];
  const run = (roll: string) => provision(roll, {
    create: async () => "user_" + roll,
    requireChange: async id => calls.push("reset " + id),
    link: async id => { calls.push("link " + id); },
    remove: async () => assert.fail(),
  });
  const a = await run("0001"), b = await run("0002");
  assert.notEqual(a.password, b.password);
  assert.deepEqual(calls, ["reset user_0001", "link user_0001", "reset user_0002", "link user_0002"]);
});

test("remove only the newly created identity if linking fails", async () => {
  const removed: string[] = [];
  await assert.rejects(provision("0001", {
    create: async () => "new-user",
    requireChange: async () => {},
    link: async () => { throw new Error("failed"); },
    remove: async id => removed.push(id),
  }));
  assert.deepEqual(removed, ["new-user"]);
});

test("both original numeric and permanent SKIC usernames work for issue and reset", () => {
  for (const username of ["1457001", "skic0001", "skic10000", "skic000001", "skic1000000"]) {
    assert.ok(validBatch([username], "create"));
    assert.ok(validBatch([username], "reset"));
  }
  assert.equal(validBatch(["skic01"], "reset"), false);
});

test("promotion accepts a new placement but strips identity changes", () => {
  const data = {
    id: "register_skic000001", username: "skic000002", registerKey: "new",
    classId: 2, rollNumber: "001", academicYear: "2027-2028",
    name: "Test", surname: "", address: "", bloodType: null, sex: null, birthday: null, parentId: null,
  };
  const updated = studentSchema.parse(data);
  assert.equal(updated.rollNumber, "001");
  assert.equal(updated.id, data.id);
  assert.ok(!("username" in updated || "registerKey" in updated));
  assert.ok(!studentSchema.safeParse({ ...data, academicYear: "2027-2026" }).success);
});

test("same roll can be reused across classes and sessions", () => {
  const slots = [registerKey("1", null, "001"), registerKey("2", null, "001"),
    registerKey("1", "2026-2027", "001"), registerKey("1", "2027-2028", "001")];
  assert.equal(new Set(slots).size, 4);
});

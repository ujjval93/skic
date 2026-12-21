import { test } from "node:test";
import assert from "node:assert/strict";
import { validBatch, provision, productionAccounts } from "../src/lib/studentLogin";

test("reject duplicates, non-numeric rolls, empty batches and multi-user resets", () => {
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

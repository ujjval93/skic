import test from "node:test";
import assert from "node:assert/strict";
import { publicCounts } from "../src/lib/publicCounts";

test("public counts share one read during a burst and refresh after 60 seconds", async () => {
  let calls = 0;
  let now = 0;
  const read = publicCounts(async () => [++calls, 10], () => now);
  const values = await Promise.all(Array.from({ length: 2000 }, read));
  assert.equal(calls, 1);
  assert.ok(values.every(([students]) => students === 1));
  now = 59999;
  assert.deepEqual(await read(), [1, 10]);
  now++;
  assert.deepEqual(await read(), [2, 10]);
});

test("a failed count does not poison later requests", async () => {
  let calls = 0;
  const read = publicCounts(async () => {
    if (++calls === 1) throw new Error("offline");
    return [2, 10];
  });
  await assert.rejects(read(), /offline/);
  assert.deepEqual(await read(), [2, 10]);
});

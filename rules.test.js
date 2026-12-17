const test = require("node:test");
const assert = require("node:assert/strict");
const { samples, run } = require("./rules.js");
const expected = {
  "P-121": ["done", "Proposal drafted, $2,280"],
  "P-122": ["review", "Approval sent, $4,500"],
  "P-123": ["done", "Proposal drafted, $2,700"],
  "P-124": ["review", "Rep asked to pick a product"],
  "P-125": ["stop", "Left out of the proposal"],
};
for (const row of run()) {
  const item = samples.find((s) => s.id === row.id);
  test(row.id + ": " + item.in, () => {
    assert.deepEqual([row.result, row.out], expected[row.id]);
    assert.ok(row.why, "every decision gives a reason");
  });
}
test("moving the limit to 40 changes P-122", () => {
  const row = run(40).find((r) => r.id === "P-122");
  assert.deepEqual([row.result, row.out], ["done", "Proposal drafted, $4,500"]);
});

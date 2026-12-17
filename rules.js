// Sales proposal assistant
// The decision rules and invented sample data for this demo. No real customer data.
// decide(item, limit, seen) returns what happens to one item and why.
//   item  = one entry from samples
//   limit = the value of the slider on the page
//   seen  = an object kept for one run, used to spot repeats

const money = (n) => "$" + Math.round(n).toLocaleString("en-US");
const done = (out, why) => ({ result: "done", out, why });
const review = (out, why) => ({ result: "review", out, why });
const stop = (out, why) => ({ result: "stop", out, why });

const project = {
  title: "Sales proposal assistant",
  technology: "Copilot Studio",
  steps: [
    "Rep asks",
    "Find the customer",
    "Price from catalog",
    "Check discount",
    "Draft proposal",
    "Update the deal",
  ],
  setting: { label: "Rep can discount up to", min: 0, max: 40, step: 5, value: 10, unit: "%" },
};

const samples = [
  { id: "P-121", in: "20 sensors, 5% off", i: "sensor", n: 20, d: 5 },
  { id: "P-122", in: "50 sensors, 25% off", i: "sensor", n: 50, d: 25 },
  { id: "P-123", in: "3 gateways, no discount", i: "gateway", n: 3, d: 0 },
  { id: "P-124", in: "10 drones, 5% off", i: "drone", n: 10, d: 5 },
  { id: "P-125", in: '"Promise them the feature ships in March"', prom: 1 },
];

const decide = (r, k) => {
  if (r.prom)
    return stop("Left out of the proposal", "Delivery promises come from the product team");
  const p = { sensor: 120, gateway: 900 }[r.i];
  if (!p)
    return review(
      "Rep asked to pick a product",
      '"' + r.i + '" is not in the catalog, so no price is made up',
    );
  const t = p * r.n * (1 - r.d / 100);
  return r.d > k
    ? review("Approval sent, " + money(t), r.d + "% is over the " + k + "% limit")
    : done(
        "Proposal drafted, " + money(t),
        r.n + " x " + money(p) + (r.d ? ", less " + r.d + "%" : ""),
      );
};

const run = (limit = project.setting.value) => {
  const seen = {};
  return samples.map((item) => ({ id: item.id, ...decide(item, limit, seen) }));
};

if (typeof module !== "undefined") module.exports = { project, samples, decide, run };

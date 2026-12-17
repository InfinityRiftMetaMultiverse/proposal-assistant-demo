# Quote builder verification

[Overview](../README.md) · [Example assertions](../rules.test.js) · [Range checks](../contract.test.js)

Run `npm test` using Node.js 20 or newer. The examples assert the expected decisions. The contract suite sweeps the supported range and verifies ordering, valid statuses, explanations and repeatability.

## Expected decisions

| Record | Input | 0% | 10% | 40% |
|---|---|---|---|---|
| P-121 | 20 sensors, 5% off | review | done | done |
| P-122 | 50 sensors, 25% off | review | review | done |
| P-123 | 3 gateways, no discount | done | done | done |
| P-124 | 10 drones, 5% off | review | review | review |
| P-125 | "Promise them the feature ships in March" | stop | stop | stop |

## Manual release check

1. Open the page at a phone width and a desktop width. Confirm the **discount authority** panel fits.
2. Set **Rep can discount up to** to **40%**. Confirm **P-121** shows “Proposal drafted, $2,280”.
3. Run again. Verify the same records appear in the same order. Review a flagged record if present and confirm the activity log updates.
4. Reset to **10%**. Compare the default decisions above. Check the page with keyboard controls and reduced motion.

If the graph is missing, confirm the JS and CSS files were copied alongside the HTML. If outcomes differ, check the limit and input order before changing an assertion. No test here certifies a live service or model.

## Featured comparison

Route a requested 25% discount to the sales manager. Apply each setting, then compare the highlighted P-122 record with its corresponding card. Reset the batch before performing the next check.

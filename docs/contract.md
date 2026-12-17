# Quote builder contract

[Overview](../README.md) · [Rules](../rules.js)

## Rep can discount up to

| Minimum | Default | Maximum | Step |
|---|---|---|---|
| 0% | 10% | 40% | 5 |

`run(limit)` evaluates the fixed batch in order and returns one result per record. Omitting the limit selects the default. `decide(item, limit, seen)` evaluates one fixture. Share one fresh object across an ordered batch for rules that track duplicates. Values outside the listed settings and arbitrary untrusted input are outside the contract.

## Input example

```json
{
  "id": "P-121",
  "in": "20 sensors, 5% off",
  "i": "sensor",
  "n": 20,
  "d": 5
}
```

The stable ID joins the result to its source. The display text appears in the queue. The other fields are scenario-specific inputs used by the policy. See [all fixtures](../rules.js).

## Default result

```json
{
  "id": "P-121",
  "result": "done",
  "out": "Proposal drafted, $2,280",
  "why": "20 x $120, less 5%"
}
```

The status is `done` for a simulated action, `review` for human attention or `stop` when processing must halt for that record. The output describes the decision and the reason explains the rule.

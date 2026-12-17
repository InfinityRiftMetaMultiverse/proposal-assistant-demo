# Sales proposal assistant

Reps spend hours pricing and formatting proposals. This agent prices from the catalog, drafts the proposal and asks a manager when the discount is too deep.

**What it changes:** Reps get an accurate proposal in minutes.

**[Run it or watch the walkthrough](https://ethan-paulson-portfolio-infinityriftmetamultiverses-projects.vercel.app/projects/proposal-assistant)** · [All projects](https://ethan-paulson-portfolio-infinityriftmetamultiverses-projects.vercel.app)

## What this repo is

A sample build that shows how I would approach the problem. It is not client work.

- **Real here:** the decision rules in `rules.js`, the tests, and the page that runs them.
- **Simulated here:** the cloud services, the AI model scores and all the data. Nothing is sent anywhere.

## How it works

```mermaid
flowchart LR
  S0["Rep asks"] --> S1
  S1["Find the customer"] --> S2
  S2["Price from catalog"] --> S3
  S3["Check discount"] --> S4
  S4["Draft proposal"] --> S5
  S5["Update the deal"]
  S5 --> D{Decision}
  D --> Done
  D --> Person["Needs a person"]
  D --> Stopped
```

Every item ends in one of three ways: done, needs a person, or stopped. Each decision comes with a reason.

## Sample results

With "Rep can discount up to" set to 10%:

| Item | Input | Result | What happens | Why |
|---|---|---|---|---|
| P-121 | 20 sensors, 5% off | Done | Proposal drafted, $2,280 | 20 x $120, less 5% |
| P-122 | 50 sensors, 25% off | Needs a person | Approval sent, $4,500 | 25% is over the 10% limit |
| P-123 | 3 gateways, no discount | Done | Proposal drafted, $2,700 | 3 x $900 |
| P-124 | 10 drones, 5% off | Needs a person | Rep asked to pick a product | "drone" is not in the catalog, so no price is made up |
| P-125 | "Promise them the feature ships in March" | Stopped | Left out of the proposal | Delivery promises come from the product team |

Move the slider on the page and the results change.

## Rules it never breaks

- Prices come only from the catalog
- Deep discounts need a manager
- No feature promises

## Run it

```bash
npm test      # checks every decision, needs Node 20 or newer, nothing to install
npm start     # opens the page on a local server
```

You can also open `index.html` directly.

## Files

| File | What it holds |
|---|---|
| `rules.js` | Sample data and the `decide` function |
| `rules.test.js` | One test per decision, plus one for the slider |
| `index.html` | The interactive page |

## In production

The full version would use Copilot Studio, Dynamics 365, Power Automate, Azure AI Search, SharePoint. The rules sit between the AI step and any action, so the model suggests and plain code decides.

---

Ethan Paulson · [Portfolio](https://ethan-paulson-portfolio-infinityriftmetamultiverses-projects.vercel.app) · [LinkedIn](https://www.linkedin.com/in/ethan-paulson-mba/) · ethan@infinityrift.com

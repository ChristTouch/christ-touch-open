# Christ Touch Open

A small, dependency-free TypeScript toolkit for prototyping safe business automation flows and estimating their hypothetical financial impact.

This is an early-stage open-source release of selected reusable components developed as part of Christ Touch Solutions. It is intended for students, developers and small-business technology teams exploring workflow design. No established adoption or production usage is claimed.

## What it does

- **Workflow simulator:** Model triggers, conditions, delays, actions and outcomes in memory. Inspect completion status and logs, and see a simulated flow stop when an eligibility condition fails.
- **ROI calculator:** Estimate contribution, monthly net, annual net, payback and break-even order volume from five inputs. Currency outputs are integer cents; the input strings are in major currency units.
- **No external side effects:** The simulator does not send messages, connect to a CRM, perform delays in real time, or execute actual automation actions.

## Getting started

Use Node.js 24 or later. No dependencies or API keys are required.

```sh
git clone https://github.com/ChristTouch/christ-touch-open.git
cd christ-touch-open
npm test
npm run example
```

The example demonstrates a permission check and a hypothetical reminder, then runs the calculator.

## Using the calculator

```ts
import { estimate } from "./src/roi.ts";

const result = estimate(["100", "25", "10", "300", "100"]);
console.log(result);
```

Inputs, in order: monthly orders, revenue per order, variable cost per order, setup cost, monthly recurring cost. It returns null for invalid inputs. ROI and payback depend on the assumptions provided; this is a planning aid, not a guarantee of outcomes.

## Project status

Early prototype. The code is intended for experimentation and education. Feedback, bug reports and contributions are welcome. The full commercial website, customer data, internal business logic and private workflow templates are not included.

## License

MIT. See [LICENSE](LICENSE).

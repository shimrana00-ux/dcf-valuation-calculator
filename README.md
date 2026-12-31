# DCF Valuation Calculator

**Estimate equity value per share using a five-year unlevered free-cash-flow forecast and a Gordon growth terminal value.**

[![Live Demo](https://img.shields.io/badge/Live-Demo-16a34a?style=for-the-badge)](https://shimrana00-ux.github.io/dcf-valuation-calculator/)
[![Free](https://img.shields.io/badge/Free-Open%20Access-0b3d2e?style=for-the-badge)](https://shimrana00-ux.github.io/dcf-valuation-calculator/)
[![MIT](https://img.shields.io/badge/License-MIT-111827?style=for-the-badge)](LICENSE)

**[▶ Open the live calculator](https://shimrana00-ux.github.io/dcf-valuation-calculator/)**

## Inputs

- Current annual free cash flow
- Annual FCF growth rate
- Discount rate / WACC
- Terminal growth rate
- Net debt
- Diluted shares outstanding

## Calculation

The tool forecasts five annual FCF amounts, discounts each to present value, estimates terminal value using the Gordon growth formula, discounts terminal value, subtracts net debt, and divides by diluted shares.

`Equity value = PV(forecast FCF) + PV(terminal value) − net debt`

`Value per share = equity value ÷ diluted shares`

The discount rate must exceed terminal growth. FCF and diluted shares must be positive.

## Limitations

This is a simplified unlevered DCF, not a full valuation model. It does not separately model working capital, capex, taxes, changing margins, stock-based compensation, dilution over time, leases, minority interests, or multi-stage terminal scenarios. Results are highly sensitive to WACC, terminal growth, and normalized FCF. Use scenarios and compare with other valuation methods.

## Run locally

Open `index.html` in a modern browser. No account or API key is required.

## Part of Eleanor Ridge

Browse the [Eleanor Ridge portfolio](https://shimrana00-ux.github.io/apex-stack/portfolio/) and related tools: [WACC Calculator](https://shimrana00-ux.github.io/wacc-calculator/), [ROIC Calculator](https://shimrana00-ux.github.io/roic-calculator/), and [Reverse DCF](https://shimrana00-ux.github.io/reverse-dcf-implied-growth/).

## License

MIT — see [LICENSE](LICENSE).

For education only; not investment advice.

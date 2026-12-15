# Shareholder Loan Exposure Forecasting & Monitoring Dashboard

**Undergraduate thesis — in progress.** A research project comparing ARIMA, Prophet and XGBoost against a naive baseline for forecasting the daily Total Exposure of a corporate shareholder-loan (SHL) portfolio, paired with an interactive NiceGUI monitoring dashboard.

> **Data privacy:** the company portfolio data used in this thesis is confidential. This repository documents the methodology, anonymised workflow and evaluation design only. No raw worksheets, entity names or portfolio values are published.

## At a glance

| Item | Value |
|---|---|
| Target | Daily Total Exposure (Outstanding Principal + Outstanding Interest) |
| History | 1,539 calendar days (14 Apr 2022 – 30 Jun 2026) |
| Source audit | 39 Excel worksheets; 32 loan agreements |
| Validation design | 12 expanding-window origins × 30-day horizon |
| Final test | 3 chronological 30-day blocks (90 days), locked before modelling |
| Models | ARIMA, Prophet, XGBoost + naive persistence baseline |
| Metrics | MAE, RMSE, MAPE, gain over naive, 80% interval coverage, Ljung–Box, test/CV error ratio |
| Dashboard | 4 pages: portfolio, model evaluation, tuning/diagnostics, 30-day projection |
| Stack | Python · statsmodels · Prophet · XGBoost · NiceGUI · Apache ECharts |

## Why this project

The company monitored its SHL portfolio mainly through spreadsheets. The goal is one daily series that reconciles the contract-level records, a fair out-of-sample benchmark of forecasting methods, and a dashboard that puts history, evaluation and a 30-day projection in the same place for treasury planning.

## What was built

1. **Reconciliation.** Audit 39 worksheets and 32 loan agreements; separate summary sheets from contract details so balances are not double-counted; build a continuous daily series (1,539 dates) by carrying the last observed balance forward on days without transactions.
2. **Leakage-safe split.** Keep the final 90 days as a locked test set. Use the earlier development period for all feature selection, hyperparameter choices and interval calibration.
3. **Validation.** 12 non-overlapping expanding-window origins (12 × 30 days) inside the development period; evaluate each model on the same 30-day horizon and on the same three final test blocks.
4. **Models.** Stationary ARIMA, origin-anchored Prophet, recursive-differenced XGBoost with a robust loss, and a naive persistence baseline. The baseline is there to answer the honest question: does modelling beat simply carrying the last balance forward?
5. **Evaluation.** MAE as the primary metric, with RMSE, MAPE, improvement over naive, empirical coverage of 80% prediction intervals, residual autocorrelation and a test/CV overfitting ratio.
6. **Dashboard.** A NiceGUI + ECharts prototype with portfolio history and KPIs, model comparison, tuning/diagnostics, and a 30-day projection view; filters reconcile aggregates against the model outputs.

## Status

- [x] Data audit and daily series construction
- [x] Methodology and evaluation protocol
- [x] Dashboard prototype
- [ ] Final model runs and thesis write-up *(in progress)*
- [ ] Final held-out evaluation and conclusions

Because the thesis is still in progress, **no final performance claims are made here**. The project's public value is the evaluation design: chronological splits, a naive baseline, no in-block actuals, and metrics that separate point accuracy from uncertainty.

## Visuals

The workflow is summarised in [`assets/workflow.svg`](assets/workflow.svg). It shows the audit → split → 12-origin validation → locked test → evaluation → dashboard path, without exposing company data.

## Repository contents

```text
.
├── README.md
└── assets/
    └── workflow.svg
```

The private thesis workspace (raw data, notebooks, dashboard code) stays outside this public repository. If you need the full methodology or a walkthrough, feel free to reach out.

## Related skills demonstrated

Time-series validation · expanding-window backtesting · ARIMA/Prophet/XGBoost · interval calibration · overfitting diagnostics · data reconciliation · NiceGUI/ECharts dashboard design · executive-oriented data storytelling.

# Loan Approval Prediction — Data Mining

A data mining course project that predicts whether a loan application is approved, then uses clustering and PCA to describe borrower risk segments. The final outputs are wrapped in a Streamlit dashboard.

## At a glance

| Item | Value |
|---|---|
| Task | Binary loan-approval classification + borrower segmentation |
| Models | Logistic Regression, Random Forest |
| Segmentation | K-Means + PCA |
| Validation | 5-fold cross-validation |
| 5-fold CV accuracy | **82.0%** |
| Interface | Streamlit dashboard |
| Stack | Python · pandas · scikit-learn · Seaborn · Streamlit |

## Problem

A lending team needs to understand which application profiles are likely to be approved and which borrower segments exist beneath the approval decision. The project covers the full pipeline from data understanding to a dashboard, following CRISP-DM stages.

## What was built

1. **Data understanding.** Inspect shape, types, missing values, duplicates, class balance and feature distributions.
2. **Preparation.** Clean and encode features, handle missing values, scale numeric variables for linear models, and persist a processed dataset.
3. **Classification.** Train and tune Logistic Regression and Random Forest with cross-validation and hyperparameter search.
4. **Segmentation.** Use K-Means and PCA to explore borrower risk profiles and visualise cluster structure.
5. **Dashboard.** Expose the model and segmentation outputs in a Streamlit app for exploration.

## Results

- **5-fold cross-validation accuracy: 82.0%** for the baseline classification setup.
- The notebook also reports a tuned holdout evaluation (precision/recall/F1 and confusion matrix); see the final section for the full comparison.
- K-Means + PCA produce interpretable borrower segments that complement the approval classifier.

## Files

```text
.
├── notebook.ipynb      # EDA, preprocessing, models, clustering, dashboard code
└── data/
    └── loan_data.csv   # public loan-approval dataset
```

## Run

```bash
cd projects/06-loan-approval-prediction
jupyter notebook notebook.ipynb
```

The notebook reads `data/loan_data.csv`; adjust the path in the first data-loading cell if you run it from another directory.

## Notes

- The project was completed as a team assignment for a Data Mining course; this README summarises the workflow and results for portfolio purposes.
- The label is loan approval, not credit default. The output should be read as a decision-support exploration, not a production credit-scoring model.

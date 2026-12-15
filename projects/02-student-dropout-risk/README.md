# Student Dropout Risk Prediction — XGBoost + SHAP

A BNSP certification project (Project Associate Data Science / LSP Informatika Telkom University) that predicts student academic risk from 36 features and was later reframed as a binary early-warning model for dropout.

> Academic/certification project. The model is a decision-support example, not an automated decision system for individual students.

## At a glance

| Item | Value |
|---|---|
| Records | 4,424 student records |
| Features | 36 predictors + 1 target |
| Target | 3-class academic status → binary dropout risk |
| Best 3-class test accuracy | 77.63% |
| Binary dropout recall (after tuning) | **85.9%** (244 / 284 at-risk students) |
| Binary accuracy / F1 | 85.99% / 0.7974 |
| Validation split | Stratified 80:20 (3,539 train / 885 test) |
| Certification documentation | 12 competency units, 16-page report |

## Problem

The Academic Bureau needed an early-warning model that identifies students at risk of dropping out. In that framing, missing a true dropout (a false negative) is more costly than a false alarm, so the final model was optimised for recall under a minimum of 75%.

## Pipeline

1. **Audit.** 4,424 rows × 37 columns (36 features + target); 0 missing values, 0 duplicates.
2. **Clean.** IQR clipping on 12 numeric variables (outliers before: e.g. 179 in previous qualification grade, 86 in admission grade — reduced to 0 after clipping).
3. **Select features.** Top 15 features using XGBoost importance and mean |SHAP|; the leading signals were second-semester approved units, tuition-fee status and first-semester approved units.
4. **Model.** Compare Decision Tree, Logistic Regression, Random Forest, XGBoost (all features) and XGBoost (top 15) on 3-class academic status.
5. **Reframe.** Convert the target to binary `Dropout` vs `Enrolled/Graduate`; tune class weighting (`scale_pos_weight ≈ 2.11×`) and a 0.42 probability threshold to meet the recall requirement.
6. **Document.** A 16-page report and reproducible Colab notebook cover all 12 competency units: data collection, review, validation, labelling SOP, modelling, evaluation and business recommendations.

## Results

### 3-class comparison

| Model | Test accuracy |
|---|---:|
| XGBoost (top 15 features) | **77.63%** |
| XGBoost (all features) | 77.29% |
| Other benchmarked models | reported in the notebook/report |

### Binary dropout challenge

| Stage | Recall (dropout) | Accuracy | F1 (dropout) | False negatives |
|---|---:|---:|---:|---:|
| Before challenge (3-class framing) | 71.8% | — | — | — |
| After binary reframing + class weighting + threshold | **85.9%** | 85.99% | 0.7974 | 80 → 40 |

The final model catches 244 of 284 at-risk students in the held-out test set.

## Visuals

The report contains the confusion matrices, SHAP/feature-importance charts and the before/after comparison. Start with [`report/Ringkasan_Challenge_CH2B.pdf`](report/Ringkasan_Challenge_CH2B.pdf) for a one-page summary, or open the full [`report/Laporan_Sertifikasi_Project_Associate_Data_Science.pdf`](report/Laporan_Sertifikasi_Project_Associate_Data_Science.pdf).

## Files

```text
.
├── notebook.ipynb                                  # full analysis, experiments and challenge
├── data/
│   └── Students.xlsx                               # public student dataset
└── report/
    ├── Laporan_Sertifikasi_Project_Associate_Data_Science.pdf
    └── Ringkasan_Challenge_CH2B.pdf
```

## Run

```bash
cd projects/02-student-dropout-risk
jupyter notebook notebook.ipynb
```

The notebook expects `data/Students.xlsx`. If it is missing, the first cell also offers a Google Colab upload fallback.

## Notes

- The dataset is the public *Predict Students' Dropout and Academic Success* dataset (UCI Machine Learning Repository).
- The 3-class and binary results use different targets; compare them as stages of the same project, not as direct benchmarks on the same label space.
- The project includes an explicit evaluation-tolerance table (minimum recall, accuracy and F1) so the target can be judged against a stated requirement rather than an arbitrary score.

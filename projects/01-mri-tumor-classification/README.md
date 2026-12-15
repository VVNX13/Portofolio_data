# Brain Tumour MRI Classification — CNN vs DenseNet121

Four-class brain MRI classification (glioma, meningioma, notumour, pituitary) comparing a from-scratch CNN baseline with a two-stage DenseNet121. The project includes a leakage audit, ROC and per-class analysis, Grad-CAM inspection, and an interactive NiceGUI prediction dashboard.

> Academic research project on a public brain-tumour benchmark dataset. **Not a clinical diagnostic tool.**

## At a glance

| Metric | CNN baseline | DenseNet121 (proposed) |
|---|---:|---:|
| Accuracy | 91.67% | 91.16% |
| Macro precision | 0.9184 | 0.9145 |
| Macro recall | 0.9158 | 0.9103 |
| Macro F1 | 0.9154 | 0.9092 |
| ROC-AUC (OvR) | 0.9652 | **0.9793** |
| Critical false negatives (tumour → notumour) | 53 | **27 (−49%)** |
| Parameters | 583,204 | 7,041,604 |
| Inference latency (GPU) | 2.63 ms/image | 19.0 ms/image |

The proposed DenseNet121 trades 0.51 percentage points of accuracy and 7× inference latency for a higher ROC-AUC and a **49% reduction in critical false negatives** — the error that matters most in a screening context.

## Data integrity

| Check | Result |
|---|---|
| Initial images | 7,200 (5,600 train / 1,600 test; 1,400 and 400 per class) |
| Duplicate audit (MD5) | 340 records in duplicate groups (153 unique images) |
| Label conflicts | 0 |
| Train–test overlap | 0 |
| Intra-split duplicates removed | 187 |
| Final clean images | 7,013 |
| Stratified split | 4,343 train / 1,086 validation / 1,584 test |

## Approach

1. **Audit first.** MD5-hash all images, inspect duplicate groups and label conflicts, then remove intra-split duplicates so the test set stays untouched.
2. **Baseline.** Train a compact four-block CNN from scratch (`Adam`, lr 1e-3, early stopping; best checkpoint at epoch 47).
3. **Two-stage transfer learning.** Freeze an ImageNet-pretrained DenseNet121 and train the classifier head (stage 1), then unfreeze `conv5` and fine-tune at lr 1e-5 while keeping batch-norm layers frozen (stage 2; best validation loss 0.1623 at epoch 19).
4. **Evaluate beyond accuracy.** Macro and per-class metrics, ROC-AUC, confusion matrix, critical false negatives, and Grad-CAM for correct and misclassified examples.
5. **Make it inspectable.** Ship a NiceGUI + Apache ECharts dashboard with metric views, dataset/EDA tabs, ROC curves, Grad-CAM and a live single-image prediction demo.

## Visuals

![Confusion matrix — CNN vs DenseNet121](assets/05_confusion_matrix.png)

![Grad-CAM examples on correct predictions](assets/06_gradcam_benar.png)

More EDA, augmentation and training-curve figures are in [`assets/`](assets/).

## Results in context

- **Pituitary recall:** 0.9925 with 0 false negatives into `notumour`.
- **Glioma recall** dropped from 0.8238 to 0.7694 — glioma and meningioma can look morphologically similar.
- **Latency:** 19.0 ms/image on GPU vs 2.63 ms/image for the lightweight CNN; the dashboard reports both so the accuracy–latency trade-off is explicit.

## Run locally

```bash
cd projects/01-mri-tumor-classification
python -m venv .venv
# Windows: .venv\Scripts\activate
# macOS/Linux: source .venv/bin/activate
pip install -r requirements.txt
python app.py
```

The dashboard opens at `http://localhost:8080`. The three `.keras` checkpoints in [`models/`](models/) are auto-detected by the prediction tab.

> TensorFlow ≥ 2.16 is required for the `.keras` checkpoints. If you only want the static dashboard, `nicegui` is enough; live inference additionally needs TensorFlow and Pillow.

## Files

```text
.
├── app.py                               # NiceGUI dashboard
├── inference.py                         # inference + Grad-CAM engine
├── data.json                            # evaluation metrics and training history
├── requirements.txt
├── notebook/
│   └── MRI_Visualisasi_Dashboard.ipynb  # evaluation and visualisation notebook
├── models/
│   ├── best_cnn_baseline.keras
│   ├── best_densenet_stage1.keras
│   └── best_densenet_finetuned.keras
└── assets/                              # EDA, augmentation, curves, confusion matrix, Grad-CAM
```

## Dataset

Public four-class brain MRI dataset (glioma, meningioma, notumour, pituitary). The raw images are not redistributed in this repository; see the notebook for the expected folder layout (`Training/` and `Testing/` with one subfolder per class).

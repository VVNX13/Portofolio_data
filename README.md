<div align="center">

# Devano Bentara Wadja Medho

### Data Science · Machine Learning · Computer Vision

**Information Systems student at Telkom University · BNSP-certified Associate Data Scientist**

[**Portfolio website**](https://vvnx13.github.io/Portofolio_data/) · [LinkedIn](https://www.linkedin.com/in/devano-bentara-wadja-medho-3979ba285) · [Email](mailto:devanobentara@gmail.com) · [Certificates](https://drive.google.com/drive/folders/1Gfy84ECO8Q-dhM7qPFUj-4LLWFpp6Vq1)

![Python](https://img.shields.io/badge/Python-3776AB?style=flat-square&logo=python&logoColor=white)
![PyTorch](https://img.shields.io/badge/PyTorch-EE4C2C?style=flat-square&logo=pytorch&logoColor=white)
![TensorFlow](https://img.shields.io/badge/TensorFlow-FF6F00?style=flat-square&logo=tensorflow&logoColor=white)
![scikit-learn](https://img.shields.io/badge/scikit--learn-F7931E?style=flat-square&logo=scikitlearn&logoColor=white)
![SQL](https://img.shields.io/badge/SQL-336791?style=flat-square&logo=postgresql&logoColor=white)

</div>

---

I'm **Devano**, an Information Systems student at Telkom University (7th semester, GPA 3.78/4.00) and a BNSP-certified Associate Data Scientist. I like the part of data work where a messy spreadsheet becomes a reliable dataset, a baseline becomes a fair benchmark, and a model becomes something a person can actually use.

This repository is a growing collection of my projects — deep learning, computer vision, forecasting, NLP, and exploratory analysis. Every project folder contains a README with the problem, approach, and the numbers behind the result.

## Selected projects

| # | Project | What it shows | Stack | Links |
|---|---|---|---|---|
| 01 | **Brain Tumour MRI Classification** | CNN baseline vs two-stage DenseNet121 on 7,013 MRI images; leakage audit, Grad-CAM and a NiceGUI inference dashboard. **91.16% accuracy · 0.9793 ROC-AUC · −49% critical false negatives** | TensorFlow/Keras · DenseNet121 · Grad-CAM · NiceGUI | [Case study](projects/01-mri-tumor-classification/) · [Notebook](projects/01-mri-tumor-classification/notebook/MRI_Visualisasi_Dashboard.ipynb) |
| 02 | **Student Dropout Risk Prediction** | BNSP certification project: XGBoost + SHAP on 4,424 student records; tuned for dropout recall under a ≥75% constraint. **85.9% recall · 244/284 at-risk students caught** | XGBoost · SHAP · scikit-learn | [Case study](projects/02-student-dropout-risk/) · [Report](projects/02-student-dropout-risk/report/Laporan_Sertifikasi_Project_Associate_Data_Science.pdf) |
| 03 | **Shareholder Loan Exposure Forecasting** | Undergraduate thesis: ARIMA, Prophet and XGBoost vs a naive baseline on a 1,539-day corporate portfolio series; NiceGUI monitoring dashboard. *In progress.* | statsmodels · Prophet · XGBoost · NiceGUI | [Case study](projects/03-shl-exposure-forecasting/) |
| 04 | **Neural Collaborative Filtering** | PyTorch NCF recommender benchmarked against user- and item-based collaborative filtering. **0.2934 test RMSE vs 0.5280 baseline** | PyTorch · embeddings · MLP | [Case study](projects/04-neural-collaborative-filtering/) · [Notebook](projects/04-neural-collaborative-filtering/notebook.ipynb) |
| 05 | **Amazon India Review Sentiment** | 1,465 bundled product rows unpacked into 20,473 reviews; VADER sentiment and category-level complaint drivers. **59.7% positive · 12.3% negative** | Python · VADER · NLTK · Plotly | [Case study](projects/05-amazon-sentiment-analysis/) · [Notebook](projects/05-amazon-sentiment-analysis/notebook.ipynb) |
| 06 | **Loan Approval Prediction** | Data mining course project: Logistic Regression, Random Forest, K-Means/PCA risk segments and a Streamlit dashboard. **82.0% 5-fold CV accuracy** | scikit-learn · Streamlit · PCA | [Case study](projects/06-loan-approval-prediction/) · [Notebook](projects/06-loan-approval-prediction/notebook.ipynb) |
| 07 | **Anatomy of a Bestseller** | EDA of 210 bestselling books (2023–2025): dominant genre, author concentration and page-count distribution. **Median: 36 pages** | pandas · Matplotlib · Seaborn | [Case study](projects/07-anatomy-of-a-bestseller/) · [Notebook](projects/07-anatomy-of-a-bestseller/notebook.ipynb) |
| 08 | **SHL Portfolio Monitoring — Power BI** | Anonymized Power BI monitoring dashboard: multi-fact constellation model (3 fact tables · 4 dimensions), 31 DAX measures, two report pages (Monitoring, Detail PK), and validation checks for duplicate keys/unmatched PKs. **Rp1.59T demo exposure** | Power BI · DAX · Power Query · Data Modeling | [Case study](projects/08-powerbi-portfolio-monitoring/) |

## Repository map

```text
.
├── docs/                         # static portfolio website (GitHub Pages)
│   ├── index.html
│   └── assets/{css,js,img,docs}
├── projects/
│   ├── 01-mri-tumor-classification/
│   ├── 02-student-dropout-risk/
│   ├── 03-shl-exposure-forecasting/
│   ├── 04-neural-collaborative-filtering/
│   ├── 05-amazon-sentiment-analysis/
│   ├── 06-loan-approval-prediction/
│   ├── 07-anatomy-of-a-bestseller/
│   └── 08-powerbi-portfolio-monitoring/
└── README.md
```

The portfolio website is plain HTML/CSS/JavaScript in [`docs/`](docs/) and is published with GitHub Pages. It has no build step and no backend.

## Certifications

- **BNSP — Associate Data Scientist (Ilmuwan Data Madya)**, LSP Informatika, 2026 — KOMPETEN. [Document](https://drive.google.com/file/d/1S1wsJaRZRgsRcIVkRq1XXkxY4to3KgoW/view)
- **DataCamp — Associate Data Analyst**, Nov 2025. [Certificate](https://drive.google.com/file/d/1bf5x-nOIzOjVNBb1lHYPTu-KBQUVZzRG/view)
- **EPrT English Proficiency**, score 540, Telkom University Language Center, 2026. [Score report](https://drive.google.com/file/d/1F5Uw3bAPXVYGtyj0xZZrGBpLxuHSWxdd/view)

## Notes on data and privacy

- The shareholder-loan thesis uses confidential company data. Only the methodology, anonymised workflow and aggregate evaluation design are public; raw worksheets and entity names are not included.
- The Power BI portfolio-monitoring project uses an anonymized demo dataset with entity labels such as PT A–PT E; raw company data and source files are not redistributed.
- The MRI project uses a public brain-tumour benchmark dataset and is for academic research only — it is not a clinical diagnostic tool.
- The Amazon, loan-approval and bestseller notebooks include their source datasets or document the public source in the project README.

## Get in touch

- Portfolio: [vvnx13.github.io/Portofolio_data](https://vvnx13.github.io/Portofolio_data/)
- LinkedIn: [devano-bentara-wadja-medho-3979ba285](https://www.linkedin.com/in/devano-bentara-wadja-medho-3979ba285)
- GitHub: [github.com/VVNX13](https://github.com/VVNX13)
- Email: [devanobentara@gmail.com](mailto:devanobentara@gmail.com)

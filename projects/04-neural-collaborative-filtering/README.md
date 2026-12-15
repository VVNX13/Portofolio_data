# Neural Collaborative Filtering — PyTorch Recommender

A small recommender-systems project built in a deep-learning course: compare a PyTorch neural collaborative filtering (NCF) model with classical user-based and item-based collaborative filtering on the same train/test split.

## At a glance

| Item | Value |
|---|---|
| Users × items | 60 × 25 films |
| Interactions | 900 ratings (synthetic, latent taste clusters) |
| Split | 720 train / 180 test |
| Model | NCF: user + item embeddings → MLP (64 → 32) → rating |
| Embedding sizes tested | 8, 16, 32 |
| Best NCF | **0.2934 test RMSE**, 0.2340 test MAE (embedding dim 8) |
| Classical baselines | user-based CF 0.5280 RMSE; item-based CF 0.5904 RMSE |
| Framework | PyTorch 2.11 (CPU) |

## Why this project

Collaborative filtering is a good place to see the difference between a hand-written similarity rule and a learned representation. The project asks: on the same small interaction matrix, does a neural model actually beat user- and item-based baselines — and by how much?

## What was built

- A synthetic dataset of 60 users and 25 films across four latent taste clusters, with 900 observed ratings.
- A content-based baseline using TF-IDF over film genres/tags and cosine similarity.
- Mean-centered user-based and item-based collaborative filtering.
- A PyTorch `NeuralCF` model: trainable user/item embeddings, a two-layer MLP with dropout, and a rating head.
- An embedding-dimension sweep (8, 16, 32) using the same train/test split and seed.

## Results

| Model | Test RMSE | Test MAE |
|---|---:|---:|
| User-based CF | 0.5280 | 0.4109 |
| Item-based CF | 0.5904 | 0.4613 |
| Neural CF (embedding dim 8) | **0.2934** | **0.2340** |

The best NCF configuration cut test RMSE by roughly 44% relative to user-based CF. The project is intentionally small and synthetic, so the result is a demonstration of implementation and fair comparison rather than a claim about production recommenders.

## Files

```text
.
└── notebook.ipynb   # dataset, baselines, PyTorch NCF, sweep and comparison
```

## Run

```bash
cd projects/04-neural-collaborative-filtering
jupyter notebook notebook.ipynb
```

The notebook is self-contained; install `torch`, `pandas`, `numpy`, `scikit-learn` and `matplotlib`.

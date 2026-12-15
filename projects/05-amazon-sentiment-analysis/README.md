# Amazon India Review Sentiment Analysis

Text analytics on Amazon India product reviews. The raw file stored several reviews inside a single row; this project unpacks them, cleans the text, and uses VADER to measure sentiment and surface category-level complaint drivers.

## At a glance

| Stage | Rows |
|---|---:|
| Raw product rows | 1,465 |
| Individual reviews after exploding bundled rows | 21,910 |
| Clean reviews analysed | **20,473** |
| Positive | 12,227 (59.7%) |
| Neutral | 5,733 (28.0%) |
| Negative | 2,513 (12.3%) |

**Tools:** Python · pandas · VADER Sentiment · NLTK · WordCloud · Plotly · Matplotlib

## Problem

Star ratings compress a lot of information into one number. A four-star product can still have a cluster of reviews complaining about durability or charging. The project asks: what does the review text say, and which product categories carry the most negative sentiment?

## What was built

1. **Reshape the data.** One row contained multiple reviews joined by commas. Explode the bundled reviews into individual rows so each row is one review.
2. **Clean.** Remove price symbols, normalise text, strip punctuation and stop words, and create a `review_clean` column.
3. **Score sentiment.** Use VADER's compound score to label each review positive, neutral or negative.
4. **Validate.** Cross-tabulate VADER labels against star-rating labels to check where text sentiment and ratings disagree.
5. **Explore.** Visualise sentiment distribution, compound-score distribution, word clouds per sentiment, and the most frequent words in negative reviews.
6. **Translate to insight.** Rank categories by the share of negative reviews and identify recurring complaint themes.

## Findings

- Overall sentiment is positive, but **12.3% of reviews are negative** — a meaningful minority that a star-rating average hides.
- The most complaint-heavy categories were **HomeImprovement (15.2% negative)** and **MusicalInstruments (15.1% negative)**; the lowest negative shares were in **Toys & Games (7.7%)** and **Car & Motorbike (9.1%)**.
- Frequent negative-review terms point to quality and durability complaints (`quality`, `not working`, `stopped`, `waste`) rather than price alone.
- VADER labels and star ratings disagree in a sizable slice of reviews — especially neutral reviews — which is a useful caution against treating either as ground truth.

## Files

```text
.
├── notebook.ipynb      # full analysis, charts and exported results
└── data/
    └── amazon.csv      # public Amazon India product-review dataset
```

The notebook also writes `output/amazon_sentiment_final.csv` when run from top to bottom.

## Run

```bash
cd projects/05-amazon-sentiment-analysis
jupyter notebook notebook.ipynb
```

Requires `pandas`, `numpy`, `matplotlib`, `seaborn`, `plotly`, `vaderSentiment`, `nltk` and `wordcloud`.

## Notes

- VADER is a lexicon- and rule-based sentiment tool, not a fine-tuned transformer. It is appropriate here because it is transparent, fast and works without labelled training data; a supervised or transformer model would be a natural next step.
- The dataset is used for learning and portfolio purposes. Refer to the original Kaggle dataset page for its licence and attribution.

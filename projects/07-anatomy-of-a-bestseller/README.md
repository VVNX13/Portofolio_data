# Anatomy of a Bestseller — Exploratory Data Analysis (2023–2025)

An exploratory data analysis of **210 bestselling book records** from 2023–2025, asking a simple question: what actually makes a bestseller?

## At a glance

| Item | Value |
|---|---|
| Records | 210 bestseller entries |
| Period | 2023–2025 |
| Main question | Genre dominance, author concentration, and typical page count |
| Dominant genre | Reading & Writing |
| Median page count | **36 pages** |
| Mean page count | 122 pages |
| Stack | Python · pandas · Matplotlib · Seaborn |

## What I found

1. **Genre matters — a lot.** *Reading & Writing* dominated the bestseller lists consistently across the period.
2. **The market is more open than it looks.** Most bestselling authors appeared only once; a handful of big names did not control the whole list.
3. **Bestsellers are thinner than expected.** The mean page count was 122, but the **median was only 36 pages** — short formats such as board books and children's titles are heavily represented. Averages alone would hide that.

## What was built

- Cleaned publication dates, ratings and prices from mixed text formats into numeric/datetime columns.
- Handled missing values in the fields needed for the visual analysis.
- Explored genre frequency, author distribution, page-count distribution, ratings and prices.
- Turned the findings into implications for publishers and new authors.

## Files

```text
.
├── notebook.ipynb                      # cleaning, EDA and visualisations
└── data/
    └── best-selling-books-total.csv    # combined 2023–2025 bestseller records
```

## Run

```bash
cd projects/07-anatomy-of-a-bestseller
jupyter notebook notebook.ipynb
```

The notebook reads `data/best-selling-books-total.csv`; if you move the CSV, update the filename in the loading cell.

## Notes

- This is an observational EDA of a curated bestseller list, not a causal study of what makes a book succeed.
- "Bestseller" status is defined by the source list; the analysis describes that list rather than the entire book market.

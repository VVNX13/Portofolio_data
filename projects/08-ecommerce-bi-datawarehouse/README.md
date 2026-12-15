# E-commerce BI & Data Warehouse — TheLook Case Study

A business-intelligence and data-warehouse case study built around the **TheLook e-commerce** dataset. The project combines advanced analytical SQL in Google BigQuery with a dimensional model and a Pentaho Kettle ETL pipeline to support sales, growth and customer-segmentation reporting.

> This folder is a **case-study write-up** of the project. Source queries and Pentaho transformation files are not redistributed here.

## At a glance

| Item | Value |
|---|---|
| Analytical source | TheLook e-commerce dataset in Google BigQuery |
| SQL techniques | Window functions, CTEs, multi-table joins, aggregations, segmentation filters |
| Dimensional model | Star Schema: `fact_sales` + `dim_customer`, `dim_time`, `dim_product` |
| ETL | Pentaho Kettle (Spoon) transformations |
| Reporting | Annual sales, product-category growth, customer segmentation |

## Questions

1. How do sales and revenue evolve over time, by product category and customer segment?
2. Which product categories contribute the most to growth and profitability?
3. How can customers be segmented by value, recency and purchasing behaviour?
4. What does a clean, query-ready warehouse layer look like for an e-commerce analyst?

## Architecture

```text
Raw e-commerce tables (BigQuery)
        │
        ├── analytical SQL: CTEs, window functions, joins, segments
        │
        └── ETL (Pentaho Kettle / Spoon)
                ├── extract → clean → conform
                ├── dim_customer  (one row per customer)
                ├── dim_time      (calendar attributes)
                ├── dim_product   (product hierarchy)
                └── fact_sales    (one row per order line)
                        │
                        └── KPI reporting: sales, category growth, segmentation
```

The star schema keeps the fact table at order-line grain so analyst queries can slice revenue by customer, time and product without re-deriving business rules each time.

## What the analysis covers

- **Revenue and sales trends** across time, category and customer segment.
- **Product performance** — best-performing categories and seasonal patterns.
- **Customer analysis** — retention, churn, purchasing frequency and value segments.
- **Data preparation** — schema design, keys, conformed dimensions and repeatable ETL steps.

## Tools

Python (exploration) · SQL / Google BigQuery · Pentaho Kettle (Spoon) · dimensional modelling · Power BI / Tableau-style KPI reporting.

## Why it is in this portfolio

It shows the data-engineering side of analytics: designing a warehouse that other analyses can trust, writing SQL that answers business questions rather than just fetching rows, and documenting metric definitions so the same numbers mean the same thing across reports.

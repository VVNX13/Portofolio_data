# SHL Portfolio Monitoring Dashboard — Power BI

A Power BI Desktop monitoring dashboard for a shareholder-loan (SHL) portfolio, built around a **multi-fact dimensional model** rather than a simple single-fact star schema. The report gives Treasury and strategy users one place to monitor exposure, outstanding principal and interest, repayment progress, and the status of every credit agreement (PK).

> **Public demo notice:** The screenshots and numbers in this folder come from the anonymized demo dataset (`DONE_DUMMY.pdf`). Entity names are replaced with labels such as `PT A`, `PT B`, and `PT Umbrella Corp`. No confidential company names or raw source files are included here.

![Dashboard overview — anonymized demo](assets/dashboard-overview.png)

## At a glance

| Item | Detail |
|---|---|
| Tool | Power BI Desktop · Power Query · DAX |
| Domain | Shareholder-loan portfolio monitoring · Strategy & Treasury |
| Report pages | 2 — **Monitoring** and **Detail PK** |
| Data model | Multi-fact constellation: **3 fact tables · 4 dimensions** |
| Measures | **31 DAX measures** |
| Demo snapshot | 31 May 2026 |
| Demo portfolio | 32 PK · 22 Tidak Lunas (68.75%) · 10 Lunas (31.25%) |
| Demo exposure | Total Exposure **Rp1.59T** · Total Pencairan **Rp2.18T** |
| Demo outstanding | Outstanding Pokok **Rp1.44T** · Outstanding Bunga **Rp98.32bn** |

## The corrected data model

The earlier portfolio version described a single-fact star schema (`fact_sales` + three dimensions). That is **not** the model in this Power BI report. The actual report needs three fact tables because each one answers a different grain of question:

- **Fact Transactions — 128 rows:** drawdown and repayment events (`tgl_cair`, `nom_cair`, `tgl_lunas`, `nom_lunas`, `tenor_hari`).
- **Fact Monthly — 165 rows:** monthly portfolio snapshots (`date`, `entity`, `outstanding_pokok`, `outstanding_bunga`, `tagihan_bunga`, `total_exposure`).
- **Fact PK Summary — 32 rows:** one row per credit agreement (`pk_key`, `pokok_pinjaman`, `penambahan_pokok`, `pembayaran_pokok`, `outstanding_pokok`, `pokok_bunga`, `pembayaran_bunga`, `outstanding_bunga`, `total_exposure`, `pct_pokok_terbayar`, `rasio_bunga_pokok`, `status_monitoring`, `is_active_pk`, `Status PK`, `periode`).

They share four dimensions:

- **Dim Entity** — entity key and display name.
- **Dim PK** — credit-agreement key, entity, and PK label; also keeps membership flags (`in_pk_summary`, `in_transactions`).
- **Dim Date** — daily calendar table with year, quarter, month, and `year_month` attributes.
- **DimTanggal** — monthly reporting-period table (`periode`, `Tahun`, `Bulan`, `TahunBulan`).

![Multi-fact constellation model](assets/model-constellation.svg?v=2)

**Why a constellation, not a star:** a single fact table would force transaction events, monthly snapshots, and per-PK summary amounts into one row and distort the grain. The three facts stay separate; `Dim Entity` and `Dim PK` are conformed dimensions, while the two date tables support daily and monthly time intelligence. Some PK relationships are intentionally inactive for role-playing/filter contexts and are handled in measures rather than being forced into one active path.

## DAX measures

The model contains **31 DAX measures**, grouped around the questions the dashboard answers:

- **Exposure:** `Total Exposure`, `Total Outstanding Pokok`, `Total Outstanding Bunga`, `Jumlah Outstanding`.
- **Funding and repayment:** `Total Pencairan`, `Total Pembayaran Pokok`, `Total Pembayaran Bunga`, `Total Beban Bunga`, `Rasio_Pembayaran`, `% Pokok Terbayar`, `% Pelunasan Bunga`.
- **Trend and mix:** `Tren Pembayaran Pokok`, `Tren Pembayaran Bunga`, `Outstanding_Pct`, principal/interest composition measures, and status-based measures.
- **Reporting context:** `Info Snapshot`, status/`Status PK` measures, and measures that remove date filters with `REMOVEFILTERS` or `ALL` when a card should show a portfolio-level total rather than a filtered period.

The measures use `CALCULATE`, `ALL`/`REMOVEFILTERS`, `ALLSELECTED`, `DIVIDE`, variables, and `EDATE`/`MIN` time-intelligence logic. All totals are displayed with tabular number formatting and a snapshot date so users know which period they are looking at.

## Report pages

### 1. Monitoring

The overview page is designed for a quick portfolio review:

- KPI cards for Total Pencairan, Total Pembayaran Pokok/Bunga, Total Outstanding Pokok/Bunga, Total Beban Bunga, and Total Exposure.
- Pencairan by year and entity.
- Exposure composition by entity and by PK status (`Lunas` / `Tidak Lunas`).
- Outstanding principal and outstanding interest by entity.
- Principal and interest composition: paid versus unpaid.
- A snapshot note showing **Snapshot Mei 2026**.

### 2. Detail PK

The second page moves from portfolio totals to the agreement level:

- Entity filter and a pencairan-by-year chart.
- Per-PK table with principal, principal paid, outstanding principal, % principal paid, interest, interest paid, outstanding interest, % interest paid, and `Jumlah Outstanding`.
- Detail rows for `PK 355` and `PK 28` under the selected demo entity, with totals checked against the model.
- Page navigation between **Monitoring** and **Detail PK**.

![Detail PK — anonymized demo](assets/detail-pk.png)

## Data quality and validation

The model includes a validation layer:

- Row-count checks for the three fact tables (**165** monthly rows, **128** transaction rows, **32** PK-summary rows).
- Duplicate check on `date + entity` in the monthly fact (**0 duplicates**).
- Duplicate `pk_key` check in the PK summary (**0 duplicates**).
- An `Unmatched PK` table surfaces transaction PKs that do not join to the PK dimension so they can be reviewed rather than silently dropped.
- Measures reconcile totals across the overview and detail pages; the detail page includes its own `Total` row.

## What I built

- Cleaned and structured the source extracts, then designed the multi-fact model and conformed dimensions in Power BI Desktop.
- Wrote the DAX measures for exposure, repayment, outstanding balances, ratios, trends, and snapshot context.
- Built the two report pages, page navigation, entity filters, KPI cards, charts, and the detail table.
- Added validation tables and checks for row counts, duplicate keys, and unmatched PKs.
- Produced the anonymized demo view so the report can be shown publicly without exposing confidential Treasury data.

## What this project demonstrates

For a data analyst or business intelligence role, this project shows the full path from **messy financial source data → dimensional model → validated measures → decision-ready dashboard**: understanding the business grain, choosing the right schema, writing DAX that behaves correctly under filters, and documenting assumptions and data-quality checks.

## Files

- `assets/dashboard-overview.png` — anonymized Monitoring page screenshot.
- `assets/detail-pk.png` — anonymized Detail PK page screenshot.
- `assets/model-constellation.svg` — corrected multi-fact model diagram.
- `projects/08-ecommerce-bi-datawarehouse/README.md` — redirect from the previous placeholder case study.

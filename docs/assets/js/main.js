/* Portfolio interactions: mobile nav, project filters, case-study dialog. */
(() => {
  const body = document.body;
  const header = document.querySelector(".site-header");
  const nav = document.getElementById("site-nav");
  const navToggle = document.querySelector(".nav-toggle");

  /* ---------- Refresh starts at the top; deep links keep working ---------- */
  if ("scrollRestoration" in history) history.scrollRestoration = "manual";

  const jumpToTop = () => {
    const root = document.documentElement;
    const previous = root.style.scrollBehavior;
    root.style.scrollBehavior = "auto";
    window.scrollTo(0, 0);
    root.style.scrollBehavior = previous;
  };

  const navigationEntry = performance.getEntriesByType("navigation")[0];
  const isReload = navigationEntry && navigationEntry.type === "reload";

  if (isReload) {
    if (location.hash && !location.hash.startsWith("#project-")) {
      history.replaceState(null, "", window.location.pathname + window.location.search);
    }
    jumpToTop();
    requestAnimationFrame(jumpToTop);
    window.addEventListener("load", jumpToTop, { once: true });
  }

  /* ---------- Sticky header, scroll progress and active nav ---------- */
  const progressBar = document.getElementById("scroll-progress-bar");
  const navLinks = [...document.querySelectorAll('#site-nav a[href^="#"]')];
  const sections = navLinks
    .map((link) => document.getElementById(link.getAttribute("href").slice(1)))
    .filter(Boolean);

  const updateProgress = () => {
    if (!progressBar) return;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const ratio = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
    progressBar.style.transform = `scaleX(${ratio})`;
  };

  const updateActiveNav = () => {
    const mark = window.scrollY + Math.min(window.innerHeight * 0.35, 260);
    let current = null;
    sections.forEach((section) => {
      if (section.offsetTop <= mark) current = section;
    });
    navLinks.forEach((link) => {
      link.classList.toggle("is-active", current && link.getAttribute("href") === `#${current.id}`);
    });
  };

  const onScroll = () => {
    header.classList.toggle("is-scrolled", window.scrollY > 8);
    updateProgress();
    updateActiveNav();
  };
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll);

  /* ---------- Mobile navigation ---------- */
  if (navToggle && nav) {
    const closeNav = () => {
      nav.classList.remove("is-open");
      navToggle.setAttribute("aria-expanded", "false");
      navToggle.setAttribute("aria-label", "Open navigation");
      body.classList.remove("nav-open", "menu-open");
    };

    navToggle.addEventListener("click", () => {
      const isOpen = nav.classList.toggle("is-open");
      navToggle.setAttribute("aria-expanded", String(isOpen));
      navToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
      body.classList.toggle("nav-open", isOpen);
      body.classList.toggle("menu-open", isOpen);
    });

    nav.querySelectorAll("a").forEach((link) => link.addEventListener("click", closeNav));

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") closeNav();
    });
  }

  /* ---------- Project filters ---------- */
  const filterButtons = [...document.querySelectorAll(".filter")];
  const cards = [...document.querySelectorAll(".project-card")];
  const emptyState = document.getElementById("filter-empty");
  const projectCount = document.getElementById("project-count");

  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const filter = button.dataset.filter;
      filterButtons.forEach((item) => {
        const active = item === button;
        item.classList.toggle("is-active", active);
        item.setAttribute("aria-pressed", String(active));
      });

      let visible = 0;
      cards.forEach((card) => {
        const show = filter === "all" || card.dataset.category === filter;
        card.classList.toggle("is-hidden", !show);
        if (show) visible += 1;
      });

      if (emptyState) emptyState.hidden = visible !== 0;
      if (projectCount) projectCount.textContent = `${visible} of ${cards.length} projects`;
    });
  });

  /* ---------- Case-study data ---------- */
  const GH = "https://github.com/VVNX13/Portofolio_data";
  const projects = {
    mri: {
      title: "Brain Tumour MRI Classification",
      category: "Deep learning · Computer vision · 2026",
      cover: "assets/img/cover-mri.svg",
      summary:
        "A four-class MRI classifier comparing a from-scratch CNN with a two-stage DenseNet121 — audited for leakage, explained with Grad-CAM, and wrapped in a live NiceGUI evaluation dashboard.",
      stats: [
        ["91.16%", "test accuracy"],
        ["0.9793", "ROC-AUC"],
        ["−49%", "critical false negatives"],
      ],
      problem:
        "Medical image models can look accurate while hiding leakage or clinically dangerous errors. The goal was a reproducible benchmark that reported both overall metrics and false-negative risk.",
      approach: [
        "Audited 7,200 MRI images with MD5 hashing; removed 187 intra-split duplicates and verified 0 label conflicts and 0 train–test overlap on the final 7,013 images (4,343 train / 1,086 validation / 1,584 test).",
        "Trained a 583,204-parameter CNN baseline and a 7,041,604-parameter DenseNet121; froze the ImageNet backbone, then fine-tuned conv5 at lr 1e-5.",
        "Evaluated accuracy, macro precision/recall/F1, ROC-AUC, per-class recall and Grad-CAM; benchmarked inference latency and parameter count.",
      ],
      results: [
        "DenseNet121 reached 91.16% test accuracy and 0.9793 ROC-AUC; critical false negatives (tumour predicted as no tumour) fell from 53 to 27 — a 49% reduction.",
        "Pituitary recall reached 0.9925. The model trades 0.51 pp accuracy and 7× inference latency for safer tumour detection.",
        "Built a NiceGUI + Apache ECharts dashboard with an interactive confusion matrix, ROC/recall views, Grad-CAM inspection for correct and misclassified cases, and a live single-image prediction demo.",
      ],
      tools: ["Python", "TensorFlow/Keras", "DenseNet121", "Grad-CAM", "NiceGUI"],
      links: [
        ["Project folder", `${GH}/tree/main/projects/01-mri-tumor-classification`],
        ["Notebook", `${GH}/blob/main/projects/01-mri-tumor-classification/notebook/MRI_Visualisasi_Dashboard.ipynb`],
      ],
    },
    dropout: {
      title: "Student Dropout Risk Prediction",
      category: "Machine learning · XAI · 2026",
      cover: "assets/img/cover-dropout.svg",
      summary:
        "An XGBoost + SHAP pipeline built for a BNSP certification project, tuned for dropout recall under a strict ≥75% requirement.",
      stats: [
        ["85.9%", "dropout recall"],
        ["244 / 284", "at-risk students caught"],
        ["0.7974", "F1 score"],
      ],
      problem:
        "The Academic Bureau needed an early-warning model that catches students at risk of dropping out. Missing a true dropout is more costly than a false alarm, so recall became the primary constraint.",
      approach: [
        "Profiled 4,424 records and 36 features; verified 0 missing values and 0 duplicates, and clipped IQR outliers on 12 numeric variables.",
        "Selected 15 features using XGBoost importance and mean |SHAP|; used a stratified 80:20 split (3,539 train / 885 test).",
        "Benchmarked Decision Tree, Logistic Regression, Random Forest and XGBoost on 3-class academic status, then reframed the target as binary dropout risk.",
      ],
      results: [
        "Best 3-class test accuracy: 77.63%. After binary reframing, dropout recall rose from 71.8% to 85.9%.",
        "Caught 244 of 284 at-risk students (false negatives 80 → 40) at 85.99% accuracy and 0.7974 F1 using scale_pos_weight ≈ 2.11× and a 0.42 decision threshold.",
        "Documented all 12 competency units in a 16-page technical report and a reproducible Colab notebook.",
      ],
      tools: ["Python", "XGBoost", "SHAP", "scikit-learn", "pandas"],
      links: [
        ["Project folder", `${GH}/tree/main/projects/02-student-dropout-risk`],
        ["Notebook", `${GH}/blob/main/projects/02-student-dropout-risk/notebook.ipynb`],
        ["Report (PDF)", `${GH}/blob/main/projects/02-student-dropout-risk/report/Laporan_Sertifikasi_Project_Associate_Data_Science.pdf`],
      ],
    },
    shl: {
      title: "Shareholder Loan Exposure Forecasting",
      category: "Time series · Forecasting · Thesis in progress",
      cover: "assets/img/cover-shl.svg",
      summary:
        "Undergraduate thesis comparing ARIMA, Prophet, and XGBoost against a naive baseline for a corporate portfolio, paired with a NiceGUI monitoring dashboard.",
      stats: [
        ["1,539", "daily observations"],
        ["12", "validation origins"],
        ["3 + 1", "models vs naive baseline"],
      ],
      problem:
        "The portfolio was monitored in spreadsheets. The thesis designs a daily Total Exposure series that supports planning, and a dashboard that puts history, model evaluation and projections in one place.",
      approach: [
        "Reconciled 39 worksheets and 32 loan agreements into a 1,539-day daily series (14 Apr 2022 – 30 Jun 2026), separating summary sheets from contract details.",
        "Designed a chronological split with 12 expanding-window origins (12 × 30-day blocks), 3 locked 30-day test blocks, and a naive persistence baseline.",
        "Evaluates MAE, RMSE, MAPE, 80% interval coverage, Ljung–Box residuals, and test/CV error ratio. Raw company data is not published.",
      ],
      results: [
        "Work in progress: methodology, workflow and dashboard are being finalised for the undergraduate thesis.",
        "The four-page dashboard covers portfolio overview, model evaluation, tuning diagnostics and 30-day projection views.",
      ],
      tools: ["Python", "statsmodels", "Prophet", "XGBoost", "NiceGUI", "ECharts"],
      links: [["Project folder", `${GH}/tree/main/projects/03-shl-exposure-forecasting`]],
    },
    ncf: {
      title: "Neural Collaborative Filtering",
      category: "Deep learning · PyTorch · 2026",
      cover: "assets/img/cover-ncf.svg",
      summary:
        "A PyTorch neural collaborative filtering recommender benchmarked against classical user- and item-based collaborative filtering.",
      stats: [
        ["0.2934", "test RMSE"],
        ["900", "interactions"],
        ["3", "embedding sizes tested"],
      ],
      problem:
        "Compare a learned non-linear recommender with classical neighbourhood methods on the same small interaction dataset.",
      approach: [
        "Built a 60-user × 25-movie synthetic interaction dataset (900 ratings; 720 train / 180 test).",
        "Implemented NCF with user/item embeddings and a 64→32 MLP in PyTorch; tuned embedding dimensions 8, 16 and 32.",
        "Benchmarked against mean-centered user-based and item-based collaborative filtering.",
      ],
      results: [
        "Best NCF: 0.2934 test RMSE and 0.2340 MAE at embedding dimension 8.",
        "Classical baselines: 0.5280 RMSE (user-based) and 0.5904 RMSE (item-based).",
      ],
      tools: ["PyTorch", "pandas", "scikit-learn", "Matplotlib"],
      links: [
        ["Project folder", `${GH}/tree/main/projects/04-neural-collaborative-filtering`],
        ["Notebook", `${GH}/blob/main/projects/04-neural-collaborative-filtering/notebook.ipynb`],
      ],
    },
    amazon: {
      title: "Amazon India Review Sentiment",
      category: "NLP · Sentiment analysis · 2026",
      cover: "assets/img/cover-amazon.svg",
      summary:
        "Text analytics on Amazon India product reviews: unpacking bundled rows, cleaning 20k+ reviews, and quantifying sentiment with VADER.",
      stats: [
        ["20,473", "reviews analysed"],
        ["59.7%", "positive"],
        ["12.3%", "negative"],
      ],
      problem:
        "Star ratings compress sentiment. The goal was to read the actual review text and find category-level complaint drivers.",
      approach: [
        "Exploded 1,465 bundled product rows into 21,910 individual reviews; cleaned to 20,473.",
        "Preprocessed text, scored sentiment with VADER, validated against star labels, and explored positive and negative themes.",
      ],
      results: [
        "59.7% positive, 28.0% neutral and 12.3% negative across 20,473 reviews.",
        "Surfaced category-level complaint drivers such as HomeImprovement (15.2% negative) and MusicalInstruments (15.1% negative).",
      ],
      tools: ["Python", "pandas", "VADER", "NLTK", "WordCloud", "Plotly"],
      links: [
        ["Project folder", `${GH}/tree/main/projects/05-amazon-sentiment-analysis`],
        ["Notebook", `${GH}/blob/main/projects/05-amazon-sentiment-analysis/notebook.ipynb`],
      ],
    },
    loan: {
      title: "Loan Approval Prediction",
      category: "Data mining · Classification · 2025",
      cover: "assets/img/cover-loan.svg",
      summary:
        "A data mining course project that predicts loan approval and segments borrower risk with classification, clustering, PCA and a Streamlit dashboard.",
      stats: [
        ["82.0%", "5-fold CV accuracy"],
        ["2", "classifier families"],
        ["1", "Streamlit dashboard"],
      ],
      problem:
        "Help a lending team understand which applicant profiles are approved and what borrower risk segments exist.",
      approach: [
        "Cleaned and explored the loan dataset; prepared features such as income, credit history and debt-to-income.",
        "Compared Logistic Regression and Random Forest with cross-validation and hyperparameter tuning.",
        "Used K-Means, PCA and borrower profiling to support segmentation and an interactive Streamlit dashboard.",
      ],
      results: [
        "5-fold cross-validation accuracy: 82.0%.",
        "Model and segmentation outputs are wrapped in a Streamlit dashboard.",
      ],
      tools: ["Python", "scikit-learn", "pandas", "Seaborn", "KMeans", "PCA", "Streamlit"],
      links: [
        ["Project folder", `${GH}/tree/main/projects/06-loan-approval-prediction`],
        ["Notebook", `${GH}/blob/main/projects/06-loan-approval-prediction/notebook.ipynb`],
      ],
    },
    books: {
      title: "Anatomy of a Bestseller",
      category: "Exploratory data analysis · 2025",
      cover: "assets/img/cover-books.svg",
      summary:
        "An EDA of 210 bestselling books from 2023–2025 asking what actually makes a bestseller: genre, author concentration, and page count.",
      stats: [
        ["210", "bestseller records"],
        ["36", "median pages"],
        ["3", "years of data"],
      ],
      problem:
        "Test assumptions about bestseller anatomy: which genres dominate, whether a few authors control the list, and how long a bestseller actually is.",
      approach: [
        "Cleaned dates, ratings and prices; handled missing values and prepared visual analysis.",
        "Analysed genre frequency, author repetition and page-count distribution.",
      ],
      results: [
        "Reading & Writing was the dominant genre; the market looked open to new authors.",
        "Median bestseller length was just 36 pages, even though the mean was 122 pages.",
      ],
      tools: ["Python", "pandas", "Matplotlib", "Seaborn"],
      links: [
        ["Project folder", `${GH}/tree/main/projects/07-anatomy-of-a-bestseller`],
        ["Notebook", `${GH}/blob/main/projects/07-anatomy-of-a-bestseller/notebook.ipynb`],
      ],
    },
    bi: {
      title: "SHL Portfolio Monitoring Dashboard — Power BI",
      category: "Power BI · Data modeling · 2026",
      cover: "assets/img/cover-bi.svg",
      summary:
        "A Power BI dashboard for an anonymized shareholder-loan portfolio, built on a multi-fact constellation model: 3 fact tables, 4 dimensions, 31 DAX measures, two report pages, and validation checks.",
      stats: [
        ["Rp1.59T", "demo exposure"],
        ["3 facts · 4 dims", "constellation model"],
        ["31", "DAX measures"],
      ],
      problem:
        "Treasury needed one view of exposure, outstanding principal and interest, repayment progress, and the status of every credit agreement (PK) without forcing transaction events, monthly snapshots, and per-PK summaries into a single grain.",
      approach: [
        "Designed a multi-fact model: Fact Transactions (128 rows), Fact Monthly (165 rows), and Fact PK Summary (32 rows), sharing Dim Entity, Dim PK, Dim Date, and DimTanggal.",
        "Wrote 31 DAX measures for exposure, pencairan, paid and outstanding principal/interest, repayment ratios, trends, and snapshot context using CALCULATE, ALL/REMOVEFILTERS, DIVIDE, variables, and time-intelligence logic.",
        "Built two report pages — Monitoring and Detail PK — with KPI cards, entity/status filters, charts, a per-PK table, and validation checks for duplicates and unmatched PKs.",
      ],
      results: [
        "Monitoring page: Rp1.59T total exposure, Rp2.18T total pencairan, Rp1.44T outstanding principal, and Rp98.32bn outstanding interest across 32 PK (22 Tidak Lunas / 10 Lunas) in the anonymized May 2026 demo snapshot.",
        "Detail PK page reconciles principal, interest, % paid, and Jumlah Outstanding per agreement; validation checks flag duplicate keys and unmatched PKs instead of silently dropping rows.",
        "Public screenshots use anonymized demo labels; raw company data and source files are not redistributed.",
      ],
      tools: ["Power BI", "DAX", "Power Query", "Data Modeling", "Excel"],
      links: [["Project folder", `${GH}/tree/main/projects/08-powerbi-portfolio-monitoring`]],
    },
  };

  /* ---------- Case-study dialog ---------- */
  const dialog = document.getElementById("project-dialog");
  const dialogCover = document.getElementById("dialog-cover");
  const dialogCategory = document.getElementById("dialog-category");
  const dialogTitle = document.getElementById("dialog-title");
  const dialogSummary = document.getElementById("dialog-summary");
  const dialogStats = document.getElementById("dialog-stats");
  const dialogProblem = document.getElementById("dialog-problem");
  const dialogApproach = document.getElementById("dialog-approach");
  const dialogResults = document.getElementById("dialog-results");
  const dialogTools = document.getElementById("dialog-tools");
  const dialogLinks = document.getElementById("dialog-links");
  const dialogDemo = document.getElementById("dialog-demo");
  const demoStage = document.getElementById("demo-stage");
  const demoHint = document.getElementById("demo-hint");

  const makeList = (target, items) => {
    target.replaceChildren(
      ...items.map((item) => {
        const li = document.createElement("li");
        li.textContent = item;
        return li;
      })
    );
  };

  const openProject = (id, updateHash = true) => {
    const project = projects[id];
    if (!project || !dialog) return;

    dialogCover.src = project.cover;
    dialogCover.alt = `${project.title} project cover`;
    dialogCategory.textContent = project.category;
    dialogTitle.textContent = project.title;
    dialogSummary.textContent = project.summary;

    dialogStats.replaceChildren(
      ...project.stats.map(([value, label]) => {
        const wrap = document.createElement("div");
        const strong = document.createElement("strong");
        strong.textContent = value;
        const span = document.createElement("span");
        span.textContent = label;
        wrap.append(strong, span);
        return wrap;
      })
    );

    dialogProblem.textContent = project.problem;
    makeList(dialogApproach, project.approach);
    makeList(dialogResults, project.results);

    if (dialogDemo && demoStage) {
      const hasDemo = window.PortfolioDemos && window.PortfolioDemos.has(id);
      dialogDemo.hidden = !hasDemo;
      demoStage.replaceChildren();
      if (hasDemo) {
        window.PortfolioDemos.mount(id, demoStage);
        if (demoHint) demoHint.textContent = window.PortfolioDemos.hint(id) || "Runs in your browser · no data leaves this page";
      }
    }

    dialogTools.replaceChildren(
      ...project.tools.map((tool) => {
        const span = document.createElement("span");
        span.textContent = tool;
        return span;
      })
    );

    dialogLinks.replaceChildren(
      ...project.links.map(([label, href], index) => {
        const link = document.createElement("a");
        link.href = href;
        link.target = "_blank";
        link.rel = "noreferrer";
        link.className = index === 0 ? "btn btn-dark" : "btn btn-outline";
        link.innerHTML = `${label} <span aria-hidden="true">↗</span>`;
        return link;
      })
    );

    if (!dialog.open) dialog.showModal();
    document.body.classList.add("nav-open");
    if (updateHash) history.replaceState(null, "", `#project-${id}`);
  };

  const closeProject = () => {
    if (!dialog || !dialog.open) return;
    dialog.close();
    document.body.classList.remove("nav-open");
    if (location.hash.startsWith("#project-")) {
      history.replaceState(null, "", window.location.pathname + window.location.search);
    }
  };

  if (dialog) {
    document.querySelectorAll("[data-open]").forEach((button) => {
      button.addEventListener("click", () => {
        openProject(button.dataset.open);
        if (button.hasAttribute("data-demo") && dialogDemo) {
          window.setTimeout(() => dialogDemo.scrollIntoView({ block: "start", behavior: "smooth" }), 80);
        }
      });
    });

    dialog.querySelectorAll("[data-close]").forEach((button) => {
      button.addEventListener("click", closeProject);
    });

    dialog.addEventListener("click", (event) => {
      if (event.target === dialog) closeProject();
    });

    dialog.addEventListener("close", () => {
      document.body.classList.remove("nav-open");
    });

    const hashId = location.hash.replace("#project-", "");
    if (projects[hashId]) openProject(hashId, false);
  }

  /* ---------- Counter animation for the proof ledger ---------- */
  const proofNumbers = [...document.querySelectorAll(".proof-item strong")];
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!reducedMotion && "IntersectionObserver" in window && proofNumbers.length) {
    const specs = proofNumbers
      .map((el) => {
        const raw = el.textContent.trim();
        const match = raw.match(/^([−-]?)(\d+(?:\.\d+)?)(.*)$/);
        if (!match) return null;
        const [, prefix, numberText, suffix] = match;
        return {
          el,
          prefix,
          target: parseFloat(numberText),
          decimals: (numberText.split(".")[1] || "").length,
          suffix,
          hasDenom: raw.includes("/"),
          numNode: null,
        };
      })
      .filter(Boolean);

    const renderCounter = (spec, value) => {
      const text = spec.prefix + value.toFixed(spec.decimals);
      if (spec.hasDenom) {
        if (!spec.numNode) {
          spec.el.replaceChildren();
          const num = document.createElement("span");
          num.className = "count-value";
          const denom = document.createElement("span");
          denom.className = "proof-denom";
          denom.textContent = spec.suffix;
          spec.el.append(num, denom);
          spec.numNode = num;
        }
        spec.numNode.textContent = text;
      } else {
        spec.el.textContent = text + spec.suffix;
      }
    };

    const runCounter = (spec) => {
      const startedAt = performance.now();
      const duration = 1100;
      const tick = (now) => {
        const progress = Math.min(1, (now - startedAt) / duration);
        const eased = 1 - Math.pow(1 - progress, 3);
        renderCounter(spec, spec.target * eased);
        if (progress < 1) window.requestAnimationFrame(tick);
        else renderCounter(spec, spec.target);
      };
      window.requestAnimationFrame(tick);
    };

    const counterObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          observer.unobserve(entry.target);
          window.setTimeout(() => runCounter(entry.target._counterSpec), 620);
        });
      },
      { threshold: 0.35 }
    );

    specs.forEach((spec) => {
      spec.el._counterSpec = spec;
      counterObserver.observe(spec.el);
    });
  }

  /* ---------- Scroll reveals for sections below the fold ---------- */
  if (!reducedMotion && "IntersectionObserver" in window) {
    const revealSelector = [
      ".section-head",
      ".strength",
      ".project-card",
      ".timeline-item",
      ".about-copy",
      ".about-facts",
      ".cert-card",
      ".cert-note",
      ".contact-inner",
    ].join(", ");

    const markVisible = (el, observer) => {
      el.classList.add("is-visible");
      observer.unobserve(el);
      const delay = parseFloat(el.style.getPropertyValue("--reveal-delay")) || 0;
      window.setTimeout(() => {
        el.classList.remove("reveal", "is-visible");
        el.style.removeProperty("--reveal-delay");
      }, 900 + delay);
    };

    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) markVisible(entry.target, observer);
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -8% 0px" }
    );

    document.querySelectorAll(revealSelector).forEach((el) => {
      if (el.getBoundingClientRect().top <= window.innerHeight) return;
      let delay = 0;
      if (el.matches(".strength, .timeline-item, .cert-card")) {
        delay = Math.min([...el.parentElement.children].indexOf(el), 2) * 75;
      } else if (el.matches(".project-card")) {
        delay = ([...el.parentElement.children].indexOf(el) % 2) * 80;
      } else if (el.matches(".about-facts")) {
        delay = 90;
      }
      el.style.setProperty("--reveal-delay", `${delay}ms`);
      el.classList.add("reveal");
      revealObserver.observe(el);
    });
  }

  /* ---------- Tagline reveal: one word at a time on a rAF throttle ---------- */
  const tagline = document.querySelector("[data-tagline]");
  if (tagline) {
    const copy = tagline.textContent.trim();
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion || !("requestAnimationFrame" in window)) {
      tagline.textContent = copy;
    } else {
      const words = copy.split(/\s+/);
      tagline.textContent = "";
      words.forEach((word, index) => {
        const span = document.createElement("span");
        span.className = "tagline-word";
        span.textContent = word;
        tagline.append(span);
        if (index < words.length - 1) tagline.append(document.createTextNode(" "));
      });

      const wordEls = [...tagline.querySelectorAll(".tagline-word")];
      let nextWord = 0;
      let scheduled = false;
      let timer = 0;

      const finishTagline = () => {
        window.removeEventListener("scroll", queueTagline);
        window.removeEventListener("resize", queueTagline);
      };

      const revealTagline = () => {
        scheduled = false;
        const triggerLine = window.innerHeight * 0.72;
        if (nextWord < wordEls.length && wordEls[nextWord].getBoundingClientRect().top <= triggerLine) {
          wordEls[nextWord].classList.add("is-lit");
          nextWord += 1;
          if (nextWord < wordEls.length) {
            window.clearTimeout(timer);
            timer = window.setTimeout(queueTagline, 55);
          } else {
            finishTagline();
          }
        }
      };

      const queueTagline = () => {
        if (scheduled || nextWord >= wordEls.length) return;
        scheduled = true;
        window.requestAnimationFrame(revealTagline);
      };

      window.addEventListener("scroll", queueTagline, { passive: true });
      window.addEventListener("resize", queueTagline);
      queueTagline();
    }
  }

})();

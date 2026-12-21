/* Interactive, client-side demos for the portfolio case studies. */
(() => {
  const DEMO_IDS = new Set(["mri", "loan", "bi"]);
  const ASSET = "assets/img/demo/";

  const has = (id) => DEMO_IDS.has(id);
  const hint = (id) =>
    ({
      mri: "Runs in your browser · 4 correctly classified Grad-CAM examples",
      bi: "Runs in your browser · anonymized demo screenshots",
      loan: "Runs in your browser · no data leaves this page",
    }[id] || "");

  /* ---------------- MRI Grad-CAM viewer ---------------- */
  function mountMri(stage) {
    const samples = [
      { key: "glioma", label: "Glioma", note: "Grad-CAM shows central and edge saliency; this is model saliency, not a lesion segmentation." },
      { key: "meningioma", label: "Meningioma", note: "The warm activation overlaps the large frontal mass; a correct prediction on this sample." },
      { key: "notumor", label: "No tumour", note: "Activation is diffuse and peripheral; the model predicts no tumour correctly on this slice." },
      { key: "pituitary", label: "Pituitary", note: "A correct prediction; the broad saliency shows why Grad-CAM should not be read as precise localisation." },
    ];
    const layers = [
      { key: "original", label: "Original" },
      { key: "heatmap", label: "Heatmap" },
      { key: "overlay", label: "Overlay" },
    ];
    stage.innerHTML = `
      <div class="mri-demo">
        <div class="mri-frame">
          <img id="mri-image" src="${ASSET}mri/glioma-overlay.png" alt="Glioma MRI with Grad-CAM overlay" width="636" height="632">
          <span class="mri-badge" id="mri-badge">Overlay</span>
        </div>
        <div class="mri-side">
          <p class="demo-label">Sample</p>
          <div class="segmented" id="mri-samples" role="group" aria-label="Choose MRI sample">
            ${samples.map((s, i) => `<button type="button" class="demo-seg${i === 0 ? " is-active" : ""}" data-sample="${s.key}" aria-pressed="${i === 0}">${s.label}</button>`).join("")}
          </div>
          <p class="demo-label">View</p>
          <div class="segmented" id="mri-layers" role="group" aria-label="Choose image layer">
            ${layers.map((l) => `<button type="button" class="demo-seg${l.key === "overlay" ? " is-active" : ""}" data-layer="${l.key}" aria-pressed="${l.key === "overlay"}">${l.label}</button>`).join("")}
          </div>
          <div class="mri-meta">
            <div><span>Ground truth</span><strong id="mri-truth">Glioma</strong></div>
            <div><span>Prediction</span><strong id="mri-pred">Glioma · correct</strong></div>
          </div>
          <p class="demo-caption" id="mri-note">${samples[0].note}</p>
          <p class="demo-footnote">DenseNet121 fine-tuned · 91.16% test accuracy · 0.9793 ROC-AUC. Four correctly classified samples from the project's Grad-CAM figure.</p>
        </div>
      </div>`;
    const img = stage.querySelector("#mri-image");
    const badge = stage.querySelector("#mri-badge");
    const truth = stage.querySelector("#mri-truth");
    const pred = stage.querySelector("#mri-pred");
    const note = stage.querySelector("#mri-note");
    let currentSample = samples[0];
    let currentLayer = "overlay";
    const render = () => {
      img.src = `${ASSET}mri/${currentSample.key}-${currentLayer}.png`;
      img.alt = `${currentSample.label} MRI — ${currentLayer}`;
      badge.textContent = layers.find((l) => l.key === currentLayer).label;
      truth.textContent = currentSample.label;
      pred.textContent = `${currentSample.label} · correct`;
      note.textContent = currentSample.note;
    };
    stage.querySelectorAll("#mri-samples .demo-seg").forEach((button) => {
      button.addEventListener("click", () => {
        currentSample = samples.find((s) => s.key === button.dataset.sample) || samples[0];
        stage.querySelectorAll("#mri-samples .demo-seg").forEach((b) => {
          const active = b === button;
          b.classList.toggle("is-active", active);
          b.setAttribute("aria-pressed", String(active));
        });
        render();
      });
    });
    stage.querySelectorAll("#mri-layers .demo-seg").forEach((button) => {
      button.addEventListener("click", () => {
        currentLayer = button.dataset.layer;
        stage.querySelectorAll("#mri-layers .demo-seg").forEach((b) => {
          const active = b === button;
          b.classList.toggle("is-active", active);
          b.setAttribute("aria-pressed", String(active));
        });
        render();
      });
    });
  }

  /* ---------------- Power BI dashboard viewer ---------------- */
  function mountBi(stage) {
    const pages = {
      monitoring: {
        label: "Monitoring",
        src: `${ASSET}powerbi/monitoring.png`,
        alt: "Power BI Monitoring page — anonymized SHL portfolio dashboard",
      },
      "detail-pk": {
        label: "Detail PK",
        src: `${ASSET}powerbi/detail-pk.png`,
        alt: "Power BI Detail PK page — per-agreement table and charts",
      },
    };
    stage.innerHTML = `
      <div class="pbi-demo">
        <div class="pbi-toolbar">
          <div class="segmented" id="pbi-pages" role="group" aria-label="Choose dashboard page">
            ${Object.entries(pages).map(([key, page], i) => `<button type="button" class="demo-seg${i === 0 ? " is-active" : ""}" data-page="${key}" aria-pressed="${i === 0}">${page.label}</button>`).join("")}
          </div>
          <div class="pbi-tools">
            <button type="button" class="demo-icon" id="pbi-out" aria-label="Zoom out">−</button>
            <span class="pbi-zoom" id="pbi-zoom" aria-live="polite">100%</span>
            <button type="button" class="demo-icon" id="pbi-in" aria-label="Zoom in">+</button>
            <a class="demo-open" id="pbi-full" href="${pages.monitoring.src}" target="_blank" rel="noreferrer">Full image ↗</a>
          </div>
        </div>
        <div class="pbi-viewport" id="pbi-viewport">
          <img id="pbi-image" src="${pages.monitoring.src}" alt="${pages.monitoring.alt}" draggable="false">
        </div>
        <p class="demo-caption">Anonymized demo data. Switch between the <strong>Monitoring</strong> and <strong>Detail PK</strong> pages; use + / − and drag to inspect. The dashboard uses 3 fact tables, 4 dimensions, and 31 DAX measures.</p>
      </div>`;
    const viewport = stage.querySelector("#pbi-viewport");
    const img = stage.querySelector("#pbi-image");
    const zoomLabel = stage.querySelector("#pbi-zoom");
    const full = stage.querySelector("#pbi-full");
    let currentPage = "monitoring";
    let zoom = 1;
    let x = 0;
    let y = 0;
    let dragging = false;
    let startX = 0;
    let startY = 0;
    let baseX = 0;
    let baseY = 0;
    const apply = () => {
      img.style.transform = `translate(${x}px, ${y}px) scale(${zoom})`;
      zoomLabel.textContent = `${Math.round(zoom * 100)}%`;
    };
    const reset = () => {
      zoom = 1;
      x = 0;
      y = 0;
      apply();
    };
    stage.querySelectorAll("#pbi-pages .demo-seg").forEach((button) => {
      button.addEventListener("click", () => {
        currentPage = button.dataset.page;
        img.src = pages[currentPage].src;
        img.alt = pages[currentPage].alt;
        full.href = pages[currentPage].src;
        stage.querySelectorAll("#pbi-pages .demo-seg").forEach((b) => {
          const active = b === button;
          b.classList.toggle("is-active", active);
          b.setAttribute("aria-pressed", String(active));
        });
        reset();
      });
    });
    stage.querySelector("#pbi-in").addEventListener("click", () => {
      zoom = Math.min(2.6, zoom + 0.2);
      apply();
    });
    stage.querySelector("#pbi-out").addEventListener("click", () => {
      zoom = Math.max(1, zoom - 0.2);
      if (zoom === 1) {
        x = 0;
        y = 0;
      }
      apply();
    });
    img.addEventListener("pointerdown", (event) => {
      if (zoom <= 1) {
        zoom = 1.6;
        apply();
        return;
      }
      dragging = true;
      startX = event.clientX;
      startY = event.clientY;
      baseX = x;
      baseY = y;
      img.setPointerCapture(event.pointerId);
      img.classList.add("is-dragging");
      event.preventDefault();
    });
    img.addEventListener("pointermove", (event) => {
      if (!dragging) return;
      x = baseX + (event.clientX - startX);
      y = baseY + (event.clientY - startY);
      apply();
    });
    const endDrag = () => {
      dragging = false;
      img.classList.remove("is-dragging");
    };
    img.addEventListener("pointerup", endDrag);
    img.addEventListener("pointercancel", endDrag);
    img.addEventListener("dblclick", reset);
  }

  /* ---------------- Loan approval calculator ---------------- */
  function mountLoan(stage) {
    // Logistic regression retrained on the public 614-row loan dataset (avg CV 80.8%).
    const model = {
      coef: [
        0.05803199304760924, -0.1557807739521439, -0.14317903649975267,
        -0.08024417875855165, 1.3549392859475946, -0.011120075543481668,
        0.2710192633390806, -0.17142763690219, 0.10560528954648667,
        0.004633774858757943, -0.16562481346951147, -0.008411951256526336,
        0.4297416571892181, 0.09965421699770254,
      ],
      mean: [
        5403.459283387622, 1621.2457980271008, 145.75244299674267,
        342.4104234527687, 0.8550488599348535, 0.8175895765472313,
        0.6530944625407166, 0.16612377850162866, 0.16449511400651465,
        0.08306188925081433, 0.2182410423452769, 0.13355048859934854,
        0.3794788273615635, 0.3289902280130293,
      ],
      scale: [
        6104.0648565338915, 2923.8644597700595, 84.03871423798937,
        64.37614137743927, 0.35205156874946725, 0.38618241916036306,
        0.4759853837455192, 0.37219170963089776, 0.37072425261169306,
        0.27597574495759547, 0.41305192141100605, 0.34016871636619356,
        0.485257299734745, 0.46984641946594025,
      ],
      intercept: 0.8461481095325383,
    };
    stage.innerHTML = `
      <div class="loan-demo">
        <div class="loan-form">
          <div class="loan-fields">
            <label class="loan-field">
              <span>Applicant income <em>monthly · dataset units</em></span>
              <div class="loan-input-row"><input type="range" id="loan-income" min="1000" max="20000" step="500" value="5000"><output id="loan-income-out">5,000</output></div>
            </label>
            <label class="loan-field">
              <span>Co-applicant income <em>monthly · dataset units</em></span>
              <div class="loan-input-row"><input type="range" id="loan-coincome" min="0" max="10000" step="500" value="1500"><output id="loan-coincome-out">1,500</output></div>
            </label>
            <label class="loan-field">
              <span>Loan amount <em>dataset units</em></span>
              <div class="loan-input-row"><input type="range" id="loan-amount" min="20" max="400" step="10" value="130"><output id="loan-amount-out">130</output></div>
            </label>
            <label class="loan-field">
              <span>Loan term <em>months</em></span>
              <select id="loan-term" class="loan-select">
                <option value="360" selected>360 months</option>
                <option value="300">300 months</option>
                <option value="240">240 months</option>
                <option value="180">180 months</option>
                <option value="120">120 months</option>
                <option value="60">60 months</option>
              </select>
            </label>
            <div class="loan-field">
              <span>Credit history <em>clean repayment record?</em></span>
              <div class="segmented" id="loan-credit" role="group" aria-label="Credit history">
                <button type="button" class="demo-seg is-active" data-credit="1" aria-pressed="true">Clear history</button>
                <button type="button" class="demo-seg" data-credit="0" aria-pressed="false">No / unclear</button>
              </div>
            </div>
          </div>
          <p class="demo-footnote">Interactive logistic-regression demo retrained on the 614-row public loan dataset (5-fold CV accuracy 80.8%). Fixed profile: male, married, graduate, not self-employed, 0 dependents, urban. The project case study uses the full notebook pipeline.</p>
        </div>
        <div class="loan-result">
          <p class="demo-label">Estimated approval probability</p>
          <div class="loan-score" id="loan-score" aria-live="polite">—</div>
          <div class="loan-meter" aria-hidden="true"><span id="loan-meter-fill"></span></div>
          <p class="demo-caption" id="loan-verdict"></p>
          <p class="demo-footnote">A demo estimate from a simplified model — not a real lending decision.</p>
        </div>
      </div>`;
    const $ = (s) => stage.querySelector(s);
    const inputs = {
      income: $("#loan-income"),
      coincome: $("#loan-coincome"),
      amount: $("#loan-amount"),
      term: $("#loan-term"),
    };
    const outs = {
      income: $("#loan-income-out"),
      coincome: $("#loan-coincome-out"),
      amount: $("#loan-amount-out"),
    };
    let credit = 1;
    const number = (value) => new Intl.NumberFormat("en-US").format(Number(value));
    const predict = () => {
      const applicant = Number(inputs.income.value);
      const coapplicant = Number(inputs.coincome.value);
      const amount = Number(inputs.amount.value);
      const term = Number(inputs.term.value);
      const values = [applicant, coapplicant, amount, term, credit, 1, 1, 0, 0, 0, 0, 0, 0, 1];
      let z = model.intercept;
      values.forEach((v, i) => {
        z += model.coef[i] * ((v - model.mean[i]) / model.scale[i]);
      });
      return 1 / (1 + Math.exp(-z));
    };
    const update = () => {
      Object.entries(outs).forEach(([key, out]) => {
        out.textContent = number(inputs[key].value);
      });
      const p = predict();
      $("#loan-score").textContent = `${(p * 100).toFixed(1)}%`;
      $("#loan-meter-fill").style.width = `${Math.max(2, Math.min(100, p * 100))}%`;
      const verdict = $("#loan-verdict");
      verdict.textContent =
        p >= 0.75
          ? "High approval likelihood in this demo model — a strong profile, but still a model estimate."
          : p >= 0.5
          ? "Moderate approval likelihood — credit history and loan size matter most here."
          : "Lower approval likelihood — try a smaller loan or a clean credit history to see the effect.";
    };
    Object.values(inputs).forEach((input) => input.addEventListener("input", update));
    stage.querySelectorAll("#loan-credit .demo-seg").forEach((button) => {
      button.addEventListener("click", () => {
        credit = Number(button.dataset.credit);
        stage.querySelectorAll("#loan-credit .demo-seg").forEach((b) => {
          const active = b === button;
          b.classList.toggle("is-active", active);
          b.setAttribute("aria-pressed", String(active));
        });
        update();
      });
    });
    update();
  }

  window.PortfolioDemos = {
    has,
    hint,
    mount(id, stage) {
      if (!stage) return;
      if (id === "mri") mountMri(stage);
      else if (id === "bi") mountBi(stage);
      else if (id === "loan") mountLoan(stage);
    },
  };
})();

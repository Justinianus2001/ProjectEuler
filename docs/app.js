(() => {
  const STATUS_LABELS = {
    solved: "Solved",
    need_improve: "Need Improve",
    unsolved: "Unsolved",
  };

  const PAGE_SIZE = 60;

  const state = {
    data: null,
    filter: "all",
    blockFilter: "all",
    activeMatrixBlock: 0,
    search: "",
    sort: "id-asc",
    view: "cards",
    visibleCount: PAGE_SIZE,
    showAllAnswers: false,
    modalRevealed: false,
    activeProblemId: null,
    filteredProblems: [],
  };

  const els = {
    heroTotalCount: document.getElementById("hero-total-count"),
    statPercent: document.getElementById("stat-percent"),
    statSolved: document.getElementById("stat-solved"),
    statImprove: document.getElementById("stat-improve"),
    statUnsolved: document.getElementById("stat-unsolved"),
    statLines: document.getElementById("stat-lines"),
    ringFill: document.getElementById("ring-fill"),
    matrixTitle: document.getElementById("matrix-title"),
    blockTabs: document.getElementById("block-tabs"),
    matrixGrid: document.getElementById("matrix-grid"),
    searchInput: document.getElementById("search-input"),
    filterPills: document.getElementById("filter-pills"),
    countAll: document.getElementById("count-all"),
    countSolved: document.getElementById("count-solved"),
    countImprove: document.getElementById("count-improve"),
    countUnsolved: document.getElementById("count-unsolved"),
    blockSelect: document.getElementById("block-select"),
    sortSelect: document.getElementById("sort-select"),
    viewCards: document.getElementById("view-cards"),
    viewTable: document.getElementById("view-table"),
    resultsInfo: document.getElementById("results-info"),
    problemsContainer: document.getElementById("problems-container"),
    paginationBar: document.getElementById("pagination-bar"),
    btnLoadMore: document.getElementById("btn-load-more"),
    btnShowAll: document.getElementById("btn-show-all"),
    emptyState: document.getElementById("empty-state"),
    resetFilters: document.getElementById("reset-filters"),
    toggleSpoilers: document.getElementById("toggle-spoilers"),
    spoilerLabel: document.getElementById("spoiler-label"),
    toggleTheme: document.getElementById("toggle-theme"),
    themeIcon: document.getElementById("theme-icon"),
    hljsDark: document.getElementById("hljs-theme-dark"),
    hljsLight: document.getElementById("hljs-theme-light"),
    dashboardView: document.getElementById("dashboard-view"),
    detailView: document.getElementById("detail-view"),
    modalIdBadge: document.getElementById("modal-id-badge"),
    modalTitle: document.getElementById("modal-title"),
    modalStatusBadge: document.getElementById("modal-status-badge"),
    modalCall: document.getElementById("modal-call"),
    modalGithubLink: document.getElementById("modal-github-link"),
    modalInputChip: document.getElementById("modal-input-chip"),
    modalInputFile: document.getElementById("modal-input-file"),
    modalLines: document.getElementById("modal-lines"),
    modalEulerLink: document.getElementById("modal-euler-link"),
    modalNoteBanner: document.getElementById("modal-note-banner"),
    modalAnswer: document.getElementById("modal-answer"),
    btnRevealAnswer: document.getElementById("btn-reveal-answer"),
    btnCopyAnswer: document.getElementById("btn-copy-answer"),
    playgroundBox: document.getElementById("playground-box"),
    playgroundForm: document.getElementById("playground-form"),
    playgroundFields: document.getElementById("playground-fields"),
    playgroundOutputRow: document.getElementById("playground-output-row"),
    playgroundOutput: document.getElementById("playground-output"),
    playgroundTime: document.getElementById("playground-time"),
    playgroundError: document.getElementById("playground-error"),
    btnPlaygroundReset: document.getElementById("btn-playground-reset"),
    approachCard: document.getElementById("approach-card"),
    approachComplexity: document.getElementById("approach-complexity"),
    approachText: document.getElementById("approach-text"),
    codeFilename: document.getElementById("code-filename"),
    modalCode: document.getElementById("modal-code"),
    btnCopyCode: document.getElementById("btn-copy-code"),
    modalPrev: document.getElementById("modal-prev"),
    modalNext: document.getElementById("modal-next"),
    modalClose: document.getElementById("modal-close"),
  };

  function initTheme() {
    const saved = localStorage.getItem("pe-theme") || "dark";
    applyTheme(saved);
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("pe-theme", theme);
    els.themeIcon.textContent = theme === "dark" ? "\u2600" : "\u263E";
    if (els.hljsDark && els.hljsLight) {
      els.hljsDark.disabled = theme !== "dark";
      els.hljsLight.disabled = theme === "dark";
    }
  }

  async function loadData() {
    if (window.EULER_DATA) {
      return window.EULER_DATA;
    }
    const res = await fetch("data/problems.json");
    return res.json();
  }

  function renderStats() {
    const { stats } = state.data;
    const pct = Math.round((stats.solved / stats.total) * 100);

    if (els.heroTotalCount) els.heroTotalCount.textContent = stats.total;
    els.statPercent.textContent = `${pct}%`;
    els.statSolved.textContent = stats.solved;
    els.statImprove.textContent = stats.needImprove;
    els.statUnsolved.textContent = stats.unsolved;
    els.statLines.textContent = stats.totalLines.toLocaleString();

    els.countAll.textContent = stats.total;
    els.countSolved.textContent = stats.solved;
    els.countImprove.textContent = stats.needImprove;
    els.countUnsolved.textContent = stats.unsolved;

    const circumference = 2 * Math.PI * 58;
    const offset = circumference - (pct / 100) * circumference;
    requestAnimationFrame(() => {
      els.ringFill.style.strokeDashoffset = offset.toFixed(2);
    });
  }

  function getBlockCount() {
    return Math.ceil(state.data.problems.length / 100);
  }

  function renderBlockControls() {
    const numBlocks = getBlockCount();
    const tabsFrag = document.createDocumentFragment();
    const selectFrag = document.createDocumentFragment();

    const allOpt = document.createElement("option");
    allOpt.value = "all";
    allOpt.textContent = `All Blocks (1–${state.data.problems.length})`;
    selectFrag.appendChild(allOpt);

    for (let b = 0; b < numBlocks; b++) {
      const start = b * 100 + 1;
      const end = Math.min((b + 1) * 100, state.data.problems.length);
      const slice = state.data.problems.slice(start - 1, end);
      const solvedInBlock = slice.filter((p) => p.status === "solved").length;
      const label = `${String(start).padStart(3, "0")}–${String(end).padStart(3, "0")}`;

      const tab = document.createElement("button");
      tab.type = "button";
      tab.className = "block-tab";
      if (b === state.activeMatrixBlock) tab.classList.add("active");
      if (solvedInBlock === slice.length && slice.length > 0) tab.classList.add("complete");
      tab.innerHTML = `<span>${label}</span><span class="block-badge">${solvedInBlock}/${slice.length}</span>`;
      tab.addEventListener("click", () => {
        state.activeMatrixBlock = b;
        renderBlockControls();
        renderMatrix();
      });
      tabsFrag.appendChild(tab);

      const opt = document.createElement("option");
      opt.value = String(b);
      opt.textContent = `${label} (${solvedInBlock}/${slice.length})`;
      if (state.blockFilter === String(b)) opt.selected = true;
      selectFrag.appendChild(opt);
    }

    els.blockTabs.innerHTML = "";
    els.blockTabs.appendChild(tabsFrag);
    els.blockSelect.innerHTML = "";
    els.blockSelect.appendChild(selectFrag);
  }

  function renderMatrix() {
    const start = state.activeMatrixBlock * 100 + 1;
    const end = Math.min((state.activeMatrixBlock + 1) * 100, state.data.problems.length);
    const slice = state.data.problems.slice(start - 1, end);

    els.matrixTitle.textContent = `Progress Matrix (${String(start).padStart(3, "0")} – ${String(end).padStart(3, "0")})`;

    const frag = document.createDocumentFragment();
    for (const p of slice) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `matrix-cell status-${p.status}`;
      btn.textContent = String(p.id).padStart(3, "0");
      btn.title = `#${p.id}: ${p.title} (${STATUS_LABELS[p.status]})`;
      btn.setAttribute("aria-label", `Problem ${p.id}: ${p.title}`);
      btn.addEventListener("click", () => openModal(p.id));
      frag.appendChild(btn);
    }
    els.matrixGrid.innerHTML = "";
    els.matrixGrid.appendChild(frag);
  }

  function getFilteredAndSorted() {
    const q = state.search.trim().toLowerCase();
    let list = state.data.problems.filter((p) => {
      if (state.filter !== "all" && p.status !== state.filter) {
        return false;
      }
      if (state.blockFilter !== "all") {
        const b = Number(state.blockFilter);
        if (Math.floor((p.id - 1) / 100) !== b) return false;
      }
      if (!q) return true;
      return (
        String(p.id).includes(q) ||
        p.codeId.toLowerCase().includes(q) ||
        p.title.toLowerCase().includes(q) ||
        (p.answer && p.answer.toLowerCase().includes(q)) ||
        (p.code && p.code.toLowerCase().includes(q))
      );
    });

    list.sort((a, b) => {
      switch (state.sort) {
        case "id-desc":
          return b.id - a.id;
        case "lines-desc":
          return b.lines - a.lines || a.id - b.id;
        case "lines-asc":
          return a.lines - b.lines || a.id - b.id;
        default:
          return a.id - b.id;
      }
    });

    return list;
  }

  function renderProblems() {
    const list = getFilteredAndSorted();
    state.filteredProblems = list;
    const shown = list.slice(0, state.visibleCount);

    els.resultsInfo.textContent = `Showing ${shown.length} of ${list.length} matching problems (${state.data.problems.length} total)`;
    els.problemsContainer.innerHTML = "";

    if (list.length === 0) {
      els.emptyState.classList.remove("hidden");
      els.paginationBar.classList.add("hidden");
      return;
    }
    els.emptyState.classList.add("hidden");

    if (shown.length < list.length) {
      els.paginationBar.classList.remove("hidden");
      els.btnLoadMore.textContent = `Show More (${list.length - shown.length} remaining)`;
    } else {
      els.paginationBar.classList.add("hidden");
    }

    if (state.view === "cards") {
      els.problemsContainer.className = "problems-grid";
      const frag = document.createDocumentFragment();
      for (const p of shown) {
        const card = document.createElement("article");
        card.className = "problem-card";
        card.tabIndex = 0;
        card.addEventListener("click", () => openModal(p.id));
        card.addEventListener("keydown", (e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            openModal(p.id);
          }
        });

        const ansText = p.answer !== null && p.answer !== undefined ? p.answer : "—";
        const blurClass = p.answer && !state.showAllAnswers ? "blurred" : "";
        const hasPg = Boolean(window.EULER_PLAYGROUND && window.EULER_PLAYGROUND[p.id]);
        const pgBadge = hasPg ? `<span class="interactive-pill" title="Interactive custom input">&#9889; Try</span>` : "";

        card.innerHTML = `
          <div class="card-top">
            <span class="id-badge">${p.codeId}</span>
            <div style="display:flex;align-items:center;gap:6px;">
              ${pgBadge}
              <span class="status-badge status-${p.status}">${STATUS_LABELS[p.status]}</span>
            </div>
          </div>
          <h3 class="card-title">${escapeHtml(p.title)}</h3>
          <div class="card-meta">
            <span>${p.lines} lines${p.inputFile ? " + txt" : ""}</span>
            <span class="card-answer ${blurClass}" title="${state.showAllAnswers ? escapeHtml(ansText) : "Answer hidden"}">${escapeHtml(ansText)}</span>
          </div>
        `;
        frag.appendChild(card);
      }
      els.problemsContainer.appendChild(frag);
    } else {
      els.problemsContainer.className = "problems-table-wrap";
      const table = document.createElement("table");
      table.className = "problems-table";
      table.innerHTML = `
        <thead>
          <tr>
            <th>ID</th>
            <th>Title</th>
            <th>Status</th>
            <th>Answer</th>
            <th>Lines</th>
            <th>File</th>
          </tr>
        </thead>
        <tbody></tbody>
      `;
      const tbody = table.querySelector("tbody");
      for (const p of shown) {
        const tr = document.createElement("tr");
        tr.addEventListener("click", () => openModal(p.id));
        const ansText = p.answer !== null && p.answer !== undefined ? p.answer : "—";
        const blurClass = p.answer && !state.showAllAnswers ? "blurred" : "";

        tr.innerHTML = `
          <td><code>${p.codeId}</code></td>
          <td>${escapeHtml(p.title)}</td>
          <td><span class="status-badge status-${p.status}">${STATUS_LABELS[p.status]}</span></td>
          <td><code class="${blurClass}">${escapeHtml(ansText)}</code></td>
          <td>${p.lines}</td>
          <td><code>${p.file || "—"}</code></td>
        `;
        tbody.appendChild(tr);
      }
      els.problemsContainer.appendChild(table);
    }
  }

  function openModal(id, updateHash = true) {
    const problem = state.data.problems.find((p) => p.id === id);
    if (!problem) return;

    state.activeProblemId = id;
    state.modalRevealed = state.showAllAnswers;

    if (updateHash) {
      const targetHash = `#problem=${id}`;
      if (window.location.hash !== targetHash) {
        window.location.hash = targetHash;
      }
    }

    els.modalIdBadge.textContent = problem.codeId;
    els.modalTitle.textContent = problem.title;
    els.modalStatusBadge.textContent = STATUS_LABELS[problem.status];
    els.modalStatusBadge.className = `status-badge status-${problem.status}`;

    els.modalCall.textContent = problem.call || "Not implemented yet";
    if (problem.file && problem.githubUrl) {
      els.modalGithubLink.textContent = problem.file;
      els.modalGithubLink.href = problem.githubUrl;
      els.modalGithubLink.style.pointerEvents = "";
    } else {
      els.modalGithubLink.textContent = "Not created yet";
      els.modalGithubLink.removeAttribute("href");
      els.modalGithubLink.style.pointerEvents = "none";
    }
    els.modalEulerLink.href = problem.eulerUrl;
    els.modalLines.textContent = `${problem.lines} lines`;
    els.codeFilename.textContent = problem.file || `${problem.codeId}.hpp (planned)`;

    if (problem.inputFile) {
      els.modalInputChip.classList.remove("hidden");
      els.modalInputFile.textContent = problem.inputFile;
    } else {
      els.modalInputChip.classList.add("hidden");
    }

    if (problem.note) {
      els.modalNoteBanner.classList.remove("hidden");
      els.modalNoteBanner.textContent = `Author note: ${problem.note}`;
    } else {
      els.modalNoteBanner.classList.add("hidden");
    }

    updateModalAnswerUI(problem);
    renderPlayground(problem);
    renderApproach(problem);

    els.modalCode.textContent = problem.code || "// No code available yet.";
    els.modalCode.removeAttribute("data-highlighted");
    if (window.hljs) {
      window.hljs.highlightElement(els.modalCode);
    }

    els.dashboardView.classList.add("hidden");
    els.detailView.classList.remove("hidden");
    window.scrollTo({ top: 0, behavior: "instant" });
    updateModalNavButtons();
  }

  function renderApproach(problem) {
    const exp = problem.explanation;
    if (!exp || !exp.approach) {
      els.approachCard.classList.add("hidden");
      return;
    }
    els.approachCard.classList.remove("hidden");
    els.approachText.textContent = exp.approach;
    if (exp.complexity) {
      els.approachComplexity.textContent = exp.complexity;
      els.approachComplexity.classList.remove("hidden");
    } else {
      els.approachComplexity.classList.add("hidden");
    }
  }

  function renderPlayground(problem) {
    const spec = window.EULER_PLAYGROUND && window.EULER_PLAYGROUND[problem.id];
    els.playgroundOutputRow.classList.add("hidden");
    els.playgroundError.classList.add("hidden");
    els.playgroundFields.innerHTML = "";

    if (!spec) {
      els.playgroundBox.classList.add("hidden");
      return;
    }

    els.playgroundBox.classList.remove("hidden");
    for (let i = 0; i < spec.params.length; i++) {
      const param = spec.params[i];
      const wrap = document.createElement("div");
      wrap.className = "pg-field";

      const id = `pg-input-${i}`;
      const label = document.createElement("label");
      label.setAttribute("for", id);
      const rangeHint = param.type === "number" ? ` (${param.min}..${param.max.toLocaleString()})` : "";
      label.textContent = `${param.label}${rangeHint}`;

      const input = document.createElement("input");
      input.id = id;
      input.type = param.type === "number" ? "number" : "text";
      input.value = param.default;
      if (param.type === "number") {
        input.min = param.min;
        input.max = param.max;
        input.step = "1";
      }
      input.required = true;

      wrap.appendChild(label);
      wrap.appendChild(input);
      els.playgroundFields.appendChild(wrap);
    }
  }

  function runPlayground() {
    const spec = window.EULER_PLAYGROUND && window.EULER_PLAYGROUND[state.activeProblemId];
    if (!spec) return;

    els.playgroundError.classList.add("hidden");
    const args = [];
    for (let i = 0; i < spec.params.length; i++) {
      const param = spec.params[i];
      const input = document.getElementById(`pg-input-${i}`);
      const raw = input.value.trim();

      if (param.type === "number") {
        const num = Number(raw);
        if (!Number.isInteger(num) || num < param.min || num > param.max) {
          els.playgroundError.textContent = `Invalid "${param.label}": enter an integer between ${param.min} and ${param.max.toLocaleString()}.`;
          els.playgroundError.classList.remove("hidden");
          els.playgroundOutputRow.classList.add("hidden");
          return;
        }
        args.push(num);
      } else {
        if (!raw) {
          els.playgroundError.textContent = `Invalid "${param.label}": value cannot be empty.`;
          els.playgroundError.classList.remove("hidden");
          els.playgroundOutputRow.classList.add("hidden");
          return;
        }
        args.push(raw);
      }
    }

    const t0 = performance.now();
    const result = spec.run(args);
    const dt = (performance.now() - t0).toFixed(2);

    els.playgroundOutput.textContent = result;
    els.playgroundTime.textContent = `${dt} ms`;
    els.playgroundOutputRow.classList.remove("hidden");
  }

  function updateModalAnswerUI(problem) {
    const hasAnswer = problem.answer !== null && problem.answer !== undefined;
    els.modalAnswer.textContent = hasAnswer ? problem.answer : "Not solved yet";
    els.btnRevealAnswer.disabled = !hasAnswer;
    els.btnCopyAnswer.disabled = !hasAnswer;

    if (!hasAnswer) {
      els.modalAnswer.classList.remove("blurred");
      els.btnRevealAnswer.textContent = "No Answer";
    } else if (state.modalRevealed) {
      els.modalAnswer.classList.remove("blurred");
      els.btnRevealAnswer.textContent = "Hide Answer";
    } else {
      els.modalAnswer.classList.add("blurred");
      els.btnRevealAnswer.textContent = "Reveal Answer";
    }
  }

  function updateModalNavButtons() {
    const idx = state.filteredProblems.findIndex((p) => p.id === state.activeProblemId);
    els.modalPrev.disabled = idx <= 0;
    els.modalNext.disabled = idx === -1 || idx >= state.filteredProblems.length - 1;
  }

  function navigateModal(delta) {
    const idx = state.filteredProblems.findIndex((p) => p.id === state.activeProblemId);
    if (idx === -1) return;
    const next = state.filteredProblems[idx + delta];
    if (next) openModal(next.id);
  }

  function closeModal(updateHash = true) {
    els.detailView.classList.add("hidden");
    els.dashboardView.classList.remove("hidden");
    state.activeProblemId = null;
    if (updateHash && window.location.hash) {
      history.pushState("", document.title, window.location.pathname + window.location.search);
    }
  }

  function handleHashRoute() {
    const match = window.location.hash.match(/^#problem=(\d+)$/);
    if (match) {
      openModal(Number(match[1]), false);
    } else if (state.activeProblemId !== null) {
      closeModal(false);
    }
  }

  function copyWithFeedback(text, btn, defaultLabel) {
    if (!text) return;
    navigator.clipboard.writeText(text).then(() => {
      btn.textContent = "Copied!";
      setTimeout(() => {
        btn.textContent = defaultLabel;
      }, 1400);
    });
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function bindEvents() {
    els.searchInput.addEventListener("input", (e) => {
      state.search = e.target.value;
      state.visibleCount = PAGE_SIZE;
      renderProblems();
    });

    els.filterPills.addEventListener("click", (e) => {
      const btn = e.target.closest(".pill");
      if (!btn) return;
      els.filterPills.querySelectorAll(".pill").forEach((p) => p.classList.remove("active"));
      btn.classList.add("active");
      state.filter = btn.dataset.filter;
      state.visibleCount = PAGE_SIZE;
      renderProblems();
    });

    els.blockSelect.addEventListener("change", (e) => {
      state.blockFilter = e.target.value;
      state.visibleCount = PAGE_SIZE;
      renderProblems();
    });

    els.sortSelect.addEventListener("change", (e) => {
      state.sort = e.target.value;
      renderProblems();
    });

    els.btnLoadMore.addEventListener("click", () => {
      state.visibleCount += PAGE_SIZE;
      renderProblems();
    });

    els.btnShowAll.addEventListener("click", () => {
      state.visibleCount = state.filteredProblems.length;
      renderProblems();
    });

    els.viewCards.addEventListener("click", () => {
      state.view = "cards";
      els.viewCards.classList.add("active");
      els.viewTable.classList.remove("active");
      renderProblems();
    });

    els.viewTable.addEventListener("click", () => {
      state.view = "table";
      els.viewTable.classList.add("active");
      els.viewCards.classList.remove("active");
      renderProblems();
    });

    els.resetFilters.addEventListener("click", () => {
      state.filter = "all";
      state.blockFilter = "all";
      state.search = "";
      state.visibleCount = PAGE_SIZE;
      els.searchInput.value = "";
      els.blockSelect.value = "all";
      els.filterPills.querySelectorAll(".pill").forEach((p) => {
        p.classList.toggle("active", p.dataset.filter === "all");
      });
      renderProblems();
    });

    els.toggleSpoilers.addEventListener("click", () => {
      state.showAllAnswers = !state.showAllAnswers;
      els.toggleSpoilers.classList.toggle("active-toggle", state.showAllAnswers);
      els.spoilerLabel.textContent = state.showAllAnswers ? "Hide Answers" : "Show Answers";
      renderProblems();
      if (state.activeProblemId !== null) {
        state.modalRevealed = state.showAllAnswers;
        const p = state.data.problems.find((x) => x.id === state.activeProblemId);
        if (p) updateModalAnswerUI(p);
      }
    });

    els.toggleTheme.addEventListener("click", () => {
      const current = document.documentElement.getAttribute("data-theme") || "dark";
      applyTheme(current === "dark" ? "light" : "dark");
    });

    els.btnRevealAnswer.addEventListener("click", () => {
      state.modalRevealed = !state.modalRevealed;
      const p = state.data.problems.find((x) => x.id === state.activeProblemId);
      if (p) updateModalAnswerUI(p);
    });

    els.btnCopyAnswer.addEventListener("click", () => {
      const p = state.data.problems.find((x) => x.id === state.activeProblemId);
      if (p && p.answer) copyWithFeedback(p.answer, els.btnCopyAnswer, "Copy");
    });

    els.btnCopyCode.addEventListener("click", () => {
      const p = state.data.problems.find((x) => x.id === state.activeProblemId);
      if (p && p.code) copyWithFeedback(p.code, els.btnCopyCode, "Copy C++ Code");
    });

    els.playgroundForm.addEventListener("submit", (e) => {
      e.preventDefault();
      runPlayground();
    });

    els.btnPlaygroundReset.addEventListener("click", () => {
      const p = state.data.problems.find((x) => x.id === state.activeProblemId);
      if (p) renderPlayground(p);
    });

    els.modalPrev.addEventListener("click", () => navigateModal(-1));
    els.modalNext.addEventListener("click", () => navigateModal(1));
    els.modalClose.addEventListener("click", () => closeModal(true));
    window.addEventListener("hashchange", handleHashRoute);

    document.addEventListener("keydown", (e) => {
      const inDetail = !els.detailView.classList.contains("hidden");
      if (e.key === "/" && document.activeElement !== els.searchInput && !inDetail) {
        e.preventDefault();
        els.searchInput.focus();
      } else if (inDetail && document.activeElement.tagName !== "INPUT") {
        if (e.key === "Escape") closeModal(true);
        if (e.key === "ArrowLeft") navigateModal(-1);
        if (e.key === "ArrowRight") navigateModal(1);
      }
    });
  }

  async function boot() {
    initTheme();
    bindEvents();
    state.data = await loadData();
    renderStats();
    renderBlockControls();
    renderMatrix();
    renderProblems();
    handleHashRoute();
  }

  boot();
})();

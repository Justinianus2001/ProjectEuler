(() => {
  const STATUS_LABELS = {
    solved: "Solved",
    need_improve: "Need Improve",
    unsolved: "Unsolved",
  };

  const state = {
    data: null,
    filter: "all",
    search: "",
    sort: "id-asc",
    view: "cards",
    showAllAnswers: false,
    modalRevealed: false,
    activeProblemId: null,
    filteredProblems: [],
  };

  const els = {
    statPercent: document.getElementById("stat-percent"),
    statSolved: document.getElementById("stat-solved"),
    statImprove: document.getElementById("stat-improve"),
    statUnsolved: document.getElementById("stat-unsolved"),
    statLines: document.getElementById("stat-lines"),
    ringFill: document.getElementById("ring-fill"),
    matrixGrid: document.getElementById("matrix-grid"),
    searchInput: document.getElementById("search-input"),
    filterPills: document.getElementById("filter-pills"),
    countAll: document.getElementById("count-all"),
    countSolved: document.getElementById("count-solved"),
    countImprove: document.getElementById("count-improve"),
    countUnsolved: document.getElementById("count-unsolved"),
    sortSelect: document.getElementById("sort-select"),
    viewCards: document.getElementById("view-cards"),
    viewTable: document.getElementById("view-table"),
    resultsInfo: document.getElementById("results-info"),
    problemsContainer: document.getElementById("problems-container"),
    emptyState: document.getElementById("empty-state"),
    resetFilters: document.getElementById("reset-filters"),
    toggleSpoilers: document.getElementById("toggle-spoilers"),
    spoilerLabel: document.getElementById("spoiler-label"),
    toggleTheme: document.getElementById("toggle-theme"),
    themeIcon: document.getElementById("theme-icon"),
    hljsDark: document.getElementById("hljs-theme-dark"),
    hljsLight: document.getElementById("hljs-theme-light"),
    modal: document.getElementById("solution-modal"),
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

  function renderMatrix() {
    const frag = document.createDocumentFragment();
    for (const p of state.data.problems) {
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
      if (!q) return true;
      return (
        String(p.id).includes(q) ||
        p.codeId.toLowerCase().includes(q) ||
        p.title.toLowerCase().includes(q) ||
        (p.answer && p.answer.toLowerCase().includes(q)) ||
        p.code.toLowerCase().includes(q)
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

    els.resultsInfo.textContent = `Showing ${list.length} of ${state.data.problems.length} problems`;
    els.problemsContainer.innerHTML = "";

    if (list.length === 0) {
      els.emptyState.classList.remove("hidden");
      return;
    }
    els.emptyState.classList.add("hidden");

    if (state.view === "cards") {
      els.problemsContainer.className = "problems-grid";
      const frag = document.createDocumentFragment();
      for (const p of list) {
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

        card.innerHTML = `
          <div class="card-top">
            <span class="id-badge">${p.codeId}</span>
            <span class="status-badge status-${p.status}">${STATUS_LABELS[p.status]}</span>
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
      for (const p of list) {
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
          <td><code>${p.file}</code></td>
        `;
        tbody.appendChild(tr);
      }
      els.problemsContainer.appendChild(table);
    }
  }

  function openModal(id) {
    const problem = state.data.problems.find((p) => p.id === id);
    if (!problem) return;

    state.activeProblemId = id;
    state.modalRevealed = state.showAllAnswers;

    els.modalIdBadge.textContent = problem.codeId;
    els.modalTitle.textContent = problem.title;
    els.modalStatusBadge.textContent = STATUS_LABELS[problem.status];
    els.modalStatusBadge.className = `status-badge status-${problem.status}`;

    els.modalCall.textContent = problem.call;
    els.modalGithubLink.textContent = problem.file;
    els.modalGithubLink.href = problem.githubUrl;
    els.modalEulerLink.href = problem.eulerUrl;
    els.modalLines.textContent = `${problem.lines} lines`;
    els.codeFilename.textContent = problem.file;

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

    els.modalCode.textContent = problem.code || "// No code available yet.";
    els.modalCode.removeAttribute("data-highlighted");
    if (window.hljs) {
      window.hljs.highlightElement(els.modalCode);
    }

    els.modal.classList.remove("hidden");
    document.body.style.overflow = "hidden";
    updateModalNavButtons();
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

  function closeModal() {
    els.modal.classList.add("hidden");
    document.body.style.overflow = "";
    state.activeProblemId = null;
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
      renderProblems();
    });

    els.filterPills.addEventListener("click", (e) => {
      const btn = e.target.closest(".pill");
      if (!btn) return;
      els.filterPills.querySelectorAll(".pill").forEach((p) => p.classList.remove("active"));
      btn.classList.add("active");
      state.filter = btn.dataset.filter;
      renderProblems();
    });

    els.sortSelect.addEventListener("change", (e) => {
      state.sort = e.target.value;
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
      state.search = "";
      els.searchInput.value = "";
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

    els.modalPrev.addEventListener("click", () => navigateModal(-1));
    els.modalNext.addEventListener("click", () => navigateModal(1));
    els.modalClose.addEventListener("click", closeModal);
    els.modal.addEventListener("click", (e) => {
      if (e.target === els.modal) closeModal();
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "/" && document.activeElement !== els.searchInput && els.modal.classList.contains("hidden")) {
        e.preventDefault();
        els.searchInput.focus();
      } else if (!els.modal.classList.contains("hidden")) {
        if (e.key === "Escape") closeModal();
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
    renderMatrix();
    renderProblems();
  }

  boot();
})();

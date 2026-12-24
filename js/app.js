(function () {
  const STORAGE_KEY = "sentinelboard_soc_state_v1";

  const READINESS_CHECKLIST = [
    { id: "chk-1", text: "Can trace a TCP/HTTP/DNS attack session inside Wireshark and identify malicious payloads." },
    { id: "chk-2", text: "Know key Windows Event IDs (4624, 4625, 4688, 4720, 7045) and Sysmon IDs (1, 3, 11, 22)." },
    { id: "chk-3", text: "Triaged 15+ realistic SOC alerts (phishing, brute-force, webshell, beacon) on LetsDefend / BTLO." },
    { id: "chk-4", text: "Built and documented a live Wazuh or Splunk home lab detecting Atomic Red Team tests." },
    { id: "chk-5", text: "Wrote at least 3 custom Sigma or YARA detection rules mapped to MITRE ATT&CK." },
    { id: "chk-6", text: "Published at least 2 Python or C++ security automation/telemetry tools on GitHub." },
    { id: "chk-7", text: "Can walk an interviewer through a full Incident Response lifecycle (Detect -> Triage -> Contain -> Eradicate)." }
  ];

  const STATUS_META = [
    { key: "backlog", label: "Backlog / Discovered" },
    { key: "queued", label: "Queued Next" },
    { key: "in_progress", label: "In Progress" },
    { key: "done", label: "Completed" }
  ];

  function escapeHtml(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function safeUrl(url) {
    try {
      const u = new URL(url);
      if (u.protocol === "http:" || u.protocol === "https:") return u.href;
    } catch (_) {}
    return "#";
  }

  function cloneDefaults() {
    return {
      profile: { ...window.SOC_DATA.defaultProfile },
      resources: window.SOC_DATA.resources.map((r) => ({ notes: "", ...r })),
      checklist: {},
      edgeCompleted: {}
    };
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return cloneDefaults();
      const parsed = JSON.parse(raw);
      if (!parsed || !Array.isArray(parsed.resources)) return cloneDefaults();
      return {
        profile: { ...window.SOC_DATA.defaultProfile, ...(parsed.profile || {}) },
        resources: parsed.resources,
        checklist: parsed.checklist || {},
        edgeCompleted: parsed.edgeCompleted || {}
      };
    } catch (_) {
      return cloneDefaults();
    }
  }

  let state = loadState();
  let activeView = "roadmap";
  let lastDiscoverResults = [];
  let draggedResourceId = null;

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (_) {}
  }

  function showToast(msg) {
    const el = document.getElementById("toast");
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(() => el.classList.remove("show"), 2600);
  }

  function phaseLabel(phaseId) {
    const p = window.SOC_DATA.phases.find((x) => x.id === phaseId);
    return p ? `${p.code}: ${p.title}` : phaseId;
  }

  function phaseShort(phaseId) {
    const p = window.SOC_DATA.phases.find((x) => x.id === phaseId);
    return p ? p.code : "P?";
  }

  function typeChipClass(type) {
    if (type === "Lab") return "chip-emerald";
    if (type === "Video") return "chip-purple";
    if (type === "Project") return "chip-amber";
    if (type === "Docs/Repo") return "chip-cyan";
    return "chip-neutral";
  }

  // --- KPI & Header Updates ---
  function renderTopMetrics() {
    const total = state.resources.length;
    const doneList = state.resources.filter((r) => r.status === "done");
    const inProg = state.resources.filter((r) => r.status === "in_progress").length;
    const earnedHours = doneList.reduce((sum, r) => sum + (Number(r.hours) || 0), 0);
    const totalHours = state.resources.reduce((sum, r) => sum + (Number(r.hours) || 0), 0) || 1;
    const checklistDone = READINESS_CHECKLIST.filter((c) => state.checklist[c.id]).length;
    const readinessPct = Math.min(
      100,
      Math.round(((earnedHours / totalHours) * 70) + ((checklistDone / READINESS_CHECKLIST.length) * 30))
    );

    document.getElementById("kpiCompleted").textContent = `${doneList.length} / ${total}`;
    document.getElementById("kpiInProgress").textContent = String(inProg);
    document.getElementById("kpiHours").textContent = `${earnedHours}h`;
    document.getElementById("kpiReadiness").textContent = `${readinessPct}%`;
    document.getElementById("navBoardCount").textContent = String(total);

    const roleSelect = document.getElementById("roleSelect");
    roleSelect.value = state.profile.targetRole;
    const roleInfo = window.SOC_DATA.roles[state.profile.targetRole];
    document.getElementById("roleTagline").textContent = roleInfo ? roleInfo.tagline : "";
  }

  // --- Resource Card Renderer ---
  function createResourceCardHtml(res, isKanban = false) {
    const phaseTag = phaseShort(res.phaseId);
    const statusOptions = STATUS_META.map(
      (s) => `<option value="${s.key}" ${res.status === s.key ? "selected" : ""}>${s.label}</option>`
    ).join("");

    const skillsHtml = (res.skills || [])
      .slice(0, 4)
      .map((sk) => `<span class="skill-tag">${escapeHtml(sk)}</span>`)
      .join("");

    const notesHtml = res.notes
      ? `<div class="res-notes-preview">Note: ${escapeHtml(res.notes)}</div>`
      : "";

    return `
      <article class="res-card ${res.status === "done" ? "is-done" : ""} ${isKanban ? "kanban-card" : ""}"
        data-id="${escapeHtml(res.id)}"
        ${isKanban ? 'draggable="true"' : ""}>
        <div class="res-top">
          <div class="res-badges">
            <span class="chip ${typeChipClass(res.type)}">${escapeHtml(res.type)}</span>
            <span class="chip chip-neutral">${escapeHtml(phaseTag)}</span>
            <span class="chip chip-cyan">${escapeHtml(res.cost || "Free")}</span>
          </div>
          <span class="chip chip-neutral">${Number(res.hours) || 2}h · ${escapeHtml(res.difficulty || "Intermediate")}</span>
        </div>
        <div class="res-title">${escapeHtml(res.title)}</div>
        <div class="res-meta">
          <span>${escapeHtml(res.provider)}</span>
          <span>•</span>
          <span>${escapeHtml(res.domain)}</span>
        </div>
        ${!isKanban && res.whyForYou ? `<p class="res-why">${escapeHtml(res.whyForYou)}</p>` : ""}
        <div class="res-skills">${skillsHtml}</div>
        ${notesHtml}
        <div class="res-actions">
          <select class="status-select" data-action="status" data-id="${escapeHtml(res.id)}" aria-label="Change resource status">
            ${statusOptions}
          </select>
          <button class="btn btn-ghost btn-sm" data-action="edit" data-id="${escapeHtml(res.id)}">Notes / Edit</button>
          <a class="btn btn-outline btn-sm" href="${safeUrl(res.url)}" target="_blank" rel="noopener noreferrer">Open ↗</a>
        </div>
      </article>
    `;
  }

  // --- VIEW 1: Roadmap ---
  function renderRoadmap() {
    const typeFilter = document.getElementById("roadmapTypeFilter").value;
    const statusFilter = document.getElementById("roadmapStatusFilter").value;
    const q = document.getElementById("roadmapSearch").value.trim().toLowerCase();

    const roleInfo = window.SOC_DATA.roles[state.profile.targetRole];
    const prioritySet = new Set(roleInfo ? roleInfo.priorityDomains : []);

    const container = document.getElementById("roadmapPhasesContainer");
    const html = window.SOC_DATA.phases
      .map((phase) => {
        const allInPhase = state.resources.filter((r) => r.phaseId === phase.id);
        const doneInPhase = allInPhase.filter((r) => r.status === "done").length;
        const pct = allInPhase.length ? Math.round((doneInPhase / allInPhase.length) * 100) : 0;

        const filtered = allInPhase
          .filter((r) => (typeFilter === "all" ? true : r.type === typeFilter))
          .filter((r) => (statusFilter === "all" ? true : r.status === statusFilter))
          .filter((r) => {
            if (!q) return true;
            const hay = `${r.title} ${r.provider} ${r.domain} ${r.whyForYou || ""} ${(r.skills || []).join(" ")}`.toLowerCase();
            return hay.includes(q);
          })
          .sort((a, b) => Number(prioritySet.has(b.domain)) - Number(prioritySet.has(a.domain)));

        const cardsHtml = filtered.length
          ? filtered.map((r) => createResourceCardHtml(r, false)).join("")
          : `<div class="empty-state">No resources match the current filter in this phase.</div>`;

        return `
          <section class="phase-card">
            <div class="phase-header">
              <div>
                <div class="phase-title-row">
                  <span class="phase-code">${escapeHtml(phase.code)}</span>
                  <h3 class="phase-title">${escapeHtml(phase.title)}</h3>
                  <span class="phase-duration">${escapeHtml(phase.duration)}</span>
                </div>
                <p class="phase-outcome">${escapeHtml(phase.outcome)}</p>
              </div>
              <div class="phase-progress-wrap">
                <div class="phase-progress-text">${doneInPhase} / ${allInPhase.length} completed (${pct}%)</div>
                <div class="progress-track">
                  <div class="progress-fill" style="width: ${pct}%"></div>
                </div>
              </div>
            </div>
            <div class="phase-resources-grid">
              ${cardsHtml}
            </div>
          </section>
        `;
      })
      .join("");

    container.innerHTML = html;
  }

  // --- VIEW 2: Kanban Growth Board ---
  function renderKanban() {
    const phaseFilter = document.getElementById("boardPhaseFilter").value;
    const typeFilter = document.getElementById("boardTypeFilter").value;
    const q = document.getElementById("boardSearch").value.trim().toLowerCase();

    const filtered = state.resources
      .filter((r) => (phaseFilter === "all" ? true : r.phaseId === phaseFilter))
      .filter((r) => (typeFilter === "all" ? true : r.type === typeFilter))
      .filter((r) => {
        if (!q) return true;
        const hay = `${r.title} ${r.provider} ${r.domain} ${(r.skills || []).join(" ")}`.toLowerCase();
        return hay.includes(q);
      });

    const grid = document.getElementById("kanbanGrid");
    grid.innerHTML = STATUS_META.map((col) => {
      const colItems = filtered.filter((r) => r.status === col.key);
      const cards = colItems.length
        ? colItems.map((r) => createResourceCardHtml(r, true)).join("")
        : `<div class="empty-state">Drop cards here</div>`;

      return `
        <div class="kanban-col" data-status="${col.key}">
          <div class="kanban-col-header">
            <div class="kanban-col-title">
              <span class="col-dot dot-${col.key}"></span>
              <span>${col.label}</span>
            </div>
            <span class="nav-pill">${colItems.length}</span>
          </div>
          <div class="kanban-col-body">
            ${cards}
          </div>
        </div>
      `;
    }).join("");

    bindKanbanDragEvents();
  }

  function bindKanbanDragEvents() {
    document.querySelectorAll(".kanban-card").forEach((card) => {
      card.addEventListener("dragstart", (e) => {
        draggedResourceId = card.dataset.id;
        card.classList.add("dragging");
        e.dataTransfer.effectAllowed = "move";
      });
      card.addEventListener("dragend", () => {
        card.classList.remove("dragging");
        draggedResourceId = null;
        document.querySelectorAll(".kanban-col").forEach((c) => c.classList.remove("drag-over"));
      });
    });

    document.querySelectorAll(".kanban-col").forEach((col) => {
      col.addEventListener("dragover", (e) => {
        e.preventDefault();
        col.classList.add("drag-over");
      });
      col.addEventListener("dragleave", () => col.classList.remove("drag-over"));
      col.addEventListener("drop", (e) => {
        e.preventDefault();
        col.classList.remove("drag-over");
        if (!draggedResourceId) return;
        const newStatus = col.dataset.status;
        updateResourceStatus(draggedResourceId, newStatus);
      });
    });
  }

  // --- VIEW 3: Live Free Resource Discovery ---
  function updateQuickLaunchLinks(query) {
    const q = encodeURIComponent((query || "soc analyst").trim());
    document.getElementById("qlYouTube").href = `https://www.youtube.com/results?search_query=${q}+cybersecurity+free+course`;
    document.getElementById("qlClassCentral").href = `https://www.classcentral.com/search?q=${q}+cybersecurity`;
  }

  async function executeDiscovery() {
    const queryInput = document.getElementById("discoverQueryInput");
    const sourceSelect = document.getElementById("discoverSourceSelect");
    const statusText = document.getElementById("discoverStatusText");
    const grid = document.getElementById("discoverResultsGrid");

    const query = queryInput.value.trim() || "soc analyst";
    const source = sourceSelect.value;
    updateQuickLaunchLinks(query);

    statusText.textContent = `Searching free resources for "${query}"...`;
    grid.innerHTML = `<div class="empty-state">Querying Curated Vault &amp; live open feeds...</div>`;

    const { results, notes } = await window.SOC_DISCOVERY.runSearch(query, source, state.resources);
    lastDiscoverResults = results;

    const noteSuffix = notes.length ? ` (${notes.join("; ")})` : "";
    statusText.textContent = `Found ${results.length} free resources for "${query}"${noteSuffix}.`;

    renderDiscoverResults();
  }

  function renderDiscoverResults() {
    const grid = document.getElementById("discoverResultsGrid");
    const existingUrls = new Set(state.resources.map((r) => r.url));

    if (!lastDiscoverResults.length) {
      grid.innerHTML = `<div class="empty-state">No matches found. Try broader terms like "splunk", "wireshark", "sigma", or "python".</div>`;
      return;
    }

    grid.innerHTML = lastDiscoverResults
      .map((item, idx) => {
        const saved = existingUrls.has(item.url);
        const skills = (item.skills || [])
          .slice(0, 4)
          .map((s) => `<span class="skill-tag">${escapeHtml(s)}</span>`)
          .join("");

        return `
          <article class="res-card">
            <div class="res-top">
              <div class="res-badges">
                <span class="chip ${typeChipClass(item.type)}">${escapeHtml(item.type)}</span>
                <span class="chip chip-cyan">${escapeHtml(item.sourceBadge)}</span>
              </div>
              <span class="chip chip-neutral">${escapeHtml(phaseShort(item.phaseId))}</span>
            </div>
            <div class="res-title">${escapeHtml(item.title)}</div>
            <div class="res-meta">
              <span>${escapeHtml(item.provider)}</span>
              <span>•</span>
              <span>${escapeHtml(item.domain)}</span>
            </div>
            <p class="res-why">${escapeHtml(item.whyForYou)}</p>
            <div class="res-skills">${skills}</div>
            <div class="res-actions">
              <button class="btn ${saved ? "btn-ghost" : "btn-primary"} btn-sm"
                data-action="save-discovered" data-idx="${idx}" ${saved ? "disabled" : ""}>
                ${saved ? "Saved on Board ✓" : "+ Add to My Plan"}
              </button>
              <a class="btn btn-outline btn-sm" href="${safeUrl(item.url)}" target="_blank" rel="noopener noreferrer">Open ↗</a>
            </div>
          </article>
        `;
      })
      .join("");
  }

  // --- VIEW 4: Python/C++ Edge & Weekly Planner ---
  function renderEdgeAndPlanner() {
    const edgeContainer = document.getElementById("edgeProjectsContainer");
    edgeContainer.innerHTML = window.SOC_DATA.pythonCppTracks
      .map((proj) => {
        const done = !!state.edgeCompleted[proj.id];
        const mods = proj.modules.map((m) => `<span class="skill-tag">${escapeHtml(m)}</span>`).join("");
        return `
          <div class="edge-card">
            <div class="edge-card-head">
              <div class="res-badges">
                <span class="chip ${proj.language === "Python" ? "chip-cyan" : "chip-purple"}">${escapeHtml(proj.language)}</span>
                <span class="chip chip-neutral">${escapeHtml(proj.difficulty)} · ${proj.estHours}h</span>
              </div>
              <label class="chip ${done ? "chip-emerald" : "chip-neutral"}" style="cursor:pointer;">
                <input type="checkbox" data-edge-id="${escapeHtml(proj.id)}" ${done ? "checked" : ""} style="margin-right:5px;" />
                ${done ? "Built ✓" : "Mark Built"}
              </label>
            </div>
            <div class="res-title">${escapeHtml(proj.title)}</div>
            <p class="res-why">${escapeHtml(proj.summary)}</p>
            <div class="res-skills">${mods}</div>
            <div class="edge-impact">Hiring edge: ${escapeHtml(proj.impact)}</div>
          </div>
        `;
      })
      .join("");

    const weeklyHours = Number(state.profile.weeklyHours) || 10;
    document.getElementById("weeklyHoursRange").value = String(weeklyHours);
    document.getElementById("weeklyHoursVal").textContent = `${weeklyHours} hrs/week`;

    const labHrs = (weeklyHours * 0.5).toFixed(1);
    const vidHrs = (weeklyHours * 0.25).toFixed(1);
    const codeHrs = (weeklyHours * 0.25).toFixed(1);

    const scheduleBlocks = [
      { day: "Mon / Wed", focus: "Videos, Docs & Concept Deep-Dive (Event IDs, ATT&CK, SPL)", hrs: `${vidHrs}h` },
      { day: "Tue / Thu", focus: "Hands-On Labs (TryHackMe, LetsDefend, Wazuh, CyberDefenders)", hrs: `${(Number(labHrs) * 0.6).toFixed(1)}h` },
      { day: "Saturday", focus: "Deep Investigation Sprint (PCAPs / BOTSv3 / BTLO)", hrs: `${(Number(labHrs) * 0.4).toFixed(1)}h` },
      { day: "Sunday", focus: "Python / C++ Security Tooling + GitHub Lab Writeups", hrs: `${codeHrs}h` }
    ];

    document.getElementById("weeklyScheduleContainer").innerHTML = scheduleBlocks
      .map(
        (b) => `
        <div class="schedule-row">
          <span class="schedule-day">${b.day}</span>
          <span style="flex:1;font-size:12.5px;">${b.focus}</span>
          <span class="chip chip-cyan">${b.hrs}</span>
        </div>`
      )
      .join("");

    const queueItems = state.resources
      .filter((r) => r.status === "in_progress" || r.status === "queued")
      .slice(0, 5);

    document.getElementById("recommendedQueueList").innerHTML = queueItems.length
      ? queueItems
          .map(
            (r) => `
          <div class="mini-queue-item">
            <span><strong>${escapeHtml(phaseShort(r.phaseId))}</strong> · ${escapeHtml(r.title)}</span>
            <span class="chip ${r.status === "in_progress" ? "chip-cyan" : "chip-amber"}">
              ${r.status === "in_progress" ? "Active" : "Queued"}
            </span>
          </div>`
          )
          .join("")
      : `<div class="empty-state">Queue items on your board to see your active sprint list.</div>`;
  }

  // --- VIEW 5: Skill Matrix & Readiness ---
  function renderSkillMatrix() {
    const container = document.getElementById("skillBarsContainer");
    container.innerHTML = window.SOC_DATA.domains
      .map((domain) => {
        const items = state.resources.filter((r) => r.domain === domain);
        const totalPts = items.reduce((s, r) => s + (Number(r.hours) || 2), 0) || 1;
        const earnedPts = items.reduce((s, r) => {
          const h = Number(r.hours) || 2;
          if (r.status === "done") return s + h;
          if (r.status === "in_progress") return s + h * 0.4;
          return s;
        }, 0);
        const pct = Math.min(100, Math.round((earnedPts / totalPts) * 100));
        const doneCount = items.filter((r) => r.status === "done").length;

        return `
          <div class="skill-bar-item">
            <div class="skill-bar-top">
              <strong>${escapeHtml(domain)}</strong>
              <span class="phase-progress-text">${doneCount}/${items.length} resources · ${pct}%</span>
            </div>
            <div class="progress-track">
              <div class="progress-fill" style="width: ${pct}%"></div>
            </div>
          </div>
        `;
      })
      .join("");

    const checkEl = document.getElementById("readinessChecklist");
    checkEl.innerHTML = READINESS_CHECKLIST.map((item) => {
      const checked = !!state.checklist[item.id];
      return `
        <label class="check-item ${checked ? "checked" : ""}">
          <input type="checkbox" data-check-id="${item.id}" ${checked ? "checked" : ""} />
          <span>${escapeHtml(item.text)}</span>
        </label>
      `;
    }).join("");
  }

  // --- Mutations ---
  function updateResourceStatus(id, newStatus) {
    const target = state.resources.find((r) => r.id === id);
    if (!target) return;
    target.status = newStatus;
    saveState();
    renderAll();
    showToast(`Moved "${target.title.slice(0, 36)}" -> ${STATUS_META.find((s) => s.key === newStatus)?.label || newStatus}`);
  }

  // --- Modal Logic ---
  function populateStaticSelects() {
    const phaseOpts = window.SOC_DATA.phases
      .map((p) => `<option value="${p.id}">${escapeHtml(p.code)}: ${escapeHtml(p.title)}</option>`)
      .join("");
    document.getElementById("formPhase").innerHTML = phaseOpts;
    document.getElementById("boardPhaseFilter").innerHTML = `<option value="all">All Phases</option>${phaseOpts}`;

    document.getElementById("formDomain").innerHTML = window.SOC_DATA.domains
      .map((d) => `<option value="${escapeHtml(d)}">${escapeHtml(d)}</option>`)
      .join("");
  }

  function openResourceModal(resource = null) {
    const modal = document.getElementById("resourceModal");
    const delBtn = document.getElementById("btnDeleteResource");
    if (resource) {
      document.getElementById("modalTitle").textContent = "Edit Resource & Personal Notes";
      document.getElementById("formResourceId").value = resource.id;
      document.getElementById("formTitle").value = resource.title;
      document.getElementById("formProvider").value = resource.provider;
      document.getElementById("formUrl").value = resource.url;
      document.getElementById("formType").value = resource.type;
      document.getElementById("formPhase").value = resource.phaseId;
      document.getElementById("formDomain").value = resource.domain;
      document.getElementById("formStatus").value = resource.status;
      document.getElementById("formDifficulty").value = resource.difficulty || "Intermediate";
      document.getElementById("formHours").value = resource.hours || 4;
      document.getElementById("formWhy").value = resource.whyForYou || "";
      document.getElementById("formNotes").value = resource.notes || "";
      delBtn.hidden = false;
    } else {
      document.getElementById("modalTitle").textContent = "Add Custom Free Resource";
      document.getElementById("resourceForm").reset();
      document.getElementById("formResourceId").value = "";
      document.getElementById("formStatus").value = "queued";
      document.getElementById("formHours").value = 4;
      delBtn.hidden = true;
    }
    modal.hidden = false;
  }

  function closeResourceModal() {
    document.getElementById("resourceModal").hidden = true;
  }

  // --- View Switching ---
  const VIEW_HEADERS = {
    roadmap: ["Structured Growth Plan", "Tailored for B.Tech (Python & C++) + Google Cybersecurity Cert -> SOC Analyst & Beyond"],
    board: ["Personal Growth Board", "Drag cards across columns or update status and lab writeup notes"],
    discover: ["Find Free Online Resources", "Search curated SOC labs + live GitHub, Dev.to, and Hacker News feeds"],
    edge: ["Python/C++ Edge & Sprint Planner", "Turn your B.Tech programming skills into high-signal SOC & Detection portfolio tools"],
    matrix: ["Skill Matrix & Readiness", "Track domain coverage and interview readiness checkpoints"]
  };

  function switchView(viewName) {
    activeView = viewName;
    document.querySelectorAll(".nav-item").forEach((b) => b.classList.toggle("active", b.dataset.view === viewName));
    document.querySelectorAll(".view-section").forEach((sec) => sec.classList.toggle("active", sec.id === `view-${viewName}`));
    const [title, sub] = VIEW_HEADERS[viewName] || VIEW_HEADERS.roadmap;
    document.getElementById("pageTitle").textContent = title;
    document.getElementById("pageSubtitle").textContent = sub;
    document.getElementById("sidebar").classList.remove("open");
    window.scrollTo({ top: 0, behavior: "instant" });

    if (viewName === "discover" && !lastDiscoverResults.length) {
      executeDiscovery();
    }
  }

  function renderAll() {
    renderTopMetrics();
    renderRoadmap();
    renderKanban();
    renderEdgeAndPlanner();
    renderSkillMatrix();
    if (activeView === "discover" && lastDiscoverResults.length) {
      renderDiscoverResults();
    }
  }

  // --- Event Listeners ---
  function initEvents() {
    document.querySelectorAll(".nav-item").forEach((btn) => {
      btn.addEventListener("click", () => switchView(btn.dataset.view));
    });

    document.querySelectorAll("[data-jump-view]").forEach((btn) => {
      btn.addEventListener("click", () => switchView(btn.dataset.jumpView));
    });

    document.getElementById("mobileMenuBtn").addEventListener("click", () => {
      document.getElementById("sidebar").classList.toggle("open");
    });

    document.getElementById("roleSelect").addEventListener("change", (e) => {
      state.profile.targetRole = e.target.value;
      saveState();
      renderAll();
      showToast(`Target track updated: ${window.SOC_DATA.roles[e.target.value].label}`);
    });

    // Filters
    ["roadmapTypeFilter", "roadmapStatusFilter", "roadmapSearch"].forEach((id) => {
      document.getElementById(id).addEventListener("input", renderRoadmap);
    });
    ["boardPhaseFilter", "boardTypeFilter", "boardSearch"].forEach((id) => {
      document.getElementById(id).addEventListener("input", renderKanban);
    });

    // Delegated card actions
    document.addEventListener("change", (e) => {
      const target = e.target;
      if (target.dataset.action === "status") {
        updateResourceStatus(target.dataset.id, target.value);
      } else if (target.dataset.checkId) {
        state.checklist[target.dataset.checkId] = target.checked;
        saveState();
        renderTopMetrics();
        renderSkillMatrix();
      } else if (target.dataset.edgeId) {
        state.edgeCompleted[target.dataset.edgeId] = target.checked;
        saveState();
        renderEdgeAndPlanner();
        showToast(target.checked ? "Marked engineering project as built!" : "Project unchecked");
      }
    });

    document.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-action]");
      if (!btn) return;
      const action = btn.dataset.action;
      if (action === "edit") {
        const res = state.resources.find((r) => r.id === btn.dataset.id);
        if (res) openResourceModal(res);
      } else if (action === "save-discovered") {
        const item = lastDiscoverResults[Number(btn.dataset.idx)];
        if (!item) return;
        const newCard = {
          ...item,
          id: `custom-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
          status: "queued",
          notes: ""
        };
        delete newCard.sourceBadge;
        delete newCard.alreadySaved;
        state.resources.unshift(newCard);
        saveState();
        renderAll();
        showToast(`Added "${newCard.title.slice(0, 32)}" to Queued Next!`);
      }
    });

    // Discover controls
    document.getElementById("btnRunDiscover").addEventListener("click", executeDiscovery);
    document.getElementById("discoverQueryInput").addEventListener("keydown", (e) => {
      if (e.key === "Enter") executeDiscovery();
    });
    document.getElementById("discoverSourceSelect").addEventListener("change", executeDiscovery);
    document.querySelectorAll(".topic-pill").forEach((pill) => {
      pill.addEventListener("click", () => {
        document.getElementById("discoverQueryInput").value = pill.dataset.query;
        executeDiscovery();
      });
    });

    // Weekly Hours Slider
    document.getElementById("weeklyHoursRange").addEventListener("input", (e) => {
      state.profile.weeklyHours = Number(e.target.value);
      saveState();
      renderEdgeAndPlanner();
    });

    // Modal
    document.getElementById("btnOpenAddModal").addEventListener("click", () => openResourceModal(null));
    document.getElementById("btnCloseModal").addEventListener("click", closeResourceModal);
    document.getElementById("btnCancelModal").addEventListener("click", closeResourceModal);

    document.getElementById("resourceForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const id = document.getElementById("formResourceId").value;
      const payload = {
        title: document.getElementById("formTitle").value.trim(),
        provider: document.getElementById("formProvider").value.trim(),
        url: document.getElementById("formUrl").value.trim(),
        type: document.getElementById("formType").value,
        phaseId: document.getElementById("formPhase").value,
        domain: document.getElementById("formDomain").value,
        status: document.getElementById("formStatus").value,
        difficulty: document.getElementById("formDifficulty").value,
        hours: Number(document.getElementById("formHours").value) || 4,
        whyForYou: document.getElementById("formWhy").value.trim(),
        notes: document.getElementById("formNotes").value.trim()
      };

      if (id) {
        const idx = state.resources.findIndex((r) => r.id === id);
        if (idx !== -1) {
          state.resources[idx] = { ...state.resources[idx], ...payload };
        }
        showToast("Resource updated.");
      } else {
        state.resources.unshift({
          id: `custom-${Date.now()}`,
          cost: "100% Free",
          skills: [payload.domain, payload.type],
          ...payload
        });
        showToast("Custom resource added to board.");
      }

      saveState();
      closeResourceModal();
      renderAll();
    });

    document.getElementById("btnDeleteResource").addEventListener("click", () => {
      const id = document.getElementById("formResourceId").value;
      if (!id) return;
      state.resources = state.resources.filter((r) => r.id !== id);
      saveState();
      closeResourceModal();
      renderAll();
      showToast("Resource removed from board.");
    });

    // Export / Import / Reset
    document.getElementById("btnExportJson").addEventListener("click", () => {
      const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `sentinelboard-backup-${new Date().toISOString().slice(0, 10)}.json`;
      a.click();
      URL.revokeObjectURL(url);
      showToast("Board exported to JSON.");
    });

    document.getElementById("importFileInput").addEventListener("change", (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const parsed = JSON.parse(String(reader.result));
          if (!Array.isArray(parsed.resources)) throw new Error("Invalid format");
          state = {
            profile: { ...window.SOC_DATA.defaultProfile, ...(parsed.profile || {}) },
            resources: parsed.resources,
            checklist: parsed.checklist || {},
            edgeCompleted: parsed.edgeCompleted || {}
          };
          saveState();
          renderAll();
          showToast("Board imported successfully.");
        } catch (_) {
          showToast("Invalid JSON backup file.");
        }
      };
      reader.readAsText(file);
      e.target.value = "";
    });

    document.getElementById("btnResetData").addEventListener("click", () => {
      if (!confirm("Reset your Growth Board to the default SOC roadmap? Custom cards and notes will be cleared.")) return;
      state = cloneDefaults();
      saveState();
      renderAll();
      showToast("Board reset to defaults.");
    });
  }

  // Boot
  populateStaticSelects();
  initEvents();
  updateQuickLaunchLinks("soc analyst");
  renderAll();
})();

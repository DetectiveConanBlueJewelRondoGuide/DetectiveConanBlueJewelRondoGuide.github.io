/**
 * =============================================================================
 * DETECTIVE CONAN: RONDO OF THE BLUE JEWEL — APPLICATION ENGINE (v32)
 * =============================================================================
 * File        : js/app.js
 * Runtime     : Zero-dependency Vanilla ES2022 (Browser / GitHub Pages / file://)
 * Data Source : window.CONAN_GUIDE_DATA (loaded from js/guide-data.js)
 *
 * MODULE ARCHITECTURE:
 *   [01] State Persistence & Auto-Migration (STORAGE_KEY v32 <- v31..v7)
 *   [02] Lookup Indices, HTML Sanitization (escapeHtml) & Auto-Keyword Sync
 *   [03] Modal, Lightbox, Slide-Over Keyword Drawer & 10-Tab Router
 *   [04] Completion & Affection Math Engine (+26/+40 pts, >= 50 Event CG rule)
 *   [05] Tab Renderers (All 10 Interactive Panels):
 *        - Tab 1  : Walkthrough (nested actions, inline Choice/Writing/Mix/Tool,
 *                   clickable Location pills -> Backgrounds Gallery)
 *        - Tab 2  : Keywords Found Tracker (232/232 with live card hover popover)
 *        - Tab 2B : All Characters Photo Board (77 cast + 17 NPCs)
 *        - Tab 3  : Puzzle Pieces Atlas (24 pieces, 6 missables highlighted)
 *        - Tab 4  : Floorplan Investigation (4 maps synced to v72 compass)
 *        - Tab 5  : Memories & Affection (6 Event CGs & Heart-Up calculator)
 *        - Tab 6  : Conan Exam (50 Qs + manga panels) & 15 Movie Puzzles
 *        - Tab 8  : Backgrounds Gallery (299 Super Full UHD v73 assets)
 *        - Tab 9  : Special Tools Showcase (8 transparent PNG cards + 9 HUD plates)
 *        - Tab 10 : Fun Facts (2009 Crossover ROM Forensics & Shared Engine DNA)
 *   [06] Theme Engine (PremiumLoader + switchThemeWithLoader):
 *        - Locks curtain to starting theme (0 mid-loading dark <-> light flash)
 *        - Calm ~3s human-paced 3-stage progression + silent freeze-swap
 *        - Live 3-point DOM/computed-luminance/localStorage verification
 *        - Smooth 560ms CSS / 580ms JS dissolve upon user OK / Enter confirmation
 *   [07] Hardened Backup Security Engine (v24+ Schema):
 *        - 24 KB strict cap (MAX_SAVE_BYTES = 24576), MAX_JSON_DEPTH = 4
 *        - Recursive prototype-pollution scrubber (__proto__/constructor/prototype)
 *        - Pure-JS FIPS 180-4 SHA-256 tamper seal + timingSafeEqual verification
 *        - Optional WebCrypto AES-256-GCM + PBKDF2-SHA256 (250,000 iterations)
 *        - Strict 10-tab whitelist + atomic state commit with instant rollback
 *   [08] Unified Cinema Players (Opening MP4 + 60 FPS Canvas Prologue + Gestures)
 *   [09] Global Command Palette Search (Ctrl+K) indexing all 10 tabs
 * =============================================================================
 */
(() => {
  "use strict";

  const STORAGE_KEY = "conan_rondo_100_tracker_v32";
  const PREV_KEYS = ["conan_rondo_100_tracker_v31", "conan_rondo_100_tracker_v30", "conan_rondo_100_tracker_v29", "conan_rondo_100_tracker_v28", "conan_rondo_100_tracker_v27", "conan_rondo_100_tracker_v26", "conan_rondo_100_tracker_v25", "conan_rondo_100_tracker_v24", "conan_rondo_100_tracker_v23", "conan_rondo_100_tracker_v22", "conan_rondo_100_tracker_v21", "conan_rondo_100_tracker_v20", "conan_rondo_100_tracker_v19", "conan_rondo_100_tracker_v18", "conan_rondo_100_tracker_v17", "conan_rondo_100_tracker_v16", "conan_rondo_100_tracker_v15", "conan_rondo_100_tracker_v14", "conan_rondo_100_tracker_v13", "conan_rondo_100_tracker_v12", "conan_rondo_100_tracker_v11", "conan_rondo_100_tracker_v10", "conan_rondo_100_tracker_v9", "conan_rondo_100_tracker_v8", "conan_rondo_100_tracker_v7"];
  const DATA = window.CONAN_GUIDE_DATA;
  if (!DATA) return;

  const defaultState = () => ({
    steps: {},
    substeps: {},      // c1_23_0..c6_08_6: true (Interactive Showdown checklist)
    keywords: {},      // k1_01..k6_26: true
    puzzles: {},       // 1..24: true
    heartChoices: {},  // ev1_0..ev6_1: true
    floorplans: {},    // 1..4: true
    flowcharts: {},    // fc1..fc6: true
    exam: {},          // 1..50: true
    movies: {},        // 0..14: true
    activeChapter: "ch1",
    activeTab: "tab-walkthrough",
    activeKwChapter: "ch1",
    activeCharChapter: "ch0",
    spoilerShield: true,
    hideCompleted: false,
    theme: "dark"
  });

  /**
   * [01A] Hydrate persisted user progress from localStorage (v32) with seamless
   * automatic fallback migration from previous guide releases (v29 down to v7).
   */
  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY) || PREV_KEYS.map(k => localStorage.getItem(k)).find(Boolean);
      if (!raw) return defaultState();
      return Object.assign(defaultState(), JSON.parse(raw));
    } catch (e) {
      return defaultState();
    }
  }

  let state = loadState();
  /**
   * [01B] Persist current tracker state atomically to localStorage under STORAGE_KEY.
   */
  function saveState() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch (e) {}
  }

  // ---------- Lookup Tables ----------
  const puzzleById = {};
  DATA.puzzles.forEach(p => { puzzleById[p.id] = p; });

  const floorplanById = {};
  DATA.floorplans.forEach(fp => { floorplanById[fp.id] = fp; });

  const eventById = {};
  const allHeartIds = [];
  DATA.memories.eventCGs.forEach(ev => {
    eventById[ev.id] = ev;
    ev.choices.forEach(c => allHeartIds.push(c.id));
  });

  const kwById = {};
  const allKeywords = [];
  const autoKwSet = new Set();
  Object.keys(DATA.keywords || {}).forEach(chId => {
    DATA.keywords[chId].forEach(kw => {
      kwById[kw.id] = kw;
      allKeywords.push(kw);
      if (kw.auto) autoKwSet.add(kw.id);
    });
  });

  const npcById = {};
  (DATA.npcCharacters || []).forEach(n => { npcById[n.id] = n; });

  /**
   * [02A] XSS-safe HTML entity encoder used for all user-provided strings,
   * search queries, toast messages, and dynamic attribute tooltips.
   */
  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function buildRichDetailHtml(desc, updates, locText) {
    const updArr = Array.isArray(updates) ? updates.filter(Boolean) : [];
    const locBadge = locText
      ? `<div class="lb-detail-loc"><i class="bi bi-geo-alt-fill c-cyan"></i> <span>${escapeHtml(locText)}</span></div>`
      : "";
    const updHtml = updArr.length
      ? `<div class="lb-updates-section">
          <div class="lb-updates-heading"><i class="bi bi-arrow-up-right-circle-fill c-gold"></i> Story Updates (${updArr.length})</div>
          <ol class="lb-updates-list">
            ${updArr.map((u, idx) => `
              <li>
                <span class="lb-upd-badge">Update #${idx + 1}</span>
                <span class="lb-upd-text">${escapeHtml(u)}</span>
              </li>
            `).join("")}
          </ol>
        </div>`
      : "";
    return `
      <div class="lb-detail-stack">
        ${locBadge}
        <div class="lb-desc-block">
          <div class="lb-desc-heading"><i class="bi bi-file-text-fill c-emerald"></i> Description</div>
          <p class="lb-desc-body">${escapeHtml(desc)}</p>
        </div>
        ${updHtml}
      </div>
    `;
  }

  /**
   * [02B] Auto-mark chapter-start default Keywords & Profiles as unlocked whenever
   * their corresponding chapter is active or reached.
   */
  function enforceAutoKeywords() {
    if (!state.keywords) state.keywords = {};
    autoKwSet.forEach(kid => { state.keywords[kid] = true; });
  }
  enforceAutoKeywords();

  const allSteps = [];
  const stepByPuzzleId = {};
  const stepByFloorplanId = {};
  const stepByHeartId = {};
  DATA.chapters.forEach(ch => {
    ch.steps.forEach(st => {
      allSteps.push(st);
      if (st.puzzleId) stepByPuzzleId[st.puzzleId] = { chId: ch.id, stepId: st.id };
      if (st.floorplanId) stepByFloorplanId[st.floorplanId] = { chId: ch.id, stepId: st.id };
      if (st.heartId) stepByHeartId[st.heartId] = { chId: ch.id, stepId: st.id };
    });
  });

  // UI Filter State
  let stepFilter = "ALL";
  let kwCatFilter = "ALL";
  let kwStatusFilter = "ALL";
  let kwSearchQuery = "";
  let charSearchQuery = "";
  let drawerSearchQuery = "";
  let puzzleView = "ALL";
  let puzzleChapterFilter = "ALL";
  let puzzleMissableOnly = false;
  let examSetFilter = "ALL";
  let examSearchQuery = "";

  // ---------- Toast Notifications ----------
  function showToast(msg) {
    const stack = document.getElementById("toast-stack");
    if (!stack) return;
    const el = document.createElement("div");
    el.className = "toast-item";
    el.innerHTML = `<i class="bi bi-check-circle-fill c-emerald"></i> ${msg}`;
    stack.appendChild(el);
    setTimeout(() => {
      el.style.opacity = "0";
      el.style.transform = "translateX(-16px)";
      el.style.transition = "all 0.25s ease";
      setTimeout(() => el.remove(), 260);
    }, 2400);
  }

  // ---------- Custom Modals & Drawer ----------
  function openModal(id) {
    const m = document.getElementById(id);
    if (!m) return;
    m.classList.add("open");
    m.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function closeModal(id) {
    const m = document.getElementById(id);
    if (!m) return;
    m.classList.remove("open");
    m.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  /**
   * [03A] Open full-resolution zoom Lightbox for UHD backgrounds, Choice/Writing/Mix
   * previews, Character cards, Puzzle locations, Floorplans, and Special Tool PNGs.
   */
  function openMediaLightbox(badge, title, imgSrc, chapterLabel, targetText, noteText, isPixelCard = false, isRichHtml = false) {
    document.getElementById("lb-badge").textContent = badge;
    document.getElementById("lb-title").textContent = title;
    const lbImg = document.getElementById("lb-img");
    lbImg.classList.toggle("is-pixel-card", Boolean(isPixelCard));
    lbImg.src = imgSrc;
    document.getElementById("lb-chapter").textContent = chapterLabel;
    document.getElementById("lb-target").textContent = targetText;
    const noteEl = document.getElementById("lb-note");
    if (isRichHtml) {
      noteEl.innerHTML = noteText || "";
    } else {
      noteEl.textContent = noteText || "";
    }
    const fullA = document.getElementById("lb-open-full");
    if (fullA) fullA.href = imgSrc;
    openModal("mediaLightboxModal");
  }

  function openKwDrawer(chId) {
    if (chId && DATA.keywords[chId]) {
      state.activeKwChapter = chId;
      saveState();
    }
    renderKwDrawer();
    document.getElementById("kw-drawer").classList.add("open");
    document.getElementById("kw-drawer").setAttribute("aria-hidden", "false");
    document.getElementById("kw-drawer-backdrop").classList.add("open");
  }

  function closeKwDrawer() {
    document.getElementById("kw-drawer").classList.remove("open");
    document.getElementById("kw-drawer").setAttribute("aria-hidden", "true");
    document.getElementById("kw-drawer-backdrop").classList.remove("open");
  }

  // ---------- Tab Navigation ----------
  /**
   * [03B] Switch active guide tab across all 10 panels, synchronize WAI-ARIA
   * attributes (aria-selected), persist activeTab, and optionally scroll dock.
   */
  function activateTab(tabId, scrollToDock = false) {
    state.activeTab = tabId;
    saveState();
    document.querySelectorAll(".dock-btn").forEach(btn => {
      const isAct = btn.dataset.tab === tabId;
      btn.classList.toggle("active", isAct);
      btn.setAttribute("aria-selected", isAct ? "true" : "false");
    });
    document.querySelectorAll(".tab-panel").forEach(panel => {
      panel.classList.toggle("active", panel.id === tabId);
    });
    observeReveals();
    if (scrollToDock) {
      const dock = document.querySelector(".tab-dock");
      if (dock) dock.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  /**
   * [03C] Deep-link directly to any chapter & step inside the Walkthrough tab,
   * smooth-scroll the target card into view, and trigger a visual pulse highlight.
   */
  function jumpToWalkthrough(chId, stepId) {
    state.activeChapter = chId;
    if (DATA.keywords[chId]) state.activeKwChapter = chId;
    saveState();
    stepFilter = "ALL";
    document.querySelectorAll("[data-step-filter]").forEach(b => {
      b.classList.toggle("active", b.dataset.stepFilter === "ALL");
    });
    closeKwDrawer();
    activateTab("tab-walkthrough");
    renderChapterNav();
    renderWalkthroughChapter();
    updateFAB();
    if (stepId) {
      setTimeout(() => {
        const el = document.querySelector(`[data-step-id="${stepId}"]`);
        if (el) {
          el.scrollIntoView({ behavior: "smooth", block: "center" });
          el.style.boxShadow = "0 0 0 3px #eab308, 0 0 28px rgba(234,179,8,0.45)";
          setTimeout(() => { el.style.boxShadow = ""; }, 2000);
        }
      }, 120);
    }
  }

  // ---------- Progress Math (Affection Points: +26 / +40, >= 50) ----------
  function countEventProgress(ev) {
    const done = ev.choices.filter(c => state.heartChoices[c.id]).length;
    const ptsPer = ev.ptsPerChoice || (ev.choices.length === 2 ? 40 : 26);
    const pts = done * ptsPer;
    return { done, total: ev.choices.length, pts, ptsPer, unlocked: pts >= 50 };
  }

  function countChapterKeywords(chId) {
    const arr = DATA.keywords[chId] || [];
    const done = arr.filter(k => state.keywords[k.id]).length;
    return { done, total: arr.length };
  }

  /**
   * [04] Aggregate real-time 100% completion counters across Walkthrough steps,
   * 232 Keywords, 24 Puzzle Pieces, 6 Event CGs, 50 Exam Qs, and 15 Movie Puzzles.
   */
  function getTotals() {
    const doneSteps = allSteps.filter(s => state.steps[s.id]).length;
    const totalSteps = allSteps.length;
    const doneKws = allKeywords.filter(k => state.keywords[k.id]).length;
    const totalKws = allKeywords.length;
    const donePuzzles = DATA.puzzles.filter(p => state.puzzles[p.id]).length;
    const totalPuzzles = DATA.puzzles.length;
    const doneAff = allHeartIds.filter(id => state.heartChoices[id]).length;
    const totalAff = allHeartIds.length;
    const doneMem = DATA.memories.eventCGs.filter(ev => countEventProgress(ev).unlocked).length;
    const totalMem = DATA.memories.eventCGs.length;
    const doneFp = DATA.floorplans.filter(fp => state.floorplans[fp.id]).length;
    const totalFp = DATA.floorplans.length;
    const doneFc = Object.keys(state.flowcharts).filter(k => state.flowcharts[k]).length;
    const doneExam = DATA.conanExam.filter(q => state.exam[q.id]).length;
    const totalExam = DATA.conanExam.length;
    const doneMovies = (DATA.moviePuzzles || []).filter((_, i) => state.movies[i]).length;
    const totalMovies = (DATA.moviePuzzles || []).length;
    const totalFc = 6;
    return {
      doneSteps, totalSteps, doneKws, totalKws, donePuzzles, totalPuzzles,
      doneAff, totalAff, doneMem, totalMem, doneFp, totalFp, doneFc, totalFc,
      doneExam, totalExam, doneMovies, totalMovies
    };
  }

  function findNextUnfinishedStep() {
    for (const ch of DATA.chapters) {
      for (let i = 0; i < ch.steps.length; i++) {
        if (!state.steps[ch.steps[i].id]) {
          return { ch, step: ch.steps[i], num: i + 1 };
        }
      }
    }
    return null;
  }

  function updateResumeButtons() {
    const nxt = findNextUnfinishedStep();
    const heroLbl = document.getElementById("btn-resume-label");
    const railLbl = document.getElementById("btn-rail-resume-label");
    const heroBtn = document.getElementById("btn-resume-next");
    if (!nxt) {
      if (heroLbl) heroLbl.textContent = "100% Walkthrough Complete!";
      if (railLbl) railLbl.textContent = "All 93 Steps Complete!";
      if (heroBtn) heroBtn.classList.add("is-complete");
    } else {
      const doneAny = Object.keys(state.steps).length > 0;
      const shortCh = nxt.ch.id === "ch0" ? "Prologue" : (nxt.ch.id === "ch6" ? "Final Ch." : (nxt.ch.id === "ch7" ? "Epilogue" : `Ch.${nxt.ch.id.replace("ch", "")}`));
      if (heroLbl) heroLbl.textContent = `${doneAny ? "Resume" : "Start"} ${shortCh} • Step ${nxt.num}`;
      if (railLbl) railLbl.textContent = `Resume ${shortCh} #${nxt.num}`;
      if (heroBtn) heroBtn.classList.remove("is-complete");
    }
  }

  function updateKPIs() {
    const t = getTotals();
    const grandDone = t.doneSteps + t.doneKws + t.donePuzzles + t.doneAff + t.doneFp + t.doneExam + t.doneMovies;
    const grandTotal = t.totalSteps + t.totalKws + t.totalPuzzles + t.totalAff + t.totalFp + t.totalExam + t.totalMovies;
    const grandPct = grandTotal ? Math.round((grandDone / grandTotal) * 100) : 0;

    document.getElementById("nav-overall-pct").textContent = `${grandPct}%`;
    document.getElementById("nav-kw-count").textContent = `${t.doneKws}/${t.totalKws}`;
    document.getElementById("nav-affection-count").textContent = `${t.doneAff}/${t.totalAff}`;

    // Radial SVG progress ring
    const ringPct = document.getElementById("hero-ring-pct");
    const ringFill = document.getElementById("hero-ring-fill");
    if (ringPct) ringPct.textContent = `${grandPct}%`;
    if (ringFill) {
      const circ = 314.16;
      ringFill.style.strokeDashoffset = (circ - (circ * grandPct) / 100).toFixed(2);
    }

    document.getElementById("kpi-steps").textContent = `${t.doneSteps} / ${t.totalSteps}`;
    document.getElementById("kpi-steps-bar").style.width = `${(t.doneSteps / t.totalSteps) * 100}%`;

    document.getElementById("kpi-keywords").textContent = `${t.doneKws} / ${t.totalKws}`;
    document.getElementById("kpi-keywords-bar").style.width = `${(t.doneKws / t.totalKws) * 100}%`;
    document.getElementById("badge-kw-tab").textContent = `${t.doneKws}/${t.totalKws}`;

    document.getElementById("kpi-puzzles").textContent = `${t.donePuzzles} / ${t.totalPuzzles}`;
    document.getElementById("kpi-puzzles-bar").style.width = `${(t.donePuzzles / t.totalPuzzles) * 100}%`;
    document.getElementById("badge-puzzle-tab").textContent = `${t.donePuzzles}/${t.totalPuzzles}`;
    document.getElementById("founded-pieces-count").textContent = `${t.donePuzzles}`;

    document.getElementById("kpi-affection").textContent = `${t.doneAff} / ${t.totalAff}`;
    document.getElementById("kpi-affection-bar").style.width = `${(t.doneAff / t.totalAff) * 100}%`;

    document.getElementById("kpi-memories").textContent = `${t.doneMem} / ${t.totalMem}`;
    document.getElementById("kpi-memories-bar").style.width = `${(t.doneMem / t.totalMem) * 100}%`;
    document.getElementById("badge-memory-tab").textContent = `${t.doneMem}/${t.totalMem}`;

    document.getElementById("kpi-floorplans").textContent = `${t.doneFp} / ${t.totalFp}`;
    document.getElementById("kpi-floorplans-bar").style.width = `${(t.doneFp / t.totalFp) * 100}%`;
    document.getElementById("badge-floorplan-tab").textContent = `${t.doneFp}/${t.totalFp}`;

    document.getElementById("kpi-exam").textContent = `${t.doneExam} / ${t.totalExam}`;
    document.getElementById("kpi-exam-bar").style.width = `${(t.doneExam / t.totalExam) * 100}%`;
    const examBadge = document.getElementById("badge-exam-tab");
    if (examBadge) examBadge.textContent = `${t.doneExam}/${t.totalExam}`;

    const kpiMov = document.getElementById("kpi-movies");
    const kpiMovBar = document.getElementById("kpi-movies-bar");
    if (kpiMov) kpiMov.textContent = `${t.doneMovies} / ${t.totalMovies}`;
    if (kpiMovBar && t.totalMovies) kpiMovBar.style.width = `${(t.doneMovies / t.totalMovies) * 100}%`;

    document.getElementById("sidebar-total-steps").textContent = `${t.doneSteps}/${t.totalSteps}`;
    updateFAB();
    updateResumeButtons();
  }

  function updateFAB() {
    const chKey = DATA.keywords[state.activeChapter] ? state.activeChapter : state.activeKwChapter;
    const kwProg = countChapterKeywords(chKey);
    const labelMap = { ch1: "Ch.1", ch2: "Ch.2", ch3: "Ch.3", ch4: "Ch.4", ch5: "Ch.5", ch6: "Final" };
    const lbl = document.getElementById("fab-kw-label");
    if (lbl) lbl.textContent = `${labelMap[chKey] || "Ch.1"} KWs: ${kwProg.done}/${kwProg.total}`;
  }

  // ---------- Tab 1: Walkthrough ----------
  function renderChapterNav() {
    const navEl = document.getElementById("chapter-nav-list");
    navEl.innerHTML = DATA.chapters.map(ch => {
      const done = ch.steps.filter(s => state.steps[s.id]).length;
      const tot = ch.steps.length;
      const pct = tot ? Math.round((done / tot) * 100) : 0;
      const active = state.activeChapter === ch.id ? "active" : "";
      const kwProg = DATA.keywords[ch.id] ? countChapterKeywords(ch.id) : null;
      const checkIcon = done === tot && tot > 0 ? '<i class="bi bi-check-circle-fill c-emerald"></i>' : "";
      return `
        <button class="chapter-btn ${active}" data-ch-id="${ch.id}" type="button">
          <div class="chapter-btn-top">
            <span class="chapter-btn-code">${ch.code} ${ch.id === "ch0" ? '<i class="bi bi-film c-crimson"></i>' : ""} ${checkIcon}</span>
            <span class="font-mono" style="font-size:0.7rem;">${done}/${tot}</span>
          </div>
          <div class="chapter-btn-title">${ch.title.replace(/^Chapter \d+:\s*|^Final Chapter:\s*|^Prologue:\s*/, "")}</div>
          ${kwProg ? `<div class="chapter-btn-meta font-mono"><span class="c-emerald"><i class="bi bi-key-fill"></i> ${kwProg.done}/${kwProg.total} KWs</span><span><i class="bi bi-puzzle-fill c-crimson"></i> ${ch.puzzles.filter(p => state.puzzles[p]).length}/${ch.puzzles.length}</span></div>` : ""}
          <div class="chapter-mini-bar"><div style="width:${pct}%"></div></div>
        </button>
      `;
    }).join("");

    navEl.querySelectorAll(".chapter-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        state.activeChapter = btn.dataset.chId;
        if (DATA.keywords[btn.dataset.chId]) state.activeKwChapter = btn.dataset.chId;
        saveState();
        renderChapterNav();
        renderWalkthroughChapter();
        updateFAB();
      });
    });
  }

  function stepMatchesFilter(st) {
    if (state.hideCompleted && state.steps[st.id]) return false;
    if (stepFilter === "ALL") return true;
    if (stepFilter === "KEYWORD") return Boolean(st.keywordsUnlocked && st.keywordsUnlocked.length) || st.type === "KEYWORD";
    if (stepFilter === "PUZZLE") return st.type === "PUZZLE" || Boolean(st.puzzleId);
    if (stepFilter === "HEART") return st.type === "HEART" || st.type === "MEMORY" || Boolean(st.heartId);
    if (stepFilter === "FLOORPLAN") return st.type === "FLOORPLAN" || Boolean(st.floorplanId);
    if (stepFilter === "DEDUCTION") return ["CHOICE", "KEYWORD", "REBUTTAL"].includes(st.type);
    return true;
  }

  /**
   * [05A] Render active Walkthrough chapter timeline, hierarchical action trees,
   * inline Choice/Writing/Mix/Special Tool visual boxes, Showdown substeps,
   * and two-way clickable Location pills linked to the Backgrounds Gallery.
   */
  function renderWalkthroughChapter() {
    const ch = DATA.chapters.find(c => c.id === state.activeChapter) || DATA.chapters[0];
    const totals = getTotals();
    const doneCount = ch.steps.filter(s => state.steps[s.id]).length;
    const allDone = doneCount === ch.steps.length;

    const chPuzzlesFound = ch.puzzles.filter(pid => state.puzzles[pid]).length;
    const chKwProg = DATA.keywords[ch.id] ? countChapterKeywords(ch.id) : null;
    const chEv = ch.memories.length ? eventById[ch.memories[0]] : null;
    const chAff = chEv ? countEventProgress(chEv) : null;

    const headEl = document.getElementById("walkthrough-chapter-header");
    headEl.innerHTML = `
      <div class="chapter-dossier-head">
        <div class="ch-head-top">
          <div>
            <div style="display:flex;flex-wrap:wrap;gap:0.45rem;align-items:center;">
              <span class="action-badge badge-FLOORPLAN">${ch.code}</span>
              <span class="loc-pill"><i class="bi bi-person-fill c-gold"></i> ${ch.protagonist}</span>
            </div>
            <h2 class="ch-head-title font-display">${ch.title}</h2>
            <div class="ch-head-sub">${ch.subtitle}</div>
          </div>
          <div style="display:flex;flex-wrap:wrap;gap:0.45rem;">
            ${chKwProg ? `<button class="btn-ghost-emerald" id="btn-open-ch-kws" type="button"><i class="bi bi-key-fill"></i> Chapter Keywords (${chKwProg.done}/${chKwProg.total})</button>` : ""}
            <button class="${allDone ? "btn-ghost-gold" : "btn-primary-jewel"}" id="btn-toggle-ch-done" type="button">
              <i class="bi ${allDone ? "bi-arrow-counterclockwise" : "bi-check2-all"}"></i>
              ${allDone ? "Uncheck Chapter" : "Mark Chapter Complete"}
            </button>
          </div>
        </div>
        <div class="ch-head-counters">
          ${chKwProg ? `<span class="inline-counter-badge cnt-kw"><i class="bi bi-key-fill"></i> Keywords: ${chKwProg.done}/${chKwProg.total} (Total ${totals.doneKws}/${totals.totalKws})</span>` : ""}
          ${ch.puzzles.length ? `<span class="inline-counter-badge cnt-puzzle"><i class="bi bi-puzzle-fill"></i> Puzzles: ${chPuzzlesFound}/${ch.puzzles.length} (Total ${totals.donePuzzles}/24)</span>` : ""}
          ${chAff ? `<span class="inline-counter-badge cnt-heart"><i class="bi bi-heart-fill"></i> Affection: ${chAff.pts}/50 pts (${chAff.done}/${chAff.total} choices)</span>` : ""}
          ${ch.floorplans.length ? `<span class="inline-counter-badge cnt-fp"><i class="bi bi-map-fill"></i> Floorplans: ${ch.floorplans.filter(f => state.floorplans[f]).length}/${ch.floorplans.length}</span>` : ""}
        </div>
      </div>
    `;

    const kwDrawerBtn = document.getElementById("btn-open-ch-kws");
    if (kwDrawerBtn) kwDrawerBtn.addEventListener("click", () => openKwDrawer(ch.id));

    document.getElementById("btn-toggle-ch-done").addEventListener("click", () => {
      const targetVal = !allDone;
      ch.steps.forEach(s => {
        if (targetVal) state.steps[s.id] = true; else delete state.steps[s.id];
        if (s.puzzleId) { if (targetVal) state.puzzles[s.puzzleId] = true; else delete state.puzzles[s.puzzleId]; }
        if (s.heartId) { if (targetVal) state.heartChoices[s.heartId] = true; else delete state.heartChoices[s.heartId]; }
        if (s.floorplanId) { if (targetVal) state.floorplans[s.floorplanId] = true; else delete state.floorplans[s.floorplanId]; }
        if (s.substeps && s.substeps.length) {
          if (!state.substeps) state.substeps = {};
          s.substeps.forEach((_, si) => {
            const sk = `${s.id}_${si}`;
            if (targetVal) state.substeps[sk] = true; else delete state.substeps[sk];
          });
        }
        if (s.flowchart) { if (targetVal) state.flowcharts[s.flowchart.id] = true; else delete state.flowcharts[s.flowchart.id]; }
        (s.keywordsUnlocked || []).forEach(kid => {
          if (targetVal || autoKwSet.has(kid)) state.keywords[kid] = true; else delete state.keywords[kid];
        });
      });
      saveState();
      showToast(targetVal ? `${ch.code} marked 100% complete!` : `${ch.code} unchecked.`);
      refreshAll();
    });

    const listEl = document.getElementById("walkthrough-steps-list");
    const visibleSteps = ch.steps.filter(stepMatchesFilter);

    if (!visibleSteps.length) {
      listEl.innerHTML = `<div class="empty-state-box"><i class="bi bi-check2-circle c-emerald" style="font-size:2.2rem;"></i><p style="margin:0.5rem 0 0;">No steps match this filter in ${ch.code}.</p></div>`;
      return;
    }

    listEl.innerHTML = visibleSteps.map(st => {
      const origNum = ch.steps.indexOf(st) + 1;
      const checked = Boolean(state.steps[st.id]);
      const pObj = st.puzzleId ? puzzleById[st.puzzleId] : null;
      const fpObj = st.floorplanId ? floorplanById[st.floorplanId] : null;
      const evObj = st.eventId ? eventById[st.eventId] : null;

      let prologueVideoHtml = "";
      if (st.hasPrologueVideo && DATA.prologueVideo) {
        const pv = DATA.prologueVideo;
        prologueVideoHtml = `
          <div class="cinema-player-card" id="prologue-cinema-card" tabindex="0">
            <div class="cinema-stage" id="cinema-stage">
              <canvas id="prologue-cinema-canvas" class="cinema-canvas" width="960" height="540"></canvas>
              <div class="cinema-play-overlay" id="cinema-play-overlay" title="Play Prologue Cutscene">
                <div class="cinema-big-play"><i class="bi bi-play-fill"></i></div>
                <div class="font-display fw-bold cinema-ov-title">PLAY PROLOGUE CUTSCENE VIDEO</div>
                <div class="small text-gold">0:36 &bull; English Subtitles &bull; Left 2&times; Click -10s &bull; Right 2&times; Click +10s</div>
              </div>
              <div class="cinema-seek-hud" id="cinema-seek-hud" aria-hidden="true">
                <div class="seek-ripple seek-left" id="cinema-ripple-back"><i class="bi bi-rewind-fill"></i><span>-10s</span></div>
                <div class="seek-ripple seek-right" id="cinema-ripple-fwd"><span>+10s</span><i class="bi bi-fast-forward-fill"></i></div>
              </div>
              <div class="cinema-sub-bar" id="cinema-sub-bar">
                <div class="cinema-speaker" id="cinema-speaker">${pv.scenes[0].speaker}</div>
                <div class="cinema-caption" id="cinema-caption">${pv.scenes[0].caption}</div>
              </div>
            </div>
            <div class="cinema-controls">
              <input type="range" id="cinema-scrubber" class="cinema-scrubber" min="0" max="${pv.durationSec}" step="0.05" value="0" aria-label="Seek prologue timeline">
              <div class="cinema-ctrl-row">
                <div class="cinema-ctrl-group">
                  <button class="btn-cinema-play" id="cinema-btn-play" type="button" title="Play / Pause (Space)"><i class="bi bi-play-fill"></i><span>Play</span></button>
                  <button class="btn-cinema-skip" id="cinema-btn-back10" type="button" title="Rewind 10s (Left 2x Click / &larr;)"><i class="bi bi-arrow-counterclockwise"></i><span>10s</span></button>
                  <button class="btn-cinema-skip" id="cinema-btn-fwd10" type="button" title="Forward 10s (Right 2x Click / &rarr;)"><span>10s</span><i class="bi bi-arrow-clockwise"></i></button>
                  <button class="btn-cinema-icon" id="cinema-btn-replay" type="button" title="Restart from 0:00"><i class="bi bi-skip-start-fill"></i></button>
                  <span class="font-mono small c-cyan cinema-time-readout" id="cinema-time">0:00 / 0:36</span>
                </div>
                <div class="cinema-ctrl-group">
                  <span class="cinema-gesture-hint">Left 2&times;: -10s &bull; Right 2&times;: +10s</span>
                  <button class="btn-cinema-speed font-mono" id="cinema-btn-speed" type="button" title="Playback Speed">1&times;</button>
                  <button class="btn-cinema-icon btn-cinema-fs" id="cinema-btn-fs" type="button" title="Fullscreen (F)"><i class="bi bi-arrows-fullscreen"></i></button>
                </div>
              </div>
            </div>
          </div>
        `;
      }

      const AFT_LABELS = {
        MOVE: "MOVE", TALK: "TALK", SELECT: "SELECT", LOOK: "LOOK", SPOT: "TAP SPOT",
        CHOICE: "CHOICE", PRESENT: "PRESENT", MIX: "KW MIX", PARTNER: "PARTNER",
        HEART: "HEART-UP", PUZZLE: "PUZZLE", FLOORPLAN: "FLOORPLAN",
        WRITING: "WRITE", CG: "EVENT CG", MINIGAME: "MINI-GAME",
    TOOL: "SPECIAL TOOL",
        INFO: "NOTE", STORY: "STORY"
      };

      const branchHtml = st.branchNote
        ? `<div class="branch-note-box"><strong><i class="bi bi-signpost-split-fill"></i> Choice / Branch Note:</strong> ${st.branchNote}</div>`
        : "";

      let subHtml = "";
      if (st.substeps && st.substeps.length) {
        if (!state.substeps) state.substeps = {};
        const subDoneCount = st.substeps.filter((_, i) => state.substeps[`${st.id}_${i}`]).length;
        const allSubDone = subDoneCount === st.substeps.length;
        const subVisMap = st.substepVisuals || {};
        subHtml = `
          <div class="showdown-board">
            <div class="showdown-board-head">
              <span class="font-mono"><i class="bi bi-lightning-charge-fill c-gold"></i> SHOWDOWN SEQUENCE (${subDoneCount} / ${st.substeps.length}) &bull; Complete in Order</span>
              <button class="chip" style="padding:0.15rem 0.6rem;font-size:0.7rem;" data-check-all-sub="${st.id}" type="button">
                <i class="bi bi-check2-all"></i> ${allSubDone ? "Reset Sequence" : "Check All"}
              </button>
            </div>
            <ol class="rebuttal-list">
              ${st.substeps.map((sub, i) => {
                const subKey = `${st.id}_${i}`;
                const sDone = Boolean(state.substeps[subKey]);
                const sv = subVisMap[String(i)];
                const visBtn = sv
                  ? `<button type="button" class="btn-vis-ans" data-vis-img="${sv.img}" data-vis-type="${sv.type}" data-vis-title="${sv.title.replace(/"/g, "&quot;")}" data-vis-note="${(sv.note || "").replace(/"/g, "&quot;")}" title="View Super Full HD Answer Visual"><i class="bi bi-eye-fill"></i> Preview</button>`
                  : "";
                const inlineHwBox = (sv && (sv.type === "WRITING" || sv.type === "CHOICE"))
                  ? `<div class="${sv.type === "WRITING" ? "sub-inline-hw" : "sub-inline-choice"}">
                      <img src="${sv.img}" alt="${sv.title.replace(/"/g, "&quot;")}" class="${sv.type === "WRITING" ? "sub-inline-hw-img" : "sub-inline-choice-img"}" data-vis-img="${sv.img}" data-vis-type="${sv.type === "WRITING" ? "WRITING QUIZ (HANDWRITING)" : "CHOICE PROMPT ANSWER"}" data-vis-title="${sv.title.replace(/"/g, "&quot;")}" data-vis-note="${(sv.note || "").replace(/"/g, "&quot;")}" loading="lazy">
                      <div class="${sv.type === "WRITING" ? "sub-inline-hw-info" : "sub-inline-choice-info"}">
                        <span class="action-badge badge-CHOICE" style="margin-bottom:0.28rem;display:inline-block;">${sv.type === "WRITING" ? "WRITING QUIZ ANSWER" : "CHOICE PICK PREVIEW (FULL HD)"}</span>
                        <div style="font-size:0.84rem;font-weight:700;color:var(--ink-0);margin-bottom:0.2rem;">${sv.title}</div>
                        <div class="small text-muted" style="margin-bottom:0.45rem;">${sv.note || ""}</div>
                        <button type="button" class="${sv.type === "WRITING" ? "btn-ghost-emerald" : "btn-ghost-gold"}" style="padding:0.2rem 0.6rem;font-size:0.73rem;" data-vis-img="${sv.img}" data-vis-type="${sv.type === "WRITING" ? "WRITING QUIZ (HANDWRITING)" : "CHOICE PROMPT ANSWER"}" data-vis-title="${sv.title.replace(/"/g, "&quot;")}" data-vis-note="${(sv.note || "").replace(/"/g, "&quot;")}">
                          <i class="bi bi-zoom-in"></i> ${sv.type === "WRITING" ? "Zoom Writing Pad" : "Zoom Choice Answer"}
                        </button>
                      </div>
                    </div>`
                  : "";
                return `<li class="sub-row-flex ${sDone ? "sub-done" : ""}">
                  <div class="sub-row-top">
                    <span class="sub-num-left">${String(i + 1).padStart(2, "0")}.</span>
                    <div class="sub-text">${sub}</div>
                    <div class="sub-right-tools">
                      ${visBtn}
                      <label class="sub-check-right" title="Mark Showdown Step #${i + 1} complete (in sequence)">
                        <input type="checkbox" class="sub-check" data-wt-substep="${subKey}" data-sub-stepid="${st.id}" data-sub-idx="${i}" ${sDone ? "checked" : ""}>
                      </label>
                    </div>
                  </div>
                  ${inlineHwBox}
                </li>`;
              }).join("")}
            </ol>
          </div>
        `;
      }

      // Inline Keywords Unlocked in this step!
      let inlineKwHtml = "";
      if (st.keywordsUnlocked && st.keywordsUnlocked.length) {
        const stepKws = st.keywordsUnlocked.map(id => kwById[id]).filter(Boolean);
        const stepDone = stepKws.filter(k => state.keywords[k.id]).length;
        inlineKwHtml = `
          <div class="inline-kw-box">
            <div class="inline-kw-head">
              <span><i class="bi bi-key-fill"></i> KEYWORDS UNLOCKED HERE (${stepDone}/${stepKws.length})</span>
              <button class="chip" style="padding:0.15rem 0.55rem;font-size:0.7rem;" data-check-step-kws="${st.id}" type="button">
                <i class="bi bi-check2-all"></i> ${stepDone === stepKws.length ? "Uncheck All" : "Check All"}
              </button>
            </div>
            <div class="inline-kw-chips">
              ${stepKws.map(kw => {
                const isAuto = Boolean(kw.auto);
                const f = isAuto || Boolean(state.keywords[kw.id]);
                return `
                  <label class="kw-inline-pill ${f ? "kw-found" : ""} ${isAuto ? "kw-auto-locked" : ""}" data-kw-hover="${kw.id}" title="${isAuto ? "Auto-Unlocked (Cannot be unchecked) — " : ""}${kw.cat}: ${kw.desc.replace(/"/g, "&quot;")}">
                    <input type="checkbox" data-wt-kw="${kw.id}" ${f ? "checked" : ""} ${isAuto ? "disabled" : ""}>
                    <span class="kw-cat-dot dot-${kw.cat}"></span>
                    <span>${kw.title}</span>
                    ${isAuto ? '<span class="kw-auto-tag"><i class="bi bi-lock-fill"></i> AUTO</span>' : ""}
                  </label>
                `;
              }).join("")}
            </div>
          </div>
        `;
      }

      // Inline Puzzle Piece Tracker + Circled Map
      let puzzleHtml = "";
      if (pObj) {
        const pFound = Boolean(state.puzzles[pObj.id]);
        puzzleHtml = `
          <div class="inline-attach-wrap attach-puzzle">
            <div class="inline-tracker-bar ${pFound ? "bar-checked" : ""}">
              <label class="bar-label">
                <input type="checkbox" class="step-check" data-wt-puzzle="${pObj.id}" ${pFound ? "checked" : ""}>
                <span><i class="bi bi-puzzle-fill c-crimson"></i> ${pFound ? `Puzzle Piece #${pObj.id} Collected! (Unlocked in Atlas)` : `Check when you find Puzzle Piece #${pObj.id}`}</span>
              </label>
              <span class="inline-counter-badge cnt-puzzle">${totals.donePuzzles} / ${totals.totalPuzzles} Found</span>
            </div>
            <div class="inline-media-box">
              <img src="${pObj.img}" alt="Puzzle Piece #${pObj.id}" class="inline-media-thumb" data-zoom-puzzle="${pObj.id}" loading="lazy">
              <div class="inline-media-info">
                <div style="display:flex;gap:0.4rem;flex-wrap:wrap;margin-bottom:0.35rem;">
                  <span class="action-badge badge-MEMORY">PUZZLE PIECE #${pObj.id}</span>
                  ${pObj.missable ? '<span class="action-badge badge-REBUTTAL">MISSABLE</span>' : ""}
                </div>
                <div style="font-size:0.86rem;font-weight:700;color:var(--ink-0);margin-bottom:0.25rem;"><i class="bi bi-bullseye c-crimson"></i> Target: ${pObj.target}</div>
                <div class="small text-muted" style="margin-bottom:0.55rem;">${pObj.note}</div>
                <button class="btn-ghost-gold" style="padding:0.25rem 0.65rem;font-size:0.75rem;" data-zoom-puzzle="${pObj.id}" type="button">
                  <i class="bi bi-zoom-in"></i> Zoom Circled Map
                </button>
              </div>
            </div>
          </div>
        `;
      }

      // Inline Heart-Up Affection Tracker (with +26/+40 points)
      let heartHtml = "";
      if (st.heartId && evObj) {
        const hDone = Boolean(state.heartChoices[st.heartId]);
        const evProg = countEventProgress(evObj);
        heartHtml = `
          <div class="inline-attach-wrap attach-heart">
            <div class="inline-tracker-bar ${hDone ? "bar-checked" : ""}">
              <label class="bar-label">
                <input type="checkbox" class="step-check" data-wt-heart="${st.heartId}" ${hDone ? "checked" : ""}>
                <span><i class="bi bi-heart-fill c-pink"></i> ${hDone ? `Affection Logged (+${evProg.ptsPer} pts)!` : `Check after picking this Heart-Up (+${evProg.ptsPer} pts)`}</span>
              </label>
              <div style="display:flex;flex-wrap:wrap;gap:0.4rem;">
                <span class="inline-counter-badge cnt-heart">${ch.code}: ${evProg.pts}/50 pts (${evProg.done}/${evProg.total})</span>
                <span class="inline-counter-badge">Total: ${totals.doneAff}/${totals.totalAff}</span>
              </div>
            </div>
            ${st.heartVisual ? `
              <div class="inline-media-box box-heart">
                <img src="${st.heartVisual.img}" alt="${st.heartVisual.title.replace(/"/g, "&quot;")}" class="inline-media-thumb" data-vis-img="${st.heartVisual.img}" data-vis-type="AFFECTION CHOICE" data-vis-title="${st.heartVisual.title.replace(/"/g, "&quot;")}" data-vis-note="${st.heartVisual.note.replace(/"/g, "&quot;")}" loading="lazy">
                <div class="inline-media-info">
                  <span class="action-badge badge-HEART" style="margin-bottom:0.3rem;display:inline-block;">♥ AFFECTION ANSWER PREVIEW (SUPER FULL HD)</span>
                  <div style="font-size:0.85rem;font-weight:700;color:var(--ink-0);margin-bottom:0.25rem;">${st.heartVisual.title}</div>
                  <div class="small text-gold" style="margin-bottom:0.5rem;"><i class="bi bi-exclamation-triangle-fill"></i> ${st.heartVisual.note}</div>
                  <button class="btn-ghost-gold" style="padding:0.22rem 0.65rem;font-size:0.74rem;" data-vis-img="${st.heartVisual.img}" data-vis-type="AFFECTION CHOICE" data-vis-title="${st.heartVisual.title.replace(/"/g, "&quot;")}" data-vis-note="${st.heartVisual.note.replace(/"/g, "&quot;")}" type="button">
                    <i class="bi bi-zoom-in"></i> Zoom Answer Preview
                  </button>
                </div>
              </div>
            ` : ""}
          </div>
        `;
      }

      // Inline Floorplan Tracker
      let floorplanHtml = "";
      if (fpObj) {
        const fpDone = Boolean(state.floorplans[fpObj.id]);
        floorplanHtml = `
          <div class="inline-attach-wrap attach-fp">
            <div class="inline-tracker-bar ${fpDone ? "bar-checked" : ""}">
              <label class="bar-label">
                <input type="checkbox" class="step-check" data-wt-fp="${fpObj.id}" ${fpDone ? "checked" : ""}>
                <span><i class="bi bi-map-fill c-cyan"></i> ${fpDone ? `Floorplan #${fpObj.id} Solved! (Unlocked in Floorplans Tab)` : `Check after solving Floorplan #${fpObj.id}`}</span>
              </label>
              <span class="inline-counter-badge cnt-fp">${totals.doneFp} / ${totals.totalFp} Solved</span>
            </div>
            <div class="inline-media-box box-fp">
              <img src="${fpObj.img}" alt="${fpObj.title}" class="inline-media-thumb" data-zoom-fp="${fpObj.id}" loading="lazy">
              <div class="inline-media-info">
                <span class="action-badge badge-FLOORPLAN" style="margin-bottom:0.35rem;display:inline-block;">FLOORPLAN #${fpObj.id} (A–E MARKERS)</span>
                <div style="font-size:0.86rem;font-weight:700;color:var(--ink-0);margin-bottom:0.25rem;">${fpObj.answer}</div>
                <div class="small text-muted" style="margin-bottom:0.55rem;">${fpObj.explanation}</div>
                <button class="btn-ghost-cyan" style="padding:0.25rem 0.65rem;font-size:0.75rem;" data-zoom-fp="${fpObj.id}" type="button">
                  <i class="bi bi-zoom-in"></i> Zoom Floorplan
                </button>
              </div>
            </div>
          </div>
        `;
      }

      // Inline Event CG Preview Box
      let wtEventCgHtml = "";
      if (st.unlockEventId && eventById[st.unlockEventId]) {
        const uEv = eventById[st.unlockEventId];
        const uProg = countEventProgress(uEv);
        wtEventCgHtml = `
          <div class="inline-attach-wrap attach-cg">
            <div class="wt-event-cg-box ${uProg.unlocked ? "cg-unlocked" : ""}">
              <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:0.5rem;margin-bottom:0.55rem;">
                <span class="small fw-bold ${uProg.unlocked ? "c-emerald" : "c-gold"}">
                  <i class="bi ${uProg.unlocked ? "bi-unlock-fill" : "bi-lock-fill"}"></i>
                  ${uEv.title} (${uProg.unlocked ? "UNLOCKED! Click CG to zoom" : `Locked — ${uProg.pts}/50 pts (${uProg.done}/${uEv.requiredCount} Heart-Up choices)`})
                </span>
                <span class="inline-counter-badge cnt-heart">Event CGs: ${totals.doneMem} / ${totals.totalMem}</span>
              </div>
              <div class="event-cg-wrap lock-stage ${uProg.unlocked ? "cg-unlocked" : "is-locked-card"}" style="max-width:420px;margin:0;" ${uProg.unlocked ? `data-wt-zoom-evcg="${uEv.id}"` : ""}>
                <img src="${uEv.img}" alt="${uEv.title}" class="event-cg-img lock-blur-target" loading="lazy">
                ${uProg.unlocked
                  ? `<span class="zoom-hint-pill"><i class="bi bi-arrows-fullscreen"></i> Zoom CG</span>`
                  : `<div class="lock-overlay">
                      <div class="lock-icon-circle" style="width:40px;height:40px;font-size:1rem;"><i class="bi bi-lock-fill"></i></div>
                      <div class="fw-bold small" style="color:var(--ink-0);">Event CG Locked (${uProg.pts}/50 pts)</div>
                      <div style="font-size:0.75rem;color:var(--ink-2);">Check off at least ${uEv.requiredCount} Heart-Up choices in Chapter ${uEv.chapter} to unlock!</div>
                    </div>`}
              </div>
            </div>
          </div>
        `;
      }

      // Recursively render indented action tree (MOVE -> TALK -> SELECT, LOOK -> PUZZLE/SPOT -> CHOICE)
      // and attach Puzzle / Floorplan / Heart-Up / Event CG widgets directly beneath their exact node!
      // Inline Mini-Game HD HD Preview Box (if step has minigameImg)
      let minigameHtml = "";
      if (st.minigameImg) {
        minigameHtml = `
          <div class="inline-attach-wrap attach-minigame">
            <div class="inline-media-box box-mg">
              <img src="${st.minigameImg}" alt="${(st.minigameCaption || "Mini-Game Preview").replace(/"/g, "&quot;")}" class="inline-media-thumb" data-vis-img="${st.minigameImg}" data-vis-type="MINI-GAME PREVIEW (SUPER FULL HD)" data-vis-title="${(st.minigameCaption || "Mini-Game Preview").replace(/"/g, "&quot;")}" data-vis-note="Super Full HD Controls, Rules & Reward Preview." loading="lazy">
              <div class="inline-media-info">
                <span class="action-badge badge-MINIGAME" style="margin-bottom:0.35rem;display:inline-block;">MINI-GAME PREVIEW (SUPER FULL HD)</span>
                <div style="font-size:0.86rem;font-weight:700;color:var(--ink-0);margin-bottom:0.45rem;">${st.minigameCaption || "Mini-Game Preview"}</div>
                <button class="btn-ghost-gold" style="padding:0.25rem 0.65rem;font-size:0.75rem;" data-vis-img="${st.minigameImg}" data-vis-type="MINI-GAME PREVIEW (SUPER FULL HD)" data-vis-title="${(st.minigameCaption || "Mini-Game Preview").replace(/"/g, "&quot;")}" data-vis-note="Super Full HD Controls, Rules & Reward Preview." type="button">
                  <i class="bi bi-zoom-in"></i> Zoom Mini-Game Preview
                </button>
              </div>
            </div>
          </div>
        `;
      }

      let placedPuzzle = false, placedHeart = false, placedFp = false, placedCg = false, placedMg = false;
      const renderActionTree = (nodes, depth = 0) => {
        if (!nodes || !nodes.length) return "";
        const ulCls = depth === 0 ? "action-flow-list" : `action-tree-branch depth-${Math.min(depth, 3)}`;
        return `<ul class="${ulCls}">${nodes.map(a => {
          let attach = "";
          if (a.tag === "PUZZLE" && puzzleHtml && !placedPuzzle) { attach = puzzleHtml; placedPuzzle = true; }
          else if (a.tag === "HEART" && heartHtml && !placedHeart) { attach = heartHtml; placedHeart = true; }
          else if (a.tag === "FLOORPLAN" && floorplanHtml && !placedFp) { attach = floorplanHtml; placedFp = true; }
          else if (a.tag === "CG" && wtEventCgHtml && !placedCg) { attach = wtEventCgHtml; placedCg = true; }
          else if (a.tag === "MINIGAME" && minigameHtml && !placedMg) { attach = minigameHtml; placedMg = true; }

          // Inline Deduction Visual Attachment (Keyword Mix & Writing Quiz show direct thumbnail; Choice & Present show right-side Preview button!)
          let visBtnHtml = "";
          if (a.visual) {
            const vt = a.visual.title.replace(/"/g, "&quot;");
            const vn = (a.visual.note || "").replace(/"/g, "&quot;");
            if (a.visual.type === "MIX" || a.visual.type === "WRITING" || a.visual.type === "CHOICE") {
              const isMix = a.visual.type === "MIX";
              const isWr  = a.visual.type === "WRITING";
              const typeLbl = isMix ? "KEYWORD MIX" : (isWr ? "WRITING QUIZ" : "CHOICE PROMPT ANSWER");
              const badgeTxt = isMix ? "KEYWORD MIX SOLUTION (SUPER FULL HD)" : (isWr ? "WRITING QUIZ SOLUTION (SUPER FULL HD)" : "CHOICE PICK PREVIEW (SUPER FULL HD)");
              attach += `
                <div class="inline-attach-wrap attach-deduction">
                  <div class="inline-media-box ${isMix || isWr ? "box-ded" : "box-choice"}">
                    <img src="${a.visual.img}" alt="${vt}" class="inline-media-thumb" data-vis-img="${a.visual.img}" data-vis-type="${typeLbl}" data-vis-title="${vt}" data-vis-note="${vn}" loading="lazy">
                    <div class="inline-media-info">
                      <span class="action-badge ${isMix ? "badge-KEYWORD" : "badge-CHOICE"}" style="margin-bottom:0.3rem;display:inline-block;">${badgeTxt}</span>
                      <div style="font-size:0.86rem;font-weight:700;color:var(--ink-0);margin-bottom:0.25rem;">${a.visual.title}</div>
                      <div class="small text-muted" style="margin-bottom:0.5rem;">${a.visual.note || ""}</div>
                      <button class="${isMix || isWr ? "btn-ghost-emerald" : "btn-ghost-gold"}" style="padding:0.22rem 0.65rem;font-size:0.74rem;" data-vis-img="${a.visual.img}" data-vis-type="${typeLbl}" data-vis-title="${vt}" data-vis-note="${vn}" type="button">
                        <i class="bi bi-zoom-in"></i> ${isMix || isWr ? "Zoom Solution" : "Zoom Choice Answer"}
                      </button>
                    </div>
                  </div>
                </div>
              `;
            } else {
              visBtnHtml = `<button type="button" class="btn-vis-ans" data-vis-img="${a.visual.img}" data-vis-type="PRESENT KEYWORD" data-vis-title="${vt}" data-vis-note="${vn}" title="View Super Full HD Answer Preview"><i class="bi bi-eye-fill"></i> Answer</button>`;
            }
          }
          if (a.toolId) {
            const tName = (a.toolName || "").replace(/"/g, "&quot;");
            const tPlate = (a.toolPlate || "").replace(/"/g, "&quot;");
            attach += `
              <div class="inline-attach-wrap attach-tool">
                <div class="inline-tool-box">
                  <div class="inline-tool-media">
                    <img src="${a.toolPlateImg}" alt="${tPlate}" class="inline-tool-plate" data-vis-img="${a.toolPlateImg}" data-vis-type="HUD COMMAND ICON" data-vis-title="HUD Button: ${tPlate} (${tName})" data-vis-note="Bottom-right 'Other' (?) command button transforms into '${tPlate}'." loading="lazy">
                    <i class="bi bi-arrow-right-short inline-tool-arrow"></i>
                    <img src="${a.toolCardImg}" alt="${tName}" class="inline-tool-card" data-vis-img="${a.toolCardImg}" data-vis-type="SPECIAL TOOL CARD" data-vis-title="${tName} — HUD: ${tPlate}" data-vis-note="Official in-game Special Tool popup card." loading="lazy">
                  </div>
                  <div class="inline-tool-info">
                    <span class="action-badge badge-CHOICE" style="margin-bottom:0.26rem;display:inline-block;">OTHER &rarr; ${tPlate}</span>
                    <div style="font-size:0.88rem;font-weight:700;color:var(--ink-0);margin-bottom:0.35rem;">${a.toolName}</div>
                    <button type="button" class="btn-jump-tool" data-jump-tool="${a.toolId}">
                      <i class="bi bi-tools"></i> Open ${a.toolName} in Special Tools Tab
                    </button>
                  </div>
                </div>
              </div>
            `;
          }

          // IGN-Style Right-Side Keyword Checkboxes synced 2-way with Keywords Unlocked Here!
          let ignKwHtml = "";
          if (a.inlineKws && a.inlineKws.length) {
            const kObjs = a.inlineKws.map(id => kwById[id]).filter(Boolean);
            const allAuto = kObjs.length > 0 && kObjs.every(k => k.auto);
            if (allAuto && kObjs.length > 2) {
              ignKwHtml = `<label class="ign-kw-pill kw-found kw-auto-locked" title="Auto-Unlocked at Chapter Start (Cannot be unchecked)"><input type="checkbox" checked disabled><span><i class="bi bi-lock-fill"></i> Auto (${kObjs.length}/${kObjs.length})</span></label>`;
            } else {
              ignKwHtml = kObjs.map(kw => {
                const isAuto = Boolean(kw.auto);
                const f = isAuto || Boolean(state.keywords[kw.id]);
                return `<label class="ign-kw-pill ${f ? "kw-found" : ""} ${isAuto ? "kw-auto-locked" : ""}" data-kw-hover="${kw.id}" title="${isAuto ? "Auto-Unlocked — " : "Check off when unlocked/updated: "}${kw.title}">
                  <input type="checkbox" data-wt-kw="${kw.id}" ${f ? "checked" : ""} ${isAuto ? "disabled" : ""}>
                  <span class="kw-cat-dot dot-${kw.cat}"></span>
                  <span>${kw.title}</span>
                </label>`;
              }).join("");
            }
          }

          const rightTools = (visBtnHtml || ignKwHtml) ? `<div class="aft-right-tools">${visBtnHtml}${ignKwHtml}</div>` : "";
          const childrenHtml = (a.children && a.children.length) ? renderActionTree(a.children, depth + 1) : "";
          const hasSub = Boolean(attach || childrenHtml);
          return `
            <li class="action-flow-node tag-${a.tag} ${hasSub ? "has-sub-tree" : ""} ${attach ? "has-inline-attach" : ""}">
              <div class="action-flow-item depth-item-${Math.min(depth, 3)}">
                <span class="aft-pill aft-${a.tag}">${AFT_LABELS[a.tag] || a.tag}</span>
                <span class="aft-text">${a.text}</span>
                ${rightTools}
              </div>
              ${attach}
              ${childrenHtml}
            </li>`;
        }).join("")}</ul>`;
      };
      const actionsHtml = (st.actions && st.actions.length) ? renderActionTree(st.actions, 0) : "";

      const trailingPuzzleHtml = placedPuzzle ? "" : puzzleHtml;
      const trailingHeartHtml = placedHeart ? "" : heartHtml;
      const trailingFpHtml = placedFp ? "" : floorplanHtml;
      const trailingCgHtml = placedCg ? "" : wtEventCgHtml;

      // Full Case Flowchart Complete Reveal Card
      let flowchartHtml = "";
      if (st.flowchart) {
        const fc = st.flowchart;
        const fcDone = Boolean(state.flowcharts[fc.id]);
        flowchartHtml = `
          <div class="flowchart-reveal-card ${fcDone ? "fc-unlocked" : ""}">
            <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:0.55rem;margin-bottom:0.65rem;">
              <label class="bar-label text-gold">
                <input type="checkbox" class="step-check" data-wt-fc="${fc.id}" ${fcDone ? "checked" : ""}>
                <span><i class="bi bi-diagram-3-fill"></i> ${fc.title} &mdash; ${fcDone ? "Unlocked! Click to Zoom" : "Check after Showdown to reveal Full Flowchart"}</span>
              </label>
              <span class="inline-counter-badge cnt-fc">Flowcharts: ${totals.doneFc} / 6</span>
            </div>
            <div class="lock-stage ${fcDone ? "" : "is-locked-card"}">
              <img src="${fc.img}" alt="${fc.title}" class="flowchart-hd-img lock-blur-target" ${fcDone ? `data-zoom-fc="${fc.id}"` : ""} loading="lazy">
              ${fcDone ? "" : `
                <div class="lock-overlay">
                  <div class="lock-icon-circle"><i class="bi bi-lock-fill"></i></div>
                  <div class="fw-bold small" style="color:var(--ink-0);">Full Case Flowchart Locked</div>
                  <div style="font-size:0.78rem;color:var(--ink-2);max-width:440px;">Check the box above once you finish the Showdown to reveal the full in-game relationship board.</div>
                </div>
              `}
            </div>
          </div>
        `;
      }

      return `
        <article class="step-card type-${st.type} ${checked ? "is-done" : ""} reveal-on-scroll" data-step-id="${st.id}">
          <div class="step-row">
            <input type="checkbox" class="step-check" data-check-step="${st.id}" ${checked ? "checked" : ""} aria-label="Mark step ${origNum} complete">
            <div class="step-body">
              <div class="step-meta">
                <span class="font-mono small text-gold fw-bold">STEP ${String(origNum).padStart(2, "0")}</span>
                <span class="action-badge badge-${st.type}">${st.type}</span>
                ${(st.bgLinks && st.bgLinks.length)
                  ? `<span class="loc-links-wrap">${st.bgLinks.map((bl, bi) => `${bi > 0 ? `<span class="loc-link-sep">&rarr;</span>` : ""}<button type="button" class="loc-link-pill" data-jump-bg="${bl.bgId}" data-jump-bg-ch="${bl.ch}" title="View '${bl.bgName}' in Backgrounds Gallery"><i class="bi bi-geo-alt-fill"></i> ${bl.label}</button>`).join("")}</span>`
                  : `<span class="loc-pill"><i class="bi bi-geo-alt-fill c-cyan"></i> ${st.loc}</span>`
                }
              </div>
              <div class="step-action-text">${st.action}</div>
              ${actionsHtml}
              ${st.detail ? `<p class="step-detail"><i class="bi bi-info-circle-fill c-blue"></i> ${st.detail}</p>` : ""}
              ${prologueVideoHtml}
              ${branchHtml}
              ${subHtml}
              ${inlineKwHtml}
              ${trailingPuzzleHtml}
              ${trailingHeartHtml}
              ${trailingFpHtml}
              ${trailingCgHtml}
              ${flowchartHtml}
            </div>
          </div>
        </article>
      `;
    }).join("");

    // Bind Clickable Walkthrough Location Pills -> Backgrounds Gallery & Special Tool Buttons -> Special Tools Tab
    listEl.querySelectorAll("[data-jump-bg]").forEach(btn => {
      btn.addEventListener("click", () => jumpToBackground(btn.dataset.jumpBg, btn.dataset.jumpBgCh || "ALL"));
    });
    listEl.querySelectorAll("[data-jump-tool]").forEach(btn => {
      btn.addEventListener("click", () => jumpToSpecialTool(btn.dataset.jumpTool));
    });

        // Bind Step checkboxes
    listEl.querySelectorAll("[data-check-step]").forEach(cb => {
      cb.addEventListener("change", () => {
        const sid = cb.dataset.checkStep;
        if (cb.checked) state.steps[sid] = true; else delete state.steps[sid];
        saveState();
        refreshAll();
      });
    });

    // Bind Interactive Showdown Substep checkboxes (Strict Sequential Order + Animated Status Modal!)
    listEl.querySelectorAll("[data-wt-substep]").forEach(cb => {
      cb.addEventListener("change", () => {
        if (!state.substeps) state.substeps = {};
        const key = cb.dataset.wtSubstep;
        const stId = cb.dataset.subStepid;
        const idx = Number(cb.dataset.subIdx);
        const stObj = ch.steps.find(s => s.id === stId);
        const totalSub = stObj && stObj.substeps ? stObj.substeps.length : 0;

        if (cb.checked) {
          // Verify all previous steps 0..idx-1 are completed first!
          let firstMissing = -1;
          for (let j = 0; j < idx; j++) {
            if (!state.substeps[`${stId}_${j}`]) {
              firstMissing = j;
              break;
            }
          }
          if (firstMissing !== -1) {
            cb.checked = false;
            const missNum = firstMissing + 1;
            const doneNow = stObj ? stObj.substeps.filter((_, k) => state.substeps[`${stId}_${k}`]).length : 0;
            showUploadStatusModal(
              false,
              `SHOWDOWN ORDER • ${ch.code.toUpperCase()}`,
              `Step ${missNum} Not Completed Yet!`,
              `You haven't completed Step ${missNum} of the ${ch.code} Showdown yet. Please complete Step ${missNum} in sequence before checking off Step ${idx + 1}.`,
              [
                { val: `${doneNow}/${totalSub}`, lbl: "Completed" },
                { val: `Step ${missNum}`, lbl: "Next Required" },
                { val: ch.code, lbl: "Chapter" }
              ],
              `<i class="bi bi-list-ol"></i> Got It — Complete Step ${missNum}`
            );
            return;
          }
          state.substeps[key] = true;
        } else {
          // Unchecking step idx also clears any later steps > idx & re-locks chapter Flowchart so sequence stays valid
          for (let k = idx; k < totalSub; k++) {
            delete state.substeps[`${stId}_${k}`];
          }
          ch.steps.forEach(s => { if (s.flowchart) delete state.flowcharts[s.flowchart.id]; });
        }
        saveState();
        renderWalkthroughChapter();
      });
    });
    listEl.querySelectorAll("[data-check-all-sub]").forEach(btn => {
      btn.addEventListener("click", () => {
        if (!state.substeps) state.substeps = {};
        const stObj = ch.steps.find(s => s.id === btn.dataset.checkAllSub);
        if (!stObj || !stObj.substeps) return;
        const allDone = stObj.substeps.every((_, i) => state.substeps[`${stObj.id}_${i}`]);
        stObj.substeps.forEach((_, i) => {
          const k = `${stObj.id}_${i}`;
          if (allDone) delete state.substeps[k]; else state.substeps[k] = true;
        });
        if (allDone) {
          ch.steps.forEach(s => { if (s.flowchart) delete state.flowcharts[s.flowchart.id]; });
        }
        saveState();
        refreshAll();
      });
    });

    // Bind Inline Keywords checkboxes (both IGN-style action checkboxes & Keywords Unlocked Here pills!)
    listEl.querySelectorAll("[data-wt-kw]").forEach(cb => {
      cb.addEventListener("change", () => {
        const kid = cb.dataset.wtKw;
        if (autoKwSet.has(kid)) {
          cb.checked = true;
          return;
        }
        if (cb.checked) {
          state.keywords[kid] = true;
          showToast(`Keyword Found: ${kwById[kid].title}`);
        } else {
          delete state.keywords[kid];
        }
        saveState();
        refreshAll();
      });
    });

    // Bind Deduction / Choice / Affection / Mini-Game Answer Preview Lightboxes
    listEl.querySelectorAll("[data-vis-img]").forEach(el => {
      el.addEventListener("click", () => {
        openMediaLightbox(
          el.dataset.visType || "ANSWER PREVIEW",
          el.dataset.visTitle || "Super Full HD Answer Preview",
          el.dataset.visImg,
          `${ch.code} • Super Full HD`,
          el.dataset.visTitle || "",
          el.dataset.visNote || ""
        );
      });
    });

    listEl.querySelectorAll("[data-check-step-kws]").forEach(btn => {
      btn.addEventListener("click", () => {
        const stObj = ch.steps.find(s => s.id === btn.dataset.checkStepKws);
        if (!stObj || !stObj.keywordsUnlocked) return;
        const manualIds = stObj.keywordsUnlocked.filter(id => !autoKwSet.has(id));
        if (!manualIds.length) { showToast("All keywords in this step are Auto-Unlocked!"); return; }
        const allChecked = manualIds.every(id => state.keywords[id]);
        manualIds.forEach(id => {
          if (allChecked) delete state.keywords[id]; else state.keywords[id] = true;
        });
        enforceAutoKeywords();
        saveState();
        showToast(allChecked ? "Unchecked manual step keywords (Auto-Unlocked stay locked)." : `Checked ${manualIds.length} keywords!`);
        refreshAll();
      });
    });

    // Bind Puzzles, Hearts, Floorplans, Flowcharts
    listEl.querySelectorAll("[data-wt-puzzle]").forEach(cb => {
      cb.addEventListener("change", () => {
        const pid = Number(cb.dataset.wtPuzzle);
        if (cb.checked) { state.puzzles[pid] = true; showToast(`Puzzle Piece #${pid} unlocked in Atlas!`); }
        else delete state.puzzles[pid];
        saveState(); refreshAll();
      });
    });

    listEl.querySelectorAll("[data-wt-heart]").forEach(cb => {
      cb.addEventListener("change", () => {
        const hid = cb.dataset.wtHeart;
        if (cb.checked) { state.heartChoices[hid] = true; showToast("Heart-Up Affection logged!"); }
        else delete state.heartChoices[hid];
        saveState(); refreshAll();
      });
    });

    listEl.querySelectorAll("[data-wt-fp]").forEach(cb => {
      cb.addEventListener("change", () => {
        const fid = Number(cb.dataset.wtFp);
        if (cb.checked) { state.floorplans[fid] = true; showToast(`Floorplan #${fid} unlocked!`); }
        else delete state.floorplans[fid];
        saveState(); refreshAll();
      });
    });

    listEl.querySelectorAll("[data-wt-fc]").forEach(cb => {
      cb.addEventListener("change", () => {
        const fcid = cb.dataset.wtFc;
        if (cb.checked) {
          if (!state.substeps) state.substeps = {};
          const showdownSteps = ch.steps.filter(s => s.substeps && s.substeps.length);
          let totalSub = 0;
          let doneSub = 0;
          let firstMissingStep = null;
          showdownSteps.forEach((sObj, sIdx) => {
            sObj.substeps.forEach((_, i) => {
              totalSub++;
              if (state.substeps[`${sObj.id}_${i}`]) {
                doneSub++;
              } else if (!firstMissingStep) {
                firstMissingStep = {
                  seqNum: sIdx + 1,
                  multiSeq: showdownSteps.length > 1,
                  stepNum: i + 1
                };
              }
            });
          });
          if (firstMissingStep) {
            cb.checked = false;
            const nextShort = firstMissingStep.multiSeq
              ? `Showdown #${firstMissingStep.seqNum} • Step ${firstMissingStep.stepNum}`
              : `Step ${firstMissingStep.stepNum}`;
            const nextDesc = firstMissingStep.multiSeq
              ? `Showdown #${firstMissingStep.seqNum} Step ${firstMissingStep.stepNum}`
              : `Step ${firstMissingStep.stepNum}`;
            showUploadStatusModal(
              false,
              `FLOWCHART LOCKED • ${ch.code.toUpperCase()}`,
              `Showdown Sequence Not Completed Yet!`,
              `You haven't completed all Showdown Sequence steps in ${ch.code} yet (${doneSub}/${totalSub} completed — ${nextDesc} is still unfinished). Please finish the Showdown Sequence first to unlock the Full Case Flowchart!`,
              [
                { val: `${doneSub}/${totalSub}`, lbl: "Showdown Done" },
                { val: nextShort, lbl: "Next Required" },
                { val: ch.code, lbl: "Chapter" }
              ],
              `<i class="bi bi-lightning-charge-fill"></i> Got It — Finish Showdown`
            );
            return;
          }
          state.flowcharts[fcid] = true;
          showToast("Full Case Flowchart unlocked!");
        } else {
          delete state.flowcharts[fcid];
        }
        saveState();
        refreshAll();
      });
    });

    // Zoom handlers
    listEl.querySelectorAll("[data-zoom-puzzle]").forEach(el => {
      el.addEventListener("click", () => {
        const p = puzzleById[Number(el.dataset.zoomPuzzle)];
        openMediaLightbox(`PUZZLE PIECE #${p.id}`, p.location, p.img, p.chapterName, `Tap Target: ${p.target}`, p.note);
      });
    });
    listEl.querySelectorAll("[data-zoom-fp]").forEach(el => {
      el.addEventListener("click", () => {
        const fp = floorplanById[Number(el.dataset.zoomFp)];
        openMediaLightbox(`FLOORPLAN #${fp.id}`, fp.title, fp.img, fp.chapterName, fp.answer, fp.explanation);
      });
    });
    listEl.querySelectorAll("[data-wt-zoom-evcg]").forEach(el => {
      el.addEventListener("click", () => {
        const ev = eventById[el.dataset.wtZoomEvcg];
        if (ev) openMediaLightbox("EVENT CG MEMORY", ev.title, ev.img, `Chapter ${ev.chapter} • ${ev.pair}`, ev.cgDesc, ev.note);
      });
    });
    listEl.querySelectorAll("[data-zoom-fc]").forEach(el => {
      el.addEventListener("click", () => {
        const stObj = allSteps.find(s => s.flowchart && s.flowchart.id === el.dataset.zoomFc);
        if (stObj) {
          const fc = stObj.flowchart;
          openMediaLightbox("FULL FLOWCHART", fc.title, fc.img, ch.title, "Complete In-Game Case Relationship Board", "Click Open Native Resolution to inspect every character card, arrow, and deduction link up close.");
        }
      });
    });

    initPrologueCinemaIfPresent();
    observeReveals();
  }

  // ---------- Tab 2: Keywords Found Tracker (232 Keywords) ----------
  /**
   * [05B] Render the 232-Keyword Casebook tracker with chapter/category filters,
   * real-time search, progressive update timelines, and Walkthrough step jumps.
   */
  function renderKeywordsTab() {
    const strip = document.getElementById("kw-chapter-strip");
    const chIds = ["ch1", "ch2", "ch3", "ch4", "ch5", "ch6"];
    const chShort = { ch1: "CH. 1", ch2: "CH. 2", ch3: "CH. 3", ch4: "CH. 4", ch5: "CH. 5", ch6: "FINAL CH." };

    strip.innerHTML = chIds.map(cid => {
      const p = countChapterKeywords(cid);
      const pct = p.total ? Math.round((p.done / p.total) * 100) : 0;
      const act = state.activeKwChapter === cid ? "active" : "";
      return `
        <button class="kw-ch-pill-card ${act}" data-kw-ch-select="${cid}" type="button">
          <div class="kw-ch-top">
            <span>${chShort[cid]}</span>
            <span>${pct}%</span>
          </div>
          <div class="kw-ch-count">${p.done} / ${p.total}</div>
          <div class="kpi-track"><div class="bg-emerald" style="width:${pct}%"></div></div>
        </button>
      `;
    }).join("");

    strip.querySelectorAll("[data-kw-ch-select]").forEach(btn => {
      btn.addEventListener("click", () => {
        state.activeKwChapter = btn.dataset.kwChSelect;
        saveState();
        renderKeywordsTab();
        updateFAB();
      });
    });

    const curArr = DATA.keywords[state.activeKwChapter] || [];
    const q = kwSearchQuery.trim().toLowerCase();
    const filtered = curArr.filter(kw => {
      if (kwCatFilter !== "ALL" && kw.cat !== kwCatFilter) return false;
      const found = Boolean(state.keywords[kw.id]);
      if (kwStatusFilter === "FOUND" && !found) return false;
      if (kwStatusFilter === "MISSING" && found) return false;
      if (q && !`${kw.title} ${kw.desc} ${kw.updates.join(" ")} ${kw.loc} ${kw.cat}`.toLowerCase().includes(q)) return false;
      return true;
    });

    const grid = document.getElementById("kw-cards-grid");
    if (!filtered.length) {
      grid.innerHTML = `<div class="empty-state-box"><i class="bi bi-key c-emerald" style="font-size:2rem;"></i><p style="margin:0.5rem 0 0;">No keywords match this filter in ${chShort[state.activeKwChapter]}.</p></div>`;
      return;
    }

    grid.innerHTML = filtered.map((kw, i) => {
      const found = Boolean(state.keywords[kw.id]);
      const catBadgeCls = kw.cat === "PERSON" ? "badge-TALK" : (kw.cat === "QUOTE" ? "badge-CHOICE" : "badge-KEYWORD");
      const updatesHtml = kw.updates.length
        ? `<div class="kw-updates-box">
            <div class="kw-upd-head"><i class="bi bi-arrow-up-right-circle-fill c-gold"></i> ${kw.updates.length} Story Update${kw.updates.length > 1 ? "s" : ""}</div>
            <ul class="kw-upd-list">
              ${kw.updates.map((u, ui) => `<li><span class="kw-upd-num">#${ui + 1}</span><span>${escapeHtml(u)}</span></li>`).join("")}
            </ul>
          </div>`
        : "";
      return `
        <article class="kw-card ${found ? "kw-checked" : ""}">
          <div class="kw-card-with-thumb">
            ${kw.img ? `<button type="button" class="kw-card-mini-btn" data-kw-id="${kw.id}" title="Click to enlarge ${kw.title.replace(/"/g, "&quot;")}"><img src="${kw.img}" alt="${kw.title.replace(/"/g, "&quot;")}" loading="lazy"></button>` : ""}
            <div style="flex:1;min-width:0;">
              <div class="kw-card-top">
                <label class="kw-card-title-row ${kw.auto ? "kw-auto-locked" : ""}" style="cursor:${kw.auto ? "default" : "pointer"};">
                  <input type="checkbox" class="step-check" style="width:18px;height:18px;margin:0;" data-kw-tab-cb="${kw.id}" ${(kw.auto || found) ? "checked" : ""} ${kw.auto ? "disabled" : ""}>
                  <span class="kw-card-title">${kw.title}</span>
                  ${kw.auto ? '<span class="kw-auto-tag"><i class="bi bi-lock-fill"></i> AUTO</span>' : ""}
                </label>
                <span class="action-badge ${catBadgeCls}">${kw.cat}</span>
              </div>
              <p class="kw-card-desc">${kw.desc}</p>
              ${updatesHtml}
            </div>
          </div>
          <div class="kw-card-foot">
            <span><i class="bi bi-geo-alt-fill c-cyan"></i> ${kw.auto ? "Auto at Chapter Start" : kw.loc}</span>
            <button class="chip" style="padding:0.14rem 0.55rem;font-size:0.71rem;" data-kw-jump-ch="${kw.chapterId}" data-kw-jump-step="${kw.stepId}" type="button">
              <i class="bi bi-compass"></i> Go to Step
            </button>
          </div>
        </article>
      `;
    }).join("");

    grid.querySelectorAll("[data-kw-tab-cb]").forEach(cb => {
      cb.addEventListener("change", () => {
        const kid = cb.dataset.kwTabCb;
        if (cb.checked) state.keywords[kid] = true; else delete state.keywords[kid];
        saveState();
        refreshAll();
      });
    });

    grid.querySelectorAll("[data-kw-jump-ch]").forEach(btn => {
      btn.addEventListener("click", () => jumpToWalkthrough(btn.dataset.kwJumpCh, btn.dataset.kwJumpStep));
    });
  }

  // ---------- Quick Slide-Over Keyword Drawer ----------
  function renderKwDrawer() {
    const chIds = ["ch1", "ch2", "ch3", "ch4", "ch5", "ch6"];
    const chShort = { ch1: "Ch.1", ch2: "Ch.2", ch3: "Ch.3", ch4: "Ch.4", ch5: "Ch.5", ch6: "Final" };
    const active = state.activeKwChapter;
    const prog = countChapterKeywords(active);

    document.getElementById("drawer-ch-code").textContent = `${chShort[active].toUpperCase()} KEYWORD TRACKER`;
    document.getElementById("drawer-ch-title").textContent = `Keywords Found (${prog.done} / ${prog.total})`;

    const pills = document.getElementById("drawer-ch-pills");
    pills.innerHTML = chIds.map(cid => {
      const p = countChapterKeywords(cid);
      return `<button class="chip ${cid === active ? "active" : ""}" data-drawer-ch="${cid}" type="button">${chShort[cid]} (${p.done}/${p.total})</button>`;
    }).join("");
    pills.querySelectorAll("[data-drawer-ch]").forEach(btn => {
      btn.addEventListener("click", () => {
        state.activeKwChapter = btn.dataset.drawerCh;
        saveState();
        renderKwDrawer();
        renderKeywordsTab();
        updateFAB();
      });
    });

    const arr = DATA.keywords[active] || [];
    const q = drawerSearchQuery.trim().toLowerCase();
    const list = arr.filter(k => !q || `${k.title} ${k.desc} ${k.loc} ${k.cat}`.toLowerCase().includes(q));

    const body = document.getElementById("drawer-kw-list");
    body.innerHTML = list.map(kw => {
      const found = Boolean(state.keywords[kw.id]);
      return `
        <div class="kw-card ${found ? "kw-checked" : ""}" style="padding:0.7rem 0.85rem;">
          <div class="kw-card-top">
            <label class="kw-card-title-row ${kw.auto ? "kw-auto-locked" : ""}" style="cursor:${kw.auto ? "default" : "pointer"};">
              <input type="checkbox" class="step-check" style="width:17px;height:17px;margin:0;" data-drawer-kw-cb="${kw.id}" ${(kw.auto || found) ? "checked" : ""} ${kw.auto ? "disabled" : ""}>
              <span class="kw-cat-dot dot-${kw.cat}"></span>
              <span class="kw-card-title" style="font-size:0.86rem;">${kw.title}</span>
              ${kw.auto ? '<span class="kw-auto-tag">AUTO</span>' : ""}
            </label>
            <button class="chip" style="padding:0.1rem 0.45rem;font-size:0.68rem;" data-drawer-jump-ch="${kw.chapterId}" data-drawer-jump-step="${kw.stepId}" type="button">Step</button>
          </div>
          <p class="kw-card-desc" style="font-size:0.77rem;">${kw.desc}</p>
        </div>
      `;
    }).join("");

    body.querySelectorAll("[data-drawer-kw-cb]").forEach(cb => {
      cb.addEventListener("change", () => {
        const kid = cb.dataset.drawerKwCb;
        if (cb.checked) state.keywords[kid] = true; else delete state.keywords[kid];
        saveState();
        refreshAll();
        renderKwDrawer();
      });
    });
    body.querySelectorAll("[data-drawer-jump-ch]").forEach(btn => {
      btn.addEventListener("click", () => jumpToWalkthrough(btn.dataset.drawerJumpCh, btn.dataset.drawerJumpStep));
    });
  }


  // ---------- Tab 2B: All Characters Photo Board (77 Complete Cast: Prologue through Epilogue) ----------
  /**
   * [05C] Render the All Characters Photo Board spanning all playable leads,
   * chapter cast profiles, and 17 supporting NPCs from Prologue through Epilogue.
   */
  function renderCharactersTab() {
    const chIds = ["ch0", "ch1", "ch2", "ch3", "ch4", "ch5", "ch6", "ch7"];
    const kwChIds = ["ch1", "ch2", "ch3", "ch4", "ch5", "ch6"];
    const chShort = {
      ch0: "PROLOGUE", ch1: "CH. 1", ch2: "CH. 2", ch3: "CH. 3", ch4: "CH. 4", ch5: "CH. 5", ch6: "FINAL CH.", ch7: "EPILOGUE", all: "ALL CAST"
    };
    const chTagLabel = {
      ch0: "Prologue", ch1: "Ch. 1", ch2: "Ch. 2", ch3: "Ch. 3", ch4: "Ch. 4", ch5: "Ch. 5", ch6: "Final Ch.", ch7: "Epilogue"
    };
    const active = state.activeCharChapter || "ch0";
    const npcList = DATA.npcCharacters || [];
    const extraMap = DATA.extraChapterProfiles || {};

    // Build deduplicated 77-character master list (60 Keyword Profiles + 17 Supporting/NPC Cast) in story order
    const uniqueMap = new Map();
    const charById = {};
    const addChapterTag = (entry, cid) => {
      const lbl = chTagLabel[cid] || cid;
      if (!entry.chapters.includes(lbl)) entry.chapters.push(lbl);
    };

    // 1. Register all 60 Keyword Profiles first, collecting every chapter (KW + cross-chapter story appearances)
    chIds.forEach(cid => {
      const kwHere = kwChIds.includes(cid)
        ? (DATA.keywords[cid] || []).filter(k => k.cat === "PERSON")
        : [];
      const extraHere = (extraMap[cid] || []).map(pid => kwById[pid]).filter(Boolean);
      [...kwHere, ...extraHere].forEach(kw => {
        const key = kw.img || kw.title;
        if (!uniqueMap.has(key)) {
          const obj = {
            id: kw.id,
            title: kw.title,
            img: kw.img,
            desc: kw.desc,
            updates: kw.updates || [],
            loc: kw.auto ? "Auto at Chapter Start" : kw.loc,
            chapters: [chTagLabel[cid]],
            isNpc: false
          };
          uniqueMap.set(key, obj);
          charById[kw.id] = obj;
        } else {
          const entry = uniqueMap.get(key);
          addChapterTag(entry, cid);
          charById[kw.id] = entry;
        }
      });
    });

    // 2. Register all 17 Supporting / NPC Characters
    npcList.forEach(npc => {
      const obj = {
        id: npc.id,
        title: npc.title,
        img: npc.img,
        desc: npc.desc,
        updates: [],
        loc: "Supporting & NPC Cast",
        chapters: (npc.chapters || []).map(c => chTagLabel[c] || c),
        isNpc: true
      };
      uniqueMap.set(npc.img || npc.id, obj);
      charById[npc.id] = obj;
    });

    const allUniqueChars = Array.from(uniqueMap.values());
    const charTabBadge = document.getElementById("badge-char-tab");
    if (charTabBadge) charTabBadge.textContent = String(allUniqueChars.length);

    const getChapterCast = (cid) => {
      const seenImg = new Set();
      const kwChars = [];
      const kwHere = kwChIds.includes(cid)
        ? (DATA.keywords[cid] || []).filter(k => k.cat === "PERSON")
        : [];
      const extraHere = (extraMap[cid] || []).map(pid => kwById[pid]).filter(Boolean);
      [...kwHere, ...extraHere].forEach(kw => {
        const key = kw.img || kw.title;
        if (seenImg.has(key)) return;
        seenImg.add(key);
        const master = uniqueMap.get(key);
        kwChars.push({
          id: kw.id,
          title: kw.title,
          img: kw.img,
          desc: kw.desc,
          updates: kw.updates || [],
          loc: cid === "ch0" ? "Prologue Opening" : (cid === "ch7" ? "Epilogue Scene" : (kw.auto ? "Auto at Chapter Start" : kw.loc)),
          chapters: master ? master.chapters : [chTagLabel[cid]],
          isNpc: false
        });
      });
      const chNpcs = npcList.filter(n => (n.chapters || []).includes(cid)).map(n => ({
        id: n.id,
        title: n.title,
        img: n.img,
        desc: n.desc,
        updates: [],
        loc: "Supporting / NPC",
        chapters: (n.chapters || []).map(c => chTagLabel[c] || c),
        isNpc: true
      }));
      return [...kwChars, ...chNpcs];
    };

    const strip = document.getElementById("char-chapter-strip");
    if (strip) {
      const tabs = [
        ...chIds.map(cid => ({
          id: cid,
          label: chShort[cid],
          count: getChapterCast(cid).length,
          sub: "Characters"
        })),
        { id: "all", label: "ALL CAST", count: allUniqueChars.length, sub: "Unique" }
      ];
      strip.innerHTML = tabs.map(t => `
        <button class="kw-ch-pill-card ${active === t.id ? "active" : ""}" data-char-ch-select="${t.id}" type="button">
          <div class="kw-ch-top">
            <span>${t.label}</span>
            <span>${t.sub}</span>
          </div>
          <div class="kw-ch-count">${t.count}</div>
        </button>
      `).join("");
      strip.querySelectorAll("[data-char-ch-select]").forEach(btn => {
        btn.addEventListener("click", () => {
          state.activeCharChapter = btn.dataset.charChSelect;
          saveState();
          renderCharactersTab();
        });
      });
    }

    const q = charSearchQuery.trim().toLowerCase();
    const sourceList = active === "all" ? allUniqueChars : getChapterCast(active);

    const filtered = sourceList.filter(c => {
      if (!q) return true;
      return `${c.title} ${c.desc} ${(c.updates || []).join(" ")} ${c.chapters.join(" ")} ${c.isNpc ? "npc supporting" : "profile"}`.toLowerCase().includes(q);
    });

    const grid = document.getElementById("char-board-grid");
    if (!grid) return;
    if (!filtered.length) {
      grid.innerHTML = `<div class="empty-state-box"><i class="bi bi-people c-blue" style="font-size:2rem;"></i><p style="margin:0.5rem 0 0;">No characters match "${escapeHtml(charSearchQuery)}".</p></div>`;
      return;
    }

    grid.innerHTML = filtered.map((c, idx) => `
      <article class="char-board-card ${c.isNpc ? "is-npc-card" : ""}" data-char-zoom="${c.id}" tabindex="0" role="button" aria-label="View ${escapeHtml(c.title)}">
        <span class="char-board-num">#${String(idx + 1).padStart(2, "0")}</span>
        <i class="bi bi-zoom-in char-board-zoom" aria-hidden="true"></i>
        <div class="char-board-pin" aria-hidden="true"></div>
        <div class="char-board-frame">
          <img src="${c.img}" alt="${escapeHtml(c.title)}" class="char-board-img" loading="lazy">
        </div>
        <div class="char-board-name">${escapeHtml(c.title)}</div>
        <div class="char-board-chapters">
          ${c.isNpc ? '<span class="char-ch-tag tag-npc">NPC / Supporting</span>' : ""}
          ${c.chapters.map(chTag => `<span class="char-ch-tag">${chTag}</span>`).join("")}
        </div>
        <div class="char-board-desc">${escapeHtml(c.desc)}</div>
      </article>
    `).join("");

    grid.querySelectorAll("[data-char-zoom]").forEach(card => {
      const openChar = () => {
        const cid = card.dataset.charZoom;
        const kw = kwById[cid];
        const entry = charById[cid];
        if (!kw && !entry) return;
        const title = kw ? kw.title : entry.title;
        const img = kw ? kw.img : entry.img;
        const desc = kw ? kw.desc : entry.desc;
        const updates = kw ? (kw.updates || []) : [];
        const appearsIn = entry ? `Appears in: ${entry.chapters.join(", ")}` : "Character Profile";
        const locLbl = kw ? (kw.auto ? "Auto-Unlocked at Chapter Start" : `First Met / Unlocked: ${kw.loc}`) : "Supporting & NPC Cast";
        const richHtml = buildRichDetailHtml(desc, updates, locLbl);
        const badge = entry && entry.isNpc ? "SUPPORTING / NPC CAST" : "CHARACTER PROFILE";
        openMediaLightbox(badge, title, img, appearsIn, title, richHtml, true, true);
      };
      card.addEventListener("click", openChar);
      card.addEventListener("keydown", e => {
        if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openChar(); }
      });
    });
  }

  // ---------- Global Keyword Card Hover Preview & Click Lightbox ----------
  /**
   * [05C-2] Bind desktop hover popovers and mobile click-to-zoom Lightbox handlers
   * for every interactive Keyword card trigger button embedded in Walkthrough steps.
   */
  function setupKeywordCardPreviews() {
    const pop = document.getElementById("kw-hover-preview");
    const hpImg = document.getElementById("kw-hp-img");
    const hpCat = document.getElementById("kw-hp-cat");
    const hpTitle = document.getElementById("kw-hp-title");
    if (!pop || !hpImg || !hpCat || !hpTitle) return;

    let activeEl = null;

    const positionPopover = (clientX, clientY) => {
      const w = 182;
      const h = 236;
      const pad = 14;
      let left = clientX + 16;
      let top = clientY - h - 14;
      if (left + w + pad > window.innerWidth) left = clientX - w - 16;
      if (left < pad) left = pad;
      if (top < pad) top = Math.min(window.innerHeight - h - pad, clientY + 20);
      pop.style.left = `${left}px`;
      pop.style.top = `${top}px`;
    };

    const showFor = (el, e) => {
      const mask = el.closest(".spoiler-mask");
      if (mask && document.body.classList.contains("spoiler-shield-on") && !mask.classList.contains("revealed")) {
        return;
      }
      const kid = el.dataset.kwId || el.dataset.kwHover;
      const kw = kwById[kid];
      if (!kw || !kw.img) return;
      activeEl = el;
      hpImg.src = kw.img;
      hpImg.alt = kw.title;
      hpCat.textContent = kw.cat;
      hpCat.className = `kw-hp-cat cat-${kw.cat}`;
      hpTitle.textContent = kw.title;
      positionPopover(e.clientX, e.clientY);
      pop.classList.add("visible");
      pop.setAttribute("aria-hidden", "false");
    };

    const hidePopover = () => {
      activeEl = null;
      pop.classList.remove("visible");
      pop.setAttribute("aria-hidden", "true");
    };

    document.addEventListener("mouseover", e => {
      const trig = e.target.closest(".kw-card-trigger, .kw-card-mini-btn, [data-kw-hover]");
      if (trig) showFor(trig, e);
    });

    document.addEventListener("mousemove", e => {
      if (activeEl) positionPopover(e.clientX, e.clientY);
    });

    document.addEventListener("mouseout", e => {
      if (!activeEl) return;
      const related = e.relatedTarget;
      if (!related || !activeEl.contains(related)) {
        hidePopover();
      }
    });

    document.addEventListener("scroll", hidePopover, true);

    document.addEventListener("click", e => {
      const trig = e.target.closest(".kw-card-trigger, .kw-card-mini-btn");
      if (!trig) return;
      const mask = trig.closest(".spoiler-mask");
      if (mask && document.body.classList.contains("spoiler-shield-on") && !mask.classList.contains("revealed")) {
        return;
      }
      e.preventDefault();
      e.stopPropagation();
      hidePopover();
      const kw = kwById[trig.dataset.kwId];
      if (!kw || !kw.img) return;
      const catLabel = kw.cat === "PERSON" ? "CHARACTER PROFILE" : (kw.cat === "CLUE" ? "CLUE CARD" : "QUOTE CARD");
      const locLbl = kw.auto ? "Auto-Unlocked at Chapter Start" : `Location: ${kw.loc}`;
      const richHtml = buildRichDetailHtml(kw.desc, kw.updates || [], locLbl);
      openMediaLightbox(catLabel, kw.title, kw.img, `${kw.cat} Keyword • Chapter ${kw.chapter}`, kw.title, richHtml, true, true);
    });
  }

  // ---------- Tab 3: Puzzle Pieces Atlas ----------
  /**
   * [05D] Render the 24-Piece Puzzle Atlas highlighting all 6 Missable Pieces
   * with red-circled HD location references and one-click Walkthrough links.
   */
  function renderPuzzleAtlas() {
    const grid = document.getElementById("puzzle-atlas-grid");
    const filtered = DATA.puzzles.filter(p => {
      if (puzzleView === "FOUNDED" && !state.puzzles[p.id]) return false;
      if (puzzleChapterFilter !== "ALL" && String(p.chapter) !== puzzleChapterFilter) return false;
      if (puzzleMissableOnly && !p.missable) return false;
      return true;
    });

    if (!filtered.length) {
      grid.innerHTML = `
        <div class="empty-state-box">
          <i class="bi bi-puzzle c-gold" style="font-size:2.2rem;"></i>
          <p style="margin:0.5rem 0;color:var(--ink-0);font-weight:700;">${puzzleView === "FOUNDED" ? "No Found Pieces yet!" : "No pieces match this filter."}</p>
          <p class="small">Check off each Puzzle Piece in the Walkthrough as you collect it to unlock its map here.</p>
          <button class="btn-primary-jewel" id="btn-empty-go-wt" type="button"><i class="bi bi-compass"></i> Open Walkthrough</button>
        </div>
      `;
      const b = document.getElementById("btn-empty-go-wt");
      if (b) b.addEventListener("click", () => jumpToWalkthrough(state.activeChapter));
      return;
    }

    grid.innerHTML = filtered.map(p => {
      const found = Boolean(state.puzzles[p.id]);
      const link = stepByPuzzleId[p.id];
      if (!found) {
        return `
          <div class="evidence-card is-locked-card">
            <div class="evidence-photo-wrap lock-stage">
              <img src="${p.img}" alt="Locked Puzzle Piece #${p.id}" class="lock-blur-target" loading="lazy">
              <span class="piece-num-tag">#${String(p.id).padStart(2, "0")} &bull; LOCKED</span>
              ${p.missable ? '<span class="missable-ribbon">MISSABLE</span>' : ""}
              <div class="lock-overlay">
                <div class="lock-icon-circle"><i class="bi bi-lock-fill"></i></div>
                <div class="fw-bold small" style="color:var(--ink-0);margin-bottom:0.2rem;">Locked &mdash; Anti-Spoiler Vault</div>
                <div style="font-size:0.75rem;color:var(--ink-2);margin-bottom:0.65rem;">Check off Piece #${p.id} in ${p.chapterName.split(":")[0]} to reveal.</div>
                <button class="btn-ghost-gold" style="padding:0.25rem 0.65rem;font-size:0.74rem;" data-jump-ch="${link.chId}" data-jump-step="${link.stepId}" type="button">
                  <i class="bi bi-compass"></i> Go to ${p.chapterName.split(":")[0]}
                </button>
              </div>
            </div>
            <div class="evidence-body">
              <span class="loc-pill" style="align-self:flex-start;">${p.chapterName.split(":")[0]}</span>
              <div class="font-display fw-bold text-muted">Puzzle Piece #${p.id} (Hidden)</div>
              <p class="small text-muted" style="margin:0;">Check off in Walkthrough when collected to reveal the circled map.</p>
            </div>
          </div>
        `;
      }

      return `
        <div class="evidence-card found">
          <div class="evidence-photo-wrap zoomable" data-atlas-zoom="${p.id}">
            <img src="${p.img}" alt="Puzzle Piece #${p.id} — ${p.location}" loading="lazy">
            <span class="piece-num-tag">#${String(p.id).padStart(2, "0")} &bull; FOUND</span>
            ${p.missable ? '<span class="missable-ribbon">MISSABLE</span>' : ""}
            <span class="zoom-hint-pill"><i class="bi bi-arrows-fullscreen"></i> Zoom</span>
          </div>
          <div class="evidence-body">
            <div style="display:flex;justify-content:space-between;align-items:center;">
              <span class="action-badge badge-KEYWORD">${p.chapterName.split(":")[0]}</span>
              <span class="small c-emerald fw-bold"><i class="bi bi-check-lg"></i> Collected</span>
            </div>
            <div class="font-display fw-bold" style="color:var(--ink-0);font-size:1rem;">${p.location}</div>
            <div class="small" style="color:var(--ink-0);"><i class="bi bi-bullseye c-crimson"></i> ${p.target}</div>
            <div class="small text-muted">${p.note}</div>
            ${link ? `<div style="margin-top:0.45rem;"><button class="btn-ghost-gold" style="padding:0.22rem 0.6rem;font-size:0.72rem;" data-jump-ch="${link.chId}" data-jump-step="${link.stepId}" type="button"><i class="bi bi-compass"></i> View in Walkthrough</button></div>` : ""}
          </div>
        </div>
      `;
    }).join("");

    grid.querySelectorAll("[data-atlas-zoom]").forEach(el => {
      el.addEventListener("click", () => {
        const p = puzzleById[Number(el.dataset.atlasZoom)];
        openMediaLightbox(`PUZZLE PIECE #${p.id}`, p.location, p.img, p.chapterName, `Tap Target: ${p.target}`, p.note);
      });
    });
    grid.querySelectorAll("[data-jump-ch]").forEach(btn => {
      btn.addEventListener("click", () => jumpToWalkthrough(btn.dataset.jumpCh, btn.dataset.jumpStep));
    });
  }

  // ---------- Tab 4: Floorplan Investigation ----------
  /**
   * [05E] Render all 4 Floor Plan Investigation diagrams synchronized 1:1 with
   * the v72 localized N/S/E/W compass rose and exact green marker answers.
   */
  function renderFloorplanTab() {
    const grid = document.getElementById("floorplan-atlas-grid");
    grid.innerHTML = DATA.floorplans.map(fp => {
      const solved = Boolean(state.floorplans[fp.id]);
      const link = stepByFloorplanId[fp.id];
      if (!solved) {
        return `
          <div class="evidence-card is-locked-card">
            <div class="evidence-photo-wrap lock-stage">
              <img src="${fp.img}" alt="Locked Floorplan #${fp.id}" class="lock-blur-target" loading="lazy">
              <span class="piece-num-tag">FLOORPLAN #${fp.id} &bull; LOCKED</span>
              <div class="lock-overlay">
                <div class="lock-icon-circle"><i class="bi bi-lock-fill"></i></div>
                <div class="fw-bold" style="color:var(--ink-0);margin-bottom:0.25rem;">Locked &mdash; ${fp.chapterName.split(":")[0]}</div>
                <div class="small text-muted" style="margin-bottom:0.75rem;max-width:340px;">Check off Floorplan #${fp.id} inside the Walkthrough to reveal its map &amp; lettered marker solution.</div>
                <button class="btn-ghost-gold" data-fp-jump-ch="${link.chId}" data-fp-jump-step="${link.stepId}" type="button">
                  <i class="bi bi-compass"></i> Go to ${fp.chapterName.split(":")[0]}
                </button>
              </div>
            </div>
            <div class="evidence-body">
              <span class="loc-pill" style="align-self:flex-start;">${fp.chapterName.split(":")[0]}</span>
              <div class="font-display fw-bold text-muted">Floorplan Investigation #${fp.id} (Hidden)</div>
              <div class="small text-muted">Unlocks naturally during your playthrough to keep puzzles spoiler-free.</div>
            </div>
          </div>
        `;
      }

      return `
        <div class="evidence-card found">
          <div class="evidence-photo-wrap zoomable" data-fp-zoom="${fp.id}">
            <img src="${fp.img}" alt="${fp.title}" loading="lazy">
            <span class="piece-num-tag">FLOORPLAN #${fp.id} &bull; SOLVED</span>
            <span class="zoom-hint-pill"><i class="bi bi-arrows-fullscreen"></i> Zoom HD</span>
          </div>
          <div class="evidence-body">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:0.5rem;">
              <span class="action-badge badge-FLOORPLAN">${fp.chapterName}</span>
              <span class="small c-emerald fw-bold"><i class="bi bi-check-lg"></i> Solved</span>
            </div>
            <div class="font-display fw-bold" style="color:var(--ink-0);font-size:1rem;">${fp.title}</div>
            <div class="small text-gold fw-bold"><i class="bi bi-question-circle"></i> ${fp.question}</div>
            <div class="small" style="color:var(--ink-0);"><i class="bi bi-bullseye c-crimson"></i> <strong>Answer:</strong> ${fp.answer}</div>
            <div class="small text-muted">${fp.explanation}</div>
          </div>
        </div>
      `;
    }).join("");

    grid.querySelectorAll("[data-fp-zoom]").forEach(el => {
      el.addEventListener("click", () => {
        const fp = floorplanById[Number(el.dataset.fpZoom)];
        openMediaLightbox(`FLOORPLAN #${fp.id}`, fp.title, fp.img, fp.chapterName, fp.answer, fp.explanation);
      });
    });
    grid.querySelectorAll("[data-fp-jump-ch]").forEach(btn => {
      btn.addEventListener("click", () => jumpToWalkthrough(btn.dataset.fpJumpCh, btn.dataset.fpJumpStep));
    });
  }

  // ---------- Tab 5: Memories & Affection ----------
  /**
   * [05F] Render all 6 Affection Event CGs (+26/+40 point math, >= 50 unlock)
   * with anti-spoiler vault blur and Heart-Up choice checklist previews.
   */
  function renderMemoriesTab() {
    const evGrid = document.getElementById("memories-event-grid");
    evGrid.innerHTML = DATA.memories.eventCGs.map(ev => {
      const prog = countEventProgress(ev);
      const pct = Math.min(100, Math.round((prog.pts / 50) * 100));
      const anyChecked = prog.done > 0;

      const choicesHtml = ev.choices.map((c, idx) => {
        const checked = Boolean(state.heartChoices[c.id]);
        const link = stepByHeartId[c.id];
        if (!checked) {
          return `
            <div class="mem-choice-item" style="display:flex;justify-content:space-between;align-items:center;gap:0.5rem;">
              <span class="text-muted"><i class="bi bi-lock-fill c-gold"></i> <strong>Heart-Up #${idx + 1} (+${prog.ptsPer} pts)</strong> &mdash; Check off in Ch. ${ev.chapter}</span>
              <button class="btn-ghost-gold" style="padding:0.15rem 0.55rem;font-size:0.72rem;" data-mem-jump-ch="${link.chId}" data-mem-jump-step="${link.stepId}" type="button">Go</button>
            </div>
          `;
        }
        return `
          <div class="mem-choice-item is-picked">
            <div style="display:flex;justify-content:space-between;align-items:center;">
              <span class="c-cyan fw-bold"><i class="bi bi-check-circle-fill c-emerald"></i> ${c.location}</span>
              <span class="action-badge badge-HEART">+${prog.ptsPer} PTS</span>
            </div>
            <div class="small text-muted" style="font-size:0.77rem;">Prompt: ${c.prompt}</div>
            <div style="color:var(--ink-0);font-weight:700;">&rarr; Picked: <span class="text-gold">${c.pick}</span></div>
          </div>
        `;
      }).join("");

      return `
        <div class="memory-card ${prog.unlocked ? "unlocked" : ""} ${anyChecked ? "" : "is-locked-card"}">
          <div class="lock-stage">
            <div class="${anyChecked ? "" : "lock-blur-target"}">
              <div style="display:flex;justify-content:space-between;align-items:center;gap:0.5rem;margin-bottom:0.45rem;">
                <span class="action-badge ${ev.pair.includes("Heiji") ? "badge-KEYWORD" : "badge-TALK"}">${ev.pair}</span>
                <span class="action-badge ${prog.unlocked ? "badge-KEYWORD" : "badge-STORY"}">
                  ${prog.unlocked ? "CG UNLOCKED" : `${prog.pts} / 50 PTS`}
                </span>
              </div>
              <div class="font-display fw-bold" style="color:var(--ink-0);font-size:1.02rem;">${ev.title}</div>

              <div class="event-cg-wrap lock-stage ${prog.unlocked ? "cg-unlocked" : "is-locked-card"}" ${prog.unlocked ? `data-zoom-evcg="${ev.id}"` : ""}>
                <img src="${ev.img}" alt="${ev.title}" class="event-cg-img lock-blur-target" loading="lazy">
                ${prog.unlocked
                  ? `<span class="zoom-hint-pill"><i class="bi bi-arrows-fullscreen"></i> Zoom CG</span>`
                  : (anyChecked ? `<div class="lock-overlay">
                      <div class="lock-icon-circle" style="width:40px;height:40px;font-size:1rem;"><i class="bi bi-lock-fill"></i></div>
                      <div class="fw-bold small" style="color:var(--ink-0);">Event CG Locked (${prog.pts}/50 pts)</div>
                      <div style="font-size:0.74rem;color:var(--ink-2);">Need ${ev.requiredCount - prog.done} more Heart-Up choice (+${prog.ptsPer} pts) in Chapter ${ev.chapter}!</div>
                    </div>` : "")}
              </div>
              ${prog.unlocked ? `<p class="small c-cyan" style="margin:0 0 0.55rem;"><i class="bi bi-image"></i> ${ev.cgDesc}</p>` : ""}

              <div class="affection-track"><div class="affection-fill" style="width:${pct}%"></div></div>
              <div class="font-mono" style="display:flex;justify-content:space-between;font-size:0.72rem;margin-bottom:0.7rem;color:var(--ink-2);">
                <span>Choices: <strong style="color:var(--ink-0);">${prog.done}/${prog.total}</strong> (+${prog.ptsPer} each)</span>
                <span class="text-gold">Unlock: 50+ pts</span>
              </div>
              ${choicesHtml}
              <p class="small text-muted" style="margin:0.5rem 0 0;"><i class="bi bi-info-circle c-gold"></i> ${ev.note}</p>
            </div>
            ${anyChecked ? "" : `
              <div class="lock-overlay">
                <div class="lock-icon-circle"><i class="bi bi-lock-fill"></i></div>
                <div class="fw-bold" style="color:var(--ink-0);margin-bottom:0.25rem;">${ev.pair} &mdash; Chapter ${ev.chapter} Event CG</div>
                <div class="small text-muted" style="margin-bottom:0.75rem;max-width:340px;">Locked &amp; blurred to keep story scenes spoiler-free. Check off Heart-Up choices in Chapter ${ev.chapter} to unlock!</div>
                <button class="btn-ghost-gold" data-mem-jump-ch="${ev.chapterId}" data-mem-jump-step="" type="button">
                  <i class="bi bi-compass"></i> Open Chapter ${ev.chapter}
                </button>
              </div>
            `}
          </div>
        </div>
      `;
    }).join("");

    evGrid.querySelectorAll("[data-zoom-evcg]").forEach(el => {
      el.addEventListener("click", () => {
        const ev = eventById[el.dataset.zoomEvcg];
        if (ev) openMediaLightbox("EVENT CG MEMORY", ev.title, ev.img, `Chapter ${ev.chapter} • ${ev.pair}`, ev.cgDesc, ev.note);
      });
    });
    evGrid.querySelectorAll("[data-mem-jump-ch]").forEach(btn => {
      btn.addEventListener("click", () => jumpToWalkthrough(btn.dataset.memJumpCh, btn.dataset.memJumpStep || null));
    });

    document.getElementById("chara-guide-summary").textContent = DATA.memories.characterGuide.summary;
    const chTables = document.getElementById("memories-chara-tables");
    const renderTierTable = (title, cls, rows) => `
      <div class="tier-table-card">
        <div class="font-display fw-bold ${cls}" style="margin-bottom:0.55rem;">${title}</div>
        <table class="tier-table">
          <thead><tr><th>Milestone</th><th>How to Unlock</th></tr></thead>
          <tbody>
            ${rows.map(r => `<tr><td style="font-weight:700;color:var(--ink-0);">${r.tier}</td><td>${r.how}</td></tr>`).join("")}
          </tbody>
        </table>
      </div>
    `;
    chTables.innerHTML =
      renderTierTable("Conan Side Portraits (Ch. 1, 2, 4, Final)", "c-blue", DATA.memories.characterGuide.conanTiers) +
      renderTierTable("Heiji Side Portraits (Ch. 3, 5)", "c-emerald", DATA.memories.characterGuide.heijiTiers);
  }

  // ---------- Tab 6: Conan Exam & Movie Puzzles ----------
  /**
   * [05G] Render the 50-Question Conan Exam (5 Sets with HD manga panel scans)
   * alongside the 15 Movie Poster Jigsaw Puzzles completion tracker.
   */
  function renderExamTab() {
    const q = examSearchQuery.trim().toLowerCase();
    const filtered = DATA.conanExam.filter(item => {
      if (examSetFilter !== "ALL" && String(item.set) !== examSetFilter) return false;
      if (q && !`${item.id} ${item.question} ${item.answer} ${item.wrong.join(" ")}`.toLowerCase().includes(q)) return false;
      return true;
    });

    const container = document.getElementById("exam-list-container");
    if (!filtered.length) {
      container.innerHTML = `<div class="empty-state-box">No Conan Exam questions match "${examSearchQuery}".</div>`;
    } else {
      container.innerHTML = filtered.map(item => {
        const done = Boolean(state.exam[item.id]);
        const qImg = item.questionImg || `img/exam/q${String(item.id).padStart(2, "0")}_question.jpg`;
        const aImg = item.answerImg || `img/exam/q${String(item.id).padStart(2, "0")}_answer.jpg`;
        return `
          <div class="exam-row ${done ? "is-done" : ""}" data-exam-card="${item.id}">
            <div class="step-row">
              <input type="checkbox" class="step-check" data-exam-check="${item.id}" ${done ? "checked" : ""}>
              <div class="step-body">
                <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:0.5rem;margin-bottom:0.25rem;">
                  <span class="font-mono small text-gold fw-bold">Q.${String(item.id).padStart(2, "0")} <span class="text-muted">(Set ${item.set})</span></span>
                  <div style="display:flex;align-items:center;gap:0.45rem;flex-wrap:wrap;">
                    <span class="answer-chip"><i class="bi bi-check-lg"></i> ${escapeHtml(item.answer)}</span>
                    <button type="button" class="exam-details-toggle" data-exam-toggle="${item.id}" aria-expanded="false">
                      <span>View Details</span>
                      <i class="bi bi-chevron-down exam-toggle-chevron"></i>
                    </button>
                  </div>
                </div>
                <div style="color:var(--ink-0);font-weight:600;margin-bottom:0.2rem;">${escapeHtml(item.question)}</div>
                <div class="small text-muted" style="font-size:0.77rem;">Other choices: ${item.wrong.map(escapeHtml).join(" &bull; ")}</div>

                <div class="exam-qa-drawer" id="exam-drawer-${item.id}" hidden>
                  <div class="exam-qa-block">
                    <div class="exam-qa-label"><i class="bi bi-question-circle-fill c-gold"></i> Question #${String(item.id).padStart(2, "0")} Visual (Super Full HD)</div>
                    <div class="exam-qa-img-wrap" data-exam-zoom-img="${qImg}" data-exam-zoom-type="CONAN EXAM • QUESTION #${String(item.id).padStart(2, "0")}" data-exam-zoom-title="Set ${item.set} — Question #${String(item.id).padStart(2, "0")}" data-exam-zoom-note="${escapeHtml(item.question)}" title="Click to zoom Question visual">
                      <img src="${qImg}" alt="Conan Exam Question ${item.id}" class="exam-qa-img" loading="lazy">
                      <span class="zoom-hint-pill"><i class="bi bi-arrows-fullscreen"></i> Zoom</span>
                    </div>
                  </div>
                  <div class="exam-qa-divider" role="separator"><span>ANSWER SOLUTION</span></div>
                  <div class="exam-qa-block">
                    <div class="exam-qa-label"><i class="bi bi-check-circle-fill c-emerald"></i> Verified Answer Visual (Super Full HD)</div>
                    <div class="exam-qa-img-wrap" data-exam-zoom-img="${aImg}" data-exam-zoom-type="CONAN EXAM • ANSWER #${String(item.id).padStart(2, "0")}" data-exam-zoom-title="Correct Answer: ${escapeHtml(item.answer)}" data-exam-zoom-note="NOTE: Choice positions may vary in-game — always match the answer text!" title="Click to zoom Answer visual">
                      <img src="${aImg}" alt="Conan Exam Answer ${item.id}" class="exam-qa-img" loading="lazy">
                      <span class="zoom-hint-pill"><i class="bi bi-arrows-fullscreen"></i> Zoom</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        `;
      }).join("");

      container.querySelectorAll("[data-exam-check]").forEach(cb => {
        cb.addEventListener("change", () => {
          const qid = Number(cb.dataset.examCheck);
          if (cb.checked) state.exam[qid] = true; else delete state.exam[qid];
          saveState();
          refreshAll();
        });
      });

      container.querySelectorAll("[data-exam-toggle]").forEach(btn => {
        btn.addEventListener("click", () => {
          const qid = btn.dataset.examToggle;
          const drawer = document.getElementById(`exam-drawer-${qid}`);
          if (!drawer) return;
          const isOpen = btn.getAttribute("aria-expanded") === "true";
          btn.setAttribute("aria-expanded", isOpen ? "false" : "true");
          btn.classList.toggle("is-open", !isOpen);
          drawer.hidden = isOpen;
        });
      });

      container.querySelectorAll("[data-exam-zoom-img]").forEach(el => {
        el.addEventListener("click", () => {
          openMediaLightbox(
            el.dataset.examZoomType || "CONAN EXAM",
            el.dataset.examZoomTitle || "Conan Exam",
            el.dataset.examZoomImg,
            "Conan Exam • Super Full HD",
            el.dataset.examZoomTitle || "",
            el.dataset.examZoomNote || ""
          );
        });
      });
    }

    const mvGrid = document.getElementById("movie-puzzles-grid");
    const posterList = DATA.moviePosterData || DATA.moviePuzzles.map((title, i) => ({ id: i, title, img: `img/posters/poster_${String(i + 1).padStart(2, "0")}.jpg` }));
    mvGrid.innerHTML = posterList.map(p => {
      const idx = p.id;
      const done = Boolean(state.movies[idx]);
      return `
        <article class="movie-poster-card ${done ? "done" : ""}">
          <div class="movie-poster-thumb-wrap" data-zoom-poster="${idx}" title="Click to zoom Movie #${idx + 1} Poster (Super Full HD)">
            <img src="${p.img}" alt="${p.title}" class="movie-poster-img" loading="lazy">
            <span class="movie-poster-num">#${String(idx + 1).padStart(2, "0")}</span>
            <span class="movie-poster-zoom"><i class="bi bi-arrows-fullscreen"></i></span>
          </div>
          <label class="movie-poster-foot">
            <input type="checkbox" class="step-check" style="width:16px;height:16px;margin:0;" data-movie-check="${idx}" ${done ? "checked" : ""}>
            <span class="movie-poster-title">${p.title}</span>
          </label>
        </article>
      `;
    }).join("");

    mvGrid.querySelectorAll("[data-movie-check]").forEach(cb => {
      cb.addEventListener("change", () => {
        const mid = Number(cb.dataset.movieCheck);
        if (cb.checked) state.movies[mid] = true; else delete state.movies[mid];
        saveState();
        renderExamTab();
      });
    });
    mvGrid.querySelectorAll("[data-zoom-poster]").forEach(el => {
      el.addEventListener("click", () => {
        const p = posterList[Number(el.dataset.zoomPoster)];
        if (p) openMediaLightbox(`MOVIE POSTER #${String(p.id + 1).padStart(2, "0")}`, p.title, p.img, "Extras → Jigsaw Puzzle (Super Full HD)", "24-Piece Theatrical Poster", "Assembled in Extras → Puzzle using the 24 Puzzle Pieces from Chapters 1–6.");
      });
    });

    const mgGrid = document.getElementById("minigames-showcase-grid");
    if (mgGrid && DATA.miniGamesShowcase) {
      mgGrid.innerHTML = DATA.miniGamesShowcase.map(mg => `
        <article class="mg-showcase-card">
          <div class="mg-thumb-wrap" data-zoom-mg="${mg.id}" title="Click to zoom ${mg.title.replace(/"/g, "&quot;")}">
            <img src="${mg.img}" alt="${mg.title.replace(/"/g, "&quot;")}" loading="lazy">
            <span class="zoom-hint-pill"><i class="bi bi-arrows-fullscreen"></i> Zoom</span>
          </div>
          <div class="mg-card-body">
            <span class="action-badge ${mg.badgeCls}" style="margin-bottom:0.35rem;display:inline-block;">${mg.badge}</span>
            <h4 class="font-display" style="margin:0 0 0.3rem;font-size:0.95rem;color:var(--ink-0);">${mg.title}</h4>
            <p class="small text-muted" style="margin:0;line-height:1.5;">${mg.desc}</p>
          </div>
        </article>
      `).join("");
      mgGrid.querySelectorAll("[data-zoom-mg]").forEach(el => {
        el.addEventListener("click", () => {
          const mg = DATA.miniGamesShowcase.find(x => x.id === el.dataset.zoomMg);
          if (mg) openMediaLightbox(mg.badge, mg.title, mg.img, "Complete Mini-Game Showcase", mg.title, mg.desc);
        });
      });
    }
  }

  // ---------- Scroll Reveal, Scroll Progress & Cursor Spotlight ----------
  let revealObserver = null;
  function observeReveals() {
    if (!("IntersectionObserver" in window)) {
      document.querySelectorAll(".reveal-on-scroll").forEach(el => el.classList.add("is-visible"));
      return;
    }
    if (!revealObserver) {
      revealObserver = new IntersectionObserver(entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            revealObserver.unobserve(entry.target);
          }
        });
      }, { threshold: 0.06, rootMargin: "0px 0px -24px 0px" });
    }
    document.querySelectorAll(".reveal-on-scroll:not(.is-visible)").forEach(el => revealObserver.observe(el));
  }

  function initScrollAndMotion() {
    const bar = document.getElementById("scroll-progress-bar");
    const fabTop = document.getElementById("fab-back-top");
    let ticking = false;

    window.addEventListener("scroll", () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const docH = document.documentElement.scrollHeight - window.innerHeight;
        const pct = docH > 0 ? Math.min(100, Math.max(0, (window.scrollY / docH) * 100)) : 0;
        if (bar) bar.style.width = `${pct}%`;
        if (fabTop) fabTop.classList.toggle("visible", window.scrollY > 360);
        ticking = false;
      });
    }, { passive: true });

    if (fabTop) {
      fabTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
    }

    // Cursor spotlight glow on hero cards
    document.querySelectorAll(".spotlight-card").forEach(card => {
      card.addEventListener("mousemove", e => {
        const rect = card.getBoundingClientRect();
        card.style.setProperty("--mx", `${e.clientX - rect.left}px`);
        card.style.setProperty("--my", `${e.clientY - rect.top}px`);
      });
    });
  }

  // ---------- Global UI Event Bindings ----------
  document.querySelectorAll(".dock-btn").forEach(btn => {
    btn.addEventListener("click", () => activateTab(btn.dataset.tab));
  });
  document.querySelectorAll("[data-goto-tab]").forEach(el => {
    el.addEventListener("click", () => {
      const targetTab = el.dataset.gotoTab;
      const anchorId = el.dataset.gotoAnchor;
      activateTab(targetTab, !anchorId);
      if (anchorId) {
        setTimeout(() => {
          const targetEl = document.getElementById(anchorId);
          if (targetEl) {
            targetEl.scrollIntoView({ behavior: "smooth", block: "start" });
            targetEl.classList.remove("anchor-flash");
            void targetEl.offsetWidth;
            targetEl.classList.add("anchor-flash");
          }
        }, 90);
      }
    });
  });

  document.getElementById("btn-open-kw-drawer").addEventListener("click", () => openKwDrawer());
  document.getElementById("fab-kw-drawer").addEventListener("click", () => {
    const chKey = DATA.keywords[state.activeChapter] ? state.activeChapter : state.activeKwChapter;
    openKwDrawer(chKey);
  });
  document.getElementById("btn-close-kw-drawer").addEventListener("click", closeKwDrawer);
  document.getElementById("kw-drawer-backdrop").addEventListener("click", closeKwDrawer);
  document.getElementById("drawer-kw-search").addEventListener("input", e => {
    drawerSearchQuery = e.target.value;
    renderKwDrawer();
  });

  document.getElementById("btn-open-backup").addEventListener("click", () => openModal("backupModal"));
  document.querySelectorAll("[data-close-modal]").forEach(el => {
    el.addEventListener("click", () => closeModal(el.dataset.closeModal));
  });
  document.addEventListener("keydown", e => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      openCmdSearch();
      return;
    }
    if (e.key === "Escape") {
      closeModal("mediaLightboxModal");
      closeModal("backupModal");
      closeModal("uploadStatusModal");
      closeModal("cmdSearchModal");
      closeKwDrawer();
    }
  });

  // Resume Next Unfinished Step handlers
  const handleResumeJump = () => {
    const nxt = findNextUnfinishedStep();
    if (!nxt) {
      showToast("All 93 walkthrough steps are already complete!");
      activateTab("tab-walkthrough", true);
      return;
    }
    jumpToWalkthrough(nxt.ch.id, nxt.step.id);
    showToast(`Jumped to ${nxt.ch.code} • Step ${nxt.num}`);
  };
  const btnResumeHero = document.getElementById("btn-resume-next");
  const btnResumeRail = document.getElementById("btn-rail-resume");
  if (btnResumeHero) btnResumeHero.addEventListener("click", handleResumeJump);
  if (btnResumeRail) btnResumeRail.addEventListener("click", handleResumeJump);

  const spoilerToggle = document.getElementById("spoiler-shield-toggle");
  spoilerToggle.checked = state.spoilerShield;
  document.body.classList.toggle("spoiler-shield-on", state.spoilerShield);
  spoilerToggle.addEventListener("change", () => {
    state.spoilerShield = spoilerToggle.checked;
    document.body.classList.toggle("spoiler-shield-on", state.spoilerShield);
    saveState();
  });

  document.addEventListener("click", e => {
    const sp = e.target.closest(".spoiler-mask");
    if (sp && document.body.classList.contains("spoiler-shield-on")) sp.classList.toggle("revealed");
  });

  const hideCompCb = document.getElementById("hide-completed-toggle");
  hideCompCb.checked = state.hideCompleted;
  hideCompCb.addEventListener("change", () => {
    state.hideCompleted = hideCompCb.checked;
    saveState();
    renderWalkthroughChapter();
  });

  document.querySelectorAll("[data-step-filter]").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("[data-step-filter]").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      stepFilter = btn.dataset.stepFilter;
      renderWalkthroughChapter();
    });
  });

  // Keyword Tab Filters
  document.querySelectorAll("[data-kw-cat]").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("[data-kw-cat]").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      kwCatFilter = btn.dataset.kwCat;
      renderKeywordsTab();
    });
  });
  document.querySelectorAll("[data-kw-status]").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("[data-kw-status]").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      kwStatusFilter = btn.dataset.kwStatus;
      renderKeywordsTab();
    });
  });
  document.getElementById("kw-search-input").addEventListener("input", e => {
    kwSearchQuery = e.target.value;
    renderKeywordsTab();
  });
  document.getElementById("char-search-input").addEventListener("input", e => {
    charSearchQuery = e.target.value;
    renderCharactersTab();
  });
  document.getElementById("btn-kw-check-ch").addEventListener("click", () => {
    const arr = DATA.keywords[state.activeKwChapter] || [];
    const allDone = arr.every(k => state.keywords[k.id]);
    arr.forEach(k => { if (allDone && !autoKwSet.has(k.id)) delete state.keywords[k.id]; else state.keywords[k.id] = true; });
    saveState();
    showToast(allDone ? "Unchecked chapter keywords." : `Checked all ${arr.length} chapter keywords!`);
    refreshAll();
  });

  // Puzzle Atlas Filters
  document.querySelectorAll("[data-puzzle-view]").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("[data-puzzle-view]").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      puzzleView = btn.dataset.puzzleView;
      renderPuzzleAtlas();
    });
  });
  document.querySelectorAll("[data-puzzle-ch]").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("[data-puzzle-ch]").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      puzzleChapterFilter = btn.dataset.puzzleCh;
      renderPuzzleAtlas();
    });
  });
  document.getElementById("puzzle-missable-btn").addEventListener("click", function () {
    puzzleMissableOnly = !puzzleMissableOnly;
    this.classList.toggle("active", puzzleMissableOnly);
    renderPuzzleAtlas();
  });

  // Conan Exam Filters
  document.querySelectorAll("[data-exam-set]").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("[data-exam-set]").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      examSetFilter = btn.dataset.examSet;
      renderExamTab();
    });
  });
  document.getElementById("exam-search-input").addEventListener("input", e => {
    examSearchQuery = e.target.value;
    renderExamTab();
  });

  // ---------- Ultra-Smooth 60/120 FPS Orbital Percentage Loader & Verification Engine (v26) ----------
  const waitMs = ms => new Promise(resolve => setTimeout(resolve, ms));
  const nextFrame = () => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)));

  function parseRgbLuminance(rgbStr) {
    const m = String(rgbStr || "").match(/rgba?\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)/i);
    if (!m) return null;
    const r = Number(m[1]), g = Number(m[2]), b = Number(m[3]);
    return 0.2126 * r + 0.7152 * g + 0.0722 * b;
  }

  /**
   * [06A] Live 3-point theme integrity probe:
   *   1) Confirms <html data-theme> matches expectedTheme
   *   2) Computes WCAG relative luminance of actual computed body background RGB
   *   3) Confirms theme preference persisted cleanly to localStorage
   */
  function verifyThemeApplied(expectedTheme, savedOk) {
    const domAttr = document.documentElement.getAttribute("data-theme");
    const domOk = domAttr === expectedTheme;

    const bodyBg = getComputedStyle(document.body).backgroundColor;
    const lum = parseRgbLuminance(bodyBg);
    const ink0 = getComputedStyle(document.documentElement).getPropertyValue("--ink-0").trim().toLowerCase();
    const bg0 = getComputedStyle(document.documentElement).getPropertyValue("--bg-0").trim().toLowerCase();
    const styleOk = expectedTheme === "light"
      ? (ink0 === "#0f172a" && (bg0 === "#ebf1fa" || (lum !== null && lum > 165)))
      : (ink0 === "#f8fafc" && (bg0 === "#040814" || (lum !== null && lum < 75)));

    let storageVerified = Boolean(savedOk);
    if (storageVerified) {
      try {
        const raw = localStorage.getItem(STORAGE_KEY);
        storageVerified = Boolean(raw && JSON.parse(raw).theme === expectedTheme);
      } catch (_) {
        storageVerified = false;
      }
    }

    const allOk = domOk && styleOk;
    return {
      ok: allOk,
      domOk,
      styleOk,
      storageVerified,
      summary: allOk
        ? (storageVerified
            ? `DOM: ${expectedTheme.toUpperCase()} ✓  •  CSS Palette ✓  •  Saved ✓`
            : `DOM: ${expectedTheme.toUpperCase()} ✓  •  CSS Palette ✓  •  Session-Only`)
        : `Verification failed (DOM=${domAttr || "none"}, Style=${styleOk ? "OK" : "MISMATCH"})`
    };
  }

  /**
   * [06B] GPU-accelerated 60/120 FPS Orbital Percentage Loader controller.
   * Manages SVG ring stroke-dashoffset animation, 3-stage status pills,
   * keyboard-accessible OK confirmation, and 560ms/580ms smooth veil dismissal.
   */
  const PremiumLoader = (() => {
    const CIRC = 2 * Math.PI * 82; // 515.22
    let active = false;
    let currentPct = 0;
    let keyHandler = null;

    const getEls = () => ({
      overlay: document.getElementById("premiumLoadingOverlay"),
      card: document.getElementById("pload-card"),
      pill: document.getElementById("pload-mode-pill"),
      arc: document.getElementById("pload-ring-arc"),
      stop1: document.getElementById("pload-grad-stop-1"),
      stop2: document.getElementById("pload-grad-stop-2"),
      ico: document.getElementById("pload-center-ico"),
      pct: document.getElementById("pload-pct"),
      ringSub: document.getElementById("pload-ring-sub"),
      title: document.getElementById("pload-title"),
      sub: document.getElementById("pload-sub"),
      barFill: document.getElementById("pload-bar-fill"),
      barLeft: document.getElementById("pload-bar-left"),
      barRight: document.getElementById("pload-bar-right"),
      verifyStrip: document.getElementById("pload-verify-strip"),
      verifyIco: document.getElementById("pload-verify-ico"),
      verifyText: document.getElementById("pload-verify-text"),
      actionWrap: document.getElementById("pload-action-wrap"),
      okBtn: document.getElementById("btn-pload-ok"),
      okLabel: document.getElementById("btn-pload-ok-label"),
      footer: document.getElementById("pload-footer"),
      stepRows: Array.from(document.querySelectorAll("[data-pload-step]"))
    });

    function paintPct(val) {
      const els = getEls();
      const clamped = Math.max(0, Math.min(100, val));
      const rounded = Math.round(clamped);
      if (els.pct) els.pct.textContent = `${rounded}%`;
      if (els.barFill) els.barFill.style.transform = `scaleX(${(clamped / 100).toFixed(4)}) translateZ(0)`;
      if (els.barRight) els.barRight.textContent = `${rounded}% • 60 FPS SYNC`;
      if (els.arc) {
        els.arc.style.strokeDasharray = CIRC.toFixed(2);
        els.arc.style.strokeDashoffset = (CIRC * (1 - clamped / 100)).toFixed(2);
      }
      els.stepRows.forEach(row => {
        if (row.classList.contains("is-active")) {
          const pEl = row.querySelector(".pload-step-pill");
          if (pEl) pEl.textContent = `${rounded}%`;
        }
      });
    }

    function applyStepStates(states) {
      const els = getEls();
      els.stepRows.forEach((row, i) => {
        const st = states[i] || "wait";
        row.classList.remove("is-done", "is-active", "is-wait", "is-err");
        row.classList.add(
          st === "done" ? "is-done" : (st === "active" ? "is-active" : (st === "err" ? "is-err" : "is-wait"))
        );
        const dot = row.querySelector(".pload-step-dot i");
        const pill = row.querySelector(".pload-step-pill");
        if (dot) {
          dot.className = st === "done"
            ? "bi bi-check-lg"
            : (st === "active" ? "bi bi-record-fill" : (st === "err" ? "bi bi-x-lg" : "bi bi-circle"));
        }
        if (pill) {
          pill.textContent = st === "done" ? "DONE" : (st === "active" ? `${Math.round(currentPct)}%` : (st === "err" ? "FAIL" : "NEXT"));
        }
      });
    }

    function animatePctSmooth(toPct, durationMs) {
      const fromPct = currentPct;
      const clampedTo = Math.max(fromPct, Math.min(100, toPct));
      if (durationMs <= 0 || Math.abs(clampedTo - fromPct) < 0.05) {
        currentPct = clampedTo;
        paintPct(currentPct);
        return Promise.resolve();
      }
      return new Promise(resolve => {
        const startTs = performance.now();
        function frame(now) {
          if (!active) { resolve(); return; }
          const t = Math.min(1, (now - startTs) / durationMs);
          const eased = t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
          currentPct = fromPct + (clampedTo - fromPct) * eased;
          paintPct(currentPct);
          if (t < 1) requestAnimationFrame(frame);
          else { currentPct = clampedTo; paintPct(currentPct); resolve(); }
        }
        requestAnimationFrame(frame);
      });
    }

    function detachConfirmListeners() {
      const els = getEls();
      if (els.okBtn) els.okBtn.onclick = null;
      if (keyHandler) {
        document.removeEventListener("keydown", keyHandler);
        keyHandler = null;
      }
    }

    async function hideOverlaySmooth() {
      const els = getEls();
      detachConfirmListeners();
      if (els.overlay) {
        els.overlay.classList.remove("is-visible");
        els.overlay.setAttribute("aria-hidden", "true");
      }
      await waitMs(580);
      if (els.card) els.card.classList.remove("is-verified-ok", "is-verified-err");
      if (els.verifyStrip) els.verifyStrip.classList.add("hidden");
      if (els.actionWrap) els.actionWrap.classList.add("hidden");
      active = false;
    }

    return {
      isActive: () => active,
      async start({ loaderTheme, modePill, iconClass, title, sub, ringSub, steps, footer, grad1, grad2 }) {
        const els = getEls();
        if (!els.overlay) return;
        detachConfirmListeners();
        active = true;
        currentPct = 0;
        els.overlay.setAttribute("data-loader-theme", loaderTheme === "light" ? "light" : "dark");
        els.overlay.setAttribute("aria-hidden", "false");
        if (els.card) els.card.classList.remove("is-verified-ok", "is-verified-err");
        if (els.verifyStrip) { els.verifyStrip.classList.add("hidden"); els.verifyStrip.classList.remove("is-err"); }
        if (els.actionWrap) els.actionWrap.classList.add("hidden");
        if (els.pill) els.pill.textContent = modePill || "PROCESSING";
        if (els.ico) els.ico.className = `bi ${iconClass || "bi-stars"} pload-center-ico`;
        if (els.title) els.title.textContent = title || "Please Wait...";
        if (els.sub) els.sub.textContent = sub || "";
        if (els.ringSub) els.ringSub.textContent = ringSub || "STARTING";
        if (els.footer) els.footer.textContent = footer || "Progress stays safely auto-saved • Zero flicker transition";
        if (els.stop1 && grad1) els.stop1.setAttribute("stop-color", grad1);
        if (els.stop2 && grad2) els.stop2.setAttribute("stop-color", grad2);
        if (els.barLeft) els.barLeft.textContent = "STAGE 1 / 3 • INITIALIZING";
        if (Array.isArray(steps)) {
          els.stepRows.forEach((row, i) => {
            const t = row.querySelector(".pload-step-text");
            if (t && steps[i]) t.textContent = steps[i];
          });
        }
        applyStepStates(["active", "wait", "wait"]);
        paintPct(0);
        await nextFrame();
        els.overlay.classList.add("is-visible");
        await waitMs(480);
      },
      async animateTo(pct, durationMs = 340, { sub, barLeft, ringSub, stepStates, loaderTheme, grad1, grad2 } = {}) {
        if (!active) return;
        const els = getEls();
        if (sub && els.sub) els.sub.textContent = sub;
        if (barLeft && els.barLeft) els.barLeft.textContent = barLeft;
        if (ringSub && els.ringSub) els.ringSub.textContent = ringSub;
        if (loaderTheme && els.overlay) els.overlay.setAttribute("data-loader-theme", loaderTheme === "light" ? "light" : "dark");
        if (els.stop1 && grad1) els.stop1.setAttribute("stop-color", grad1);
        if (els.stop2 && grad2) els.stop2.setAttribute("stop-color", grad2);
        if (stepStates) applyStepStates(stepStates);
        await animatePctSmooth(pct, durationMs);
      },
      async awaitConfirm({ ok = true, modePill, title, sub, ringSub, verifyText, btnText = "OK • Continue", footer } = {}) {
        if (!active) return;
        const els = getEls();
        await animatePctSmooth(100, 580);
        applyStepStates(ok ? ["done", "done", "done"] : ["done", "done", "err"]);
        if (els.card) {
          els.card.classList.remove("is-verified-ok", "is-verified-err");
          els.card.classList.add(ok ? "is-verified-ok" : "is-verified-err");
        }
        if (modePill && els.pill) els.pill.textContent = modePill;
        if (els.ico) els.ico.className = `bi ${ok ? "bi-patch-check-fill" : "bi-exclamation-triangle-fill"} pload-center-ico`;
        if (els.stop1) els.stop1.setAttribute("stop-color", ok ? "#10b981" : "#f43f5e");
        if (els.stop2) els.stop2.setAttribute("stop-color", ok ? "#38bdf8" : "#f59e0b");
        if (els.ringSub) els.ringSub.textContent = ringSub || (ok ? "VERIFIED" : "FAILED");
        if (title && els.title) els.title.textContent = title;
        if (sub && els.sub) els.sub.textContent = sub;
        if (els.barLeft) els.barLeft.textContent = ok ? "VALIDATION PASSED • READY" : "VALIDATION FAILED • CHECK STATUS";
        if (els.barRight) els.barRight.textContent = ok ? "100% • VERIFIED OK" : "CHECK FAILED";
        if (footer && els.footer) els.footer.textContent = footer;

        if (els.verifyStrip) {
          els.verifyStrip.classList.remove("hidden", "is-err");
          if (!ok) els.verifyStrip.classList.add("is-err");
          if (els.verifyIco) els.verifyIco.className = ok ? "bi bi-patch-check-fill" : "bi bi-shield-exclamation";
          if (els.verifyText) els.verifyText.textContent = verifyText || (ok ? "All checks passed" : "Verification failed");
        }
        if (els.okLabel) els.okLabel.textContent = btnText;
        if (els.actionWrap) els.actionWrap.classList.remove("hidden");
        if (els.okBtn) setTimeout(() => { try { els.okBtn.focus(); } catch (_) {} }, 60);

        await new Promise(resolve => {
          if (els.okBtn) els.okBtn.onclick = () => resolve();
          keyHandler = e => {
            if (e.key === "Enter" || e.key === "Escape") {
              e.preventDefault();
              resolve();
            }
          };
          document.addEventListener("keydown", keyHandler);
        });
        await hideOverlaySmooth();
      },
      async finish(finalSub = "Completed smoothly!") {
        if (!active) return;
        const els = getEls();
        if (els.sub) els.sub.textContent = finalSub;
        if (els.barLeft) els.barLeft.textContent = "STAGE 3 / 3 • COMPLETE";
        if (els.ringSub) els.ringSub.textContent = "COMPLETE";
        applyStepStates(["done", "done", "done"]);
        await animatePctSmooth(100, 240);
        await waitMs(180);
        await hideOverlaySmooth();
      },
      abort() {
        detachConfirmListeners();
        active = false;
        const els = getEls();
        if (els.overlay) {
          els.overlay.classList.remove("is-visible");
          els.overlay.setAttribute("aria-hidden", "true");
        }
        if (els.card) els.card.classList.remove("is-verified-ok", "is-verified-err");
        if (els.verifyStrip) els.verifyStrip.classList.add("hidden");
        if (els.actionWrap) els.actionWrap.classList.add("hidden");
      }
    };
  })();

  // ---------- Theme Switcher (Dark Default <-> Light Theme, Ultra-Smooth Freeze-Swap + Real Validation + OK) ----------
  function applyTheme(themeName) {
    const normalized = themeName === "light" ? "light" : "dark";
    state.theme = normalized;
    document.documentElement.setAttribute("data-theme", normalized);
    const ico = document.getElementById("theme-toggle-icon");
    const lbl = document.getElementById("theme-toggle-label");
    const btn = document.getElementById("btn-theme-toggle");
    if (ico) ico.className = normalized === "light" ? "bi bi-sun-fill" : "bi bi-moon-stars-fill";
    if (lbl) lbl.textContent = normalized === "light" ? "Light" : "Dark";
    if (btn) btn.setAttribute("aria-pressed", String(normalized === "light"));
  }

  /**
   * [06C] Zero-flicker Theme Switcher orchestrator:
   *   - Locks silk curtain to starting theme (0 mid-loading black <-> white flash)
   *   - Silently applies targetTheme behind opaque veil using .theme-switching guard
   *   - Runs verifyThemeApplied() and waits for explicit user OK / Enter dismissal
   */
  async function switchThemeWithLoader(targetTheme) {
    if (PremiumLoader.isActive()) return;
    const toLight = targetTheme === "light";
    // Lock curtain to the CURRENT theme for the entire loading sequence so the screen
    // NEVER flashes or shifts black <-> white mid-loading! The new theme is revealed
    // cleanly in a single 580ms dissolve ONLY after the user clicks OK.
    const stableCurtainTheme = state.theme === "light" ? "light" : "dark";

    await PremiumLoader.start({
      loaderTheme: stableCurtainTheme,
      modePill: toLight ? "THEME ENGINE • ROYAL PORCELAIN" : "THEME ENGINE • OBSIDIAN NOIR",
      iconClass: toLight ? "bi-sun-fill" : "bi-moon-stars-fill",
      title: toLight ? "Preparing Light Theme..." : "Preparing Dark Theme...",
      sub: toLight
        ? "Loading Royal Porcelain & Antique Brass WCAG AAA color tokens..."
        : "Loading Obsidian Sapphire & Brushed Gold Noir palette...",
      ringSub: "PREPARING",
      grad1: toLight ? "#0284c7" : "#38bdf8",
      grad2: toLight ? "#d97706" : "#eab308",
      steps: toLight
        ? [
            "Prepare Royal Porcelain palette & lock background surfaces",
            "Synchronize all 10 guide tabs, Cinema Player & contrast layers",
            "Verify live DOM theme, computed colors & saved preference"
          ]
        : [
            "Prepare Obsidian Noir palette & lock background surfaces",
            "Synchronize all 10 guide tabs, Cinema Player & specular glass",
            "Verify live DOM theme, computed colors & saved preference"
          ],
      footer: "Screen stays calm and steady while the new theme renders behind the curtain"
    });

    // Stage 1: Calm, readable human-paced preparation (0% -> 34%)
    await PremiumLoader.animateTo(34, 820, {
      barLeft: "STAGE 1 / 3 • PALETTE PREPARED",
      stepStates: ["active", "wait", "wait"]
    });
    await waitMs(220);

    // Silent instant freeze-swap completely hidden behind the 100% opaque, unchanged curtain!
    document.documentElement.classList.add("theme-switching");
    applyTheme(targetTheme);
    void document.documentElement.offsetHeight;
    await nextFrame();
    await nextFrame();
    document.documentElement.classList.remove("theme-switching");

    // Stage 2: Smooth surface synchronization (34% -> 76%) — curtain NEVER changes color!
    await PremiumLoader.animateTo(76, 980, {
      sub: toLight
        ? "Applying Royal Porcelain surfaces across all 10 tabs & high-contrast typography..."
        : "Applying Obsidian Noir glass & brushed gold accents across all 10 tabs...",
      barLeft: "STAGE 2 / 3 • SURFACES SYNCHRONIZED",
      ringSub: "SYNCING",
      stepStates: ["done", "active", "wait"]
    });
    await waitMs(240);

    // Stage 3: Persist preference & run real 3-point validation (76% -> 94% -> 100%)
    let savedOk = false;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      savedOk = true;
    } catch (_) {
      savedOk = false;
    }
    await PremiumLoader.animateTo(92, 520, {
      sub: "Running live DOM, computed luminance & localStorage integrity checks...",
      barLeft: "STAGE 3 / 3 • VERIFYING INTEGRITY",
      ringSub: "VERIFYING",
      stepStates: ["done", "done", "active"]
    });
    await waitMs(180);

    const check = verifyThemeApplied(targetTheme, savedOk);

    await PremiumLoader.awaitConfirm({
      ok: check.ok,
      modePill: check.ok
        ? (toLight ? "READY • ROYAL PORCELAIN LIGHT" : "READY • OBSIDIAN NOIR DARK")
        : "THEME VALIDATION WARNING",
      title: check.ok
        ? (toLight ? "Light Theme Ready!" : "Dark Theme Ready!")
        : "Theme Verification Detected an Issue",
      sub: check.ok
        ? (toLight
            ? "All 10 tabs, Backgrounds, Special Tools, Fun Facts, Cinema Player & WCAG AAA contrast are ready."
            : "All 10 tabs, Backgrounds, Special Tools, Fun Facts, Obsidian Noir glass & Cinema Player are ready.")
        : "Theme attribute or CSS surface did not match expected values. Please reload if needed.",
      ringSub: check.ok ? "VERIFIED" : "CHECK",
      verifyText: check.summary,
      btnText: check.ok ? (toLight ? "OK • Reveal Light Theme" : "OK • Reveal Dark Theme") : "OK • Close",
      footer: check.ok
        ? "Press OK or Enter to smoothly unveil the updated workspace"
        : "Your walkthrough progress remains safely intact"
    });
    showToast(check.ok
      ? (toLight ? "Light Theme verified & active" : "Dark Theme verified & active")
      : "Theme switch completed with warning");
  }

  function initThemeSwitcher() {
    applyTheme(state.theme === "light" ? "light" : "dark");
    const btn = document.getElementById("btn-theme-toggle");
    if (btn) {
      btn.addEventListener("click", () => {
        const next = state.theme === "light" ? "dark" : "light";
        switchThemeWithLoader(next);
      });
    }
  }

  // ---------- Hardened Backup Security v24 (24 KB Objective Cap + Recursive Anti-Pollution + SHA-256 + Optional AES-256-GCM + Atomic Rollback) ----------
  const BACKUP_FORMAT = "CONAN_RONDO_100_BACKUP";
  const BACKUP_SCHEMA_VERSION = 24;
  const BACKUP_SEAL_PEPPER_V24 = "CONAN_RONDO_BLUE_JEWEL_INTEGRITY_V24";
  const LEGACY_BACKUP_PEPPER_V15 = "CONAN_RONDO_BLUE_JEWEL_INTEGRITY_V15";
  const LEGACY_BACKUP_PEPPER_V13 = "CONAN_RONDO_BLUE_JEWEL_INTEGRITY_V13";
  // Objective cap: 100% maxed-out state is ~11.5 KB pretty plaintext / ~9.9 KB encrypted -> 24 KB strict ceiling (10.7x tighter than v23)
  const MAX_SAVE_BYTES = 24576;
  const MAX_JSON_DEPTH = 4;
  const PBKDF2_ITERATIONS = 250000;
  const DANGEROUS_KEYS = new Set(["__proto__", "constructor", "prototype"]);

  // Pure JS FIPS 180-4 SHA-256 (works identically on GitHub Pages HTTPS & local file://)
  /**
   * [07A] Pure-JS FIPS 180-4 SHA-256 implementation so backup tamper seals
   * work identically on both HTTPS (GitHub Pages) and local file:// origins.
   */
  function sha256Hex(str) {
    const bytes = new TextEncoder().encode(str);
    const K = [
      0x428a2f98,0x71374491,0xb5c0fbcf,0xe9b5dba5,0x3956c25b,0x59f111f1,0x923f82a4,0xab1c5ed5,
      0xd807aa98,0x12835b01,0x243185be,0x550c7dc3,0x72be5d74,0x80deb1fe,0x9bdc06a7,0xc19bf174,
      0xe49b69c1,0xefbe4786,0x0fc19dc6,0x240ca1cc,0x2de92c6f,0x4a7484aa,0x5cb0a9dc,0x76f988da,
      0x983e5152,0xa831c66d,0xb00327c8,0xbf597fc7,0xc6e00bf3,0xd5a79147,0x06ca6351,0x14292967,
      0x27b70a85,0x2e1b2138,0x4d2c6dfc,0x53380d13,0x650a7354,0x766a0abb,0x81c2c92e,0x92722c85,
      0xa2bfe8a1,0xa81a664b,0xc24b8b70,0xc76c51a3,0xd192e819,0xd6990624,0xf40e3585,0x106aa070,
      0x19a4c116,0x1e376c08,0x2748774c,0x34b0bcb5,0x391c0cb3,0x4ed8aa4a,0x5b9cca4f,0x682e6ff3,
      0x748f82ee,0x78a5636f,0x84c87814,0x8cc70208,0x90befffa,0xa4506ceb,0xbef9a3f7,0xc67178f2
    ];
    const H = [0x6a09e667,0xbb67ae85,0x3c6ef372,0xa54ff53a,0x510e527f,0x9b05688c,0x1f83d9ab,0x5be0cd19];
    const bitLen = bytes.length * 8;
    const totalLen = Math.ceil((bytes.length + 9) / 64) * 64;
    const padded = new Uint8Array(totalLen);
    padded.set(bytes);
    padded[bytes.length] = 0x80;
    const dv = new DataView(padded.buffer);
    dv.setUint32(totalLen - 8, Math.floor(bitLen / 0x100000000), false);
    dv.setUint32(totalLen - 4, bitLen >>> 0, false);
    const w = new Uint32Array(64);
    const rotr = (x, n) => (x >>> n) | (x << (32 - n));
    for (let off = 0; off < totalLen; off += 64) {
      for (let i = 0; i < 16; i++) w[i] = dv.getUint32(off + i * 4, false);
      for (let i = 16; i < 64; i++) {
        const s0 = rotr(w[i - 15], 7) ^ rotr(w[i - 15], 18) ^ (w[i - 15] >>> 3);
        const s1 = rotr(w[i - 2], 17) ^ rotr(w[i - 2], 19) ^ (w[i - 2] >>> 10);
        w[i] = (w[i - 16] + s0 + w[i - 7] + s1) >>> 0;
      }
      let [a, b, c, d, e, f, g, h] = H;
      for (let i = 0; i < 64; i++) {
        const S1 = rotr(e, 6) ^ rotr(e, 11) ^ rotr(e, 25);
        const ch = (e & f) ^ ((~e) & g);
        const t1 = (h + S1 + ch + K[i] + w[i]) >>> 0;
        const S0 = rotr(a, 2) ^ rotr(a, 13) ^ rotr(a, 22);
        const maj = (a & b) ^ (a & c) ^ (b & c);
        const t2 = (S0 + maj) >>> 0;
        h = g; g = f; f = e; e = (d + t1) >>> 0;
        d = c; c = b; b = a; a = (t1 + t2) >>> 0;
      }
      H[0]=(H[0]+a)>>>0; H[1]=(H[1]+b)>>>0; H[2]=(H[2]+c)>>>0; H[3]=(H[3]+d)>>>0;
      H[4]=(H[4]+e)>>>0; H[5]=(H[5]+f)>>>0; H[6]=(H[6]+g)>>>0; H[7]=(H[7]+h)>>>0;
    }
    return H.map(v => v.toString(16).padStart(8, "0")).join("");
  }

  function timingSafeEqual(a, b) {
    if (typeof a !== "string" || typeof b !== "string" || a.length !== b.length) return false;
    let diff = 0;
    for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
    return diff === 0;
  }

  function canonicalJson(val) {
    if (val === null || typeof val !== "object") return JSON.stringify(val);
    if (Array.isArray(val)) return "[" + val.map(canonicalJson).join(",") + "]";
    const keys = Object.keys(val).sort();
    return "{" + keys.map(k => JSON.stringify(k) + ":" + canonicalJson(val[k])).join(",") + "}";
  }

  function isPlainObject(v) {
    if (!v || typeof v !== "object" || Array.isArray(v)) return false;
    const proto = Object.getPrototypeOf(v);
    return proto === Object.prototype || proto === null;
  }

  // Recursive Anti-Prototype Pollution + Depth-Bounded Safe JSON Parser
  /**
   * [07B] Recursive anti-prototype-pollution & depth-cap sanitizer.
   * Rejects __proto__, constructor, prototype keys and JSON nesting > MAX_JSON_DEPTH.
   */
  function sanitizeParsedTree(node, depth) {
    if (depth > MAX_JSON_DEPTH) {
      throw new Error("Excessive JSON nesting depth detected — upload blocked for safety.");
    }
    if (node === null || typeof node !== "object") return node;
    if (Array.isArray(node)) {
      throw new Error("Unexpected array structure in backup file.");
    }
    const clean = Object.create(null);
    for (const key of Object.keys(node)) {
      if (DANGEROUS_KEYS.has(key)) {
        throw new Error(`Dangerous key ("${key}") detected — prototype pollution blocked.`);
      }
      clean[key] = sanitizeParsedTree(node[key], depth + 1);
    }
    return clean;
  }

  function safeJsonParse(rawText) {
    if (typeof rawText !== "string" || rawText.length === 0 || rawText.length > MAX_SAVE_BYTES) {
      throw new Error(`Backup payload exceeds the strict ${Math.round(MAX_SAVE_BYTES / 1024)} KB size limit.`);
    }
    if (/\u0000/.test(rawText) || /<\s*\/?\s*(?:script|iframe|svg|object|embed)\b/i.test(rawText) || /"(?:__proto__|constructor|prototype)"\s*:/.test(rawText)) {
      throw new Error("Malicious code or injection pattern detected inside the .json file! Upload blocked for security.");
    }
    let parsed;
    try {
      parsed = JSON.parse(rawText, (k, v) => {
        if (DANGEROUS_KEYS.has(k)) throw new Error(`Dangerous key ("${k}") blocked.`);
        return v;
      });
    } catch (err) {
      if (err && /Dangerous key/.test(err.message)) throw err;
      throw new Error("File content is not valid JSON (syntax error or corrupted file).");
    }
    if (!isPlainObject(parsed)) {
      throw new Error("Invalid JSON root — must be an official backup object.");
    }
    return sanitizeParsedTree(parsed, 0);
  }

  // Web Crypto API helpers (AES-256-GCM + PBKDF2-HMAC-SHA256)
  function isWebCryptoAvailable() {
    return Boolean(window.isSecureContext && window.crypto && window.crypto.subtle && window.crypto.getRandomValues);
  }

  function bytesToBase64(bytes) {
    let bin = "";
    for (let i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
    return btoa(bin);
  }

  function base64ToBytes(b64) {
    if (typeof b64 !== "string" || !/^[A-Za-z0-9+/]+=*$/.test(b64)) {
      throw new Error("Malformed Base64 cryptographic field.");
    }
    const bin = atob(b64);
    const out = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
    return out;
  }

  async function deriveAesKey(passphrase, saltBytes, iterations) {
    const baseKey = await window.crypto.subtle.importKey(
      "raw",
      new TextEncoder().encode(passphrase),
      "PBKDF2",
      false,
      ["deriveKey"]
    );
    return window.crypto.subtle.deriveKey(
      { name: "PBKDF2", salt: saltBytes, iterations, hash: "SHA-256" },
      baseKey,
      { name: "AES-GCM", length: 256 },
      false,
      ["encrypt", "decrypt"]
    );
  }

  /**
   * [07C] Optional AES-256-GCM authenticated encryption envelope using
   * PBKDF2-HMAC-SHA256 (250,000 iterations, random 16B salt + 12B IV).
   */
  async function encryptBackupEnvelope(cleanPayload, exportedAt, passphrase) {
    const inner = {
      data: cleanPayload,
      integrity: sha256Hex(canonicalJson(cleanPayload) + "|" + BACKUP_SEAL_PEPPER_V24)
    };
    const salt = window.crypto.getRandomValues(new Uint8Array(16));
    const iv = window.crypto.getRandomValues(new Uint8Array(12));
    const key = await deriveAesKey(passphrase, salt, PBKDF2_ITERATIONS);
    const plainBytes = new TextEncoder().encode(JSON.stringify(inner));
    const cipherBuf = await window.crypto.subtle.encrypt({ name: "AES-GCM", iv }, key, plainBytes);
    return {
      format: BACKUP_FORMAT,
      schemaVersion: BACKUP_SCHEMA_VERSION,
      exportedAt,
      encrypted: true,
      crypto: {
        alg: "AES-256-GCM",
        kdf: "PBKDF2-SHA256",
        iter: PBKDF2_ITERATIONS,
        salt: bytesToBase64(salt),
        iv: bytesToBase64(iv)
      },
      ct: bytesToBase64(new Uint8Array(cipherBuf))
    };
  }

  async function decryptBackupEnvelope(env, passphrase) {
    if (!isWebCryptoAvailable()) {
      throw new Error("Encrypted backups require a secure HTTPS context (e.g. GitHub Pages or localhost) with Web Crypto API enabled.");
    }
    const c = env.crypto;
    if (!isPlainObject(c)) throw new Error("Encrypted backup metadata is missing or invalid.");
    const expectedCryptoKeys = ["alg", "iter", "iv", "kdf", "salt"];
    const actualCryptoKeys = Object.keys(c).sort();
    if (expectedCryptoKeys.length !== actualCryptoKeys.length || expectedCryptoKeys.some((k, i) => k !== actualCryptoKeys[i])) {
      throw new Error("Encrypted backup cryptographic header was altered.");
    }
    if (c.alg !== "AES-256-GCM" || c.kdf !== "PBKDF2-SHA256") {
      throw new Error("Unsupported encryption algorithm in backup file.");
    }
    if (!Number.isInteger(c.iter) || c.iter < 100000 || c.iter > 500000) {
      throw new Error("Invalid PBKDF2 iteration count in backup header.");
    }
    const salt = base64ToBytes(c.salt);
    const iv = base64ToBytes(c.iv);
    const ct = base64ToBytes(env.ct);
    if (salt.length !== 16 || iv.length !== 12 || ct.length < 24 || ct.length > MAX_SAVE_BYTES) {
      throw new Error("Corrupted or out-of-bounds encrypted payload.");
    }
    const key = await deriveAesKey(passphrase, salt, c.iter);
    let plainBuf;
    try {
      plainBuf = await window.crypto.subtle.decrypt({ name: "AES-GCM", iv }, key, ct);
    } catch (_) {
      throw new Error("Incorrect passphrase or tampered/corrupted encrypted backup file.");
    }
    const plainText = new TextDecoder().decode(plainBuf);
    const inner = safeJsonParse(plainText);
    const innerKeys = Object.keys(inner).sort();
    if (innerKeys.length !== 2 || innerKeys[0] !== "data" || innerKeys[1] !== "integrity") {
      throw new Error("Decrypted payload structure is invalid.");
    }
    if (typeof inner.integrity !== "string" || !/^[a-f0-9]{64}$/.test(inner.integrity)) {
      throw new Error("Decrypted SHA-256 integrity seal is malformed.");
    }
    const verifiedState = validateStatePayload(inner.data, env.schemaVersion);
    const computedHash = sha256Hex(canonicalJson(inner.data) + "|" + BACKUP_SEAL_PEPPER_V24);
    if (!timingSafeEqual(computedHash, inner.integrity)) {
      throw new Error("SHA-256 integrity seal mismatch after decryption.");
    }
    return verifiedState;
  }

  // Exact whitelist sets derived directly from guide-data.js
  const VALID_SETS = (() => {
    const stepIds = new Set();
    const substepIds = new Set();
    const chapterIds = new Set();
    const heartIds = new Set();
    const flowchartIds = new Set();
    (DATA.chapters || []).forEach(ch => {
      chapterIds.add(ch.id);
      (ch.steps || []).forEach(st => {
        stepIds.add(st.id);
        if (st.substeps && st.substeps.length) {
          st.substeps.forEach((_, idx) => substepIds.add(`${st.id}_${idx}`));
        }
        if (st.heartId) heartIds.add(st.heartId);
        if (st.flowchart && st.flowchart.id) flowchartIds.add(st.flowchart.id);
      });
    });
    ((DATA.memories && DATA.memories.eventCGs) || []).forEach(ev => {
      (ev.choices || []).forEach(c => { if (c && c.id) heartIds.add(c.id); });
    });
    const kwIds = new Set(Object.keys(kwById));
    const puzzleIds = new Set((DATA.puzzles || []).map(p => String(p.id)));
    const floorplanIds = new Set((DATA.floorplans || []).map(fp => String(fp.id)));
    const examIds = new Set((DATA.conanExam || []).map(q => String(q.id)));
    const movieIds = new Set((DATA.moviePuzzles || []).map((_, i) => String(i)));
    const kwChapters = new Set(["ch1", "ch2", "ch3", "ch4", "ch5", "ch6"]);
    const charChapters = new Set(["ch0", "ch1", "ch2", "ch3", "ch4", "ch5", "ch6", "ch7", "all"]);
    const tabIds = new Set(["tab-walkthrough", "tab-keywords", "tab-characters", "tab-puzzles", "tab-floorplan", "tab-memories", "tab-exam", "tab-backgrounds", "tab-tools", "tab-funfacts"]);
    const themes = new Set(["dark", "light"]);
    return { stepIds, substepIds, chapterIds, heartIds, flowchartIds, kwIds, puzzleIds, floorplanIds, examIds, movieIds, kwChapters, charChapters, tabIds, themes };
  })();

  function validateBoolMap(obj, allowedSet, fieldName) {
    if (!isPlainObject(obj)) throw new Error(`Field "${fieldName}" must be a valid boolean map object.`);
    const clean = Object.create(null);
    const keys = Object.keys(obj);
    if (keys.length > allowedSet.size) {
      throw new Error(`Field "${fieldName}" exceeds maximum allowed entries.`);
    }
    for (const key of keys) {
      if (DANGEROUS_KEYS.has(key)) {
        throw new Error(`Dangerous key ("${key}") detected — potential injection blocked.`);
      }
      if (!allowedSet.has(key)) {
        throw new Error(`Unrecognized ID ("${key}") found in "${fieldName}" — file contents appear added or modified.`);
      }
      if (obj[key] !== true) {
        throw new Error(`Invalid value at "${fieldName}.${key}" — only boolean true values are allowed.`);
      }
      clean[key] = true;
    }
    return Object.assign({}, clean);
  }

  /**
   * [07D] Strict schema validator enforcing boolean-map allowlists, activeChapter
   * bounds, and the 10-tab activeTab whitelist before atomic state commit.
   */
  function validateStatePayload(rawObj, schemaVer = BACKUP_SCHEMA_VERSION) {
    if (!isPlainObject(rawObj)) throw new Error("Invalid backup payload structure.");
    const requiredKeys = Object.keys(defaultState())
      .filter(k => {
        if (schemaVer === 13 && (k === "substeps" || k === "theme")) return false;
        if (schemaVer === 15 && k === "theme") return false;
        return true;
      })
      .sort();
    const actualKeys = Object.keys(rawObj).sort();
    if (requiredKeys.length !== actualKeys.length || requiredKeys.some((k, i) => k !== actualKeys[i])) {
      const extra = actualKeys.filter(k => !requiredKeys.includes(k));
      const missing = requiredKeys.filter(k => !actualKeys.includes(k));
      if (extra.length) throw new Error(`Modified JSON structure — unauthorized extra field(s) detected: ${extra.slice(0, 3).join(", ")}.`);
      throw new Error(`Incomplete JSON structure — required field(s) missing: ${missing.slice(0, 3).join(", ")}.`);
    }
    if (!VALID_SETS.chapterIds.has(rawObj.activeChapter)) throw new Error("Invalid activeChapter value.");
    if (!VALID_SETS.tabIds.has(rawObj.activeTab)) throw new Error("Invalid activeTab value.");
    if (!VALID_SETS.kwChapters.has(rawObj.activeKwChapter)) throw new Error("Invalid activeKwChapter value.");
    if (!VALID_SETS.charChapters.has(rawObj.activeCharChapter)) throw new Error("Invalid activeCharChapter value.");
    if (typeof rawObj.spoilerShield !== "boolean") throw new Error("Field spoilerShield must be a boolean.");
    if (typeof rawObj.hideCompleted !== "boolean") throw new Error("Field hideCompleted must be a boolean.");
    const themeVal = schemaVer >= 24 ? rawObj.theme : (state.theme || "dark");
    if (!VALID_SETS.themes.has(themeVal)) throw new Error("Invalid theme value (must be 'dark' or 'light').");

    return {
      steps: validateBoolMap(rawObj.steps, VALID_SETS.stepIds, "steps"),
      substeps: schemaVer === 13 ? {} : validateBoolMap(rawObj.substeps || {}, VALID_SETS.substepIds, "substeps"),
      keywords: validateBoolMap(rawObj.keywords, VALID_SETS.kwIds, "keywords"),
      puzzles: validateBoolMap(rawObj.puzzles, VALID_SETS.puzzleIds, "puzzles"),
      heartChoices: validateBoolMap(rawObj.heartChoices, VALID_SETS.heartIds, "heartChoices"),
      floorplans: validateBoolMap(rawObj.floorplans, VALID_SETS.floorplanIds, "floorplans"),
      flowcharts: validateBoolMap(rawObj.flowcharts, VALID_SETS.flowchartIds, "flowcharts"),
      exam: validateBoolMap(rawObj.exam, VALID_SETS.examIds, "exam"),
      movies: validateBoolMap(rawObj.movies, VALID_SETS.movieIds, "movies"),
      activeChapter: rawObj.activeChapter,
      activeTab: rawObj.activeTab,
      activeKwChapter: rawObj.activeKwChapter,
      activeCharChapter: rawObj.activeCharChapter,
      spoilerShield: rawObj.spoilerShield,
      hideCompleted: rawObj.hideCompleted,
      theme: themeVal
    };
  }

  // Zero-XSS DOM Binding for Upload Status Modal (zero innerHTML interpolation)
  function showUploadStatusModal(isSuccess, pillText, title, message, stats = []) {
    const box = document.getElementById("upload-status-box");
    const pill = document.getElementById("upload-status-pill");
    const ttl = document.getElementById("upload-status-title");
    const msg = document.getElementById("upload-status-msg");
    const grid = document.getElementById("upload-stats-grid");
    const btn = document.getElementById("btn-upload-status-ok");
    if (!box) return;

    box.classList.remove("is-success", "is-error");
    void box.offsetWidth;
    box.classList.add(isSuccess ? "is-success" : "is-error");

    pill.textContent = String(pillText || "");
    ttl.textContent = String(title || "");
    msg.textContent = String(message || "");

    while (grid.firstChild) grid.removeChild(grid.firstChild);
    if (Array.isArray(stats) && stats.length) {
      const frag = document.createDocumentFragment();
      stats.forEach(s => {
        const tile = document.createElement("div");
        tile.className = "upload-stat-tile";
        const valEl = document.createElement("div");
        valEl.className = "upload-stat-val";
        valEl.textContent = String(s.val ?? "");
        const lblEl = document.createElement("div");
        lblEl.className = "upload-stat-lbl";
        lblEl.textContent = String(s.lbl ?? "");
        tile.appendChild(valEl);
        tile.appendChild(lblEl);
        frag.appendChild(tile);
      });
      grid.appendChild(frag);
    }

    while (btn.firstChild) btn.removeChild(btn.firstChild);
    const ico = document.createElement("i");
    ico.className = isSuccess ? "bi bi-check2-circle" : "bi bi-shield-exclamation";
    btn.appendChild(ico);
    btn.appendChild(document.createTextNode(isSuccess ? " Continue to Casebook" : " Close & Check File"));

    openModal("uploadStatusModal");
  }

  // Atomic Import Commit with Automatic Rollback on Error (e.g. QuotaExceededError)
  /**
   * [07E] Atomic state import with snapshot backup and automatic rollback if
   * localStorage persistence or UI rehydration throws an exception.
   */
  function commitImportedStateAtomic(verifiedState) {
    const prevStateSnapshot = JSON.parse(JSON.stringify(state));
    let prevStorageRaw = null;
    try { prevStorageRaw = localStorage.getItem(STORAGE_KEY); } catch (_) {}

    try {
      const serialized = JSON.stringify(verifiedState);
      localStorage.setItem(STORAGE_KEY, serialized);
      state = verifiedState;
      applyTheme(state.theme);
      spoilerToggle.checked = state.spoilerShield;
      document.body.classList.toggle("spoiler-shield-on", state.spoilerShield);
      hideCompCb.checked = state.hideCompleted;
      refreshAll();
    } catch (commitErr) {
      // Automatic Rollback to guaranteed clean previous state
      state = prevStateSnapshot;
      try {
        if (prevStorageRaw === null) localStorage.removeItem(STORAGE_KEY);
        else localStorage.setItem(STORAGE_KEY, prevStorageRaw);
      } catch (_) {}
      applyTheme(state.theme);
      spoilerToggle.checked = state.spoilerShield;
      document.body.classList.toggle("spoiler-shield-on", state.spoilerShield);
      hideCompCb.checked = state.hideCompleted;
      refreshAll();
      throw new Error("Could not save restored backup to browser storage (automatic rollback preserved your previous progress).");
    }
  }

  // Passphrase UI helpers for Backup Modal & Decrypt Modal
  function evalPassStrength(pw) {
    if (!pw) return { pct: 0, color: "#f43f5e", label: "Enter passphrase" };
    let score = 0;
    if (pw.length >= 8) score++;
    if (pw.length >= 12) score++;
    if (/[a-z]/.test(pw) && /[A-Z]/.test(pw)) score++;
    if (/\d/.test(pw)) score++;
    if (/[^A-Za-z0-9]/.test(pw)) score++;
    if (pw.length < 8) return { pct: 22, color: "#f43f5e", label: "Too short (<8)" };
    if (score <= 2) return { pct: 48, color: "#f59e0b", label: "Fair" };
    if (score === 3) return { pct: 74, color: "#38bdf8", label: "Strong" };
    return { pct: 100, color: "#10b981", label: "Very Strong" };
  }

  function wireEyeToggle(btnId, inputId) {
    const b = document.getElementById(btnId);
    const inp = document.getElementById(inputId);
    if (!b || !inp) return;
    b.addEventListener("click", () => {
      const nextType = inp.type === "password" ? "text" : "password";
      inp.type = nextType;
      const ic = b.querySelector("i");
      if (ic) ic.className = nextType === "text" ? "bi bi-eye-slash-fill" : "bi bi-eye-fill";
    });
  }

  wireEyeToggle("btn-eye-export-1", "input-export-pass");
  wireEyeToggle("btn-eye-export-2", "input-export-pass-confirm");
  wireEyeToggle("btn-eye-decrypt", "input-decrypt-pass");

  const chkEncrypt = document.getElementById("chk-encrypt-backup");
  const passPanel = document.getElementById("backup-pass-panel");
  const cryptoWarn = document.getElementById("backup-crypto-warn");
  const inpExpPass = document.getElementById("input-export-pass");
  const inpExpPass2 = document.getElementById("input-export-pass-confirm");
  const expPassErr = document.getElementById("export-pass-err");
  const expBtnLbl = document.getElementById("btn-export-label");
  const strBar = document.getElementById("export-pass-strength-bar");
  const strLbl = document.getElementById("export-pass-strength-lbl");

  if (chkEncrypt) {
    if (!isWebCryptoAvailable()) {
      chkEncrypt.disabled = true;
      if (cryptoWarn) cryptoWarn.classList.remove("hidden");
    }
    chkEncrypt.addEventListener("change", () => {
      const on = chkEncrypt.checked && isWebCryptoAvailable();
      if (passPanel) passPanel.classList.toggle("hidden", !on);
      if (expBtnLbl) expBtnLbl.textContent = on ? "Export Encrypted JSON" : "Export Backup JSON";
      if (expPassErr) { expPassErr.textContent = ""; expPassErr.classList.add("hidden"); }
    });
  }
  if (inpExpPass) {
    inpExpPass.addEventListener("input", () => {
      const st = evalPassStrength(inpExpPass.value);
      if (strBar) { strBar.style.width = `${st.pct}%`; strBar.style.backgroundColor = st.color; }
      if (strLbl) strLbl.textContent = st.label;
      if (expPassErr) { expPassErr.textContent = ""; expPassErr.classList.add("hidden"); }
    });
  }
  if (inpExpPass2) {
    inpExpPass2.addEventListener("input", () => {
      if (expPassErr) { expPassErr.textContent = ""; expPassErr.classList.add("hidden"); }
    });
  }

  function formatBackupTimestamp(d) {
    const p = n => String(n).padStart(2, "0");
    return `${d.getUTCFullYear()}${p(d.getUTCMonth() + 1)}${p(d.getUTCDate())}_${p(d.getUTCHours())}${p(d.getUTCMinutes())}${p(d.getUTCSeconds())}`;
  }

  // Backup Export (Signed SHA-256 OR AES-256-GCM + Ultra-Smooth 0-100% Loader + Verified OK)
  document.getElementById("btn-export-json").addEventListener("click", async () => {
    if (PremiumLoader.isActive()) return;
    const useEnc = Boolean(chkEncrypt && chkEncrypt.checked && isWebCryptoAvailable());
    let p1 = "";
    if (useEnc) {
      p1 = inpExpPass ? inpExpPass.value : "";
      const p2 = inpExpPass2 ? inpExpPass2.value : "";
      if (p1.length < 8) {
        if (expPassErr) { expPassErr.textContent = "Passphrase must be at least 8 characters long."; expPassErr.classList.remove("hidden"); }
        return;
      }
      if (p1 !== p2) {
        if (expPassErr) { expPassErr.textContent = "Passphrase and confirmation do not match."; expPassErr.classList.remove("hidden"); }
        return;
      }
    }

    await PremiumLoader.start({
      loaderTheme: state.theme,
      modePill: useEnc ? "SECURE EXPORT • AES-256-GCM + SHA-256" : "SECURE EXPORT • SHA-256 SEALED",
      iconClass: useEnc ? "bi-shield-lock-fill" : "bi-download",
      title: useEnc ? "Exporting Encrypted Backup, Please Wait..." : "Exporting Signed Backup, Please Wait...",
      sub: "Validating whitelist schema & computing canonical SHA-256 seal...",
      ringSub: useEnc ? "ENCRYPTING" : "SEALING",
      grad1: "#38bdf8",
      grad2: "#eab308",
      steps: useEnc
        ? [
            "Validate strict whitelist schema & compute SHA-256 integrity seal",
            "Derive 256-bit key via PBKDF2-HMAC-SHA256 (250,000 rounds)",
            "Encrypt payload with AES-256-GCM & verify output file size"
          ]
        : [
            "Validate strict whitelist schema across all 7 tracker modules",
            "Compute canonical SHA-256 anti-tamper integrity seal",
            "Package signed .JSON & trigger clean memory-safe download"
          ],
      footer: "100% Client-Side Web Crypto API • Memory auto-revoked after save"
    });

    try {
      const cleanPayload = validateStatePayload(Object.assign(defaultState(), state), BACKUP_SCHEMA_VERSION);
      const now = new Date();
      const exportedAt = now.toISOString();
      await PremiumLoader.animateTo(34, 300, {
        barLeft: "STAGE 1 / 3 • SCHEMA VERIFIED",
        stepStates: ["done", "active", "wait"],
        sub: useEnc
          ? "Deriving 256-bit key via PBKDF2-HMAC-SHA256 (250,000 rounds)..."
          : "Signing canonical payload with SHA-256 anti-tamper seal..."
      });

      let envelope;
      if (useEnc) {
        await PremiumLoader.animateTo(62, 220, {
          barLeft: "STAGE 2 / 3 • PBKDF2 KEY DERIVATION",
          stepStates: ["done", "active", "wait"]
        });
        envelope = await encryptBackupEnvelope(cleanPayload, exportedAt, p1);
        if (inpExpPass) inpExpPass.value = "";
        if (inpExpPass2) inpExpPass2.value = "";
        if (strBar) strBar.style.width = "0%";
        if (strLbl) strLbl.textContent = "Enter passphrase";
      } else {
        envelope = {
          format: BACKUP_FORMAT,
          schemaVersion: BACKUP_SCHEMA_VERSION,
          exportedAt,
          encrypted: false,
          data: cleanPayload,
          integrity: sha256Hex(canonicalJson(cleanPayload) + "|" + BACKUP_SEAL_PEPPER_V24)
        };
      }

      const outStr = JSON.stringify(envelope, null, 2);
      const outBytes = new TextEncoder().encode(outStr).length;
      const withinCap = outBytes > 0 && outBytes <= MAX_SAVE_BYTES;

      await PremiumLoader.animateTo(88, 280, {
        barLeft: "STAGE 3 / 3 • PREPARING DOWNLOAD",
        sub: useEnc ? "AES-256-GCM ciphertext sealed! Triggering download..." : "SHA-256 seal attached! Triggering download...",
        stepStates: ["done", "done", "active"]
      });

      const blob = new Blob([outStr], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      const stamp = formatBackupTimestamp(now);
      const fname = useEnc
        ? `conan_rondo_100_progress_${stamp}_encrypted.json`
        : `conan_rondo_100_progress_${stamp}.json`;
      a.download = fname;
      a.click();
      setTimeout(() => URL.revokeObjectURL(url), 1000);

      await PremiumLoader.awaitConfirm({
        ok: withinCap,
        modePill: useEnc ? "EXPORT VERIFIED • AES-256-GCM" : "EXPORT VERIFIED • SHA-256 OK",
        title: useEnc ? "Encrypted Backup Exported!" : "Signed Backup Exported!",
        sub: `File "${fname}" has been generated and downloaded safely.`,
        ringSub: "EXPORTED",
        verifyText: `${(outBytes / 1024).toFixed(2)} KB / ${Math.round(MAX_SAVE_BYTES / 1024)} KB Cap ✓  •  ${useEnc ? "AES-256-GCM + SHA-256 ✓" : "SHA-256 Seal ✓"}`,
        btnText: "OK • Done",
        footer: "Passphrase cleared from memory • Object URL safely revoked"
      });
      showToast(useEnc ? "AES-256-GCM Encrypted Backup .JSON downloaded!" : "Signed Backup .JSON downloaded!");
    } catch (encErr) {
      await PremiumLoader.awaitConfirm({
        ok: false,
        modePill: "EXPORT FAILED",
        title: "Backup Export Failed",
        sub: encErr && encErr.message ? encErr.message : "Could not generate backup file.",
        ringSub: "FAILED",
        verifyText: "Export aborted safely — progress unaffected",
        btnText: "OK • Close"
      });
      if (expPassErr) {
        expPassErr.textContent = "Export failed: " + (encErr && encErr.message ? encErr.message : "Web Crypto error.");
        expPassErr.classList.remove("hidden");
      }
    }
  });

  // Pending encrypted backup state (held only in closure memory during unlock)
  let pendingEncryptedEnv = null;

  function showImportSuccess(verifiedState, modePill, msgText) {
    commitImportedStateAtomic(verifiedState);
    closeModal("backupModal");
    closeModal("decryptBackupModal");
    showUploadStatusModal(
      true,
      modePill,
      "Backup Uploaded Successfully!",
      msgText,
      [
        { val: `${Object.keys(state.steps).length}/${DATA.chapters.reduce((a, c) => a + c.steps.length, 0)}`, lbl: "Steps" },
        { val: `${Object.keys(state.keywords).length}/232`, lbl: "Keywords" },
        { val: `${Object.keys(state.puzzles).length}/24`, lbl: "Puzzles" }
      ]
    );
  }

  // Decrypt modal handlers
  const btnDecryptConfirm = document.getElementById("btn-decrypt-confirm");
  const inpDecryptPass = document.getElementById("input-decrypt-pass");
  const decryptErrEl = document.getElementById("decrypt-pass-err");

  async function runPendingDecryption() {
    if (!pendingEncryptedEnv || PremiumLoader.isActive()) return;
    const pass = inpDecryptPass ? inpDecryptPass.value : "";
    if (!pass) {
      if (decryptErrEl) { decryptErrEl.textContent = "Please enter your backup passphrase."; decryptErrEl.classList.remove("hidden"); }
      return;
    }
    if (decryptErrEl) { decryptErrEl.textContent = ""; decryptErrEl.classList.add("hidden"); }
    if (btnDecryptConfirm) btnDecryptConfirm.disabled = true;

    await PremiumLoader.start({
      loaderTheme: state.theme,
      modePill: "SECURE IMPORT • AES-256-GCM DECRYPTOR",
      iconClass: "bi-unlock-fill",
      title: "Decrypting & Restoring Backup, Please Wait...",
      sub: "Deriving key via PBKDF2-HMAC-SHA256 & verifying GCM auth tag...",
      ringSub: "DECRYPTING",
      grad1: "#059669",
      grad2: "#38bdf8",
      steps: [
        "Derive decryption key (PBKDF2 250,000 rounds) & check GCM tag",
        "Verify SHA-256 tamper seal & strict whitelist IDs",
        "Apply atomic restore to Casebook (auto-rollback armed)"
      ],
      footer: "Zero-XSS DOM binding active • Previous progress snapshotted"
    });

    try {
      await PremiumLoader.animateTo(38, 280, {
        barLeft: "STAGE 1 / 3 • DECRYPTING CIPHERTEXT",
        stepStates: ["active", "wait", "wait"]
      });

      const verifiedState = await decryptBackupEnvelope(pendingEncryptedEnv, pass);

      await PremiumLoader.animateTo(82, 320, {
        barLeft: "STAGE 2 / 3 • SHA-256 & WHITELIST OK",
        sub: "Decryption succeeded! Applying atomic restore...",
        ringSub: "RESTORING",
        stepStates: ["done", "done", "active"]
      });

      pendingEncryptedEnv = null;
      if (inpDecryptPass) inpDecryptPass.value = "";
      commitImportedStateAtomic(verifiedState);
      closeModal("backupModal");
      closeModal("decryptBackupModal");

      await PremiumLoader.finish("Encrypted backup decrypted & restored!");
      showUploadStatusModal(
        true,
        "DECRYPTED AES-256-GCM • SHA-256 OK",
        "Backup Uploaded Successfully!",
        "Your encrypted .json backup was decrypted, verified against tampering, and safely restored.",
        [
          { val: `${Object.keys(state.steps).length}/${DATA.chapters.reduce((a, c) => a + c.steps.length, 0)}`, lbl: "Steps" },
          { val: `${Object.keys(state.keywords).length}/232`, lbl: "Keywords" },
          { val: `${Object.keys(state.puzzles).length}/24`, lbl: "Puzzles" }
        ]
      );
    } catch (err) {
      PremiumLoader.abort();
      if (decryptErrEl) {
        decryptErrEl.textContent = err && err.message ? err.message : "Failed to decrypt backup file.";
        decryptErrEl.classList.remove("hidden");
      }
    } finally {
      if (btnDecryptConfirm) btnDecryptConfirm.disabled = false;
    }
  }

  if (btnDecryptConfirm) btnDecryptConfirm.addEventListener("click", runPendingDecryption);
  if (inpDecryptPass) {
    inpDecryptPass.addEventListener("keydown", e => {
      if (e.key === "Enter") { e.preventDefault(); runPendingDecryption(); }
    });
  }
  const btnDecryptCancel = document.getElementById("btn-decrypt-cancel");
  if (btnDecryptCancel) {
    btnDecryptCancel.addEventListener("click", () => {
      pendingEncryptedEnv = null;
      if (inpDecryptPass) inpDecryptPass.value = "";
    });
  }

  // Backup Import (Strict .JSON + 24 KB Cap + Recursive Anti-Pollution + SHA-256 + AES-256-GCM + Atomic Rollback)
  document.getElementById("input-import-json").addEventListener("change", e => {
    const file = e.target.files[0];
    e.target.value = "";
    if (!file) return;

    if (!/\.json$/i.test(file.name)) {
      closeModal("backupModal");
      showUploadStatusModal(
        false,
        "FORMAT REJECTED",
        "Only .JSON Files Are Allowed!",
        `File "${file.name}" was rejected. Backup import only accepts official .json files exported from this guide.`
      );
      return;
    }
    if (file.size === 0 || file.size > MAX_SAVE_BYTES) {
      closeModal("backupModal");
      showUploadStatusModal(
        false,
        "INVALID FILE SIZE",
        "Backup Upload Rejected",
        `File size is invalid (empty or exceeds the strict ${Math.round(MAX_SAVE_BYTES / 1024)} KB objective limit).`
      );
      return;
    }

    const reader = new FileReader();
    reader.onerror = () => {
      closeModal("backupModal");
      showUploadStatusModal(false, "FILE READ ERROR", "Upload Failed", "Your browser could not read the selected .json file.");
    };
    reader.onload = async () => {
      await PremiumLoader.start({
        loaderTheme: state.theme,
        modePill: "SECURE IMPORT • ZERO-XSS VERIFIER",
        iconClass: "bi-upload",
        title: "Verifying & Importing Backup, Please Wait...",
        sub: "Scanning .JSON structure & blocking prototype pollution...",
        ringSub: "VERIFYING",
        grad1: "#059669",
        grad2: "#0284c7",
        steps: [
          "Enforce .JSON cap (<= 24 KB) & scan for injection / pollution",
          "Verify SHA-256 tamper seal & strict whitelist IDs",
          "Apply atomic restore to Casebook (auto-rollback armed)"
        ],
        footer: "Zero-XSS DOM binding active • Previous progress snapshotted"
      });

      try {
        const rawText = String(reader.result || "");
        const parsed = safeJsonParse(rawText);

        await PremiumLoader.animateTo(36, 280, {
          barLeft: "STAGE 1 / 3 • STRUCTURE CLEAN",
          stepStates: ["done", "active", "wait"],
          sub: "Validating format signature & integrity metadata..."
        });

        if (parsed.format !== BACKUP_FORMAT) {
          throw new Error("Backup format signature does not match this guide.");
        }
        if (typeof parsed.exportedAt !== "string" || !/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(\.\d+)?Z$/.test(parsed.exportedAt)) {
          throw new Error("Invalid backup timestamp format.");
        }

        if (parsed.encrypted === true) {
          const expectedEncKeys = ["crypto", "ct", "encrypted", "exportedAt", "format", "schemaVersion"];
          const actualKeys = Object.keys(parsed).sort();
          if (expectedEncKeys.length !== actualKeys.length || expectedEncKeys.some((k, i) => k !== actualKeys[i])) {
            throw new Error("Encrypted backup structure does not match or fields were added/removed.");
          }
          if (parsed.schemaVersion !== BACKUP_SCHEMA_VERSION) {
            throw new Error("Unsupported encrypted backup schema version.");
          }
          if (!isWebCryptoAvailable()) {
            throw new Error("Cannot decrypt AES-256-GCM backup on an insecure context. Open this guide via HTTPS (GitHub Pages) or localhost.");
          }
          pendingEncryptedEnv = parsed;
          PremiumLoader.abort();
          closeModal("backupModal");
          const fnEl = document.getElementById("decrypt-file-name");
          if (fnEl) fnEl.textContent = file.name;
          if (inpDecryptPass) inpDecryptPass.value = "";
          if (decryptErrEl) { decryptErrEl.textContent = ""; decryptErrEl.classList.add("hidden"); }
          openModal("decryptBackupModal");
          setTimeout(() => { if (inpDecryptPass) inpDecryptPass.focus(); }, 60);
          return;
        }

        const isV24 = parsed.schemaVersion === BACKUP_SCHEMA_VERSION;
        const isLegacy = parsed.schemaVersion === 15 || parsed.schemaVersion === 13;
        if (!isV24 && !isLegacy) {
          throw new Error("Backup schema version does not match this guide.");
        }
        const expectedEnvKeys = isV24
          ? ["data", "encrypted", "exportedAt", "format", "integrity", "schemaVersion"]
          : ["data", "exportedAt", "format", "integrity", "schemaVersion"];
        const actualEnvKeys = Object.keys(parsed).sort();
        if (expectedEnvKeys.length !== actualEnvKeys.length || expectedEnvKeys.some((k, i) => k !== actualEnvKeys[i])) {
          throw new Error("Backup file structure does not match or fields were added/removed. Please use an original .json file exported from this guide.");
        }
        if (isV24 && parsed.encrypted !== false) {
          throw new Error("Invalid encryption flag in backup file.");
        }
        if (typeof parsed.integrity !== "string" || !/^[a-f0-9]{64}$/.test(parsed.integrity)) {
          throw new Error("SHA-256 integrity seal is missing or malformed.");
        }

        const verifiedState = validateStatePayload(parsed.data, parsed.schemaVersion);
        const activePepper = parsed.schemaVersion === 24
          ? BACKUP_SEAL_PEPPER_V24
          : (parsed.schemaVersion === 13 ? LEGACY_BACKUP_PEPPER_V13 : LEGACY_BACKUP_PEPPER_V15);
        const computedHash = sha256Hex(canonicalJson(parsed.data) + "|" + activePepper);
        if (!timingSafeEqual(computedHash, parsed.integrity)) {
          throw new Error("SHA-256 integrity seal MISMATCH! The .json file was modified, had data added, or had fields removed.");
        }

        await PremiumLoader.animateTo(82, 320, {
          barLeft: "STAGE 3 / 3 • ATOMIC STATE COMMIT",
          sub: "SHA-256 seal matched! Applying atomic restore safely...",
          ringSub: "RESTORING",
          stepStates: ["done", "done", "active"]
        });

        commitImportedStateAtomic(verifiedState);
        closeModal("backupModal");
        closeModal("decryptBackupModal");
        await PremiumLoader.finish("Backup verified & restored cleanly!");

        showUploadStatusModal(
          true,
          "VERIFIED CLEAN .JSON • SHA-256 OK",
          "Backup Uploaded Successfully!",
          "Your .json file passed all security & SHA-256 anti-tamper checks with zero unauthorized edits. All progress has been restored.",
          [
            { val: `${Object.keys(state.steps).length}/${DATA.chapters.reduce((a, c) => a + c.steps.length, 0)}`, lbl: "Steps" },
            { val: `${Object.keys(state.keywords).length}/232`, lbl: "Keywords" },
            { val: `${Object.keys(state.puzzles).length}/24`, lbl: "Puzzles" }
          ]
        );
      } catch (err) {
        PremiumLoader.abort();
        closeModal("backupModal");
        showUploadStatusModal(
          false,
          "SECURITY • UPLOAD REJECTED",
          "Invalid or Tampered Backup File",
          err && err.message ? err.message : "The .json file is invalid or does not match the official backup schema."
        );
      }
    };
    reader.readAsText(file);
  });

  document.getElementById("btn-reset-all").addEventListener("click", () => {
    if (!confirm("Reset ALL progress (Walkthrough, 232 Keywords, 24 Puzzles, 15 Affection, 4 Floorplans, 6 Flowcharts, 50 Exam Qs)?")) return;
    const keepTheme = state.theme || "dark";
    state = defaultState();
    state.theme = keepTheme;
    saveState();
    applyTheme(state.theme);
    spoilerToggle.checked = state.spoilerShield;
    document.body.classList.toggle("spoiler-shield-on", state.spoilerShield);
    hideCompCb.checked = state.hideCompleted;
    refreshAll();
    closeModal("backupModal");
    showToast("All progress reset.");
  });

  // ---------- Unified Cinema Player Gesture & Ripple Engine (Shared by Opening & Prologue) ----------
  const PLAYBACK_SPEEDS = [0.5, 0.75, 1, 1.25, 1.5, 2];

  function flashSeekRipple(el) {
    if (!el) return;
    el.classList.remove("active");
    void el.offsetWidth;
    el.classList.add("active");
    clearTimeout(el._ripTimer);
    el._ripTimer = setTimeout(() => el.classList.remove("active"), 520);
  }

  function attachPremiumStageGestures(stageEl, { onTogglePlay, onSeekDelta, ignoreSelector }) {
    if (!stageEl) return;
    let lastLeftTs = 0;
    let lastRightTs = 0;
    let singleLeftTimer = null;
    let lastTouchTs = 0;
    let lastTouchSide = "";

    stageEl.addEventListener("contextmenu", e => {
      if (ignoreSelector && e.target.closest(ignoreSelector)) return;
      e.preventDefault();
    });

    stageEl.addEventListener("mousedown", e => {
      if (ignoreSelector && e.target.closest(ignoreSelector)) return;
      const now = Date.now();
      if (e.button === 0) {
        if (now - lastLeftTs <= 340) {
          lastLeftTs = 0;
          clearTimeout(singleLeftTimer);
          onSeekDelta(-10);
        } else {
          lastLeftTs = now;
          clearTimeout(singleLeftTimer);
          singleLeftTimer = setTimeout(() => { onTogglePlay(); }, 230);
        }
      } else if (e.button === 2) {
        e.preventDefault();
        if (now - lastRightTs <= 360) {
          lastRightTs = 0;
          onSeekDelta(10);
        } else {
          lastRightTs = now;
        }
      }
    });

    // Touch-friendly double-tap fallback (left half: -10s, right half: +10s)
    stageEl.addEventListener("touchend", e => {
      if (ignoreSelector && e.target.closest(ignoreSelector)) return;
      if (!e.changedTouches || !e.changedTouches.length) return;
      const rect = stageEl.getBoundingClientRect();
      const relX = e.changedTouches[0].clientX - rect.left;
      const side = relX < rect.width / 2 ? "left" : "right";
      const now = Date.now();
      if (now - lastTouchTs <= 330 && side === lastTouchSide) {
        e.preventDefault();
        lastTouchTs = 0;
        clearTimeout(singleLeftTimer);
        onSeekDelta(side === "left" ? -10 : 10);
      } else {
        lastTouchTs = now;
        lastTouchSide = side;
      }
    }, { passive: false });
  }

  // ---------- Interactive HTML5 Canvas Prologue Cutscene Player (60 FPS, Unified Premium Controls) ----------
  let cinemaAnimId = null;
  let cinemaPlaying = false;
  let cinemaTime = 0;
  let cinemaLastTs = 0;
  let cinemaSpeedIdx = 2; // 1x
  let cinemaLoadedImgs = null;

  function stopCinemaLoop() {
    cinemaPlaying = false;
    if (cinemaAnimId) { cancelAnimationFrame(cinemaAnimId); cinemaAnimId = null; }
  }

  function formatSec(sec) {
    const s = Math.max(0, Math.floor(sec || 0));
    return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
  }

  /**
   * [08A] Initialize 60 FPS HTML5 Canvas Prologue Cutscene Theater with smooth
   * crossfades, subtitle captions, scrubbing timeline, and double-tap seek gestures.
   */
  function initPrologueCinemaIfPresent() {
    stopCinemaLoop();
    const canvas = document.getElementById("prologue-cinema-canvas");
    if (!canvas || !DATA.prologueVideo) return;

    const pv = DATA.prologueVideo;
    const ctx = canvas.getContext("2d");
    const cardEl = document.getElementById("prologue-cinema-card");
    const overlay = document.getElementById("cinema-play-overlay");
    const btnPlay = document.getElementById("cinema-btn-play");
    const btnBack10 = document.getElementById("cinema-btn-back10");
    const btnFwd10 = document.getElementById("cinema-btn-fwd10");
    const btnReplay = document.getElementById("cinema-btn-replay");
    const btnSpeed = document.getElementById("cinema-btn-speed");
    const btnFs = document.getElementById("cinema-btn-fs");
    const scrubber = document.getElementById("cinema-scrubber");
    const timeEl = document.getElementById("cinema-time");
    const spkEl = document.getElementById("cinema-speaker");
    const capEl = document.getElementById("cinema-caption");
    const stageEl = document.getElementById("cinema-stage");
    const ripBack = document.getElementById("cinema-ripple-back");
    const ripFwd = document.getElementById("cinema-ripple-fwd");

    if (!cinemaLoadedImgs) {
      cinemaLoadedImgs = pv.scenes.map(sc => {
        const im = new Image();
        im.src = sc.img;
        return im;
      });
    }

    function getSceneIdx(t) {
      for (let i = 0; i < pv.scenes.length; i++) {
        if (t < pv.scenes[i].end) return i;
      }
      return pv.scenes.length - 1;
    }

    function drawSceneFrame(t) {
      const W = canvas.width, H = canvas.height;
      ctx.fillStyle = "#000";
      ctx.fillRect(0, 0, W, H);
      const idx = getSceneIdx(t);
      const sc = pv.scenes[idx];
      const dur = Math.max(0.1, sc.end - sc.start);
      const prog = Math.min(1, Math.max(0, (t - sc.start) / dur));
      const im = cinemaLoadedImgs[idx];

      if (im && im.complete && im.naturalWidth > 0) {
        let scale = 1.0, dx = 0, dy = 0;
        if (sc.fx === "zoom-in") scale = 1.0 + prog * 0.12;
        else if (sc.fx === "zoom-out") scale = 1.12 - prog * 0.12;
        else if (sc.fx === "pan-right") { scale = 1.1; dx = (prog - 0.5) * -64; }
        else if (sc.fx === "pan-up") { scale = 1.1; dy = (prog - 0.5) * 42; }
        else if (sc.fx === "siren") { scale = 1.04 + prog * 0.1; dx = Math.sin(t * 14) * 3; }

        const dw = W * scale, dh = H * scale;
        ctx.drawImage(im, (W - dw) / 2 + dx, (H - dh) / 2 + dy, dw, dh);

        if (sc.fx === "siren") {
          ctx.fillStyle = Math.sin(t * 12) > 0 ? "rgba(239,68,68,0.16)" : "rgba(59,130,246,0.16)";
          ctx.fillRect(0, 0, W, H);
        }
        const vis = Math.min(Math.min(1, (t - sc.start) / 0.55), Math.min(1, (sc.end - t) / 0.45));
        if (vis < 1) {
          ctx.fillStyle = `rgba(0,0,0,${1 - vis})`;
          ctx.fillRect(0, 0, W, H);
        }
      }

      const grad = ctx.createRadialGradient(W / 2, H / 2, W * 0.28, W / 2, H / 2, W * 0.65);
      grad.addColorStop(0, "rgba(0,0,0,0)");
      grad.addColorStop(1, "rgba(0,0,0,0.48)");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, W, H);

      spkEl.textContent = sc.speaker;
      capEl.textContent = sc.caption;
      scrubber.value = t.toFixed(2);
      timeEl.textContent = `${formatSec(t)} / ${formatSec(pv.durationSec)}`;
    }

    function updatePlayBtn() {
      btnPlay.innerHTML = cinemaPlaying
        ? '<i class="bi bi-pause-fill"></i><span>Pause</span>'
        : '<i class="bi bi-play-fill"></i><span>Play</span>';
      overlay.classList.toggle("hidden", cinemaPlaying);
    }

    function seekPrologueBy(delta) {
      cinemaTime = Math.min(pv.durationSec, Math.max(0, cinemaTime + delta));
      drawSceneFrame(cinemaTime);
      flashSeekRipple(delta < 0 ? ripBack : ripFwd);
    }

    function tick(ts) {
      if (!cinemaPlaying) return;
      if (!cinemaLastTs) cinemaLastTs = ts;
      const dt = Math.min(0.1, (ts - cinemaLastTs) / 1000) * PLAYBACK_SPEEDS[cinemaSpeedIdx];
      cinemaLastTs = ts;
      cinemaTime += dt;
      if (cinemaTime >= pv.durationSec) {
        cinemaTime = pv.durationSec;
        drawSceneFrame(cinemaTime);
        stopCinemaLoop();
        updatePlayBtn();
        return;
      }
      drawSceneFrame(cinemaTime);
      cinemaAnimId = requestAnimationFrame(tick);
    }

    function startPlay() {
      stopOpeningVideo();
      if (cinemaTime >= pv.durationSec - 0.1) cinemaTime = 0;
      cinemaPlaying = true;
      cinemaLastTs = 0;
      updatePlayBtn();
      cinemaAnimId = requestAnimationFrame(tick);
    }

    function togglePlay() {
      if (cinemaPlaying) { stopCinemaLoop(); updatePlayBtn(); }
      else startPlay();
    }

    overlay.addEventListener("click", e => { e.stopPropagation(); startPlay(); });
    btnPlay.addEventListener("click", togglePlay);
    if (btnBack10) btnBack10.addEventListener("click", () => seekPrologueBy(-10));
    if (btnFwd10) btnFwd10.addEventListener("click", () => seekPrologueBy(10));
    btnReplay.addEventListener("click", () => { cinemaTime = 0; startPlay(); });
    scrubber.addEventListener("input", () => { cinemaTime = Number(scrubber.value); drawSceneFrame(cinemaTime); });
    if (btnSpeed) {
      btnSpeed.textContent = `${PLAYBACK_SPEEDS[cinemaSpeedIdx]}×`;
      btnSpeed.addEventListener("click", () => {
        cinemaSpeedIdx = (cinemaSpeedIdx + 1) % PLAYBACK_SPEEDS.length;
        btnSpeed.textContent = `${PLAYBACK_SPEEDS[cinemaSpeedIdx]}×`;
      });
    }
    btnFs.addEventListener("click", () => {
      if (document.fullscreenElement) document.exitFullscreen();
      else if (cardEl && cardEl.requestFullscreen) cardEl.requestFullscreen();
      else if (stageEl && stageEl.requestFullscreen) stageEl.requestFullscreen();
    });

    attachPremiumStageGestures(stageEl, {
      onTogglePlay: togglePlay,
      onSeekDelta: seekPrologueBy,
      ignoreSelector: ".cinema-play-overlay"
    });

    if (cardEl) {
      cardEl.addEventListener("keydown", e => {
        if (e.key === "ArrowLeft") { e.preventDefault(); seekPrologueBy(-10); }
        else if (e.key === "ArrowRight") { e.preventDefault(); seekPrologueBy(10); }
        else if (e.key === " ") { e.preventDefault(); togglePlay(); }
        else if (e.key.toLowerCase() === "f") { e.preventDefault(); btnFs.click(); }
      });
    }

    const firstIm = cinemaLoadedImgs[0];
    if (firstIm.complete) drawSceneFrame(cinemaTime);
    else firstIm.onload = () => drawSceneFrame(cinemaTime);
  }

  // ---------- Unified Premium Opening Movie Player (video/opening.mp4) ----------
  function stopOpeningVideo() {
    const vid = document.getElementById("opening-video");
    if (vid && !vid.paused) vid.pause();
  }

  /**
   * [08B] Initialize unified Opening Cutscene MP4 Player (video/opening.mp4) with
   * custom Cinema controls, mute/volume sync, and graceful offline fallback.
   */
  function initHeroOpeningVideo() {
    const vid = document.getElementById("opening-video");
    const cardEl = document.getElementById("opening-cinema-card");
    const stageEl = document.getElementById("opening-stage");
    const overlay = document.getElementById("opening-play-overlay");
    const missingOv = document.getElementById("opening-missing-overlay");
    const btnRetry = document.getElementById("opening-btn-retry");
    const btnPlay = document.getElementById("opening-btn-play");
    const btnBack10 = document.getElementById("opening-btn-back10");
    const btnFwd10 = document.getElementById("opening-btn-fwd10");
    const btnReplay = document.getElementById("opening-btn-replay");
    const scrubber = document.getElementById("opening-scrubber");
    const timeEl = document.getElementById("opening-time");
    const badgeMeta = document.getElementById("opening-badge-meta");
    const btnMute = document.getElementById("opening-btn-mute");
    const volSlider = document.getElementById("opening-volume");
    const btnSpeed = document.getElementById("opening-btn-speed");
    const btnPip = document.getElementById("opening-btn-pip");
    const btnFs = document.getElementById("opening-btn-fs");
    const ripBack = document.getElementById("opening-ripple-back");
    const ripFwd = document.getElementById("opening-ripple-fwd");
    if (!vid || !stageEl) return;

    let openSpeedIdx = 2; // 1x

    function getDur() {
      return Number.isFinite(vid.duration) && vid.duration > 0 ? vid.duration : 62;
    }

    function syncOpeningUI() {
      const dur = getDur();
      const cur = Math.min(dur, Math.max(0, vid.currentTime || 0));
      if (scrubber) {
        scrubber.max = dur.toFixed(2);
        scrubber.value = cur.toFixed(2);
      }
      if (timeEl) timeEl.textContent = `${formatSec(cur)} / ${formatSec(dur)}`;
      const isPlaying = !vid.paused && !vid.ended;
      if (btnPlay) {
        btnPlay.innerHTML = isPlaying
          ? '<i class="bi bi-pause-fill"></i><span>Pause</span>'
          : '<i class="bi bi-play-fill"></i><span>Play</span>';
      }
      if (overlay) overlay.classList.toggle("hidden", isPlaying);
    }

    function syncMuteUI() {
      if (!btnMute) return;
      const muted = vid.muted || vid.volume === 0;
      const ic = btnMute.querySelector("i");
      if (ic) ic.className = muted ? "bi bi-volume-mute-fill" : (vid.volume < 0.5 ? "bi bi-volume-down-fill" : "bi bi-volume-up-fill");
      if (volSlider) volSlider.value = muted ? "0" : String(vid.volume);
    }

    function seekOpeningBy(delta) {
      const dur = getDur();
      vid.currentTime = Math.min(dur, Math.max(0, (vid.currentTime || 0) + delta));
      syncOpeningUI();
      flashSeekRipple(delta < 0 ? ripBack : ripFwd);
    }

    function safePlayOpening() {
      if (missingOv) missingOv.classList.add("hidden");
      const p = vid.play();
      if (p && typeof p.catch === "function") {
        p.catch(() => {
          if (vid.error || vid.networkState === HTMLMediaElement.NETWORK_NO_SOURCE) {
            if (missingOv) missingOv.classList.remove("hidden");
          }
          syncOpeningUI();
        });
      }
    }

    function toggleOpeningPlay() {
      if (vid.paused || vid.ended) {
        if (vid.ended) vid.currentTime = 0;
        safePlayOpening();
      } else {
        vid.pause();
      }
    }

    vid.addEventListener("loadedmetadata", () => {
      if (missingOv) missingOv.classList.add("hidden");
      const dur = getDur();
      if (badgeMeta) badgeMeta.textContent = `${formatSec(dur)} • FULL HD OPENING`;
      syncOpeningUI();
    });
    vid.addEventListener("timeupdate", syncOpeningUI);
    vid.addEventListener("play", () => {
      stopCinemaLoop();
      const cBtn = document.getElementById("cinema-btn-play");
      const cOv = document.getElementById("cinema-play-overlay");
      if (cBtn) cBtn.innerHTML = '<i class="bi bi-play-fill"></i><span>Play</span>';
      if (cOv) cOv.classList.remove("hidden");
      syncOpeningUI();
    });
    vid.addEventListener("pause", syncOpeningUI);
    vid.addEventListener("ended", syncOpeningUI);
    vid.addEventListener("error", () => {
      if (missingOv) missingOv.classList.remove("hidden");
    });

    if (overlay) overlay.addEventListener("click", e => { e.stopPropagation(); safePlayOpening(); });
    if (btnPlay) btnPlay.addEventListener("click", toggleOpeningPlay);
    if (btnBack10) btnBack10.addEventListener("click", () => seekOpeningBy(-10));
    if (btnFwd10) btnFwd10.addEventListener("click", () => seekOpeningBy(10));
    if (btnReplay) btnReplay.addEventListener("click", () => { vid.currentTime = 0; safePlayOpening(); });
    if (scrubber) {
      scrubber.addEventListener("input", () => {
        vid.currentTime = Number(scrubber.value);
        syncOpeningUI();
      });
    }
    if (btnMute) {
      btnMute.addEventListener("click", () => {
        vid.muted = !vid.muted;
        if (!vid.muted && vid.volume === 0) vid.volume = 0.8;
        syncMuteUI();
      });
    }
    if (volSlider) {
      volSlider.addEventListener("input", () => {
        const v = Number(volSlider.value);
        vid.volume = v;
        vid.muted = v === 0;
        syncMuteUI();
      });
    }
    if (btnSpeed) {
      btnSpeed.addEventListener("click", () => {
        openSpeedIdx = (openSpeedIdx + 1) % PLAYBACK_SPEEDS.length;
        vid.playbackRate = PLAYBACK_SPEEDS[openSpeedIdx];
        btnSpeed.textContent = `${PLAYBACK_SPEEDS[openSpeedIdx]}×`;
      });
    }
    if (btnPip) {
      if (!("pictureInPictureEnabled" in document) || !document.pictureInPictureEnabled) {
        btnPip.style.display = "none";
      } else {
        btnPip.addEventListener("click", () => {
          if (document.pictureInPictureElement) document.exitPictureInPicture().catch(() => {});
          else if (vid.requestPictureInPicture) vid.requestPictureInPicture().catch(() => {});
        });
      }
    }
    if (btnFs) {
      btnFs.addEventListener("click", () => {
        if (document.fullscreenElement) document.exitFullscreen();
        else if (cardEl && cardEl.requestFullscreen) cardEl.requestFullscreen();
        else if (stageEl.requestFullscreen) stageEl.requestFullscreen();
      });
    }
    if (btnRetry) {
      btnRetry.addEventListener("click", () => {
        if (missingOv) missingOv.classList.add("hidden");
        vid.load();
        safePlayOpening();
      });
    }

    attachPremiumStageGestures(stageEl, {
      onTogglePlay: toggleOpeningPlay,
      onSeekDelta: seekOpeningBy,
      ignoreSelector: ".cinema-play-overlay, .cinema-missing-overlay"
    });

    if (cardEl) {
      cardEl.addEventListener("keydown", e => {
        if (e.key === "ArrowLeft") { e.preventDefault(); seekOpeningBy(-10); }
        else if (e.key === "ArrowRight") { e.preventDefault(); seekOpeningBy(10); }
        else if (e.key === " ") { e.preventDefault(); toggleOpeningPlay(); }
        else if (e.key.toLowerCase() === "m") { e.preventDefault(); if (btnMute) btnMute.click(); }
        else if (e.key.toLowerCase() === "f") { e.preventDefault(); if (btnFs) btnFs.click(); }
      });
    }

    syncOpeningUI();
    syncMuteUI();
  }

  // ---------- Complete Backgrounds Gallery (299 UHD — 1:1 English Edition, Natural Story Labels) ----------
  let activeBgChapter = "ALL";
  let activeBgCategory = "ALL";
  let activeBgOrigin = "ALL";
  let bgSearchQuery = "";

  const BG_CH_FILTERS = [
    { id: "ALL",   label: "All" },
    { id: "ch0",   label: "Prologue" },
    { id: "ch1",   label: "Chapter 1" },
    { id: "ch2",   label: "Chapter 2" },
    { id: "ch3",   label: "Chapter 3" },
    { id: "ch4",   label: "Chapter 4" },
    { id: "ch5",   label: "Chapter 5" },
    { id: "ch6",   label: "Final Chapter" },
    { id: "ch7",   label: "Epilogue" },
    { id: "extra", label: "Menus & Extras" }
  ];

  const BG_ORIGIN_META = {
    unused_leftover: { label: "Unused Leftover", cls: "origin-unused",   icon: "bi-exclamation-diamond-fill" },
    reused:          { label: "Reused Asset",    cls: "origin-reused",   icon: "bi-arrow-repeat" },
    shared:          { label: "Shared Asset",    cls: "origin-shared",   icon: "bi-layers-fill" },
    original:        { label: "Original Asset",  cls: "origin-original", icon: "bi-gem" }
  };

  function bgCategoryBucket(b) {
    if (b.category === "Location") return "Location";
    if (b.category === "Story Scene" || b.category === "Chapter Intro") return "StoryScene";
    return "SystemUI";
  }

  function buildBgLightboxNoteHtml(b) {
    const oType = b.originType || "original";
    const meta = BG_ORIGIN_META[oType] || BG_ORIGIN_META.original;
    const baseLine = `${b.subtitle || b.category} • ${(b.chapterLabels || []).join(", ")}`;
    return `
      <div class="lb-bg-summary">${escapeHtml(baseLine)}</div>
      <div class="lb-origin-box ${meta.cls}">
        <div class="lb-origin-head">
          <span class="lb-origin-pill font-mono"><i class="bi ${meta.icon}"></i> ${escapeHtml(b.originBadge || meta.label)}</span>
          <span class="lb-origin-slot font-mono">bg[${b.bgId}] &bull; ${escapeHtml(b.originSource || "")}</span>
        </div>
        <div class="lb-origin-desc">${escapeHtml(b.originNote || "")}</div>
      </div>
    `;
  }

  /**
   * [05H] Render the 299 Super Full UHD Backgrounds Gallery (1:1 English v73).
   * Supports chapter pills, category buckets, 4-tier ROM Origin classification
   * pills (Unused Leftover / Reused / Shared / Original), live search, and
   * click-to-zoom full-resolution Lightbox inspection with verified ROM origin.
   */
  function renderBackgroundsTab() {
    const allBgs = DATA.backgrounds || [];
    const pillsEl = document.getElementById("bg-chapter-pills");
    const gridEl  = document.getElementById("bg-gallery-grid");
    const cntEl   = document.getElementById("bg-count-bar");
    if (!pillsEl || !gridEl) return;

    const bgByIdMap = Object.create(null);
    allBgs.forEach(b => { bgByIdMap[b.id] = b; });

    pillsEl.innerHTML = BG_CH_FILTERS.map(f => {
      const cnt = f.id === "ALL" ? allBgs.length : allBgs.filter(b => b.chapters.includes(f.id)).length;
      return `<button type="button" class="chip ${activeBgChapter === f.id ? "active" : ""}" data-bg-ch="${f.id}">${f.label} (${cnt})</button>`;
    }).join("");

    pillsEl.querySelectorAll("[data-bg-ch]").forEach(btn => {
      btn.addEventListener("click", () => {
        activeBgChapter = btn.dataset.bgCh;
        renderBackgroundsTab();
      });
    });

    const q = bgSearchQuery.trim().toLowerCase();
    const filtered = allBgs.filter(b => {
      if (activeBgChapter !== "ALL" && !b.chapters.includes(activeBgChapter)) return false;
      if (activeBgCategory !== "ALL" && bgCategoryBucket(b) !== activeBgCategory) return false;
      if (activeBgOrigin !== "ALL" && (b.originType || "original") !== activeBgOrigin) return false;
      if (q) {
        const hay = `${b.name} ${b.subtitle || ""} ${b.category} ${(b.chapterLabels || []).join(" ")} ${b.originBadge || ""} ${b.originSource || ""} ${b.originNote || ""} bg[${b.bgId}] bg_${b.bgId}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    const locCnt = filtered.filter(b => b.category === "Location").length;
    if (cntEl) {
      const originTagTxt = activeBgOrigin !== "ALL" && BG_ORIGIN_META[activeBgOrigin]
        ? ` • Origin: ${BG_ORIGIN_META[activeBgOrigin].label}`
        : "";
      cntEl.textContent = `Showing ${filtered.length} / ${allBgs.length} Super Full UHD Backgrounds` +
        (locCnt > 0 ? ` • ${locCnt} Story Locations shown first` : "") + originTagTxt;
    }

    if (!filtered.length) {
      gridEl.innerHTML = `<div class="empty-state-box" style="grid-column:1/-1;"><i class="bi bi-images"></i> No backgrounds match this filter.</div>`;
      return;
    }

    gridEl.innerHTML = filtered.map(b => {
      const safeTitle = escapeHtml(b.name);
      const catCls = b.category === "Location" ? "" : (b.category === "Story Scene" || b.category === "Chapter Intro" ? "cat-scene" : "cat-ui");
      const oType = b.originType || "original";
      const oMeta = BG_ORIGIN_META[oType] || BG_ORIGIN_META.original;
      return `
        <article class="bg-card bg-card-${oMeta.cls}" data-bg-card="${b.id}">
          <div class="bg-thumb-wrap" data-bg-zoom="${b.id}">
            <img src="${b.img}" alt="${safeTitle}" class="bg-thumb-img" loading="lazy">
            <span class="bg-origin-tag ${oMeta.cls} font-mono"><i class="bi ${oMeta.icon}"></i> ${escapeHtml(b.originBadge || oMeta.label)}</span>
            <span class="bg-cat-tag ${catCls} font-mono">${escapeHtml(b.category)}</span>
          </div>
          <div class="bg-card-body">
            <div class="bg-card-title">${safeTitle}</div>
            <div class="bg-card-sub">${escapeHtml(b.subtitle || "")}</div>
            <div class="bg-ch-chips">
              ${(b.chapterLabels || []).map(cl => `<span class="bg-ch-chip font-mono">${escapeHtml(cl)}</span>`).join("")}
            </div>
            <div class="bg-origin-foot ${oMeta.cls}">
              <span class="bg-origin-foot-slot font-mono">bg[${b.bgId}]</span>
              <span class="bg-origin-foot-src">${escapeHtml(b.originSource || "")}</span>
            </div>
          </div>
        </article>
      `;
    }).join("");

    gridEl.querySelectorAll("[data-bg-zoom]").forEach(el => {
      el.addEventListener("click", () => {
        const b = bgByIdMap[el.dataset.bgZoom];
        if (!b) return;
        const oMeta = BG_ORIGIN_META[b.originType || "original"] || BG_ORIGIN_META.original;
        openMediaLightbox(
          `${b.category.toUpperCase()} • ${(b.originBadge || oMeta.label).toUpperCase()}`,
          b.name || "Super Full UHD Background",
          b.img,
          `Backgrounds Gallery • Super Full UHD (1024×768) • bg[${b.bgId}]`,
          b.name || "",
          buildBgLightboxNoteHtml(b),
          false,
          true
        );
      });
    });
  }

  function jumpToBackground(bgId, chFilter = "ALL") {
    const allBgs = DATA.backgrounds || [];
    const target = allBgs.find(b => b.id === bgId);
    activeBgCategory = "ALL";
    activeBgOrigin = "ALL";
    bgSearchQuery = "";
    const inp = document.getElementById("bg-search-input");
    if (inp) inp.value = "";
    document.querySelectorAll("[data-bg-cat]").forEach(b => b.classList.toggle("active", b.dataset.bgCat === "ALL"));
    document.querySelectorAll("[data-bg-origin]").forEach(b => b.classList.toggle("active", b.dataset.bgOrigin === "ALL"));
    activeBgChapter = (target && chFilter && target.chapters.includes(chFilter)) ? chFilter : "ALL";
    activateTab("tab-backgrounds", true);
    renderBackgroundsTab();
    setTimeout(() => {
      const card = document.querySelector(`[data-bg-card="${bgId}"]`);
      if (card) {
        card.scrollIntoView({ behavior: "smooth", block: "center" });
        card.classList.remove("jump-highlight-card");
        void card.offsetWidth;
        card.classList.add("jump-highlight-card");
      }
    }, 90);
  }

  // ---------- Special Tools Tab (8 Official English Edition Tools & HUD Icons) ----------
  let activeToolChapter = "ALL";
  const TOOL_CH_FILTERS = [
    { id: "ALL", label: "All Tools" },
    { id: "ch1", label: "Chapter 1" },
    { id: "ch2", label: "Chapter 2" },
    { id: "ch3", label: "Chapter 3" },
    { id: "ch4", label: "Chapter 4" },
    { id: "ch5", label: "Chapter 5" },
    { id: "ch6", label: "Final Chapter" }
  ];

  /**
   * [05I] Render the 8 Official English Special Tools showcase (transparent PNG
   * cards + clean HUD plates) with one-click deep links straight to each exact
   * ROM-verified activation step inside the Walkthrough tab.
   */
  function renderSpecialToolsTab() {
    const allTools = DATA.specialTools || [];
    const pillsEl = document.getElementById("tools-chapter-pills");
    const gridEl  = document.getElementById("tools-showcase-grid");
    if (!pillsEl || !gridEl) return;

    pillsEl.innerHTML = TOOL_CH_FILTERS.map(f => {
      const cnt = f.id === "ALL" ? allTools.length : allTools.filter(t => t.chapters.includes(f.id)).length;
      return `<button type="button" class="chip ${activeToolChapter === f.id ? "active" : ""}" data-tool-ch="${f.id}">${f.label} (${cnt})</button>`;
    }).join("");

    pillsEl.querySelectorAll("[data-tool-ch]").forEach(btn => {
      btn.addEventListener("click", () => {
        activeToolChapter = btn.dataset.toolCh;
        renderSpecialToolsTab();
      });
    });

    const filtered = allTools.filter(t => activeToolChapter === "ALL" || t.chapters.includes(activeToolChapter));
    gridEl.innerHTML = filtered.map(t => {
      const safeName = t.name.replace(/"/g, "&quot;");
      const safePlate = t.plate.replace(/"/g, "&quot;");
      const safeDesc = t.desc.replace(/"/g, "&quot;");
      return `
        <article class="tool-card" data-tool-card="${t.id}">
          <div class="tool-visual-stage">
            <div class="tool-card-img-wrap" data-vis-img="${t.cardImg}" data-vis-type="SPECIAL TOOL CARD" data-vis-title="${safeName}" data-vis-note="${safeDesc}">
              <img src="${t.cardImg}" alt="${safeName}" class="tool-card-img" loading="lazy">
            </div>
            <div class="tool-plate-box" data-vis-img="${t.plateImg}" data-vis-type="HUD COMMAND ICON" data-vis-title="HUD Button: ${safePlate} (${safeName})" data-vis-note="Bottom-right 'Other' (?) icon transforms into '${safePlate}'.">
              <img src="${t.plateImg}" alt="${safePlate}" class="tool-plate-img" loading="lazy">
              <span class="tool-plate-cap font-mono">HUD: ${t.plate}</span>
            </div>
          </div>
          <div class="tool-card-body">
            <div class="tool-card-head">
              <div class="font-display tool-card-name">${t.name}</div>
              <span class="tool-plate-pill font-mono">Other &rarr; ${t.plate}</span>
            </div>
            <div class="bg-ch-chips" style="margin-top:0;padding-top:0;">
              ${t.chapterLabels.map(cl => `<span class="bg-ch-chip font-mono">${cl}</span>`).join("")}
            </div>
            <p class="tool-card-desc">${t.desc}</p>
            <div class="tool-usage-list">
              ${t.usages.map(u => `
                <button type="button" class="tool-usage-btn" data-tool-step="${u.stepId}" data-tool-step-ch="${u.ch}">
                  <span><i class="bi bi-compass-fill c-blue"></i> ${u.label}</span>
                  <i class="bi bi-arrow-right-circle-fill"></i>
                </button>
              `).join("")}
            </div>
          </div>
        </article>
      `;
    }).join("");

    gridEl.querySelectorAll("[data-vis-img]").forEach(el => {
      el.addEventListener("click", () => {
        openMediaLightbox(
          el.dataset.visType || "SPECIAL TOOL",
          el.dataset.visTitle || "Special Tool",
          el.dataset.visImg,
          "Special Tools • Official English Edition",
          el.dataset.visTitle || "",
          el.dataset.visNote || ""
        );
      });
    });
    gridEl.querySelectorAll("[data-tool-step]").forEach(btn => {
      btn.addEventListener("click", () => {
        const chId = btn.dataset.toolStepCh;
        const stId = btn.dataset.toolStep;
        state.activeChapter = chId;
        saveState();
        activateTab("tab-walkthrough", true);
        renderChapterNav();
        renderWalkthroughChapter();
        setTimeout(() => {
          const el = document.querySelector(`[data-step-id="${stId}"]`);
          if (el) {
            el.scrollIntoView({ behavior: "smooth", block: "center" });
            el.classList.remove("jump-highlight-card");
            void el.offsetWidth;
            el.classList.add("jump-highlight-card");
          }
        }, 90);
      });
    });
  }

  function jumpToSpecialTool(toolId) {
    activeToolChapter = "ALL";
    activateTab("tab-tools", true);
    renderSpecialToolsTab();
    setTimeout(() => {
      const card = document.querySelector(`[data-tool-card="${toolId}"]`);
      if (card) {
        card.scrollIntoView({ behavior: "smooth", block: "center" });
        card.classList.remove("jump-highlight-card");
        void card.offsetWidth;
        card.classList.add("jump-highlight-card");
      }
    }, 90);
  }

  // ---------- Fun Facts Tab (ROM Forensics & 2009 Crossover DNA) ----------
  let activeFunFactFilter = "all";

  /**
   * [05K] Render Tab 10 (#tab-funfacts): Bento/Casebook ROM Forensics showcase
   * comparing unmodified Japanese ROMs of Conan & Kindaichi (2009, C7KJ) vs
   * Rondo of the Blue Jewel (2011, TKNJ) with interactive leftover cards,
   * Lightbox previews, Inspect-in-Backgrounds deep links, and sub-nav filters.
   */
  function renderFunFactsTab() {
    const root = document.getElementById("funfacts-root");
    const ff = DATA.funFacts;
    if (!root || !ff) return;

    const bgByIdMap = Object.create(null);
    (DATA.backgrounds || []).forEach(b => { bgByIdMap[b.id] = b; });

    const showUnused = activeFunFactFilter === "all" || activeFunFactFilter === "unused";
    const showShared = activeFunFactFilter === "all" || activeFunFactFilter === "shared";

    const romRowsHtml = (ff.romComparison || []).map(r => `
      <tr>
        <td class="ff-spec-col">${escapeHtml(r.spec)}</td>
        <td class="${r.mono ? "font-mono ff-mono-val" : ""}">${escapeHtml(r.rom2009)}</td>
        <td class="${r.mono ? "font-mono ff-mono-val" : ""}">${escapeHtml(r.rom2011)}</td>
      </tr>
    `).join("");

    const kpiHtml = (ff.kpis || []).map(k => `
      <div class="ff-kpi-tile ff-kpi-${escapeHtml(k.accent)}">
        <div class="ff-kpi-ico"><i class="bi ${escapeHtml(k.icon)}"></i></div>
        <div class="ff-kpi-val font-display">${escapeHtml(k.value)}</div>
        <div class="ff-kpi-lbl">${escapeHtml(k.label)}</div>
      </div>
    `).join("");

    const leftoverCardsHtml = (ff.unusedLeftoverBackdrops || []).map(item => `
      <article class="ff-leftover-card">
        <div class="ff-leftover-thumb-wrap" data-ff-zoom="${item.id}" title="Click to inspect full UHD backdrop in Lightbox">
          <img src="${item.img}" alt="${escapeHtml(item.label)}" class="ff-leftover-img" loading="lazy">
          <span class="bg-origin-tag origin-unused font-mono"><i class="bi bi-exclamation-diamond-fill"></i> Unused Leftover</span>
          <span class="ff-slot-chip font-mono">${escapeHtml(item.slot2011)}</span>
        </div>
        <div class="ff-leftover-body">
          <div class="ff-leftover-meta font-mono">Blue Jewel ${escapeHtml(item.slot2011)} &harr; 2009 ${escapeHtml(item.slot2009)}</div>
          <h4 class="ff-leftover-title">${escapeHtml(item.label)}</h4>
          <p class="ff-leftover-desc">${escapeHtml(item.desc)}</p>
          <button type="button" class="ff-inspect-btn" data-ff-inspect-bg="${item.id}">
            <i class="bi bi-images"></i> Inspect in Backgrounds
          </button>
        </div>
      </article>
    `).join("");

    const leftoverTableRowsHtml = (ff.unusedLeftoverSummaryTable || []).map(row => `
      <tr>
        <td class="font-mono ff-mono-val">${escapeHtml(row.slot2011)}</td>
        <td class="font-mono ff-mono-val">${escapeHtml(row.slot2009)}</td>
        <td><strong>${escapeHtml(row.guideLabel)}</strong></td>
        <td>${escapeHtml(row.desc)}</td>
      </tr>
    `).join("");

    const dormantMgHtml = (ff.dormantMiniGames || []).map(mg => `
      <article class="ff-bento-card ff-accent-crimson">
        <div class="ff-card-kicker font-mono">${escapeHtml(mg.badge)}</div>
        <h4 class="ff-card-title">${escapeHtml(mg.title)}</h4>
        <p class="ff-card-text">${escapeHtml(mg.desc)}</p>
        <div class="ff-file-chips">
          ${(mg.files || []).map(fn => `<code class="ff-code-pill">${escapeHtml(fn)}</code>`).join("")}
        </div>
      </article>
    `).join("");

    const unusedMenusHtml = (ff.unusedMenusAndTables || []).map(item => `
      <article class="ff-bento-card ff-accent-amber">
        <div class="ff-menu-head">
          <code class="ff-code-pill ff-code-strong">${escapeHtml(item.path)}</code>
          <span class="ff-ref-badge font-mono">${escapeHtml(item.refs)}</span>
        </div>
        <h4 class="ff-card-title">${escapeHtml(item.title)}</h4>
        <p class="ff-card-text">${escapeHtml(item.desc)}</p>
      </article>
    `).join("");

    const sr = ff.sharedAndReused || {};
    const reusedCardsHtml = (sr.reusedBackdrops || []).map(rb => {
      const bgObj = bgByIdMap[rb.id];
      return `
        <div class="ff-reused-row">
          <div class="ff-reused-main">
            <span class="ff-slot-pill-gold font-mono">${escapeHtml(rb.slot)}</span>
            <strong>${escapeHtml(rb.label)}</strong>
            <span class="ff-reused-note">&mdash; ${escapeHtml(rb.note)}</span>
          </div>
          ${bgObj ? `<button type="button" class="ff-mini-jump-btn" data-ff-inspect-bg="${rb.id}"><i class="bi bi-box-arrow-up-right"></i> Inspect</button>` : ""}
        </div>
      `;
    }).join("");

    const sharedGroupsHtml = (sr.sharedBackdropGroups || []).map(grp => `
      <div class="ff-shared-grp">
        <div class="ff-shared-grp-info">
          <span class="ff-slot-pill-cyan font-mono">${escapeHtml(grp.slots)}</span>
          <span>${escapeHtml(grp.label)}</span>
        </div>
        <div class="ff-shared-grp-btns">
          ${(grp.ids || []).slice(0, 3).map(bid => {
            const num = bid.replace("bg_", "").replace(/^0+/, "") || "0";
            return `<button type="button" class="ff-tiny-bg-btn font-mono" data-ff-inspect-bg="${bid}">bg[${num}]</button>`;
          }).join("")}
        </div>
      </div>
    `).join("");

    const models3dHtml = (sr.models3d || []).map(m => `
      <div class="ff-3d-item">
        <code class="ff-code-pill ff-code-strong">${escapeHtml(m.file)}</code>
        <span>${escapeHtml(m.desc)}</span>
      </div>
    `).join("");

    const uiSpritesHtml = (sr.uiAndSprites || []).map(u => `
      <article class="ff-bento-card ff-accent-cyan">
        <h4 class="ff-card-title">${escapeHtml(u.title)}</h4>
        <p class="ff-card-text">${escapeHtml(u.desc)}</p>
      </article>
    `).join("");

    const aud = sr.audioForensics || {};
    const seq = aud.seq || {};
    const wav = aud.wavearc || {};

    const mythItemsHtml = ((ff.mythbuster && ff.mythbuster.items) || []).map(m => `
      <div class="ff-myth-item">
        <div class="ff-myth-head"><i class="bi bi-patch-check-fill c-emerald"></i> <strong>${escapeHtml(m.heading)}</strong></div>
        <p class="ff-myth-text">${escapeHtml(m.text)}</p>
        ${m.inspectBgId ? `<button type="button" class="ff-inspect-btn ff-inspect-emerald" data-ff-inspect-bg="${m.inspectBgId}"><i class="bi bi-images"></i> Inspect bg[79] Old Warehouse in Backgrounds</button>` : ""}
      </div>
    `).join("");

    root.innerHTML = `
      <!-- Header & ROM Comparison Bento -->
      <div class="panel-header-bar ff-hero-header">
        <div>
          <span class="action-badge badge-EXAM" style="margin-bottom:0.42rem;display:inline-block;">${escapeHtml(ff.badge)}</span>
          <h2 class="font-display panel-title">${escapeHtml(ff.title)}</h2>
          <p class="panel-desc">${escapeHtml(ff.subtitle)}</p>
        </div>
      </div>

      <!-- 4 KPI Metric Tiles -->
      <div class="ff-kpi-grid">
        ${kpiHtml}
      </div>

      <!-- ROM Comparison Bento Card -->
      <section class="ff-bento-shell" id="ff-sec-comparison">
        <div class="ff-shell-head">
          <h3 class="font-display ff-shell-title"><i class="bi bi-cpu-fill c-cyan"></i> Binary ROM Comparison Matrix</h3>
          <span class="dock-badge badge-cyan">UNMODIFIED JPN ROMS</span>
        </div>
        <div class="ff-table-scroll">
          <table class="ff-table">
            <thead>
              <tr>
                <th>Specification</th>
                <th>2009 Predecessor (<em>Conan &amp; Kindaichi</em>)</th>
                <th>2011 Sequel (<em>Rondo of the Blue Jewel</em>)</th>
              </tr>
            </thead>
            <tbody>
              ${romRowsHtml}
            </tbody>
          </table>
        </div>
      </section>

      <!-- Sub-Navigation Filter Pills inside Fun Facts -->
      <div class="ff-subnav-bar" role="tablist" aria-label="Fun Facts Section Filter">
        <button type="button" class="chip ${activeFunFactFilter === "all" ? "active" : ""}" data-ff-filter="all"><i class="bi bi-grid-fill"></i> All Findings</button>
        <button type="button" class="chip chip-origin-unused ${activeFunFactFilter === "unused" ? "active" : ""}" data-ff-filter="unused"><i class="bi bi-exclamation-diamond-fill"></i> 1. Unused Leftovers</button>
        <button type="button" class="chip chip-origin-shared ${activeFunFactFilter === "shared" ? "active" : ""}" data-ff-filter="shared"><i class="bi bi-layers-fill"></i> 2. Shared &amp; Reused Assets</button>
      </div>

      <!-- SECTION 1: UNUSED DEVELOPER LEFTOVERS -->
      ${showUnused ? `
      <section class="ff-major-section" id="ff-sec-unused">
        <div class="ff-major-head ff-head-crimson">
          <span class="ff-sec-num font-mono">SECTION 01</span>
          <h3 class="font-display ff-major-title">Unused Developer Leftovers from <em>Conan &amp; Kindaichi</em> (2009)</h3>
        </div>

        <!-- 1A: 8 Pure Unused Leftover Backgrounds -->
        <div class="ff-subblock" id="ff-sec-1a">
          <div class="ff-subblock-head">
            <h4 class="font-display ff-sub-title">1A. Eight Pure Unused Leftover Backgrounds (<code>pack/background.pak</code>)</h4>
            <span class="dock-badge badge-crimson">8 / 299 BACKDROPS</span>
          </div>
          <p class="ff-sub-desc">Click any UHD thumbnail to inspect it full-screen in the Lightbox, or jump directly to its tagged card inside the Backgrounds Gallery.</p>

          <div class="ff-leftover-grid">
            ${leftoverCardsHtml}
          </div>

          <div class="ff-table-scroll ff-mt-sm">
            <table class="ff-table ff-table-compact">
              <thead>
                <tr>
                  <th>Blue Jewel Slot</th>
                  <th>2009 Original Slot</th>
                  <th>Guide Label</th>
                  <th>Forensic Description</th>
                </tr>
              </thead>
              <tbody>
                ${leftoverTableRowsHtml}
              </tbody>
            </table>
          </div>
        </div>

        <!-- 1B: Two Complete Dormant Mini-Games + 26 Stage Files -->
        <div class="ff-subblock" id="ff-sec-1b">
          <div class="ff-subblock-head">
            <h4 class="font-display ff-sub-title">1B. Two Complete Dormant Mini-Games + 26 Mysterious Stage Files (63+ Files)</h4>
            <span class="dock-badge badge-gold">63+ DORMANT FILES</span>
          </div>
          <div class="ff-bento-grid ff-cols-3">
            ${dormantMgHtml}
          </div>
        </div>

        <!-- 1C: Unused Menus, Promo Splash, Legacy 9-Chapter Flowchart & Text Tables -->
        <div class="ff-subblock" id="ff-sec-1c">
          <div class="ff-subblock-head">
            <h4 class="font-display ff-sub-title">1C. Unused Menus, Promo Splash, Legacy 9-Chapter Flowchart &amp; Text Tables (22 Files + 2 Sub-Archive Strings)</h4>
            <span class="dock-badge badge-crimson">0 CODE POINTERS</span>
          </div>
          <div class="ff-bento-grid ff-cols-2">
            ${unusedMenusHtml}
          </div>
        </div>
      </section>
      ` : ""}

      <!-- SECTION 2: SHARED & REUSED ASSETS -->
      ${showShared ? `
      <section class="ff-major-section" id="ff-sec-shared">
        <div class="ff-major-head ff-head-cyan">
          <span class="ff-sec-num font-mono">SECTION 02</span>
          <h3 class="font-display ff-major-title">Shared &amp; Reused Assets (Actively Used in <em>Rondo of the Blue Jewel</em>)</h3>
        </div>

        <!-- 2A: Reused & Shared Backdrops -->
        <div class="ff-subblock" id="ff-sec-2a">
          <div class="ff-subblock-head">
            <h4 class="font-display ff-sub-title">2A. Reused &amp; Shared Backdrops (<code>pack/background.pak</code>)</h4>
            <span class="dock-badge badge-gold">4 REUSED &bull; 15 SHARED</span>
          </div>
          <div class="ff-bento-grid ff-cols-2">
            <article class="ff-bento-card ff-accent-gold">
              <div class="ff-card-kicker font-mono">REUSED LOCATION &amp; GAMEPLAY ART (4 ENTRIES IN GUIDE)</div>
              <div class="ff-reused-list">
                ${reusedCardsHtml}
              </div>
            </article>
            <article class="ff-bento-card ff-accent-cyan">
              <div class="ff-card-kicker font-mono">SHARED ENGINE, LOGOS &amp; DEDUCTION FX (15 ENTRIES; +3 ROM DUPLICATES 584, 585, 592)</div>
              <p class="ff-card-text">${escapeHtml(sr.sharedBackdropsSummary || "")}</p>
              <div class="ff-shared-grp-list">
                ${sharedGroupsHtml}
              </div>
            </article>
          </div>
        </div>

        <!-- 2B: Shared 3D Evidence Models & 2D: Audio Forensics -->
        <div class="ff-bento-grid ff-cols-2 ff-mt-md">
          <article class="ff-bento-card ff-accent-cyan" id="ff-sec-2b">
            <div class="ff-card-kicker font-mono">2B. SHARED 3D EVIDENCE MODELS (g3d/ &mdash; 3 FILES)</div>
            <h4 class="ff-card-title">Byte-Identical 3D Investigation Models</h4>
            <div class="ff-3d-list">
              ${models3dHtml}
            </div>
          </article>

          <article class="ff-bento-card ff-accent-violet" id="ff-sec-2d">
            <div class="ff-card-kicker font-mono">2D. AUDIO FORENSICS (${escapeHtml(aud.archive || "sound/sound_data.sdat")})</div>
            <h4 class="ff-card-title">New Soundtrack, Shared Instrument &amp; SFX Engine</h4>
            <div class="ff-audio-block">
              <div class="ff-audio-row">
                <div class="ff-audio-top">
                  <strong>${escapeHtml(seq.title || "")}</strong>
                  <span class="font-mono c-emerald">${seq.matched || 0} / ${seq.total || 21} (${seq.pct || 0}%)</span>
                </div>
                <div class="ff-audio-track"><div class="ff-audio-fill fill-seq" style="width:${Math.max(2, seq.pct || 0)}%"></div></div>
                <p class="ff-audio-note">${escapeHtml(seq.summary || "")}</p>
              </div>
              <div class="ff-audio-row">
                <div class="ff-audio-top">
                  <strong>${escapeHtml(wav.title || "")}</strong>
                  <span class="font-mono c-violet">${wav.matched || 56} / ${wav.total || 189} (${wav.pct || 29.6}%)</span>
                </div>
                <div class="ff-audio-track"><div class="ff-audio-fill fill-wav" style="width:${wav.pct || 29.6}%"></div></div>
                <p class="ff-audio-note">${escapeHtml(wav.summary || "")}</p>
              </div>
            </div>
          </article>
        </div>

        <!-- 2C: Shared UI Archives, System Prompts, Sprites & Nameplates -->
        <div class="ff-subblock ff-mt-md" id="ff-sec-2c">
          <div class="ff-subblock-head">
            <h4 class="font-display ff-sub-title">2C. Shared UI Archives, System Prompts, Sprites &amp; Nameplates (<code>menu/</code> &amp; <code>pack/</code>)</h4>
            <span class="dock-badge badge-cyan">ENGINE UI &amp; TABLES</span>
          </div>
          <div class="ff-bento-grid ff-cols-2">
            ${uiSpritesHtml}
          </div>
        </div>
      </section>
      ` : ""}

      <!-- MYTHBUSTER NOTE -->
      <section class="ff-mythbuster-card" id="ff-sec-mythbuster">
        <div class="ff-myth-banner-head">
          <span class="ff-myth-badge font-mono"><i class="bi bi-shield-check"></i> ROM PURITY CLARIFICATION</span>
          <h3 class="font-display ff-myth-title">${escapeHtml((ff.mythbuster && ff.mythbuster.title) || "Mythbuster Note")}</h3>
        </div>
        <div class="ff-myth-grid">
          ${mythItemsHtml}
        </div>
      </section>
    `;

    // Bind Sub-Navigation Filter Buttons
    root.querySelectorAll("[data-ff-filter]").forEach(btn => {
      btn.addEventListener("click", () => {
        activeFunFactFilter = btn.dataset.ffFilter || "all";
        renderFunFactsTab();
      });
    });

    // Bind Leftover Thumbnail Click -> Lightbox (arg#3 = imgSrc strictly verified)
    root.querySelectorAll("[data-ff-zoom]").forEach(el => {
      el.addEventListener("click", () => {
        const bg = bgByIdMap[el.dataset.ffZoom];
        if (!bg) return;
        openMediaLightbox(
          "UNUSED 2009 LEFTOVER",
          bg.name,
          bg.img,
          `ROM Forensics • pack/background.pak • bg[${bg.bgId}]`,
          `${bg.name} (2009 Conan & Kindaichi Leftover)`,
          buildBgLightboxNoteHtml(bg),
          false,
          true
        );
      });
    });

    // Bind Inspect in Backgrounds Buttons -> jumpToBackground
    root.querySelectorAll("[data-ff-inspect-bg]").forEach(btn => {
      btn.addEventListener("click", () => {
        jumpToBackground(btn.dataset.ffInspectBg, "ALL");
      });
    });
  }

  function jumpToFunFactSection(sectionId, filterMode = "all") {
    activeFunFactFilter = filterMode;
    activateTab("tab-funfacts", true);
    renderFunFactsTab();
    if (sectionId) {
      setTimeout(() => {
        const el = document.getElementById(sectionId);
        if (el) {
          el.scrollIntoView({ behavior: "smooth", block: "start" });
          el.classList.remove("anchor-flash");
          void el.offsetWidth;
          el.classList.add("anchor-flash");
        }
      }, 90);
    }
  }

  function initBgAndToolsControls() {
    const bgInp = document.getElementById("bg-search-input");
    if (bgInp) {
      bgInp.addEventListener("input", () => {
        bgSearchQuery = bgInp.value;
        renderBackgroundsTab();
      });
    }
    document.querySelectorAll("[data-bg-cat]").forEach(btn => {
      btn.addEventListener("click", () => {
        document.querySelectorAll("[data-bg-cat]").forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        activeBgCategory = btn.dataset.bgCat;
        renderBackgroundsTab();
      });
    });
    document.querySelectorAll("[data-bg-origin]").forEach(btn => {
      btn.addEventListener("click", () => {
        document.querySelectorAll("[data-bg-origin]").forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        activeBgOrigin = btn.dataset.bgOrigin;
        renderBackgroundsTab();
      });
    });
  }

  /**
   * [05J] Master reactive re-render coordinator synchronizing KPIs, FAB, all 10
   * tab panels, and live completion counters after any state mutation or import.
   */
  function refreshAll() {
    enforceAutoKeywords();
    updateKPIs();
    renderChapterNav();
    renderWalkthroughChapter();
    renderKeywordsTab();
    renderCharactersTab();
    renderPuzzleAtlas();
    renderFloorplanTab();
    renderMemoriesTab();
    renderExamTab();
    renderBackgroundsTab();
    renderSpecialToolsTab();
    renderFunFactsTab();
  }


  // ---------- Global Command Palette Search (Ctrl+K) ----------
  let cmdScope = "ALL";
  let cmdActiveIdx = 0;
  let cmdCurrentItems = [];

  const stripHtmlTags = (s) => String(s || "").replace(/<[^>]+>/g, " ").replace(/&rarr;/g, "->").replace(/&amp;/g, "&").replace(/\s+/g, " ").trim();

  const CMD_INDEX = (() => {
    const items = [];
    // Walkthrough steps
    DATA.chapters.forEach(ch => {
      ch.steps.forEach((st, idx) => {
        const subTxt = (st.substeps || []).map(stripHtmlTags).join(" ");
        const actTxt = JSON.stringify(st.actions || []).replace(/<[^>]+>/g, " ");
        items.push({
          scope: "STEP",
          badge: ch.code,
          badgeCls: "badge-blue",
          icon: "bi-compass-fill",
          title: `${st.action || st.loc}`,
          sub: `${ch.title.split(":")[0]} • Step ${idx + 1} • ${st.loc}`,
          search: `${ch.code} ${ch.title} ${st.loc} ${st.action || ""} ${st.detail || ""} ${subTxt} ${actTxt}`.toLowerCase(),
          run: () => jumpToWalkthrough(ch.id, st.id)
        });
      });
    });
    // Keywords (232)
    Object.keys(DATA.keywords || {}).forEach(chId => {
      DATA.keywords[chId].forEach(kw => {
        items.push({
          scope: "KEYWORD",
          badge: `${kw.cat} • CH.${kw.chapter}`,
          badgeCls: kw.cat === "PERSON" ? "badge-blue" : (kw.cat === "CLUE" ? "badge-emerald" : "badge-gold"),
          icon: "bi-key-fill",
          title: kw.title,
          sub: `${kw.loc} — ${kw.desc.slice(0, 82)}${kw.desc.length > 82 ? "…" : ""}`,
          search: `${kw.title} ${kw.cat} ${kw.desc} ${(kw.updates || []).join(" ")} ${kw.loc} ch${kw.chapter}`.toLowerCase(),
          run: () => {
            state.activeKwChapter = chId;
            kwCatFilter = "ALL";
            kwStatusFilter = "ALL";
            kwSearchQuery = kw.title;
            const inp = document.getElementById("kw-search-input");
            if (inp) inp.value = kw.title;
            activateTab("tab-keywords", true);
            renderKeywordsTab();
          }
        });
      });
    });
    // Unique Characters
    const seenChars = new Set();
    Object.keys(DATA.keywords || {}).forEach(chId => {
      DATA.keywords[chId].filter(k => k.cat === "PERSON").forEach(kw => {
        if (seenChars.has(kw.img)) return;
        seenChars.add(kw.img);
        items.push({
          scope: "CHAR",
          badge: "CHARACTER",
          badgeCls: "badge-blue",
          icon: "bi-person-badge-fill",
          title: kw.title,
          sub: kw.desc.slice(0, 92) + (kw.desc.length > 92 ? "…" : ""),
          search: `${kw.title} ${kw.desc} ${(kw.updates || []).join(" ")}`.toLowerCase(),
          run: () => {
            state.activeCharChapter = "all";
            charSearchQuery = kw.title;
            const inp = document.getElementById("char-search-input");
            if (inp) inp.value = kw.title;
            activateTab("tab-characters", true);
            renderCharactersTab();
          }
        });
      });
    });
    (DATA.npcCharacters || []).forEach(npc => {
      items.push({
        scope: "CHAR",
        badge: "NPC / SUPPORTING",
        badgeCls: "badge-blue",
        icon: "bi-person-badge-fill",
        title: npc.title,
        sub: npc.desc.slice(0, 92) + (npc.desc.length > 92 ? "…" : ""),
        search: `${npc.title} ${npc.desc} npc supporting ${(npc.chapters || []).join(" ")}`.toLowerCase(),
        run: () => {
          state.activeCharChapter = "all";
          charSearchQuery = npc.title;
          const inp = document.getElementById("char-search-input");
          if (inp) inp.value = npc.title;
          activateTab("tab-characters", true);
          renderCharactersTab();
        }
      });
    });
    // Puzzles (24)
    (DATA.puzzles || []).forEach(p => {
      const link = stepByPuzzleId[p.id];
      items.push({
        scope: "PUZZLE",
        badge: `PUZZLE #${String(p.id).padStart(2, "0")}${p.missable ? " • MISSABLE" : ""}`,
        badgeCls: "badge-crimson",
        icon: "bi-puzzle-fill",
        title: `${p.location} (Ch.${p.chapter})`,
        sub: p.target,
        search: `puzzle ${p.id} #${p.id} ${p.location} ${p.target} ${p.note} ch${p.chapter} ${p.missable ? "missable" : ""}`.toLowerCase(),
        run: () => link ? jumpToWalkthrough(link.chId, link.stepId) : activateTab("tab-puzzles", true)
      });
    });
    // Floorplans (4)
    (DATA.floorplans || []).forEach(fp => {
      const link = stepByFloorplanId[fp.id];
      items.push({
        scope: "FLOORPLAN",
        badge: `FLOORPLAN #${fp.id}`,
        badgeCls: "badge-cyan",
        icon: "bi-map-fill",
        title: fp.title,
        sub: `${fp.question} -> ${fp.answer.slice(0, 70)}`,
        search: `floorplan ${fp.id} ${fp.title} ${fp.question} ${fp.answer} ${fp.chapterName}`.toLowerCase(),
        run: () => link ? jumpToWalkthrough(link.chId, link.stepId) : activateTab("tab-floorplan", true)
      });
    });
    // Conan Exam (50)
    (DATA.conanExam || []).forEach(q => {
      items.push({
        scope: "EXAM",
        badge: `EXAM Q${String(q.id).padStart(2, "0")} • SET ${q.set}`,
        badgeCls: "badge-violet",
        icon: "bi-mortarboard-fill",
        title: `Q${q.id}: ${q.question}`,
        sub: `Answer: ${q.answer}`,
        search: `q${q.id} question ${q.id} set ${q.set} ${q.question} ${q.answer} ${(q.wrong || []).join(" ")}`.toLowerCase(),
        run: () => {
          examSetFilter = "ALL";
          examSearchQuery = q.answer;
          const inp = document.getElementById("exam-search-input");
          if (inp) inp.value = q.answer;
          activateTab("tab-exam", true);
          renderExamTab();
        }
      });
    });
    // Backgrounds (299 UHD + 4-tier ROM Origin)
    (DATA.backgrounds || []).forEach(b => {
      items.push({
        scope: "BG",
        icon: "bi-images c-cyan",
        badge: b.originBadge || b.category,
        badgeCls: b.originType === "unused_leftover" ? "badge-crimson" : (b.originType === "reused" ? "badge-gold" : (b.originType === "shared" ? "badge-cyan" : "badge-emerald")),
        title: b.name,
        sub: `${b.subtitle || ""} • ${(b.chapterLabels || []).join(", ")} • ${b.originSource || ""}`,
        search: `${b.name} ${b.subtitle || ""} ${b.category} ${(b.chapterLabels || []).join(" ")} ${b.originBadge || ""} ${b.originSource || ""} ${b.originNote || ""} bg[${b.bgId}]`.toLowerCase(),
        run: () => jumpToBackground(b.id, b.primaryChapter)
      });
    });
    // Special Tools (8 Official English Tools)
    (DATA.specialTools || []).forEach(t => {
      items.push({
        scope: "TOOL",
        icon: "bi-tools c-gold",
        badge: t.plate,
        badgeCls: "badge-gold",
        title: `${t.name} (Other -> ${t.plate})`,
        sub: `${t.chapterLabels.join(", ")} • ${t.desc.slice(0, 80)}`,
        search: `${t.name} ${t.plate} ${t.desc} ${t.chapterLabels.join(" ")} other tool gadget`.toLowerCase(),
        run: () => jumpToSpecialTool(t.id)
      });
    });
    // Fun Facts (ROM Forensics & 2009 Crossover Leftovers)
    if (DATA.funFacts) {
      const ff = DATA.funFacts;
      items.push({
        scope: "FUNFACT",
        icon: "bi-stars c-violet",
        badge: "ROM TRIVIA",
        badgeCls: "badge-violet",
        title: ff.title,
        sub: "102 byte-identical FNT files • Conan & Kindaichi (2009, C7KJ) vs Rondo of the Blue Jewel (2011, TKNJ)",
        search: `fun facts rom trivia forensics conakin c7kj conan tknj md5 kindaichi 2009 leftover shared engine dna`.toLowerCase(),
        run: () => jumpToFunFactSection("ff-sec-comparison", "all")
      });
      (ff.unusedLeftoverBackdrops || []).forEach(lb => {
        items.push({
          scope: "FUNFACT",
          icon: "bi-exclamation-diamond-fill c-crimson",
          badge: "UNUSED 2009",
          badgeCls: "badge-crimson",
          title: `Unused Leftover ${lb.slot2011}: ${lb.label}`,
          sub: lb.desc,
          search: `fun facts unused leftover ${lb.slot2011} ${lb.slot2009} ${lb.label} ${lb.desc} kindaichi 2009`.toLowerCase(),
          run: () => jumpToFunFactSection("ff-sec-1a", "unused")
        });
      });
      (ff.dormantMiniGames || []).forEach(mg => {
        items.push({
          scope: "FUNFACT",
          icon: "bi-controller c-gold",
          badge: "DORMANT MG",
          badgeCls: "badge-gold",
          title: mg.title,
          sub: mg.desc.slice(0, 100) + (mg.desc.length > 100 ? "…" : ""),
          search: `fun facts dormant minigame ${mg.code} ${mg.title} ${mg.desc} ${(mg.files || []).join(" ")}`.toLowerCase(),
          run: () => jumpToFunFactSection("ff-sec-1b", "unused")
        });
      });
      (ff.unusedMenusAndTables || []).forEach(um => {
        items.push({
          scope: "FUNFACT",
          icon: "bi-file-earmark-code-fill c-crimson",
          badge: "UNUSED FILE",
          badgeCls: "badge-crimson",
          title: `${um.title} (${um.path})`,
          sub: um.desc.slice(0, 100) + (um.desc.length > 100 ? "…" : ""),
          search: `fun facts unused menu table ${um.path} ${um.title} ${um.desc}`.toLowerCase(),
          run: () => jumpToFunFactSection("ff-sec-1c", "unused")
        });
      });
      items.push({
        scope: "FUNFACT",
        icon: "bi-layers-fill c-cyan",
        badge: "SHARED DNA",
        badgeCls: "badge-cyan",
        title: "Shared & Reused Assets: Backdrops, 3D Evidence, UI & Audio Forensics",
        sub: "Agasa's House bg[3], Soccer Pitch bg[527], 3D models (cup/pick/stone), 56/189 WAVEARC audio banks",
        search: `fun facts shared reused agasa soccer pitch g3d cup pick stone sound_data.sdat wavearc seq audio bg[3] bg[527] bg[528] bg[529]`.toLowerCase(),
        run: () => jumpToFunFactSection("ff-sec-shared", "shared")
      });
      items.push({
        scope: "FUNFACT",
        icon: "bi-shield-check c-emerald",
        badge: "MYTHBUSTER",
        badgeCls: "badge-emerald",
        title: "Mythbuster: ROM Purity & Old Warehouse (bg[79]) Verification",
        sub: "Confirmed in unmodified JPN ROM TKNJ; Old Warehouse bg[79] is 100% Original to Blue Jewel",
        search: `fun facts mythbuster old warehouse bg[79] e6_008_00 rom purity tknj japanese patch`.toLowerCase(),
        run: () => jumpToFunFactSection("ff-sec-mythbuster", "all")
      });
    }
    return items;
  })();

  const CMD_PAGE_SIZE = 10;
  let cmdPage = 0;
  let cmdTotalPages = 1;

  function renderCmdResults() {
    const inp = document.getElementById("cmd-search-input");
    const list = document.getElementById("cmd-search-results");
    const cntEl = document.getElementById("cmd-results-count");
    const prevBtn = document.getElementById("cmd-prev-page");
    const nextBtn = document.getElementById("cmd-next-page");
    const pageInfo = document.getElementById("cmd-page-info");
    if (!list) return;
    const q = (inp ? inp.value : "").trim().toLowerCase();
    const terms = q ? q.split(/\s+/).filter(Boolean) : [];
    const matched = CMD_INDEX.filter(it => {
      if (cmdScope !== "ALL" && it.scope !== cmdScope) return false;
      if (!terms.length) return true;
      return terms.every(t => it.search.includes(t));
    });
    cmdTotalPages = Math.max(1, Math.ceil(matched.length / CMD_PAGE_SIZE));
    if (cmdPage >= cmdTotalPages) cmdPage = cmdTotalPages - 1;
    if (cmdPage < 0) cmdPage = 0;

    const startIdx = cmdPage * CMD_PAGE_SIZE;
    cmdCurrentItems = matched.slice(startIdx, startIdx + CMD_PAGE_SIZE);
    if (cmdActiveIdx >= cmdCurrentItems.length) cmdActiveIdx = 0;

    if (cntEl) {
      if (!matched.length) {
        cntEl.textContent = "0 matches";
      } else {
        const endNum = startIdx + cmdCurrentItems.length;
        cntEl.textContent = `Showing ${startIdx + 1}–${endNum} of ${matched.length} entr${matched.length === 1 ? "y" : "ies"}`;
      }
    }
    if (pageInfo) pageInfo.textContent = `Page ${cmdPage + 1} / ${cmdTotalPages}`;
    if (prevBtn) prevBtn.disabled = cmdPage <= 0;
    if (nextBtn) nextBtn.disabled = cmdPage >= cmdTotalPages - 1;

    if (!cmdCurrentItems.length) {
      list.innerHTML = `<div class="cmd-empty"><i class="bi bi-search"></i> No matching casebook entries for "<strong>${q.replace(/</g, "&lt;")}</strong>".</div>`;
      return;
    }
    list.innerHTML = cmdCurrentItems.map((it, idx) => `
      <button type="button" class="cmd-result-row ${idx === cmdActiveIdx ? "is-active" : ""}" data-cmd-idx="${idx}">
        <div class="cmd-res-ico"><i class="bi ${it.icon}"></i></div>
        <div class="cmd-res-main">
          <div class="cmd-res-title">${it.title}</div>
          <div class="cmd-res-sub">${it.sub}</div>
        </div>
        <span class="dock-badge ${it.badgeCls}">${it.badge}</span>
      </button>
    `).join("");

    list.querySelectorAll(".cmd-result-row").forEach(btn => {
      btn.addEventListener("click", () => {
        const item = cmdCurrentItems[Number(btn.dataset.cmdIdx)];
        if (item) {
          closeModal("cmdSearchModal");
          item.run();
        }
      });
    });
  }

  function openCmdSearch() {
    openModal("cmdSearchModal");
    cmdActiveIdx = 0;
    cmdPage = 0;
    renderCmdResults();
    const inp = document.getElementById("cmd-search-input");
    if (inp) setTimeout(() => { inp.focus(); inp.select(); }, 40);
  }

  /**
   * [09] Initialize Ctrl+K / Cmd+K Global Command Palette search engine
   * spanning Walkthrough, Keywords, Characters, Puzzles, Floorplan, Memories,
   * Conan Exam, 299 UHD Backgrounds, 8 Special Tools, and ROM Fun Facts.
   */
  function initCmdPalette() {
    const btnNav = document.getElementById("btn-open-cmd-search");
    const btnHero = document.getElementById("btn-hero-search");
    const inp = document.getElementById("cmd-search-input");
    const prevBtn = document.getElementById("cmd-prev-page");
    const nextBtn = document.getElementById("cmd-next-page");
    if (btnNav) btnNav.addEventListener("click", openCmdSearch);
    if (btnHero) btnHero.addEventListener("click", openCmdSearch);
    const scrollCmdTop = () => { const l = document.getElementById("cmd-search-results"); if (l) l.scrollTop = 0; };
    if (prevBtn) prevBtn.addEventListener("click", () => { if (cmdPage > 0) { cmdPage--; cmdActiveIdx = 0; renderCmdResults(); scrollCmdTop(); } });
    if (nextBtn) nextBtn.addEventListener("click", () => { if (cmdPage < cmdTotalPages - 1) { cmdPage++; cmdActiveIdx = 0; renderCmdResults(); scrollCmdTop(); } });
    document.querySelectorAll("[data-cmd-scope]").forEach(btn => {
      btn.addEventListener("click", () => {
        document.querySelectorAll("[data-cmd-scope]").forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        cmdScope = btn.dataset.cmdScope;
        cmdActiveIdx = 0;
        cmdPage = 0;
        renderCmdResults();
      });
    });
    if (inp) {
      inp.addEventListener("input", () => { cmdActiveIdx = 0; cmdPage = 0; renderCmdResults(); });
      inp.addEventListener("keydown", e => {
        if (!cmdCurrentItems.length) return;
        if (e.key === "ArrowDown") {
          e.preventDefault();
          cmdActiveIdx = (cmdActiveIdx + 1) % cmdCurrentItems.length;
          renderCmdResults();
          const act = document.querySelector(".cmd-result-row.is-active");
          if (act) act.scrollIntoView({ block: "nearest" });
        } else if (e.key === "ArrowUp") {
          e.preventDefault();
          cmdActiveIdx = (cmdActiveIdx - 1 + cmdCurrentItems.length) % cmdCurrentItems.length;
          renderCmdResults();
          const act = document.querySelector(".cmd-result-row.is-active");
          if (act) act.scrollIntoView({ block: "nearest" });
        } else if (e.key === "Enter") {
          e.preventDefault();
          const item = cmdCurrentItems[cmdActiveIdx];
          if (item) {
            closeModal("cmdSearchModal");
            item.run();
          }
        }
      });
    }
  }

  initThemeSwitcher();
  initBgAndToolsControls();
  initCmdPalette();
  initHeroOpeningVideo();
  initScrollAndMotion();
  setupKeywordCardPreviews();
  activateTab(state.activeTab || "tab-walkthrough");
  refreshAll();
})();

/* =====================================================================
   AI Final Studio — Interactive Logic
   ===================================================================== */

(() => {
  "use strict";

  const STORAGE_KEY = "ai_final_studio_v1";
  const LETTERS = ["A", "B", "C", "D"];

  const defaultState = {
    theme: "light",
    answers: {},       // qid -> optionIndex (mcq)
    bookmarks: {},     // qid -> boolean
    essayGrades: {},   // qid -> "got" | "partial" | "miss"
    essayDrafts: {},   // qid -> text
    calcDrafts: {}     // qid -> { fieldId: value }
  };

  let state = loadState();
  let revealAll = false;
  let bankOrder = window.QUESTIONS.map(q => q.id);

  // Mock exam state
  let mock = null; // { mode, questions, answers, flags, submitted, timeLeft, timerId, title }

  // Demo visualizer state
  let demoAlgo = "astar";
  let demoStep = 0;

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return structuredClone(defaultState);
      return { ...structuredClone(defaultState), ...JSON.parse(raw) };
    } catch {
      return structuredClone(defaultState);
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch { /* ignore quota */ }
  }

  function toast(msg) {
    const el = document.getElementById("toast");
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(toast._t);
    toast._t = setTimeout(() => el.classList.remove("show"), 2200);
  }

  function getSource(id) {
    return window.SOURCES.find(s => s.id === id) || { label: id, short: id, cls: "src-original" };
  }

  function getTopic(id) {
    return window.TOPICS.find(t => t.id === id) || { label: id };
  }

  function getQuestion(id) {
    return window.QUESTIONS.find(q => q.id === id);
  }

  function renderDiagram(spec) {
    if (!spec || !window.DIAGRAMS || !window.DIAGRAMS[spec.fn]) return "";
    const svg = window.DIAGRAMS[spec.fn](...(spec.args || []));
    return `
      <div class="diagram-box">
        ${svg}
        ${spec.caption ? `<div class="diagram-caption">${escapeHtml(spec.caption)}</div>` : ""}
      </div>
    `;
  }

  function escapeHtml(s) {
    return String(s ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function formatExplain(text) {
    return escapeHtml(text).replace(/\n/g, "<br />");
  }

  /* ===================================================================
     THEME & NAVIGATION
     =================================================================== */
  function applyTheme() {
    document.documentElement.setAttribute("data-theme", state.theme);
    const btn = document.getElementById("themeToggle");
    if (btn) btn.textContent = state.theme === "dark" ? "☀️" : "🌙";
  }

  function switchView(viewId) {
    document.querySelectorAll(".view").forEach(v => v.classList.remove("active"));
    const target = document.getElementById(`view-${viewId}`);
    if (target) target.classList.add("active");

    document.querySelectorAll(".nav-tab").forEach(t => {
      t.classList.toggle("active", t.dataset.view === viewId);
    });

    if (viewId === "dashboard") renderDashboard();
    if (viewId === "bank") renderBank();
    if (viewId === "essays") renderEssays();
    if (viewId === "lectures") renderLectures();
    if (viewId === "tricks") renderTricks();

    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  /* ===================================================================
     DASHBOARD
     =================================================================== */
  function renderDashboard() {
    const all = window.QUESTIONS;
    const mcqs = all.filter(q => q.type === "mcq");
    const essays = all.filter(q => q.type === "essay");
    const solvedMcq = mcqs.filter(q => state.answers[q.id] !== undefined);
    const correctMcq = solvedMcq.filter(q => state.answers[q.id] === q.answer);
    const accuracy = solvedMcq.length ? Math.round((correctMcq.length / solvedMcq.length) * 100) : 0;
    const bookmarkedCount = all.filter(q => state.bookmarks[q.id]).length;

    document.getElementById("dashboardStats").innerHTML = `
      <div class="stat-tile"><strong>${all.length}</strong><span>إجمالي الأسئلة (${mcqs.length} MCQ + ${essays.length} مقالي)</span></div>
      <div class="stat-tile"><strong>${solvedMcq.length}/${mcqs.length}</strong><span>أسئلة MCQ محلولة</span></div>
      <div class="stat-tile"><strong>${solvedMcq.length ? accuracy + "%" : "—"}</strong><span>نسبة الدقة الحالية</span></div>
      <div class="stat-tile"><strong>${bookmarkedCount}</strong><span>أسئلة محفوظة للمراجعة ⭐</span></div>
    `;

    // Sources grid
    document.getElementById("sourcesGrid").innerHTML = window.SOURCES.map(src => {
      const qs = all.filter(q => q.source === src.id);
      const qMcq = qs.filter(q => q.type === "mcq");
      const qSolved = qMcq.filter(q => state.answers[q.id] !== undefined).length;
      const qEssay = qs.filter(q => q.type === "essay").length;
      return `
        <div class="source-card" data-filter-source="${src.id}">
          <div class="source-card-top">
            <span class="source-pill ${src.cls}">${escapeHtml(src.short)}</span>
            <span class="muted small">${qMcq.length} MCQ${qEssay ? ` + ${qEssay} مقالي` : ""}</span>
          </div>
          <h4>${escapeHtml(src.label)}</h4>
          <p>${escapeHtml(src.desc)}</p>
          <div class="mini-bar"><div style="width:${qMcq.length ? (qSolved / qMcq.length) * 100 : 0}%"></div></div>
          <small class="muted">تم حل ${qSolved} من ${qMcq.length} اختياري</small>
        </div>
      `;
    }).join("");

    document.querySelectorAll("[data-filter-source]").forEach(el => {
      el.addEventListener("click", () => {
        document.getElementById("sourceFilter").value = el.dataset.filterSource;
        document.getElementById("topicFilter").value = "all";
        document.getElementById("typeFilter").value = "all";
        document.getElementById("statusFilter").value = "all";
        document.getElementById("searchInput").value = "";
        switchView("bank");
      });
    });

    // Topics grid
    document.getElementById("topicsProgressGrid").innerHTML = window.TOPICS.map(t => {
      const qs = all.filter(q => q.topic === t.id && q.type === "mcq");
      const solved = qs.filter(q => state.answers[q.id] !== undefined);
      const right = solved.filter(q => state.answers[q.id] === q.answer);
      const pct = qs.length ? Math.round((solved.length / qs.length) * 100) : 0;
      return `
        <div class="topic-tile" data-filter-topic="${t.id}">
          <div class="topic-tile-head">
            <span>${escapeHtml(t.label)}</span>
            <span>${pct}%</span>
          </div>
          <div class="mini-bar"><div style="width:${pct}%"></div></div>
          <small>محلول ${solved.length}/${qs.length}${solved.length ? ` • صح ${right.length}` : ""}</small>
        </div>
      `;
    }).join("");

    document.querySelectorAll("[data-filter-topic]").forEach(el => {
      el.addEventListener("click", () => {
        document.getElementById("topicFilter").value = el.dataset.filterTopic;
        document.getElementById("sourceFilter").value = "all";
        document.getElementById("typeFilter").value = "all";
        document.getElementById("statusFilter").value = "all";
        switchView("bank");
      });
    });
  }

  /* ===================================================================
     QUESTION CARD BUILDERS
     =================================================================== */
  function buildMcqCard(q, indexLabel, opts = {}) {
    const src = getSource(q.source);
    const topic = getTopic(q.topic);
    const isMock = Boolean(opts.mockMode);
    const chosen = isMock ? opts.mockAnswer : state.answers[q.id];
    const submitted = isMock ? opts.mockSubmitted : (chosen !== undefined || revealAll);
    const isCorrect = chosen !== undefined && chosen === q.answer;
    const isWrong = chosen !== undefined && chosen !== q.answer;
    const bookmarked = Boolean(state.bookmarks[q.id]);
    const flagged = Boolean(opts.flagged);

    let cardClass = "q-card";
    if (!isMock || submitted) {
      if (isCorrect) cardClass += " is-correct";
      else if (isWrong) cardClass += " is-wrong";
    }

    const kindBadge = q.kind === "expansion"
      ? `<span class="kind-pill">📌 Expansion / Visit Order</span>`
      : q.kind === "path"
      ? `<span class="kind-pill">🎯 Final Path</span>`
      : "";

    const optionsHtml = q.options.map((opt, idx) => {
      let cls = "opt-btn";
      if (isMock && !submitted) {
        if (chosen === idx) cls += " selected";
      } else if (submitted) {
        if (idx === q.answer) cls += " correct";
        else if (chosen === idx && chosen !== q.answer) cls += " wrong";
      }
      return `
        <button type="button" class="${cls}" data-qid="${q.id}" data-opt="${idx}">
          <span class="opt-letter">${LETTERS[idx]}</span>
          <span>${escapeHtml(opt)}</span>
        </button>
      `;
    }).join("");

    const showExplain = isMock ? submitted : (submitted);
    const explainHtml = showExplain ? `
      <div class="explain-box">
        <h5>${chosen === undefined ? "📖 الإجابة النموذجية والشرح" : isCorrect ? "✅ إجابة صحيحة! أحسنت" : `❌ إجابة غير صحيحة — الإجابة الصح هي (${LETTERS[q.answer]})`}</h5>
        <p>${formatExplain(q.explain)}</p>
        ${q.trick ? `<div class="trick-callout"><strong>⚡ فكرة / تريكة السؤال:</strong> ${escapeHtml(q.trick)}</div>` : ""}
        ${q.pencilNote ? `<div class="pencil-warning">${escapeHtml(q.pencilNote)}</div>` : ""}
      </div>
    ` : "";

    return `
      <article class="${cardClass}" id="qcard-${isMock ? "mock-" : ""}${q.id}">
        <div class="q-meta">
          <div class="q-badges">
            <span class="q-num">${escapeHtml(indexLabel)}</span>
            <span class="source-pill ${src.cls}">${escapeHtml(q.sourceRef)}</span>
            <span class="topic-pill">${escapeHtml(topic.label)}</span>
            ${kindBadge}
          </div>
          <div class="q-actions">
            ${isMock ? `<button type="button" class="mini-icon-btn ${flagged ? "active" : ""}" data-flag="${q.id}">${flagged ? "🚩 مُعلَّم" : "🏳 تعليم"}</button>` : ""}
            <button type="button" class="mini-icon-btn ${bookmarked ? "active" : ""}" data-bm="${q.id}">${bookmarked ? "⭐ محفوظ" : "☆ حفظ"}</button>
            ${!isMock && chosen !== undefined ? `<button type="button" class="mini-icon-btn" data-reset-q="${q.id}" title="أعد المحاولة">↺</button>` : ""}
          </div>
        </div>
        <p class="q-stem">${escapeHtml(q.stem)}</p>
        ${q.tableHtml || ""}
        ${q.diagram ? renderDiagram(q.diagram) : ""}
        <div class="options-grid">${optionsHtml}</div>
        ${!isMock && !submitted ? `
          <div class="q-footer-bar">
            <button type="button" class="mini-icon-btn" data-reveal-q="${q.id}">💡 اعرض الحل والشرح</button>
          </div>
        ` : ""}
        ${explainHtml}
      </article>
    `;
  }

  function buildEssayCard(q, indexLabel, opts = {}) {
    const src = getSource(q.source);
    const topic = getTopic(q.topic);
    const bookmarked = Boolean(state.bookmarks[q.id]);
    const grade = state.essayGrades[q.id] || "";
    const draft = state.essayDrafts[q.id] || "";
    const calcDraft = state.calcDrafts[q.id] || {};
    const open = Boolean(opts.forceOpen || state._openEssays?.[q.id]);

    const calcHtml = q.calcFields ? `
      <div class="calc-grid">
        ${q.calcFields.map(f => `
          <div class="calc-field">
            <label for="calc-${q.id}-${f.id}">${escapeHtml(f.label)}</label>
            <input type="number" step="any" id="calc-${q.id}-${f.id}" data-calc-q="${q.id}" data-calc-f="${f.id}" value="${escapeHtml(calcDraft[f.id] ?? "")}" placeholder="اكتب الناتج" />
          </div>
        `).join("")}
      </div>
      <button type="button" class="btn btn-sm btn-secondary" data-check-calc="${q.id}">تحقق من أرقامي ✓</button>
    ` : "";

    return `
      <article class="q-card" id="qcard-${opts.mockMode ? "mock-" : ""}${q.id}">
        <div class="q-meta">
          <div class="q-badges">
            <span class="q-num">${escapeHtml(indexLabel)}</span>
            <span class="source-pill ${src.cls}">${escapeHtml(q.sourceRef)}</span>
            <span class="topic-pill">${escapeHtml(topic.label)}</span>
            ${q.marks ? `<span class="kind-pill">${q.marks} درجات</span>` : ""}
          </div>
          <div class="q-actions">
            <button type="button" class="mini-icon-btn ${bookmarked ? "active" : ""}" data-bm="${q.id}">${bookmarked ? "⭐ محفوظ" : "☆ حفظ"}</button>
          </div>
        </div>
        <p class="q-stem">${escapeHtml(q.stem)}</p>
        ${q.tableHtml || ""}
        ${q.diagram ? renderDiagram(q.diagram) : ""}

        <div class="essay-workspace">
          ${calcHtml}
          <label for="draft-${q.id}" style="margin-top:${q.calcFields ? "10px" : "0"}">مساحة الحل / ملاحظاتك (تُحفظ تلقائياً):</label>
          <textarea class="essay-textarea" id="draft-${q.id}" data-draft-q="${q.id}" placeholder="اكتب خطواتك هنا (مثلاً خطوات التحويل لـ CNF أو قيم Minimax)...">${escapeHtml(draft)}</textarea>
        </div>

        <div class="q-footer-bar">
          <button type="button" class="btn btn-sm btn-primary" data-toggle-essay="${q.id}">${open ? "إخفاء الحل النموذجي" : "اعرض الحل النموذجي وخطوات الشرح"}</button>
          ${grade ? `<span class="source-pill ${grade === "got" ? "src-fall-final" : grade === "partial" ? "src-note" : "src-original"}">${grade === "got" ? "✅ أتقنته" : grade === "partial" ? "⚠️ محتاج مراجعة" : "🔁 راجعه تاني"}</span>` : ""}
        </div>

        ${open ? `
          <div class="explain-box essay-solution">
            <h5>📖 الحل النموذجي خطوة بخطوة</h5>
            ${q.solvedDiagram ? renderDiagram(q.solvedDiagram) : ""}
            ${q.solutionHtml}
            ${q.trick ? `<div class="trick-callout"><strong>⚡ نصيحة الامتحان:</strong> ${escapeHtml(q.trick)}</div>` : ""}
            <div class="self-grade-row">
              <span class="small muted">قيّم حلك لنفسك:</span>
              <button type="button" class="mini-icon-btn ${grade === "got" ? "active" : ""}" data-egrade="${q.id}" data-val="got">✅ حلّيته صح</button>
              <button type="button" class="mini-icon-btn ${grade === "partial" ? "active" : ""}" data-egrade="${q.id}" data-val="partial">⚠️ نص صح</button>
              <button type="button" class="mini-icon-btn ${grade === "miss" ? "active" : ""}" data-egrade="${q.id}" data-val="miss">❌ محتاج أراجعه</button>
            </div>
          </div>
        ` : ""}
      </article>
    `;
  }

  function wireCardEvents(container, opts = {}) {
    // MCQ option clicks
    container.querySelectorAll(".opt-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        const qid = btn.dataset.qid;
        const opt = Number(btn.dataset.opt);
        if (opts.mockMode) {
          if (mock.submitted) return;
          mock.answers[qid] = opt;
          renderMockActive();
          return;
        }
        state.answers[qid] = opt;
        saveState();
        const card = btn.closest(".q-card");
        const q = getQuestion(qid);
        const label = card.querySelector(".q-num").textContent;
        card.outerHTML = buildMcqCard(q, label);
        const newCard = document.getElementById(`qcard-${qid}`);
        if (newCard) wireCardEvents(newCard);
      });
    });

    // Bookmarks
    container.querySelectorAll("[data-bm]").forEach(btn => {
      btn.addEventListener("click", () => {
        const qid = btn.dataset.bm;
        state.bookmarks[qid] = !state.bookmarks[qid];
        saveState();
        btn.classList.toggle("active", state.bookmarks[qid]);
        btn.textContent = state.bookmarks[qid] ? "⭐ محفوظ" : "☆ حفظ";
        toast(state.bookmarks[qid] ? "تم حفظ السؤال للمراجعة ⭐" : "تم إلغاء الحفظ");
      });
    });

    // Mock flag
    container.querySelectorAll("[data-flag]").forEach(btn => {
      btn.addEventListener("click", () => {
        const qid = btn.dataset.flag;
        mock.flags[qid] = !mock.flags[qid];
        renderMockActive();
      });
    });

    // Reset single question
    container.querySelectorAll("[data-reset-q]").forEach(btn => {
      btn.addEventListener("click", () => {
        const qid = btn.dataset.resetQ;
        delete state.answers[qid];
        saveState();
        if (document.getElementById("view-bank").classList.contains("active")) renderBank();
      });
    });

    // Reveal single MCQ explanation without answering
    container.querySelectorAll("[data-reveal-q]").forEach(btn => {
      btn.addEventListener("click", () => {
        const qid = btn.dataset.revealQ;
        const q = getQuestion(qid);
        const card = btn.closest(".q-card");
        const box = document.createElement("div");
        box.className = "explain-box";
        box.innerHTML = `
          <h5>📖 الإجابة الصحيحة: (${LETTERS[q.answer]}) ${escapeHtml(q.options[q.answer])}</h5>
          <p>${formatExplain(q.explain)}</p>
          ${q.trick ? `<div class="trick-callout"><strong>⚡ فكرة / تريكة:</strong> ${escapeHtml(q.trick)}</div>` : ""}
          ${q.pencilNote ? `<div class="pencil-warning">${escapeHtml(q.pencilNote)}</div>` : ""}
        `;
        card.appendChild(box);
        btn.remove();
      });
    });

    // Essay toggle solution
    container.querySelectorAll("[data-toggle-essay]").forEach(btn => {
      btn.addEventListener("click", () => {
        const qid = btn.dataset.toggleEssay;
        state._openEssays = state._openEssays || {};
        state._openEssays[qid] = !state._openEssays[qid];
        if (opts.mockMode) renderMockActive();
        else if (document.getElementById("view-essays").classList.contains("active")) renderEssays();
        else renderBank();
      });
    });

    // Essay textarea drafts
    container.querySelectorAll("[data-draft-q]").forEach(ta => {
      ta.addEventListener("input", () => {
        state.essayDrafts[ta.dataset.draftQ] = ta.value;
        saveState();
      });
    });

    // Essay calc inputs
    container.querySelectorAll("[data-calc-q]").forEach(inp => {
      inp.addEventListener("input", () => {
        const qid = inp.dataset.calcQ, fid = inp.dataset.calcF;
        state.calcDrafts[qid] = state.calcDrafts[qid] || {};
        state.calcDrafts[qid][fid] = inp.value;
        inp.classList.remove("check-ok", "check-bad");
        saveState();
      });
    });

    // Auto-check numeric inputs
    container.querySelectorAll("[data-check-calc]").forEach(btn => {
      btn.addEventListener("click", () => {
        const qid = btn.dataset.checkCalc;
        const q = getQuestion(qid);
        let ok = 0;
        q.calcFields.forEach(f => {
          const inp = document.getElementById(`calc-${qid}-${f.id}`);
          if (!inp) return;
          const val = parseFloat(inp.value);
          const good = !Number.isNaN(val) && Math.abs(val - f.answer) <= f.tol;
          inp.classList.toggle("check-ok", good);
          inp.classList.toggle("check-bad", !good);
          if (good) ok++;
        });
        toast(`النتيجة: ${ok} من ${q.calcFields.length} أرقام صحيحة!`);
      });
    });

    // Essay self-grade
    container.querySelectorAll("[data-egrade]").forEach(btn => {
      btn.addEventListener("click", () => {
        state.essayGrades[btn.dataset.egrade] = btn.dataset.val;
        saveState();
        toast("تم حفظ تقييمك!");
        if (opts.mockMode) renderMockActive();
        else if (document.getElementById("view-essays").classList.contains("active")) renderEssays();
        else renderBank();
      });
    });
  }

  /* ===================================================================
     QUESTION BANK
     =================================================================== */
  function populateFilters() {
    const sf = document.getElementById("sourceFilter");
    sf.innerHTML = `<option value="all">كل المصادر</option>` +
      window.SOURCES.map(s => `<option value="${s.id}">${escapeHtml(s.label)}</option>`).join("");

    const tf = document.getElementById("topicFilter");
    tf.innerHTML = `<option value="all">كل المواضيع</option>` +
      window.TOPICS.map(t => `<option value="${t.id}">${escapeHtml(t.label)}</option>`).join("");
  }

  function renderBank() {
    const search = document.getElementById("searchInput").value.trim().toLowerCase();
    const src = document.getElementById("sourceFilter").value;
    const topic = document.getElementById("topicFilter").value;
    const type = document.getElementById("typeFilter").value;
    const status = document.getElementById("statusFilter").value;

    const ordered = bankOrder.map(getQuestion).filter(Boolean);
    const filtered = ordered.filter(q => {
      if (src !== "all" && q.source !== src) return false;
      if (topic !== "all" && q.topic !== topic) return false;
      if (type !== "all" && q.type !== type) return false;
      if (status === "unsolved") {
        if (q.type === "mcq" && state.answers[q.id] !== undefined) return false;
        if (q.type === "essay" && state.essayGrades[q.id]) return false;
      }
      if (status === "wrong" && (q.type !== "mcq" || state.answers[q.id] === undefined || state.answers[q.id] === q.answer)) return false;
      if (status === "correct" && (q.type !== "mcq" || state.answers[q.id] !== q.answer)) return false;
      if (status === "bookmarked" && !state.bookmarks[q.id]) return false;
      if (search) {
        const hay = `${q.stem} ${q.sourceRef} ${q.explain || ""} ${(q.options || []).join(" ")}`.toLowerCase();
        if (!hay.includes(search)) return false;
      }
      return true;
    });

    document.getElementById("bankCountLabel").textContent = `معروض ${filtered.length} من إجمالي ${window.QUESTIONS.length} سؤال`;
    const list = document.getElementById("questionList");
    if (!filtered.length) {
      list.innerHTML = `<div class="card empty-state"><h3>مفيش أسئلة مطابقة للفلتر ده 🤔</h3><p>جرّب تغيّر البحث أو المصدر أو الحالة.</p></div>`;
      return;
    }

    list.innerHTML = filtered.map((q, i) =>
      q.type === "mcq"
        ? buildMcqCard(q, `#${i + 1}`)
        : buildEssayCard(q, `مقالي #${i + 1}`)
    ).join("");

    wireCardEvents(list);
  }

  /* ===================================================================
     ESSAYS VIEW
     =================================================================== */
  function renderEssays() {
    const essays = window.QUESTIONS.filter(q => q.type === "essay");
    const container = document.getElementById("essayList");
    container.innerHTML = essays.map((q, i) => buildEssayCard(q, `مسألة ${i + 1}`)).join("");
    wireCardEvents(container);
  }

  /* ===================================================================
     MOCK FINAL EXAM SIMULATOR
     =================================================================== */
  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function startMock() {
    const mode = document.querySelector('input[name="mockMode"]:checked').value;
    const allMcq = window.QUESTIONS.filter(q => q.type === "mcq");
    const realMcq = allMcq.filter(q => ["med-mid","cyb-mid","cyb-nov26","fall-final","spring-final","rev-exam"].includes(q.source));
    const realEssays = window.QUESTIONS.filter(q => q.type === "essay" && ["fall-final","spring-final","rev-exam","fall24-mid"].includes(q.source));

    let chosenMcq = [], chosenEssay = [], minutes = 60, title = "";
    if (mode === "full") {
      chosenMcq = shuffle(allMcq).slice(0, 50);
      chosenEssay = realEssays.slice(0, 4); // 10+10+8+7 or exam essays
      minutes = 120;
      title = "محاكاة فاينل كامل (50 MCQ + 4 مقالي)";
    } else if (mode === "mcq50") {
      chosenMcq = shuffle(allMcq).slice(0, 50);
      minutes = 60;
      title = "ماراثون 50 سؤال اختياري (25 درجة)";
    } else if (mode === "quick20") {
      chosenMcq = shuffle(allMcq).slice(0, 20);
      minutes = 20;
      title = "كويز سريع (20 سؤال)";
    } else {
      chosenMcq = shuffle(realMcq).slice(0, 50);
      minutes = 60;
      title = "50 سؤال من امتحانات د. نهى السابقة فقط";
    }

    if (mock?.timerId) clearInterval(mock.timerId);
    mock = {
      mode,
      title,
      mcqs: chosenMcq,
      essays: chosenEssay,
      answers: {},
      flags: {},
      submitted: false,
      timeLeft: minutes * 60,
      timerId: null
    };

    document.getElementById("mockSetup").classList.add("hidden");
    document.getElementById("mockActive").classList.remove("hidden");
    document.getElementById("mockResultBanner").classList.add("hidden");
    document.getElementById("mockTitleLabel").textContent = title;

    updateTimerDisplay();
    mock.timerId = setInterval(() => {
      if (mock.submitted) return;
      mock.timeLeft--;
      updateTimerDisplay();
      if (mock.timeLeft <= 0) {
        submitMock();
      }
    }, 1000);

    renderMockActive();
  }

  function updateTimerDisplay() {
    const el = document.getElementById("mockTimer");
    const m = Math.floor(Math.max(0, mock.timeLeft) / 60);
    const s = Math.max(0, mock.timeLeft) % 60;
    el.textContent = `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
    el.classList.toggle("low", mock.timeLeft < 300);
  }

  function renderMockActive() {
    const answeredCount = mock.mcqs.filter(q => mock.answers[q.id] !== undefined).length;
    document.getElementById("mockProgressText").textContent = `تم حل ${answeredCount} / ${mock.mcqs.length} اختياري${mock.essays.length ? ` + ${mock.essays.length} مقالي` : ""}`;
    document.getElementById("mockProgressFill").style.width = `${(answeredCount / mock.mcqs.length) * 100}%`;

    const container = document.getElementById("mockQuestionsContainer");
    let html = mock.mcqs.map((q, i) => buildMcqCard(q, `س${i + 1}`, {
      mockMode: true,
      mockAnswer: mock.answers[q.id],
      mockSubmitted: mock.submitted,
      flagged: mock.flags[q.id]
    })).join("");

    if (mock.essays.length) {
      html += `<div class="section-head"><h3>الجزء الثاني: الأسئلة المقالية (25 درجة تقريباً)</h3></div>`;
      html += mock.essays.map((q, i) => buildEssayCard(q, `مقالي ${i + 1}`, {
        mockMode: true,
        forceOpen: mock.submitted
      })).join("");
    }

    container.innerHTML = html;
    wireCardEvents(container, { mockMode: true });

    // Palette
    const pal = document.getElementById("mockPaletteGrid");
    pal.innerHTML = mock.mcqs.map((q, i) => {
      let cls = "pal-btn";
      if (mock.submitted) {
        if (mock.answers[q.id] === q.answer) cls += " right";
        else cls += " wrong";
      } else if (mock.answers[q.id] !== undefined) {
        cls += " solved";
      }
      if (mock.flags[q.id]) cls += " flagged";
      return `<button type="button" class="${cls}" data-jump="qcard-mock-${q.id}">${i + 1}</button>`;
    }).join("");

    pal.querySelectorAll("[data-jump]").forEach(btn => {
      btn.addEventListener("click", () => {
        const el = document.getElementById(btn.dataset.jump);
        if (el) el.scrollIntoView({ behavior: "smooth", block: "center" });
      });
    });
  }

  function submitMock() {
    if (!mock || mock.submitted) return;
    mock.submitted = true;
    clearInterval(mock.timerId);

    // Save into global progress too
    let right = 0;
    mock.mcqs.forEach(q => {
      if (mock.answers[q.id] !== undefined) {
        state.answers[q.id] = mock.answers[q.id];
      }
      if (mock.answers[q.id] === q.answer) right++;
    });
    saveState();

    const marksEarned = (right * 0.5).toFixed(1);
    const totalMcqMarks = (mock.mcqs.length * 0.5).toFixed(1);
    const pct = Math.round((right / mock.mcqs.length) * 100);

    const banner = document.getElementById("mockResultBanner");
    banner.className = "result-banner";
    banner.innerHTML = `
      <div>
        <div class="result-score">${marksEarned} / ${totalMcqMarks} درجة MCQ (${pct}%)</div>
        <p style="margin:4px 0 0">حلّيت <b>${right}</b> صح من أصل <b>${mock.mcqs.length}</b> سؤال اختياري.${mock.essays.length ? " انزل تحت وقارن حلك المقالي بالحل النموذجي عشان تحسب باقي الـ 25 درجة!" : ""}</p>
      </div>
      <div style="display:flex;gap:8px;flex-wrap:wrap">
        <button class="btn btn-secondary" id="newMockBtn">امتحان جديد 🔁</button>
      </div>
    `;
    document.getElementById("newMockBtn").addEventListener("click", exitMock);
    document.getElementById("submitMockBtn").classList.add("hidden");
    renderMockActive();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function exitMock() {
    if (mock?.timerId) clearInterval(mock.timerId);
    mock = null;
    document.getElementById("mockActive").classList.add("hidden");
    document.getElementById("mockSetup").classList.remove("hidden");
    document.getElementById("submitMockBtn").classList.remove("hidden");
  }

  /* ===================================================================
     TRICKS & INTERACTIVE EXPANSION vs FINAL PATH DEMO
     =================================================================== */
  function renderDemo() {
    const trace = window.DEMO_TRACES[demoAlgo];
    const maxStep = trace.steps.length - 1;
    demoStep = Math.max(0, Math.min(demoStep, maxStep));
    const cur = trace.steps[demoStep];

    document.getElementById("demoGraphWrap").innerHTML = window.DIAGRAMS.medSearchGraph({
      visited: cur.visited,
      path: cur.path || [],
      active: cur.active,
      pathEdges: cur.path ? trace.pathEdges : []
    });

    document.getElementById("demoStepDesc").innerHTML = `
      <strong>خطوة ${demoStep + 1} من ${trace.steps.length} (${escapeHtml(trace.name)}):</strong><br />
      ${escapeHtml(cur.text)}
    `;
    document.getElementById("demoVisitOrder").textContent = cur.visited.join(" → ");
    document.getElementById("demoFinalPath").textContent = cur.path ? trace.finalPath : "لسه ما وصلناش للـ Goal";
    document.getElementById("demoFrontier").textContent = cur.frontier;
  }

  function renderLectures() {
    const el = document.getElementById("lecturesContainer");
    if (!el || !window.LECTURE_NOTES) return;
    el.innerHTML = window.LECTURE_NOTES.map(l => `
      <div class="card lecture-card">
        <span class="source-pill ${l.badgeCls}">${escapeHtml(l.num)}</span>
        <h3>${escapeHtml(l.title)}</h3>
        <ul>${l.points.map(p => `<li>${p}</li>`).join("")}</ul>
        ${l.table || ""}
      </div>
    `).join("");
  }

  function renderTricks() {
    renderDemo();
    document.getElementById("tricksContainer").innerHTML = window.TRICK_CARDS.map(t => `
      <div class="card trick-card">
        <span class="source-pill ${t.badgeCls}">${escapeHtml(t.badge)}</span>
        <h4 style="margin-top:8px">${escapeHtml(t.title)}</h4>
        <div class="trick-formula">${escapeHtml(t.formula)}</div>
        ${t.body}
      </div>
    `).join("");
  }

  /* ===================================================================
     INIT
     =================================================================== */
  function init() {
    applyTheme();
    populateFilters();
    renderDashboard();

    // Nav tabs
    document.querySelectorAll(".nav-tab").forEach(btn => {
      btn.addEventListener("click", () => switchView(btn.dataset.view));
    });
    document.querySelectorAll("[data-goto]").forEach(btn => {
      btn.addEventListener("click", () => switchView(btn.dataset.goto));
    });
    document.getElementById("brandHome").addEventListener("click", () => switchView("dashboard"));

    // Theme toggle
    document.getElementById("themeToggle").addEventListener("click", () => {
      state.theme = state.theme === "dark" ? "light" : "dark";
      saveState();
      applyTheme();
    });

    // Reset progress
    document.getElementById("resetProgressBtn").addEventListener("click", () => {
      if (!confirm("متأكد إنك عايز تمسح كل الإجابات والتقييمات المحفوظة؟")) return;
      state.answers = {};
      state.essayGrades = {};
      state.bookmarks = {};
      saveState();
      renderDashboard();
      toast("تم تصفير التقدم بنجاح");
    });

    // Bank filters
    ["searchInput", "sourceFilter", "topicFilter", "typeFilter", "statusFilter"].forEach(id => {
      document.getElementById(id).addEventListener("input", renderBank);
      document.getElementById(id).addEventListener("change", renderBank);
    });

    document.getElementById("toggleAllAnswersBtn").addEventListener("click", () => {
      revealAll = !revealAll;
      renderBank();
      toast(revealAll ? "تم إظهار كل الإجابات والشروحات" : "تم إخفاء الإجابات غير المحلولة");
    });

    document.getElementById("shuffleBankBtn").addEventListener("click", () => {
      bankOrder = shuffle(bankOrder);
      renderBank();
      toast("تم خلط ترتيب الأسئلة 🔀");
    });

    // Mock exam buttons
    document.getElementById("startMockBtn").addEventListener("click", startMock);
    document.getElementById("submitMockBtn").addEventListener("click", submitMock);
    document.getElementById("exitMockBtn").addEventListener("click", () => {
      if (!mock?.submitted && !confirm("عايز تخرج من الامتحان التجريبي؟")) return;
      exitMock();
    });

    // Demo visualizer controls
    document.querySelectorAll("#demoAlgoTabs .chip-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        document.querySelectorAll("#demoAlgoTabs .chip-btn").forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        demoAlgo = btn.dataset.algo;
        demoStep = 0;
        renderDemo();
      });
    });
    document.getElementById("demoNextBtn").addEventListener("click", () => { demoStep++; renderDemo(); });
    document.getElementById("demoPrevBtn").addEventListener("click", () => { demoStep--; renderDemo(); });
    document.getElementById("demoAllBtn").addEventListener("click", () => { demoStep = 999; renderDemo(); });
    document.getElementById("demoResetBtn").addEventListener("click", () => { demoStep = 0; renderDemo(); });
  }

  document.addEventListener("DOMContentLoaded", init);
})();

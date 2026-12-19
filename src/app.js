(function () {
  "use strict";

  const DATA = window.PMERJ_DATA;
  const STORAGE_KEY = "pmerj_cfo_cesgranrio_v1";

  const defaultState = {
    theme: "dark",
    dailyHours: 4,
    completedModules: {},      // { moduleId: true }
    completedDays: {},         // { "w1-Seg": true }
    moduleNotes: {},           // { moduleId: "..." }
    questionAnswers: {},       // { qId: { selected: idx, correct: bool } }
    errorNotebook: {},         // { qId: { note: "", mastered: false } }
    flashcardSM2: {},          // { fcId: { interval, reps, ease, due } }
    discursivaDrafts: {},      // { discId: { text: "", checked: [bool...], score: 0 } }
    simuladoHistory: []        // [{ date, total, correct, passed }]
  };

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return structuredClone(defaultState);
      return Object.assign(structuredClone(defaultState), JSON.parse(raw));
    } catch (e) {
      return structuredClone(defaultState);
    }
  }

  let state = loadState();
  function saveState() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch (e) {}
  }

  // UI Session State (non-persisted)
  let ui = {
    view: "dashboard",
    studySubject: "adm",
    studyModule: "adm-1",
    planWeek: 1,
    leiSecaSubject: "all",
    leiSecaCloze: true,
    leiSecaShuffled: false,
    leiSecaOrder: [],
    qMode: "treino",           // treino | simulado
    qSubject: "all",
    qFilter: "all",            // all | unanswered | wrong
    qShuffled: false,
    qOrder: [],
    qHighlightId: null,
    simulado: null,            // { questions, answers, startedAt, durationSec, timerId, finished }
    errSubject: "all",
    fcSubject: "all",
    fcShuffled: true,
    fcRevealed: false,
    fcCurrentId: null,
    discSubject: "all",
    discSelected: "disc-adm-1",
    discShowModel: false,
    discTimerSec: 45 * 60,
    discTimerRunning: false,
    discTimerId: null,
    libQuery: ""
  };

  // Helpers
  const esc = (s) => String(s || "").replace(/[&<>"']/g, (m) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[m]));
  const getSubject = (id) => DATA.subjects.find((s) => s.id === id);
  const allModules = () => DATA.subjects.flatMap((s) => s.modules.map((m) => Object.assign({ subjectId: s.id, subjectName: s.shortName, subjectColor: s.color }, m)));
  const findModule = (modId) => allModules().find((m) => m.id === modId);

  function getDueFlashcards(subjFilter) {
    const now = Date.now();
    return DATA.flashcards.filter((fc) => {
      if (subjFilter && subjFilter !== "all" && fc.subject !== subjFilter) return false;
      const meta = state.flashcardSM2[fc.id];
      return !meta || meta.due <= now;
    });
  }

  function getActiveErrors(subjFilter) {
    return Object.keys(state.errorNotebook)
      .filter((qId) => !state.errorNotebook[qId].mastered)
      .map((qId) => DATA.questions.find((q) => q.id === qId))
      .filter((q) => q && (!subjFilter || subjFilter === "all" || q.subject === subjFilter));
  }

  function computeDailyBlocks(hours) {
    const total = hours * 60;
    const teoria = Math.round(total * 0.45);
    const questoes = Math.round(total * 0.28);
    const revisao = Math.round(total * 0.14);
    const discursiva = total - teoria - questoes - revisao;
    return { total, teoria, questoes, revisao, discursiva };
  }

  function fmtMin(min) {
    const h = Math.floor(min / 60);
    const m = min % 60;
    return h > 0 ? (m > 0 ? `${h}h ${m}min` : `${h}h`) : `${m}min`;
  }

  // Theme
  function applyTheme() {
    document.body.classList.toggle("light", state.theme === "light");
    const btn = document.getElementById("themeToggle");
    if (btn) btn.textContent = state.theme === "light" ? "🌙" : "☀️";
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", state.theme === "light" ? "#f4f6fb" : "#0b1120");
  }

  function openSidebar() {
    document.getElementById("sidebar").classList.add("open");
    const bd = document.getElementById("sidebarBackdrop");
    if (bd) bd.classList.add("open");
  }
  function closeSidebar() {
    document.getElementById("sidebar").classList.remove("open");
    const bd = document.getElementById("sidebarBackdrop");
    if (bd) bd.classList.remove("open");
  }

  // Navigation
  const NAV_ITEMS = [
    { id: "dashboard", icon: "📊", label: "Painel Geral" },
    { id: "plan", icon: "📅", label: "Plano 12 Semanas" },
    { id: "study", icon: "📚", label: "Trilha & Apostilas" },
    { id: "leiseca", icon: "⚖️", label: "Lei Seca Interativa" },
    { id: "questions", icon: "🎯", label: "Questões & Simulados" },
    { id: "errors", icon: "🚨", label: "Caderno de Erros", badge: () => getActiveErrors("all").length },
    { id: "flashcards", icon: "🧠", label: "Flashcards SM-2", badge: () => getDueFlashcards("all").length },
    { id: "discursiva", icon: "✍️", label: "Laboratório Discursivo" },
    { id: "library", icon: "🌐", label: "Biblioteca Oficial" }
  ];

  function renderNav() {
    const nav = document.getElementById("navList");
    nav.innerHTML = NAV_ITEMS.map((item) => {
      const count = item.badge ? item.badge() : null;
      return `<button class="nav-btn ${ui.view === item.id ? "active" : ""}" data-nav="${item.id}">
        <span>${item.icon}</span>
        <span>${item.label}</span>
        ${count !== null && count > 0 ? `<span class="nav-count">${count}</span>` : ""}
      </button>`;
    }).join("");

    nav.querySelectorAll("[data-nav]").forEach((btn) => {
      btn.addEventListener("click", () => {
        ui.view = btn.dataset.nav;
        closeSidebar();
        render();
        window.scrollTo({ top: 0 });
      });
    });

    // Mobile Bottom Navigation Bar
    const bnav = document.getElementById("bottomNav");
    if (bnav) {
      const extraActive = ["leiseca", "errors", "flashcards", "discursiva", "library"].includes(ui.view);
      const pendingBadge = getActiveErrors("all").length;
      const bottomItems = [
        { id: "dashboard", icon: "📊", label: "Painel" },
        { id: "plan", icon: "📅", label: "Plano" },
        { id: "study", icon: "📚", label: "Apostilas" },
        { id: "questions", icon: "🎯", label: "Questões" },
        { id: "__more", icon: "☰", label: "Mais", active: extraActive, dot: pendingBadge }
      ];
      bnav.innerHTML = bottomItems.map((it) => `
        <button class="bottom-nav-btn ${(it.active !== undefined ? it.active : ui.view === it.id) ? "active" : ""}" data-bnav="${it.id}">
          <span>${it.icon}</span>
          <span>${it.label}</span>
          ${it.dot ? `<span class="bottom-nav-dot">${it.dot}</span>` : ""}
        </button>
      `).join("");
      bnav.querySelectorAll("[data-bnav]").forEach((btn) => {
        btn.addEventListener("click", () => {
          if (btn.dataset.bnav === "__more") {
            openSidebar();
          } else {
            ui.view = btn.dataset.bnav;
            closeSidebar();
            render();
            window.scrollTo({ top: 0 });
          }
        });
      });
    }
  }

  // ==================== 1. DASHBOARD ====================
  function renderDashboard() {
    const mods = allModules();
    const doneMods = mods.filter((m) => state.completedModules[m.id]).length;
    const modPct = Math.round((doneMods / mods.length) * 100);

    const answered = Object.values(state.questionAnswers);
    const correct = answered.filter((a) => a.correct).length;
    const accPct = answered.length ? Math.round((correct / answered.length) * 100) : 0;

    const dueFC = getDueFlashcards("all").length;
    const discDone = Object.values(state.discursivaDrafts).filter((d) => (d.text || "").trim().length > 60).length;
    const blocks = computeDailyBlocks(state.dailyHours);

    return `
      <div class="stack">
        <div class="card" style="background: linear-gradient(135deg, rgba(30,58,138,0.28), rgba(245,158,11,0.12));">
          <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:16px;flex-wrap:wrap;">
            <div>
              <div class="badge badge-accent" style="margin-bottom:8px">EDITAL Nº 001/2026 • FUNDAÇÃO CESGRANRIO</div>
              <h2 style="font-size:22px;font-weight:900;margin-bottom:4px">Preparação Completa — Oficial PMERJ (CFO/QOEM)</h2>
              <p style="color:var(--text-muted);font-size:14px;max-width:740px">
                100% do conteúdo programático das 6 disciplinas + Plano adaptável de <strong>12 semanas (3h a 8h/dia)</strong> + Lei Seca com lacunas + Questões CESGRANRIO + <strong>Laboratório Discursivo (4 questões, 30 linhas, corte de 40% em cada)</strong>.
              </p>
            </div>
            <div style="display:flex;gap:8px;flex-wrap:wrap;">
              <button class="btn btn-primary" data-jump="plan">📅 Ver Plano de Hoje (${state.dailyHours}h/dia)</button>
              <button class="btn btn-accent" data-jump="discursiva">✍️ Treinar Discursiva</button>
            </div>
          </div>
        </div>

        <div class="grid-4">
          <div class="stat-card">
            <div class="stat-label">Cobertura do Edital</div>
            <div class="stat-value" style="color:var(--primary)">${modPct}%</div>
            <div class="stat-sub">${doneMods} de ${mods.length} módulos concluídos</div>
            <div class="progress-track" style="margin-top:8px"><div class="progress-fill" style="width:${modPct}%"></div></div>
          </div>
          <div class="stat-card">
            <div class="stat-label">Acerto em Questões</div>
            <div class="stat-value" style="color:var(--success)">${accPct}%</div>
            <div class="stat-sub">${correct}/${answered.length} respondidas (banco: ${DATA.questions.length}q)</div>
            <div class="progress-track" style="margin-top:8px"><div class="progress-fill" style="width:${accPct}%;background:var(--success)"></div></div>
          </div>
          <div class="stat-card">
            <div class="stat-label">Flashcards para Hoje</div>
            <div class="stat-value" style="color:var(--accent)">${dueFC}</div>
            <div class="stat-sub">Revisão espaçada SM-2 (${DATA.flashcards.length} total)</div>
          </div>
          <div class="stat-card">
            <div class="stat-label">Discursivas Treinadas</div>
            <div class="stat-value">${discDone} / ${DATA.discursivas.length}</div>
            <div class="stat-sub">Corte: mín. 2,0/5,0 (40%) em CADA questão</div>
          </div>
        </div>

        <div class="grid-2">
          <div class="card">
            <div class="card-title">📈 Progresso por Disciplina (Peso Real no Edital)</div>
            <div class="stack" style="gap:12px">
              ${DATA.subjects.map((s) => {
                const sDone = s.modules.filter((m) => state.completedModules[m.id]).length;
                const sPct = Math.round((sDone / s.modules.length) * 100);
                const sQs = DATA.questions.filter((q) => q.subject === s.id);
                const sAns = sQs.filter((q) => state.questionAnswers[q.id]);
                const sAcc = sAns.length ? Math.round((sAns.filter((q) => state.questionAnswers[q.id].correct).length / sAns.length) * 100) : null;
                return `
                  <div style="cursor:pointer" data-open-subject="${s.id}">
                    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:4px;font-size:13.5px">
                      <strong>${s.icon} ${s.name} ${s.discursiva ? '<span class="badge badge-accent" style="margin-left:4px">Discursiva</span>' : ""}</strong>
                      <span style="color:var(--text-muted);font-size:12px">${sDone}/${s.modules.length} mód. (${sPct}%)${sAcc !== null ? ` • Acerto: ${sAcc}%` : ""}</span>
                    </div>
                    <div class="progress-track"><div class="progress-fill" style="width:${sPct}%;background:${s.color}"></div></div>
                  </div>`;
              }).join("")}
            </div>
          </div>

          <div class="card">
            <div class="card-title">🎯 Raio-X da Banca CESGRANRIO — CFO PMERJ</div>
            <div class="callout callout-warn" style="margin-top:0">
              <strong>Regra Crítica da Discursiva:</strong> 4 questões de até 30 linhas (5 pts cada = 20 pts) em 3 horas no dia seguinte à Objetiva. <strong>Tirar menos de 2,0 pontos (40%) em QUALQUER uma das 4 questões elimina o candidato!</strong> Direito Administrativo é o 1º critério de desempate.
            </div>
            <ul style="padding-left:18px;margin-top:12px;font-size:13.8px;display:flex;flex-direction:column;gap:6px">
              ${DATA.examInfo.perfilCesgranrio.map((p) => `<li>${esc(p)}</li>`).join("")}
            </ul>
            <div style="margin-top:14px;padding-top:12px;border-top:1px solid var(--border);font-size:13px;color:var(--text-muted)">
              <strong>Sua rotina atual (${state.dailyHours}h/dia):</strong>
              ${fmtMin(blocks.teoria)} Teoria/Lei Seca • ${fmtMin(blocks.questoes)} Questões • ${fmtMin(blocks.revisao)} Flashcards • ${fmtMin(blocks.discursiva)} Discursiva/Erros.
            </div>
          </div>
        </div>
      </div>
    `;
  }

  // ==================== 2. PLANO 12 SEMANAS ====================
  function renderPlan() {
    const blocks = computeDailyBlocks(state.dailyHours);
    const weekObj = DATA.studyPlan.weeks.find((w) => w.week === ui.planWeek) || DATA.studyPlan.weeks[0];
    const totalDays = DATA.studyPlan.weeks.length * 7;
    const checkedDays = Object.values(state.completedDays).filter(Boolean).length;

    return `
      <div class="stack">
        <div class="card">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:14px;flex-wrap:wrap;">
            <div>
              <div class="card-title" style="margin-bottom:4px">📅 Plano de Estudos Adaptável — 12 Semanas (~3 Meses)</div>
              <p style="font-size:13.5px;color:var(--text-muted)">Escolha sua disponibilidade diária (3h mínimo a 8h máximo) e o app recalcula automaticamente os blocos do dia. Concluídos: <strong>${checkedDays}/${totalDays} dias</strong>.</p>
            </div>
            <div>
              <div style="font-size:11.5px;color:var(--text-muted);font-weight:700;margin-bottom:4px">CARGA HORÁRIA DIÁRIA:</div>
              <div class="hours-bar">
                ${[3, 4, 5, 6, 7, 8].map((h) => `<button class="hour-pill ${state.dailyHours === h ? "active" : ""}" data-hours="${h}">${h}h/dia</button>`).join("")}
              </div>
            </div>
          </div>

          <div class="grid-4" style="margin-top:16px">
            <div class="stat-card">
              <div class="stat-label">1. Teoria + Lei Seca</div>
              <div class="stat-value" style="font-size:20px;color:var(--primary)">${fmtMin(blocks.teoria)}</div>
              <div class="stat-sub">Apostila + artigos-chave</div>
            </div>
            <div class="stat-card">
              <div class="stat-label">2. Questões CESGRANRIO</div>
              <div class="stat-value" style="font-size:20px;color:var(--success)">${fmtMin(blocks.questoes)}</div>
              <div class="stat-sub">Fixação + Caderno de Erros</div>
            </div>
            <div class="stat-card">
              <div class="stat-label">3. Revisão SM-2</div>
              <div class="stat-value" style="font-size:20px;color:var(--accent)">${fmtMin(blocks.revisao)}</div>
              <div class="stat-sub">Flashcards (R+1 / R+7 / R+21)</div>
            </div>
            <div class="stat-card">
              <div class="stat-label">4. Discursiva / Súmulas</div>
              <div class="stat-value" style="font-size:20px">${fmtMin(blocks.discursiva)}</div>
              <div class="stat-sub">Esqueleto 30 linhas + STF/STJ</div>
            </div>
          </div>
        </div>

        <div class="grid-4">
          ${DATA.studyPlan.phases.map((p) => `
            <div class="card" style="padding:14px;${weekObj.phase === p.id ? "border-color:var(--accent)" : ""}">
              <div class="badge ${weekObj.phase === p.id ? "badge-accent" : ""}" style="margin-bottom:6px">${p.weeks}</div>
              <div style="font-weight:800;font-size:13.5px;margin-bottom:4px">${p.name}</div>
              <p style="font-size:12.5px;color:var(--text-muted)">${p.focus}</p>
            </div>
          `).join("")}
        </div>

        <div class="tabs">
          ${DATA.studyPlan.weeks.map((w) => {
            const wDone = w.days.filter((d) => state.completedDays[`w${w.week}-${d.day}`]).length;
            return `<button class="tab-btn ${ui.planWeek === w.week ? "active" : ""}" data-week="${w.week}">Sem ${w.week} ${wDone === 7 ? "✓" : `(${wDone}/7)`}</button>`;
          }).join("")}
        </div>

        <div class="card">
          <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:12px;flex-wrap:wrap;margin-bottom:12px">
            <div>
              <div class="badge badge-primary" style="margin-bottom:6px">SEMANA ${weekObj.week} • FASE ${weekObj.phase}</div>
              <h3 style="font-size:18px;font-weight:800">${esc(weekObj.title)}</h3>
              <p style="font-size:13.5px;color:var(--text-muted);margin-top:2px">${esc(weekObj.goal)}</p>
            </div>
            <div class="callout callout-warn" style="margin:0;padding:8px 12px;font-size:12.5px">
              <strong>✍️ Meta Discursiva:</strong> ${esc(weekObj.discursivaTarget)}
            </div>
          </div>

          <div style="border:1px solid var(--border);border-radius:10px;overflow:hidden">
            ${weekObj.days.map((d) => {
              const key = `w${weekObj.week}-${d.day}`;
              const checked = !!state.completedDays[key];
              return `
                <div class="week-day ${checked ? "checked" : ""}">
                  <div class="day-pill">${d.day}</div>
                  <div>
                    <div style="font-size:14px;font-weight:700">${esc(d.focus)}</div>
                    <div style="font-size:12.5px;color:var(--text-muted);margin-top:3px">🔁 Revisão: ${esc(d.review)}</div>
                    <div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:6px">
                      ${d.topics.map((tid) => {
                        const m = findModule(tid);
                        if (!m) return "";
                        return `<button class="btn btn-sm" style="padding:3px 8px;font-size:11.5px" data-open-module="${m.subjectId}:${m.id}">📖 ${esc(m.subjectName)}: ${esc(m.title.slice(0, 38))}${m.title.length > 38 ? "…" : ""}</button>`;
                      }).join("")}
                    </div>
                  </div>
                  <label style="display:flex;align-items:center;gap:6px;cursor:pointer;font-size:12.5px;font-weight:700">
                    <input type="checkbox" ${checked ? "checked" : ""} data-toggle-day="${key}" style="width:18px;height:18px;cursor:pointer" />
                    Feito
                  </label>
                </div>`;
            }).join("")}
          </div>
        </div>
      </div>
    `;
  }

  // ==================== 3. TRILHA & APOSTILAS ====================
  function renderStudy() {
    const subj = getSubject(ui.studySubject) || DATA.subjects[0];
    let mod = subj.modules.find((m) => m.id === ui.studyModule) || subj.modules[0];
    ui.studyModule = mod.id;
    const isDone = !!state.completedModules[mod.id];
    const modQuestions = DATA.questions.filter((q) => q.moduleId === mod.id);

    return `
      <div class="stack">
        <div class="tabs" style="margin-bottom:4px">
          ${DATA.subjects.map((s) => {
            const done = s.modules.filter((m) => state.completedModules[m.id]).length;
            return `<button class="tab-btn ${s.id === subj.id ? "active" : ""}" data-study-subj="${s.id}">${s.icon} ${s.shortName} (${done}/${s.modules.length})</button>`;
          }).join("")}
        </div>

        <div class="card" style="padding:12px 16px;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px">
          <div>
            <strong>${subj.icon} ${subj.name}</strong>
            <span style="color:var(--text-muted);font-size:13px;margin-left:8px">${esc(subj.examWeight)}</span>
          </div>
          ${subj.discursiva ? '<span class="badge badge-accent">✍️ Cai na Prova Discursiva</span>' : '<span class="badge">Somente Prova Objetiva</span>'}
        </div>

        <div class="study-layout">
          <div class="mobile-mod-bar">
            <select class="mobile-select" id="mobileModSelect" aria-label="Selecionar módulo">
              ${subj.modules.map((m, idx) => `<option value="${m.id}" ${m.id === mod.id ? "selected" : ""}>Módulo ${idx + 1}: ${esc(m.title)} ${state.completedModules[m.id] ? "✓" : ""}</option>`).join("")}
            </select>
            <div class="mobile-nav-pair">
              <button class="btn btn-sm" id="prevModBtn" ${subj.modules.findIndex((x) => x.id === mod.id) === 0 ? "disabled" : ""}>← Módulo Anterior</button>
              <button class="btn btn-sm btn-primary" id="nextModBtn" ${subj.modules.findIndex((x) => x.id === mod.id) === subj.modules.length - 1 ? "disabled" : ""}>Próximo Módulo →</button>
            </div>
          </div>

          <div class="module-list">
            ${subj.modules.map((m, idx) => `
              <div class="module-item ${m.id === mod.id ? "active" : ""} ${state.completedModules[m.id] ? "done" : ""}" data-study-mod="${m.id}">
                <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;margin-bottom:3px">
                  <span style="font-size:11px;font-weight:800;color:var(--text-muted)">MÓDULO ${idx + 1}</span>
                  ${state.completedModules[m.id] ? '<span class="badge badge-success" style="font-size:10px">✓ Estudado</span>' : (m.priority === "alta" ? '<span class="badge badge-accent" style="font-size:10px">Alta incidência</span>' : "")}
                </div>
                <div style="font-size:13px;font-weight:700;line-height:1.35">${esc(m.title)}</div>
              </div>
            `).join("")}
          </div>

          <div class="card">
            <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:12px;flex-wrap:wrap;margin-bottom:14px;padding-bottom:12px;border-bottom:1px solid var(--border)">
              <div>
                <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:6px">
                  <span class="badge badge-primary">${subj.name}</span>
                  <span class="badge ${mod.priority === "alta" ? "badge-accent" : ""}">Prioridade: ${mod.priority.toUpperCase()}</span>
                </div>
                <h2 style="font-size:19px;font-weight:900">${esc(mod.title)}</h2>
              </div>
              <div style="display:flex;gap:8px;flex-wrap:wrap">
                <button class="btn ${isDone ? "btn-success" : "btn-primary"}" id="toggleModDone">${isDone ? "✓ Módulo Concluído" : "Marcar como Estudado"}</button>
                ${modQuestions.length ? `<button class="btn btn-accent" data-practice-subj="${subj.id}">🎯 Praticar Questões</button>` : ""}
              </div>
            </div>

            <div class="callout callout-info" style="margin-top:0;margin-bottom:16px">
              <strong>📋 Tópicos do Edital cobertos neste módulo:</strong>
              <ul>${mod.editalItems.map((it) => `<li>${esc(it)}</li>`).join("")}</ul>
            </div>

            <div class="prose">${mod.summary}</div>

            <div class="callout callout-success">
              <strong>✅ Pontos-Chave para Memorizar:</strong>
              <ul>${mod.keyPoints.map((k) => `<li>${esc(k)}</li>`).join("")}</ul>
            </div>

            <div class="callout callout-danger">
              <strong>⚠️ Pegadinhas Clássicas da Banca CESGRANRIO:</strong>
              <ul>${mod.cesgranrioTraps.map((t) => `<li>${esc(t)}</li>`).join("")}</ul>
            </div>

            ${mod.jurisprudencia && mod.jurisprudencia.length ? `
              <div class="callout callout-info">
                <strong>🏛️ Jurisprudência & Súmulas (STF / STJ / Corte IDH):</strong>
                <ul>${mod.jurisprudencia.map((j) => `<li>${esc(j)}</li>`).join("")}</ul>
              </div>` : ""}

            ${mod.leiSeca && mod.leiSeca.length ? `
              <div class="callout callout-warn">
                <strong>⚖️ Lei Seca Essencial deste Módulo:</strong>
                ${mod.leiSeca.map((ls) => `<p style="margin-top:8px"><strong>${esc(ls.ref)}:</strong> "${esc(ls.text)}"</p>`).join("")}
              </div>` : ""}

            ${mod.links && mod.links.length ? `
              <div style="margin-top:16px;padding-top:12px;border-top:1px solid var(--border)">
                <strong style="font-size:13px">🔗 Fontes Oficiais & Legislação Completa:</strong>
                <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:8px">
                  ${mod.links.map((l) => `<a class="btn btn-sm" href="${esc(l.url)}" target="_blank" rel="noopener noreferrer">↗ ${esc(l.label)}</a>`).join("")}
                </div>
              </div>` : ""}

            <div style="margin-top:16px;padding-top:12px;border-top:1px solid var(--border)">
              <strong style="font-size:13px;display:block;margin-bottom:6px">📝 Suas Anotações Pessoais (salvas automaticamente):</strong>
              <textarea id="modNoteInput" class="disc-textarea" style="min-height:95px" placeholder="Escreva resumos, mnemônicos ou dúvidas deste módulo...">${esc(state.moduleNotes[mod.id] || "")}</textarea>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  // ==================== 4. LEI SECA INTERATIVA ====================
  function formatLeiSecaText(item, clozeMode) {
    let html = esc(item.text);
    (item.blanks || []).forEach((term) => {
      const safeTerm = esc(term);
      const regex = new RegExp(safeTerm.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "i");
      if (clozeMode) {
        html = html.replace(regex, `<span class="cloze-blank" title="Clique para revelar">${safeTerm}</span>`);
      } else {
        html = html.replace(regex, `<span class="cloze-highlight">${safeTerm}</span>`);
      }
    });
    return html;
  }

  function pickVariationQuestion(qId) {
    const orig = DATA.questions.find((q) => q.id === qId);
    if (!orig) return null;
    const sameMod = DATA.questions.filter((q) => q.moduleId === orig.moduleId && q.id !== qId);
    const sameSubj = DATA.questions.filter((q) => q.subject === orig.subject && q.id !== qId);
    const pool = sameMod.length ? sameMod : sameSubj;
    const unanswered = pool.filter((q) => !state.questionAnswers[q.id]);
    const candidates = unanswered.length ? unanswered : pool;
    if (!candidates.length) return null;
    return candidates[Math.floor(Math.random() * candidates.length)];
  }

  function renderLeiSeca() {
    let items = [];
    DATA.subjects.forEach((s) => {
      if (ui.leiSecaSubject !== "all" && s.id !== ui.leiSecaSubject) return;
      s.modules.forEach((m) => {
        (m.leiSeca || []).forEach((ls, idx) => {
          items.push({ key: `${m.id}-${idx}`, subject: s, module: m, ls });
        });
      });
    });
    if (ui.leiSecaShuffled) {
      if (ui.leiSecaOrder.length !== items.length) {
        ui.leiSecaOrder = items.map((x) => x.key).sort(() => Math.random() - 0.5);
      }
      const orderMap = new Map(ui.leiSecaOrder.map((k, i) => [k, i]));
      items.sort((a, b) => (orderMap.get(a.key) ?? 9999) - (orderMap.get(b.key) ?? 9999));
    }

    return `
      <div class="stack">
        <div class="card">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap">
            <div>
              <div class="card-title" style="margin-bottom:4px">⚖️ Lei Seca Interativa — Modo Lacunas (Cloze)</div>
              <p style="font-size:13.5px;color:var(--text-muted)">A CESGRANRIO cobra literalidade de artigos, prazos e exceções. Use <strong>Embaralhar</strong> para rotacionar os ${items.length} dispositivos sem viciar na ordem.</p>
            </div>
            <div style="display:flex;gap:8px;flex-wrap:wrap">
              <button class="btn ${ui.leiSecaCloze ? "btn-accent" : ""}" id="toggleClozeMode">${ui.leiSecaCloze ? "🧩 Modo Lacunas ATIVO" : "👁️ Modo Leitura Destacada"}</button>
              <button class="btn btn-sm ${ui.leiSecaShuffled ? "btn-primary" : ""}" id="shuffleLeiSecaBtn">🎲 ${ui.leiSecaShuffled ? "Rotacionar Novamente" : "Embaralhar Ordem"}</button>
              ${ui.leiSecaCloze ? '<button class="btn btn-sm" id="revealAllCloze">Revelar Tudo</button><button class="btn btn-sm" id="hideAllCloze">Ocultar Tudo</button>' : ""}
            </div>
          </div>
          <div class="tabs" style="margin-top:14px;margin-bottom:0">
            <button class="tab-btn ${ui.leiSecaSubject === "all" ? "active" : ""}" data-ls-subj="all">Todas (${items.length})</button>
            ${DATA.subjects.map((s) => `<button class="tab-btn ${ui.leiSecaSubject === s.id ? "active" : ""}" data-ls-subj="${s.id}">${s.icon} ${s.shortName}</button>`).join("")}
          </div>
        </div>

        <div class="stack" style="gap:12px">
          ${items.map((it) => `
            <div class="card">
              <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:8px">
                <div>
                  <span class="badge badge-primary">${it.subject.shortName}</span>
                  <strong style="margin-left:6px;font-size:14.5px">${esc(it.ls.ref)}</strong>
                </div>
                <button class="btn btn-sm" data-open-module="${it.subject.id}:${it.module.id}">📖 Ver Módulo</button>
              </div>
              <p style="font-size:15px;line-height:1.75">"${formatLeiSecaText(it.ls, ui.leiSecaCloze)}"</p>
            </div>
          `).join("")}
        </div>
      </div>
    `;
  }

  // ==================== 5. QUESTÕES & SIMULADOS ====================
  function renderQuestions() {
    if (ui.qMode === "simulado") return renderSimuladoView();

    let filtered = DATA.questions.filter((q) => {
      if (ui.qSubject !== "all" && q.subject !== ui.qSubject) return false;
      const ans = state.questionAnswers[q.id];
      if (ui.qFilter === "unanswered" && ans) return false;
      if (ui.qFilter === "wrong" && (!ans || ans.correct)) return false;
      return true;
    });

    if (ui.qShuffled) {
      if (ui.qOrder.length !== DATA.questions.length) {
        ui.qOrder = DATA.questions.map((x) => x.id).sort(() => Math.random() - 0.5);
      }
      const oMap = new Map(ui.qOrder.map((id, i) => [id, i]));
      filtered.sort((a, b) => (oMap.get(a.id) ?? 9999) - (oMap.get(b.id) ?? 9999));
    }
    if (ui.qHighlightId) {
      const idxH = filtered.findIndex((q) => q.id === ui.qHighlightId);
      if (idxH > 0) {
        const [item] = filtered.splice(idxH, 1);
        filtered.unshift(item);
      }
    }

    const letters = ["A", "B", "C", "D", "E"];
    return `
      <div class="stack">
        <div class="card">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap">
            <div>
              <div class="card-title" style="margin-bottom:4px">🎯 Banco de Questões — Padrão CESGRANRIO (${DATA.questions.length} Questões A–E)</div>
              <p style="font-size:13.5px;color:var(--text-muted)">Resolução comentada alternativa por alternativa. Ao errar, use <strong>Praticar Variação do Mesmo Tópico</strong> para rotacionar outra questão do mesmo módulo.</p>
            </div>
            <div style="display:flex;gap:8px;flex-wrap:wrap">
              <button class="btn btn-accent" id="startMiniSim">⏱️ Mini-Simulado (20q / 50m)</button>
              <button class="btn btn-primary" id="startOfficialSim">🏛️ Simulado Oficial Edital (80q / 4h)</button>
            </div>
          </div>

          <div class="tabs" style="margin-top:14px;margin-bottom:10px">
            <button class="tab-btn ${ui.qSubject === "all" ? "active" : ""}" data-q-subj="all">Todas (${DATA.questions.length})</button>
            ${DATA.subjects.map((s) => `<button class="tab-btn ${ui.qSubject === s.id ? "active" : ""}" data-q-subj="${s.id}">${s.icon} ${s.shortName} (${DATA.questions.filter((x) => x.subject === s.id).length})</button>`).join("")}
          </div>

          <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap">
            <button class="btn btn-sm ${ui.qFilter === "all" ? "btn-primary" : ""}" data-q-filter="all">Todas (${filtered.length})</button>
            <button class="btn btn-sm ${ui.qFilter === "unanswered" ? "btn-primary" : ""}" data-q-filter="unanswered">Não respondidas</button>
            <button class="btn btn-sm ${ui.qFilter === "wrong" ? "btn-danger" : ""}" data-q-filter="wrong">Somente erradas</button>
            <button class="btn btn-sm ${ui.qShuffled ? "btn-accent" : ""}" id="shuffleQBtn">🎲 ${ui.qShuffled ? "Rotacionar Novamente" : "Embaralhar Questões"}</button>
            <button class="btn btn-sm" id="resetQProgress" style="margin-left:auto">↺ Limpar respostas</button>
          </div>
        </div>

        ${filtered.length === 0 ? `<div class="card"><p style="color:var(--text-muted)">Nenhuma questão encontrada com este filtro.</p></div>` : ""}

        ${filtered.map((q, idx) => {
          const s = getSubject(q.subject);
          const ans = state.questionAnswers[q.id];
          return `
            <div class="card" id="card-${q.id}">
              <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:10px">
                <div style="display:flex;gap:6px;flex-wrap:wrap">
                  <span class="badge badge-primary">#${idx + 1} • ${s.shortName}</span>
                  <span class="badge">${q.banca}</span>
                  <span class="badge">${q.difficulty}</span>
                </div>
                <button class="btn btn-sm" data-open-module="${q.subject}:${q.moduleId}">📖 Revisar Teoria</button>
              </div>
              <p style="font-size:14.8px;font-weight:600;margin-bottom:12px">${esc(q.statement)}</p>
              <div>
                ${q.options.map((opt, oi) => {
                  let cls = "";
                  if (ans) {
                    if (oi === q.answer) cls = "correct";
                    else if (oi === ans.selected && !ans.correct) cls = "wrong";
                  }
                  return `<button class="q-option ${cls}" data-answer-q="${q.id}" data-opt="${oi}" ${ans ? "disabled" : ""}>
                    <span class="q-letter">${letters[oi]}</span>
                    <span>${esc(opt)}</span>
                  </button>`;
                }).join("")}
              </div>
              ${ans ? `
                <div class="callout ${ans.correct ? "callout-success" : "callout-danger"}">
                  <strong>${ans.correct ? "✅ Resposta Correta!" : `❌ Incorreta — Gabarito: ${letters[q.answer]} (adicionada ao Caderno de Erros)`}</strong>
                  <p style="margin-top:6px">${esc(q.explanation)}</p>
                  ${!ans.correct ? `<div style="margin-top:10px"><button class="btn btn-sm btn-accent" data-variation-q="${q.id}">🔄 Praticar Variação do Mesmo Tópico</button></div>` : ""}
                </div>` : ""}
            </div>`;
        }).join("")}
      </div>
    `;
  }

  function startSimulado(count, durationMin, officialBlueprint) {
    let selected;
    if (officialBlueprint) {
      // Exact Edital 001/2026 CESGRANRIO distribution: 15 Adm, 15 Const, 15 Penal, 15 CPP, 10 CPM, 10 DH = 80q
      const quotas = { adm: 15, const: 15, penal: 15, cpp: 15, cpm: 10, dh: 10 };
      selected = [];
      Object.entries(quotas).forEach(([sid, n]) => {
        const pool = DATA.questions.filter((q) => q.subject === sid).sort(() => Math.random() - 0.5);
        selected.push(...pool.slice(0, n));
      });
    } else {
      selected = [...DATA.questions].sort(() => Math.random() - 0.5).slice(0, Math.min(count, DATA.questions.length));
    }
    if (ui.simulado && ui.simulado.timerId) clearInterval(ui.simulado.timerId);
    ui.simulado = {
      questions: selected,
      answers: {},
      remainingSec: durationMin * 60,
      finished: false,
      timerId: null
    };
    ui.qMode = "simulado";
    ui.simulado.timerId = setInterval(() => {
      if (!ui.simulado || ui.simulado.finished) return;
      ui.simulado.remainingSec--;
      const el = document.getElementById("simTimerDisplay");
      if (el) el.textContent = formatHMS(ui.simulado.remainingSec);
      if (ui.simulado.remainingSec <= 0) finishSimulado();
    }, 1000);
    render();
  }

  function finishSimulado() {
    if (!ui.simulado) return;
    ui.simulado.finished = true;
    if (ui.simulado.timerId) clearInterval(ui.simulado.timerId);
    let correct = 0;
    ui.simulado.questions.forEach((q) => {
      const sel = ui.simulado.answers[q.id];
      const ok = sel === q.answer;
      if (ok) correct++;
      if (sel !== undefined) {
        state.questionAnswers[q.id] = { selected: sel, correct: ok };
        if (!ok && !state.errorNotebook[q.id]) {
          state.errorNotebook[q.id] = { note: "", mastered: false };
        }
      }
    });
    const pct = Math.round((correct / ui.simulado.questions.length) * 100);
    state.simuladoHistory.unshift({ date: new Date().toLocaleDateString("pt-BR"), total: ui.simulado.questions.length, correct, pct });
    saveState();
    render();
  }

  function formatHMS(sec) {
    const s = Math.max(0, sec);
    const h = Math.floor(s / 3600);
    const m = Math.floor((s % 3600) / 60);
    const r = s % 60;
    return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}:${String(r).padStart(2, "0")}`;
  }

  function renderSimuladoView() {
    const sim = ui.simulado;
    const letters = ["A", "B", "C", "D", "E"];
    const answeredCount = Object.keys(sim.answers).length;

    let reportHtml = "";
    if (sim.finished) {
      let totalCorrect = 0;
      const bySubj = {};
      DATA.subjects.forEach((s) => (bySubj[s.id] = { name: s.shortName, total: 0, correct: 0 }));
      sim.questions.forEach((q) => {
        bySubj[q.subject].total++;
        if (sim.answers[q.id] === q.answer) {
          totalCorrect++;
          bySubj[q.subject].correct++;
        }
      });
      const pct = Math.round((totalCorrect / sim.questions.length) * 100);
      const zeroed = Object.values(bySubj).some((b) => b.total > 0 && b.correct === 0);
      const passed = pct >= 60 && !zeroed;

      reportHtml = `
        <div class="card">
          <div class="card-title">📊 Resultado do Simulado Cronometrado</div>
          <div class="callout ${passed ? "callout-success" : "callout-danger"}" style="margin-top:0">
            <strong>${passed ? "✅ APROVADO NO CORTE DA OBJETIVA (>= 60% e sem zerar disciplina)!" : "⚠️ ABAIXO DO CORTE (Edital exige >= 60% geral e não zerar nenhuma disciplina)"}</strong>
            <p style="margin-top:4px">Desempenho: <strong>${totalCorrect} / ${sim.questions.length} (${pct}%)</strong></p>
          </div>
          <div class="grid-3" style="margin-top:14px">
            ${Object.values(bySubj).filter((b) => b.total > 0).map((b) => `
              <div class="stat-card">
                <div class="stat-label">${b.name}</div>
                <div class="stat-value" style="font-size:20px;color:${b.correct === 0 ? "var(--danger)" : "var(--success)"}">${b.correct}/${b.total}</div>
                <div class="stat-sub">${Math.round((b.correct / b.total) * 100)}% de acerto</div>
              </div>
            `).join("")}
          </div>
        </div>
      `;
    }

    return `
      <div class="stack">
        <div class="card" style="position:sticky;top:60px;z-index:15;display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap">
          <div>
            <strong>⏱️ Simulado CESGRANRIO em Andamento</strong>
            <span style="color:var(--text-muted);font-size:13px;margin-left:8px">${answeredCount}/${sim.questions.length} marcadas</span>
          </div>
          <div style="display:flex;align-items:center;gap:10px">
            <span id="simTimerDisplay" style="font-family:var(--mono);font-size:18px;font-weight:800;color:var(--accent)">${formatHMS(sim.remainingSec)}</span>
            ${!sim.finished ? '<button class="btn btn-success" id="finishSimBtn">✓ Entregar Simulado</button>' : ""}
            <button class="btn btn-sm" id="exitSimBtn">← Voltar ao Banco</button>
          </div>
        </div>

        ${reportHtml}

        ${sim.questions.map((q, idx) => {
          const sel = sim.answers[q.id];
          const s = getSubject(q.subject);
          return `
            <div class="card">
              <div class="badge badge-primary" style="margin-bottom:8px">Questão ${idx + 1} • ${s.shortName}</div>
              <p style="font-size:14.8px;font-weight:600;margin-bottom:12px">${esc(q.statement)}</p>
              ${q.options.map((opt, oi) => {
                let cls = sel === oi ? "selected" : "";
                if (sim.finished) {
                  if (oi === q.answer) cls = "correct";
                  else if (oi === sel && sel !== q.answer) cls = "wrong";
                }
                return `<button class="q-option ${cls}" data-sim-q="${q.id}" data-sim-opt="${oi}" ${sim.finished ? "disabled" : ""}>
                  <span class="q-letter">${letters[oi]}</span>
                  <span>${esc(opt)}</span>
                </button>`;
              }).join("")}
              ${sim.finished ? `<div class="callout ${sel === q.answer ? "callout-success" : "callout-danger"}"><strong>Gabarito: ${letters[q.answer]}</strong> — ${esc(q.explanation)}</div>` : ""}
            </div>`;
        }).join("")}
      </div>
    `;
  }

  // ==================== 6. CADERNO DE ERROS ====================
  function renderErrors() {
    const errs = getActiveErrors(ui.errSubject);
    const letters = ["A", "B", "C", "D", "E"];
    return `
      <div class="stack">
        <div class="card">
          <div class="card-title">🚨 Caderno de Erros Inteligente</div>
          <p style="font-size:13.5px;color:var(--text-muted)">Toda questão errada no Banco ou nos Simulados aparece aqui automaticamente. Anote a regra que faltou lembrar e clique em <strong>Dominada</strong> quando não errar mais.</p>
          <div class="tabs" style="margin-top:12px;margin-bottom:0">
            <button class="tab-btn ${ui.errSubject === "all" ? "active" : ""}" data-err-subj="all">Todas (${getActiveErrors("all").length})</button>
            ${DATA.subjects.map((s) => `<button class="tab-btn ${ui.errSubject === s.id ? "active" : ""}" data-err-subj="${s.id}">${s.icon} ${s.shortName} (${getActiveErrors(s.id).length})</button>`).join("")}
          </div>
        </div>

        ${errs.length === 0 ? `
          <div class="card" style="text-align:center;padding:36px">
            <div style="font-size:32px;margin-bottom:8px">🏆</div>
            <strong>Nenhum erro pendente neste filtro!</strong>
            <p style="color:var(--text-muted);font-size:13.5px;margin-top:4px">Responda questões no Banco ou em Simulados para alimentar seu Caderno de Erros.</p>
          </div>` : errs.map((q) => {
            const s = getSubject(q.subject);
            const entry = state.errorNotebook[q.id] || { note: "" };
            return `
              <div class="card">
                <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:8px">
                  <span class="badge badge-danger">${s.shortName} • Gabarito: ${letters[q.answer]}</span>
                  <div style="display:flex;gap:6px;flex-wrap:wrap">
                    <button class="btn btn-sm btn-accent" data-variation-q="${q.id}">🔄 Praticar Variação</button>
                    <button class="btn btn-sm" data-open-module="${q.subject}:${q.moduleId}">📖 Revisar Módulo</button>
                    <button class="btn btn-sm btn-success" data-master-err="${q.id}">✓ Marcar como Dominada</button>
                  </div>
                </div>
                <p style="font-weight:600;font-size:14.5px;margin-bottom:8px">${esc(q.statement)}</p>
                <div class="callout callout-info" style="margin-top:0">
                  <strong>Comentário:</strong> ${esc(q.explanation)}
                </div>
                <div style="margin-top:10px">
                  <label style="font-size:12px;font-weight:700;color:var(--text-muted);display:block;margin-bottom:4px">POR QUE ERREI / REGRA DE OURO PARA NÃO ERRAR MAIS:</label>
                  <textarea class="disc-textarea" style="min-height:64px" data-err-note="${q.id}" placeholder="Ex.: Confundi reversão do Estatuto PMERJ com Lei 8.112...">${esc(entry.note || "")}</textarea>
                </div>
              </div>`;
          }).join("")}
      </div>
    `;
  }

  // ==================== 7. FLASHCARDS SM-2 ====================
  function applySM2(fcId, quality) {
    // quality: 1 (Errei), 2 (Difícil), 3 (Bom), 4 (Fácil)
    const cur = state.flashcardSM2[fcId] || { interval: 0, reps: 0, ease: 2.5, due: 0 };
    let { interval, reps, ease } = cur;
    if (quality === 1) {
      reps = 0;
      interval = 1;
      ease = Math.max(1.3, ease - 0.2);
    } else {
      reps += 1;
      if (reps === 1) interval = quality === 4 ? 4 : 1;
      else if (reps === 2) interval = quality === 2 ? 3 : 6;
      else interval = Math.round(interval * ease * (quality === 2 ? 0.8 : quality === 4 ? 1.3 : 1));
      ease = Math.max(1.3, ease + (quality === 4 ? 0.15 : quality === 2 ? -0.15 : 0));
    }
    const due = Date.now() + interval * 24 * 60 * 60 * 1000;
    state.flashcardSM2[fcId] = { interval, reps, ease: Number(ease.toFixed(2)), due };
    saveState();
    ui.fcRevealed = false;
    ui.fcCurrentId = null;
    render();
  }

  function renderFlashcards() {
    const due = getDueFlashcards(ui.fcSubject);
    if (!ui.fcCurrentId || !due.find((c) => c.id === ui.fcCurrentId)) {
      if (due.length) {
        const idx = ui.fcShuffled ? Math.floor(Math.random() * due.length) : 0;
        ui.fcCurrentId = due[idx].id;
      } else {
        ui.fcCurrentId = null;
      }
      ui.fcRevealed = false;
    }
    const card = due.find((c) => c.id === ui.fcCurrentId);

    return `
      <div class="stack">
        <div class="card">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap">
            <div>
              <div class="card-title" style="margin-bottom:4px">🧠 Flashcards com Repetição Espaçada (Algoritmo SM-2)</div>
              <p style="font-size:13.5px;color:var(--text-muted)">Os cartões se reagendam automaticamente (1d, 3d, 6d, 15d...) conforme sua facilidade em lembrar.</p>
            </div>
            <button class="btn btn-sm" id="resetFCBtn">↺ Resetar agendamentos</button>
          </div>
          <div class="tabs" style="margin-top:12px;margin-bottom:0">
            <button class="tab-btn ${ui.fcSubject === "all" ? "active" : ""}" data-fc-subj="all">Todas (${getDueFlashcards("all").length} pendentes)</button>
            ${DATA.subjects.map((s) => `<button class="tab-btn ${ui.fcSubject === s.id ? "active" : ""}" data-fc-subj="${s.id}">${s.icon} ${s.shortName} (${getDueFlashcards(s.id).length})</button>`).join("")}
          </div>
        </div>

        ${!card ? `
          <div class="card" style="text-align:center;padding:42px">
            <div style="font-size:36px;margin-bottom:8px">🎉</div>
            <h3>Revisão concluída por hoje!</h3>
            <p style="color:var(--text-muted);margin-top:6px">Todos os flashcards desta disciplina estão em dia no seu cronograma SM-2.</p>
          </div>` : `
          <div class="card">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px">
              <span class="badge badge-primary">${getSubject(card.subject).name}</span>
              <span style="font-size:12.5px;color:var(--text-muted)">Restantes na fila: <strong>${due.length}</strong></span>
            </div>
            <div class="flashcard-stage" id="fcStage">
              <div class="flashcard-q">${esc(card.front)}</div>
              ${ui.fcRevealed
                ? `<div class="flashcard-a">${esc(card.back)}</div>`
                : `<div style="margin-top:18px;font-size:13px;color:var(--text-muted)">Clique no cartão para revelar a resposta</div>`}
            </div>
            ${ui.fcRevealed ? `
              <div style="display:flex;justify-content:center;gap:10px;flex-wrap:wrap;margin-top:16px">
                <button class="btn btn-danger" data-sm2="1">1 • Errei (1 dia)</button>
                <button class="btn" data-sm2="2">2 • Difícil</button>
                <button class="btn btn-primary" data-sm2="3">3 • Bom</button>
                <button class="btn btn-success" data-sm2="4">4 • Fácil</button>
              </div>` : ""}
          </div>`}
      </div>
    `;
  }

  // ==================== 8. LABORATÓRIO DISCURSIVO ====================
  function estimateLines(text) {
    if (!text) return 0;
    return text.split("\n").reduce((acc, line) => acc + Math.max(1, Math.ceil(line.length / 82)), 0);
  }

  function renderDiscursiva() {
    const list = DATA.discursivas.filter((d) => ui.discSubject === "all" || d.subject === ui.discSubject);
    let current = list.find((d) => d.id === ui.discSelected) || list[0];
    ui.discSelected = current.id;

    const draft = state.discursivaDrafts[current.id] || { text: "", checked: current.rubric.map(() => false) };
    if (!draft.checked || draft.checked.length !== current.rubric.length) {
      draft.checked = current.rubric.map(() => false);
    }
    const lines = estimateLines(draft.text);
    const score = current.rubric.reduce((sum, r, i) => sum + (draft.checked[i] ? r.points : 0), 0);
    const passed = score >= 2.0;
    const subj = getSubject(current.subject);

    return `
      <div class="stack">
        <div class="card">
          <div class="card-title">✍️ Laboratório da Prova Discursiva — Padrão CESGRANRIO (Edital 001/2026)</div>
          <div class="grid-2">
            <div class="callout callout-danger" style="margin-top:0">
              <strong>⚠️ Regras Eliminatórias do Edital:</strong>
              <ul>${DATA.discursivaGuide.regrasEdital.map((r) => `<li>${esc(r)}</li>`).join("")}</ul>
            </div>
            <div class="callout callout-info" style="margin-top:0">
              <strong>📐 Esqueleto Nota Máxima (30 linhas):</strong>
              <ul>${DATA.discursivaGuide.estrutura30Linhas.map((r) => `<li>${esc(r)}</li>`).join("")}</ul>
            </div>
          </div>

          <div class="tabs" style="margin-top:14px;margin-bottom:0">
            <button class="tab-btn ${ui.discSubject === "all" ? "active" : ""}" data-disc-subj="all">Todas (${DATA.discursivas.length})</button>
            ${["adm", "const", "penal", "cpp"].map((sid) => {
              const s = getSubject(sid);
              return `<button class="tab-btn ${ui.discSubject === sid ? "active" : ""}" data-disc-subj="${sid}">${s.icon} ${s.shortName}</button>`;
            }).join("")}
          </div>
        </div>

        <div class="study-layout">
          <div class="mobile-mod-bar">
            <select class="mobile-select" id="mobileDiscSelect" aria-label="Selecionar questão discursiva">
              ${list.map((d, idx) => `<option value="${d.id}" ${d.id === current.id ? "selected" : ""}>${idx + 1}. [${getSubject(d.subject).shortName}] ${esc(d.title)}</option>`).join("")}
            </select>
          </div>

          <div class="module-list">
            ${list.map((d, idx) => {
              const dSubj = getSubject(d.subject);
              const dDraft = state.discursivaDrafts[d.id];
              const dScore = dDraft && dDraft.checked ? d.rubric.reduce((a, r, i) => a + (dDraft.checked[i] ? r.points : 0), 0) : null;
              return `
                <div class="module-item ${d.id === current.id ? "active" : ""}" data-disc-item="${d.id}">
                  <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:3px">
                    <span class="badge badge-primary" style="font-size:10px">${dSubj.shortName}</span>
                    ${dScore !== null && dScore > 0 ? `<span class="badge ${dScore >= 2 ? "badge-success" : "badge-danger"}" style="font-size:10px">${dScore.toFixed(2)}/5.0</span>` : ""}
                  </div>
                  <div style="font-size:13px;font-weight:700">${idx + 1}. ${esc(d.title)}</div>
                </div>`;
            }).join("")}
          </div>

          <div class="card">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;margin-bottom:12px">
              <div>
                <span class="badge badge-accent">${subj.name} • Até ${current.maxLines} linhas • Valor: 5,0 pts</span>
                <h3 style="font-size:18px;font-weight:800;margin-top:6px">${esc(current.title)}</h3>
              </div>
              <div style="display:flex;align-items:center;gap:8px">
                <span id="discTimerDisplay" style="font-family:var(--mono);font-size:16px;font-weight:800;color:var(--accent)">${formatHMS(ui.discTimerSec)}</span>
                <button class="btn btn-sm btn-primary" id="discTimerToggle">${ui.discTimerRunning ? "Pausar" : "▶ Cronômetro 45m"}</button>
                <button class="btn btn-sm" id="discTimerReset">Reset</button>
              </div>
            </div>

            <div class="callout callout-info" style="margin-top:0;white-space:pre-line">${esc(current.prompt)}</div>

            <div style="margin-top:14px">
              <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;font-size:12.5px">
                <strong>Sua Resposta Dissertativa (salva automaticamente):</strong>
                <span id="discLineCounter" class="badge ${lines > 30 ? "badge-danger" : "badge-success"}">${lines} / 30 linhas estimadas</span>
              </div>
              <textarea id="discTextarea" class="disc-textarea" placeholder="Redija sua resposta objetiva citando artigos, princípios, súmulas e respondendo a todos os itens (a, b, c)...">${esc(draft.text || "")}</textarea>
            </div>

            <div style="margin-top:16px;padding-top:14px;border-top:1px solid var(--border)">
              <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:10px">
                <strong>📋 Espelho de Correção CESGRANRIO (Autoavaliação):</strong>
                <span class="badge ${passed ? "badge-success" : "badge-danger"}" style="font-size:13px">
                  Nota: ${score.toFixed(2)} / 5,00 ${passed ? "— HABILITADO (>= 40%)" : "— ABAIXO DO CORTE (mín. 2,00)"}
                </span>
              </div>
              ${current.rubric.map((r, i) => `
                <label class="rubric-row">
                  <input type="checkbox" ${draft.checked[i] ? "checked" : ""} data-rubric-idx="${i}" style="width:18px;height:18px;margin-top:2px" />
                  <span style="flex:1;font-size:13.5px">${esc(r.item)}</span>
                  <span class="badge badge-accent">${r.points.toFixed(2)} pts</span>
                </label>
              `).join("")}
            </div>

            <div style="margin-top:14px">
              <button class="btn btn-accent" id="toggleModelBtn">${ui.discShowModel ? "Ocultar Padrão de Resposta" : "👁️ Ver Padrão de Resposta Comentado (Nota 5,0)"}</button>
              ${ui.discShowModel ? `
                <div class="callout callout-success" style="white-space:pre-line;line-height:1.65">
                  <strong>✅ Padrão de Resposta Modelo (até 30 linhas):</strong>\n\n${esc(current.modelAnswer)}
                </div>` : ""}
            </div>
          </div>
        </div>
      </div>
    `;
  }

  // ==================== 9. BIBLIOTECA OFICIAL ====================
  function renderLibrary() {
    const q = (ui.libQuery || "").toLowerCase();
    return `
      <div class="stack">
        <div class="card">
          <div class="card-title">🌐 Biblioteca de Legislação Oficial, Jurisprudência e Materiais Verificados</div>
          <p style="font-size:13.5px;color:var(--text-muted);margin-bottom:12px">Links diretos e verificados para o Edital 001/2026, Planalto, ALERJ (Estatuto PMERJ & CERJ), STF (ADPF 635), Corte IDH (Caso Nova Brasília) e portais de súmulas.</p>
          <input type="text" class="search-input" style="padding-left:12px;max-width:420px" id="libFilterInput" value="${esc(ui.libQuery)}" placeholder="Filtrar biblioteca (ex.: ADPF, Estatuto, Maria da Penha)..." />
        </div>

        ${DATA.resources.map((cat) => {
          const items = cat.items.filter((it) => !q || (it.title + " " + it.desc + " " + it.tag).toLowerCase().includes(q));
          if (!items.length) return "";
          return `
            <div class="card">
              <div class="card-title">${esc(cat.category)}</div>
              <div class="grid-2">
                ${items.map((it) => `
                  <a href="${esc(it.url)}" target="_blank" rel="noopener noreferrer" style="display:block;padding:12px 14px;border:1px solid var(--border);border-radius:10px;background:var(--bg);color:inherit;text-decoration:none">
                    <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:4px">
                      <strong style="font-size:13.8px;color:var(--primary)">↗ ${esc(it.title)}</strong>
                      <span class="badge badge-accent">${esc(it.tag)}</span>
                    </div>
                    <p style="font-size:12.5px;color:var(--text-muted)">${esc(it.desc)}</p>
                  </a>
                `).join("")}
              </div>
            </div>`;
        }).join("")}
      </div>
    `;
  }

  // ==================== MASTER RENDER & EVENTS ====================
  function render() {
    renderNav();
    const main = document.getElementById("appMain");
    const views = {
      dashboard: renderDashboard,
      plan: renderPlan,
      study: renderStudy,
      leiseca: renderLeiSeca,
      questions: renderQuestions,
      errors: renderErrors,
      flashcards: renderFlashcards,
      discursiva: renderDiscursiva,
      library: renderLibrary
    };
    main.innerHTML = (views[ui.view] || renderDashboard)();
    bindViewEvents();
  }

  function bindViewEvents() {
    const main = document.getElementById("appMain");

    // Common jump buttons
    main.querySelectorAll("[data-jump]").forEach((b) => b.addEventListener("click", () => { ui.view = b.dataset.jump; render(); }));
    main.querySelectorAll("[data-open-subject]").forEach((el) => el.addEventListener("click", () => {
      ui.studySubject = el.dataset.openSubject;
      ui.studyModule = getSubject(ui.studySubject).modules[0].id;
      ui.view = "study";
      render();
    }));
    main.querySelectorAll("[data-open-module]").forEach((el) => el.addEventListener("click", () => {
      const [sid, mid] = el.dataset.openModule.split(":");
      ui.studySubject = sid;
      ui.studyModule = mid;
      ui.view = "study";
      render();
    }));
    main.querySelectorAll("[data-practice-subj]").forEach((el) => el.addEventListener("click", () => {
      ui.qSubject = el.dataset.practiceSubj;
      ui.qMode = "treino";
      ui.view = "questions";
      render();
    }));

    // Plan events
    main.querySelectorAll("[data-hours]").forEach((b) => b.addEventListener("click", () => {
      state.dailyHours = Number(b.dataset.hours);
      saveState();
      render();
    }));
    main.querySelectorAll("[data-week]").forEach((b) => b.addEventListener("click", () => {
      ui.planWeek = Number(b.dataset.week);
      render();
    }));
    main.querySelectorAll("[data-toggle-day]").forEach((cb) => cb.addEventListener("change", () => {
      state.completedDays[cb.dataset.toggleDay] = cb.checked;
      saveState();
      render();
    }));

    // Study events
    main.querySelectorAll("[data-study-subj]").forEach((b) => b.addEventListener("click", () => {
      ui.studySubject = b.dataset.studySubj;
      ui.studyModule = getSubject(ui.studySubject).modules[0].id;
      render();
    }));
    main.querySelectorAll("[data-study-mod]").forEach((el) => el.addEventListener("click", () => {
      ui.studyModule = el.dataset.studyMod;
      render();
    }));
    const mobModSel = document.getElementById("mobileModSelect");
    if (mobModSel) mobModSel.addEventListener("change", () => { ui.studyModule = mobModSel.value; render(); });
    const prevModBtn = document.getElementById("prevModBtn");
    if (prevModBtn) prevModBtn.addEventListener("click", () => {
      const mods = getSubject(ui.studySubject).modules;
      const i = mods.findIndex((x) => x.id === ui.studyModule);
      if (i > 0) { ui.studyModule = mods[i - 1].id; render(); window.scrollTo({ top: 0, behavior: "smooth" }); }
    });
    const nextModBtn = document.getElementById("nextModBtn");
    if (nextModBtn) nextModBtn.addEventListener("click", () => {
      const mods = getSubject(ui.studySubject).modules;
      const i = mods.findIndex((x) => x.id === ui.studyModule);
      if (i < mods.length - 1) { ui.studyModule = mods[i + 1].id; render(); window.scrollTo({ top: 0, behavior: "smooth" }); }
    });
    const mobDiscSel = document.getElementById("mobileDiscSelect");
    if (mobDiscSel) mobDiscSel.addEventListener("change", () => { ui.discSelected = mobDiscSel.value; ui.discShowModel = false; render(); });
    const toggleModDone = document.getElementById("toggleModDone");
    if (toggleModDone) {
      toggleModDone.addEventListener("click", () => {
        state.completedModules[ui.studyModule] = !state.completedModules[ui.studyModule];
        saveState();
        render();
      });
    }
    const modNoteInput = document.getElementById("modNoteInput");
    if (modNoteInput) {
      modNoteInput.addEventListener("input", () => {
        state.moduleNotes[ui.studyModule] = modNoteInput.value;
        saveState();
      });
    }

    // Lei Seca events
    main.querySelectorAll("[data-ls-subj]").forEach((b) => b.addEventListener("click", () => { ui.leiSecaSubject = b.dataset.lsSubj; ui.leiSecaOrder = []; render(); }));
    const toggleCloze = document.getElementById("toggleClozeMode");
    if (toggleCloze) toggleCloze.addEventListener("click", () => { ui.leiSecaCloze = !ui.leiSecaCloze; render(); });
    const shuffleLS = document.getElementById("shuffleLeiSecaBtn");
    if (shuffleLS) shuffleLS.addEventListener("click", () => { ui.leiSecaShuffled = true; ui.leiSecaOrder = []; render(); });
    main.querySelectorAll(".cloze-blank").forEach((sp) => sp.addEventListener("click", () => sp.classList.toggle("revealed")));
    const revAll = document.getElementById("revealAllCloze");
    if (revAll) revAll.addEventListener("click", () => main.querySelectorAll(".cloze-blank").forEach((s) => s.classList.add("revealed")));
    const hidAll = document.getElementById("hideAllCloze");
    if (hidAll) hidAll.addEventListener("click", () => main.querySelectorAll(".cloze-blank").forEach((s) => s.classList.remove("revealed")));

    // Questions events
    main.querySelectorAll("[data-q-subj]").forEach((b) => b.addEventListener("click", () => { ui.qSubject = b.dataset.qSubj; ui.qHighlightId = null; render(); }));
    main.querySelectorAll("[data-q-filter]").forEach((b) => b.addEventListener("click", () => { ui.qFilter = b.dataset.qFilter; ui.qHighlightId = null; render(); }));
    const shuffleQ = document.getElementById("shuffleQBtn");
    if (shuffleQ) shuffleQ.addEventListener("click", () => { ui.qShuffled = true; ui.qOrder = []; ui.qHighlightId = null; render(); });
    main.querySelectorAll("[data-variation-q]").forEach((b) => b.addEventListener("click", () => {
      const nextQ = pickVariationQuestion(b.dataset.variationQ);
      if (!nextQ) return;
      delete state.questionAnswers[nextQ.id];
      saveState();
      ui.qMode = "treino";
      ui.qSubject = nextQ.subject;
      ui.qFilter = "all";
      ui.qHighlightId = nextQ.id;
      ui.view = "questions";
      render();
      window.scrollTo({ top: 0, behavior: "smooth" });
    }));
    main.querySelectorAll("[data-answer-q]").forEach((b) => b.addEventListener("click", () => {
      const qId = b.dataset.answerQ;
      const opt = Number(b.dataset.opt);
      const q = DATA.questions.find((x) => x.id === qId);
      const ok = opt === q.answer;
      state.questionAnswers[qId] = { selected: opt, correct: ok };
      if (!ok) {
        state.errorNotebook[qId] = state.errorNotebook[qId] || { note: "", mastered: false };
        state.errorNotebook[qId].mastered = false;
      }
      saveState();
      render();
    }));
    const resetQ = document.getElementById("resetQProgress");
    if (resetQ) resetQ.addEventListener("click", () => {
      if (confirm("Limpar todas as respostas do banco de questões?")) {
        state.questionAnswers = {};
        saveState();
        render();
      }
    });
    const miniSim = document.getElementById("startMiniSim");
    if (miniSim) miniSim.addEventListener("click", () => startSimulado(20, 50, false));
    const officialSim = document.getElementById("startOfficialSim");
    if (officialSim) officialSim.addEventListener("click", () => startSimulado(80, 240, true));

    // Simulado events
    main.querySelectorAll("[data-sim-q]").forEach((b) => b.addEventListener("click", () => {
      ui.simulado.answers[b.dataset.simQ] = Number(b.dataset.simOpt);
      render();
    }));
    const finishSim = document.getElementById("finishSimBtn");
    if (finishSim) finishSim.addEventListener("click", finishSimulado);
    const exitSim = document.getElementById("exitSimBtn");
    if (exitSim) exitSim.addEventListener("click", () => {
      if (ui.simulado && ui.simulado.timerId) clearInterval(ui.simulado.timerId);
      ui.simulado = null;
      ui.qMode = "treino";
      render();
    });

    // Errors events
    main.querySelectorAll("[data-err-subj]").forEach((b) => b.addEventListener("click", () => { ui.errSubject = b.dataset.errSubj; render(); }));
    main.querySelectorAll("[data-master-err]").forEach((b) => b.addEventListener("click", () => {
      const id = b.dataset.masterErr;
      if (state.errorNotebook[id]) state.errorNotebook[id].mastered = true;
      saveState();
      render();
    }));
    main.querySelectorAll("[data-err-note]").forEach((ta) => ta.addEventListener("input", () => {
      const id = ta.dataset.errNote;
      state.errorNotebook[id] = state.errorNotebook[id] || { note: "", mastered: false };
      state.errorNotebook[id].note = ta.value;
      saveState();
    }));

    // Flashcards events
    main.querySelectorAll("[data-fc-subj]").forEach((b) => b.addEventListener("click", () => { ui.fcSubject = b.dataset.fcSubj; ui.fcCurrentId = null; render(); }));
    const fcStage = document.getElementById("fcStage");
    if (fcStage) fcStage.addEventListener("click", () => { ui.fcRevealed = !ui.fcRevealed; render(); });
    main.querySelectorAll("[data-sm2]").forEach((b) => b.addEventListener("click", () => applySM2(ui.fcCurrentId, Number(b.dataset.sm2))));
    const resetFC = document.getElementById("resetFCBtn");
    if (resetFC) resetFC.addEventListener("click", () => {
      if (confirm("Resetar todos os agendamentos de revisão espaçada?")) {
        state.flashcardSM2 = {};
        saveState();
        render();
      }
    });

    // Discursiva events
    main.querySelectorAll("[data-disc-subj]").forEach((b) => b.addEventListener("click", () => { ui.discSubject = b.dataset.discSubj; ui.discShowModel = false; render(); }));
    main.querySelectorAll("[data-disc-item]").forEach((el) => el.addEventListener("click", () => { ui.discSelected = el.dataset.discItem; ui.discShowModel = false; render(); }));
    const discTa = document.getElementById("discTextarea");
    if (discTa) discTa.addEventListener("input", () => {
      const cur = DATA.discursivas.find((d) => d.id === ui.discSelected);
      state.discursivaDrafts[cur.id] = state.discursivaDrafts[cur.id] || { text: "", checked: cur.rubric.map(() => false) };
      state.discursivaDrafts[cur.id].text = discTa.value;
      saveState();
      const lines = estimateLines(discTa.value);
      const counter = document.getElementById("discLineCounter");
      if (counter) {
        counter.textContent = `${lines} / 30 linhas estimadas`;
        counter.className = `badge ${lines > 30 ? "badge-danger" : "badge-success"}`;
      }
    });
    main.querySelectorAll("[data-rubric-idx]").forEach((cb) => cb.addEventListener("change", () => {
      const cur = DATA.discursivas.find((d) => d.id === ui.discSelected);
      state.discursivaDrafts[cur.id] = state.discursivaDrafts[cur.id] || { text: "", checked: cur.rubric.map(() => false) };
      state.discursivaDrafts[cur.id].checked[Number(cb.dataset.rubricIdx)] = cb.checked;
      saveState();
      render();
    }));
    const toggleModel = document.getElementById("toggleModelBtn");
    if (toggleModel) toggleModel.addEventListener("click", () => { ui.discShowModel = !ui.discShowModel; render(); });

    const discTimerToggle = document.getElementById("discTimerToggle");
    if (discTimerToggle) discTimerToggle.addEventListener("click", () => {
      if (ui.discTimerRunning) {
        clearInterval(ui.discTimerId);
        ui.discTimerRunning = false;
      } else {
        ui.discTimerRunning = true;
        ui.discTimerId = setInterval(() => {
          if (ui.discTimerSec > 0) ui.discTimerSec--;
          const d = document.getElementById("discTimerDisplay");
          if (d) d.textContent = formatHMS(ui.discTimerSec);
        }, 1000);
      }
      render();
    });
    const discTimerReset = document.getElementById("discTimerReset");
    if (discTimerReset) discTimerReset.addEventListener("click", () => {
      clearInterval(ui.discTimerId);
      ui.discTimerRunning = false;
      ui.discTimerSec = 45 * 60;
      render();
    });

    // Library filter
    const libInput = document.getElementById("libFilterInput");
    if (libInput) {
      libInput.addEventListener("input", () => {
        ui.libQuery = libInput.value;
        render();
        const fresh = document.getElementById("libFilterInput");
        if (fresh) { fresh.focus(); fresh.setSelectionRange(fresh.value.length, fresh.value.length); }
      });
    }
  }

  // ==================== GLOBAL SEARCH ====================
  function setupGlobalSearch() {
    const input = document.getElementById("globalSearch");
    const box = document.getElementById("searchResults");
    input.addEventListener("input", () => {
      const q = input.value.trim().toLowerCase();
      if (q.length < 2) { box.classList.remove("open"); box.innerHTML = ""; return; }
      const hits = [];
      allModules().forEach((m) => {
        const hay = (m.title + " " + m.editalItems.join(" ") + " " + m.summary).toLowerCase();
        if (hay.includes(q)) hits.push({ type: "Módulo", title: m.title, sub: m.subjectName, action: () => { ui.studySubject = m.subjectId; ui.studyModule = m.id; ui.view = "study"; } });
      });
      DATA.questions.forEach((qu) => {
        if ((qu.statement + " " + qu.explanation).toLowerCase().includes(q)) {
          hits.push({ type: "Questão", title: qu.statement.slice(0, 80) + "…", sub: getSubject(qu.subject).shortName, action: () => { ui.qSubject = qu.subject; ui.qMode = "treino"; ui.qFilter = "all"; ui.view = "questions"; } });
        }
      });
      DATA.discursivas.forEach((d) => {
        if ((d.title + " " + d.prompt).toLowerCase().includes(q)) {
          hits.push({ type: "Discursiva", title: d.title, sub: getSubject(d.subject).shortName, action: () => { ui.discSubject = "all"; ui.discSelected = d.id; ui.view = "discursiva"; } });
        }
      });

      const top = hits.slice(0, 12);
      if (!top.length) {
        box.innerHTML = `<div class="search-item"><small>Nenhum resultado para "${esc(q)}"</small></div>`;
      } else {
        box.innerHTML = top.map((h, i) => `<div class="search-item" data-hit="${i}"><strong>[${h.type}] ${esc(h.title)}</strong><small>${esc(h.sub)}</small></div>`).join("");
        box.querySelectorAll("[data-hit]").forEach((el) => {
          el.addEventListener("click", () => {
            top[Number(el.dataset.hit)].action();
            box.classList.remove("open");
            input.value = "";
            render();
          });
        });
      }
      box.classList.add("open");
    });
    document.addEventListener("click", (e) => {
      if (!e.target.closest(".search-wrap")) box.classList.remove("open");
    });
  }

  // ==================== POMODORO ====================
  function setupPomodoro() {
    let modeMin = 25;
    let remaining = 25 * 60;
    let running = false;
    let timer = null;
    const disp = document.getElementById("pomoDisplay");
    const toggle = document.getElementById("pomoToggle");
    const reset = document.getElementById("pomoReset");
    const mode = document.getElementById("pomoMode");

    function update() {
      const m = Math.floor(remaining / 60);
      const s = remaining % 60;
      disp.textContent = `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
    }
    toggle.addEventListener("click", () => {
      if (running) {
        clearInterval(timer);
        running = false;
        toggle.textContent = "Iniciar";
      } else {
        running = true;
        toggle.textContent = "Pausar";
        timer = setInterval(() => {
          if (remaining > 0) remaining--;
          else { clearInterval(timer); running = false; toggle.textContent = "Iniciar"; alert("Pomodoro concluído! Faça uma pausa curta de 5 a 10 minutos."); }
          update();
        }, 1000);
      }
    });
    reset.addEventListener("click", () => { clearInterval(timer); running = false; remaining = modeMin * 60; toggle.textContent = "Iniciar"; update(); });
    mode.addEventListener("click", () => {
      modeMin = modeMin === 25 ? 50 : 25;
      mode.textContent = modeMin + "m";
      clearInterval(timer); running = false; remaining = modeMin * 60; toggle.textContent = "Iniciar"; update();
    });
  }

  // ==================== EXPORT / IMPORT & TOPBAR ====================
  function setupTopbar() {
    document.getElementById("menuToggle").addEventListener("click", () => {
      const sb = document.getElementById("sidebar");
      if (sb.classList.contains("open")) closeSidebar();
      else openSidebar();
    });
    const sbClose = document.getElementById("sidebarClose");
    if (sbClose) sbClose.addEventListener("click", closeSidebar);
    const sbBackdrop = document.getElementById("sidebarBackdrop");
    if (sbBackdrop) sbBackdrop.addEventListener("click", closeSidebar);

    const fab = document.getElementById("fabTop");
    if (fab) {
      window.addEventListener("scroll", () => {
        fab.classList.toggle("show", window.scrollY > 320);
      }, { passive: true });
      fab.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
    }
    document.getElementById("themeToggle").addEventListener("click", () => {
      state.theme = state.theme === "dark" ? "light" : "dark";
      saveState();
      applyTheme();
    });
    document.getElementById("exportBtn").addEventListener("click", () => {
      const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `progresso-pmerj-cfo-${new Date().toISOString().slice(0, 10)}.json`;
      a.click();
      URL.revokeObjectURL(url);
    });
    document.getElementById("importInput").addEventListener("change", (e) => {
      const file = e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const parsed = JSON.parse(reader.result);
          state = Object.assign(structuredClone(defaultState), parsed);
          saveState();
          applyTheme();
          render();
          alert("Progresso importado com sucesso!");
        } catch (err) {
          alert("Arquivo JSON inválido.");
        }
      };
      reader.readAsText(file);
    });
  }

  // Boot
  applyTheme();
  setupGlobalSearch();
  setupPomodoro();
  setupTopbar();
  render();
})();

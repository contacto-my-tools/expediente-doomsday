/* =========================================================
   EXPEDIENTE DOOMSDAY · AVT — MOTOR PRINCIPAL Y FIREBASE
   Bloque A: Modo Claro / Oscuro + 4 Ambientes
   ========================================================= */

import { initializeApp } from "https://www.gstatic.com/firebasejs/11.1.0/firebase-app.js";
import {
  getAuth,
  GoogleAuthProvider,
  signInWithPopup,
  signOut,
  onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/11.1.0/firebase-auth.js";
import {
  getFirestore,
  doc,
  setDoc,
  onSnapshot,
  collection,
  addDoc,
  query,
  orderBy,
  limit,
  serverTimestamp
} from "https://www.gstatic.com/firebasejs/11.1.0/firebase-firestore.js";

// Configuración de la app web en Firebase
const firebaseConfig = {
  apiKey: "AIzaSyBX1EuCVjbLGbKOcG5H5n4h6A7_E4sSysA",
  authDomain: "avengers-doomsday-297d4.firebaseapp.com",
  projectId: "avengers-doomsday-297d4",
  storageBucket: "avengers-doomsday-297d4.firebasestorage.app",
  messagingSenderId: "111946403393",
  appId: "1:111946403393:web:4c9f14f0d819d0977cc0c0"
};

// Identificadores de los agentes (en minúsculas)
const AGENT_MAP = {
  "andresanchez1@gmail.com": { key: "andres", name: "Andrés", defaultIcon: "🛡️" },
  "martinaisha2008@gmail.com": { key: "marty", name: "Marty", defaultIcon: "✨" }
};

const AMBIENTES = [
  { id: "theme-doom", label: "Ambiente Doom (Esmeralda)" },
  { id: "theme-avt", label: "Ambiente AVT (Ámbar)" },
  { id: "theme-odinforce", label: "Ambiente Odinforce (Celeste/Oro)" },
  { id: "theme-multiverso", label: "Ambiente Multiverso (Yggdrasil)" }
];

const VARIANT_ICONS = [
  { ico: "🛡️", label: "Escudo" },
  { ico: "⚡", label: "Rayo/Odin" },
  { ico: "⏳", label: "AVT" },
  { ico: "👑", label: "Latveria" },
  { ico: "🕷️", label: "Arácnido" },
  { ico: "🔥", label: "Antorcha" },
  { ico: "✨", label: "Caos/Loki" },
  { ico: "🌌", label: "Multiverso" }
];

const CHECKLIST_ITEMS = [
  { id: "loki_t1_t2", title: "Repasar Expedientes de Loki (T1 y T2)", note: "Entender el rol de Yggdrasil y la AVT" },
  { id: "ucm_line", title: "Revisar Línea Esencial del UCM (2019–2026)", note: "Endgame, incursiones, Tierra-828 y fases previas" },
  { id: "post_credits", title: "Leer Escenas Post-Créditos clave", note: "Thunderbolts*, 4 Fantásticos, The Marvels y VisionQuest" },
  { id: "trailers_check", title: "Analizar pistas de los tráilers", note: "Steve Rogers, Odinforce de Thor y choque Vengadores vs. X-Men" },
  { id: "teams_glossary", title: "Ubicar los 7 equipos y el glosario", note: "Tener claro quién es quién antes de entrar a Sala 4" },
  { id: "bus_metro_plan", title: "Coordinar salida Casablanca → Turbus → Metro", note: "Llegar con calma a Cinépolis Plaza Egaña antes de las 13:40 hrs" },
  { id: "anti_spoilers", title: "Escudo anti-spoilers activado", note: "Cero spoilers antes de sentarnos en D-7 y D-8" }
];

const PREDICTION_QUESTIONS = [
  { id: "first_clash", q: "¿Qué facción choca primero en pantalla con Los Vengadores / Nuevos Vengadores?" },
  { id: "doom_mask_moment", q: "¿Cuándo se verá o revelará más del rostro y plan real de Doctor Doom?" },
  { id: "loki_role", q: "¿Cómo participa Loki (o la AVT) en la trama central de Doomsday?" },
  { id: "biggest_surprise", q: "¿Cuál será el cameo o giro más inesperado de la función?" },
  { id: "post_credit_hook", q: "¿De qué tratará la escena post-créditos rumbo a Secret Wars (2027)?" }
];

// Inicialización Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);
const provider = new GoogleAuthProvider();

// Estado local
const state = {
  user: null,
  agent: null,
  activeTab: "inicio",
  activeExpediente: "loki1",
  activeFaction: "todos",
  readingMode: false,
  paperLight: false,
  fontSizeRem: 1.08,
  emblemClicks: 0,
  emblemTimer: null,
  revealPartnerPredictions: false,
  shared: {
    checklist: {},
    predictions: { andres: {}, marty: {} },
    scores: { andres: 0, marty: 0 },
    icons: { andres: "🛡️", marty: "✨" },
    capsules: { andres: null, marty: null }
  },
  trivia: {
    questions: [],
    index: 0,
    score: 0,
    answered: false
  }
};

// Helpers DOM
const $ = (sel) => document.querySelector(sel);
const $$ = (sel) => Array.from(document.querySelectorAll(sel));

function showToast(msg) {
  const container = $("#toast-container");
  if (!container) return;
  const el = document.createElement("div");
  el.className = "toast";
  el.textContent = msg;
  container.appendChild(el);
  setTimeout(() => el.remove(), 3200);
}

function openModal(html) {
  $("#modal-body").innerHTML = html;
  $("#app-modal").classList.remove("hidden");
}

function closeModal() {
  $("#app-modal").classList.add("hidden");
}

// ==================== NAVEGACIÓN, MODO CLARO/OSCURO Y 4 AMBIENTES ====================
function applyAppearance() {
  localStorage.removeItem("doomsday_light_mode");
  document.body.classList.remove("light-mode");

  const savedEnv = localStorage.getItem("doomsday_ambiente") || "theme-doom";
  AMBIENTES.forEach((a) => document.body.classList.remove(a.id));
  const activeEnvObj = AMBIENTES.find((a) => a.id === savedEnv) || AMBIENTES[0];
  document.body.classList.add(activeEnvObj.id);

  const envShortMap = {
    "theme-doom": "Doom",
    "theme-avt": "AVT",
    "theme-odinforce": "Odinforce",
    "theme-multiverso": "Multiverso"
  };

  const badge = $("#env-badge");
  if (badge) {
    badge.textContent = envShortMap[activeEnvObj.id] || "Doom";
  }
}

function initAppearance() {
  applyAppearance();

  $("#theme-toggle-btn")?.addEventListener("click", () => {
    const current =
      AMBIENTES.find((a) => document.body.classList.contains(a.id))?.id || "theme-doom";
    const nextIdx = (AMBIENTES.findIndex((a) => a.id === current) + 1) % AMBIENTES.length;
    const nextEnv = AMBIENTES[nextIdx];

    localStorage.setItem("doomsday_ambiente", nextEnv.id);
    applyAppearance();
  });
}

function switchTab(tabName) {
  state.activeTab = tabName;
  $$(".nav-tab").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.tab === tabName);
  });
  $$(".tab-panel").forEach((panel) => {
    panel.classList.toggle("active", panel.id === `tab-${tabName}`);
  });
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function initNavigation() {
  $$(".nav-tab").forEach((btn) => {
    btn.addEventListener("click", () => switchTab(btn.dataset.tab));
  });

  $$(".quick-card[data-goto]").forEach((card) => {
    card.addEventListener("click", () => switchTab(card.dataset.goto));
  });

  $$("#tab-equipos .subtab").forEach((btn) => {
    btn.addEventListener("click", () => {
      $$("#tab-equipos .subtab").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      $$("#tab-equipos .sub-panel").forEach((p) => p.classList.remove("active"));
      $(`#sub-${btn.dataset.sub}`).classList.add("active");
    });
  });

  $$("#tab-sala4 .subtab").forEach((btn) => {
    btn.addEventListener("click", () => {
      $$("#tab-sala4 .subtab").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      $$("#tab-sala4 .s4-panel").forEach((p) => p.classList.remove("active"));
      $(`#s4-${btn.dataset.s4}`).classList.add("active");
    });
  });

  $("#modal-close-btn")?.addEventListener("click", closeModal);
  $("#app-modal")?.addEventListener("click", (e) => {
    if (e.target.id === "app-modal") closeModal();
  });
}

// ==================== CUENTA REGRESIVA Y EASTER EGGS ====================
function updateCountdownAndShield() {
  const target = new Date("2026-12-19T13:40:00-03:00").getTime();
  const now = Date.now();
  const diff = target - now;

  const shieldStart = new Date("2026-12-16T00:00:00-03:00").getTime();
  const shieldBanner = $("#spoiler-shield-banner");
  if (shieldBanner) {
    const showShield = now >= shieldStart && now <= target;
    shieldBanner.classList.toggle("hidden", !showShield);
  }

  if (diff <= 0) {
    $("#cd-days").textContent = "00";
    $("#cd-hours").textContent = "00";
    $("#cd-mins").textContent = "00";
    $("#cd-secs").textContent = "00";
    $("#countdown-status").textContent = "¡Llegó el momento! Sala 4, asientos D-7 y D-8.";
    return;
  }

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const mins = Math.floor((diff / (1000 * 60)) % 60);
  const secs = Math.floor((diff / 1000) % 60);

  $("#cd-days").textContent = String(days).padStart(2, "0");
  $("#cd-hours").textContent = String(hours).padStart(2, "0");
  $("#cd-mins").textContent = String(mins).padStart(2, "0");
  $("#cd-secs").textContent = String(secs).padStart(2, "0");
}

function initEasterEggs() {
  $("#avt-emblem-btn")?.addEventListener("click", () => {
    state.emblemClicks += 1;
    clearTimeout(state.emblemTimer);
    state.emblemTimer = setTimeout(() => {
      state.emblemClicks = 0;
    }, 900);

    if (state.emblemClicks >= 3) {
      state.emblemClicks = 0;
      openModal(`
        <span class="modal-easter-tag">ARCHIVO ULTRASECRETO · AVT</span>
        <p class="modal-easter-msg">
          “Archivo ultrasecreto desbloqueado: No importa si gana Doom, los Vengadores o los X-Men… el mejor equipo del multiverso somos tú y yo. Te adoro, Marty. — Papá”
        </p>
      `);
    }
  });

  $("#omega-seal-btn")?.addEventListener("click", () => {
    openModal(`
      <span class="modal-easter-tag">REGISTRO AVT · VARIANTE MARTY</span>
      <p class="modal-easter-msg">
        “Registro AVT · Variante Marty: Misión 4to Medio completada con calificación legendaria (6,9 — nivel Omega). Decreto oficial del multiverso: prohibido pensar en nada que no sea descansar, celebrar y disfrutar esta salida juntos. Orgulloso de ti hoy y siempre. — Papá”
      </p>
    `);
  });
}

// ==================== EXPEDIENTES Y MODO LECTURA (EPUB) ====================
function renderExpediente() {
  const data = window.DATA_EXPEDIENTES?.[state.activeExpediente];
  const container = $("#expediente-content");
  if (!data || !container) return;

  const blocksHtml = data.blocks
    .map(
      (b) => `
      <article class="exp-block">
        <h4>${b.heading}</h4>
        ${b.paragraphs.map((p) => `<p>${p}</p>`).join("")}
        ${b.tag ? `<span class="exp-tag">${b.tag}</span>` : ""}
      </article>
    `
    )
    .join("");

  container.innerHTML = `
    <h3>${data.title}</h3>
    <p class="exp-intro">${data.intro}</p>
    ${blocksHtml}
  `;
}

function initExpedientes() {
  $("#expediente-pills")?.addEventListener("click", (e) => {
    const pill = e.target.closest(".pill[data-exp]");
    if (!pill) return;
    $$("#expediente-pills .pill").forEach((p) => p.classList.remove("active"));
    pill.classList.add("active");
    state.activeExpediente = pill.dataset.exp;
    renderExpediente();
  });

  const readBtn = $("#reading-mode-btn");
  const fontControls = $("#font-controls");

  readBtn?.addEventListener("click", () => {
    state.readingMode = !state.readingMode;
    document.body.classList.toggle("reading-mode", state.readingMode);
    readBtn.classList.toggle("active", state.readingMode);
    fontControls?.classList.toggle("hidden", !state.readingMode);
  });

  $("#font-inc-btn")?.addEventListener("click", () => {
    state.fontSizeRem = Math.min(1.45, +(state.fontSizeRem + 0.08).toFixed(2));
    document.documentElement.style.setProperty("--reader-font-size", `${state.fontSizeRem}rem`);
  });

  $("#font-dec-btn")?.addEventListener("click", () => {
    state.fontSizeRem = Math.max(0.92, +(state.fontSizeRem - 0.08).toFixed(2));
    document.documentElement.style.setProperty("--reader-font-size", `${state.fontSizeRem}rem`);
  });

  $("#paper-tone-btn")?.addEventListener("click", () => {
    state.paperLight = !state.paperLight;
    document.body.classList.toggle("paper-light", state.paperLight);
  });

  renderExpediente();
}

// ==================== EQUIPOS, TENSIONES, AUSENTES Y GLOSARIO ====================
function renderFactionFilters() {
  const eq = window.DATA_EQUIPOS;
  const bar = $("#faction-filters");
  if (!eq || !bar) return;

  bar.innerHTML = eq.factions
    .map(
      (f) =>
        `<button class="pill ${f.id === state.activeFaction ? "active" : ""}" data-faction="${f.id}">${f.label}</button>`
    )
    .join("");

  bar.addEventListener("click", (e) => {
    const btn = e.target.closest(".pill[data-faction]");
    if (!btn) return;
    state.activeFaction = btn.dataset.faction;
    $$("#faction-filters .pill").forEach((p) => p.classList.toggle("active", p.dataset.faction === state.activeFaction));
    renderCharacters();
  });
}

function renderCharacters() {
  const eq = window.DATA_EQUIPOS;
  const grid = $("#characters-grid");
  if (!eq || !grid) return;

  const list =
    state.activeFaction === "todos"
      ? eq.characters
      : eq.characters.filter((c) => c.faction === state.activeFaction);

  grid.innerHTML = list
    .map(
      (c) => `
      <article class="info-card">
        <span class="card-badge">${c.factionLabel}</span>
        <h4>${c.name}</h4>
        <p>${c.role}</p>
        <div class="card-foot"><strong>Última aparición:</strong> ${c.lastSeen}</div>
      </article>
    `
    )
    .join("");
}

function renderTensionsAndMissing() {
  const eq = window.DATA_EQUIPOS;
  if (!eq) return;

  $("#tensions-list").innerHTML = eq.tensions
    .map(
      (t) => `
      <article class="info-card">
        <h4>${t.title}</h4>
        <p>${t.desc}</p>
      </article>
    `
    )
    .join("");

  $("#missing-list").innerHTML = eq.missing
    .map(
      (m) => `
      <article class="info-card">
        <span class="card-badge">${m.status}</span>
        <h4>${m.name}</h4>
        <p>${m.note}</p>
      </article>
    `
    )
    .join("");
}

function renderGlossary(filterText = "") {
  const eq = window.DATA_EQUIPOS;
  const listEl = $("#glossary-list");
  if (!eq || !listEl) return;

  const q = filterText.trim().toLowerCase();
  const items = eq.glossary.filter(
    (g) => !q || g.term.toLowerCase().includes(q) || g.def.toLowerCase().includes(q) || g.category.toLowerCase().includes(q)
  );

  listEl.innerHTML = items
    .map(
      (g) => `
      <article class="info-card">
        <span class="card-badge">${g.category}</span>
        <h4>${g.term}</h4>
        <p>${g.def}</p>
      </article>
    `
    )
    .join("");
}

function initEquiposYGlosario() {
  renderFactionFilters();
  renderCharacters();
  renderTensionsAndMissing();
  renderGlossary();

  $("#glossary-search")?.addEventListener("input", (e) => {
    renderGlossary(e.target.value);
  });
}

// ==================== TRIVIA AVT ====================
function pickRandomQuestions(count = 5) {
  const pool = [...(window.DATA_EQUIPOS?.trivia || [])];
  for (let i = pool.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [pool[i], pool[j]] = [pool[j], pool[i]];
  }
  return pool.slice(0, Math.min(count, pool.length));
}

function renderTriviaQuestion() {
  const qItem = state.trivia.questions[state.trivia.index];
  if (!qItem) return;

  state.trivia.answered = false;
  $("#trivia-progress").textContent = `Pregunta ${state.trivia.index + 1} de ${state.trivia.questions.length}`;
  $("#trivia-round-score").textContent = `Aciertos: ${state.trivia.score}`;
  $("#trivia-question-text").textContent = qItem.q;
  $("#trivia-feedback").classList.add("hidden");
  $("#next-question-btn").classList.add("hidden");

  const optsEl = $("#trivia-options");
  optsEl.innerHTML = qItem.options
    .map((opt, idx) => `<button class="trivia-opt" data-idx="${idx}">${opt}</button>`)
    .join("");

  $$(".trivia-opt").forEach((btn) => {
    btn.addEventListener("click", () => {
      if (state.trivia.answered) return;
      state.trivia.answered = true;
      const chosen = Number(btn.dataset.idx);
      const isCorrect = chosen === qItem.answer;

      $$(".trivia-opt").forEach((b, i) => {
        b.disabled = true;
        if (i === qItem.answer) b.classList.add("correct");
        else if (i === chosen && !isCorrect) b.classList.add("wrong");
      });

      if (isCorrect) state.trivia.score += 1;
      $("#trivia-round-score").textContent = `Aciertos: ${state.trivia.score}`;

      const fb = $("#trivia-feedback");
      fb.classList.remove("hidden");
      fb.innerHTML = `<strong>${isCorrect ? "¡Correcto! Línea estabilizada." : "Anomalía temporal detectada."}</strong> ${qItem.explain}`;

      const nextBtn = $("#next-question-btn");
      nextBtn.textContent =
        state.trivia.index + 1 < state.trivia.questions.length ? "Siguiente pregunta →" : "Ver resultado final";
      nextBtn.classList.remove("hidden");
    });
  });
}

async function finishTriviaRound() {
  $("#trivia-question-view").classList.add("hidden");
  $("#trivia-result-view").classList.remove("hidden");

  const pts = state.trivia.score;
  $("#trivia-result-title").textContent = `Ronda terminada: ${pts} de ${state.trivia.questions.length}`;
  $("#trivia-result-summary").textContent =
    pts >= 4
      ? "¡Nivel Agente de Élite AVT! Listos para entrar a la Sala 4."
      : "Buen entrenamiento multiversal. Pueden revisar los Expedientes o jugar otra ronda.";

  if (state.agent) {
    const key = state.agent.key;
    const newTotal = (state.shared.scores[key] || 0) + pts;
    await setDoc(doc(db, "doomsday_app", "state"), { scores: { [key]: newTotal } }, { merge: true });
    showToast(`+${pts} pts sumados al marcador de ${state.agent.name}`);
  }
}

function initTrivia() {
  const startRound = () => {
    state.trivia = {
      questions: pickRandomQuestions(5),
      index: 0,
      score: 0,
      answered: false
    };
    $("#trivia-start-view").classList.add("hidden");
    $("#trivia-result-view").classList.add("hidden");
    $("#trivia-question-view").classList.remove("hidden");
    renderTriviaQuestion();
  };

  $("#start-trivia-btn")?.addEventListener("click", startRound);
  $("#restart-trivia-btn")?.addEventListener("click", startRound);

  $("#next-question-btn")?.addEventListener("click", () => {
    if (state.trivia.index + 1 < state.trivia.questions.length) {
      state.trivia.index += 1;
      renderTriviaQuestion();
    } else {
      finishTriviaRound();
    }
  });
}

// ==================== SALA 4: CHECKLIST, PREDICCIONES, NOTAS Y CÁPSULA ====================
function renderChecklist() {
  const listEl = $("#checklist-items");
  if (!listEl) return;

  listEl.innerHTML = CHECKLIST_ITEMS.map((item) => {
    const st = state.shared.checklist[item.id] || { andres: false, marty: false };
    const canToggleAndres = state.agent?.key === "andres";
    const canToggleMarty = state.agent?.key === "marty";

    return `
      <div class="check-row">
        <div class="check-info">
          <strong>${item.title}</strong>
          <span>${item.note}</span>
        </div>
        <div class="check-controls">
          <button class="check-pill ${st.andres ? "done-andres" : ""}" data-check-id="${item.id}" data-who="andres" ${!canToggleAndres ? "disabled" : ""}>
            ${st.andres ? "✓ Andrés" : "Andrés"}
          </button>
          <button class="check-pill ${st.marty ? "done-marty" : ""}" data-check-id="${item.id}" data-who="marty" ${!canToggleMarty ? "disabled" : ""}>
            ${st.marty ? "✓ Marty" : "Marty"}
          </button>
        </div>
      </div>
    `;
  }).join("");

  $$(".check-pill:not(:disabled)").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const id = btn.dataset.checkId;
      const who = btn.dataset.who;
      const current = !!state.shared.checklist[id]?.[who];
      await setDoc(
        doc(db, "doomsday_app", "state"),
        { checklist: { [id]: { [who]: !current } } },
        { merge: true }
      );
    });
  });
}

function renderPredictions() {
  const listEl = $("#predictions-list");
  if (!listEl) return;

  const myKey = state.agent?.key || "andres";
  const partnerKey = myKey === "andres" ? "marty" : "andres";
  const partnerName = partnerKey === "andres" ? "Andrés" : "Marty";

  listEl.innerHTML = PREDICTION_QUESTIONS.map((pq) => {
    const myVal = state.shared.predictions?.[myKey]?.[pq.id] || "";
    const partnerVal = state.shared.predictions?.[partnerKey]?.[pq.id] || "";

    let partnerDisplay;
    if (!partnerVal) {
      partnerDisplay = `${partnerName} aún no registra apuesta en esta pregunta.`;
    } else if (!state.revealPartnerPredictions) {
      partnerDisplay = `🔒 Apuesta de ${partnerName} oculta hasta salir de Sala 4.`;
    } else {
      partnerDisplay = `👀 ${partnerName} apostó: "${partnerVal}"`;
    }

    return `
      <article class="pred-card">
        <h4>${pq.q}</h4>
        <div class="pred-input-row">
          <input type="text" data-pred-input="${pq.id}" value="${myVal.replace(/"/g, "&quot;")}" placeholder="Tu predicción..." ${!state.agent ? "disabled" : ""} />
          <button class="btn-secondary" data-pred-save="${pq.id}" ${!state.agent ? "disabled" : ""}>Guardar</button>
        </div>
        <div class="pred-partner">${partnerDisplay}</div>
      </article>
    `;
  }).join("");

  $$("[data-pred-save]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      if (!state.agent) return;
      const pqId = btn.dataset.predSave;
      const input = $(`[data-pred-input="${pqId}"]`);
      const val = input.value.trim();
      await setDoc(
        doc(db, "doomsday_app", "state"),
        { predictions: { [state.agent.key]: { [pqId]: val } } },
        { merge: true }
      );
      showToast("Predicción guardada en la AVT");
    });
  });
}

function initPredictionsToggle() {
  $("#toggle-reveal-btn")?.addEventListener("click", () => {
    state.revealPartnerPredictions = !state.revealPartnerPredictions;
    $("#toggle-reveal-btn").textContent = state.revealPartnerPredictions
      ? "🙉 Ocultar apuestas del otro"
      : "🙈 Revelar apuestas al salir del cine";
    renderPredictions();
  });
}

function initNotesFeed() {
  $("#note-form")?.addEventListener("submit", async (e) => {
    e.preventDefault();
    if (!state.agent) {
      showToast("Inicia sesión con Google para publicar teorías.");
      return;
    }
    const text = $("#note-input").value.trim();
    if (!text) return;

    await addDoc(collection(db, "doomsday_notes"), {
      authorKey: state.agent.key,
      authorName: state.agent.name,
      text,
      createdAt: serverTimestamp()
    });
    $("#note-input").value = "";
    showToast("Teoría archivada en Sala 4");
  });

  const q = query(collection(db, "doomsday_notes"), orderBy("createdAt", "desc"), limit(40));
  onSnapshot(q, (snap) => {
    const feed = $("#notes-feed");
    if (!feed) return;
    if (snap.empty) {
      feed.innerHTML = `<p class="muted">Aún no hay teorías publicadas. ¡Rompan el hielo!</p>`;
      return;
    }
    feed.innerHTML = snap.docs
      .map((d) => {
        const data = d.data();
        const dateStr = data.createdAt?.toDate
          ? data.createdAt.toDate().toLocaleString("es-CL", { dateStyle: "short", timeStyle: "short" })
          : "Ahora";
        return `
          <article class="note-item">
            <div class="note-meta">
              <strong>${data.authorName || "Agente"}</strong>
              <span>${dateStr}</span>
            </div>
            <p>${data.text}</p>
          </article>
        `;
      })
      .join("");
  });
}

function renderCapsules() {
  const display = $("#capsule-display");
  if (!display) return;

  const entries = [
    { key: "andres", label: "Cápsula de Andrés" },
    { key: "marty", label: "Cápsula de Marty" }
  ];

  display.innerHTML = entries
    .map(({ key, label }) => {
      const c = state.shared.capsules?.[key];
      if (!c) {
        return `<div class="info-card"><h4>${label}</h4><p class="muted">Aún por abrir saliendo de Sala 4.</p></div>`;
      }
      return `
        <div class="info-card">
          <span class="card-badge">Puntaje: ${c.score || "—"}/10</span>
          <h4>${label}</h4>
          <p><strong>Escena favorita:</strong> ${c.scene || "—"}</p>
          <p><strong>Mayor giro:</strong> ${c.twist || "—"}</p>
          <div class="card-foot"><strong>Recuerdo:</strong> ${c.memory || "—"}</div>
        </div>
      `;
    })
    .join("");
}

function initCapsule() {
  $("#capsule-form")?.addEventListener("submit", async (e) => {
    e.preventDefault();
    if (!state.agent) {
      showToast("Inicia sesión con Google para guardar tu cápsula.");
      return;
    }
    const payload = {
      score: $("#cap-score").value.trim(),
      scene: $("#cap-scene").value.trim(),
      twist: $("#cap-twist").value.trim(),
      memory: $("#cap-memory").value.trim(),
      updatedAt: new Date().toISOString()
    };

    await setDoc(
      doc(db, "doomsday_app", "state"),
      { capsules: { [state.agent.key]: payload } },
      { merge: true }
    );
    showToast("¡Cápsula Post-Cine guardada!");
  });
}

// ==================== AUTH, VARIANTE Y SINCRONIZACIÓN ====================
function updateScoreboardUI() {
  $("#score-andres-val").textContent = `${state.shared.scores?.andres || 0} pts`;
  $("#score-marty-val").textContent = `${state.shared.scores?.marty || 0} pts`;
  $("#score-andres-icon").textContent = state.shared.icons?.andres || "🛡️";
  $("#score-marty-icon").textContent = state.shared.icons?.marty || "✨";
}

function updateAuthUI() {
  const loginBtn = $("#login-btn");
  const userPill = $("#user-pill");
  const authNotice = $("#auth-notice");

  if (state.user && state.agent) {
    loginBtn?.classList.add("hidden");
    userPill?.classList.remove("hidden");
    authNotice?.classList.add("hidden");
    $("#user-name-label").textContent = state.agent.name;
    $("#variant-icon-btn").textContent = state.shared.icons?.[state.agent.key] || state.agent.defaultIcon;
  } else {
    loginBtn?.classList.remove("hidden");
    userPill?.classList.add("hidden");
    authNotice?.classList.remove("hidden");
  }

  renderChecklist();
  renderPredictions();
}

function initAuthAndSync() {
  const triggerLogin = async () => {
    try {
      await signInWithPopup(auth, provider);
    } catch (err) {
      showToast("No se pudo iniciar sesión. Revisa dominios autorizados en Firebase.");
    }
  };

  $("#login-btn")?.addEventListener("click", triggerLogin);
  $("#notice-login-btn")?.addEventListener("click", triggerLogin);

  $("#logout-btn")?.addEventListener("click", async () => {
    await signOut(auth);
    showToast("Sesión cerrada");
  });

  $("#variant-icon-btn")?.addEventListener("click", () => {
    if (!state.agent) return;
    openModal(`
      <span class="modal-easter-tag">IDENTIDAD DE VARIANTE</span>
      <h3 style="margin-bottom:0.4rem;">Elige tu ícono, ${state.agent.name}</h3>
      <p class="muted">Se actualiza en vivo en el marcador y en tu perfil.</p>
      <div class="variant-grid">
        ${VARIANT_ICONS.map(
          (v) => `<button class="variant-opt" data-ico="${v.ico}"><span>${v.ico}</span><small>${v.label}</small></button>`
        ).join("")}
      </div>
    `);

    $$(".variant-opt").forEach((btn) => {
      btn.addEventListener("click", async () => {
        const chosenIco = btn.dataset.ico;
        await setDoc(
          doc(db, "doomsday_app", "state"),
          { icons: { [state.agent.key]: chosenIco } },
          { merge: true }
        );
        closeModal();
        showToast(`Ícono cambiado a ${chosenIco}`);
      });
    });
  });

  onAuthStateChanged(auth, (user) => {
    state.user = user || null;
    const email = (user?.email || "").toLowerCase();
    state.agent = AGENT_MAP[email] || null;

    if (user && !state.agent) {
      showToast("Este correo no está autorizado en el archivo de Andrés y Marty.");
    }
    updateAuthUI();
  });

  onSnapshot(doc(db, "doomsday_app", "state"), (snap) => {
    if (snap.exists()) {
      const data = snap.data();
      state.shared = {
        checklist: data.checklist || {},
        predictions: {
          andres: data.predictions?.andres || {},
          marty: data.predictions?.marty || {}
        },
        scores: {
          andres: data.scores?.andres || 0,
          marty: data.scores?.marty || 0
        },
        icons: {
          andres: data.icons?.andres || "🛡️",
          marty: data.icons?.marty || "✨"
        },
        capsules: {
          andres: data.capsules?.andres || null,
          marty: data.capsules?.marty || null
        }
      };
      updateScoreboardUI();
      updateAuthUI();
      renderCapsules();
    }
  });
}
// ==================== BLOQUE B: CAÍDOS Y VILLANOS DERROTADOS ====================
const REGISTRO_CAIDOS = [
  {
    nombre: "Tony Stark",
    alias: "Iron Man · Tierra-616",
    categoria: "heroe",
    categoriaLabel: "Héroe Caído",
    evento: "Avengers: Endgame (2019)",
    causa: "Chasquido con las Gemas del Infinito para eliminar a Thanos y su ejército.",
    legado: "Sacrificio supremo que salvó al universo; ahora Doctor Doom comparte su rostro en otra realidad."
  },
  {
    nombre: "Natasha Romanoff",
    alias: "Black Widow · Tierra-616",
    categoria: "heroe",
    categoriaLabel: "Héroe Caído",
    evento: "Avengers: Endgame (2019)",
    causa: "Sacrificio voluntario en Vormir para obtener la Gema del Alma.",
    legado: "Permitió revertir el Blip; su hermana Yelena Belova continúa su legado en los Thunderbolts*."
  },
  {
    nombre: "Vision",
    alias: "Sintezoide · Tierra-616",
    categoria: "heroe",
    categoriaLabel: "Héroe Caído",
    evento: "Avengers: Infinity War (2018)",
    causa: "Destruido por Wanda Maximoff y reconstruido por Thanos para arrancarle la Gema de la Mente.",
    legado: "Su conciencia fue restaurada en White Vision, cuyo paradero sigue siendo clave."
  },
  {
    nombre: "Loki Laufeyson",
    alias: "Príncipe de Asgard · Tierra-616",
    categoria: "heroe",
    categoriaLabel: "Héroe Caído",
    evento: "Avengers: Infinity War (2018)",
    causa: "Estrangulado por Thanos tras intentar proteger a Thor y al Teseracto.",
    legado: "Su variante de 2012 terminó convirtiéndose en el Dios de las Historias que sostiene el Multiverso."
  },
  {
    nombre: "Wanda Maximoff",
    alias: "Scarlet Witch · Tierra-616",
    categoria: "heroe",
    categoriaLabel: "Héroe Caído",
    evento: "Doctor Strange in the Multiverse of Madness (2022)",
    causa: "Derrumbó el Monte Wundagore sobre sí misma para destruir el Darkhold en todas las realidades.",
    legado: "El ser más poderoso del nexo; su destino final sigue rodeado de misterio."
  },
  {
    nombre: "T'Challa",
    alias: "Black Panther · Tierra-616",
    categoria: "heroe",
    categoriaLabel: "Héroe Caído",
    evento: "Black Panther: Wakanda Forever (2022)",
    causa: "Falleció a causa de una enfermedad silenciosa en Wakanda.",
    legado: "Shuri asumió el manto de Black Panther para proteger Wakanda de amenazas globales."
  },
  {
    nombre: "Tía May Parker",
    alias: "Maybelle Parker · Tierra-616",
    categoria: "heroe",
    categoriaLabel: "Héroe Caído",
    evento: "Spider-Man: No Way Home (2021)",
    causa: "Herida mortalmente por el Duende Verde durante la crisis multiversal.",
    legado: "Dejó a Peter Parker la lección definitiva: «Un gran poder conlleva una gran responsabilidad»."
  },
  {
    nombre: "Thanos",
    alias: "El Titán Loco · Tierra-616 y 2014",
    categoria: "villano",
    categoriaLabel: "Villano Derrotado",
    evento: "Avengers: Endgame (2019)",
    causa: "Decapitado por Thor en el Jardín (2018) y desintegrado por Iron Man en la Batalla de la Tierra.",
    legado: "Su chasquido dejó cicatrices irreversibles en la estabilidad del universo."
  },
  {
    nombre: "Ultrón",
    alias: "IA Rebelde · Tierra-616",
    categoria: "villano",
    categoriaLabel: "Villano Derrotado",
    evento: "Avengers: Age of Ultron (2015)",
    causa: "Su último cuerpo fue destruido por Vision tras la batalla de Sokovia.",
    legado: "Impulsó los Acuerdos de Sokovia y demostró el peligro de crear armaduras globales sin control."
  },
  {
    nombre: "Erik Killmonger",
    alias: "N'Jadaka · Tierra-616",
    categoria: "villano",
    categoriaLabel: "Villano Derrotado",
    evento: "Black Panther (2018)",
    causa: "Herido mortalmente en combate por T'Challa en las minas de vibranio.",
    legado: "Obligó a Wakanda a abrirse al mundo y compartir su tecnología."
  },
  {
    nombre: "Mysterio",
    alias: "Quentin Beck · Tierra-616",
    categoria: "villano",
    categoriaLabel: "Villano Derrotado",
    evento: "Spider-Man: Far From Home (2019)",
    causa: "Alcanzado por un disparo de sus propios drones de combate en Londres.",
    legado: "Antes de morir filtró la identidad de Spider-Man, desencadenando la fractura del multiverso."
  },
  {
    nombre: "El Alto Evolucionador",
    alias: "Creador de Contra-Tierra",
    categoria: "villano",
    categoriaLabel: "Villano Derrotado",
    evento: "Guardians of the Galaxy Vol. 3 (2023)",
    causa: "Derrotado por Rocket y los Guardianes tras la destrucción de su nave-laboratorio.",
    legado: "Neutralizado por los Guardianes; Rocket asumió el liderazgo del nuevo equipo."
  },
  {
    nombre: "El Que Permanece",
    alias: "He Who Remains · Ciudadela al Final del Tiempo",
    categoria: "avt",
    categoriaLabel: "Podado / AVT",
    evento: "Loki Temporada 1 (2021)",
    causa: "Apuñalado por Sylvie tras negarse a seguir controlando la Sagrada Línea Temporal.",
    legado: "Su muerte desató la ramificación infinita del Multiverso y abrió la puerta a Victor von Doom."
  },
  {
    nombre: "Cassandra Nova",
    alias: "Telépata Omega · El Vacío",
    categoria: "avt",
    categoriaLabel: "Podado / AVT",
    evento: "Deadpool & Wolverine (2024)",
    causa: "Desintegrada al sobrecargar el Destripador Temporal en la Tierra-10005.",
    legado: "Su caída evitó el borrado de la línea temporal de los X-Men y dejó libre a Wolverine y Deadpool."
  },
  {
    nombre: "Kang el Conquistador",
    alias: "Variante Exiliada · Reino Cuántico",
    categoria: "avt",
    categoriaLabel: "Podado / AVT",
    evento: "Ant-Man and the Wasp: Quantumania (2023)",
    causa: "Absorbido por el núcleo multiversal de su propia silla del tiempo.",
    legado: "Su desaparición dejó un vacío de poder multiversal que Doctor Doom está listo para reclamar."
  },
  {
    nombre: "Illuminati de Tierra-838",
    alias: "Reed Richards, Charles Xavier, Black Bolt, Carter y Rambeau",
    categoria: "avt",
    categoriaLabel: "Podado / AVT",
    evento: "Doctor Strange in the Multiverse of Madness (2022)",
    causa: "Ejecutados por la Scarlet Witch durante su incursión en Tierra-838.",
    legado: "Su muerte dejó a Tierra-838 sin defensores y demostró el riesgo mortal de las incursiones."
  }
];

function initCaidos() {
  const grid = $("#caidos-grid");
  const stats = $("#caidos-stats");
  const searchInput = $("#caidos-search");
  const pillsContainer = $("#caidos-pills");
  if (!grid || !stats) return;

  let activeFilter = "todos";
  let searchQuery = "";

  function renderCaidos() {
    const q = searchQuery.trim().toLowerCase();
    const filtered = REGISTRO_CAIDOS.filter((item) => {
      const matchCat = activeFilter === "todos" || item.categoria === activeFilter;
      const matchText =
        !q ||
        item.nombre.toLowerCase().includes(q) ||
        item.alias.toLowerCase().includes(q) ||
        item.evento.toLowerCase().includes(q) ||
        item.causa.toLowerCase().includes(q) ||
        item.legado.toLowerCase().includes(q);
      return matchCat && matchText;
    });

    const totalHeroes = REGISTRO_CAIDOS.filter((i) => i.categoria === "heroe").length;
    const totalVillanos = REGISTRO_CAIDOS.filter((i) => i.categoria === "villano").length;
    const totalAvt = REGISTRO_CAIDOS.filter((i) => i.categoria === "avt").length;

    stats.innerHTML = `
      <span class="caidos-stat-pill">Mostrando <strong>${filtered.length}</strong> de ${REGISTRO_CAIDOS.length}</span>
      <span class="caidos-stat-pill">🕯️ Héroes: <strong>${totalHeroes}</strong></span>
      <span class="caidos-stat-pill">💀 Villanos: <strong>${totalVillanos}</strong></span>
      <span class="caidos-stat-pill">⏳ Multiverso/AVT: <strong>${totalAvt}</strong></span>
    `;

    if (filtered.length === 0) {
      grid.innerHTML = `<p style="color: var(--text-muted); grid-column: 1 / -1;">No se encontraron registros para "${searchQuery}".</p>`;
      return;
    }

    grid.innerHTML = filtered
      .map(
        (item) => `
        <article class="caido-card">
          <div class="caido-card-top">
            <div>
              <h3>${item.nombre}</h3>
              <div class="caido-alias">${item.alias}</div>
            </div>
            <span class="caido-badge ${item.categoria}">${item.categoriaLabel}</span>
          </div>
          <div class="caido-meta">🎬 ${item.evento}</div>
          <p class="caido-desc"><strong>Causa / Destino:</strong> ${item.causa}</p>
          <div class="caido-legado"><strong>Impacto rumbo a Doomsday:</strong> ${item.legado}</div>
        </article>
      `
      )
      .join("");
  }

  pillsContainer?.addEventListener("click", (e) => {
    const btn = e.target.closest(".pill");
    if (!btn) return;
    $$("#caidos-pills .pill").forEach((p) => p.classList.remove("active"));
    btn.classList.add("active");
    activeFilter = btn.dataset.caido || "todos";
    renderCaidos();
  });

  searchInput?.addEventListener("input", (e) => {
    searchQuery = e.target.value || "";
    renderCaidos();
  });

  renderCaidos();
}
// ==================== ARRANQUE ====================
document.addEventListener("DOMContentLoaded", () => {
  initAppearance();
  initNavigation();
  updateCountdownAndShield();
  setInterval(updateCountdownAndShield, 1000);
  initEasterEggs();
  initExpedientes();
  initEquiposYGlosario();
  initCaidos();
  initTrivia();
  initPredictionsToggle();
  initNotesFeed();
  initCapsule();
  initAuthAndSync();
});
/* =========================================================
   EXPEDIENTE DOOMSDAY · AVT — MOTOR PRINCIPAL Y FIREBASE
   Archivo 3 de 5: Selectores desplegables (<select>), Buscador Universal y El Líder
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
  "andresanchez1@gmail.com": {
    key: "andres",
    name: "Andrés",
    role: "Variante · Coordinador de Rama Temporal (Asiento D-7)",
    defaultIcon: "🛡️"
  },
  "martinaisha2008@gmail.com": {
    key: "marty",
    name: "Marty",
    role: "Variante Nivel Omega 6.9 · Especialista Multiversal (Asiento D-8)",
    defaultIcon: "✨"
  }
};

const AMBIENTES = [
  { id: "theme-doom", label: "Ambiente Doom (Esmeralda)" },
  { id: "theme-avt", label: "Ambiente AVT (Ámbar)" },
  { id: "theme-odinforce", label: "Ambiente Odinforce (Celeste/Oro)" },
  { id: "theme-multiverso", label: "Ambiente Multiverso (Yggdrasil)" }
];

const EXPEDIENTE_ORDER = ["ucm", "doom_lore", "postcreditos", "trailers", "patrones"];
const EXPEDIENTE_NAMES = {
  ucm: "1. Línea UCM (2019–2026)",
  doom_lore: "2. Dossier Oficial: Doom y 3 Universos",
  postcreditos: "3. Escenas Post-Créditos Clave",
  trailers: "4. Radiografía de Tráilers",
  patrones: "5. Patrones Ocultos y Claves"
};

const CHECKLIST_ITEMS = [
  { id: "loki_t1_t2", title: "Repasar Expedientes de Loki (T1 y T2)", note: "Entender el rol de Yggdrasil y la AVT" },
  { id: "ucm_line", title: "Revisar Línea Esencial del UCM (2019–2026)", note: "Endgame, incursiones, Tierra-828 y fases previas" },
  { id: "post_credits", title: "Ver Escenas Post-Créditos clave", note: "Thunderbolts*, 4 Fantásticos, The Marvels, VisionQuest y Capitán América" },
  { id: "trailers_check", title: "Analizar pistas de los tráilers y avances", note: "Steve Rogers, Odinforce de Thor y choque Vengadores vs. X-Men" },
  { id: "teams_glossary", title: "Ubicar los equipos, Guardianes, IAs y glosario", note: "Tener claro quién es quién antes de entrar a Sala 4" },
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
  activeExpediente: "ucm",
  activePersonajesView: "todos",
  activeCaidosCat: "todos",
  universalSearch: "",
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
    capsules: { andres: null, marty: null },
    secrets: { andres: [], marty: [] },
    solvedTrivia: { andres: [], marty: [] }
  },
  trivia: {
    questions: [],
    index: 0,
    score: 0,
    answered: false
  }
};

// Helpers DOM, Retratos y YouTube
const $ = (sel) => document.querySelector(sel);
const $$ = (sel) => Array.from(document.querySelectorAll(sel));

function slugifyPortraitName(rawName) {
  return (rawName || "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/\([^)]*\)/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function getPortraitInitials(rawName) {
  const clean = (rawName || "").replace(/\([^)]*\)/g, "").trim();
  const words = clean.split(/\s+/).filter(Boolean);
  if (words.length === 0) return "AVT";
  if (words.length === 1) return words[0].slice(0, 2).toUpperCase();
  return (words[0][0] + words[1][0]).toUpperCase();
}

function extractYouTubeId(url) {
  if (!url) return null;
  const match = url.match(/(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([a-zA-Z0-9_-]{11})/);
  return match ? match[1] : null;
}

function showToast(msg) {
  const container = $("#toast-container");
  if (!container) return;
  const el = document.createElement("div");
  el.className = "toast";
  el.textContent = msg;
  container.appendChild(el);
  setTimeout(() => el.remove(), 3400);
}

function openModal(html, { isVideo = false } = {}) {
  const modal = $("#app-modal");
  const box = modal?.querySelector(".modal-box");
  const body = $("#modal-body");
  if (!modal || !box || !body) return;

  box.classList.toggle("is-video", isVideo);
  body.innerHTML = html;
  modal.classList.remove("hidden");
}

function closeModal() {
  const modal = $("#app-modal");
  const box = modal?.querySelector(".modal-box");
  const body = $("#modal-body");
  if (modal) modal.classList.add("hidden");
  if (box) box.classList.remove("is-video");
  if (body) body.innerHTML = "";
}

window.openVideoPopup = function (url, title = "Archivo Audiovisual · AVT") {
  const videoId = extractYouTubeId(url);
  if (!videoId) {
    window.open(url, "_blank", "noopener,noreferrer");
    return;
  }

  openModal(
    `
    <div class="video-modal-wrap">
      <span class="modal-easter-tag">REPRODUCTOR AVT · ARCHIVO MULTIVERSAL</span>
      <h3>${title}</h3>
      <div class="video-embed-wrap">
        <iframe
          src="https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0"
          title="${title}"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowfullscreen
        ></iframe>
      </div>
      <div class="video-modal-footer">
        <span class="muted">Reproduciendo dentro del Expediente AVT</span>
        <a href="${url}" target="_blank" rel="noopener noreferrer" class="btn-secondary">↗ Ver directo en YouTube</a>
      </div>
    </div>
  `,
    { isVideo: true }
  );
};

// ==================== NAVEGACIÓN, PASE PLEGABLE Y 4 AMBIENTES ====================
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

  $$("#tab-sala4 .subtab").forEach((btn) => {
    btn.addEventListener("click", () => {
      $$("#tab-sala4 .subtab").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      $$("#tab-sala4 .s4-panel").forEach((p) => p.classList.remove("active"));
      $(`#s4-${btn.dataset.s4}`).classList.add("active");
    });
  });

  // Pase de Salto Temporal desplegable
  const passCard = $("#mission-pass-card");
  const passBody = $("#mission-pass-body");
  const togglePassBtn = $("#toggle-pass-btn");

  if (passCard && passBody && togglePassBtn) {
    const isCollapsed = localStorage.getItem("doomsday_pass_collapsed") === "true";
    passCard.classList.toggle("is-collapsed", isCollapsed);
    passBody.classList.toggle("hidden", isCollapsed);
    togglePassBtn.textContent = isCollapsed ? "Ver pase ▼" : "Ocultar ▲";
    togglePassBtn.setAttribute("aria-expanded", String(!isCollapsed));

    togglePassBtn.addEventListener("click", () => {
      const nextCollapsed = !passCard.classList.contains("is-collapsed");
      passCard.classList.toggle("is-collapsed", nextCollapsed);
      passBody.classList.toggle("hidden", nextCollapsed);
      togglePassBtn.textContent = nextCollapsed ? "Ver pase ▼" : "Ocultar ▲";
      togglePassBtn.setAttribute("aria-expanded", String(!nextCollapsed));
      localStorage.setItem("doomsday_pass_collapsed", String(nextCollapsed));
    });
  }

  $("#vault-shortcut-btn")?.addEventListener("click", () => {
    window.openMySecretsVault(false);
  });

  $("#modal-close-btn")?.addEventListener("click", closeModal);
  $("#app-modal")?.addEventListener("click", (e) => {
    if (e.target.id === "app-modal") closeModal();
  });
}

// ==================== CUENTA REGRESIVA Y EASTER EGGS INICIALES ====================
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
    }, 1100);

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

// ==================== LA HISTORIA (DESPLEGABLE, ETAPAS, VIDEOS Y MODO LECTURA) ====================
function setActiveExpediente(expKey) {
  const safeKey = window.DATA_EXPEDIENTES?.[expKey] ? expKey : EXPEDIENTE_ORDER[0];
  state.activeExpediente = safeKey;
  const selectEl = $("#expediente-select");
  if (selectEl) {
    selectEl.value = safeKey;
  }
  renderExpediente();
}

function renderExpediente() {
  const data = window.DATA_EXPEDIENTES?.[state.activeExpediente] || window.DATA_EXPEDIENTES?.[EXPEDIENTE_ORDER[0]];
  const container = $("#expediente-content");
  if (!data || !container) return;

  const blocksHtml = data.blocks
    .map((b) => {
      const stageHtml = b.stage ? `<div class="exp-stage-divider">${b.stage}</div>` : "";
      let videoButtonsHtml = "";
      if (b.videoUrl || b.extraVideoUrl) {
        const primaryTitle = (b.videoTitle || b.heading).replace(/"/g, "&quot;");
        const primaryBtns = b.videoUrl
          ? `
            <button type="button" class="btn-video-popup" data-video-url="${b.videoUrl}" data-video-title="${primaryTitle}">
              ▶️ Ver video aquí
            </button>
            <a href="${b.videoUrl}" target="_blank" rel="noopener noreferrer" class="btn-video-ext">
              ↗ Abrir en YouTube
            </a>
          `
          : "";

        const extraTitle = (b.extraVideoTitle || "Especial Oficial").replace(/"/g, "&quot;");
        const extraBtns = b.extraVideoUrl
          ? `
            <button type="button" class="btn-video-popup" data-video-url="${b.extraVideoUrl}" data-video-title="${extraTitle}">
              ▶️ ${b.extraVideoTitle || "Ver especial aquí"}
            </button>
            <a href="${b.extraVideoUrl}" target="_blank" rel="noopener noreferrer" class="btn-video-ext">
              ↗ YouTube
            </a>
          `
          : "";

        videoButtonsHtml = `<div class="exp-video-actions">${primaryBtns}${extraBtns}</div>`;
      }

      return `
        ${stageHtml}
        <article class="exp-block">
          <h4>${b.heading}</h4>
          ${b.paragraphs.map((p) => `<p>${p}</p>`).join("")}
          ${b.tag ? `<span class="exp-tag">${b.tag}</span>` : ""}
          ${videoButtonsHtml}
        </article>
      `;
    })
    .join("");

  const currIdx = EXPEDIENTE_ORDER.indexOf(state.activeExpediente);
  const nextKey = currIdx >= 0 && currIdx + 1 < EXPEDIENTE_ORDER.length ? EXPEDIENTE_ORDER[currIdx + 1] : null;
  const nextBarHtml = nextKey
    ? `<div class="exp-next-bar">
        <button type="button" class="btn-primary" data-next-exp="${nextKey}">
          Siguiente: ${EXPEDIENTE_NAMES[nextKey]} →
        </button>
      </div>`
    : `<div class="exp-next-bar">
        <button type="button" class="btn-secondary" data-goto-personajes="true">
          Continuar a Personajes y Universo →
        </button>
      </div>`;

  container.innerHTML = `
    <h3>${data.title}</h3>
    <p class="exp-intro">${data.intro}</p>
    ${blocksHtml}
    ${nextBarHtml}
  `;
}

function initExpedientes() {
  const selectEl = $("#expediente-select");
  selectEl?.addEventListener("change", (e) => {
    setActiveExpediente(e.target.value);
  });

  $("#expediente-content")?.addEventListener("click", (e) => {
    const videoBtn = e.target.closest(".btn-video-popup[data-video-url]");
    if (videoBtn) {
      window.openVideoPopup(videoBtn.dataset.videoUrl, videoBtn.dataset.videoTitle);
      return;
    }

    const nextExpBtn = e.target.closest("[data-next-exp]");
    if (nextExpBtn) {
      setActiveExpediente(nextExpBtn.dataset.nextExp);
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    const gotoPersBtn = e.target.closest("[data-goto-personajes]");
    if (gotoPersBtn) {
      switchTab("personajes");
    }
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

  setActiveExpediente("ucm");
}

// ==================== CAÍDOS Y VILLANOS (CON SAMUEL STERNS / EL LÍDER) ====================
const REGISTRO_CAIDOS = [
  // HÉROES Y ALIADOS CAÍDOS
  {
    nombre: "Tony Stark",
    alias: "Iron Man · Tierra-616",
    img: "assets/tony-stark.jpg",
    initials: "TS",
    categoria: "heroe",
    categoriaLabel: "Héroe Caído",
    evento: "Avengers: Endgame (2019)",
    causa: "Chasquido con las Gemas del Infinito para eliminar a Thanos y su ejército.",
    legado: "Sacrificio supremo que salvó al universo; ahora Doctor Doom comparte su rostro en otra realidad."
  },
  {
    nombre: "Natasha Romanoff",
    alias: "Black Widow · Tierra-616",
    img: "assets/natasha-romanoff.jpg",
    initials: "NR",
    categoria: "heroe",
    categoriaLabel: "Héroe Caído",
    evento: "Avengers: Endgame (2019)",
    causa: "Sacrificio voluntario en Vormir para obtener la Gema del Alma.",
    legado: "Permitió revertir el Blip; su hermana Yelena Belova continúa su legado en los Nuevos Vengadores*."
  },
  {
    nombre: "Vision",
    alias: "Sintezoide · Tierra-616",
    img: "assets/vision.jpg",
    initials: "VS",
    categoria: "heroe",
    categoriaLabel: "Héroe Caído",
    evento: "Avengers: Infinity War (2018)",
    causa: "Destruido por Wanda Maximoff y reconstruido por Thanos para arrancarle la Gema de la Mente.",
    legado: "Su conciencia fue restaurada en White Vision, cuyo arco continúa en VisionQuest (2026)."
  },
  {
    nombre: "Loki Laufeyson",
    alias: "Príncipe de Asgard · Tierra-616",
    img: "assets/loki.jpg",
    initials: "LK",
    categoria: "heroe",
    categoriaLabel: "Villano redimido",
    evento: "Avengers: Infinity War (2018)",
    causa: "Estrangulado por Thanos tras intentar proteger a Thor y al Teseracto.",
    legado: "Su variante de 2012 terminó convirtiéndose en el Dios de las Historias que sostiene el Multiverso."
  },
  {
    nombre: "Wanda Maximoff",
    alias: "Scarlet Witch · Tierra-616",
    img: "assets/wanda-maximoff.jpg",
    initials: "WM",
    categoria: "heroe",
    categoriaLabel: "Héroe Caído",
    evento: "Doctor Strange in the Multiverse of Madness (2022)",
    causa: "Derrumbó el Monte Wundagore sobre sí misma para destruir el Darkhold en todas las realidades.",
    legado: "El ser más poderoso del nexo; las pistas de VisionQuest la vinculan con la órbita de Doom."
  },
  {
    nombre: "T'Challa",
    alias: "Black Panther · Tierra-616",
    img: "assets/tchalla.jpg",
    initials: "TC",
    categoria: "heroe",
    categoriaLabel: "Héroe Caído",
    evento: "Black Panther: Wakanda Forever (2022)",
    causa: "Falleció a causa de una enfermedad silenciosa en Wakanda.",
    legado: "Shuri asumió el manto de Black Panther para proteger Wakanda de amenazas globales."
  },
  {
    nombre: "La Ancestral (Hechicera Suprema)",
    alias: "Maestra de las Artes Místicas · Kamar-Taj",
    img: "assets/la-ancestral.jpg",
    initials: "LA",
    categoria: "heroe",
    categoriaLabel: "Héroe Caído",
    evento: "Doctor Strange (2016) / Avengers: Endgame (2019)",
    causa: "Cayó en Nueva York defendiendo el Sanctum contra Kaecilius y Dormammu; en 2012 cedió la Gema del Tiempo a Bruce Banner.",
    legado: "Fue quien explicó la regla fundamental del multiverso: retirar una piedra o alterar el flujo crea ramas oscuras e incursiones."
  },
  {
    nombre: "Yondu Udonta",
    alias: "Líder de los Devastadores · Guardianes de la Galaxia",
    img: "assets/yondu.jpg",
    initials: "YU",
    categoria: "heroe",
    categoriaLabel: "Héroe Caído",
    evento: "Guardians of the Galaxy Vol. 2 (2017)",
    causa: "Se sacrificó en el espacio exterior entregando su traje espacial a Peter Quill tras destruir a Ego.",
    legado: "Padre adoptivo de Star-Lord; heredó su flecha Yaka a Kraglin y dejó unido al núcleo de los Guardianes."
  },
  {
    nombre: "Tía May Parker",
    alias: "Maybelle Parker · Tierra-616",
    img: "assets/tia-may.jpg",
    initials: "MP",
    categoria: "heroe",
    categoriaLabel: "Aliada Caída",
    evento: "Spider-Man: No Way Home (2021)",
    causa: "Herida mortalmente por el Duende Verde durante la crisis multiversal.",
    legado: "Dejó a Peter Parker la lección definitiva: «Un gran poder conlleva una gran responsabilidad»."
  },

  // VILLANOS DERROTADOS
  {
    nombre: "Thanos",
    alias: "El Titán Loco · Tierra-616 y 2014 (The Avengers)",
    img: "assets/thanos.jpg",
    initials: "TH",
    categoria: "villano",
    categoriaLabel: "Villano Derrotado",
    evento: "Avengers: Endgame (2019)",
    causa: "Decapitado por Thor en el Jardín (2018) y desintegrado por Iron Man en la Batalla de la Tierra.",
    legado: "Su chasquido dejó cicatrices irreversibles en la estabilidad del universo."
  },
  {
    nombre: "Ultrón",
    alias: "IA Rebelde · Tierra-616 (The Avengers)",
    img: "assets/ultron.jpg",
    initials: "UL",
    categoria: "villano",
    categoriaLabel: "Villano Derrotado",
    evento: "Avengers: Age of Ultron (2015)",
    causa: "Su último cuerpo fue destruido por Vision tras la batalla de Sokovia.",
    legado: "Impulsó los Acuerdos de Sokovia y demostró el peligro de crear armaduras globales sin control."
  },
  {
    nombre: "Samuel Sterns (El Líder)",
    alias: "Genio Gamma · Prisión La Balsa (Tierra-616)",
    img: "assets/el-lider.jpg",
    initials: "EL",
    categoria: "villano",
    categoriaLabel: "Villano Derrotado / En La Balsa",
    evento: "Capitán América: Un Nuevo Mundo (2025)",
    causa: "Capturado tras manipular la radiación gamma del presidente Thaddeus Ross (Red Hulk) y recluido en la prisión de máxima seguridad La Balsa.",
    legado: "Advirtió directamente a Sam Wilson que sus modelos matemáticos predicen una inminente colisión de Tierra-616 con otros universos."
  },
  {
    nombre: "Red Hulk (Thaddeus Ross)",
    alias: "Presidente de EE. UU. · Tierra-616",
    img: "assets/red-hulk.jpg",
    initials: "RH",
    categoria: "villano",
    categoriaLabel: "Villano Derrotado",
    evento: "Capitán América: Un Nuevo Mundo (2025)",
    causa: "Contenido por Sam Wilson en Washington D.C. tras perder el control por la radiación gamma manipulada por El Líder, quedando recluido en La Balsa.",
    legado: "Su caída dejó al gobierno sin control sobre los Vengadores, impulsando a Sam a reconstruir el equipo de forma independiente."
  },
  {
    nombre: "Arnim Zola (Algoritmo / IA)",
    alias: "Conciencia Digital de Hydra · Tierra-616",
    img: "assets/zola.jpg",
    initials: "AZ",
    categoria: "villano",
    categoriaLabel: "Villano Derrotado",
    evento: "Capitán América y el Soldado del Invierno (2014)",
    causa: "Su banco de memoria en el búnker de Camp Lehigh fue destruido por un misil de Hydra mientras intentaba eliminar a Steve Rogers y Natasha Romanoff.",
    legado: "Antecedente directo de las inteligencias artificiales hostiles y los sistemas de vigilancia masiva del UCM."
  },
  {
    nombre: "Hela",
    alias: "Diosa de la Muerte · Asgard",
    img: "assets/hela.jpg",
    initials: "HL",
    categoria: "villano",
    categoriaLabel: "Villano Derrotado",
    evento: "Thor: Ragnarok (2017)",
    causa: "Destruida junto con Asgard cuando Thor y Loki desataron al demonio de fuego Surtur para cumplir el Ragnarök.",
    legado: "Su caída dejó a los asgardianos sin hogar y obligó a Thor a asumir la corona antes de despertar la Odinforce."
  },
  {
    nombre: "Gorr el Carnicero de Dioses",
    alias: "Portador de la Necroespada",
    img: "assets/gorr.jpg",
    initials: "GR",
    categoria: "villano",
    categoriaLabel: "Villano Derrotado",
    evento: "Thor: Love and Thunder (2022)",
    causa: "Consumido por la maldición de la Necroespada tras llegar al altar de Eternidad y elegir resucitar a su hija en lugar de destruir a los dioses.",
    legado: "Confió el cuidado de su hija Love a Thor antes de morir, convirtiéndola en la mayor motivación del dios del trueno."
  },
  {
    nombre: "Xu Wenwu (El Mandarín)",
    alias: "Líder de los Diez Anillos",
    img: "assets/wenwu.jpg",
    initials: "XW",
    categoria: "villano",
    categoriaLabel: "Villano Derrotado",
    evento: "Shang-Chi y la Leyenda de los Diez Anillos (2021)",
    causa: "Su alma fue absorbida por el Morador en la Oscuridad en Ta Lo tras ceder los Diez Anillos a su hijo Shang-Chi.",
    legado: "Legó los Diez Anillos a Shang-Chi, cuya misteriosa señal cósmica sigue resonando rumbo a Doomsday."
  },
  {
    nombre: "General Dreykov",
    alias: "Director de la Habitación Roja",
    img: "assets/dreykov.jpg",
    initials: "DR",
    categoria: "villano",
    categoriaLabel: "Villano Derrotado",
    evento: "Black Widow (2021)",
    causa: "Eliminado por Yelena Belova al derribar su fortaleza aérea mientras Natasha Romanoff liberaba a todas las Viudas.",
    legado: "Su derrota liberó a Yelena, Taskmaster y decenas de agentes que ahora forman parte del nuevo tablero mundial."
  },
  {
    nombre: "Agatha Harkness",
    alias: "Bruja de Salem · Westview",
    img: "assets/agatha-harkness.jpg",
    initials: "AH",
    categoria: "villano",
    categoriaLabel: "Villano Derrotado",
    evento: "WandaVision (2021) / Agatha All Along (2024)",
    causa: "Derrotada inicialmente por la Bruja Escarlata en Westview y convertida luego en guía espectral junto a Billy Maximoff (Wiccan).",
    legado: "Pieza clave del trasfondo mágico que conecta el Darkhold, Wiccan y el regreso de Wanda Maximoff."
  },
  {
    nombre: "Galactus",
    alias: "Devorador de Mundos · Tierra-828 (4 Fantásticos)",
    img: "assets/galactus.jpg",
    initials: "GL",
    categoria: "villano",
    categoriaLabel: "Villano Derrotado",
    evento: "Los Cuatro Fantásticos: Primeros Pasos (2025)",
    causa: "Frenado y expulsado lejos de Tierra-828 por Reed, Sue, Johnny y Ben al intentar absorber el poder de Franklin Richards.",
    legado: "Su ataque dejó a Tierra-828 en alerta cósmica y abrió el vacío de poder que aprovechó Doctor Doom."
  },
  {
    nombre: "El Vacío (The Void)",
    alias: "Sombra Oscura de Sentry · (Nuevos Vengadores*)",
    img: "assets/el-vacio.jpg",
    initials: "VD",
    categoria: "villano",
    categoriaLabel: "Villano Derrotado",
    evento: "Thunderbolts* (2025)",
    causa: "Contenido desde el interior de la mente de Bob Reynolds gracias a la intervención de Yelena Belova y los Nuevos Vengadores.",
    legado: "El mayor peligro latente dentro de los Nuevos Vengadores si Doom logra romper la estabilidad mental de Bob."
  },
  {
    nombre: "Ronan el Acusador",
    alias: "Fanático Kree · (Guardianes de la Galaxia)",
    img: "assets/ronan.jpg",
    initials: "RN",
    categoria: "villano",
    categoriaLabel: "Villano Derrotado",
    evento: "Guardians of the Galaxy (2014)",
    causa: "Desintegrado en Xandar cuando Star-Lord y los Guardianes canalizaron juntos el poder de la Gema del Poder.",
    legado: "Unió por primera vez a los Guardianes de la Galaxia como defensores cósmicos."
  },
  {
    nombre: "Ego el Planeta Viviente",
    alias: "Celestial · (Guardianes de la Galaxia)",
    img: "assets/ego.jpg",
    initials: "EG",
    categoria: "villano",
    categoriaLabel: "Villano Derrotado",
    evento: "Guardians of the Galaxy Vol. 2 (2017)",
    causa: "Destruido desde su núcleo por la bomba colocada por Rocket y Baby Groot mientras Peter Quill retenía su poder.",
    legado: "Frustró la Expansión que habría consumido miles de mundos en todo el cosmos."
  },
  {
    nombre: "El Alto Evolucionador",
    alias: "Creador de Contra-Tierra · (Guardianes de la Galaxia)",
    img: "assets/alto-evolucionador.jpg",
    initials: "AE",
    categoria: "villano",
    categoriaLabel: "Villano Derrotado",
    evento: "Guardians of the Galaxy Vol. 3 (2023)",
    causa: "Derrotado por Rocket y los Guardianes tras la destrucción de su nave-laboratorio.",
    legado: "Neutralizado por los Guardianes; Rocket asumió el liderazgo del nuevo equipo."
  },
  {
    nombre: "Erik Killmonger",
    alias: "N'Jadaka · Tierra-616",
    img: "assets/killmonger.jpg",
    initials: "EK",
    categoria: "villano",
    categoriaLabel: "Villano Derrotado",
    evento: "Black Panther (2018)",
    causa: "Herido mortalmente en combate por T'Challa en las minas de vibranio.",
    legado: "Obligó a Wakanda a abrirse al mundo y compartir su tecnología."
  },
  {
    nombre: "Mysterio",
    alias: "Quentin Beck · Tierra-616",
    img: "assets/mysterio.jpg",
    initials: "QB",
    categoria: "villano",
    categoriaLabel: "Villano Derrotado",
    evento: "Spider-Man: Far From Home (2019)",
    causa: "Alcanzado por un disparo de sus propios drones de combate en Londres.",
    legado: "Antes de morir filtró la identidad de Spider-Man, desencadenando la fractura del multiverso."
  },

  // PODADOS / AVT / MULTIVERSO
  {
    nombre: "Aquel que permanece",
    alias: "He Who Remains · Ciudadela al Final del Tiempo",
    img: "assets/el-que-permanece.jpg",
    initials: "AP",
    categoria: "avt",
    categoriaLabel: "Podado / AVT",
    evento: "Loki Temporada 1 (2021)",
    causa: "Apuñalado por Sylvie tras negarse a seguir controlando la Sagrada Línea Temporal.",
    legado: "Su muerte desató la ramificación infinita del Multiverso y abrió la puerta a Victor von Doom."
  },
  {
    nombre: "Cassandra Nova",
    alias: "Telépata Omega · El Vacío",
    img: "assets/cassandra-nova.jpg",
    initials: "CN",
    categoria: "avt",
    categoriaLabel: "Podado / AVT",
    evento: "Deadpool & Wolverine (2024)",
    causa: "Desintegrada al sobrecargar el Destripador Temporal en la Tierra-10005.",
    legado: "Su caída evitó el borrado de la línea temporal de los X-Men y dejó libre a Wolverine y Deadpool."
  },
  {
    nombre: "Kang el Conquistador",
    alias: "Variante Exiliada · Reino Cuántico",
    img: "assets/kang.jpg",
    initials: "KC",
    categoria: "avt",
    categoriaLabel: "Podado / AVT",
    evento: "Ant-Man and the Wasp: Quantumania (2023)",
    causa: "Absorbido por el núcleo multiversal de su propia silla del tiempo.",
    legado: "Su desaparición dejó un vacío de poder multiversal que Doctor Doom está listo para reclamar."
  },
  {
    nombre: "Illuminati de Tierra-838",
    alias: "Reed Richards, Charles Xavier, Black Bolt, Carter y Rambeau",
    img: "assets/illuminati.jpg",
    initials: "838",
    categoria: "avt",
    categoriaLabel: "Podado / AVT",
    evento: "Doctor Strange in the Multiverse of Madness (2022)",
    causa: "Ejecutados por la Scarlet Witch durante su incursión en Tierra-838.",
    legado: "Su muerte dejó a Tierra-838 sin defensores y demostró el riesgo mortal de las incursiones."
  }
];

// ==================== PERSONAJES, DESPLEGABLE UNIFICADO Y BUSCADOR UNIVERSAL ====================
function renderCharacterCardHtml(c) {
  const file = c.imgFile || `${slugifyPortraitName(c.name)}.jpg`;
  const initials = getPortraitInitials(c.name);
  const universeBadge = c.universe ? `<span class="universe-pill">${c.universe}</span>` : "";
  return `
    <article class="info-card">
      <div class="caido-identity" style="margin-bottom: 0.65rem;">
        <div class="portrait-frame">
          <img src="assets/${file}" alt="${c.name}" loading="lazy" onerror="this.parentElement.classList.add('is-fallback')">
          <span class="portrait-fallback">${initials}</span>
        </div>
        <div class="caido-identity-info">
          <div class="card-badges-row">
            <span class="card-badge">${c.factionLabel}</span>
            ${universeBadge}
          </div>
          <h4 style="margin: 0;">${c.name}</h4>
        </div>
      </div>
      <p>${c.role}</p>
      <div class="card-foot"><strong>Última aparición:</strong> ${c.lastSeen}</div>
    </article>
  `;
}

function renderMissingCardHtml(m) {
  const file = m.imgFile || `${slugifyPortraitName(m.name)}.jpg`;
  const initials = getPortraitInitials(m.name);
  return `
    <article class="info-card">
      <div class="caido-identity" style="margin-bottom: 0.65rem;">
        <div class="portrait-frame">
          <img src="assets/${file}" alt="${m.name}" loading="lazy" onerror="this.parentElement.classList.add('is-fallback')">
          <span class="portrait-fallback">${initials}</span>
        </div>
        <div class="caido-identity-info">
          <div class="card-badges-row">
            <span class="card-badge">${m.status}</span>
          </div>
          <h4 style="margin: 0;">${m.name}</h4>
        </div>
      </div>
      <p>${m.note}</p>
    </article>
  `;
}

function renderCaidoCardHtml(item) {
  return `
    <article class="caido-card">
      <div class="caido-identity">
        <div class="portrait-frame">
          <img src="${item.img}" alt="${item.nombre}" loading="lazy" onerror="this.parentElement.classList.add('is-fallback')">
          <span class="portrait-fallback">${item.initials}</span>
        </div>
        <div class="caido-identity-info">
          <span class="caido-badge ${item.categoria}">${item.categoriaLabel}</span>
          <h3>${item.nombre}</h3>
          <div class="caido-alias">${item.alias}</div>
        </div>
      </div>
      <div class="caido-meta">🎬 ${item.evento}</div>
      <p class="caido-desc"><strong>Causa / Destino:</strong> ${item.causa}</p>
      <div class="caido-legado"><strong>Impacto rumbo a Doomsday:</strong> ${item.legado}</div>
    </article>
  `;
}

function renderPersonajesUnified() {
  const eq = window.DATA_EQUIPOS;
  const grid = $("#personajes-unified-grid");
  const stats = $("#personajes-stats");
  const caidosSub = $("#caidos-subcontrols");
  if (!eq || !grid || !stats) return;

  const view = state.activePersonajesView;
  const q = state.universalSearch.trim().toLowerCase();

  // Mostrar sub-filtros de Caídos solo si está seleccionada esa vista y no hay búsqueda universal activa
  if (caidosSub) {
    caidosSub.classList.toggle("hidden", view !== "caidos" || q.length > 0);
  }

  // Modo 1: Búsqueda universal en TODO el universo a la vez
  if (q.length > 0) {
    grid.classList.remove("is-single-col");
    const matchChars = (eq.characters || []).filter(
      (c) =>
        c.name.toLowerCase().includes(q) ||
        c.factionLabel.toLowerCase().includes(q) ||
        (c.universe || "").toLowerCase().includes(q) ||
        c.role.toLowerCase().includes(q) ||
        c.lastSeen.toLowerCase().includes(q)
    );
    const matchMissing = (eq.missing || []).filter(
      (m) =>
        m.name.toLowerCase().includes(q) ||
        m.status.toLowerCase().includes(q) ||
        m.note.toLowerCase().includes(q)
    );
    const matchCaidos = REGISTRO_CAIDOS.filter(
      (i) =>
        i.nombre.toLowerCase().includes(q) ||
        i.alias.toLowerCase().includes(q) ||
        i.evento.toLowerCase().includes(q) ||
        i.causa.toLowerCase().includes(q) ||
        i.legado.toLowerCase().includes(q)
    );
    const matchGlossary = (eq.glossary || []).filter(
      (g) =>
        g.term.toLowerCase().includes(q) ||
        g.category.toLowerCase().includes(q) ||
        g.def.toLowerCase().includes(q)
    );

    const totalFound = matchChars.length + matchMissing.length + matchCaidos.length + matchGlossary.length;
    stats.innerHTML = `
      <span class="caidos-stat-pill">🔎 Búsqueda global: <strong>${totalFound}</strong> coincidencia${totalFound === 1 ? "" : "s"} para "${state.universalSearch.trim()}"</span>
    `;

    if (totalFound === 0) {
      grid.innerHTML = `<p style="color: var(--text-muted); grid-column: 1 / -1;">No se encontraron personajes ni conceptos para "${state.universalSearch.trim()}".</p>`;
      return;
    }

    grid.innerHTML = [
      ...matchChars.map(renderCharacterCardHtml),
      ...matchMissing.map(renderMissingCardHtml),
      ...matchCaidos.map(renderCaidoCardHtml),
      ...matchGlossary.map(
        (g) => `
          <article class="info-card">
            <div class="card-badges-row"><span class="card-badge">Glosario · ${g.category}</span></div>
            <h4>${g.term}</h4>
            <p>${g.def}</p>
          </article>
        `
      )
    ].join("");
    return;
  }

  // Modo 2: Vista seleccionada en el desplegable
  if (view === "todos") {
    grid.classList.remove("is-single-col");
    const chars = eq.characters || [];
    const miss = eq.missing || [];
    const totalAll = chars.length + miss.length + REGISTRO_CAIDOS.length;
    stats.innerHTML = `
      <span class="caidos-stat-pill">🌐 Archivo completo: <strong>${totalAll}</strong> fichas individuales</span>
      <span class="caidos-stat-pill">🛡️ Activos/IAs: <strong>${chars.length}</strong></span>
      <span class="caidos-stat-pill">👻 Ausentes: <strong>${miss.length}</strong></span>
      <span class="caidos-stat-pill">🕯️ Caídos/Villanos: <strong>${REGISTRO_CAIDOS.length}</strong></span>
    `;
    grid.innerHTML = [
      ...chars.map(renderCharacterCardHtml),
      ...miss.map(renderMissingCardHtml),
      ...REGISTRO_CAIDOS.map(renderCaidoCardHtml)
    ].join("");
    return;
  }

  if (view === "ausentes") {
    grid.classList.remove("is-single-col");
    const miss = eq.missing || [];
    stats.innerHTML = `<span class="caidos-stat-pill">👻 Mostrando <strong>${miss.length}</strong> incógnitas y reservas rumbo a Secret Wars</span>`;
    grid.innerHTML = miss.map(renderMissingCardHtml).join("");
    return;
  }

  if (view === "caidos") {
    grid.classList.remove("is-single-col");
    const filtered = REGISTRO_CAIDOS.filter(
      (item) => state.activeCaidosCat === "todos" || item.categoria === state.activeCaidosCat
    );
    const totalHeroes = REGISTRO_CAIDOS.filter((i) => i.categoria === "heroe").length;
    const totalVillanos = REGISTRO_CAIDOS.filter((i) => i.categoria === "villano").length;
    const totalAvt = REGISTRO_CAIDOS.filter((i) => i.categoria === "avt").length;

    stats.innerHTML = `
      <span class="caidos-stat-pill">Mostrando <strong>${filtered.length}</strong> de ${REGISTRO_CAIDOS.length}</span>
      <span class="caidos-stat-pill">🕯️ Caídos: <strong>${totalHeroes}</strong></span>
      <span class="caidos-stat-pill">💀 Villanos: <strong>${totalVillanos}</strong></span>
      <span class="caidos-stat-pill">⏳ AVT/Multiverso: <strong>${totalAvt}</strong></span>
    `;
    grid.innerHTML = filtered.map(renderCaidoCardHtml).join("");
    return;
  }

  if (view === "tensiones") {
    grid.classList.add("is-single-col");
    const tens = eq.tensions || [];
    stats.innerHTML = `<span class="caidos-stat-pill">⚔️ <strong>${tens.length}</strong> choques clave a observar en Sala 4</span>`;
    grid.innerHTML = tens
      .map(
        (t) => `
        <article class="info-card">
          <h4>${t.title}</h4>
          <p>${t.desc}</p>
        </article>
      `
      )
      .join("");
    return;
  }

  if (view === "glosario") {
    grid.classList.remove("is-single-col");
    const gloss = eq.glossary || [];
    stats.innerHTML = `<span class="caidos-stat-pill">📚 <strong>${gloss.length}</strong> conceptos esenciales del multiverso</span>`;
    grid.innerHTML = gloss
      .map(
        (g) => `
        <article class="info-card">
          <div class="card-badges-row"><span class="card-badge">${g.category}</span></div>
          <h4>${g.term}</h4>
          <p>${g.def}</p>
        </article>
      `
      )
      .join("");
    return;
  }

  // Cualquier facción específica (vengadores, nuevos_vengadores, cuatro_fantasticos, etc.)
  grid.classList.remove("is-single-col");
  const filteredChars = (eq.characters || []).filter((c) => c.faction === view);
  const selectLabel = $("#personajes-select")?.selectedOptions?.[0]?.textContent || "Facción";
  stats.innerHTML = `<span class="caidos-stat-pill">${selectLabel}: <strong>${filteredChars.length}</strong> ficha${filteredChars.length === 1 ? "" : "s"}</span>`;
  grid.innerHTML = filteredChars.map(renderCharacterCardHtml).join("");
}

function initPersonajesUnified() {
  const selectEl = $("#personajes-select");
  const searchInput = $("#universal-personajes-search");
  const caidosPills = $("#caidos-pills");

  selectEl?.addEventListener("change", (e) => {
    state.activePersonajesView = e.target.value;
    renderPersonajesUnified();
  });

  searchInput?.addEventListener("input", (e) => {
    const val = e.target.value || "";
    const trimmed = val.trim().toLowerCase();

    // Protocolo Secreto #02 ("3000")
    if (trimmed === "3000") {
      e.target.value = "";
      state.universalSearch = "";
      renderPersonajesUnified();
      openVaultDossier("p2");
      return;
    }

    // Protocolo Secreto #04 ("avt")
    if (trimmed === "avt") {
      e.target.value = "";
      state.universalSearch = "";
      renderPersonajesUnified();
      openVaultDossier("p4");
      return;
    }

    state.universalSearch = val;
    renderPersonajesUnified();
  });

  caidosPills?.addEventListener("click", (e) => {
    const btn = e.target.closest(".pill[data-caido]");
    if (!btn) return;
    $$("#caidos-pills .pill").forEach((p) => p.classList.remove("active"));
    btn.classList.add("active");
    state.activeCaidosCat = btn.dataset.caido || "todos";
    renderPersonajesUnified();
  });

  renderPersonajesUnified();
}

// ==================== TRIVIA AVT (BLINDADA + FUSIÓN + REINICIO A CERO) ====================
function getSolvedTriviaList(agentKey) {
  const cloudList = state.shared?.solvedTrivia?.[agentKey] || [];
  let localList = [];
  try {
    localList = JSON.parse(localStorage.getItem(`doomsday_solved_trivia_${agentKey}`) || "[]");
  } catch {
    localList = [];
  }
  return Array.from(new Set([...cloudList, ...localList]));
}

function updateTriviaMasteredBadge() {
  const totalPool = (window.DATA_EQUIPOS?.trivia || []).length;
  const agentKey = getCurrentAgentKey();
  const totalSolved = getSolvedTriviaList(agentKey).length;
  const badgeEl = $("#trivia-mastered-count");
  if (badgeEl) {
    badgeEl.textContent = `${totalSolved} / ${totalPool}`;
  }
}

async function mergeGuestTriviaToAgent(agentKey) {
  if (agentKey !== "andres" && agentKey !== "marty") return;
  let guestList = [];
  try {
    guestList = JSON.parse(localStorage.getItem("doomsday_solved_trivia_invitado") || "[]");
  } catch {
    guestList = [];
  }

  const currentAgentList = getSolvedTriviaList(agentKey);
  const merged = Array.from(new Set([...currentAgentList, ...guestList]));

  localStorage.setItem(`doomsday_solved_trivia_${agentKey}`, JSON.stringify(merged));
  if (guestList.length > 0) {
    localStorage.removeItem("doomsday_solved_trivia_invitado");
  }

  const currentScore = Math.max(state.shared.scores?.[agentKey] || 0, merged.length);
  const needsSync =
    merged.length > (state.shared.solvedTrivia?.[agentKey] || []).length ||
    currentScore > (state.shared.scores?.[agentKey] || 0);

  state.shared.solvedTrivia[agentKey] = merged;
  state.shared.scores[agentKey] = currentScore;

  if (needsSync) {
    try {
      await setDoc(
        doc(db, "doomsday_app", "state"),
        {
          solvedTrivia: { [agentKey]: merged },
          scores: { [agentKey]: currentScore }
        },
        { merge: true }
      );
      if (guestList.length > 0) {
        showToast(`✅ Se sincronizaron ${guestList.length} aciertos previos a tu perfil`);
      }
    } catch {
      showToast("⚠️ Respaldo local activo (sin conexión a la nube)");
    }
  }
  updateScoreboardUI();
  updateTriviaMasteredBadge();
}

async function markTriviaQuestionSolved(agentKey, qId) {
  const current = getSolvedTriviaList(agentKey);
  if (!current.includes(qId)) {
    current.push(qId);
    localStorage.setItem(`doomsday_solved_trivia_${agentKey}`, JSON.stringify(current));
    updateTriviaMasteredBadge();

    if (agentKey === "andres" || agentKey === "marty") {
      state.shared.solvedTrivia[agentKey] = current;
      const newTotalScore = Math.max((state.shared.scores?.[agentKey] || 0) + 1, current.length);
      state.shared.scores[agentKey] = newTotalScore;
      updateScoreboardUI();

      try {
        await setDoc(
          doc(db, "doomsday_app", "state"),
          {
            solvedTrivia: { [agentKey]: current },
            scores: { [agentKey]: newTotalScore }
          },
          { merge: true }
        );
      } catch {
        showToast("⚠️ Guardado en este dispositivo; se subirá al reconectar.");
      }
    }
    return true;
  }
  return false;
}

window.confirmResetTrivia = function () {
  const agentKey = getCurrentAgentKey();
  const agentName = agentKey === "marty" ? "Marty" : agentKey === "andres" ? "Andrés" : "Invitado";

  openModal(`
    <div>
      <span class="modal-easter-tag">REINICIO DE LÍNEA TEMPORAL · TRIVIA</span>
      <h3 style="margin-bottom: 0.5rem;">¿Comenzar trivia de cero?</h3>
      <p class="muted">
        Se reiniciará el progreso de preguntas dominadas y el marcador de <strong>${agentName}</strong> volverá a <strong>0 pts</strong> para jugar todo el banco desde el principio.
      </p>
      <div class="confirm-modal-actions">
        <button type="button" class="btn-secondary" onclick="closeAppModal()">Cancelar</button>
        <button type="button" class="btn-danger" onclick="executeResetTrivia()">Sí, reiniciar a cero</button>
      </div>
    </div>
  `);
};

window.executeResetTrivia = async function () {
  closeModal();
  const agentKey = getCurrentAgentKey();
  localStorage.setItem(`doomsday_solved_trivia_${agentKey}`, JSON.stringify([]));

  if (agentKey === "andres" || agentKey === "marty") {
    state.shared.solvedTrivia[agentKey] = [];
    state.shared.scores[agentKey] = 0;
    updateScoreboardUI();
    try {
      await setDoc(
        doc(db, "doomsday_app", "state"),
        {
          solvedTrivia: { [agentKey]: [] },
          scores: { [agentKey]: 0 }
        },
        { merge: true }
      );
    } catch {
      showToast("⚠️ Reiniciado localmente (pendiente sincronizar)");
    }
  }

  updateTriviaMasteredBadge();
  $("#trivia-question-view")?.classList.add("hidden");
  $("#trivia-result-view")?.classList.add("hidden");
  $("#trivia-start-view")?.classList.remove("hidden");
  showToast("🔄 Trivia reiniciada desde cero (0 pts)");
};

function shuffleArray(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function pickSmartQuestions(count = 5) {
  const allPool = window.DATA_EQUIPOS?.trivia || [];
  const agentKey = getCurrentAgentKey();
  const solved = getSolvedTriviaList(agentKey);

  const unseen = shuffleArray(allPool.filter((q) => !solved.includes(q.id)));
  const alreadySolved = shuffleArray(allPool.filter((q) => solved.includes(q.id)));

  const combined = [...unseen, ...alreadySolved];
  return combined.slice(0, Math.min(count, combined.length));
}

function renderTriviaQuestion() {
  const qItem = state.trivia.questions[state.trivia.index];
  if (!qItem) return;

  const agentKey = getCurrentAgentKey();
  const alreadyMastered = getSolvedTriviaList(agentKey).includes(qItem.id);

  state.trivia.answered = false;
  $("#trivia-progress").textContent = `Pregunta ${state.trivia.index + 1} de ${state.trivia.questions.length}${alreadyMastered ? " · (Repaso)" : " · (Nueva)"}`;
  $("#trivia-round-score").textContent = `Puntos nuevos: +${state.trivia.score}`;
  $("#trivia-question-text").textContent = qItem.q;
  $("#trivia-feedback").classList.add("hidden");
  $("#next-question-btn").classList.add("hidden");

  const optsEl = $("#trivia-options");
  optsEl.innerHTML = qItem.options
    .map((opt, idx) => `<button class="trivia-opt" data-idx="${idx}">${opt}</button>`)
    .join("");

  $$(".trivia-opt").forEach((btn) => {
    btn.addEventListener("click", async () => {
      if (state.trivia.answered) return;
      state.trivia.answered = true;
      const chosen = Number(btn.dataset.idx);
      const isCorrect = chosen === qItem.answer;

      $$(".trivia-opt").forEach((b, i) => {
        b.disabled = true;
        if (i === qItem.answer) b.classList.add("correct");
        else if (i === chosen && !isCorrect) b.classList.add("wrong");
      });

      let statusHeader = "⚠️ Anomalía temporal detectada.";
      if (isCorrect) {
        const isNewPoint = await markTriviaQuestionSolved(agentKey, qItem.id);
        if (isNewPoint) {
          state.trivia.score += 1;
          statusHeader = "✅ ¡Correcto! +1 punto nuevo guardado en tu expediente.";
        } else {
          statusHeader = "✅ ¡Correcto! (Pregunta ya dominada anteriormente · +0 pts).";
        }
      }

      $("#trivia-round-score").textContent = `Puntos nuevos: +${state.trivia.score}`;

      const fb = $("#trivia-feedback");
      fb.classList.remove("hidden");
      fb.innerHTML = `<strong>${statusHeader}</strong> ${qItem.explain}`;

      const nextBtn = $("#next-question-btn");
      nextBtn.textContent =
        state.trivia.index + 1 < state.trivia.questions.length ? "Siguiente pregunta →" : "Ver resultado final";
      nextBtn.classList.remove("hidden");
    });
  });
}

function finishTriviaRound() {
  $("#trivia-question-view").classList.add("hidden");
  $("#trivia-result-view").classList.remove("hidden");

  const pts = state.trivia.score;
  const agentKey = getCurrentAgentKey();
  const totalPool = (window.DATA_EQUIPOS?.trivia || []).length;
  const totalSolved = getSolvedTriviaList(agentKey).length;

  $("#trivia-result-title").textContent = `Ronda terminada: +${pts} punto${pts === 1 ? "" : "s"} nuevo${pts === 1 ? "" : "s"}`;
  $("#trivia-result-summary").textContent = `Has dominado ${totalSolved} de ${totalPool} preguntas del archivo AVT. ${
    totalSolved === totalPool
      ? "¡Completaste el 100 % del banco multiversal!"
      : "Sigue jugando para completar las preguntas restantes."
  }`;

  if (state.agent && pts > 0) {
    showToast(`+${pts} pts nuevos respaldados para ${state.agent.name}`);
  }
}

function initTrivia() {
  updateTriviaMasteredBadge();

  const startRound = () => {
    state.trivia = {
      questions: pickSmartQuestions(5),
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
  $("#reset-trivia-btn")?.addEventListener("click", window.confirmResetTrivia);
  $("#reset-trivia-btn-end")?.addEventListener("click", window.confirmResetTrivia);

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
          <div class="card-badges-row"><span class="card-badge">Puntaje: ${c.score || "—"}/10</span></div>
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

// ==================== AUTH, CONFIRMACIÓN DE SALIDA, PERFIL Y FOTOS ====================
window.closeAppModal = closeModal;

window.executeSignOut = async function () {
  closeModal();
  await signOut(auth);
  showToast("Sesión cerrada correctamente");
};

function applyAgentPhotoIfAvailable() {
  const avatarBtn = $("#variant-icon-btn");
  if (!avatarBtn || !state.agent) return;

  const key = state.agent.key;
  const fallbackIcon = state.shared.icons?.[key] || state.agent.defaultIcon;

  const testImg = new Image();
  testImg.onload = () => {
    avatarBtn.classList.add("has-photo");
    avatarBtn.innerHTML = `<img src="assets/${key}.jpg" alt="${state.agent.name}">`;
  };
  testImg.onerror = () => {
    avatarBtn.classList.remove("has-photo");
    avatarBtn.textContent = fallbackIcon;
  };
  testImg.src = `assets/${key}.jpg`;
}

function updateScoreboardUI() {
  const andresScore = Math.max(state.shared.scores?.andres || 0, getSolvedTriviaList("andres").length);
  const martyScore = Math.max(state.shared.scores?.marty || 0, getSolvedTriviaList("marty").length);

  $("#score-andres-val").textContent = `${andresScore} pts`;
  $("#score-marty-val").textContent = `${martyScore} pts`;
  $("#score-andres-icon").textContent = state.shared.icons?.andres || "🛡️";
  $("#score-marty-icon").textContent = state.shared.icons?.marty || "✨";
}

function updateVaultHeaderBadge() {
  const agentKey = getCurrentAgentKey();
  const count = getAgentSecrets(agentKey).length;
  const countEl = $("#vault-header-count");
  if (countEl) {
    countEl.textContent = `(${count}/6)`;
  }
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
    applyAgentPhotoIfAvailable();
  } else {
    loginBtn?.classList.remove("hidden");
    userPill?.classList.add("hidden");
    authNotice?.classList.remove("hidden");
  }

  updateVaultHeaderBadge();
  updateTriviaMasteredBadge();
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

  // Confirmación antes de cerrar sesión
  $("#logout-btn")?.addEventListener("click", () => {
    const agentName = state.agent?.name || "Agente";
    openModal(`
      <div>
        <span class="modal-easter-tag">CONTROL DE ACCESO · AVT</span>
        <h3 style="margin-bottom: 0.5rem;">¿Cerrar sesión de ${agentName}?</h3>
        <p class="muted">
          Tu avance en la Trivia, el checklist y tus secretos ya están guardados. ¿Seguro que quieres salir de tu perfil?
        </p>
        <div class="confirm-modal-actions">
          <button type="button" class="btn-secondary" onclick="closeAppModal()">Quedarme en sesión</button>
          <button type="button" class="btn-danger" onclick="executeSignOut()">Sí, cerrar sesión</button>
        </div>
      </div>
    `);
  });

  // Al tocar la foto de perfil: muestra el retrato ampliado + acceso a la Bóveda
  $("#variant-icon-btn")?.addEventListener("click", () => {
    if (!state.agent) return;
    const key = state.agent.key;
    const unlockedCount = getAgentSecrets(key).length;
    const pts = Math.max(state.shared.scores?.[key] || 0, getSolvedTriviaList(key).length);

    openModal(`
      <div class="portrait-lightbox">
        <span class="modal-easter-tag">CREDENCIAL OFICIAL · AGENTE AVT</span>
        <img src="assets/${key}.jpg" alt="${state.agent.name}" onerror="this.style.display='none'">
        <h3>${state.agent.name}</h3>
        <p style="margin-bottom: 0.9rem;">${state.agent.role}</p>
        <div style="display:flex; flex-wrap:wrap; justify-content:center; gap:0.5rem; margin-bottom:1rem;">
          <span class="caidos-stat-pill">🎯 Trivia: <strong>${pts} pts</strong></span>
          <span class="caidos-stat-pill">🔍 Secretos: <strong>${unlockedCount} / 6</strong></span>
        </div>
        <button type="button" class="btn-primary" onclick="openMySecretsVault(false)">
          🔐 Abrir mi bóveda (${unlockedCount}/6)
        </button>
      </div>
    `);
  });

  onAuthStateChanged(auth, async (user) => {
    state.user = user || null;
    const email = (user?.email || "").toLowerCase();
    state.agent = AGENT_MAP[email] || null;

    if (user && !state.agent) {
      showToast("Este correo no está autorizado en el archivo de Andrés y Marty.");
    } else if (state.agent) {
      await mergeGuestTriviaToAgent(state.agent.key);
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
        },
        secrets: {
          andres: data.secrets?.andres || [],
          marty: data.secrets?.marty || []
        },
        solvedTrivia: {
          andres: data.solvedTrivia?.andres || [],
          marty: data.solvedTrivia?.marty || []
        }
      };
      updateScoreboardUI();
      updateAuthUI();
      renderCapsules();
    }
  });
}

// ==================== PROTOCOLOS CLASIFICADOS + PISTAS REPARADAS ====================
const SECRET_DOSSIERS = {
  p1: {
    tag: "ARCHIVO OMEGA-01 · NIVEL ROJO",
    title: "La Máscara de Latveria",
    hint: "Toca 7 veces seguidas la etiqueta del ambiente visual arriba (donde dice 'Doom', 'AVT', 'Odinforce' o 'Multiverso').",
    subtitle: "Registro interceptado antes de la incursión",
    message: "«Quienes creyeron que el rostro de un salvador garantizaba piedad cometieron el primer error. En mi mundo, la armadura no se forjó para proteger a los débiles, sino para imponer orden absoluto sobre un multiverso roto.»",
    footer: "Transmisión originada en Tierra-828 · Sello: V. von Doom"
  },
  p2: {
    tag: "MEMORIA NÚCLEO-02 · FRECUENCIA ETERNA",
    title: "«Te quiero 3000»",
    hint: "En 'Personajes', escribe en el buscador universal el número exacto con el que Tony Stark medía su amor (3000).",
    subtitle: "Grabación holográfica · Archivo Stark / Variantes Andrés & Marty",
    message: "Hay líneas temporales que cambian, héroes que caen y villanos que regresan con otros rostros, pero hay vínculos entre padre e hija que ninguna poda de la AVT puede borrar jamás.",
    footer: "Registro protegido fuera del tiempo · Sala 4 · D-7 y D-8"
  },
  p3: {
    tag: "PASE DORADO-03 · AUTORIZACIÓN MOBIUS",
    title: "Credencial Oficial de Campo: D-7 y D-8",
    hint: "Baja hasta el final de la página y toca 5 veces seguidas la frase del pie de página ('Expediente Doomsday · AVT — Preparación oficial...').",
    subtitle: "Ruta Casablanca → Turbus → Metro Stgo → Cinépolis Plaza Egaña",
    message: "Agentes Andrés & Marty: sus coordenadas del sábado 19 de diciembre de 2026 a las 13:40 hrs han sido blindadas contra eventos Nexus. Prohibido olvidar las cabritas antes del salto temporal.",
    footer: "Firmado: Mobius M. Mobius · División de Operaciones Temporales"
  },
  p4: {
    tag: "ALERTA NEXUS-04 · VARIANTE DETECTADA",
    title: "Anomalía Temporal en el Sector Casablanca",
    hint: "En 'Personajes', escribe las 3 siglas de nuestra agencia ('avt') en el buscador universal (o tecléalas en el computador).",
    subtitle: "Índice de ramificación: 6.9 · Estabilidad crítica",
    message: "Atención, variantes: se ha detectado una señal de alta energía multiversal convergiendo en la Región Metropolitana para el 19 de diciembre. Mantengan sus dispositivos cargados y sus teorías listas.",
    footer: "Monitoreo en vivo · Miss Minutes AI"
  },
  p5: {
    tag: "TRANSMISIÓN-05 · EL TRONO DEL FIN DEL TIEMPO",
    title: "Susurro desde el Árbol de las Historias",
    hint: "En la pestaña 'Misión 19D', toca 5 veces seguidas el recuadro de la Cuenta Regresiva (donde aparecen los días, horas, minutos y segundos).",
    subtitle: "Origen: Ciudadela al Final del Tiempo · Dios Loki",
    message: "«Sostengo cada rama con mis propias manos para que ustedes puedan elegir su historia. Disfruten la función juntos: incluso en el caos del multiverso, el mejor propósito siempre es compartido.»",
    footer: "Frecuencia Yggdrasil · Canal privado para Andrés & Marty"
  },
  p6: {
    tag: "EMERGENCIA-06 · TALLER DE REPARACIÓN AVT",
    title: "¡Sobrecarga en el Telar Temporal!",
    hint: "Presiona el botón del rayo (⚡) arriba 8 veces seguidas para sobrecargar los cambios de ambiente.",
    subtitle: "Aviso urgente de Ouroboros (O.B.)",
    message: "«¡Ey, ey, ey! Si siguen cambiando de ambiente tan rápido van a fundir los multiplicadores de rendimiento otra vez. Respiren, elijan su favorito y guarden energía para enfrentar a Doom.»",
    footer: "Manual Técnico AVT · Sección 4B (No tocar sin guantes)"
  }
};

function getCurrentAgentKey() {
  if (state.agent?.key) return state.agent.key;
  return "invitado";
}

function getAgentSecrets(agentKey) {
  const cloudList = state.shared?.secrets?.[agentKey] || [];
  let localList = [];
  try {
    localList = JSON.parse(localStorage.getItem(`doomsday_secrets_${agentKey}`) || "[]");
  } catch {
    localList = [];
  }
  return Array.from(new Set([...cloudList, ...localList]));
}

async function saveAgentSecret(agentKey, secretId) {
  const current = getAgentSecrets(agentKey);
  if (!current.includes(secretId)) {
    current.push(secretId);
    localStorage.setItem(`doomsday_secrets_${agentKey}`, JSON.stringify(current));
    if (agentKey === "andres" || agentKey === "marty") {
      state.shared.secrets[agentKey] = current;
      try {
        await setDoc(
          doc(db, "doomsday_app", "state"),
          { secrets: { [agentKey]: current } },
          { merge: true }
        );
      } catch {
        // Respaldo local ya guardado
      }
    }
  }
  updateVaultHeaderBadge();
  return current;
}

async function openVaultDossier(secretId) {
  const item = SECRET_DOSSIERS[secretId];
  if (!item) return;

  const agentKey = getCurrentAgentKey();
  const agentName = agentKey === "marty" ? "Marty" : agentKey === "andres" ? "Andrés" : "Agente Invitado";
  const unlocked = await saveAgentSecret(agentKey, secretId);

  openModal(`
    <div class="vault-dossier">
      <span class="vault-tag">${item.tag}</span>
      <h3>${item.title}</h3>
      <div class="vault-sub">${item.subtitle}</div>
      <div class="vault-body">${item.message}</div>
      <div class="vault-footer">${item.footer}</div>
      <div style="display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:0.6rem; margin-top:0.8rem;">
        <span class="vault-progress-pill">🔍 Perfil ${agentName}: ${unlocked.length} / 6 descubiertos</span>
        <button type="button" class="btn-mini" onclick="openMySecretsVault(false)">Ver mi bóveda (${unlocked.length}/6)</button>
      </div>
    </div>
  `);
}

window.openMySecretsVault = function (showHints = false) {
  const agentKey = getCurrentAgentKey();
  const agentName = agentKey === "marty" ? "Marty" : agentKey === "andres" ? "Andrés" : "Agente Invitado";
  const unlocked = getAgentSecrets(agentKey);
  const allKeys = Object.keys(SECRET_DOSSIERS);

  const listHtml = allKeys
    .map((key, idx) => {
      const found = unlocked.includes(key);
      const d = SECRET_DOSSIERS[key];
      if (found) {
        return `
          <div class="vault-list-item">
            <h4>✅ Archivo #0${idx + 1}: ${d.title}</h4>
            <p>${d.message}</p>
          </div>
        `;
      }
      return `
        <div class="vault-list-item locked">
          <h4>🔒 Archivo Clasificado #0${idx + 1}</h4>
          <p>${
            showHints
              ? `<strong>💡 Pista AVT:</strong> ${d.hint}`
              : `Aún no descubierto por ${agentName}. Toca el botón de pistas abajo si necesitas ayuda.`
          }</p>
        </div>
      `;
    })
    .join("");

  const hintsBtnHtml =
    unlocked.length < allKeys.length
      ? `<button type="button" class="btn-secondary" style="margin-top: 0.85rem; width: 100%;" onclick="openMySecretsVault(${!showHints})">
          ${showHints ? "🙈 Ocultar pistas" : "💡 Ver pistas de los secretos faltantes"}
        </button>`
      : "";

  openModal(`
    <div class="vault-dossier">
      <span class="vault-tag">BÓVEDA PERSONAL DE VARIANTE</span>
      <h3>Expedientes Secretos de ${agentName}</h3>
      <div class="vault-sub">Progreso personal: ${unlocked.length} de 6 archivos desbloqueados</div>
      <div class="vault-list">${listHtml}</div>
      ${hintsBtnHtml}
    </div>
  `);
};

function initSecretProtocols() {
  // PROTOCOLO 01: 7 toques en #env-badge
  let p1Count = 0;
  let p1Timer = null;
  $("#env-badge")?.addEventListener("click", () => {
    p1Count++;
    clearTimeout(p1Timer);
    p1Timer = setTimeout(() => { p1Count = 0; }, 3500);
    if (p1Count >= 7) {
      p1Count = 0;
      openVaultDossier("p1");
    }
  });

  // PROTOCOLO 03: 5 toques en el pie de página
  let p3Count = 0;
  let p3Timer = null;
  $(".site-footer")?.addEventListener("click", () => {
    p3Count++;
    clearTimeout(p3Timer);
    p3Timer = setTimeout(() => { p3Count = 0; }, 3000);
    if (p3Count >= 5) {
      p3Count = 0;
      openVaultDossier("p3");
    }
  });

  // PROTOCOLO 04: Teclear "avt" en teclado físico
  let keyBuffer = "";
  document.addEventListener("keydown", (e) => {
    const tag = (e.target && e.target.tagName) || "";
    if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
    if (e.key && e.key.length === 1) {
      keyBuffer = (keyBuffer + e.key.toLowerCase()).slice(-6);
      if (keyBuffer.endsWith("avt")) {
        keyBuffer = "";
        openVaultDossier("p4");
      }
    }
  });

  // PROTOCOLO 05: 5 toques en la tarjeta de Cuenta Regresiva (.hero-card)
  let p5Count = 0;
  let p5Timer = null;
  const heroCard = $("#tab-inicio .hero-card");
  heroCard?.addEventListener("click", (e) => {
    if (e.target.closest("button, a, input")) return;
    p5Count++;
    clearTimeout(p5Timer);
    p5Timer = setTimeout(() => { p5Count = 0; }, 3000);
    if (p5Count >= 5) {
      p5Count = 0;
      openVaultDossier("p5");
    }
  });

  // PROTOCOLO 06: 8 toques en el botón del rayo (#theme-toggle-btn)
  let p6Count = 0;
  let p6Timer = null;
  $("#theme-toggle-btn")?.addEventListener("click", () => {
    p6Count++;
    clearTimeout(p6Timer);
    p6Timer = setTimeout(() => { p6Count = 0; }, 6500);
    if (p6Count >= 8) {
      p6Count = 0;
      openVaultDossier("p6");
    }
  });
}

// ==================== POPUP DE RETRATOS (LIGHTBOX) ====================
function initPortraitLightbox() {
  document.addEventListener("click", (e) => {
    const frame = e.target.closest(".portrait-frame");
    if (!frame || frame.classList.contains("is-fallback")) return;

    const img = frame.querySelector("img");
    if (!img || !img.src) return;

    const card = frame.closest(".caido-card, .info-card");
    const title = card?.querySelector("h3, h4")?.textContent?.trim() || img.alt || "Archivo Visual AVT";
    const sub = card?.querySelector(".caido-alias, .card-badge")?.textContent?.trim() || "Registro Multiversal";

    openModal(`
      <div class="portrait-lightbox">
        <span class="modal-easter-tag">ARCHIVO VISUAL · AVT</span>
        <img src="${img.src}" alt="${title}">
        <h3>${title}</h3>
        <p>${sub}</p>
      </div>
    `);
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeModal();
  });
}

// ==================== ARRANQUE ====================
document.addEventListener("DOMContentLoaded", () => {
  initAppearance();
  initNavigation();
  updateCountdownAndShield();
  setInterval(updateCountdownAndShield, 1000);
  initEasterEggs();
  initSecretProtocols();
  initPortraitLightbox();
  initExpedientes();
  initPersonajesUnified();
  initTrivia();
  initPredictionsToggle();
  initNotesFeed();
  initCapsule();
  initAuthAndSync();
});
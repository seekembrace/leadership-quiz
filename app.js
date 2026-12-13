import {
  INTRO_TEXT,
  SCALE_LEGEND,
  SCALE_TINY,
  STYLES,
  PART6_UNLOCK_CODE,
  RANK_OPTIONS,
  CRUNCH_OPTIONS,
  CRUNCH_LINES,
  computeProfile,
  findCeoMatch,
} from "./data.js";

const STORAGE_KEY = "leadership_quiz_v3";

function createInitialState() {
  return {
    currentView: 1, // 1..6 for quiz parts, "results" for final screen
    unlockedParts: [1],
    demoUnlock: false,
    ceoPool: "global",
    answers: {}, // { t1: 4, t2: 5, ... }
    rankOrder: [], // ordered style IDs (most -> least)
    q2Crunch: null,
  };
}

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return createInitialState();
    const parsed = JSON.parse(raw);
    return {
      ...createInitialState(),
      ...parsed,
      rankOrder: Array.isArray(parsed.rankOrder) ? parsed.rankOrder : [],
    };
  } catch {
    return createInitialState();
  }
}

let state = loadState();
let gateError = "";
let copyFeedbackTimer = null;

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota errors in restricted private browsers
  }
}

function getUnlockCodeForPart(partNum) {
  if (partNum === 1) return null;
  if (partNum >= 2 && partNum <= 5) return STYLES[partNum - 1].unlockCode;
  if (partNum === 6) return PART6_UNLOCK_CODE;
  return null;
}

function isPartUnlocked(partNum) {
  if (state.demoUnlock) return true;
  return state.unlockedParts.includes(partNum);
}

// Sequential unlock invariant: unlocking Part N also unlocks Parts 1..N
function unlockPart(partNum) {
  for (let p = 1; p <= partNum; p += 1) {
    if (!state.unlockedParts.includes(p)) {
      state.unlockedParts.push(p);
    }
  }
}

function isPartComplete(partNum) {
  if (partNum >= 1 && partNum <= 5) {
    const style = STYLES[partNum - 1];
    return style.questions.every((q) => typeof state.answers[q.id] === "number");
  }
  if (partNum === 6) {
    return state.rankOrder.length === 5 && Boolean(state.q2Crunch);
  }
  return false;
}

function allQuizPartsComplete() {
  return [1, 2, 3, 4, 5, 6].every(isPartComplete);
}

function navigateTo(nextView) {
  const changed = state.currentView !== nextView;
  state.currentView = nextView;
  gateError = "";
  saveState();
  render();
  if (changed) {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
}

function handleUrlParams() {
  const params = new URLSearchParams(window.location.search);
  const partParam = Number(params.get("part"));
  const codeParam = (params.get("code") || "").trim().toUpperCase();
  const presenterParam = params.get("presenter");

  if (partParam >= 1 && partParam <= 6) {
    const expected = getUnlockCodeForPart(partParam);
    if (!expected || codeParam === expected) {
      unlockPart(partParam);
      state.currentView = partParam;
      saveState();
    }
  }

  if (presenterParam === "1") {
    setTimeout(openPresenterModal, 50);
  }

  if (params.has("part") || params.has("code") || params.has("presenter")) {
    window.history.replaceState({}, document.title, window.location.pathname);
  }
}

// ---------- SVG Charts ----------
function renderRadarSvg(rows) {
  const byOrder = STYLES.map((s) => rows.find((r) => r.style.id === s.id));
  const cx = 170;
  const cy = 128;
  const maxR = 76;
  const angles = byOrder.map((_, idx) => (-90 + idx * 72) * (Math.PI / 180));

  const ringPolygons = [2, 4, 6, 8, 10]
    .map((val) => {
      const r = (val / 10) * maxR;
      const pts = angles.map((a) => `${cx + r * Math.cos(a)},${cy + r * Math.sin(a)}`).join(" ");
      return `<polygon points="${pts}" fill="none" stroke="#e2ddd2" stroke-width="1" />`;
    })
    .join("");

  const axes = angles
    .map(
      (a) =>
        `<line x1="${cx}" y1="${cy}" x2="${cx + maxR * Math.cos(a)}" y2="${cy + maxR * Math.sin(a)}" stroke="#e2ddd2" stroke-width="1" />`
    )
    .join("");

  const dataPts = byOrder
    .map((row, idx) => {
      const r = (row.raw / 10) * maxR;
      return `${cx + r * Math.cos(angles[idx])},${cy + r * Math.sin(angles[idx])}`;
    })
    .join(" ");

  const dots = byOrder
    .map((row, idx) => {
      const r = (row.raw / 10) * maxR;
      const x = cx + r * Math.cos(angles[idx]);
      const y = cy + r * Math.sin(angles[idx]);
      return `<circle cx="${x}" cy="${y}" r="4" fill="#1d4ed8" />`;
    })
    .join("");

  const labels = byOrder
    .map((row, idx) => {
      const cos = Math.cos(angles[idx]);
      const sin = Math.sin(angles[idx]);
      const lr = maxR + 18;
      const x = cx + lr * cos;
      const y = cy + lr * sin + (idx === 0 ? -4 : sin > 0.5 ? 10 : 4);
      const anchor = Math.abs(cos) < 0.2 ? "middle" : cos > 0 ? "start" : "end";
      return `<text x="${x.toFixed(1)}" y="${y.toFixed(1)}" text-anchor="${anchor}" font-size="10.5" font-weight="700" fill="#32363f">${row.style.shortName}</text>`;
    })
    .join("");

  return `
    <svg viewBox="0 0 340 256" width="100%" aria-label="5-Style Radar Chart">
      ${ringPolygons}
      ${axes}
      <polygon points="${dataPts}" fill="rgba(29, 78, 216, 0.2)" stroke="#1d4ed8" stroke-width="2.2" />
      ${dots}
      ${labels}
    </svg>
  `;
}

function renderVennStyleLabel(name, x, baseY) {
  if (name === "Laissez-Faire") {
    return `<text x="${x}" y="${baseY - 2}" text-anchor="middle" font-size="9.5" font-weight="700" fill="#181a1f"><tspan x="${x}" dy="0">Laissez-</tspan><tspan x="${x}" dy="11">Faire</tspan></text>`;
  }
  if (name === "Transformational") {
    return `<text x="${x}" y="${baseY - 2}" text-anchor="middle" font-size="9.2" font-weight="700" fill="#181a1f"><tspan x="${x}" dy="0">Transform-</tspan><tspan x="${x}" dy="11">ational</tspan></text>`;
  }
  return `<text x="${x}" y="${baseY + 4}" text-anchor="middle" font-size="10" font-weight="700" fill="#181a1f">${name}</text>`;
}

function renderVennSvg(dominantName, supportingName) {
  return `
    <svg viewBox="0 0 300 144" width="100%" aria-label="Dominant and Supporting Venn Overlap">
      <circle cx="104" cy="72" r="62" fill="rgba(15, 118, 110, 0.18)" stroke="#0f766e" stroke-width="2" />
      <circle cx="196" cy="72" r="62" fill="rgba(29, 78, 216, 0.18)" stroke="#1d4ed8" stroke-width="2" />
      <text x="86" y="61" text-anchor="middle" font-size="8.5" font-weight="700" fill="#0f766e">DOMINANT</text>
      ${renderVennStyleLabel(dominantName, 86, 74)}
      <text x="214" y="61" text-anchor="middle" font-size="8.5" font-weight="700" fill="#1d4ed8">SUPPORTING</text>
      ${renderVennStyleLabel(supportingName, 214, 74)}
      <text x="150" y="75" text-anchor="middle" font-size="10" font-weight="800" fill="#181a1f">YOU</text>
    </svg>
  `;
}

// ---------- Plain-Text Share Card & Clipboard ----------
function buildProfileShareText() {
  const res = computeProfile(state.answers, state.rankOrder);
  const ceoMatch = findCeoMatch(
    res.dominant.style.id,
    res.supporting.style.id,
    res.notThis.style.id,
    state.ceoPool
  );
  const topRankOpt = RANK_OPTIONS.find((r) => r.styleId === state.rankOrder[0]);
  const crunchStyle = STYLES.find((s) => s.id === state.q2Crunch);
  const poolLabel = state.ceoPool === "indian" ? "Indian" : "Global";

  return [
    "My Leadership Profile",
    `Archetype: ${res.synergy.archetype} (${res.dominant.style.name} + ${res.supporting.style.name})`,
    `Profile Shape: ${res.spreadProfile.label}`,
    `Dominant: ${res.dominant.style.name}`,
    `Supporting: ${res.supporting.style.name}`,
    `Not This: ${res.notThis.style.name}`,
    `Crunch Instinct: ${crunchStyle ? crunchStyle.name : "N/A"}`,
    `Top Ranked Principle: ${topRankOpt ? topRankOpt.label : "N/A"}`,
    `CEO Match (${poolLabel}): ${ceoMatch.ceo.name} (${ceoMatch.badge})`,
  ].join("\n");
}

function copyTextWithFallback(text) {
  if (navigator.clipboard && window.isSecureContext) {
    return navigator.clipboard.writeText(text).catch(() => legacyCopy(text));
  }
  return Promise.resolve(legacyCopy(text));
}

function legacyCopy(text) {
  const ta = document.createElement("textarea");
  ta.value = text;
  ta.setAttribute("readonly", "");
  ta.style.position = "fixed";
  ta.style.opacity = "0";
  document.body.appendChild(ta);
  ta.select();
  document.execCommand("copy");
  document.body.removeChild(ta);
}

// ---------- Rendering ----------
const mainEl = document.getElementById("appMain");
const progressMetaEl = document.getElementById("progressMeta");
const progressFillEl = document.getElementById("progressFill");

function renderStepper() {
  const chips = [1, 2, 3, 4, 5, 6]
    .map((num) => {
      const unlocked = isPartUnlocked(num);
      const done = isPartComplete(num);
      const active = state.currentView === num;
      const cls = [
        "step-chip",
        active ? "active" : "",
        done ? "done" : "",
        !unlocked ? "locked" : "",
      ]
        .filter(Boolean)
        .join(" ");
      const icon = !unlocked ? "🔒" : done ? "✓" : `${num}`;
      const label = `Part ${num}`;
      return `<button type="button" class="${cls}" data-nav-part="${num}" ${!unlocked ? "disabled" : ""}><span>${icon}</span><span>${label}</span></button>`;
    })
    .join("");

  return `<nav class="part-stepper" aria-label="Quiz parts">${chips}</nav>`;
}

function renderStylePart(partNum) {
  const style = STYLES[partNum - 1];
  const complete = isPartComplete(partNum);
  const nextPart = partNum + 1;
  const nextUnlocked = isPartUnlocked(nextPart);

  const questionsHtml = style.questions
    .map((q, i) => {
      const selectedVal = state.answers[q.id];
      const buttons = [1, 2, 3, 4, 5]
        .map(
          (val) => `
          <button type="button" class="likert-btn ${selectedVal === val ? "selected" : ""}"
                  data-q="${q.id}" data-val="${val}" aria-pressed="${selectedVal === val}">
            <span>${val}</span>
            <span class="tiny-label">${SCALE_TINY[val - 1]}</span>
          </button>`
        )
        .join("");

      return `
        <div class="question-card">
          <p class="question-prompt">${i + 1}. ${q.prompt}<span class="req-star">*</span></p>
          <div class="likert-row">${buttons}</div>
        </div>
      `;
    })
    .join("");

  let footerGateHtml = "";
  if (nextUnlocked) {
    footerGateHtml = `
      <div class="nav-actions">
        ${partNum > 1 ? `<button type="button" class="btn btn-secondary" data-go="${partNum - 1}">← Back</button>` : `<span></span>`}
        <button type="button" class="btn btn-primary" data-go="${nextPart}" ${!complete ? "disabled" : ""}>
          Continue to Part ${nextPart} →
        </button>
      </div>
      ${!complete ? `<p class="small-note">Answer both questions above to continue.</p>` : ""}
    `;
  } else {
    footerGateHtml = `
      <div class="gate-box">
        ${complete ? `<div class="saved-badge">✓ Part ${partNum} saved automatically on your device</div>` : ""}
        <div class="gate-title">Wait for the next case study</div>
        <p class="gate-sub">
          ${complete
            ? `Keep this tab open. When the presenter reveals the Part ${nextPart} slide code, enter it below (or scan the next QR code).`
            : `Answer both questions above, then wait for the presenter's Part ${nextPart} unlock code.`}
        </p>
        <div class="unlock-row">
          <input type="text" id="unlockCodeInput" class="code-input" placeholder="Enter 1-word slide code" autocomplete="off" />
          <button type="button" class="btn btn-primary" id="btnUnlockNext" data-target-part="${nextPart}" ${!complete ? "disabled" : ""}>
            Unlock Part ${nextPart}
          </button>
        </div>
        ${gateError ? `<div class="error-msg">${gateError}</div>` : ""}
      </div>
      ${partNum > 1 ? `<div class="nav-actions"><button type="button" class="btn btn-secondary" data-go="${partNum - 1}">← Back to Part ${partNum - 1}</button></div>` : ""}
    `;
  }

  return `
    <h1>What kind of leader do you want to become?</h1>
    ${partNum === 1 ? `<div class="intro-box">${INTRO_TEXT}</div>` : ""}
    ${renderStepper()}
    <div class="style-header">
      <h2>${partNum}. ${style.name}</h2>
      <span class="style-badge">Case Study ${partNum}</span>
    </div>
    <p class="case-cue">${style.caseCue}</p>
    <div class="scale-legend">${SCALE_LEGEND}</div>
    ${questionsHtml}
    ${footerGateHtml}
  `;
}

function renderPart6() {
  const missingParts = [1, 2, 3, 4, 5].filter((p) => !isPartComplete(p));
  const ready = isPartComplete(6) && missingParts.length === 0;

  const rankButtons = RANK_OPTIONS.map((opt) => {
    const rankIdx = state.rankOrder.indexOf(opt.styleId);
    const ranked = rankIdx !== -1;
    return `
      <button type="button" class="choice-btn ${ranked ? "selected" : ""}" data-rank-style="${opt.styleId}">
        <span class="rank-num">${ranked ? rankIdx + 1 : ""}</span>
        <span>${opt.label}</span>
      </button>`;
  }).join("");

  const crunchButtons = CRUNCH_OPTIONS.map((opt) => {
    const selected = state.q2Crunch === opt.styleId;
    return `
      <button type="button" class="choice-btn ${selected ? "selected" : ""}" data-crunch-style="${opt.styleId}">
        <span class="choice-radio"></span>
        <span>${opt.label}</span>
      </button>`;
  }).join("");

  const missingAlert =
    missingParts.length > 0
      ? `<div class="pressure-callout shift">
           <strong>Almost ready:</strong> You still need to complete
           ${missingParts.map((p) => `<button type="button" class="link-btn" data-force-part="${p}">Part ${p}</button>`).join(", ")}
           before viewing your Leadership Report.
         </div>`
      : "";

  return `
    <h1>What kind of leader do you want to become?</h1>
    ${renderStepper()}
    <div class="style-header">
      <h2>6. Priorities &amp; Crunch Move</h2>
      <span class="style-badge">Final Part</span>
    </div>
    ${missingAlert}
    <div class="question-card">
      <p class="question-prompt">Q1. Tap all 5 in order, from what matters most to you as a leader to what matters least.<span class="req-star">*</span></p>
      <div class="rank-header-row">
        <span class="small-note">${state.rankOrder.length}/5 ranked</span>
        <button type="button" class="link-btn" id="btnClearOrder" ${state.rankOrder.length === 0 ? "disabled" : ""}>Clear order</button>
      </div>
      <div class="choice-list">${rankButtons}</div>
    </div>
    <div class="question-card">
      <p class="question-prompt">Q2. A team assignment you are leading is due in 48 hours and two sections are far behind. What is your first move?<span class="req-star">*</span></p>
      <div class="choice-list">${crunchButtons}</div>
    </div>
    <button type="button" class="btn btn-accent" id="btnShowResults" ${!ready ? "disabled" : ""}>
      Reveal My Leadership Report →
    </button>
    <div class="nav-actions">
      <button type="button" class="btn btn-secondary" data-go="5">← Back to Part 5</button>
    </div>
  `;
}

function renderResults() {
  const res = computeProfile(state.answers, state.rankOrder);
  const ceoMatch = findCeoMatch(
    res.dominant.style.id,
    res.supporting.style.id,
    res.notThis.style.id,
    state.ceoPool
  );

  const crunchStyle = STYLES.find((s) => s.id === state.q2Crunch);
  const crunchMatches = crunchStyle && crunchStyle.id === res.dominant.style.id;
  const crunchLine = CRUNCH_LINES[state.q2Crunch] || "";

  const crunchCalloutHtml = crunchStyle
    ? `<div class="pressure-callout ${crunchMatches ? "" : "shift"}">
         ${
           crunchMatches
             ? `<strong>Crunch Instinct Matches Your Lead Style (${crunchStyle.name}):</strong> When a deadline tightens, your gut move aligns cleanly with your Dominant style.`
             : `<strong>Crunch Gear Shift (${res.dominant.style.name} → ${crunchStyle.name}):</strong> With 48 hours left, your first instinct shifts to <strong>${crunchStyle.name}</strong> rather than your Dominant <strong>${res.dominant.style.name}</strong>.`
         }
         <p>${crunchLine}</p>
       </div>`
    : "";

  return `
    <div class="venn-banner">
      <div class="venn-kicker">Your Leadership Profile</div>
      <div class="venn-headline">${res.dominant.style.name} + ${res.supporting.style.name}</div>
      <div class="venn-archetype">Archetype: ${res.synergy.archetype}</div>
      <div class="triple-pills">
        <div class="result-pill"><div class="lbl">Dominant</div><div class="val">${res.dominant.style.name}</div></div>
        <div class="result-pill"><div class="lbl">Supporting</div><div class="val">${res.supporting.style.name}</div></div>
        <div class="result-pill"><div class="lbl">Not This</div><div class="val">${res.notThis.style.name}</div></div>
      </div>
      <div class="spread-badge">
        <strong>Profile Shape: ${res.spreadProfile.label}</strong> — ${res.spreadProfile.description}
      </div>
    </div>

    <div class="charts-grid">
      <div class="panel">
        <h3>5-Style Spectrum</h3>
        ${renderRadarSvg(res.rows)}
      </div>
      <div class="panel">
        <h3>Your Venn Overlap</h3>
        ${renderVennSvg(res.dominant.style.name, res.supporting.style.name)}
        <div class="ceo-toggle" role="group" aria-label="CEO match set">
          <button type="button" class="${state.ceoPool === "global" ? "active" : ""}" data-ceo-pool="global">Global CEOs</button>
          <button type="button" class="${state.ceoPool === "indian" ? "active" : ""}" data-ceo-pool="indian">Indian CEOs</button>
        </div>
        <div class="ceo-badge">${ceoMatch.badge}</div>
        <p class="small-note" style="margin:0;color:#181a1f;">
          <strong>${ceoMatch.ceo.name}</strong> — ${ceoMatch.ceo.company}.<br/>
          ${ceoMatch.ceo.summary}
        </p>
        ${ceoMatch.contrastNote ? `<p class="ceo-contrast">${ceoMatch.contrastNote}</p>` : ""}
        <p class="ceo-caution">${ceoMatch.ceo.cautionEdge}</p>
      </div>
    </div>

    <div class="synergy-panel">
      <h3>Your Leadership Edge &amp; Watch-Out</h3>
      <p><strong>${res.synergy.archetype} — Edge:</strong> ${res.synergy.edge}</p>
      <p><strong>Watch-Out:</strong> ${res.synergy.tension}</p>
    </div>

    ${crunchCalloutHtml}

    <div class="blindspot-card">
      <h3>Blind Spot: ${res.notThis.style.name}</h3>
      <p><strong>What gets missed:</strong> ${res.notThis.style.blindSpotCost}</p>
      <p><strong>One thing to try:</strong> ${res.notThis.style.borrowHabit}</p>
    </div>

    <p class="reflection-note">A reflection exercise, not a validated assessment.</p>

    <div class="nav-actions">
      <button type="button" class="btn btn-secondary" data-go="6">← Edit Part 6</button>
      <div class="results-btn-group">
        <button type="button" class="btn btn-secondary" id="btnCopyProfile">Copy My Profile</button>
        <button type="button" class="btn btn-primary" onclick="window.print()">Save / Print Summary</button>
      </div>
    </div>
  `;
}

function render() {
  if (state.currentView === "results") {
    progressMetaEl.textContent = "Your Leadership Report";
    progressFillEl.style.width = "100%";
    mainEl.innerHTML = renderResults();
  } else {
    const part = Number(state.currentView);
    progressMetaEl.textContent = `Part ${part} of 6`;
    progressFillEl.style.width = `${(part / 6) * 100}%`;
    mainEl.innerHTML = part <= 5 ? renderStylePart(part) : renderPart6();
  }
}

// ---------- Event Delegation ----------
mainEl.addEventListener("click", (e) => {
  const likertBtn = e.target.closest("[data-q]");
  if (likertBtn) {
    state.answers[likertBtn.dataset.q] = Number(likertBtn.dataset.val);
    gateError = "";
    saveState();
    render();
    return;
  }

  const rankBtn = e.target.closest("[data-rank-style]");
  if (rankBtn) {
    const id = rankBtn.dataset.rankStyle;
    if (state.rankOrder.includes(id)) {
      state.rankOrder = state.rankOrder.filter((item) => item !== id);
    } else {
      state.rankOrder = [...state.rankOrder, id];
    }
    saveState();
    render();
    return;
  }

  if (e.target.id === "btnClearOrder") {
    state.rankOrder = [];
    saveState();
    render();
    return;
  }

  const crunchBtn = e.target.closest("[data-crunch-style]");
  if (crunchBtn) {
    state.q2Crunch = crunchBtn.dataset.crunchStyle;
    saveState();
    render();
    return;
  }

  const navBtn = e.target.closest("[data-nav-part]");
  if (navBtn) {
    const target = Number(navBtn.dataset.navPart);
    if (isPartUnlocked(target)) {
      navigateTo(target);
    }
    return;
  }

  const goBtn = e.target.closest("[data-go]");
  if (goBtn) {
    navigateTo(Number(goBtn.dataset.go));
    return;
  }

  const forceBtn = e.target.closest("[data-force-part]");
  if (forceBtn) {
    const p = Number(forceBtn.dataset.forcePart);
    unlockPart(p);
    navigateTo(p);
    return;
  }

  if (e.target.id === "btnUnlockNext") {
    const targetPart = Number(e.target.dataset.targetPart);
    const input = document.getElementById("unlockCodeInput");
    const entered = (input?.value || "").trim().toUpperCase();
    const expected = getUnlockCodeForPart(targetPart);
    if (entered === expected) {
      unlockPart(targetPart);
      navigateTo(targetPart);
    } else {
      gateError = `Code didn't match. Wait for the presenter's Part ${targetPart} slide code.`;
      render();
    }
    return;
  }

  if (e.target.id === "btnShowResults" && allQuizPartsComplete()) {
    navigateTo("results");
    return;
  }

  if (e.target.id === "btnCopyProfile") {
    const btn = e.target;
    const payload = buildProfileShareText();
    copyTextWithFallback(payload).then(() => {
      btn.textContent = "✓ Copied!";
      clearTimeout(copyFeedbackTimer);
      copyFeedbackTimer = setTimeout(() => {
        const currentBtn = document.getElementById("btnCopyProfile");
        if (currentBtn) currentBtn.textContent = "Copy My Profile";
      }, 2000);
    });
    return;
  }

  const poolBtn = e.target.closest("[data-ceo-pool]");
  if (poolBtn) {
    state.ceoPool = poolBtn.dataset.ceoPool;
    saveState();
    render();
  }
});

// Support pressing Enter inside the unlock input
mainEl.addEventListener("keydown", (e) => {
  if (e.key === "Enter" && e.target.id === "unlockCodeInput") {
    document.getElementById("btnUnlockNext")?.click();
  }
});

// ---------- Footer & Hidden Presenter Trigger ----------
document.getElementById("btnReset").addEventListener("click", () => {
  if (confirm("Clear your saved answers and restart from Part 1?")) {
    state = createInitialState();
    gateError = "";
    saveState();
    render();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
});

const presenterModal = document.getElementById("presenterModal");
const toggleDemoUnlock = document.getElementById("toggleDemoUnlock");
const presenterLinksList = document.getElementById("presenterLinksList");
const brandPill = document.querySelector(".brand-pill");

let brandTapTimestamps = [];
brandPill.addEventListener("click", () => {
  const now = Date.now();
  brandTapTimestamps = brandTapTimestamps.filter((t) => now - t <= 3000);
  brandTapTimestamps.push(now);
  if (brandTapTimestamps.length >= 5) {
    brandTapTimestamps = [];
    openPresenterModal();
  }
});

function openPresenterModal() {
  toggleDemoUnlock.checked = state.demoUnlock;
  const baseUrl = `${window.location.origin}${window.location.pathname}`;
  const items = [
    { label: "Part 1 (Transformational)", code: "OPEN", url: `${baseUrl}?part=1` },
    { label: "Part 2 (Autocratic)", code: STYLES[1].unlockCode, url: `${baseUrl}?part=2&code=${STYLES[1].unlockCode}` },
    { label: "Part 3 (Democratic)", code: STYLES[2].unlockCode, url: `${baseUrl}?part=3&code=${STYLES[2].unlockCode}` },
    { label: "Part 4 (Transactional)", code: STYLES[3].unlockCode, url: `${baseUrl}?part=4&code=${STYLES[3].unlockCode}` },
    { label: "Part 5 (Laissez-Faire)", code: STYLES[4].unlockCode, url: `${baseUrl}?part=5&code=${STYLES[4].unlockCode}` },
    { label: "Part 6 (Priorities & Crunch)", code: PART6_UNLOCK_CODE, url: `${baseUrl}?part=6&code=${PART6_UNLOCK_CODE}` },
  ];

  presenterLinksList.innerHTML = items
    .map(
      (item) => `
      <div class="link-item">
        <div>
          <strong>${item.label}</strong><br/>
          <span>Slide Code: <code>${item.code}</code></span>
        </div>
        <button type="button" class="btn btn-secondary" data-copy-url="${item.url}">Copy QR URL</button>
      </div>`
    )
    .join("");

  presenterModal.classList.remove("hidden");
}

document.getElementById("btnClosePresenter").addEventListener("click", () => {
  presenterModal.classList.add("hidden");
});

presenterModal.addEventListener("click", (e) => {
  if (e.target === presenterModal) presenterModal.classList.add("hidden");
  const copyBtn = e.target.closest("[data-copy-url]");
  if (copyBtn) {
    navigator.clipboard?.writeText(copyBtn.dataset.copyUrl);
    copyBtn.textContent = "Copied!";
    setTimeout(() => (copyBtn.textContent = "Copy QR URL"), 1200);
  }
});

toggleDemoUnlock.addEventListener("change", (e) => {
  state.demoUnlock = e.target.checked;
  saveState();
  render();
});

handleUrlParams();
render();

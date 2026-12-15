import {
  validRating,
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
} from "./data.js?v=audience-2";

const STORAGE_KEY = "leadership_compass_v4";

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
  const fresh = createInitialState();
  try {
    const parsed = JSON.parse(localStorage.getItem(STORAGE_KEY));
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) return fresh;
    const ids = STYLES.map(s => s.id);
    const answers = Object.fromEntries(STYLES.flatMap(s => s.questions)
      .filter(q => validRating(parsed.answers?.[q.id])).map(q => [q.id, parsed.answers[q.id]]));
    const rankOrder = Array.isArray(parsed.rankOrder) ? [...new Set(parsed.rankOrder.filter(id => ids.includes(id)))] : [];
    const unlocked = Array.isArray(parsed.unlockedParts) ? parsed.unlockedParts.filter(p => Number.isInteger(p) && p >= 1 && p <= 6) : [1];
    const unlockedParts = Array.from({length: Math.max(1, ...unlocked)}, (_, i) => i + 1);
    const q2Crunch = ids.includes(parsed.q2Crunch) ? parsed.q2Crunch : null;
    const complete = Object.keys(answers).length === 10 && rankOrder.length === 5 && q2Crunch;
    const demoUnlock = parsed.demoUnlock === true;
    let currentView = parsed.currentView;
    if (currentView === "results" ? !complete : !Number.isInteger(currentView) || currentView < 1 || currentView > 6 || (!demoUnlock && !unlockedParts.includes(currentView))) currentView = 1;
    return { ...fresh, answers, rankOrder, unlockedParts, q2Crunch, currentView, demoUnlock, ceoPool: parsed.ceoPool === "indian" ? "indian" : "global" };
  } catch { return fresh; }
}

let state = loadState();
let gateError = "";
let storageAvailable = true;
let modalReturnFocus = null;

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    storageAvailable = true;
    document.getElementById("saveStatus").textContent = "Answers stay in this browser · Saved automatically";
  } catch {
    storageAvailable = false;
    document.getElementById("saveStatus").textContent = "Saving is unavailable. Keep this tab open.";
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
    return style.questions.every((q) => validRating(state.answers[q.id]));
  }
  if (partNum === 6) {
    return new Set(state.rankOrder).size === 5 && STYLES.some(s => s.id === state.q2Crunch);
  }
  return false;
}

function allQuizPartsComplete() {
  return [1, 2, 3, 4, 5, 6].every(isPartComplete);
}

function navigateTo(nextView) {
  if (nextView === "results" ? !allQuizPartsComplete() : !Number.isInteger(nextView) || nextView < 1 || nextView > 6 || !isPartUnlocked(nextView)) return;
  const changed = state.currentView !== nextView;
  state.currentView = nextView;
  gateError = "";
  saveState();
  render(false);
  if (changed) {
    mainEl.querySelector("h1")?.focus({ preventScroll: true });
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
  }
}

function handleUrlParams() {
  const params = new URLSearchParams(window.location.search);
  const partParam = Number(params.get("part"));
  const codeParam = (params.get("code") || "").trim().toUpperCase();
  const presenterParam = params.get("presenter");

  if (Number.isInteger(partParam) && partParam >= 1 && partParam <= 6) {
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
    ["part", "code", "presenter"].forEach(key => params.delete(key));
    const remaining = params.toString();
    window.history.replaceState({}, document.title, window.location.pathname + (remaining ? `?${remaining}` : "") + window.location.hash);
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
    <svg viewBox="0 0 300 144" width="100%" aria-label="Your first and next preferences">
      <circle cx="104" cy="72" r="62" fill="rgba(15, 118, 110, 0.18)" stroke="#0f766e" stroke-width="2" />
      <circle cx="196" cy="72" r="62" fill="rgba(29, 78, 216, 0.18)" stroke="#1d4ed8" stroke-width="2" />
      <text x="86" y="61" text-anchor="middle" font-size="8.5" font-weight="700" fill="#0f766e">FIRST</text>
      ${renderVennStyleLabel(dominantName, 86, 74)}
      <text x="214" y="61" text-anchor="middle" font-size="8.5" font-weight="700" fill="#1d4ed8">NEXT</text>
      ${renderVennStyleLabel(supportingName, 214, 74)}
      <text x="150" y="75" text-anchor="middle" font-size="10" font-weight="800" fill="#181a1f">AIM</text>
    </svg>
  `;
}

// ---------- Plain-Text Share Card & Clipboard ----------
function tieExplanation(res) {
  if (res.allTied) return "All five approaches received the same total rating. Your final priority order determined the order shown here; there is no clear first or last preference in your ratings.";
  if (res.hasTies) return "Some approaches received the same total rating. Your final priority order decided their order; tied ratings do not indicate a stronger or weaker preference.";
  return "Each approach combines two ratings. Your highest totals appear first. Your priority order only breaks ties; the deadline choice is a separate reflection.";
}

function buildProfileShareText() {
  const res = computeProfile(state.answers, state.rankOrder);
  return ["My aspirational leadership profile", `${res.dominant.style.name} + ${res.supporting.style.name}`,
    `An approach to explore: ${res.synergy.archetype}`,
    `Least preferred in this exercise: ${res.notThis.style.name}`,
    tieExplanation(res),
    `One thing to try: ${res.notThis.style.borrowHabit}`,
    "A reflection on the leader I want to become, not a validated assessment of ability."].join("\n");
}

async function copyTextWithFallback(text) {
  if (navigator.clipboard && window.isSecureContext) {
    try { await navigator.clipboard.writeText(text); return; } catch { /* Try selection copy. */ }
  }
  const previous = document.activeElement;
  const ta = document.createElement("textarea");
  ta.value = text;
  ta.setAttribute("readonly", "");
  ta.style.cssText = "position:fixed;left:0;top:0;opacity:0";
  document.body.appendChild(ta);
  ta.select();
  try { if (!document.execCommand("copy")) throw new Error("Copy unavailable"); }
  finally { ta.remove(); previous?.focus({ preventScroll: true }); }
}

async function copyWithFeedback(button, text, label) {
  button.disabled = true;
  try { await copyTextWithFallback(text); button.textContent = "✓ Copied"; announce("Copied to clipboard."); }
  catch { button.textContent = "Try copying again"; announce("Copy was unavailable. You can save or print your profile instead."); }
  finally { button.disabled = false; setTimeout(() => { if (button.isConnected) button.textContent = label; }, 2500); }
}

function announce(message) { document.getElementById("interactionStatus").textContent = message; }

// ---------- Rendering ----------
const mainEl = document.getElementById("appMain");
const progressMetaEl = document.getElementById("progressMeta");
const progressTrackEl = document.getElementById("progressTrack");
const progressFillEl = document.getElementById("progressFill");

const STYLE_LABELS = {
  transformational: "Inspire change", autocratic: "Make the call", democratic: "Bring people in",
  transactional: "Set clear expectations", laissezFaire: "Give people room",
};

function renderAssessmentHeading(partNum) {
  if (partNum !== 1) return `<p class="eyebrow">Your future leadership · Part ${partNum} of 6</p>`;
  return `<section class="welcome-hero"><p class="eyebrow">A small pause. A fresh perspective.</p>
    <h1 tabindex="-1">What kind of leader do you want to become?</h1>
    <p class="hero-copy">Two quick choices at a time. One idea to take with you.</p>
    <div class="hero-details"><span>About 5 minutes of tapping</span><span>No right answers</span></div>
    </section>`;
}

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
      return `<button type="button" class="${cls}" data-nav-part="${num}" ${active ? 'aria-current="step"' : ""} ${!unlocked ? "disabled" : ""}><span>${icon}</span><span>${label}</span></button>`;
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
                  data-q="${q.id}" data-val="${val}" aria-label="${SCALE_TINY[val - 1]}" aria-pressed="${selectedVal === val}">
            <span>${val}</span>
            <span class="tiny-label">${SCALE_TINY[val - 1]}</span>
          </button>`
        )
        .join("");

      return `
        <fieldset class="question-card"><legend class="question-prompt">${q.prompt}</legend><div class="likert-row">${buttons}</div></fieldset>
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
        ${complete ? `<div class="saved-badge">${storageAvailable ? "✓ Part " + partNum + " saved" : "✓ Part " + partNum + " complete — keep this tab open"}</div>` : ""}
        <div class="gate-title">A moment to listen</div>
        <p class="gate-sub">
          ${complete
            ? `You’re done with this part. Listen to the next story, then enter its slide code.`
            : `Choose an answer for each statement. The next slide code will open Part ${nextPart}.`}
        </p>
        <div class="unlock-row">
          <input aria-label="Slide code for Part ${nextPart}" autocapitalize="characters" spellcheck="false" type="text" id="unlockCodeInput" class="code-input" placeholder="Enter 1-word slide code" autocomplete="off" />
          <button type="button" class="btn btn-primary" id="btnUnlockNext" data-target-part="${nextPart}" ${!complete ? "disabled" : ""}>
            Unlock Part ${nextPart}
          </button>
        </div>
        ${gateError ? `<div class="error-msg" role="alert">${gateError}</div>` : ""}
      </div>
      ${partNum > 1 ? `<div class="nav-actions"><button type="button" class="btn btn-secondary" data-go="${partNum - 1}">← Back to Part ${partNum - 1}</button></div>` : ""}
    `;
  }

  return `
    ${renderAssessmentHeading(partNum)}
    ${partNum === 1 ? `<p class="answer-guidance">${INTRO_TEXT}</p>` : ""}
    ${renderStepper()}
    <div class="style-header">
      ${partNum === 1 ? `<h2 class="part-title">${STYLE_LABELS[style.id]}</h2>` : `<h1 tabindex="-1" class="part-title">${STYLE_LABELS[style.id]}</h1>`}
      <span class="style-badge">${style.name}</span>
    </div>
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
      <button type="button" class="choice-btn ${ranked ? "selected" : ""}" data-rank-style="${opt.styleId}" aria-pressed="${ranked}" aria-label="${opt.label}${ranked ? `, priority ${rankIdx + 1}` : ", unranked"}">
        <span class="rank-num">${ranked ? rankIdx + 1 : ""}</span>
        <span>${opt.label}</span>
      </button>`;
  }).join("");

  const crunchButtons = CRUNCH_OPTIONS.map((opt) => {
    const selected = state.q2Crunch === opt.styleId;
    return `
      <button type="button" class="choice-btn ${selected ? "selected" : ""}" data-crunch-style="${opt.styleId}" aria-pressed="${selected}">
        <span class="choice-radio"></span>
        <span>${opt.label}</span>
      </button>`;
  }).join("");

  const missingAlert =
    missingParts.length > 0
      ? `<div class="pressure-callout shift">
           <strong>Almost ready:</strong> You still need to complete
           ${missingParts.map((p) => `<button type="button" class="link-btn" data-force-part="${p}">Part ${p}</button>`).join(", ")}
           before viewing your profile.
         </div>`
      : "";

  return `
    ${renderAssessmentHeading(6)}
    ${renderStepper()}
    <div class="style-header">
      <h1 tabindex="-1" class="part-title">One last team moment.</h1>
      <span class="style-badge">Final Part</span>
    </div>
    ${missingAlert}
    <div class="question-card">
      <p class="question-prompt">Tap all five, from your highest to lowest priority.<span class="req-star">*</span></p>
      <div class="rank-header-row">
        <span class="small-note">${state.rankOrder.length}/5 ranked · Tap again to undo</span>
        <button type="button" class="link-btn" id="btnClearOrder" ${state.rankOrder.length === 0 ? "disabled" : ""}>Clear order</button>
      </div>
      <div class="choice-list">${rankButtons}</div>
    </div>
    <div class="question-card">
      <p class="question-prompt">Your team has 48 hours left and is falling behind. What would you want your first move to be?<span class="req-star">*</span></p>
      <div class="choice-list">${crunchButtons}</div>
    </div>
    <button type="button" class="btn btn-accent" id="btnShowResults" ${!ready ? "disabled" : ""}>
      See my future leadership profile →
    </button>
    <div class="nav-actions">
      <button type="button" class="btn btn-secondary" data-go="5">← Back to Part 5</button>
    </div>
  `;
}

function renderResults() {
  const res = computeProfile(state.answers, state.rankOrder);
  const crunch = STYLES.find(s => s.id === state.q2Crunch);
  const ceo = findCeoMatch(res.dominant.style.id, res.supporting.style.id, res.notThis.style.id, state.ceoPool);
  const dims = res.synergy.dimensions;
  return `<p class="eyebrow">Your aspirational leadership profile</p>
    <h1 tabindex="-1">A direction to grow into.</h1>
    <p class="hero-copy">A snapshot of the leader you want to become.</p>
    <section class="venn-banner" aria-label="Your preferred combination">
      <div class="venn-kicker">${res.allTied ? "An equally rated set of approaches" : "Your preferred combination"}</div>
      <div class="venn-headline">${res.dominant.style.name} + ${res.supporting.style.name}</div>
      <p class="venn-archetype">${res.synergy.archetype}</p>
      <p class="profile-one-line">${STYLE_LABELS[res.dominant.style.id]}. ${STYLE_LABELS[res.supporting.style.id]}.</p>
    </section>
    <p class="tie-note">${tieExplanation(res)}</p>
    <section class="takeaway-card"><p class="eyebrow">Take just one thing with you</p>
      <h2>Try this with your next team.</h2><p>${res.notThis.style.borrowHabit}</p>
      <p class="small-note">${res.allTied ? "A prompt drawn from your final priority order." : `An idea to borrow from ${res.notThis.style.name}, your least preferred approach in this exercise.`} A lower preference is not a weakness.</p>
    </section>
    <div class="results-btn-group primary-actions">
      <button type="button" class="btn btn-primary" id="btnCopyProfile">Copy my takeaway</button>
      <button type="button" class="btn btn-secondary" id="btnPrint">Save / print</button>
    </div>
    <details class="explore-profile"><summary>Curious? Explore your profile</summary>
      <section class="panel"><h2>What your choices point towards</h2>
        <div class="triple-pills preference-pills">
          <div><span class="dim-label">First preference</span><strong>${res.dominant.style.name}</strong></div>
          <div><span class="dim-label">Next preference</span><strong>${res.supporting.style.name}</strong></div>
          <div><span class="dim-label">Least preferred here</span><strong>${res.notThis.style.name}</strong></div>
        </div><p>${res.spreadProfile.description}</p>
      </section>
      <div class="charts-grid"><section class="panel"><h3>Your five preferences</h3>${renderRadarSvg(res.rows)}
        <p class="small-note">Based on two ratings per approach. This chart shows preferences, not skill.</p></section>
        <section class="panel"><h3>The combination to explore</h3>${renderVennSvg(res.dominant.style.name, res.supporting.style.name)}</section></div>
      <section class="panel"><h3>Ways to explore this combination</h3><div class="dimensions-grid">
        ${[["Decisions", dims.decisions], ["Direction", dims.direction], ["Teamwork", dims.people], ["Time horizon", dims.horizon]].map(([label,value]) => `<div class="dim-item"><span class="dim-label">${label}</span><strong>${value}</strong></div>`).join("")}
        </div><p><strong>Possible benefit:</strong> ${res.synergy.edge}</p><p><strong>Something to watch:</strong> ${res.synergy.tension}</p></section>
      <section class="panel"><h3>Your chosen deadline response</h3><p>You chose: <strong>${STYLE_LABELS[crunch.id]}</strong>.</p>
        <p class="small-note">A separate scenario choice, not a prediction of how you behave under pressure. It does not change your profile order.</p></section>
      <section class="panel"><h3>A connection to the case studies</h3>
        <div class="ceo-toggle" role="group" aria-label="Case-study set">${["global", "indian"].map(pool => `<button type="button" aria-pressed="${state.ceoPool === pool}" class="${state.ceoPool === pool ? "active" : ""}" data-ceo-pool="${pool}">${pool === "global" ? "Global" : "Indian"} examples</button>`).join("")}</div>
        <p><strong>${ceo.ceo.name}</strong> · ${ceo.badge}</p><p class="small-note">An illustrative link to the approaches discussed in our presentation. It is not a personality match or an assessment of this leader.</p>
      </section>
    </details>
    <p class="reflection-note">Preferences can change. This is a reflection exercise, not a validated assessment.</p>
    <div class="nav-actions"><button type="button" class="link-btn" data-go="6">← Revisit my answers</button></div>`;
}

function render(preserve = true) {
  const previous = preserve ? document.activeElement : null;
  const attr = ["data-q", "data-rank-style", "data-crunch-style", "data-ceo-pool"].find(a => previous?.hasAttribute(a));
  const focusSelector = previous?.id ? `#${previous.id}` : attr ? `[${attr}="${previous.getAttribute(attr)}"]${attr === "data-q" ? `[data-val="${previous.dataset.val}"]` : ""}` : null;
  const draft = preserve ? document.getElementById("unlockCodeInput")?.value : undefined;
  const expanded = mainEl.querySelector("details")?.open;
  if (state.currentView === "results" && !allQuizPartsComplete()) state.currentView = 6;
  const answered = Object.values(state.answers).filter(validRating).length + (state.rankOrder.length === 5 ? 1 : 0) + (state.q2Crunch ? 1 : 0);
  const pct = Math.round(answered / 12 * 100);
  progressMetaEl.textContent = state.currentView === "results" ? "Your profile" : `Part ${state.currentView} of 6`;
  progressFillEl.style.width = `${pct}%`;
  progressTrackEl.setAttribute("aria-valuenow", String(pct));
  progressTrackEl.setAttribute("aria-valuetext", `${answered} of 12 responses complete`);
  mainEl.innerHTML = state.currentView === "results" ? renderResults() : state.currentView <= 5 ? renderStylePart(state.currentView) : renderPart6();
  mainEl.querySelectorAll("h1").forEach(h => h.tabIndex = -1);
  if (draft !== undefined && document.getElementById("unlockCodeInput")) document.getElementById("unlockCodeInput").value = draft;
  if (expanded && mainEl.querySelector("details")) mainEl.querySelector("details").open = true;
  if (focusSelector) mainEl.querySelector(focusSelector)?.focus({ preventScroll: true });
}

// ---------- Event Delegation ----------
mainEl.addEventListener("click", (e) => {
  const likertBtn = e.target.closest("[data-q]");
  if (likertBtn) {
    state.answers[likertBtn.dataset.q] = Number(likertBtn.dataset.val);
    gateError = "";
    saveState();
    render();
    announce("Answer selected.");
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
    announce(`${state.rankOrder.length} of 5 priorities ranked. Tap a selected priority to remove it.`);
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

  if (e.target.id === "btnCopyProfile") { copyWithFeedback(e.target, buildProfileShareText(), "Copy my takeaway"); return; }
  if (e.target.id === "btnPrint") { window.print(); return; }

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
    render(false);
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
        <button type="button" class="btn btn-secondary" data-link-index="${items.indexOf(item)}">Copy QR URL</button>
      </div>`
    )
    .join("");

  presenterLinksList.querySelectorAll("[data-link-index]").forEach(button => { button.dataset.copyUrl = items[Number(button.dataset.linkIndex)].url; });
  modalReturnFocus = document.activeElement;
  presenterModal.classList.remove("hidden");
  document.querySelector(".app-shell").inert = true;
  document.body.style.overflow = "hidden";
  document.getElementById("btnClosePresenter").focus();
}

function closePresenterModal() {
  presenterModal.classList.add("hidden");
  document.querySelector(".app-shell").inert = false;
  document.body.style.overflow = "";
  (modalReturnFocus?.isConnected ? modalReturnFocus : brandPill).focus({ preventScroll: true });
}
document.getElementById("btnClosePresenter").addEventListener("click", closePresenterModal);
presenterModal.addEventListener("click", e => {
  if (e.target === presenterModal) closePresenterModal();
  const button = e.target.closest("[data-copy-url]");
  if (button) copyWithFeedback(button, button.dataset.copyUrl, "Copy QR URL");
});
presenterModal.addEventListener("keydown", e => {
  if (e.key === "Escape") { e.preventDefault(); closePresenterModal(); }
  if (e.key !== "Tab") return;
  const controls = [...presenterModal.querySelectorAll("button:not(:disabled), input")];
  const first = controls[0], last = controls.at(-1);
  if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
  else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
});

toggleDemoUnlock.addEventListener("change", (e) => {
  state.demoUnlock = e.target.checked;
  saveState();
  if (!state.demoUnlock && state.currentView !== "results" && !isPartUnlocked(state.currentView)) state.currentView = 1;
  render();
});

window.addEventListener("beforeprint", () => {
  const details = mainEl.querySelector("details");
  if (details) { details.dataset.wasOpen = String(details.open); details.open = true; }
});
window.addEventListener("afterprint", () => {
  const details = mainEl.querySelector("details");
  if (details) details.open = details.dataset.wasOpen === "true";
});

handleUrlParams();
saveState();
render();

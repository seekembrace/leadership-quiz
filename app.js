import {ids, styles, stages, validRating, profile} from "./data.js?v=trip1";
import {landscape, buildCard} from "./card.js?v=trip1";

const $ = selector => document.querySelector(selector);
const main = $("#appMain");
const storageKey = "leadership_compass_trip_v1";
const stops = ["Start", ...stages.map(s => s.title)];
const scale = ["Strongly disagree","Disagree","Neutral","Agree","Strongly agree"];
const fresh = () => ({view:0, unlocked:0, aim:null, answers:{}, rank:[], crisis:null});
let demo = false;
let cardUrl;
let shareFile;
let state = fresh();
const available = () => demo ? 6 : state.unlocked;
function complete(part) {
  if (part === 0) return !!state.aim;
  if (part === 6) return state.rank.length === 5 && !!state.crisis;
  const id = stages[part-1].style;
  return [0,1].every(i => validRating(state.answers[id+i]));
}
const missing = () => stops.map((_,i)=>i).filter(i=>!complete(i));
function load() {
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey));
    if (!saved) return;
    for (const key of ["aim","crisis"]) if (ids.includes(saved[key])) state[key] = saved[key];
    if (Array.isArray(saved.rank)) state.rank = [...new Set(saved.rank.filter(id=>ids.includes(id)))];
    for (const id of ids) for (const i of [0,1]) {
      const v = saved.answers?.[id+i];
      if (validRating(v)) state.answers[id+i] = v;
    }
    if (Number.isInteger(saved.unlocked) && saved.unlocked >= 0 && saved.unlocked <= 6) state.unlocked = saved.unlocked;
    if (Number.isInteger(saved.view) && saved.view >= 0 && saved.view <= available()) state.view = saved.view;
    if (saved.view === 7 && !missing().length && available() === 6) state.view = 7;
  } catch { /* A new session can run without browser storage. */ }
}
function save() {
  try {
    localStorage.setItem(storageKey, JSON.stringify(state));
    $("#saveStatus").textContent = "Saved in this browser";
  } catch { $("#saveStatus").textContent = "Saving unavailable. Keep this tab open."; }
}
function route() {
  const final = state.view === 7;
  $("#where").textContent = final ? "Your card" : state.view ? "Stop " + state.view + " of 6" : "Group trip";
  $("#route").hidden = final;
  if (final) return;
  $("#route").innerHTML = stops.map((title,i) =>
    `<button data-go="${i}" aria-label="${i ? "Stop "+i+", " : ""}${title}${complete(i) ? ", complete" : ""}"
      ${i === state.view ? 'aria-current="step"' : ""} class="${complete(i) ? "done" : ""}" ${i > available() ? "disabled" : ""}>
      ${i || "Start"}</button>`).join("");
}
function go(n) {
  if (!Number.isInteger(n) || n < 0 || (n === 7 ? missing().length || available() < 6 : n > available())) return;
  state.view = n;
  render();
  $("main h1")?.focus({preventScroll:true});
  window.scrollTo(0,0);
}
function choices(group, key) {
  return `<div class="choices">${ids.map(id=>`<button class="option" data-group="${group}" data-id="${id}" aria-pressed="false">
    <span class="bubble" aria-hidden="true"></span><span>${styles[id][key]}</span></button>`).join("")}</div>`;
}
function startScreen() {
  return `<section class="cover">
    ${landscape()}
    <div class="intro"><p class="tag">The group trip · 3 days</p>
    <h1>Four friends. One group chat.</h1>
    <p>You and three friends have picked a destination and a budget. They’ve asked you to coordinate the trip. Nobody’s the boss.</p></div>
    </section>
    <section class="block"><h2>What kind of leader do you want to be?</h2>
    <p>Pick one goal. At the end, see how it compares with what you’d actually do.</p>
    ${choices("aim","goal")}</section>`;
}
function ratings(part) {
  const {style,title} = stages[part-1];
  return `<section class="block">
    <p class="tag">Trip planning · Two quick ratings</p>
    <h1>${title}</h1>
    <p>You’re coordinating for three friends. Rate what you’d actually do.</p>
    ${styles[style].questions.map((question,i)=>`<fieldset><legend>${question}</legend>
      <div class="scale">${scale.map((label,v)=>`<button data-q="${style+i}" data-v="${v+1}" aria-pressed="false" aria-label="${v+1}, ${label}">${v+1}</button>`).join("")}</div>
      <div class="ends"><span>Strongly disagree</span><span>Strongly agree</span></div>
      <div class="selected" role="status" id="answer${i}"></div></fieldset>`).join("")}
    </section>`;
}
function finale() {
  const left = missing().filter(i=>i<6);
  return `<section class="block"><p class="tag">Last stop · Your priorities</p>
    <h1>What matters most?</h1>
    ${left.length ? `<div class="catchup">Finish these before the reveal
      <div>${left.map(i=>`<button class="link" data-go="${i}">${i ? "Stop "+i : "Start"}</button>`).join("")}</div></div>` : ""}
    <p>Tap all five in order, most important first. Tap again to remove a choice. Your order breaks ties.</p>
    <div class="row"><strong id="ranked" role="status"></strong><button class="link" id="clear">Clear order</button></div>
    ${choices("rank","priority")}</section>
    <section class="block"><p class="tag">11 PM · Departure at 6 AM</p>
    <h2>A message from the hotel</h2>
    <blockquote>“Sorry, your reservation has been cancelled.”</blockquote>
    <p>One friend is asleep, another is panicking, and the third is sending you Instagram reels.</p>
    <h3>What’s your first move?</h3>
    ${choices("crisis","crisis")}
    <p class="note" id="remaining" role="status"></p>
    <button class="primary wide" id="reveal">Reveal my trip personality →</button></section>`;
}
function gate() {
  const n = state.view + 1;
  if (available() >= n) return `<div class="gate"><button class="primary wide" id="next" data-go="${n}">Continue to stop ${n} →</button></div>`;
  return `<form class="gate" id="unlock"><label for="code">Slide code for stop ${n}</label>
    <div class="row"><input id="code" placeholder="Enter code" type="text" autocapitalize="characters" autocomplete="off" spellcheck="false" maxlength="20" enterkeyhint="go">
    <button class="primary" id="next">Unlock →</button></div>
    <p class="note" id="cue" role="status"></p><div id="error" role="alert"></div></form>`;
}
function sync() {
  save();
  route();
  main.querySelectorAll("[data-group]").forEach(btn=>{
    const {group,id}=btn.dataset;
    const position = state.rank.indexOf(id) + 1;
    const ranked = group === "rank";
    const chosen = ranked ? position > 0 : state[group] === id;
    btn.setAttribute("aria-pressed", String(chosen));
    btn.firstElementChild.textContent = chosen ? (ranked ? position : "✓") : "";
    if (ranked) btn.setAttribute("aria-label",styles[id].priority + (chosen ? ", rank " + position : ", unranked"));
  });
  main.querySelectorAll("[data-q]").forEach(btn=>{
    const {q,v}=btn.dataset;
    const val = state.answers[q];
    btn.setAttribute("aria-pressed",String(val === Number(v)));
    if (v === "1") $("#answer"+q[1]).textContent = scale[val-1] || "";
  });
  if (state.view < 6) {
    const ready = complete(state.view);
    $("#next").disabled = !ready;
    if ($("#cue")) $("#cue").textContent = ready ? "All set. Enter the word when it appears on the slide." : state.view ? "Rate both statements to continue." : "Pick your goal to continue.";
  } else if (state.view === 6) {
    $("#ranked").textContent = state.rank.length+" of 5 ranked";
    $("#clear").disabled = !state.rank.length;
    $("#reveal").disabled = !!missing().length;
    $("#remaining").textContent = state.rank.length < 5 ? "Rank all five priorities first." : !state.crisis ? "Choose your first move." : missing().length ? "Complete the missing stops listed above." : "Ready for your card.";
  }
}
function render() {
  if (cardUrl) URL.revokeObjectURL(cardUrl);
  cardUrl = shareFile = null;
  const part = state.view;
  if (part === 7) {
    save();
    route();
    results();
  } else {
    main.innerHTML = (part === 0 ? startScreen() : part === 6 ? finale() : ratings(part)) + (part < 6 ? gate() : "") +
      (part > 0 ? `<button class="link" data-go="${part-1}">← Back</button>` : "");
    sync();
  }
  main.querySelector("h1").tabIndex = -1;
}
function unlockTo(part) {
  state.unlocked = Math.max(state.unlocked,part);
  go(part);
}
main.addEventListener("submit",e=>{
  e.preventDefault();
  const part = stages.findIndex(s=>s.code === $("#code").value.trim().toUpperCase()) + 1;
  if (complete(state.view) && part > state.view) unlockTo(part);
  else {
    $("#error").textContent = part ? "That stop is already open. Try the next word." : "Check the word on the slide and try again.";
    $("#code").select();
  }
});
main.addEventListener("click",e=>{
  const button=e.target.closest("button");
  if (!button || button.disabled) return;
  const {go:dest,group,id,q,v}=button.dataset;
  if (dest !== undefined) return go(Number(dest));
  if (button.id === "reveal") return go(7);
  if (button.id === "print") return window.print();
  if (button.id === "copy") return copyText(summary(profile(state)), $("#feedback"));
  if (button.id === "share") return share();
  if (q) state.answers[q] = Number(v);
  else if (button.id === "clear") state.rank = [];
  else if (group === "rank") state.rank = state.rank.includes(id) ? state.rank.filter(item=>item!==id) : [...state.rank,id];
  else if (group) state[group] = id;
  else return;
  sync();
  if (button.id === "clear") main.querySelector("[data-group=rank]").focus();
});
$("#route").addEventListener("click",e=>{
  const dest=e.target.closest("[data-go]")?.dataset.go;
  if (dest !== undefined && Number(dest)!==state.view) go(Number(dest));
});
$("#reset").onclick = ()=>{
  if (confirm("Clear this trip’s answers and start again?")) {
    state=fresh();
    demo=false;
    go(0);
  }
};

function summary(p) {
  return [p.personality, p.archetype, styles[p.first].name+" + "+styles[p.second].name,
    p.meaning, "My goal · "+styles[state.aim].name, "Trip preference · "+p.everyday,
    "Hotel crisis · "+styles[state.crisis].name, p.explanation, p.insight, "I’ll try this. "+p.action].join("\n");
}
async function copyText(text, status) {
  try {
    await navigator.clipboard.writeText(text);
    status.textContent = "Copied!";
  } catch {
    status.textContent = "Select and copy the text below.";
    const area = document.createElement("textarea");
    area.readOnly = true;
    area.value = text;
    area.setAttribute("aria-label","Text to copy");
    status.append(area);
    area.select();
  }
}
async function share() {
  const status = $("#feedback");
  try {
    if (shareFile && navigator.canShare?.({files:[shareFile]})) await navigator.share({files:[shareFile],title:"My leadership card"});
    else if (navigator.share) await navigator.share({text:summary(profile(state))});
    else await copyText(summary(profile(state)),status);
  } catch (err) {
    if (err.name !== "AbortError") status.textContent = "Sharing unavailable. Download the card or copy your summary.";
  }
}
function results() {
  const p = profile(state);
  const [a,b] = [styles[p.first],styles[p.second]];
  const example = stages.find(s=>s.style===p.first);
  const match = stages.find(s=>s.style===p.second);
  main.innerHTML = `<section class="ticket">
    ${landscape(p.first)}
    <div class="intro"><p class="tag">Your trip personality</p>
      <h1>${p.personality}</h1><p class="lead">${p.meaning}</p>
      <div class="rule"></div>
      <p class="tag">Your leadership archetype</p><h2>${p.archetype}</h2>
      <strong>${a.name} + ${b.name}</strong>
      <p class="note">${p.explanation}</p>
    </div>
    <dl>${[["My goal",styles[state.aim].name],["Trip preference",p.everyday],["Hotel crisis",styles[state.crisis].name]].map(([k,v])=>`<div><dt>${k}</dt><dd>${v}</dd></div>`).join("")}</dl>
    <div class="intro"><p class="lead">${p.insight}</p><p class="tag">One thing to try</p><p>${p.action}</p></div>
    </section>
    <div class="actions"><a id="download" class="primary" aria-disabled="true" download="my-leadership-card.png">Preparing card…</a>
    <button class="secondary" id="share" disabled>${navigator.share ? "Share" : "Copy summary"}</button></div>
    <div id="feedback" role="status"></div>
    <details><summary>Explore my answers</summary>
      <h3>What would my friends say?</h3><p>${p.tension}</p>
      <h3>My five preferences</h3>
      ${p.rows.map(r=>`<div class="bar">${styles[r.id].name}<meter min="0" max="10" value="${r.total}" aria-label="${styles[r.id].name}"></meter></div>`).join("")}
      <p class="note">Each bar adds two ratings. Equal totals appear in your priority order. The goal and hotel choice are separate reflections.</p>
      <p><strong>My goal</strong> · ${styles[state.aim].goal}</p>
      <p><strong>Top priority</strong> · ${styles[state.rank[0]].priority}</p>
      <p><strong>My first move</strong> · ${styles[state.crisis].crisis}</p>
      <h3>Think back to the talks</h3>
      ${[example,match,stages[5]].map(s=>`<p><strong>${s.speaker}</strong> · ${s.lens}</p>`).join("")}
      <p class="note">A reflection on one imaginary trip. Your choices may be different in another group.</p>
    </details>
    <div class="row tools"><button class="link" data-go="6">Edit answers</button>
      ${navigator.share ? '<button class="link" id="copy">Copy summary</button>' : ""}
      <button class="link" id="print">Print</button></div>`;
  const download = $("#download");
  buildCard(p,state).then(file=>{
    if (!download.isConnected) return;
    shareFile = file;
    cardUrl = URL.createObjectURL(file);
    download.href = cardUrl;
    download.textContent = "Download card ↓";
    download.removeAttribute("aria-disabled");
    $("#share").disabled = false;
  }).catch(()=>{
    if (!download.isConnected) return;
    download.hidden = true;
    $("#share").disabled = false;
    $("#feedback").textContent = "Image unavailable. Print or copy your summary instead.";
  });
}

const dialog = $("#presenter");
function openPresenter() {
  $("#demo").checked = demo;
  $("#linkFeedback").textContent = "";
  $("#links").innerHTML = ["Opening goal", ...stages.map(s=>s.speaker)].map((title,i)=>
    `<div class="row"><div>${i ? i + ". " : ""}${title}<strong>${i ? stages[i-1].code : "Open"}</strong></div>
      <button class="link" data-link="${i}">Copy link</button></div>`).join("");
  dialog.showModal();
}
$("#links").onclick = e=>{
  const n = Number(e.target.closest("[data-link]")?.dataset.link);
  if (!Number.isInteger(n)) return;
  const link = new URL(location.pathname, location.origin);
  link.searchParams.set("part",n);
  if (n) link.searchParams.set("code",stages[n-1].code);
  copyText(link.href,$("#linkFeedback"));
};
$("#demo").onchange = e=>{
  demo = e.target.checked;
  if (!demo && state.view > state.unlocked) state.view = state.unlocked;
  render();
};
$("#close").onclick = ()=>dialog.close();
let taps = [];
$("#brand").onclick = ()=>{
  const now=Date.now();
  taps=taps.filter(t=>now-t<3000);
  taps.push(now);
  if (taps.length === 5) { taps=[]; openPresenter(); }
};
load();
const url = new URL(location.href);
const params = url.searchParams;
const present = params.get("presenter")==="1";
if (params.has("part")) {
  const part = Number(params.get("part"));
  if (part===0 || (Number.isInteger(part) && part>=1 && part<=6 && stages[part-1].code===params.get("code")?.trim().toUpperCase())) {
    state.unlocked = Math.max(state.unlocked,part);
    state.view = part;
  }
}
if (["code","part","presenter"].some(key=>params.has(key))) {
  ["code","part","presenter"].forEach(key=>params.delete(key));
  history.replaceState({}, "", url);
}
render();
if (present) openPresenter();

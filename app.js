const $ = (s, r = document) => r.querySelector(s);
const gUrl = q => "https://www.google.com/search?q=" + encodeURIComponent(q);
const wiki = q => "https://en.wikipedia.org/w/index.php?search=" + encodeURIComponent(q);

// current + former currencies in one list
const ALL = [
  ...CURRENCIES.map(c => ({ tags: [], ...c, ...(META[c.c] || {}), status: "current" })),
  ...HISTORIC.map(h => ({ coins: [], notes: [], y: "", s: "", tags: [], ...h, status: "former" }))
];
let selected = null, typeFilter = "", setTab = "", setTabFor = null, setTabChosen = false;
const label = denomLabel; // from illustrate.js
const years = c => c.status === "former"
  ? `${c.since || "?"}–${c.end}` : (c.since ? `since ${c.since}` : "");

// ---------- one illustrated face (front or back) ----------
// banknote.ws pages for this currency (page addresses are in data-bnws.js)
function bnwsLinks(c) {
  const list = BNWS[c.status === "current" ? c.c : "*" + c.n] || [];
  const one = list.length === 1;
  const nice = n => n.replace(/\s*\(.*?\)/g, "").toLowerCase().replace(/(^|[\s-])\S/g, m => m.toUpperCase());
  return list.map(([n, u]) => `<a href="${u}" target="_blank" rel="noopener" title="Banknotes on banknote.ws${one ? "" : ": " + nice(n)}">banknote.ws${one ? "" : " · " + nice(n)}</a>`).join("");
}

function sideBox(c, kind, v, side) {
  const box = document.createElement("div"); const d = document.createElement("div"); const cap = document.createElement("small");
  box.className = "sbox"; d.className = "side";
  cap.textContent = side[0].toUpperCase() + side.slice(1); box.append(d, cap);
  const art = illustrate(c, kind, v, side);
  // A checked photo wins; then the AI-generated picture (tools/generate_images.py); otherwise the drawn illustration.
  const rel = folderName(c) + "/" + (kind === "note" ? "Banknotes" : "Coins") + "/" + v + "-" + side + ".png";
  if (typeof PHOTOS !== "undefined" && PHOTOS.has("ai/" + rel.slice(0, -4))) {
    const img = new Image(); img.alt = side + " of " + c.n + " " + v; img.loading = "lazy";
    img.style.cssText = "max-width:100%;height:auto;display:block;margin:auto";
    img.onerror = () => { d.innerHTML = art.svg; };
    img.src = "images-photo/ai/" + rel.slice(0, -4).split("/").map(encodeURIComponent).join("/") + ".jpg"; d.appendChild(img);
    cap.textContent += " · Photo";
    cap.title = "Photo of the real " + (kind === "note" ? "banknote" : "coin") + ".";
  } else if (typeof commonsPhoto === "function" && commonsPhoto("ai/" + rel.slice(0, -4))) {
    // a freely licensed photo from Wikimedia Commons (images-photo/commons.js)
    const cp = commonsPhoto("ai/" + rel.slice(0, -4));
    const img = new Image(); img.alt = side + " of " + c.n + " " + v; img.loading = "lazy";
    img.style.cssText = "max-width:100%;height:auto;display:block;margin:auto";
    img.onerror = () => { d.innerHTML = art.svg; cap.textContent = side[0].toUpperCase() + side.slice(1); };
    img.src = cp.src; d.appendChild(img);
    cap.append(" \u00b7 Photo ");
    const a = document.createElement("a"); a.href = cp.page; a.target = "_blank"; a.rel = "noopener"; a.className = "cpcredit"; a.textContent = "Commons";
    cap.append(a);
    cap.title = cp.credit;
  } else if (typeof AI_IMAGES !== "undefined" && AI_IMAGES.has(rel)) {
    const img = new Image(); img.alt = side + " of " + c.n + " " + v; img.loading = "lazy";
    img.style.cssText = "max-width:100%;height:auto;display:block;margin:auto";
    img.onerror = () => { d.innerHTML = art.svg; };
    img.src = "images-ai/" + rel.split("/").map(encodeURIComponent).join("/"); d.appendChild(img);
    cap.textContent += " \u00b7 AI illustration";
    cap.title = "AI-generated illustration. It may contain mistakes and is not the real design.";
  } else {
    d.innerHTML = art.svg;
    if (art.known) cap.textContent += " \u00b7 real colours";
    cap.title = art.known ? "Colours (and, for coins, metal and shape) follow the real design. The artwork itself is an illustration." : "Generic illustration. It is not the real design.";
  }
  return box;
}

// ---------- catalogue list ----------
function renderList() {
  const q = $("#q").value.toLowerCase().trim();
  const region = $("#region").value, status = $("#status").value;
  const tag = $("#tag").value, sort = $("#sort").value;
  const list = ALL.filter(c =>
    (!region || c.r === region) && (!status || c.status === status) &&
    (!tag || c.tags.includes(tag)) &&
    (c.c + c.n + c.k).toLowerCase().includes(q));
  const yr = c => c.since ?? (sort === "newest" ? -1 : 9999);
  list.sort((a, b) =>
    sort === "code" ? a.c.localeCompare(b.c)
    : sort === "count" ? (b.coins.length + b.notes.length) - (a.coins.length + a.notes.length)
    : sort === "oldest" ? yr(a) - yr(b)
    : sort === "newest" ? yr(b) - yr(a)
    : a.n.localeCompare(b.n));
  $("#count").textContent = `${list.length} currencies`;
  const grid = $("#list");
  grid.innerHTML = list.length ? "" : "<p>No matches.</p>";
  list.forEach(c => {
    const el = document.createElement("button");
    el.className = "cur" + (c.status === "former" ? " former" : "") + (selected && selected.c === c.c ? " active" : "");
    el.innerHTML = `<strong>${c.n}</strong><span>${c.k}</span>
      <em>${c.c} · ${c.status === "former" ? "Former · " : ""}${years(c) || "date n/a"}</em>
      <span>${c.coins.length} coins · ${c.notes.length} notes</span>`;
    el.onclick = () => openPanel(c.c);
    grid.appendChild(el);
  });
}

// ---------- side panel ----------
function openPanel(code) {
  selected = ALL.find(c => c.c === code);
  renderList();
  renderPanel();
  $("#panel").classList.add("open");
  $("#panel").scrollTop = 0;
}

function denomGroup(c, kind, values) {
  if (!values.length) return null;
  const wrap = document.createElement("section");
  wrap.innerHTML = `<h3>${kind === "coin" ? "Coins" : "Banknotes"} <small>(${values.length})</small></h3>`;
  const grid = document.createElement("div");
  grid.className = "dgrid k-" + kind;
  values.forEach(v => {
    const f = document.createElement("figure");
    f.className = "den";
    const sides = document.createElement("div");
    sides.className = "sides";
    sides.append(sideBox(c, kind, v, "front"), sideBox(c, kind, v, "back"));
    f.append(sides);
    f.insertAdjacentHTML("beforeend", `<figcaption>${label(c, v)} <span>${c.c}</span></figcaption>`);
    grid.append(f);
  });
  wrap.append(grid);
  return wrap;
}

// photos of whole coin sets (images-photo/coinsets), front row and back row in one picture
function coinSetsHTML(c) {
  const list = typeof COIN_SETS !== "undefined" && COIN_SETS[c.c];
  if (!list || !list.length) return "";
  const esc = s => String(s).replace(/[&<>"]/g, m => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[m]));
  // the coins of one set photo, cut out and ordered from lowest to highest value (COIN_SET_COINS)
  const coins = f => {
    const cs = typeof COIN_SET_COINS !== "undefined" && COIN_SET_COINS[f];
    if (!cs || !cs.length) return "";
    const dir = "images-photo/coinsets/" + encodeURIComponent(f.replace(/\.jpg$/i, "")) + "/";
    const face = (stem, s, label) => `<div><img loading="lazy" decoding="async" alt="${esc(label + (s === "f" ? ", front" : ", back"))}" src="${dir}${encodeURIComponent(stem)}-${s}.jpg"><small>${s === "f" ? "Front" : "Back"}</small></div>`;
    return `<div class="xgrid coins">` + cs.map(([label, stem, old]) =>
      `<figure class="xcard coin${old ? " retired" : ""}"><div class="faces">${face(stem, "f", label)}${face(stem, "b", label)}</div><figcaption>${esc(label)}${old ? `<small>No longer issued</small>` : ""}</figcaption></figure>`).join("") + `</div>`;
  };
  return `<details class="xseries coinsets"${list.length < 4 ? " open" : ""}><summary>Coin set photos <span class="xcount">${list.length}</span></summary>` +
    list.map(([f, cap]) => `<figure><a href="images-photo/coinsets/${encodeURIComponent(f)}" target="_blank" rel="noopener"><img loading="lazy" src="images-photo/coinsets/${encodeURIComponent(f)}" alt="${esc((cap || c.n) + " coin set, both sides")}"></a>${cap ? `<figcaption>${esc(cap)}</figcaption>` : ""}</figure>${coins(f)}`).join("") +
    `<p class="muted fine">Each photo shows one side of every coin on the top row and the other side underneath. Below each photo the coins are cut out one by one, from lowest to highest value.</p></details>`;
}

function renderPanel() {
  const p = $("#panel");
  if (!selected) {
    p.innerHTML = `<div class="empty">Select a currency to see every coin and banknote, front and back.</div>`;
    return;
  }
  const c = selected;
  p.innerHTML = `
    <button class="close" aria-label="Close">×</button>
    <h2>${c.n} <span class="code">${c.c}</span></h2>
    <p class="muted">${c.k} · ${c.r} · ${c.status === "former" ? "No longer in circulation" : "In circulation"}${years(c) ? " · " + years(c) : ""}</p>
    ${c.note ? `<p class="muted">${c.note}</p>` : ""}
    ${c.chk ? `<p class="ok">${c.chk}</p>` : ""}
    ${c.u ? `<p class="warn">Denominations are from general knowledge and have not been checked against the issuing central bank. They may be incomplete or out of date.</p>` : ""}
    <p class="plinks"><span class="plabel">Learn more</span><a href="${wiki(c.w || c.n)}" target="_blank" rel="noopener" title="History on Wikipedia">Wikipedia</a>${abanknoteLink(c) ? `<a href="${abanknoteLink(c)}" target="_blank" rel="noopener" title="Banknotes on ABanknote">ABanknote</a>` : ""}<a href="https://en.numista.com/catalogue/index.php?r=${encodeURIComponent(c.n)}" target="_blank" rel="noopener" title="Coins and notes on Numista">Numista</a>${bnwsLinks(c)}<a href="${gUrl(c.n + ' currency coins banknotes')}" target="_blank" rel="noopener" title="Search Google" aria-label="Search Google for ${c.n}">Google</a></p>
    ${c.tags.length ? `<p class="tags">${c.tags.map(t => `<span>${t}</span>`).join("")}</p>` : ""}
    <div id="commemlink"></div>
    <div class="settabs" id="settabs" hidden></div>
    <div class="seg">
      ${[["", "All"], ["coin", "Coins"], ["note", "Banknotes"]].map(([v, t]) =>
        `<button data-t="${v}" class="${typeFilter === v ? "on" : ""}">${t}</button>`).join("")}
    </div>
    <div id="denoms"></div>
    ${coinSetsHTML(c)}
    <div id="wikibox"></div>
    <p class="muted fine">Pictures marked "Photo" show the real coin or banknote. Photos marked "Commons" come from Wikimedia Commons; see <a href="photo-credits.html">photo credits</a>. Illustrations marked "real colours" follow the real colour scheme (and the metal and shape for coins); the rest are generic and are not the actual artwork.</p>`;
  p.querySelector(".close").onclick = () => p.classList.remove("open");
  showWiki(c);
  p.querySelectorAll(".seg button").forEach(b => (b.onclick = () => { typeFilter = b.dataset.t; renderPanel(); }));
  const box = p.querySelector("#denoms");
  if (c !== setTabFor) { setTab = ""; setTabFor = c; setTabChosen = false; }
  const hasOwn = (c.notes && c.notes.length) || (c.coins && c.coins.length);
  if (setTab && typeof WMAExtra !== "undefined" && window.EXTRA_IMAGES) {
    box.innerHTML = WMAExtra.render(setTab, c.c, typeFilter);
  } else {
    if (typeFilter !== "coin") { const n = denomGroup(c, "note", c.notes); n && box.append(n); }
    if (typeFilter !== "note") { const k = denomGroup(c, "coin", c.coins); k && box.append(k); }
    if (!box.children.length) box.innerHTML = c.status === "former"
      ? "<p class='muted'>Pictures of this currency are coming soon.</p>"
      : "<p>Nothing to show for this filter.</p>";
  }
  // tabs for older designs, commemoratives, variants and so on
  if (typeof WMAExtra !== "undefined") WMAExtra.load(() => {
    if (selected !== c) return;
    const sets = WMAExtra.available(c.c), tabs = p.querySelector("#settabs"), cl = p.querySelector("#commemlink");
    if (cl) cl.innerHTML = WMAExtra.commemLink(c.c);
    if (!sets.length || !tabs) return;
    const former = c.status === "former", hasFormerSet = sets.some(s => s[0] === "former");
    if (!setTab && !setTabChosen && (!hasOwn || (former && hasFormerSet))) { setTab = former && hasFormerSet ? "former" : sets[0][0]; setTabChosen = true; renderPanel(); return; }
    tabs.hidden = false;
    const list = (hasOwn ? [["", former ? "Overview" : "Current"]] : []).concat(sets.map(s => [s[0], s[1]]));
    tabs.innerHTML = list.map(([k, t]) => `<button type="button" data-set="${k}" class="${setTab === k ? "on" : ""}">${t}${k ? ` <span>${WMAExtra.count(k, c.c)}</span>` : ""}</button>`).join("");
    tabs.querySelectorAll("button").forEach(b => (b.onclick = () => { setTab = b.dataset.set; renderPanel(); }));
  });
}

// ---------- calculator ----------
let RATES = null;
const num = n => isFinite(n) ? n.toLocaleString("en", { maximumFractionDigits: n >= 100 ? 2 : n >= 1 ? 4 : 8 }) : "n/a";
const store = {
  get() { try { return JSON.parse(localStorage.getItem("wma-rates")); } catch { return null; } },
  set(v) { try { localStorage.setItem("wma-rates", JSON.stringify(v)); } catch {} }
};

async function loadRates() {
  const info = $("#rateinfo"), cached = store.get();
  if (cached && Date.now() - cached.t < 6 * 3600e3) {
    RATES = cached.rates;
    info.textContent = "Rates last downloaded " + new Date(cached.t).toLocaleString() + ".";
    return;
  }
  try {
    const r = await fetch("https://open.er-api.com/v6/latest/USD");
    const j = await r.json();
    if (j.result !== "success") throw new Error("bad response");
    RATES = j.rates;
    store.set({ t: Date.now(), rates: RATES });
    info.textContent = "Rates updated " + (j.time_last_update_utc || "just now") + ".";
  } catch (e) {
    if (cached) {
      RATES = cached.rates;
      info.textContent = "Could not refresh. Showing rates saved " + new Date(cached.t).toLocaleString() + ".";
    } else info.textContent = "Could not load exchange rates. The calculator needs an internet connection.";
  }
}

function renderCalc() {
  if (!RATES) return;
  const amt = parseFloat($("#amt").value) || 0, f = $("#from").value, t = $("#to").value;
  const conv = (a, from, to) => a / RATES[from] * RATES[to];
  $("#result").textContent = `${num(amt)} ${f} = ${num(conv(amt, f, t))} ${t}`;
  const q = $("#cfilter").value.toLowerCase().trim();
  const rows = CURRENCIES.filter(c => (c.c + c.n + c.k).toLowerCase().includes(q))
    .sort((a, b) => a.n.localeCompare(b.n))
    .map(c => `<tr><td>${c.n}</td><td>${c.c}</td><td>${num(conv(amt, f, c.c))}</td><td>${num(conv(1, c.c, f))} ${f}</td></tr>`);
  $("#ctable").innerHTML = `<thead><tr><th>Currency</th><th>Code</th><th>${num(amt)} ${f} is worth</th><th>1 of this = </th></tr></thead><tbody>${rows.join("")}</tbody>`;
}

async function initCalc() {
  const opts = CURRENCIES.slice().sort((a, b) => a.n.localeCompare(b.n))
    .map(c => `<option value="${c.c}">${c.c} – ${c.n}</option>`).join("");
  $("#from").innerHTML = opts; $("#to").innerHTML = opts;
  $("#from").value = "USD"; $("#to").value = "EUR";
  ["amt", "from", "to", "cfilter"].forEach(id => $("#" + id).addEventListener("input", renderCalc));
  $("#swap").onclick = () => { const a = $("#from").value; $("#from").value = $("#to").value; $("#to").value = a; renderCalc(); };
  await loadRates();
  renderCalc();
}

// ---------- other money ----------
const OTHER_LINK = { // each points straight at a page about that kind of money; T = word the browser highlights on the page
  "Cowrie shells": ["https://en.wikipedia.org/wiki/Cowry", "currency"],
  "Salt bars (amole)": ["https://www.bankofcanadamuseum.ca/collection/artefact/view/1981.0050.00001.000/ethiopia-1-amoli"],
  "Rai stones": ["https://en.wikipedia.org/wiki/Rai_stones", "money"],
  "Cacao beans": ["https://www.worldhistory.org/Chocolate_in_Mesoamerica/", "currency"],
  "Wampum": ["https://en.wikipedia.org/wiki/Wampum", "currency"],
  "Tea bricks": ["https://en.wikipedia.org/wiki/Compressed_tea", "currency"],
  "Cattle": ["https://en.wikipedia.org/wiki/Commodity_money", "cattle"],
  "Spade and knife money": ["https://en.wikipedia.org/wiki/Spade_money"],
  "Tobacco notes": ["https://en.wikipedia.org/wiki/Tobacco_Inspection_Act", "note"],
  "Playing-card money": ["https://en.wikipedia.org/wiki/Card_money_in_New_France"],
  "Postage currency": ["https://en.wikipedia.org/wiki/Fractional_currency", "postage"],
  "Cigarettes": ["https://en.wikipedia.org/wiki/Commodity_money", "cigarette"],
  "Tally sticks": ["https://en.wikipedia.org/wiki/Tally_stick"],
  "Feather money": ["https://www.metmuseum.org/art/collection/search/320699"],
  "Bitcoin and cryptocurrencies": ["https://en.wikipedia.org/wiki/Bitcoin"]
};
function otherHref(o) { const l = OTHER_LINK[o.n]; if (!l) return wiki(o.q); return l[1] && l[0].includes("wikipedia") ? l[0] + "#:~:text=" + encodeURIComponent(l[1]) : l[0]; }
let otherType = "";
function renderOther() {
  const items = OTHER.filter(o => !otherType || o.t === otherType);
  $("#ocards").innerHTML = items.map(o => `
    <article><h3>${o.n} <span class="badge ${o.t}">${o.t}</span></h3>
      <p class="where">${o.w}</p><p>${o.d}</p>
      <p><a class="hist" href="${otherHref(o)}" target="_blank" rel="noopener">Read more ↗</a> <a class="gbtn" href="${gUrl(o.n + ' as money')}" target="_blank" rel="noopener" title="Search Google" aria-label="Search Google">G</a></p></article>`).join("");
}

// ---------- tabs and init ----------
function showView(id) {
  document.querySelectorAll(".view").forEach(v => (v.hidden = v.id !== id));
  document.querySelectorAll("nav button").forEach(b => b.classList.toggle("on", b.dataset.v === id));
  history.replaceState(null, "", "#" + id);
  window.scrollTo(0, 0);
}

[...new Set(ALL.map(c => c.r))].sort().forEach(r => {
  const o = document.createElement("option"); o.value = o.textContent = r; $("#region").append(o);
});
[...new Set(ALL.flatMap(c => c.tags))].forEach(t => {
  const o = document.createElement("option"); o.value = o.textContent = t; $("#tag").append(o);
});
["q", "region", "status", "tag", "sort"].forEach(id =>
  $("#" + id).addEventListener(id === "q" ? "input" : "change", renderList));
document.querySelectorAll("nav button").forEach(b => (b.onclick = () => showView(b.dataset.v)));
document.querySelectorAll("#ofilter button").forEach(b => (b.onclick = () => {
  otherType = b.dataset.o;
  document.querySelectorAll("#ofilter button").forEach(x => x.classList.toggle("on", x === b));
  renderOther();
}));

renderList();
renderPanel();
renderOther();
initCalc();
const start = location.hash.slice(1);
showView(document.getElementById(start)?.classList.contains("view") ? start : "catalogue");
window.addEventListener("hashchange", () => { const id = location.hash.slice(1); if (document.getElementById(id)?.classList.contains("view")) showView(id); });

// ---------- Wikipedia text (fetched with tools/fetch_wikipedia.py; CC BY-SA 4.0) ----------
const WIKI_DATA = {};
function WIKI_LOADED(code, data) { WIKI_DATA[code] = data; if (selected && selected.c === code) drawWiki(selected); }
function showWiki(c) {
  if (typeof WIKI_AVAILABLE === "undefined" || !WIKI_AVAILABLE.has(c.c)) return;
  if (WIKI_DATA[c.c]) return drawWiki(c);
  const s = document.createElement("script"); s.src = "js/wiki/" + encodeURIComponent(c.c) + ".js"; document.head.appendChild(s);
}
function drawWiki(c) {
  const box = document.getElementById("wikibox"), data = WIKI_DATA[c.c];
  if (!box || !data || !data.length) return;
  const esc = t => t.replace(/&/g, "&amp;").replace(/</g, "&lt;");
  box.innerHTML = "<h3>From Wikipedia</h3>" + data.map(a => `
    <details class="wp"><summary>${esc(a.kind)}: ${esc(a.title)}</summary>
      ${a.sections.map(s => (s.h ? `<h4>${esc(s.h)}</h4>` : "") + s.t.split(/\n+/).map(x => `<p>${esc(x)}</p>`).join("")).join("")}
      <p class="muted fine">Text from <a href="${a.url}" target="_blank" rel="noopener">Wikipedia: ${esc(a.title)}</a>, available under
      <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noopener">CC BY-SA 4.0</a>. Authors are listed in the article's history.</p>
    </details>`).join("");
}

(() => {
  const WIKI_GEM = { diamond: "Diamond", ruby: "Ruby", sapphire: "Sapphire", emerald: "Emerald", spinel: "Spinel", tanzanite: "Tanzanite", aquamarine: "Aquamarine (gem)", paraiba: "Paraíba tourmaline", opal: "Opal", topaz: "Topaz", amethyst: "Amethyst", garnet: "Garnet",
    alexandrite: "Alexandrite", padparadscha: "Padparadscha", redberyl: "Red beryl", benitoite: "Benitoite", demantoid: "Demantoid", tsavorite: "Tsavorite",
    jadeite: "Jadeite", morganite: "Morganite", peridot: "Peridot", tourmaline: "Tourmaline", zircon: "Zircon", kunzite: "Kunzite", moonstone: "Moonstone (gemstone)",
    citrine: "Citrine (quartz)", iolite: "Cordierite", turquoise: "Turquoise", lapis: "Lapis lazuli",
    chrysoberyl: "Chrysoberyl", spessartine: "Spessartine", sphene: "Titanite", sunstone: "Sunstone", chromediopside: "Diopside", nephrite: "Nephrite" };
  const $ = s => document.querySelector(s);
  const ozt = 31.1034768, price = {}, gemPrice = {};
  METALS.forEach(m => price[m.id] = m.usd);
  GEMS.forEach(g => gemPrice[g.id] = [g.lo, g.hi]);
  let RATES = { USD: 1 };
  const money = (n, cur) => isFinite(n) ? n.toLocaleString("en", { maximumFractionDigits: n >= 100 ? 0 : n >= 1 ? 2 : 4 }) + " " + cur : "n/a";
  const num = n => isFinite(n) ? n.toLocaleString("en", { maximumFractionDigits: n >= 100 ? 1 : n >= 1 ? 3 : 6 }) : "n/a";
  const names = {}; if (typeof CURRENCIES !== "undefined") CURRENCIES.forEach(c => names[c.c] = c.n);
  const res = (big, small, facts) => `<div class="res"><div class="big">${big}</div><div class="muted">${small}</div><ul class="facts">${facts.map(f => `<li>${f}</li>`).join("")}</ul></div>`;
  const esc = t => String(t).replace(/&/g, "&amp;").replace(/</g, "&lt;");

  // ---- history cards, metal prices, gem table, famous coins ----
  $("#mcards").innerHTML = METALS.map(m => `<article><h3><span class="dot" style="background:${m.color}"></span>${m.n} <small>${m.sym}</small></h3>
    <p>${esc(m.hist)}</p><p class="fine">Melts at ${m.melt}°C · density ${m.density} g/cm³ · ${esc(m.use)}</p><p class="more"><a class="hist" href="https://en.wikipedia.org/wiki/${m.n}" target="_blank" rel="noopener">Learn about ${m.n.toLowerCase()} on Wikipedia ↗</a></p></article>`).join("");
  $("#gtable").innerHTML = `<thead><tr><th>Gem</th><th>Typical price per carat (USD)</th><th>Hardness (Mohs)</th><th>History</th><th>Learn more</th></tr></thead><tbody>` +
    GEMS.map(g => `<tr><td><strong>${g.n}</strong></td><td>${g.lo.toLocaleString("en")} to ${g.hi.toLocaleString("en")}</td><td>${g.mohs}</td><td>${esc(g.hist)}</td><td><a class="hist" href="https://en.wikipedia.org/wiki/Special:Search?search=${encodeURIComponent(WIKI_GEM[g.id] || g.n)}&go=Go" target="_blank" rel="noopener">Wikipedia ↗</a></td></tr>`).join("") + "</tbody>";
  function renderBullion() {
    $("#btable").innerHTML = `<thead><tr><th>Coin</th><th>Total weight</th><th>Precious metal inside</th><th>Metal value (USD)</th></tr></thead><tbody>` +
      BULLION.map(b => { const pure = b.g * b.f, v = pure / ozt * price[b.m]; return `<tr><td>${b.n}</td><td>${num(b.g)} g</td><td>${num(pure)} g (${num(pure / ozt)} troy oz of ${b.m})</td><td>${money(v, "USD")}</td></tr>`; }).join("") + "</tbody>";
  }

  // ---- currency list ----
  function fillCurrencies() {
    const codes = Object.keys(RATES).sort(), opts = codes.map(c => `<option value="${c}">${c}${names[c] ? " · " + names[c] : ""}</option>`).join("");
    ["#cur1", "#cur2"].forEach(id => { const el = $(id), v = el.value || "USD"; el.innerHTML = opts; el.value = codes.includes(v) ? v : "USD"; });
  }
  const toUSD = (a, cur) => a / (RATES[cur] || 1), fromUSD = (a, cur) => a * (RATES[cur] || 1);

  // ---- calculator 1: weight to money ----
  const everything = [...METALS.map(m => ({ id: m.id, n: m.n, metal: true })), ...GEMS.map(g => ({ id: g.id, n: g.n, metal: false }))];
  let view = "metals", mats = everything.filter(x => x.metal);
  $("#unit").innerHTML = Object.entries(UNITS).map(([k, [n]]) => `<option value="${k}">${n}</option>`).join("");
  $("#purity").innerHTML = PURITY.map(([n, v]) => `<option value="${v}">${n}</option>`).join("");
  function calc1() {
    const mat = everything.find(m => m.id === $("#mat").value) || mats[0], w = parseFloat($("#wt").value) || 0, unit = $("#unit").value, cur = $("#cur1").value;
    const grams = w * UNITS[unit][1];
    $("#puritywrap").hidden = !mat.metal;
    if (mat.metal) {
      const fine = parseFloat($("#purity").value) || 1, pureOz = grams * fine / ozt, usd = pureOz * price[mat.id];
      $("#out1").innerHTML = res(money(fromUSD(usd, cur), cur), `${num(w)} ${UNITS[unit][0]} of ${mat.n.toLowerCase()} at ${num(fine * 100)}% purity`, [`<b>${num(grams * fine)} g</b> pure metal`, `<b>${num(pureOz)}</b> troy oz`].concat(cur === "USD" ? [] : [`<b>${money(usd, "USD")}</b>`]));
    } else {
      const ct = grams / 0.2, [lo, hi] = gemPrice[mat.id];
      $("#out1").innerHTML = res(money(fromUSD(ct * lo, cur), cur) + " to " + money(fromUSD(ct * hi, cur), cur), `${num(ct)} carats of ${mat.n.toLowerCase()}`, [`<b>${num(grams)} g</b>`, "Bigger stones cost more per carat"]);
    }
    // same weight, every material
    const rows = mats.map(m => {
      let lo, hi;
      if (m.metal) { const fine = 1; lo = hi = grams * fine / ozt * price[m.id]; }
      else { const ct = grams / 0.2; [lo, hi] = [ct * gemPrice[m.id][0], ct * gemPrice[m.id][1]]; }
      return { m, lo, hi };
    }).sort((a, b) => (b.lo + b.hi) - (a.lo + a.hi));
    const gold = price.gold * grams / ozt;
    $("#cmp").innerHTML = `<thead><tr><th>Material</th><th>Value of this weight</th><th>Compared with gold of the same weight</th></tr></thead><tbody>` +
      rows.map(r => `<tr><td>${r.m.n}</td><td>${r.lo === r.hi ? money(fromUSD(r.lo, cur), cur) : money(fromUSD(r.lo, cur), cur) + " to " + money(fromUSD(r.hi, cur), cur)}</td><td>${gold ? num((r.lo + r.hi) / 2 / gold) + "×" : "n/a"}</td></tr>`).join("") + "</tbody>";
  }

  // ---- calculator 2: money to weight ----
  function calc2() {
    const a = parseFloat($("#amt2").value) || 0, cur = $("#cur2").value, usd = toUSD(a, cur);
    $("#buy").innerHTML = `<thead><tr><th>Material</th><th>${money(a, cur)} buys about</th></tr></thead><tbody>` + mats.map(m => {
      if (m.metal) { const oz = usd / price[m.id]; return `<tr><td>${m.n}</td><td>${num(oz * ozt)} g (${num(oz)} troy oz)</td></tr>`; }
      const [lo, hi] = gemPrice[m.id];
      return `<tr><td>${m.n}</td><td>${num(usd / hi)} to ${num(usd / lo)} carats (${num(usd / hi * 0.2)} to ${num(usd / lo * 0.2)} g)</td></tr>`;
    }).join("") + "</tbody>";
  }

  // ---- calculator 3: same value in another material ----
  const mm = METALS.map(m => `<option value="${m.id}">${m.n}</option>`).join("");
  $("#mA").innerHTML = mm; $("#mB").innerHTML = mm; $("#mB").value = "silver";
  function calc3() {
    const a = $("#mA").value, b = $("#mB").value, w = parseFloat($("#wA").value) || 0;
    const gramsB = w * price[a] / price[b];
    $("#out3").innerHTML = res(num(gramsB) + " g of " + b, `same value as ${num(w)} g of ${a}`, [`Gold-to-silver ratio <b>${num(price.gold / price.silver)}</b>`, "One ounce of gold buys that many ounces of silver"]);
  }

  function setView(v) {
    view = v; mats = everything.filter(x => x.metal === (v === "metals"));
    $("#mat").innerHTML = mats.map(x => `<option value="${x.id}">${x.n}</option>`).join("");
    $("#unit").value = v === "gems" ? "ct" : "g";
    document.querySelectorAll("[data-kind]").forEach(el => el.hidden = el.dataset.kind !== v);
    document.querySelectorAll("#viewseg button").forEach(b => b.classList.toggle("on", b.dataset.k === v));
    renderAll();
  }
  document.querySelectorAll("#viewseg button").forEach(b => b.addEventListener("click", () => setView(b.dataset.k)));
  function renderAll() { calc1(); calc2(); calc3(); renderBullion(); }
  ["mat", "wt", "unit", "purity", "cur1"].forEach(id => $("#" + id).addEventListener("input", calc1));
  ["amt2", "cur2"].forEach(id => $("#" + id).addEventListener("input", calc2));
  ["mA", "mB", "wA"].forEach(id => $("#" + id).addEventListener("input", calc3));
  fillCurrencies(); setView("metals");
  // exchange rates (needs internet; the calculators work in US dollars without them)
  fetch("https://open.er-api.com/v6/latest/USD").then(r => r.json()).then(j => {
    if (j.result !== "success") throw 0;
    RATES = j.rates; fillCurrencies(); renderAll(); $("#rateinfo").textContent = "Exchange rates updated " + (j.time_last_update_utc || "just now") + ".";
  }).catch(() => { $("#rateinfo").textContent = "Could not load exchange rates, so only US dollars are available. Connect to the internet and reload for other currencies."; });
})();

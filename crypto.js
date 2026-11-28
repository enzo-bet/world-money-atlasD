(() => {
  const $ = s => document.querySelector(s);
  const esc = t => String(t).replace(/&/g, "&amp;").replace(/</g, "&lt;");
  const price = {}; COINS.forEach(c => price[c.id] = c.usd);
  let RATES = { USD: 1 };
  const num = (n, d) => isFinite(n) ? n.toLocaleString("en", { maximumFractionDigits: d != null ? d : n >= 100 ? 2 : n >= 1 ? 4 : 8 }) : "n/a";
  const money = (n, cur) => num(n, n >= 100 ? 0 : n >= 1 ? 2 : 6) + " " + cur;
  const res = (big, small, facts) => `<div class="res"><div class="big">${big}</div><div class="muted">${small}</div><ul class="facts">${facts.map(f => `<li>${f}</li>`).join("")}</ul></div>`;
  const p = n => (n !== 0 && Math.abs(n) < 1e-6) ? n.toExponential(3) : num(n);
  // the units a coin can be counted in: whole coin, thousandth, millionth, smallest unit
  const unitsOf = c => [[c.sym, 1], ["m" + c.sym + " (0.001)", 1e-3], ["µ" + c.sym + " (0.000001)", 1e-6], [c.small[0], c.small[1]]].filter((u, i, a) => i < 3 || a.findIndex(x => x[1] === u[1]) === i);
  const names = {}; if (typeof CURRENCIES !== "undefined") CURRENCIES.forEach(c => names[c.c] = c.n);
  const toUSD = (a, cur) => a / (RATES[cur] || 1), fromUSD = (a, cur) => a * (RATES[cur] || 1);
  const goldUSD = typeof METALS !== "undefined" ? METALS.find(m => m.id === "gold").usd : null, OZT = 31.1034768;

  // static content
  $("#ccards").innerHTML = COINS.map(c => `<article><h3><span class="csym">${c.sym}</span>${esc(c.n)} <a class="gbtn" href="https://www.google.com/search?q=${encodeURIComponent(c.n + " cryptocurrency")}" target="_blank" rel="noopener" title="Search Google" aria-label="Search Google">G</a></h3><p>${esc(c.d)}</p><p class="fine">Since ${c.year} · ${esc(c.by)}${c.unit ? " · smallest unit: " + esc(c.unit) : ""}</p>
    <p class="more"><a class="hist" href="https://en.wikipedia.org/w/index.php?search=${encodeURIComponent(c.n.replace(/ \(.*\)/, ""))}" target="_blank" rel="noopener">Read more ↗</a></p></article>`).join("");
  $("#timeline").innerHTML = CRYPTO_TIMELINE.map(([d, t]) => `<li><b>${d}.</b> ${esc(t)}</li>`).join("");
  $("#cbdc").innerHTML = "<thead><tr><th>Country or area</th><th>Digital currency</th><th>Status</th></tr></thead><tbody>" + CBDC.map(r => `<tr><td>${r[0]}</td><td>${r[1]}</td><td>${r[2]}</td></tr>`).join("") + "</tbody>";

  function fill() {
    const codes = Object.keys(RATES).sort(), opts = codes.map(c => `<option value="${c}">${c}${names[c] ? " · " + names[c] : ""}</option>`).join("");
    ["#fiat1", "#fiat2"].forEach(id => { const el = $(id), v = el.value || "USD"; el.innerHTML = opts; el.value = codes.includes(v) ? v : "USD"; });
  }
  const coinOpts = COINS.map(c => `<option value="${c.id}">${c.sym} · ${c.n}</option>`).join("");
  ["#coin1", "#cA", "#cB"].forEach(id => $(id).innerHTML = coinOpts); $("#cB").value = "ethereum";
  function fillUnits(sel, coinSel) { const cn = COINS.find(x => x.id === $(coinSel).value); $(sel).innerHTML = unitsOf(cn).map(([n, f]) => `<option value="${f}">${n}</option>`).join(""); }
  fillUnits("#u1", "#coin1"); fillUnits("#uA", "#cA");
  $("#coin1").addEventListener("input", () => fillUnits("#u1", "#coin1")); $("#cA").addEventListener("input", () => fillUnits("#uA", "#cA"));

  function c1() { // coin to money
    const cn = COINS.find(x => x.id === $("#coin1").value), f = parseFloat($("#u1").value) || 1, ul = $("#u1").selectedOptions[0] ? $("#u1").selectedOptions[0].textContent.replace(/ \(.*\)/, "") : cn.sym;
    const a = parseFloat($("#amt1").value) || 0, cur = $("#fiat1").value, whole = a * f, usd = whole * price[cn.id];
    const facts = [];
    if (cur !== "USD") facts.push(`<b>${money(usd, "USD")}</b>`);
    if (cn.id === "bitcoin") facts.push(`1 BTC = <b>${num(price.bitcoin)} USD</b>`, `1 satoshi = <b>${p(price.bitcoin / 1e8)} USD</b>`);
    else if (f !== 1) facts.push(`= <b>${p(whole)} ${cn.sym}</b>`);
    if (goldUSD && cn.sym !== "USDT" && cn.sym !== "USDC") facts.push(`Same value as <b>${num(usd / goldUSD)} troy oz</b> of gold (${num(usd / goldUSD * OZT)} g), see <a class="hist" href="metals.html">Gold &amp; gems</a>`);
    $("#out1").innerHTML = res(money(fromUSD(usd, cur), cur), `${num(a)} ${ul}`, facts);
    $("#t1").innerHTML = "<thead><tr><th>Currency</th><th>Value</th></tr></thead><tbody>" +
      ["USD", "EUR", "GBP", "CAD", "JPY", "AUD", "CHF", "CNY", "INR", "MXN", "BRL"].filter(k => RATES[k]).map(k => `<tr><td>${k}${names[k] ? " · " + names[k] : ""}</td><td>${money(fromUSD(usd, k), k)}</td></tr>`).join("") + "</tbody>";
  }
  function c2() { // money to coins
    const a = parseFloat($("#amt2").value) || 0, cur = $("#fiat2").value, usd = toUSD(a, cur);
    $("#t2").innerHTML = `<thead><tr><th>Coin</th><th>${money(a, cur)} buys about</th></tr></thead><tbody>` + COINS.map(c => `<tr><td>${c.sym} · ${c.n}</td><td>${price[c.id] ? num(usd / price[c.id]) : "n/a"} ${c.sym}</td></tr>`).join("") + "</tbody>";
  }
  function c3() { // coin to coin
    const A = COINS.find(x => x.id === $("#cA").value), B = COINS.find(x => x.id === $("#cB").value), f = parseFloat($("#uA").value) || 1;
    const ul = $("#uA").selectedOptions[0] ? $("#uA").selectedOptions[0].textContent.replace(/ \(.*\)/, "") : A.sym, a = parseFloat($("#amtA").value) || 0, out = a * f * price[A.id] / price[B.id];
    $("#out3").innerHTML = res(p(out) + " " + B.sym, `same value as ${num(a)} ${ul}`, [`1 ${A.sym} = <b>${p(price[A.id] / price[B.id])} ${B.sym}</b>`, `1 ${B.sym} = <b>${p(price[B.id] / price[A.id])} ${A.sym}</b>`]);
  }
  function renderAll() { c1(); c2(); c3(); }
  ["coin1", "amt1", "u1", "fiat1"].forEach(i => $("#" + i).addEventListener("input", c1));
  ["amt2", "fiat2"].forEach(i => $("#" + i).addEventListener("input", c2));
  ["cA", "cB", "amtA", "uA"].forEach(i => $("#" + i).addEventListener("input", c3));
  fill(); renderAll();

  // live data (needs internet); the snapshot above is used if either download fails
  const status = $("#cstatus");
  fetch("https://open.er-api.com/v6/latest/USD").then(r => r.json()).then(j => { if (j.result === "success") { RATES = j.rates; fill(); renderAll(); } }).catch(() => {});
  fetch("https://api.coingecko.com/api/v3/simple/price?vs_currencies=usd&ids=" + COINS.map(c => c.cg).join(",")).then(r => r.json()).then(j => {
    let n = 0; COINS.forEach(c => { const v = j[c.cg] && j[c.cg].usd; if (v) { price[c.id] = v; n++; } });
    if (!n) throw 0; renderAll(); status.textContent = "Live prices from CoinGecko, loaded " + new Date().toLocaleString() + ".";
  }).catch(() => { status.textContent = "Could not download live prices, so the snapshot from " + CRYPTO_DATE + " is shown."; });
})();

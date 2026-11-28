(() => {
  const $ = s => document.querySelector(s);
  const rows = COMMEM.map((x, i) => ({ ...x, id: i, status: x.s || "unknown" }));
  const statusLabel = s => ({ circulating: "Circulating / legal tender", collector: "Collector issue", unknown: "Status to verify" }[s]);
  const slug = s => "g-" + s.toLowerCase().replace(/[^a-z0-9]+/g, "-");
  const CURNAME = { AUD: "Australian dollar", BRL: "Brazilian real", CAD: "Canadian dollar", CNY: "Chinese yuan", EUR: "Euro", GBP: "Pound sterling",
    JPY: "Japanese yen", ROL: "Romanian leu (old, replaced in 2005)", SGD: "Singapore dollar", THB: "Thai baht", USD: "US dollar" };
  const NICK = {
    "CAD|Coin|0.01": "Penny", "CAD|Coin|0.05": "Nickel", "CAD|Coin|0.1": "Dime", "CAD|Coin|0.25": "Quarter", "CAD|Coin|0.5": "Fifty-cent piece",
    "CAD|Coin|1": "Dollar / Loonie", "CAD|Coin|2": "Toonie",
    "USD|Coin|0.01": "Penny", "USD|Coin|0.05": "Nickel", "USD|Coin|0.1": "Dime", "USD|Coin|0.25": "Quarter", "USD|Coin|0.5": "Half dollar", "USD|Coin|1": "Dollar coin",
    "GBP|Coin|0.5": "50p", "GBP|Coin|2": "£2 coin", "AUD|Coin|0.5": "50 cents", "AUD|Coin|1": "Dollar", "AUD|Coin|2": "Two dollars", "EUR|Coin|2": "2 euro"
  };
  const dvOf = x => { const n = Number(x.dv); return Number.isFinite(n) ? n : 0; };
  const nickOf = x => NICK[`${x.cur}|${x.t}|${dvOf(x)}`] || "";
  const pickKey = x => `${x.cur}|${x.t}|${dvOf(x)}`;
  const curLabel = x => `${CURNAME[x.cur] || x.cur} (${x.cur})`;

  // Two illustrated faces for one issue (generated; not the real artwork)
  function art(x, back) {
    if (x.t === "Coin") {
      const m = x.metal || "silver";
      return coinSVG({ label: x.l, code: String(x.y), country: x.c, currencyName: CURNAME[x.cur] || x.c, subject: back ? x.n : "", back, ring: x.ring || m, core: x.core || m, sides: x.sides });
    }
    const tint = x.tint ? TINT[x.tint] : hslHex(hashHue(x.c), 38, 80);
    return noteSVG({ label: x.l, code: x.c, name: x.c, country: x.c, year: x.y, back, tint, polymer: !!x.poly, title: back ? x.n : "", subject: back ? x.n : "" });
  }

  // How each grouping works: key = what the issue belongs to, sort = order of the groups
  const GROUPS = {
    country:      { key: x => x.c,                       title: k => k,  order: (a, b) => a.localeCompare(b) },
    currency:     { key: x => curLabel(x),               title: k => k,  order: (a, b) => a.localeCompare(b) },
    denomination: { key: x => `${nickOf(x) ? nickOf(x) + " · " : ""}${x.den}${x.t === "Banknote" ? " note" : ""} · ${curLabel(x)}`, title: k => k,
      order: (a, b, g) => CURNAME[g[a][0].cur].localeCompare(CURNAME[g[b][0].cur]) || g[a][0].dv - g[b][0].dv || a.localeCompare(b) }
  };

  let pick = "";
  function renderPicks() {
    const m = {};
    rows.forEach(x => { const k = pickKey(x); (m[k] ||= { x, n: 0 }).n++; });
    const cur = c => (c === "CAD" ? "0" : "1") + (CURNAME[c] || c);
    const list = Object.entries(m).sort((a, b) => cur(a[1].x.cur).localeCompare(cur(b[1].x.cur)) || a[1].x.t.localeCompare(b[1].x.t) || dvOf(a[1].x) - dvOf(b[1].x));
    let last = "", html = `<button type="button" class="tile all${pick ? "" : " on"}" data-k=""><span class="tart"><b>ALL</b></span><span class="tname">All denominations</span><span class="tn">${rows.length}</span></button>`;
    list.forEach(([k, v]) => {
      const h = CURNAME[v.x.cur] || v.x.cur;
      if (h !== last) { html += `<span class="pickhead">${h}</span>`; last = h; }
      const nm = nickOf(v.x), note = v.x.t === "Banknote";
      html += `<button type="button" class="tile${note ? " bill" : ""}${pick === k ? " on" : ""}" data-k="${k}" title="${nm ? nm + " · " : ""}${v.x.den}${note ? " banknote" : " coin"}: ${v.n} issues">
        <span class="tart">${art(v.x, false)}</span><span class="tname">${nm || (note ? "Banknote" : "Coin")}</span><span class="tden">${v.x.den}</span><span class="tn">${v.n}</span></button>`;
    });
    $("#picks").innerHTML = html;
    $("#picks").querySelectorAll("button").forEach(b => b.onclick = () => { pick = b.dataset.k; renderPicks(); render(); });
  }
  function render() {
    const q = $("#search").value.toLowerCase().trim(), kind = $("#kind").value, status = $("#status").value, mode = GROUPS[$("#group").value];
    const found = rows.filter(x => (!pick || pickKey(x) === pick) && (!kind || x.t === kind) && (!status || x.status === status) &&
      [x.c, x.v, x.den, x.cur, CURNAME[x.cur], x.y, x.n, x.d, x.q].join(" ").toLowerCase().includes(q));
    const groups = {};
    found.forEach(x => { (groups[mode.key(x)] ||= []).push(x); });
    const keys = Object.keys(groups).sort((a, b) => mode.order(a, b, groups));
    $("#count").textContent = `${found.length} commemorative issues in ${keys.length} ${keys.length === 1 ? "group" : "groups"}, each in A to Z order`;
    $("#jump").innerHTML = keys.map(k => `<a href="#${slug(k)}" data-open="${slug(k)}">${mode.title(k)} <span>${groups[k].length}</span></a>`).join("");
    const open = keys.length <= 3 || !!q;
    $("#groups").innerHTML = keys.map(k => {
      const items = groups[k].sort((a, b) => a.n.localeCompare(b.n, "en", { numeric: true, sensitivity: "base" }) || a.y - b.y);
      return `<section id="${slug(k)}" class="country-group"><details${open ? " open" : ""}><summary><h2>${mode.title(k)} <small>${items.length}</small></h2></summary>
        <div class="commem-grid">${items.map(x => `
          <article class="commem-card">
            <div class="commem-pair"><figure>${art(x, false)}<figcaption>Front</figcaption></figure><figure>${art(x, true)}<figcaption>Back</figcaption></figure></div>
            <h3>${x.n} <small class="yr">${x.y}</small></h3>
            <p><strong>${x.den}</strong> · ${CURNAME[x.cur] || x.cur} · ${x.c}</p>
            <p>${x.t} · ${statusLabel(x.status)}</p>
            <p>${x.d}</p>
            <p><a href="https://en.wikipedia.org/w/index.php?search=${encodeURIComponent(x.q || x.c)}" target="_blank" rel="noopener">Research this issue ↗</a> <a class="gbtn" href="https://www.google.com/search?q=${encodeURIComponent(x.c + " " + x.n + " " + x.y + " " + x.den + " commemorative")}" target="_blank" rel="noopener" title="Search Google" aria-label="Search Google">G</a></p>
          </article>`).join("")}</div></details></section>`;
    }).join("") || "<p>No matching commemorative records.</p>";
  }
  $("#jump").addEventListener("click", e => { const a = e.target.closest("a[data-open]"); const d = a && document.querySelector("#" + a.dataset.open + " details"); if (d) d.open = true; });
  ["search", "kind", "status", "group"].forEach(id => $("#" + id).addEventListener("input", render));
  renderPicks();
  render();
})();

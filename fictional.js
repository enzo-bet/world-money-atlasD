(function () {
  const METAL = { gold: "#dcb94e", silver: "#cfd3d8", copper: "#c8824f", platinum: "#e4e8ee" };
  const col = c => METAL[c] || c;
  let uid = 0;
  function shade(hex, a) { // lighten (a>0) or darken (a<0)
    const n = parseInt(hex.slice(1), 16); let r = n >> 16, g = (n >> 8) & 255, b = n & 255;
    const f = v => Math.max(0, Math.min(255, Math.round(a > 0 ? v + (255 - v) * a : v * (1 + a))));
    return "#" + [f(r), f(g), f(b)].map(v => v.toString(16).padStart(2, "0")).join("");
  }
  const esc = t => String(t).replace(/&/g, "&amp;").replace(/</g, "&lt;");
  // every shape fits a 100 x 70 box
  function shape(k, c, label) {
    const base = col(c), hi = shade(base, .35), lo = shade(base, -.35), id = "f" + ++uid, ink = shade(base, -.6);
    const grad = `<defs><linearGradient id="${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${hi}"/><stop offset="1" stop-color="${base}"/></linearGradient></defs>`;
    const txt = (y, size) => label.length > 4 ? "" : `<text x="50" y="${y}" text-anchor="middle" font-family="Georgia,serif" font-weight="700" font-size="${size}" fill="${ink}">${esc(label.length > 9 ? label.slice(0, 9) : label)}</text>`;
    if (k === "note") return `${grad}<rect x="6" y="12" width="88" height="46" rx="4" fill="url(#${id})" stroke="${lo}" stroke-width="2"/><rect x="12" y="18" width="76" height="34" rx="2" fill="none" stroke="${lo}" stroke-width="1" stroke-dasharray="3 2"/><circle cx="50" cy="35" r="9" fill="${hi}" stroke="${lo}"/>${txt(39, 11)}`;
    if (k === "gem") return `${grad}<polygon points="50,6 82,24 82,46 50,64 18,46 18,24" fill="url(#${id})" stroke="${lo}" stroke-width="2.5" stroke-linejoin="round"/><polygon points="50,6 66,28 50,64 34,28" fill="${hi}" opacity=".45"/><polyline points="18,24 50,36 82,24 M50,36 50,64" fill="none" stroke="${lo}" stroke-width="1.5"/>`;
    if (k === "ring") return `<circle cx="50" cy="35" r="24" fill="none" stroke="${lo}" stroke-width="12"/><circle cx="50" cy="35" r="24" fill="none" stroke="${base}" stroke-width="8"/><path d="M33 22 A24 24 0 0 1 60 12" stroke="${hi}" stroke-width="3" fill="none" stroke-linecap="round"/>`;
    if (k === "cap") { let p = ""; for (let i = 0; i < 20; i++) { const a = i / 20 * 2 * Math.PI, b = (i + .5) / 20 * 2 * Math.PI; p += `${50 + 29 * Math.cos(a)},${35 + 29 * Math.sin(a)} ${50 + 25 * Math.cos(b)},${35 + 25 * Math.sin(b)} `; } return `${grad}<polygon points="${p}" fill="url(#${id})" stroke="${lo}" stroke-width="1.5" stroke-linejoin="round"/><circle cx="50" cy="35" r="18" fill="none" stroke="${lo}" stroke-width="1"/>${txt(39, 10)}`; }
    if (k === "bar") return `${grad}<polygon points="14,52 86,52 78,22 22,22" fill="url(#${id})" stroke="${lo}" stroke-width="2" stroke-linejoin="round"/><polygon points="22,22 78,22 74,14 26,14" fill="${hi}" stroke="${lo}" stroke-width="1.5" stroke-linejoin="round"/>`;
    if (k === "chip") return `${grad}<rect x="16" y="16" width="68" height="38" rx="6" fill="url(#${id})" stroke="${lo}" stroke-width="2"/><rect x="24" y="24" width="14" height="10" rx="2" fill="${hi}" stroke="${lo}"/><line x1="46" y1="29" x2="76" y2="29" stroke="${lo}" stroke-width="2"/><line x1="24" y1="43" x2="76" y2="43" stroke="${lo}" stroke-width="2"/>`;
    if (k === "bag") return `${grad}<path d="M34 24 Q50 10 66 24 Q84 36 78 54 Q50 66 22 54 Q16 36 34 24Z" fill="url(#${id})" stroke="${lo}" stroke-width="2"/><path d="M38 24 Q50 30 62 24" fill="none" stroke="${lo}" stroke-width="3" stroke-linecap="round"/>${txt(50, 14)}`;
    // coin
    let rim = ""; for (let i = 0; i < 24; i++) { const a = i / 24 * 2 * Math.PI; rim += `<circle cx="${50 + 28 * Math.cos(a)}" cy="${35 + 28 * Math.sin(a)}" r="1.2" fill="${lo}"/>`; }
    return `${grad}<circle cx="50" cy="35" r="32" fill="url(#${id})" stroke="${lo}" stroke-width="2.5"/>${rim}<circle cx="50" cy="35" r="22" fill="none" stroke="${lo}" stroke-width="1.5"/>${txt(39, 11)}`;
  }
  const fig = u => `<figure class="funit"><svg viewBox="0 0 100 70" role="img" aria-label="${esc(u.l)}">${shape(u.k, u.c, u.l)}</svg><figcaption>${esc(u.l)}</figcaption></figure>`;
  const $ = s => document.querySelector(s);
  const EX = f => (typeof FICTIONAL_EXTRA !== "undefined" && FICTIONAL_EXTRA[f.n]) || {};
  // Links go to the Wikipedia passage that mentions the currency: a search finds the article, then a "text fragment" scrolls to and highlights the word.
  const termOf = f => f.n.split(/,| and |\(/)[0].trim();
  const workOf = f => f.src.replace(/[()]/g, " ").replace(/\s+/g, " ").trim();
  const queryOf = f => `${termOf(f)} ${workOf(f)} currency`;
  const searchUrl = f => "https://en.wikipedia.org/w/index.php?fulltext=1&search=" + encodeURIComponent(queryOf(f));
  const frag = t => "#:~:text=" + encodeURIComponent(t).replace(/-/g, "%2D");
  document.addEventListener("click", async e => {
    const a = e.target.closest("a.wlink"); if (!a) return;
    e.preventDefault();
    const win = window.open("about:blank", "_blank"); // opened straight away so pop-up blockers allow it
    const go = u => { if (win) win.location.href = u; else window.location.href = u; };
    try {
      const r = await fetch("https://en.wikipedia.org/w/api.php?action=query&list=search&srlimit=1&srnamespace=0&format=json&origin=*&srsearch=" + encodeURIComponent(a.dataset.q));
      const j = await r.json(), hit = j.query && j.query.search && j.query.search[0];
      if (!hit) throw 0;
      go("https://en.wikipedia.org/wiki/" + encodeURIComponent(hit.title.replace(/ /g, "_")) + frag(a.dataset.term));
    } catch (err) { go(a.href); }
  });
  // The Wikipedia link goes to the page of the book, film or game the currency is from (an exact title opens it; otherwise a search shows the best matches).
  const WTITLE = { "Pokemon": "Pokémon", "Monopoly": "Monopoly (game)", "Fallout": "Fallout (series)", "Cyberpunk": "Cyberpunk (role-playing game)", "Dungeons & Dragons": "Dungeons & Dragons",
    "Super Mario": "Super Mario", "Firefly and Serenity": "Firefly (TV series)", "Elbonia (Dilbert)": "Dilbert", "Destiny": "Destiny (video game)", "Elite": "Elite (video game)", "Halo": "Halo (franchise)",
    "Tamriel (see the Elder Scrolls entry)": "The Elder Scrolls", "Spore": "Spore (2008 video game)", "Dune": "Dune (franchise)", "Lineage": "Lineage (video game series)", "Doctor Who": "Doctor Who", "Stargate SG-1": "Stargate SG-1" };
  const srcTitle = f => { if (WTITLE[f.src]) return WTITLE[f.src]; let t = f.src.split(/ and |, /)[0].replace(/\s*\(.*?\)/g, "").trim(); if (/^(Star Trek: )/.test(t)) t = "Star Trek"; return t; };
  const srcUrl = f => "https://en.wikipedia.org/wiki/Special:Search?go=Go&search=" + encodeURIComponent(srcTitle(f));
  const wiki = q => "https://en.wikipedia.org/w/index.php?search=" + encodeURIComponent(q);
  const PAL = ["#dcb94e","#cfd3d8","#c8824f","#7fa6c9","#3fae5a","#d1453b","#a98bd9","#e0a458","#6cc5b0"];
  const KIND = { c: "coin", n: "note", h: "chip", g: "gem", b: "bar" };
  const hue = s => { let h = 0; for (const ch of s) h = (h * 31 + ch.charCodeAt(0)) >>> 0; return h; };
  const have = new Set(FICTIONAL.map(f => f.n.toLowerCase()));
  FICTIONAL2_RAW.trim().split("\n").forEach(line => {
    const [n, src, t, k, extra] = line.split("|");
    if (!n || have.has(n.toLowerCase())) return;
    const kind = KIND[k] || "coin", c = kind === "note" ? "#cfe0c4" : PAL[hue(n) % PAL.length];
    FICTIONAL.push({ n, src, t, units: [{ l: n, k: kind, c }], d: extra || ("A fictional currency from " + src + "."), q: n + " " + src });
  });
  const key = s => s.toLowerCase().replace(/^(the|a|an)\s+/, "").replace(/^[^a-z0-9]+/, "");
  const types = [...new Set(FICTIONAL.map(f => f.t))].sort();
  $("#ftype").innerHTML = '<option value="">All kinds of source</option>' + types.map(t => `<option>${t}</option>`).join("");
  function render() {
    const q = $("#fsearch").value.toLowerCase().trim(), t = $("#ftype").value;
    const list = FICTIONAL.filter(f => (!t || f.t === t) && [f.n, f.src, f.t, f.d].join(" ").toLowerCase().includes(q))
      .sort((a, b) => key(a.n).localeCompare(key(b.n)));
    $("#fcount").textContent = `${list.length} fictional currenc${list.length === 1 ? "y" : "ies"}`;
    $("#fcards").innerHTML = list.map(f => `<article class="fcard">
      <div class="funits">${f.units.map(fig).join("")}</div>
      <h3>${esc(f.n)} <span class="badge Fictional">${esc(f.t)}</span></h3>
      <p class="where">From ${esc(f.src)}</p><p>${esc(f.d)}</p>
      ${(EX(f).facts||[]).length ? `<p class="facts">${EX(f).facts.map(x => `<span>${esc(x)}</span>`).join("")}</p>` : ""}
      <p class="flinks"><a class="hist" href="${srcUrl(f)}" target="_blank" rel="noopener">${esc(srcTitle(f))} on Wikipedia ↗</a><a class="hist" href="https://en.wikipedia.org/wiki/Special:Search?fulltext=1&search=${encodeURIComponent(termOf(f) + " " + srcTitle(f) + " currency")}" target="_blank" rel="noopener">${esc(termOf(f))} on Wikipedia ↗</a>${EX(f).f ? ` <a class="hist" href="${EX(f).f[1]}" target="_blank" rel="noopener">${esc(EX(f).f[0])} · wiki ↗</a>` : ""} <a class="gbtn" href="https://www.google.com/search?q=${encodeURIComponent(termOf(f) + " " + workOf(f) + " currency")}" target="_blank" rel="noopener" title="Search Google" aria-label="Search Google">G</a></p></article>`).join("");
  }
  $("#fsearch").addEventListener("input", render); $("#ftype").addEventListener("change", render);
  render();
})();

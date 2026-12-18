/* World Money Atlas: interactive currency globe.
   Needs d3, topojson-client and globe-data.js. */
(function () {
  "use strict";
  var MIN_YEAR = 1900, MAX_YEAR = 2026;
  var AGE_STEPS = [
    [5, "#f43f5e", "Under 5 years"], [15, "#fb923c", "5 to 15 years"], [30, "#facc15", "15 to 30 years"],
    [60, "#4ade80", "30 to 60 years"], [100, "#22d3ee", "60 to 100 years"], [Infinity, "#818cf8", "Over 100 years"]
  ];
  var PALETTE = ["#64748b", "#7c8ea3", "#8a7f6f", "#6f8a7a", "#7d6f8a", "#8a6f74", "#6f7f8a", "#857a5c", "#5c7a85", "#7a5c85", "#6b8a5c", "#8a755c"];

  var canvas = document.getElementById("globe");
  var ctx = canvas.getContext("2d");
  var wrap = document.getElementById("globe-wrap");
  var tip = document.getElementById("globe-tip");
  var slider = document.getElementById("year");
  var yearOut = document.getElementById("year-out");
  var playBtn = document.getElementById("play");
  var modeSel = document.getElementById("mode");
  var legend = document.getElementById("legend");
  var panel = document.getElementById("country-panel");
  var search = document.getElementById("country-search");
  var list = document.getElementById("country-list");

  var year = MAX_YEAR, mode = "currency", features = [], borders = null, selected = null, hovered = null;
  var projection = d3.geoOrthographic().clipAngle(90).precision(0.4).rotate([-10, -25]);
  var path = d3.geoPath(projection, ctx);
  var graticule = d3.geoGraticule10();
  var baseScale = 1, zoom = 1, autoSpin = true, playing = null, width = 0, height = 0, dpr = 1;

  function keyOf(f) {
    var id = f.id != null ? String(f.id).padStart(3, "0") : "";
    if (GLOBE_HISTORY[id]) return id;
    var n = f.properties && f.properties.name;
    return GLOBE_HISTORY[n] ? n : null;
  }
  function historyOf(f) { var k = keyOf(f); return k ? GLOBE_HISTORY[k] : null; }
  function currencyAt(f, y) {
    var h = historyOf(f); if (!h) return null;
    for (var i = h.length - 1; i >= 0; i--) {
      var e = h[i];
      if (y >= e[1] && (e[2] == null || y < e[2])) return e;
    }
    return null;
  }
  function hash(s) { var h = 0; for (var i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) | 0; return Math.abs(h); }
  function colorFor(f) {
    var e = currencyAt(f, year);
    if (!e) return null;
    if (e[3] === "NONE") return "#1f2937";
    if (mode === "age") {
      var age = year - e[1];
      for (var i = 0; i < AGE_STEPS.length; i++) if (age < AGE_STEPS[i][0]) return AGE_STEPS[i][1];
    }
    var s = GLOBE_SHARED[e[3]];
    return s && sharedNow[e[3]] ? s[0] : PALETTE[hash(e[3]) % PALETTE.length];
  }
  var sharedNow = {};
  function countShared() {
    var counts = {};
    features.forEach(function (f) { var e = currencyAt(f, year); if (e && GLOBE_SHARED[e[3]]) counts[e[3]] = (counts[e[3]] || 0) + 1; });
    sharedNow = {};
    Object.keys(counts).forEach(function (k) { if (counts[k] > 1) sharedNow[k] = counts[k]; });
  }

  function resize() {
    var r = wrap.getBoundingClientRect();
    width = r.width; height = Math.max(360, Math.min(r.width, window.innerHeight * 0.72));
    dpr = window.devicePixelRatio || 1;
    canvas.width = width * dpr; canvas.height = height * dpr;
    canvas.style.width = width + "px"; canvas.style.height = height + "px";
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    baseScale = Math.min(width, height) / 2 - 12;
    projection.translate([width / 2, height / 2]).scale(baseScale * zoom);
    draw();
  }

  function draw() {
    ctx.clearRect(0, 0, width, height);
    var r = projection.scale(), c = projection.translate();
    var g = ctx.createRadialGradient(c[0] - r * 0.3, c[1] - r * 0.35, r * 0.1, c[0], c[1], r);
    g.addColorStop(0, "#16314f"); g.addColorStop(1, "#0a1628");
    ctx.beginPath(); path({ type: "Sphere" }); ctx.fillStyle = g; ctx.fill();
    ctx.beginPath(); path(graticule); ctx.strokeStyle = "rgba(148,163,184,.10)"; ctx.lineWidth = 0.6; ctx.stroke();
    for (var i = 0; i < features.length; i++) {
      var f = features[i], col = colorFor(f);
      ctx.beginPath(); path(f);
      ctx.fillStyle = col || "#2a3446";
      ctx.globalAlpha = col ? 0.95 : 0.6; ctx.fill(); ctx.globalAlpha = 1;
    }
    if (borders) { ctx.beginPath(); path(borders); ctx.strokeStyle = "rgba(10,17,32,.85)"; ctx.lineWidth = 0.6; ctx.stroke(); }
    if (hovered && hovered !== selected) { ctx.beginPath(); path(hovered); ctx.strokeStyle = "rgba(255,255,255,.75)"; ctx.lineWidth = 1.2; ctx.stroke(); }
    if (selected) { ctx.beginPath(); path(selected); ctx.strokeStyle = "#e2bd6e"; ctx.lineWidth = 2.2; ctx.stroke(); }
    ctx.beginPath(); path({ type: "Sphere" }); ctx.strokeStyle = "rgba(226,189,110,.35)"; ctx.lineWidth = 1; ctx.stroke();
  }

  function featureAt(x, y) {
    var p = projection.invert([x, y]);
    if (!p || isNaN(p[0])) return null;
    var c = projection.rotate(); var d = d3.geoDistance(p, [-c[0], -c[1]]);
    if (d > Math.PI / 2) return null;
    for (var i = 0; i < features.length; i++) if (d3.geoContains(features[i], p)) return features[i];
    return null;
  }

  function nameOf(f) { return (f && f.properties && f.properties.name) || "Unknown"; }

  function renderLegend() {
    var html = "";
    if (mode === "age") {
      html = AGE_STEPS.map(function (s) { return '<li><i style="background:' + s[1] + '"></i>' + s[2] + "</li>"; }).join("");
      html += '<li><i style="background:#2a3446"></i>No data</li>';
    } else {
      var counts = sharedNow;
      var keys = Object.keys(counts).sort(function (a, b) { return counts[b] - counts[a]; });
      html = keys.map(function (k) { return '<li><i style="background:' + GLOBE_SHARED[k][0] + '"></i>' + GLOBE_SHARED[k][1] + ' <span class="muted">(' + counts[k] + ")</span></li>"; }).join("");
      html += '<li><i class="mix"></i>National currency (one country)</li><li><i style="background:#2a3446"></i>No data</li>';
    }
    legend.innerHTML = html;
  }

  function fmtRange(e) { return e[1] + " – " + (e[2] == null ? "today" : e[2]); }

  function renderPanel() {
    if (!selected) {
      panel.innerHTML = '<div class="empty-panel"><p class="kicker">Click a country</p><p>Spin the globe and click any country to see every currency it has used since 1900. Move the timeline to see what was in people\'s pockets in a given year.</p></div>';
      return;
    }
    var h = historyOf(selected), now = currencyAt(selected, year);
    var html = '<p class="kicker">Country</p><h2>' + nameOf(selected) + "</h2>";
    if (!h) { panel.innerHTML = html + '<p class="muted">No currency history has been added for this place yet.</p>'; return; }
    html += '<div class="now"><span class="muted">In ' + year + ":</span> " + (now ? "<b>" + now[0] + "</b>" : "<b>no data</b>") + "</div>";
    html += '<p><button type="button" class="btn primary show-money">Show the money</button></p>';
    html += '<ol class="ctimeline">';
    h.slice().reverse().forEach(function (e) {
      var col = GLOBE_SHARED[e[3]] ? GLOBE_SHARED[e[3]][0] : PALETTE[hash(e[3]) % PALETTE.length]; /* panel keeps the currency's own colour */
      if (e[3] === "NONE") col = "#1f2937";
      var start = Math.max(e[1], MIN_YEAR), end = e[2] == null ? MAX_YEAR : e[2];
      var left = ((start - MIN_YEAR) / (MAX_YEAR - MIN_YEAR)) * 100, w = Math.max(1.5, ((end - start) / (MAX_YEAR - MIN_YEAR)) * 100);
      var isNow = now === e, current = e[2] == null;
      html += '<li class="' + (isNow ? "on" : "") + '"><div class="ct-head"><span class="sw" style="background:' + col + '"></span><b>' + e[0] + "</b>" +
        (current ? '<span class="tag cur">In use</span>' : '<span class="tag old">Former</span>') + "</div>" +
        '<div class="ct-meta">' + fmtRange(e) + (/^[A-Z]{3}$/.test(e[3]) ? ' · <code>' + e[3] + "</code>" : "") + "</div>" +
        '<div class="ct-bar"><span style="left:' + left + "%;width:" + w + "%;background:" + col + '"></span><em style="left:' + ((year - MIN_YEAR) / (MAX_YEAR - MIN_YEAR)) * 100 + '%"></em></div></li>';
    });
    html += "</ol>";
    var cur = h[h.length - 1];
    if (cur && cur[2] == null && /^[A-Z]{3}$/.test(cur[3])) html += '<p class="more"><a class="btn" href="index.html#catalogue">See its coins and notes in the catalogue</a></p>';
    panel.innerHTML = html;
  }

  function setYear(y) {
    year = Math.max(MIN_YEAR, Math.min(MAX_YEAR, y | 0));
    slider.value = year; yearOut.textContent = year;
    slider.style.setProperty("--pct", ((year - MIN_YEAR) / (MAX_YEAR - MIN_YEAR)) * 100 + "%");
    countShared(); renderLegend(); renderPanel(); draw();
  }

  function flyTo(f) {
    var target = d3.geoCentroid(f), start = projection.rotate(), end = [-target[0], -target[1] * 0.85, 0];
    var interp = d3.interpolate(start, end);
    autoSpin = false;
    d3.transition().duration(900).tween("rotate", function () { return function (t) { projection.rotate(interp(t)); draw(); }; });
  }

  function select(f, fly) { selected = f; renderPanel(); draw(); if (f && fly) flyTo(f); if (f && historyOf(f)) openMoney(f); }

  // ----- money window -----
  var modal = document.getElementById("money-modal");
  var modalBody = document.getElementById("money-body");
  var lastFocus = null;
  function findCurrency(code) {
    var list = [];
    if (typeof CURRENCIES !== "undefined") list = list.concat(CURRENCIES);
    if (typeof HISTORIC !== "undefined") list = list.concat(HISTORIC);
    for (var i = 0; i < list.length; i++) if (list[i].c === code) return list[i];
    return null;
  }
  function sideHTML(c, kind, v, side) {
    var rel = (typeof folderName === "function" ? folderName(c) : c.c) + "/" + (kind === "note" ? "Banknotes" : "Coins") + "/" + v + "-" + side + ".png";
    if (typeof PHOTOS !== "undefined" && PHOTOS.has("ai/" + rel.slice(0, -4))) {
      return '<img loading="lazy" alt="' + side + ' (photo)" src="images-photo/ai/' + rel.slice(0, -4).split("/").map(encodeURIComponent).join("/") + '.jpg">';
    }
    var cp = typeof commonsPhoto === "function" && commonsPhoto("ai/" + rel.slice(0, -4));
    if (cp) return '<img loading="lazy" alt="' + side + ' (photo)" title="' + cp.credit.replace(/"/g, "&quot;") + '" src="' + cp.src + '">';
    if (typeof AI_IMAGES !== "undefined" && AI_IMAGES.has(rel)) {
      return '<img loading="lazy" alt="' + side + '" src="images-ai/' + rel.split("/").map(encodeURIComponent).join("/") + '">';
    }
    try { return illustrate(c, kind, v, side).svg; } catch (err) { return '<div class="noart">' + v + "</div>"; }
  }
  function denomCards(c, kind, values) {
    return values.map(function (v) {
      var label = typeof denomLabel === "function" ? denomLabel(c, v) : v;
      return '<figure class="money-card ' + kind + '"><div class="faces"><div>' + sideHTML(c, kind, v, "front") + "<small>Front</small></div><div>" +
        sideHTML(c, kind, v, "back") + "<small>Back</small></div></div><figcaption>" + label + "</figcaption></figure>";
    }).join("");
  }
  function renderMoney(f, entry, setKey) {
    var h = historyOf(f), c = findCurrency(entry[3]);
    var hasOwn = c && ((c.notes && c.notes.length) || (c.coins && c.coins.length));
    var sets = (typeof WMAExtra !== "undefined" && window.EXTRA_IMAGES) ? WMAExtra.available(entry[3]) : [];
    var isFormer = entry[2] != null;
    var hasFormerSet = sets.some(function (s) { return s[0] === "former"; });
    if (setKey == null) setKey = (isFormer && hasFormerSet) ? "former" : (!hasOwn && sets.length) ? sets[0][0] : "";
    var chips = h.slice().reverse().map(function (e, i) {
      return '<button type="button" class="mchip' + (e === entry ? " on" : "") + '" data-i="' + (h.length - 1 - i) + '">' + e[0] + ' <span>' + fmtRange(e) + "</span></button>";
    }).join("");
    var html = '<div class="money-head"><div><p class="kicker">Money of</p><h2 id="money-title">' + nameOf(f) + '</h2></div><button type="button" class="money-close" aria-label="Close">×</button></div>' +
      '<div class="mchips" role="tablist" aria-label="Currencies used">' + chips + "</div>" +
      '<div class="money-sub"><b>' + entry[0] + "</b> · " + fmtRange(entry) + (entry[2] == null ? ' <span class="tag cur">In use</span>' : ' <span class="tag old">Former</span>') + "</div>";
    if (typeof WMAExtra !== "undefined" && window.EXTRA_IMAGES) html += WMAExtra.commemLink(entry[3]);
    if (sets.length) {
      var tabList = (hasOwn ? [["", isFormer ? "Overview" : "Current"]] : []).concat(sets);
      html += '<div class="settabs">' + tabList.map(function (s) {
        return '<button type="button" data-set="' + s[0] + '" class="' + (setKey === s[0] ? "on" : "") + '">' + s[1] + (s[0] ? " <span>" + WMAExtra.count(s[0], entry[3]) + "</span>" : "") + "</button>";
      }).join("") + "</div>";
    }
    var hasArt = hasOwn;
    if (setKey) {
      html += WMAExtra.render(setKey, entry[3], "");
      html += '<p class="muted fine">Pictures are illustrations, not the real artwork.</p>';
    } else if (hasArt) {
      if (c.notes && c.notes.length) html += "<h3>Banknotes</h3><div class=\"money-grid notes\">" + denomCards(c, "note", c.notes) + "</div>";
      if (c.coins && c.coins.length) html += "<h3>Coins</h3><div class=\"money-grid coins\">" + denomCards(c, "coin", c.coins) + "</div>";
      html += '<p class="muted fine">Pictures are illustrations, not the real artwork.</p>';
    } else {
      html += '<div class="money-empty"><p>Pictures of this currency are coming soon.</p><p class="muted">Pick another currency above, or read about it on <a class="hist" target="_blank" rel="noopener" href="https://en.wikipedia.org/w/index.php?search=' + encodeURIComponent(entry[0]) + '">Wikipedia ↗</a>.</p></div>';
    }
    modalBody.innerHTML = html;
    modalBody.querySelector(".money-close").addEventListener("click", closeMoney);
    modalBody.querySelectorAll(".mchip").forEach(function (b) { b.addEventListener("click", function () { renderMoney(f, h[+b.dataset.i]); }); });
    modalBody.querySelectorAll(".settabs button").forEach(function (b) { b.addEventListener("click", function () { renderMoney(f, entry, b.dataset.set); }); });
    modalState = { f: f, entry: entry };
  }
  var modalState = null;
  function openMoney(f) {
    var h = historyOf(f); if (!h) return;
    var entry = currencyAt(f, year) || h[h.length - 1];
    lastFocus = document.activeElement;
    renderMoney(f, entry);
    modal.hidden = false; document.body.classList.add("modal-open");
    var btn = modalBody.querySelector(".money-close"); if (btn) btn.focus();
    if (typeof WMAExtra !== "undefined" && !window.EXTRA_IMAGES) {
      WMAExtra.load(function () { if (!modal.hidden && modalState && modalState.f === f) renderMoney(f, modalState.entry); });
    }
  }
  function closeMoney() { modal.hidden = true; document.body.classList.remove("modal-open"); if (lastFocus && lastFocus.focus) lastFocus.focus(); }
  modal.addEventListener("click", function (ev) { if (ev.target === modal) closeMoney(); });
  document.addEventListener("keydown", function (ev) { if (ev.key === "Escape" && !modal.hidden) closeMoney(); });
  panel.addEventListener("click", function (ev) { if (ev.target.closest && ev.target.closest(".show-money") && selected) openMoney(selected); });

  // ----- interaction -----
  var dragStart = null, moved = false;
  canvas.addEventListener("pointerdown", function (ev) {
    canvas.setPointerCapture(ev.pointerId);
    dragStart = { x: ev.clientX, y: ev.clientY, rot: projection.rotate() }; moved = false; autoSpin = false;
  });
  canvas.addEventListener("pointermove", function (ev) {
    var rect = canvas.getBoundingClientRect(), x = ev.clientX - rect.left, y = ev.clientY - rect.top;
    if (dragStart) {
      var dx = ev.clientX - dragStart.x, dy = ev.clientY - dragStart.y;
      if (Math.abs(dx) + Math.abs(dy) > 3) moved = true;
      var k = 75 / projection.scale();
      projection.rotate([dragStart.rot[0] + dx * k, Math.max(-85, Math.min(85, dragStart.rot[1] - dy * k)), 0]);
      tip.hidden = true; draw(); return;
    }
    var f = featureAt(x, y);
    if (f !== hovered) { hovered = f; draw(); }
    if (f) {
      var e = currencyAt(f, year);
      tip.innerHTML = "<b>" + nameOf(f) + "</b><span>" + (e ? e[0] : "No data") + "</span>";
      tip.style.left = x + "px"; tip.style.top = y + "px"; tip.hidden = false; canvas.style.cursor = "pointer";
    } else { tip.hidden = true; canvas.style.cursor = "grab"; }
  });
  canvas.addEventListener("pointerup", function (ev) {
    var rect = canvas.getBoundingClientRect();
    if (dragStart && !moved) select(featureAt(ev.clientX - rect.left, ev.clientY - rect.top), false);
    dragStart = null;
  });
  canvas.addEventListener("pointerleave", function () { hovered = null; tip.hidden = true; draw(); });
  canvas.addEventListener("wheel", function (ev) {
    ev.preventDefault();
    zoom = Math.max(0.8, Math.min(6, zoom * (ev.deltaY < 0 ? 1.12 : 1 / 1.12)));
    projection.scale(baseScale * zoom); draw();
  }, { passive: false });
  document.getElementById("zoom-in").addEventListener("click", function () { zoom = Math.min(6, zoom * 1.3); projection.scale(baseScale * zoom); draw(); });
  document.getElementById("zoom-out").addEventListener("click", function () { zoom = Math.max(0.8, zoom / 1.3); projection.scale(baseScale * zoom); draw(); });

  slider.addEventListener("input", function () { stop(); setYear(+slider.value); });
  modeSel.addEventListener("change", function () { mode = modeSel.value; renderLegend(); draw(); });
  document.querySelectorAll("[data-year]").forEach(function (b) { b.addEventListener("click", function () { stop(); setYear(+b.dataset.year); }); });

  function stop() { if (playing) { clearInterval(playing); playing = null; playBtn.textContent = "▶ Play"; playBtn.setAttribute("aria-pressed", "false"); } }
  playBtn.addEventListener("click", function () {
    if (playing) return stop();
    if (year >= MAX_YEAR) setYear(MIN_YEAR);
    playBtn.textContent = "❚❚ Pause"; playBtn.setAttribute("aria-pressed", "true");
    playing = setInterval(function () { if (year >= MAX_YEAR) return stop(); setYear(year + 1); }, 220);
  });

  search.addEventListener("change", function () {
    var q = search.value.trim().toLowerCase();
    var f = features.find(function (x) { return nameOf(x).toLowerCase() === q; }) || features.find(function (x) { return nameOf(x).toLowerCase().indexOf(q) === 0; });
    if (f) select(f, true);
  });

  function spin() {
    if (autoSpin && !dragStart) { var r = projection.rotate(); projection.rotate([r[0] + 0.12, r[1], r[2]]); draw(); }
    requestAnimationFrame(spin);
  }

  window.addEventListener("resize", resize);

  fetch("https://cdn.jsdelivr.net/npm/world-atlas@2.0.2/countries-50m.json")
    .then(function (r) { return r.json(); })
    .then(function (world) {
      features = topojson.feature(world, world.objects.countries).features.filter(function (f) { return nameOf(f) !== "Antarctica"; });
      borders = topojson.mesh(world, world.objects.countries, function (a, b) { return a !== b; });
      list.innerHTML = features.map(nameOf).sort().map(function (n) { return '<option value="' + n.replace(/"/g, "&quot;") + '">'; }).join("");
      document.getElementById("globe-loading").hidden = true;
      resize(); setYear(MAX_YEAR); requestAnimationFrame(spin);
    })
    .catch(function () { document.getElementById("globe-loading").textContent = "The world map could not be loaded. Check your connection and refresh the page."; });

  renderPanel();
})();

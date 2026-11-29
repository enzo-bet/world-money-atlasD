/* Commemorative designs page: browse illustrated commemorative coins and notes by currency.
   The address can name a currency (commemorative.html#EUR). */
(function () {
  "use strict";
  var $ = function (s) { return document.querySelector(s); };
  var listEl = $("#cm-cur-list"), body = $("#xc-body"), jump = $("#cm-jump");
  if (!listEl || !body || typeof WMAExtra === "undefined") return;
  var kind = "", query = "", curQuery = "", data = [];

  function esc(s) { return String(s).replace(/[&<>"]/g, function (m) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[m]; }); }
  function current() { return decodeURIComponent((location.hash || "").slice(1)).toUpperCase(); }
  function slug(s, i) { return "s" + i + "-" + String(s).toLowerCase().replace(/[^a-z0-9]+/g, "-").slice(0, 40); }
  function url(folder, k, series, label, side) {
    var parts = ["commem", folder, k === "n" ? "Banknotes" : "Coins"];
    if (series) parts.push(series);
    parts.push(label + "-" + side + ".png");
    return "images-extra/" + parts.map(encodeURIComponent).join("/");
  }
  function hue(s) { var h = 0; for (var i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) % 360; return h; }

  function renderList() {
    var code = current(), q = curQuery.toLowerCase();
    listEl.innerHTML = data.filter(function (x) { return !q || (x[1] + " " + x[0]).toLowerCase().indexOf(q) >= 0; }).map(function (x) {
      return '<a href="#' + encodeURIComponent(x[0]) + '" class="' + (x[0] === code ? "on" : "") + '"><span class="cm-badge" style="--h:' + hue(x[0]) + '">' + esc(x[0].slice(0, 3)) +
        '</span><span class="cm-name">' + esc(x[1]) + '</span><span class="cm-n">' + x[2] + "</span></a>";
    }).join("") || '<p class="muted">No currency matches.</p>';
  }

  function renderMain(scroll) {
    var code = current(), pick = data.filter(function (x) { return x[0] === code; })[0];
    if (!pick) { pick = data[0]; if (!pick) return; history.replaceState(null, "", "#" + pick[0]); code = pick[0]; }
    var folder = WMAExtra.folderFor("commem", code), groups = window.EXTRA_IMAGES.commem[folder] || [];
    var q = query.toLowerCase();
    var shown = groups.map(function (g, i) {
      var items = g[2].filter(function (it) { return !q || (it[0] + " " + g[1]).toLowerCase().indexOf(q) >= 0; });
      return { k: g[0], series: g[1], items: items, id: slug(g[1] || (g[0] === "n" ? "banknotes" : "coins"), i) };
    }).filter(function (g) { return g.items.length && (!kind || (kind === "note" ? g.k === "n" : g.k === "c")); })
      .sort(function (a, b) { return a.k === b.k ? 0 : a.k === "n" ? -1 : 1; });
    var n = shown.reduce(function (s, g) { return s + g.items.length; }, 0);
    $("#xc-title").textContent = pick[1];
    $("#cm-kicker").textContent = code + " · commemoratives";
    $("#cm-sub").textContent = n + (n === 1 ? " issue" : " issues") + " in " + shown.length + (shown.length === 1 ? " series" : " series") + (q ? ' matching "' + query + '"' : "");
    jump.innerHTML = shown.length > 1 ? shown.map(function (g) {
      return '<a href="#' + g.id + '" data-id="' + g.id + '">' + esc(g.series || (g.k === "n" ? "Banknotes" : "Coins")) + " <span>" + g.items.length + "</span></a>";
    }).join("") : "";
    body.innerHTML = shown.map(function (g, gi) {
      var cards = g.items.map(function (it) {
        var f = it[1].indexOf("f") >= 0 ? url(folder, g.k, g.series, it[0], "front") : "", b = it[1].indexOf("b") >= 0 ? url(folder, g.k, g.series, it[0], "back") : "";
        var label = it[0].replace(/-+$/, ""), year = (label.match(/^(\d{4})\s/) || [])[1] || "";
        return '<button type="button" class="cm-card ' + (g.k === "n" ? "note" : "coin") + '" data-f="' + f + '" data-b="' + b + '" data-cap="' + esc(label) + '">' +
          '<span class="cm-faces">' + (f ? '<img loading="lazy" decoding="async" alt="" src="' + f + '">' : "") + (b ? '<img loading="lazy" decoding="async" alt="" src="' + b + '">' : "") + "</span>" +
          (year ? '<span class="cm-year">' + year + "</span>" : "") + '<span class="cm-cap">' + esc(year ? label.slice(5) : label) + "</span></button>";
      }).join("");
      return '<details class="xseries cm-series" id="' + g.id + '"' + (gi < 4 || q ? " open" : "") + '><summary><span class="xkind">' + (g.k === "n" ? "Banknotes" : "Coins") + "</span> " +
        esc(g.series || "") + ' <span class="xcount">' + g.items.length + "</span></summary><div class=\"cm-grid " + (g.k === "n" ? "notes" : "coins") + '">' + cards + "</div></details>";
    }).join("") || '<p class="muted cm-empty">Nothing matches. Try another word, or switch between coins and banknotes.</p>';
    renderList();
    if (scroll) $("#illustrated").scrollIntoView({ behavior: "smooth", block: "start" });
  }

  // series jump chips open and scroll to the series
  jump.addEventListener("click", function (e) {
    var a = e.target.closest("a[data-id]"); if (!a) return;
    e.preventDefault(); var d = document.getElementById(a.dataset.id); if (!d) return;
    d.open = true; d.scrollIntoView({ behavior: "smooth", block: "start" });
  });
  $("#cm-kind").addEventListener("click", function (e) {
    var b = e.target.closest("button"); if (!b) return;
    kind = b.dataset.k; this.querySelectorAll("button").forEach(function (x) { x.classList.toggle("on", x === b); }); renderMain(false);
  });
  $("#cm-search").addEventListener("input", function () { query = this.value.trim(); renderMain(false); });
  $("#cm-cur-search").addEventListener("input", function () { curQuery = this.value.trim(); renderList(); });

  // enlarge a coin or note
  var lb = $("#cm-lightbox");
  body.addEventListener("click", function (e) {
    var c = e.target.closest(".cm-card"); if (!c) return;
    lb.querySelector(".cm-lb-faces").innerHTML = [c.dataset.f, c.dataset.b].filter(Boolean).map(function (s, i) {
      return '<figure><img alt="" src="' + s + '"><figcaption>' + (i === 0 && c.dataset.f ? "Front" : "Back") + "</figcaption></figure>";
    }).join("");
    lb.querySelector(".cm-lb-cap").textContent = c.dataset.cap;
    lb.hidden = false; document.body.classList.add("modal-open"); lb.querySelector(".cm-lb-close").focus();
  });
  function closeLb() { lb.hidden = true; document.body.classList.remove("modal-open"); }
  lb.addEventListener("click", function (e) { if (e.target === lb || e.target.closest(".cm-lb-close")) closeLb(); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && !lb.hidden) closeLb(); });

  WMAExtra.load(function () {
    data = WMAExtra.list("commem");
    var issues = 0, series = 0;
    Object.keys(window.EXTRA_IMAGES.commem || {}).forEach(function (f) { window.EXTRA_IMAGES.commem[f].forEach(function (g) { series++; issues += g[2].length; }); });
    $("#cm-n-cur").textContent = data.length; $("#cm-n-issues").textContent = issues.toLocaleString("en"); $("#cm-n-series").textContent = series.toLocaleString("en");
    renderMain(!!current());
  });
  window.addEventListener("hashchange", function () {
    var h = current(); if (!data.some(function (x) { return x[0] === h; })) return; // series anchors are not currencies
    query = ""; $("#cm-search").value = ""; renderMain(true);
  });
})();

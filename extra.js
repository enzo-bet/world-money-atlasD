/* World Money Atlas: extra illustration sets (older designs, variants, withdrawn, commemoratives, former currencies).
   Shared by the catalogue (app.js) and the globe (globe.js). The index is loaded only when first needed. */
(function () {
  "use strict";
  var SETS = [
    ["variants", "Design variants"],
    ["older", "Older designs"],
    ["withdrawn", "Withdrawn"],
    ["commem", "Commemoratives"],
    ["former", "Notes and coins"]
  ];
  var ALIAS = { XPF: "CFP" };
  var loading = null, waiters = [];

  function load(cb) {
    if (window.EXTRA_IMAGES) return cb();
    waiters.push(cb);
    if (loading) return;
    loading = document.createElement("script");
    loading.src = "images-extra/index.js";
    loading.onload = loading.onerror = function () { var w = waiters; waiters = []; w.forEach(function (f) { f(); }); };
    document.head.appendChild(loading);
  }

  function folderFor(set, code) {
    var t = window.EXTRA_IMAGES && window.EXTRA_IMAGES[set];
    if (!t || !code) return null;
    var want = ALIAS[code] || code;
    for (var f in t) if (Object.prototype.hasOwnProperty.call(t, f) && f.split(" ")[0] === want) return f;
    return null;
  }

  // sets shown as tabs (commemoratives are linked to their own page instead)
  function available(code) {
    return SETS.filter(function (s) { return s[0] !== "commem" && folderFor(s[0], code); });
  }

  // link to this currency's commemoratives on the Commemorative designs page ("" if none)
  function commemLink(code) {
    var n = count("commem", code);
    if (!n) return "";
    var key = ALIAS[code] || code;
    return '<a class="commem-link" href="commemorative.html#' + encodeURIComponent(key) + '">Commemorative coins and notes <span>' + n + "</span> →</a>";
  }

  function count(set, code) {
    var f = folderFor(set, code); if (!f) return 0;
    return window.EXTRA_IMAGES[set][f].reduce(function (n, g) { return n + g[2].length; }, 0);
  }

  function url(set, folder, kind, series, label, side) {
    var parts = [set, folder, kind === "n" ? "Banknotes" : "Coins"];
    if (series) parts.push(series);
    parts.push(label + "-" + side + ".png");
    return "images-extra/" + parts.map(encodeURIComponent).join("/");
  }

  function escHTML(s) { return String(s).replace(/[&<>"]/g, function (m) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[m]; }); }

  function face(src, side) {
    return src ? '<div><img loading="lazy" decoding="async" alt="' + side + '" src="' + src + '"><small>' + (side === "front" ? "Front" : "Back") + "</small></div>" : "";
  }

  // kindFilter: "" (all), "coin" or "note"
  function render(set, code, kindFilter) {
    var folder = folderFor(set, code);
    if (!folder) return '<p class="muted">No pictures in this set yet.</p>';
    var groups = window.EXTRA_IMAGES[set][folder].filter(function (g) {
      return !kindFilter || (kindFilter === "note" ? g[0] === "n" : g[0] === "c");
    });
    if (!groups.length) return '<p class="muted">Nothing to show for this filter.</p>';
    // banknotes first, then coins
    groups = groups.slice().sort(function (a, b) { return a[0] === b[0] ? 0 : a[0] === "n" ? -1 : 1; });
    return groups.map(function (g, gi) {
      var kind = g[0], series = g[1], items = g[2];
      var cards = items.map(function (it) {
        var label = it[0], flag = it[1];
        var f = flag.indexOf("f") >= 0 ? url(set, folder, kind, series, label, "front") : null;
        var b = flag.indexOf("b") >= 0 ? url(set, folder, kind, series, label, "back") : null;
        return '<figure class="xcard ' + (kind === "n" ? "note" : "coin") + '"><div class="faces' + (f && b ? "" : " one") + '">' + face(f, "front") + face(b, "back") +
          "</div><figcaption>" + escHTML(label.replace(/-+$/, "")) + "</figcaption></figure>";
      }).join("");
      return '<details class="xseries"' + (gi < 3 ? " open" : "") + '><summary><span class="xkind">' + (kind === "n" ? "Banknotes" : "Coins") + "</span> " +
        escHTML(series || "") + ' <span class="xcount">' + items.length + "</span></summary>" +
        '<div class="xgrid ' + (kind === "n" ? "notes" : "coins") + '">' + cards + "</div></details>";
    }).join("");
  }

  // every currency folder that has a set, as [code, name, count]
  function list(set) {
    var t = window.EXTRA_IMAGES && window.EXTRA_IMAGES[set]; if (!t) return [];
    return Object.keys(t).map(function (f) {
      var sp = f.indexOf(" ");
      return [f.slice(0, sp), f.slice(sp + 1), t[f].reduce(function (n, g) { return n + g[2].length; }, 0)];
    }).sort(function (a, b) { return a[1].localeCompare(b[1]); });
  }

  window.WMAExtra = { SETS: SETS, load: load, available: available, count: count, render: render, commemLink: commemLink, list: list, folderFor: folderFor };
})();

/* Commemorative designs page: illustrated commemorative coins and notes by currency.
   Opens on a currency when the address ends in #CODE (for example commemorative.html#EUR). */
(function () {
  "use strict";
  var chips = document.getElementById("xc-chips");
  var body = document.getElementById("xc-body");
  var title = document.getElementById("xc-title");
  var filter = "";
  if (!chips || !body || typeof WMAExtra === "undefined") return;

  function current() { return decodeURIComponent((location.hash || "").slice(1)).toUpperCase(); }

  function show(scroll) {
    var all = WMAExtra.list("commem");
    var code = current();
    var pick = all.filter(function (x) { return x[0] === code; })[0];
    chips.innerHTML = all.map(function (x) {
      return '<a href="#' + encodeURIComponent(x[0]) + '" class="' + (pick && pick[0] === x[0] ? "on" : "") + '">' + x[1] + " <span>" + x[2] + "</span></a>";
    }).join("");
    if (!pick) {
      title.textContent = "Choose a currency";
      body.innerHTML = '<p class="muted">Pick a currency above to see its illustrated commemorative coins and notes.</p>';
      return;
    }
    title.textContent = pick[1] + " commemoratives";
    body.innerHTML = '<div class="seg xc-seg">' + [["", "All"], ["coin", "Coins"], ["note", "Banknotes"]].map(function (t) {
      return '<button type="button" data-k="' + t[0] + '" class="' + (filter === t[0] ? "on" : "") + '">' + t[1] + "</button>";
    }).join("") + "</div>" + WMAExtra.render("commem", pick[0], filter);
    body.querySelectorAll(".xc-seg button").forEach(function (b) {
      b.addEventListener("click", function () { filter = b.dataset.k; show(false); });
    });
    if (scroll) document.getElementById("illustrated").scrollIntoView({ behavior: "smooth", block: "start" });
  }

  WMAExtra.load(function () { show(!!current()); });
  window.addEventListener("hashchange", function () { filter = ""; show(true); });
})();

// ===== FIXES, MISSING CURRENCIES AND MISSING DENOMINATIONS =====
// Loaded after data-extra.js. chk = checked against online sources (Nov 2026); u = from general knowledge, unverified.
(function () {
  const cur = code => CURRENCIES.find(c => c.c === code);
  const hist = code => HISTORIC.find(c => c.c === code);
  const patch = (list, code, f) => { const x = list(code); if (x) Object.assign(x, f); else console.warn("data-fix: unknown", code); };
  const CHK = "Denominations checked against online sources in November 2026. Always confirm with the issuing central bank before relying on them.";

  // ---- Checked and corrected ----
  patch(cur, "XCG", { coins: [.01,.05,.1,.25,.5,1,5], notes: [10,20,50,100,200], u: 0, chk: CHK,
    note: "Introduced 31 March 2025; replaced the Netherlands Antillean guilder." });
  patch(cur, "ZWG", { coins: [1,2,5], notes: [10,20,50,100,200], u: 0, chk: CHK,
    note: "Notes were issued in phases: 10, 20 and 50 from April 2026, higher notes later." });
  patch(cur, "SYP", { coins: [], notes: [10,25,50,100,200,500], u: 0, chk: CHK,
    k: "Syria", note: "Redenominated on 1 January 2026: 100 old pounds = 1 new pound. Old notes were being withdrawn; lower and 1,000-pound notes were planned for a later phase." });
  patch(cur, "VES", { s: " cts", coins: [.25,.5,1], notes: [5,10,20,50,100,200,500], u: 0, chk: CHK,
    k: "Venezuela (digital bolívar, code VED, is the same bolívar; US dollar widely used)" });

  // ---- Missing coins / notes for existing currencies ----
  patch(cur, "JPY", { notes: [1000,2000,5000,10000], u: 0 });
  patch(cur, "BRL", { coins: [.01,.05,.1,.25,.5,1] });
  patch(cur, "MAD", { coins: [.1,.2,.5,1,2,5,10] });
  patch(cur, "RUB", { s: " kop.", coins: [.01,.05,.1,.5,1,2,5,10] });
  patch(cur, "BIF", { s: "", coins: [1,5,10], u: 1 });
  patch(cur, "GMD", { s: " b", coins: [.01,.05,.1,.25,.5,1], u: 1 });
  patch(cur, "BTN", { s: " chh", coins: [.05,.1,.2,.25,.5,1], u: 1 });
  patch(cur, "YER", { coins: [1,5,10,20], u: 1 });
  patch(cur, "ALL", { u: 1 });

  // ---- Currencies that were missing (no official ISO code; unofficial codes used for folders and rates) ----
  const X = (c, n, y, r, k, s, coins, notes, note) => ({ c, n, y, r, k, s, coins, notes, u: 1, note });
  CURRENCIES.push(
    X("FOK","Faroese króna","kr ","Europe","Faroe Islands (notes only; Danish krone coins are used)"," oyra",[],[50,100,200,500,1000],"Pegged 1:1 to the Danish krone. It has no official ISO code."),
    X("IMP","Manx pound","£","Europe","Isle of Man","p",[.01,.02,.05,.1,.2,.5,1,2],[1,5,10,20,50],"Pegged to sterling; sterling is also used. Unofficial code."),
    X("JEP","Jersey pound","£","Europe","Jersey","p",[.01,.02,.05,.1,.2,.5,1,2],[1,5,10,20,50],"Pegged to sterling; sterling is also used. Unofficial code."),
    X("GGP","Guernsey pound","£","Europe","Bailiwick of Guernsey","p",[.01,.02,.05,.1,.2,.5,1,2],[1,5,10,20,50],"Pegged to sterling; sterling is also used. Unofficial code."),
    X("PRB","Transnistrian ruble","Р ","Europe","Transnistria (unrecognised state)"," kop.",[.01,.03,.05,.1,.25,.5,1,3,5,10],[1,5,10,25,50,100,200,500],"Not used outside Transnistria. Unofficial code."),
    X("KID","Kiribati dollar","$","Oceania","Kiribati (Australian dollar notes are used)","¢",[.01,.02,.05,.1,.2,.5,1],[],"Coins only. Unofficial code."),
    X("TVD","Tuvaluan dollar","$","Oceania","Tuvalu (Australian dollar notes are used)","¢",[.05,.1,.2,.5,1],[],"Coins only. Unofficial code."),
    X("CKD","Cook Islands dollar","$","Oceania","Cook Islands (New Zealand dollar notes are used)","¢",[.1,.2,.5,1,2,5],[3],"Pegged to the New Zealand dollar. Unofficial code."),
    X("NUD","Niue dollar","$","Oceania","Niue (New Zealand dollar is used)","¢",[],[],"Mostly commemorative coins; add them when you have the list."),
    X("PND","Pitcairn Islands dollar","$","Oceania","Pitcairn Islands (New Zealand dollar is used)","¢",[],[],"Mostly commemorative coins; add them when you have the list."),
    X("SLS","Somaliland shilling","Sh ","Africa","Somaliland (unrecognised state)","",[],[],"Denominations not added yet."),
    X("ABK","Abkhazian apsar","","Europe","Abkhazia (the Russian ruble is used day to day)","",[],[],"Legal tender but little used; mostly commemorative coins."),
    X("SAH","Sahrawi peseta","Pta ","Africa","Sahrawi Republic (the Moroccan dirham is also used)","",[],[],"Denominations not added yet.")
  );

  // ---- Former currencies: final-series denominations ----
  const H = (code, y, s, coins, notes) => patch(hist, code, { y, s, coins, notes, u: 1 });
  H("DEM", "DM ", " Pf", [.01,.02,.05,.1,.5,1,2,5], [5,10,20,50,100,200,500,1000]);
  H("FRF", "F ", " c", [.05,.1,.2,.5,1,2,5,10,20], [20,50,100,200,500]);
  H("ITL", "L. ", "", [5,10,20,50,100,200,500,1000], [1000,2000,5000,10000,50000,100000,500000]);
  H("ESP", "Pta ", "", [1,5,10,25,50,100,200,500], [1000,2000,5000,10000]);
  H("GRD", "Dr ", "", [1,2,5,10,20,50,100], [50,100,200,500,1000,5000,10000]);
  H("PTE", "$", "", [1,5,10,20,50,100,200], [500,1000,2000,5000,10000]);
  H("ATS", "S ", " gr.", [.01,.02,.05,.1,.5,1,5,10,20,50], [20,50,100,500,1000,5000]);
  H("FIM", "mk ", " p", [.1,.5,1,5,10], [20,50,100,500]);
  H("BEF", "BEF ", "", [1,5,20,50], [100,200,500,1000,2000,10000]);
  H("IEP", "£", "p", [.01,.02,.05,.1,.2,.5,1], [5,10,20,50,100]);
  H("CYP", "£", "c", [.01,.02,.05,.1,.2,.5,1], [1,5,10,20]);
  H("MTL", "Lm", "c", [], [2,5,10,20]);
  H("EEK", "kr ", " s", [.05,.1,.2,.5,1,5,10], [1,2,5,10,25,50,100,500]);
  H("LVL", "Ls ", " s.", [.01,.02,.05,.1,.2,.5,1,2], [5,10,20,50,100,500]);
  H("LTL", "Lt ", " ct", [.01,.02,.05,.1,.2,.5,1,2,5], [10,20,50,100,200,500]);
  H("HRK", "kn ", " lp", [.01,.02,.05,.1,.2,.5,1,2,5,25], [5,10,20,50,100,200,500,1000]);
  H("SUR", "Rbl ", " k", [.01,.02,.03,.05,.1,.15,.2,.5,1], [1,3,5,10,25,50,100]);
  H("DDM", "M ", " Pf", [.01,.05,.1,.2,.5,1,2,5,10,20], [5,10,20,50,100,200,500]);
  H("CSK", "Kčs ", " h", [.05,.1,.2,.5,1,2,5,10], [10,20,50,100,500,1000,5000]);

  // ---- Denominations added because pictures of them exist (found in the user's own photo set) ----
  const addDen = (code, extra) => {
    const x = cur(code) || hist(code);
    if (!x) return console.warn("data-fix: unknown", code);
    for (const k of ["coins", "notes"]) {
      if (extra[k]) x[k] = [...new Set([...(x[k] || []), ...extra[k]])].sort((a, b) => a - b);
    }
  };
  addDen("BHD", { coins: [.001] });
  addDen("ATS", { coins: [2] });
  addDen("BIF", { notes: [10, 20] });
  addDen("BMD", { notes: [1] });

  // ---- Researched on Wikipedia, Numista and other online sources (November 2026) ----
  const CHK2 = "Checked against Wikipedia and other online sources in November 2026. For rarely used issues the sources partly disagree, so confirm with the issuer.";
  patch(cur, "SLS", { y: "Sh ", coins: [1, 5, 10, 20], notes: [100, 500, 1000, 5000], u: 0, chk: CHK2,
    note: "Only the 100 to 5,000 shilling notes are in circulation; 5, 10, 20 and 50 shilling notes were issued earlier. Somaliland is not internationally recognised." });
  patch(cur, "SOS", { coins: [], notes: [1000], u: 0, chk: CHK2,
    note: "Only the 1,000 shilling note is in general use, alongside US dollars. Older notes (5 to 500 shillings) and coins (1, 5, 10, 50 senti; 1, 5, 10, 25 shillings) exist but don't circulate." });
  patch(cur, "ABK", { y: "", coins: [1, 2, 3, 5, 10, 20, 25, 50, 100], notes: [10, 100], u: 0, chk: CHK2,
    note: "Legal tender, but almost all coins and notes are made for collectors. The Russian ruble is used day to day. Notes of 25 and 500 apsars were printed but not issued for circulation." });
  patch(cur, "SAH", { y: "", coins: [1, 2, 5, 50, 100, 200, 500], notes: [], u: 0, chk: CHK2,
    note: "The de jure currency of the Sahrawi Republic. The coins are non-circulating commemorative issues, and no banknotes have been issued. Moroccan dirham and Algerian dinar are used in practice." });
  patch(cur, "NUD", { u: 0, note: "No everyday coins or notes: only commemorative coins are issued. The New Zealand dollar is used." });
  patch(cur, "PND", { u: 0, note: "No everyday coins or notes: only commemorative coins are issued. The New Zealand dollar is used." });

  // Pre-decimal British money doesn't fit a decimal list, so its denominations are named instead of numbered.
  patch(hist, "GBPOLD", {
    y: "", s: "", u: 1,
    labels: { farthing: "¼d (farthing)", halfpenny: "½d (halfpenny)", penny: "1d (penny)", threepence: "3d (threepence)", sixpence: "6d (sixpence)",
      shilling: "1s (shilling)", florin: "2s (florin)", "half-crown": "2s 6d (half crown)", crown: "5s (crown)",
      "ten-shillings": "10s note", "one-pound": "£1 note", "five-pounds": "£5 note", "ten-pounds": "£10 note", "twenty-pounds": "£20 note" },
    coins: ["farthing", "halfpenny", "penny", "threepence", "sixpence", "shilling", "florin", "half-crown", "crown"],
    notes: ["ten-shillings", "one-pound", "five-pounds", "ten-pounds", "twenty-pounds"],
    note: "Pounds, shillings and pence, used until decimalisation on 15 February 1971."
  });
  patch(hist, "ZWD", { note: "Abandoned after hyperinflation; denominations went up to the hundred-trillions, so they aren't listed. Add the ones you want." });
})();

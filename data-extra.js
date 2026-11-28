// ===== EXTRA DATA =====
// since = year the current form of the currency began. w = optional Wikipedia page title for the history link.
const P = "Polymer notes (some or all)", B = "Bimetallic coins", M = "Monarch portrait";
const META = {
  USD:{since:1792}, CAD:{since:1858,tags:[P,B,M]}, MXN:{since:1993,tags:[P,B]}, EUR:{since:1999,tags:[B]},
  GBP:{since:1971,tags:[P,B,M]}, CHF:{since:1850}, SEK:{since:1873}, NOK:{since:1875},
  PLN:{since:1995,tags:[B],w:"Polish złoty"}, CZK:{since:1993,tags:[B]}, HUF:{since:1946}, RON:{since:2005,tags:[P]},
  RUB:{since:1998}, JPY:{since:1871}, CNY:{since:1948,w:"Renminbi"}, HKD:{since:1863}, TWD:{since:1949},
  KRW:{since:1962}, INR:{since:1957}, SGD:{since:1967}, MYR:{since:1967}, VND:{since:1978,tags:[P]},
  ILS:{since:1985,tags:[P,B]}, AED:{since:1973,w:"United Arab Emirates dirham"}, AUD:{since:1966,tags:[P,M]},
  NZD:{since:1967,tags:[P,M]}, BRL:{since:1994,tags:[B]}, CLP:{since:1975}, PEN:{since:1991},
  ZAR:{since:1961}, KES:{since:1966}, MAD:{since:1960}
};

// Currencies no longer in circulation. Denominations are empty until you add them
// (coins:[...] / notes:[...]) and drop images into images/<CODE>/.
const HISTORIC = [
  {c:"DEM",n:"German mark (Deutsche Mark)",r:"Europe",k:"West Germany, then Germany",since:1948,end:2002,note:"Replaced by the euro."},
  {c:"FRF",n:"French franc",r:"Europe",k:"France",since:1795,end:2002,note:"Replaced by the euro."},
  {c:"ITL",n:"Italian lira",r:"Europe",k:"Italy",since:1861,end:2002,note:"Replaced by the euro."},
  {c:"ESP",n:"Spanish peseta",r:"Europe",k:"Spain",since:1868,end:2002,note:"Replaced by the euro.",w:"Spanish peseta"},
  {c:"GRD",n:"Greek drachma",r:"Europe",k:"Greece",since:1832,end:2002,note:"Replaced by the euro."},
  {c:"PTE",n:"Portuguese escudo",r:"Europe",k:"Portugal",since:1911,end:2002,note:"Replaced by the euro."},
  {c:"ATS",n:"Austrian schilling",r:"Europe",k:"Austria",since:1925,end:2002,note:"Replaced by the euro."},
  {c:"FIM",n:"Finnish markka",r:"Europe",k:"Finland",since:1860,end:2002,note:"Replaced by the euro."},
  {c:"BEF",n:"Belgian franc",r:"Europe",k:"Belgium",since:1832,end:2002,note:"Replaced by the euro."},
  {c:"IEP",n:"Irish pound",r:"Europe",k:"Ireland",since:1928,end:2002,note:"Replaced by the euro."},
  {c:"CYP",n:"Cypriot pound",r:"Europe",k:"Cyprus",since:1914,end:2008,note:"Replaced by the euro."},
  {c:"MTL",n:"Maltese lira",r:"Europe",k:"Malta",since:1972,end:2008,note:"Replaced by the euro."},
  {c:"EEK",n:"Estonian kroon",r:"Europe",k:"Estonia",since:1992,end:2011,note:"Replaced by the euro."},
  {c:"LVL",n:"Latvian lats",r:"Europe",k:"Latvia",since:1993,end:2014,note:"Replaced by the euro."},
  {c:"LTL",n:"Lithuanian litas",r:"Europe",k:"Lithuania",since:1993,end:2015,note:"Replaced by the euro."},
  {c:"HRK",n:"Croatian kuna",r:"Europe",k:"Croatia",since:1994,end:2023,note:"Replaced by the euro."},
  {c:"SUR",n:"Soviet ruble",r:"Europe",k:"Soviet Union",since:1922,end:1991,note:"Ended with the dissolution of the USSR."},
  {c:"DDM",n:"East German mark",r:"Europe",k:"East Germany",since:1948,end:1990,note:"Replaced by the Deutsche Mark at reunification."},
  {c:"CSK",n:"Czechoslovak koruna",r:"Europe",k:"Czechoslovakia",since:1919,end:1993,note:"Split into the Czech and Slovak koruna."},
  {c:"ZWD",n:"Zimbabwean dollar",r:"Africa",k:"Zimbabwe",since:1980,end:2009,note:"Abandoned after hyperinflation."},
  {c:"GBPOLD",n:"Pre-decimal British pound (£sd)",r:"Europe",k:"United Kingdom",since:null,end:1971,note:"Pounds, shillings and pence; replaced by decimal currency in 1971.",w:"£sd"}
];

// Non-coin / non-banknote and fictional money. t: Historic | Modern | Fictional. q = Wikipedia search/title.
const OTHER = [
  {n:"Cowrie shells",t:"Historic",w:"Africa, Asia, Oceania",d:"Small sea-snail shells used as money across several continents for centuries, in some places into the 20th century.",q:"Cowry"},
  {n:"Salt bars (amole)",t:"Historic",w:"Ethiopia",d:"Standard-sized salt bars circulated as small change in the Ethiopian highlands. Salt also has a long history as payment elsewhere.",q:"Salt money"},
  {n:"Rai stones",t:"Historic",w:"Yap, Micronesia",d:"Huge limestone discs whose ownership could change without the stone moving.",q:"Rai stones"},
  {n:"Cacao beans",t:"Historic",w:"Maya and Aztec world",d:"Cacao beans were used as currency and for tribute in Mesoamerica.",q:"Cacao bean currency"},
  {n:"Wampum",t:"Historic",w:"Northeastern North America",d:"Shell beads used by Indigenous nations for ceremony and exchange, and later accepted by colonists as money.",q:"Wampum"},
  {n:"Tea bricks",t:"Historic",w:"China, Tibet, Mongolia",d:"Compressed tea blocks that were easy to carry and trade, used as currency in parts of Central and East Asia.",q:"Brick tea"},
  {n:"Cattle",t:"Historic",w:"Many societies",d:"Livestock served as a store of wealth and payment. The Latin word for money, pecunia, comes from pecus, 'cattle'.",q:"Cattle as currency"},
  {n:"Spade and knife money",t:"Historic",w:"Ancient China",d:"Bronze tokens shaped like tools, among the earliest metal currencies in China.",q:"Spade money"},
  {n:"Tobacco notes",t:"Historic",w:"Colonial Virginia and Maryland",d:"Receipts for stored tobacco circulated as money in the 1600s and 1700s.",q:"Tobacco as money"},
  {n:"Playing-card money",t:"Historic",w:"New France (Canada), 1685",d:"With coins in short supply, the colony's administrator signed playing cards and used them to pay soldiers.",q:"Card money"},
  {n:"Postage currency",t:"Historic",w:"United States, 1862",d:"Postage stamps and then small paper notes were used as change during a coin shortage in the Civil War.",q:"Postage currency"},
  {n:"Cigarettes",t:"Historic",w:"Prisoner-of-war camps, postwar Europe",d:"Cigarettes acted as money where regular currency was scarce or unreliable.",q:"Cigarette currency"},
  {n:"Tally sticks",t:"Historic",w:"Medieval England",d:"Notched wooden sticks split in two, so each side held a matching record of a debt or tax payment.",q:"Tally stick"},
  {n:"Feather money",t:"Historic",w:"Santa Cruz Islands",d:"Coils of red feathers, made with great effort, used for bride-prices and other major payments.",q:"Feather money"},
  {n:"Bitcoin and cryptocurrencies",t:"Modern",w:"Worldwide, since 2009",d:"Digital currencies recorded on shared ledgers instead of being issued by a central bank.",q:"Bitcoin"},
];

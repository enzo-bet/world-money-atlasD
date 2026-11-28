// Links out to ABanknote's country pages (https://www.abanknote.com/catalog/<path>).
// Only the page addresses are stored here, not their catalogue data or images.
const ABN_BASE = "https://www.abanknote.com/catalog/";
const ABN_PATHS = `
abkhazia/249/143/2 albania/2/14/1 andorra/4/44/4 austria/10/1313/3 belarus/16/365/1 belgium/18/409/1
bosnia-and-herzegovina/25/77/3 bulgaria/33/86/1 croatia/55/90/1 cyprus/58/97/1 czech-republic/59/101/5
denmark/61/1098/1 estonia/72/110/1 european-union/75/615/1 finland/77/70/1 france/78/617/1 germany/85/1319/1
gibraltar/510/1568/1 greece/88/206/1 guernsey/505/1505/1 hungary/97/597/1 iceland/98/64/1 ireland/103/116/1
isle-of-man/504/1503/1 italy/107/1053/1 jersey/503/1501/1 latvia/120/119/1 liechtenstein/126/125/1
lithuania/127/126/1 luxembourg/129/76/1 malta/135/130/1 moldova/143/135/3 monaco/144/138/3 montenegro/147/139/1
netherlands/154/1181/10 north-macedonia/161/141/1 norway/162/1363/1 poland/174/216/1 portugal/176/239/1
romania/180/1/1 russia/182/1206/1 san-marino/188/73/3 serbia/192/153/5 slovakia/196/154/1 slovenia/197/156/1
spain/203/1110/1 sweden/208/158/1 switzerland/209/191/1 transnistria/250/1114/3 ukraine/224/194/3
united-kingdom/226/1498/5 vatican-city/231/201/1
afghanistan/1/12/1 armenia/8/62/1 azerbaijan/11/59/1 bahrain/13/359/1 bangladesh/14/360/1 bhutan/22/499/1
brunei/32/501/1 cambodia/37/437/1 china/47/1434/1 georgia/83/113/1 hong-kong/487/1419/1 india/99/1378/1
indonesia/100/610/1 iran/101/539/1 iraq/102/543/1 israel/105/544/1 japan/110/1139/1 jordan/111/566/1
kazakhstan/112/807/5 kuwait/116/808/1 kyrgyzstan/118/1305/1 laos/119/978/1 lebanon/121/1192/1 macau/485/1417/1
malaysia/132/498/1 maldives/133/1009/1 mongolia/146/857/1 myanmar/150/488/1 nepal/153/570/1
north-korea/160/871/1 oman/165/559/1 pakistan/167/1000/1 philippines/173/959/1 qatar/177/563/1
saudi-arabia/190/854/1 singapore/195/966/1 south-korea/201/967/1 sri-lanka/204/970/1 syria/210/1183/1
taiwan/519/1528/1 tajikistan/211/818/1 thailand/214/820/1 timor-leste/215/835/1 turkey/220/192/1
turkmenistan/221/825/1 united-arab-emirates/225/837/1 uzbekistan/229/993/1 vietnam/233/1128/1 yemen/236/416/1
algeria/3/21/1 angola/5/50/1 benin/21/410/1 botswana/26/500/1 burundi/35/460/1 cameroon/38/456/1
cape-verde/40/440/1 central-african-republic/41/972/1 central-african-states/42/477/1 chad/45/973/1
comoro-islands/49/472/1 democratic-republic-of-the-congo/50/1303/1 djibouti/62/502/1 egypt/68/518/1
equatorial-guinea/70/483/1 eritrea/71/521/1 eswatini/73/486/1 ethiopia/74/522/1 gabon/81/583/1 gambia/82/1184/1
ghana/86/528/5 guinea/91/1131/1 guinea-bissau/92/536/1 ivory-coast/108/565/1 kenya/113/1194/1 lesotho/123/567/1
liberia/124/1190/1 libya/125/982/1 madagascar/130/1004/5 malawi/131/986/1 mali/134/424/1 mauritania/138/568/1
mauritius/139/1010/1 morocco/148/809/1 mozambique/149/859/3 namibia/151/814/1 nigeria/158/869/1
republic-of-the-congo/51/977/1 rwanda/183/960/1 saint-helena/511/1570/1 sao-tome-and-principe/189/962/1
senegal/191/1049/1 seychelles/193/856/1 sierra-leone/194/1051/1 somalia/199/848/1 somaliland/462/1197/1
south-africa/200/1066/1 south-sudan/202/845/1 sudan/205/838/3 tanzania/212/999/1 tunisia/219/995/1
uganda/223/427/1 western-african-states/235/830/1 zambia/238/421/1 zimbabwe/239/553/1
antigua-and-barbuda/6/321/1 bahamas/12/1064/1 barbados/15/362/1 belize/19/443/1 bermuda/507/1562/1
canada/39/461/1 cayman-islands/508/1564/1 costa-rica/53/454/1 cuba/57/513/1 dominica/63/578/1
dominican-republic/64/479/1 eastern-caribbean-states/66/579/1 el-salvador/69/581/1 grenada/89/533/1
guatemala/90/587/1 haiti/94/1186/1 honduras/96/541/1 jamaica/109/804/1 mexico/140/1045/1 nicaragua/156/429/1
panama/169/1182/1 saint-kitts-and-nevis/184/850/1 saint-lucia/185/1047/1 saint-vincent-and-the-grenadines/186/564/1
trinidad-and-tobago/218/435/1 turks-and-caicos-islands/513/1571/1 united-states/227/1539/5
argentina/7/324/1 bolivia/24/411/1 brazil/27/1354/3 chile/46/444/1 colombia/48/975/1 ecuador/67/481/1
falkland-islands/509/1567/1 guyana/93/590/1 paraguay/171/561/1 peru/172/1307/3 suriname/207/510/3
uruguay/228/831/3 venezuela/232/988/1
australia/9/353/1 cook-islands/52/516/3 fiji/76/1119/1 new-zealand/155/866/1 papua-new-guinea/170/876/1
samoa/187/851/1 solomon-islands/198/827/1 tonga/217/823/1 vanuatu/230/414/1
czechoslovakia/60/104/3 yugoslavia/237/1072/3
`.trim().split(/\s+/);

const ABN_MAP = Object.fromEntries(ABN_PATHS.map(p => [p.split("/")[0], p]));
// Currencies whose country can't be guessed from the "where used" text
const ABN_BY_CODE = {
  EUR: "european-union", XOF: "western-african-states", XAF: "central-african-states", XCD: "eastern-caribbean-states",
  CZK: "czech-republic", KMF: "comoro-islands", GMD: "gambia", GGP: "guernsey", CKD: "cook-islands", NUD: "", PND: "", KID: "", TVD: "", XPF: "", FOK: "",
  DEM: "germany", DDM: "germany", FRF: "france", ITL: "italy", ESP: "spain", GRD: "greece", PTE: "portugal",
  ATS: "austria", FIM: "finland", BEF: "belgium", IEP: "ireland", CYP: "cyprus", MTL: "malta", EEK: "estonia",
  LVL: "latvia", LTL: "lithuania", HRK: "croatia", SUR: "russia", CSK: "czechoslovakia", ZWD: "zimbabwe", GBPOLD: "united-kingdom"
};

// Returns a full ABanknote URL for a currency, or "" if there isn't a matching country page.
function abanknoteLink(c) {
  let slug = c.c in ABN_BY_CODE ? ABN_BY_CODE[c.c]
    : c.k.split(/[,(]/)[0].trim().normalize("NFD").replace(/[\u0300-\u036f]/g, "")
        .toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  return ABN_MAP[slug] ? ABN_BASE + ABN_MAP[slug] : "";
}

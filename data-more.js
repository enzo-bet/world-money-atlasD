// ===== REMAINING CIRCULATING CURRENCIES =====
// Currency list and countries checked against Wikipedia's "List of circulating currencies".
// Denominations were written from general knowledge and are flagged u:1 ("unverified") until you
// check them against each central bank. Empty coins/notes arrays mean "not added yet".
(function () {
  const A = "Asia", E = "Europe", F = "Africa", O = "Oceania", S = "South America",
        ME = "Middle East", CC = "Caribbean & Central America";
  const X = (c, n, y, r, k, s, coins, notes, p) => ({ c, n, y, r, k, s, coins, notes, p, u: 1 });

  CURRENCIES.push(
    // --- Africa ---
    X("DZD","Algerian dinar","DA ",F,"Algeria","",[1,2,5,10,20,50,100],[100,200,500,1000,2000]),
    X("AOA","Angolan kwanza","Kz ",F,"Angola","",[],[200,500,1000,2000,5000]),
    X("XOF","West African CFA franc","F ",F,"Benin, Burkina Faso, Côte d'Ivoire, Guinea-Bissau, Mali, Niger, Senegal, Togo","",[5,10,25,50,100,250,500],[1000,2000,5000,10000]),
    X("XAF","Central African CFA franc","F ",F,"Cameroon, Central African Rep., Chad, Rep. of the Congo, Equatorial Guinea, Gabon","",[1,2,5,10,25,50,100,500],[500,1000,2000,5000,10000]),
    X("BWP","Botswana pula","P",F,"Botswana"," t",[.05,.1,.25,.5,1,2,5],[10,20,50,100,200]),
    X("BIF","Burundian franc","FBu ",F,"Burundi","",[],[100,500,1000,2000,5000,10000]),
    X("CVE","Cape Verdean escudo","CVE ",F,"Cape Verde","",[1,5,10,20,50,100],[200,500,1000,2000,5000]),
    X("KMF","Comorian franc","FC ",F,"Comoros","",[25,50,100],[500,1000,2000,5000,10000]),
    X("CDF","Congolese franc","FC ",F,"Democratic Republic of the Congo","",[],[50,100,200,500,1000,5000,10000,20000]),
    X("DJF","Djiboutian franc","Fdj ",F,"Djibouti","",[10,20,50,100],[1000,2000,5000,10000]),
    X("EGP","Egyptian pound","E£ ",F,"Egypt (also Palestinian territories)"," pt",[.25,.5,1],[1,5,10,20,50,100,200]),
    X("ERN","Eritrean nakfa","Nkf ",F,"Eritrea","¢",[.01,.05,.1,.25,.5,1],[1,5,10,20,50,100]),
    X("SZL","Swazi lilangeni","E",F,"Eswatini","¢",[.1,.2,.5,1,2,5],[10,20,50,100,200]),
    X("ETB","Ethiopian birr","Br ",F,"Ethiopia"," santim",[.01,.05,.1,.25,.5,1],[1,5,10,50,100,200]),
    X("GMD","Gambian dalasi","D",F,"The Gambia","",[],[5,10,20,50,100,200]),
    X("GHS","Ghanaian cedi","GH₵",F,"Ghana"," p",[.01,.05,.1,.2,.5,1,2],[1,2,5,10,20,50,100,200]),
    X("GNF","Guinean franc","FG ",F,"Guinea","",[],[100,500,1000,2000,5000,10000,20000]),
    X("LSL","Lesotho loti","M",F,"Lesotho (also accepts South African rand)","¢",[.1,.2,.5,1,2,5],[10,20,50,100,200]),
    X("LRD","Liberian dollar","L$",F,"Liberia (US dollar also used)","",[1,5],[5,10,20,50,100,500]),
    X("LYD","Libyan dinar","LD ",F,"Libya"," dirham",[.05,.1,.25,.5,1],[1,5,10,20,50],1000),
    X("MGA","Malagasy ariary","Ar ",F,"Madagascar","",[10,20,50],[100,200,500,1000,2000,5000,10000,20000]),
    X("MWK","Malawian kwacha","MK ",F,"Malawi","",[],[100,200,500,1000,2000,5000,10000]),
    X("MRU","Mauritanian ouguiya","UM ",F,"Mauritania","",[1,5,10,20],[50,100,200,500,1000]),
    X("MUR","Mauritian rupee","Rs ",F,"Mauritius","c",[.05,.2,.5,1,5,10,20],[25,50,100,200,500,1000,2000]),
    X("MZN","Mozambican metical","MT ",F,"Mozambique"," c",[.05,.1,.2,.5,1,2,5,10],[20,50,100,200,500,1000]),
    X("NAD","Namibian dollar","N$",F,"Namibia (South African rand also used)","¢",[.05,.1,.5,1,5],[10,20,50,100,200]),
    X("NGN","Nigerian naira","₦",F,"Nigeria"," kobo",[.5,1,2],[5,10,20,50,100,200,500,1000]),
    X("RWF","Rwandan franc","FRw ",F,"Rwanda","",[1,5,10,20,50,100],[500,1000,2000,5000]),
    X("SHP","Saint Helena pound","£",F,"Saint Helena, Ascension Island","p",[.01,.02,.05,.1,.2,.5,1,2],[5,10,20,50]),
    X("STN","São Tomé and Príncipe dobra","Db ",F,"São Tomé and Príncipe","",[],[5,10,20,50,100,200]),
    X("SCR","Seychellois rupee","SCR ",F,"Seychelles","c",[.01,.05,.1,.25,1,5],[10,25,50,100,500]),
    X("SLE","Sierra Leonean leone","NLe ",F,"Sierra Leone","",[],[10,20,50,100]),
    X("SOS","Somali shilling","Sh ",F,"Somalia (Somaliland has its own shilling)","",[],[]),
    X("SSP","South Sudanese pound","SSP ",F,"South Sudan","",[],[1,5,10,25,50,100,500,1000]),
    X("SDG","Sudanese pound","SDG ",F,"Sudan","",[],[50,100,200,500,1000]),
    X("TZS","Tanzanian shilling","TSh ",F,"Tanzania","",[50,100,200,500],[500,1000,2000,5000,10000]),
    X("TND","Tunisian dinar","DT ",F,"Tunisia"," millimes",[.005,.01,.02,.05,.1,.5,1,2,5],[5,10,20,50],1000),
    X("UGX","Ugandan shilling","USh ",F,"Uganda","",[50,100,200,500,1000],[1000,2000,5000,10000,20000,50000]),
    X("ZMW","Zambian kwacha","K",F,"Zambia"," ngwee",[.05,.1,.5,1],[2,5,10,20,50,100]),
    X("ZWG","Zimbabwe Gold (ZiG)","ZiG ",F,"Zimbabwe","",[],[1,2,5,10,20,50,100,200]),

    // --- Asia ---
    X("AFN","Afghan afghani","AFN ",A,"Afghanistan","",[1,2,5],[1,2,5,10,20,50,100,500,1000]),
    X("AMD","Armenian dram","֏",A,"Armenia","",[10,20,50,100,200,500],[1000,5000,10000,20000,50000,100000]),
    X("AZN","Azerbaijani manat","₼",A,"Azerbaijan"," q.",[.01,.03,.05,.1,.2,.5],[1,5,10,20,50,100,200]),
    X("BDT","Bangladeshi taka","৳",A,"Bangladesh","",[1,2,5,10],[2,5,10,20,50,100,200,500,1000]),
    X("BTN","Bhutanese ngultrum","Nu ",A,"Bhutan (Indian rupee also used)","",[],[1,5,10,20,50,100,500,1000]),
    X("BND","Brunei dollar","B$",A,"Brunei (interchangeable with Singapore dollar)"," sen",[.01,.05,.1,.2,.5],[1,5,10,50,100,500,1000]),
    X("KHR","Cambodian riel","៛",A,"Cambodia (US dollar also widely used)","",[],[100,200,500,1000,2000,5000,10000,20000,50000,100000]),
    X("GEL","Georgian lari","₾",A,"Georgia"," tetri",[.01,.02,.05,.1,.2,.5,1,2],[5,10,20,50,100,200]),
    X("KZT","Kazakhstani tenge","₸",A,"Kazakhstan","",[1,2,5,10,20,50,100,200],[200,500,1000,2000,5000,10000,20000]),
    X("KPW","North Korean won","₩",A,"North Korea","",[],[5,10,50,100,200,500,1000,2000,5000]),
    X("KGS","Kyrgyzstani som","KGS ",A,"Kyrgyzstan","",[1,3,5,10],[20,50,100,200,500,1000,2000,5000]),
    X("LAK","Lao kip","₭",A,"Laos","",[],[500,1000,2000,5000,10000,20000,50000,100000]),
    X("MOP","Macanese pataca","MOP$",A,"Macau"," avos",[.1,.2,.5,1,2,5,10],[10,20,50,100,500,1000]),
    X("MVR","Maldivian rufiyaa","Rf ",A,"Maldives"," laari",[.01,.05,.1,.25,.5,1,2],[5,10,20,50,100,500,1000]),
    X("MNT","Mongolian tögrög","₮",A,"Mongolia","",[],[10,20,50,100,500,1000,5000,10000,20000]),
    X("MMK","Myanmar kyat","K ",A,"Myanmar","",[],[50,100,200,500,1000,5000,10000]),
    X("NPR","Nepalese rupee","Rs ",A,"Nepal","",[1,2,5,10],[5,10,20,50,100,500,1000]),
    X("PKR","Pakistani rupee","Rs ",A,"Pakistan","",[1,2,5,10],[10,20,50,100,500,1000,5000]),
    X("LKR","Sri Lankan rupee","Rs ",A,"Sri Lanka","",[1,2,5,10],[20,50,100,500,1000,2000,5000]),
    X("TJS","Tajikistani somoni","SM ",A,"Tajikistan"," diram",[.1,.2,.5,1,3,5],[1,3,5,10,20,50,100,200]),
    X("TMT","Turkmenistani manat","m ",A,"Turkmenistan"," tenge",[.01,.02,.05,.1,.2,.5,1,2],[1,5,10,20,50,100]),
    X("UZS","Uzbekistani sum","UZS ",A,"Uzbekistan","",[50,100,200,500],[1000,5000,10000,50000,100000,200000]),

    // --- Middle East ---
    X("BHD","Bahraini dinar","BD ",ME,"Bahrain"," fils",[.005,.01,.025,.05,.1],[.5,1,5,10,20],1000),
    X("IRR","Iranian rial","Rls ",ME,"Iran","",[500,1000,2000,5000,10000],[1000,2000,5000,10000,20000,50000,100000,500000,1000000]),
    X("IQD","Iraqi dinar","IQD ",ME,"Iraq","",[],[250,500,1000,5000,10000,25000,50000]),
    X("JOD","Jordanian dinar","JD ",ME,"Jordan (also Palestinian territories)"," fils",[.05,.1,.25,.5],[1,5,10,20,50],1000),
    X("KWD","Kuwaiti dinar","KD ",ME,"Kuwait"," fils",[.005,.01,.02,.05,.1],[.25,.5,1,5,10,20],1000),
    X("LBP","Lebanese pound","LL ",ME,"Lebanon","",[250,500],[1000,5000,10000,20000,50000,100000]),
    X("OMR","Omani rial","OMR ",ME,"Oman"," baisa",[.005,.01,.025,.05,.1],[.1,.2,.5,1,5,10,20,50],1000),
    X("QAR","Qatari riyal","QR ",ME,"Qatar"," dirham",[.01,.05,.1,.25,.5],[1,5,10,50,100,200,500]),
    X("SAR","Saudi riyal","SAR ",ME,"Saudi Arabia"," halala",[.05,.1,.25,.5,1,2],[1,5,10,50,100,200,500]),
    X("SYP","Syrian pound","SYP ",ME,"Syria (currency under reform; check current notes)","",[],[]),
    X("YER","Yemeni rial","YER ",ME,"Yemen","",[],[100,200,250,500,1000]),

    // --- Europe ---
    X("ALL","Albanian lek","L ",E,"Albania","",[1,5,10,20,50,100],[200,500,1000,2000,5000,10000]),
    X("BYN","Belarusian ruble","Br ",E,"Belarus"," kop.",[.01,.02,.05,.1,.2,.5,1,2],[10,20,50,100,200,500]),
    X("BAM","Bosnia-Herzegovina convertible mark","KM ",E,"Bosnia and Herzegovina"," f.",[.05,.1,.2,.5,1,2,5],[10,20,50,100,200]),
    X("DKK","Danish krone","kr ",E,"Denmark, Greenland, Faroe Islands"," øre",[.5,1,2,5,10,20],[50,100,200,500,1000]),
    X("FKP","Falkland Islands pound","£",S,"Falkland Islands, South Georgia","p",[.01,.02,.05,.1,.2,.5,1,2],[5,10,20,50]),
    X("GIP","Gibraltar pound","£",E,"Gibraltar","p",[.01,.02,.05,.1,.2,.5,1,2],[5,10,20,50]),
    X("ISK","Icelandic króna","kr ",E,"Iceland","",[1,5,10,50,100],[500,1000,2000,5000,10000]),
    X("MDL","Moldovan leu","L ",E,"Moldova"," bani",[.01,.05,.1,.25,.5,1,2,5,10],[1,5,10,20,50,100,200,500,1000]),
    X("MKD","Macedonian denar","MKD ",E,"North Macedonia","",[1,2,5,10,50],[10,50,100,200,500,1000,2000,5000]),
    X("RSD","Serbian dinar","RSD ",E,"Serbia","",[1,2,5,10,20],[10,20,50,100,200,500,1000,2000,5000]),
    X("TRY","Turkish lira","₺",E,"Turkey, Northern Cyprus"," kr",[.01,.05,.1,.25,.5,1],[5,10,20,50,100,200]),
    X("UAH","Ukrainian hryvnia","₴",E,"Ukraine"," kop.",[.1,.25,.5,1,2,5,10],[20,50,100,200,500,1000]),

    // --- Oceania ---
    X("FJD","Fijian dollar","FJ$",O,"Fiji","¢",[.05,.1,.2,.5,1,2],[5,10,20,50,100]),
    X("XPF","CFP franc","F ",O,"French Polynesia, New Caledonia, Wallis and Futuna","",[1,2,5,10,20,50,100],[500,1000,5000,10000]),
    X("PGK","Papua New Guinean kina","K",O,"Papua New Guinea"," t",[.05,.1,.2,.5,1,2],[2,5,10,20,50,100]),
    X("WST","Samoan tālā","T",O,"Samoa"," sene",[.1,.2,.5,1,2],[5,10,20,50,100]),
    X("SBD","Solomon Islands dollar","SI$",O,"Solomon Islands","¢",[.05,.1,.2,.5,1,2],[2,5,10,20,50,100]),
    X("TOP","Tongan paʻanga","T$",O,"Tonga"," seniti",[.05,.1,.2,.5,1,2],[1,2,5,10,20,50,100]),
    X("VUV","Vanuatu vatu","VT ",O,"Vanuatu","",[1,2,5,10,20,50,100],[200,500,1000,2000,5000,10000]),

    // --- South America ---
    X("ARS","Argentine peso","$",S,"Argentina"," c",[1,2,5,10],[100,200,500,1000,2000,10000,20000]),
    X("BOB","Bolivian boliviano","Bs ",S,"Bolivia","c",[.1,.2,.5,1,2,5],[10,20,50,100,200]),
    X("GYD","Guyanese dollar","G$",S,"Guyana","",[1,5,10],[20,100,500,1000,5000]),
    X("PYG","Paraguayan guaraní","₲",S,"Paraguay","",[50,100,500,1000],[2000,5000,10000,20000,50000,100000]),
    X("SRD","Surinamese dollar","SRD ",S,"Suriname","¢",[.01,.05,.1,.25,1,5],[5,10,20,50,100,200,500]),
    X("UYU","Uruguayan peso","$U",S,"Uruguay","",[1,2,5,10,50],[20,50,100,200,500,1000,2000]),
    X("VES","Venezuelan sovereign bolívar","Bs.S ",S,"Venezuela (US dollar widely used)","",[],[]),

    // --- Caribbean & Central America ---
    X("XCD","Eastern Caribbean dollar","EC$",CC,"Anguilla, Antigua & Barbuda, Dominica, Grenada, Montserrat, St Kitts & Nevis, St Lucia, St Vincent & the Grenadines","¢",[.01,.02,.05,.1,.25,1],[5,10,20,50,100]),
    X("AWG","Aruban florin","ƒ",CC,"Aruba","¢",[.05,.1,.25,.5,1,2.5,5],[10,25,50,100,200]),
    X("BSD","Bahamian dollar","B$",CC,"Bahamas","¢",[.01,.05,.1,.15,.25],[1,3,5,10,20,50,100]),
    X("BBD","Barbadian dollar","Bds$",CC,"Barbados","¢",[.01,.05,.1,.25,1],[2,5,10,20,50,100]),
    X("BZD","Belize dollar","BZ$",CC,"Belize","¢",[.01,.05,.1,.25,.5,1],[2,5,10,20,50,100]),
    X("BMD","Bermudian dollar","BD$",CC,"Bermuda","¢",[.01,.05,.1,.25,1],[2,5,10,20,50,100]),
    X("KYD","Cayman Islands dollar","CI$",CC,"Cayman Islands","¢",[.01,.05,.1,.25],[1,5,10,25,50,100]),
    X("CRC","Costa Rican colón","₡",CC,"Costa Rica","",[5,10,25,50,100,500],[1000,2000,5000,10000,20000,50000]),
    X("CUP","Cuban peso","$",CC,"Cuba","¢",[.01,.05,.2,1,3],[1,3,5,10,20,50,100,200,500,1000]),
    X("XCG","Caribbean guilder","Cg ",CC,"Curaçao, Sint Maarten (introduced 2025)","¢",[.01,.05,.1,.25,.5,1,2.5,5],[10,20,50,100,200]),
    X("DOP","Dominican peso","RD$",CC,"Dominican Republic","",[1,5,10,25],[20,50,100,200,500,1000,2000]),
    X("GTQ","Guatemalan quetzal","Q",CC,"Guatemala","¢",[.05,.1,.25,.5,1],[1,5,10,20,50,100,200]),
    X("HTG","Haitian gourde","G ",CC,"Haiti"," c",[.05,.1,.2,.5,1,5],[10,20,25,50,100,250,500,1000]),
    X("HNL","Honduran lempira","L ",CC,"Honduras"," c",[.05,.1,.2,.5],[1,2,5,10,20,50,100,200,500]),
    X("JMD","Jamaican dollar","J$",CC,"Jamaica","",[1,5,10,20],[50,100,500,1000,5000]),
    X("NIO","Nicaraguan córdoba","C$",CC,"Nicaragua"," c",[.05,.1,.25,.5,1,5,10],[10,20,50,100,200,500,1000]),
    X("PAB","Panamanian balboa","B/. ",CC,"Panama (US dollar notes are used)","¢",[.01,.05,.1,.25,.5,1],[]),
    X("TTD","Trinidad and Tobago dollar","TT$",CC,"Trinidad and Tobago","¢",[.01,.05,.1,.25],[1,5,10,20,50,100])
  );

  // Wider "where used" for currencies shared across several countries
  const upd = (c, k) => { const x = CURRENCIES.find(z => z.c === c); if (x) x.k = k; };
  upd("EUR", "Euro area, plus Andorra, Monaco, San Marino, Vatican City, Kosovo, Montenegro");
  upd("USD", "United States, Ecuador, El Salvador, Panama (notes), Timor-Leste, Marshall Is., Micronesia, Palau, Liberia (also), and others");
  upd("AUD", "Australia, Kiribati, Nauru, Tuvalu");
  upd("NZD", "New Zealand, Cook Islands, Niue, Pitcairn Islands");
  upd("INR", "India (also used in Bhutan and Nepal)");
  upd("SGD", "Singapore (interchangeable with Brunei dollar)");
})();

// ===== WORLD MONEY ATLAS: DATA =====
// Add a currency by adding one line. Values are in MAJOR units (0.25 = a quarter of a dollar).
// c=code  n=name  y=symbol prefix  r=region  k=where used  s=minor-unit suffix  p=minor units per major (default 100)
// coins / notes = denominations in circulation (check each central bank before publishing!)
const CURRENCIES = [
{c:"USD",n:"US dollar",y:"$",r:"North America",k:"United States",s:"¢",coins:[.01,.05,.1,.25,.5,1],notes:[1,2,5,10,20,50,100]},
{c:"CAD",n:"Canadian dollar",y:"$",r:"North America",k:"Canada",s:"¢",coins:[.05,.1,.25,1,2],notes:[5,10,20,50,100]},
{c:"MXN",n:"Mexican peso",y:"$",r:"North America",k:"Mexico",s:"¢",coins:[.1,.5,1,2,5,10,20,50],notes:[20,50,100,200,500,1000]},
{c:"EUR",n:"Euro",y:"€",r:"Europe",k:"Euro-area countries",s:" c",coins:[.01,.02,.05,.1,.2,.5,1,2],notes:[5,10,20,50,100,200,500]},
{c:"GBP",n:"Pound sterling",y:"£",r:"Europe",k:"United Kingdom",s:"p",coins:[.01,.02,.05,.1,.2,.5,1,2],notes:[5,10,20,50]},
{c:"CHF",n:"Swiss franc",y:"Fr. ",r:"Europe",k:"Switzerland, Liechtenstein",s:" Rp.",coins:[.05,.1,.2,.5,1,2,5],notes:[10,20,50,100,200,1000]},
{c:"SEK",n:"Swedish krona",y:"kr ",r:"Europe",k:"Sweden",s:"",coins:[1,2,5,10],notes:[20,50,100,200,500,1000]},
{c:"NOK",n:"Norwegian krone",y:"kr ",r:"Europe",k:"Norway",s:"",coins:[1,5,10,20],notes:[50,100,200,500,1000]},
{c:"PLN",n:"Polish zloty",y:"zł ",r:"Europe",k:"Poland",s:" gr",coins:[.01,.02,.05,.1,.2,.5,1,2,5],notes:[10,20,50,100,200,500]},
{c:"CZK",n:"Czech koruna",y:"Kč ",r:"Europe",k:"Czechia",s:"",coins:[1,2,5,10,20,50],notes:[100,200,500,1000,2000,5000]},
{c:"HUF",n:"Hungarian forint",y:"Ft ",r:"Europe",k:"Hungary",s:"",coins:[5,10,20,50,100,200],notes:[500,1000,2000,5000,10000,20000]},
{c:"RON",n:"Romanian leu",y:"RON ",r:"Europe",k:"Romania",s:" bani",coins:[.01,.05,.1,.5],notes:[1,5,10,20,50,100,200,500]},
{c:"RUB",n:"Russian ruble",y:"₽",r:"Europe",k:"Russia",s:"",coins:[1,2,5,10],notes:[50,100,200,500,1000,2000,5000]},
{c:"JPY",n:"Japanese yen",y:"¥",r:"Asia",k:"Japan",s:"",coins:[1,5,10,50,100,500],notes:[1000,5000,10000]},
{c:"CNY",n:"Chinese yuan (renminbi)",y:"¥",r:"Asia",k:"China",s:" jiao",p:10,coins:[.1,.5,1],notes:[1,5,10,20,50,100]},
{c:"HKD",n:"Hong Kong dollar",y:"HK$",r:"Asia",k:"Hong Kong",s:"¢",coins:[.1,.2,.5,1,2,5,10],notes:[10,20,50,100,500,1000]},
{c:"TWD",n:"New Taiwan dollar",y:"NT$",r:"Asia",k:"Taiwan",s:"",coins:[1,5,10,20,50],notes:[100,200,500,1000,2000]},
{c:"KRW",n:"South Korean won",y:"₩",r:"Asia",k:"South Korea",s:"",coins:[10,50,100,500],notes:[1000,5000,10000,50000]},
{c:"INR",n:"Indian rupee",y:"₹",r:"Asia",k:"India",s:"",coins:[1,2,5,10,20],notes:[10,20,50,100,200,500]},
{c:"SGD",n:"Singapore dollar",y:"S$",r:"Asia",k:"Singapore",s:"¢",coins:[.05,.1,.2,.5,1],notes:[2,5,10,50,100]},
{c:"MYR",n:"Malaysian ringgit",y:"RM",r:"Asia",k:"Malaysia",s:" sen",coins:[.05,.1,.2,.5],notes:[1,5,10,20,50,100]},
{c:"THB",n:"Thai baht",y:"฿",r:"Asia",k:"Thailand",s:" satang",coins:[.25,.5,1,2,5,10],notes:[20,50,100,500,1000]},
{c:"IDR",n:"Indonesian rupiah",y:"Rp ",r:"Asia",k:"Indonesia",s:"",coins:[100,200,500,1000],notes:[1000,2000,5000,10000,20000,50000,100000]},
{c:"PHP",n:"Philippine peso",y:"₱",r:"Asia",k:"Philippines",s:"",coins:[1,5,10,20],notes:[20,50,100,200,500,1000]},
{c:"VND",n:"Vietnamese dong",y:"₫",r:"Asia",k:"Vietnam",s:"",coins:[],notes:[1000,2000,5000,10000,20000,50000,100000,200000,500000]},
{c:"ILS",n:"Israeli new shekel",y:"₪",r:"Middle East",k:"Israel",s:" agorot",coins:[.1,.5,1,2,5,10],notes:[20,50,100,200]},
{c:"AED",n:"UAE dirham",y:"AED ",r:"Middle East",k:"United Arab Emirates",s:" fils",coins:[.25,.5,1],notes:[5,10,20,50,100,200,500,1000]},
{c:"AUD",n:"Australian dollar",y:"$",r:"Oceania",k:"Australia",s:"¢",coins:[.05,.1,.2,.5,1,2],notes:[5,10,20,50,100]},
{c:"NZD",n:"New Zealand dollar",y:"$",r:"Oceania",k:"New Zealand",s:"¢",coins:[.1,.2,.5,1,2],notes:[5,10,20,50,100]},
{c:"BRL",n:"Brazilian real",y:"R$",r:"South America",k:"Brazil",s:" c",coins:[.05,.1,.25,.5,1],notes:[2,5,10,20,50,100,200]},
{c:"COP",n:"Colombian peso",y:"$",r:"South America",k:"Colombia",s:"",coins:[50,100,200,500,1000],notes:[2000,5000,10000,20000,50000,100000]},
{c:"CLP",n:"Chilean peso",y:"$",r:"South America",k:"Chile",s:"",coins:[1,5,10,50,100,500],notes:[1000,2000,5000,10000,20000]},
{c:"PEN",n:"Peruvian sol",y:"S/",r:"South America",k:"Peru",s:" cént.",coins:[.05,.1,.2,.5,1,2,5],notes:[10,20,50,100,200]},
{c:"ZAR",n:"South African rand",y:"R",r:"Africa",k:"South Africa, Lesotho*, Eswatini*, Namibia*",s:"¢",coins:[.1,.2,.5,1,2,5],notes:[10,20,50,100,200]},
{c:"KES",n:"Kenyan shilling",y:"KSh ",r:"Africa",k:"Kenya",s:"",coins:[1,5,10,20,40],notes:[50,100,200,500,1000]},
{c:"MAD",n:"Moroccan dirham",y:"MAD ",r:"Africa",k:"Morocco",s:" santim",coins:[.5,1,2,5,10],notes:[20,50,100,200]}
];


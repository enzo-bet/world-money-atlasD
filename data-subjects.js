// ===== WHAT EACH NOTE OR COIN SHOWS (where I know it well) =====
// These labels appear on the illustrations. A name starting with @ is a person (drawn as a generic silhouette, not a likeness).
// Anything else is a scene or object (drawn as a generic landscape). Add more by following the pattern.
const ISSUER = {
  USD: "FEDERAL RESERVE NOTE", CAD: "BANK OF CANADA", GBP: "BANK OF ENGLAND", EUR: "EUROPEAN CENTRAL BANK", JPY: "BANK OF JAPAN",
  AUD: "RESERVE BANK OF AUSTRALIA", NZD: "RESERVE BANK OF NEW ZEALAND", CHF: "SWISS NATIONAL BANK", CNY: "THE PEOPLE'S BANK OF CHINA",
  INR: "RESERVE BANK OF INDIA", KRW: "THE BANK OF KOREA", SGD: "MONETARY AUTHORITY OF SINGAPORE", ZAR: "SOUTH AFRICAN RESERVE BANK",
  BRL: "BANCO CENTRAL DO BRASIL", THB: "BANK OF THAILAND", MYR: "BANK NEGARA MALAYSIA", IDR: "BANK INDONESIA",
  PHP: "BANGKO SENTRAL NG PILIPINAS", TRY: "CENTRAL BANK OF TURKEY"
};

// Notes: { value: { f: front subject, b: back subject } }
const NOTE_SUBJECT = {
  USD: { 1: { f: "@George Washington", b: "Great Seal of the United States" }, 2: { f: "@Thomas Jefferson", b: "Signing of the Declaration of Independence" },
    5: { f: "@Abraham Lincoln", b: "Lincoln Memorial" }, 10: { f: "@Alexander Hamilton", b: "US Treasury building" },
    20: { f: "@Andrew Jackson", b: "The White House" }, 50: { f: "@Ulysses S. Grant", b: "US Capitol" }, 100: { f: "@Benjamin Franklin", b: "Independence Hall" } },
  CAD: { 5: { f: "@Sir Wilfrid Laurier" }, 10: { f: "@Viola Desmond" }, 20: { f: "@Queen Elizabeth II" }, 50: { f: "@W. L. Mackenzie King" }, 100: { f: "@Sir Robert Borden" } },
  GBP: { 5: { b: "@Sir Winston Churchill" }, 10: { b: "@Jane Austen" }, 20: { b: "@J. M. W. Turner" }, 50: { b: "@Alan Turing" } },
  EUR: { 5: { f: "Classical architecture", b: "Classical bridge" }, 10: { f: "Romanesque architecture", b: "Romanesque bridge" }, 20: { f: "Gothic architecture", b: "Gothic bridge" },
    50: { f: "Renaissance architecture", b: "Renaissance bridge" }, 100: { f: "Baroque and Rococo architecture", b: "Baroque bridge" },
    200: { f: "Iron and glass architecture", b: "Iron and glass bridge" }, 500: { f: "20th-century architecture", b: "Modern bridge" } },
  JPY: { 1000: { f: "@Kitasato Shibasaburo", b: "The Great Wave off Kanagawa" }, 5000: { f: "@Tsuda Umeko", b: "Wisteria flowers" }, 10000: { f: "@Shibusawa Eiichi", b: "Tokyo Station" } },
  AUD: { 10: { f: "@Banjo Paterson", b: "@Dame Mary Gilmore" }, 20: { f: "@Mary Reibey", b: "@Rev. John Flynn" }, 50: { f: "@Edith Cowan", b: "@David Unaipon" }, 100: { f: "@Dame Nellie Melba", b: "@Sir John Monash" } },
  NZD: { 5: { f: "@Sir Edmund Hillary" }, 10: { f: "@Kate Sheppard" }, 20: { f: "@Queen Elizabeth II" }, 50: { f: "@Sir Apirana Ngata" }, 100: { f: "@Lord Rutherford" } },
  CNY: { 1: { f: "@Mao Zedong", b: "West Lake, Hangzhou" }, 5: { f: "@Mao Zedong", b: "Mount Tai" }, 10: { f: "@Mao Zedong", b: "Three Gorges of the Yangtze" },
    20: { f: "@Mao Zedong", b: "Li River, Guilin" }, 50: { f: "@Mao Zedong", b: "Potala Palace" }, 100: { f: "@Mao Zedong", b: "Great Hall of the People" } },
  INR: { 10: { f: "@Mahatma Gandhi", b: "Konark Sun Temple" }, 20: { f: "@Mahatma Gandhi", b: "Ellora Caves" }, 50: { f: "@Mahatma Gandhi", b: "Stone chariot at Hampi" },
    100: { f: "@Mahatma Gandhi", b: "Rani ki Vav" }, 200: { f: "@Mahatma Gandhi", b: "Sanchi Stupa" }, 500: { f: "@Mahatma Gandhi", b: "Red Fort" } },
  KRW: { 1000: { f: "@Yi Hwang" }, 5000: { f: "@Yi I" }, 10000: { f: "@King Sejong" }, 50000: { f: "@Shin Saimdang" } },
  SGD: { 2: { f: "@Yusof Ishak" }, 5: { f: "@Yusof Ishak" }, 10: { f: "@Yusof Ishak" }, 50: { f: "@Yusof Ishak" }, 100: { f: "@Yusof Ishak" } },
  ZAR: { 10: { f: "@Nelson Mandela", b: "Rhinoceros" }, 20: { f: "@Nelson Mandela", b: "Elephant" }, 50: { f: "@Nelson Mandela", b: "Lion" },
    100: { f: "@Nelson Mandela", b: "Cape buffalo" }, 200: { f: "@Nelson Mandela", b: "Leopard" } },
  BRL: { 2: { b: "Hawksbill turtle" }, 5: { b: "Great egret" }, 10: { b: "Green parrot" }, 20: { b: "Golden lion tamarin" }, 50: { b: "Jaguar" }, 100: { b: "Goliath grouper" }, 200: { b: "Maned wolf" } },
  TRY: { 5: { f: "@Atatürk" }, 10: { f: "@Atatürk" }, 20: { f: "@Atatürk" }, 50: { f: "@Atatürk" }, 100: { f: "@Atatürk" }, 200: { f: "@Atatürk" } }
};

// Coins: the design on one face
const COIN_SUBJECT = {
  CAD: { 0.05: "Beaver", 0.1: "Bluenose schooner", 0.25: "Caribou", 1: "Common loon", 2: "Polar bear" },
  AUD: { 0.05: "Echidna", 0.1: "Lyrebird", 0.2: "Platypus", 0.5: "Coat of arms", 1: "Five kangaroos", 2: "Aboriginal elder" },
  GBP: { 0.01: "Portcullis", 0.02: "Prince of Wales feathers", 0.05: "Thistle", 0.1: "Lion passant", 0.2: "Crowned Tudor rose", 0.5: "Britannia", 1: "Four national emblems", 2: "Britannia" },
  JPY: { 1: "Young tree", 5: "Rice, gear and water", 10: "Phoenix Hall, Byodoin", 50: "Chrysanthemum", 100: "Cherry blossoms", 500: "Paulownia" },
  USD: { 0.01: "Union shield", 0.05: "Monticello", 0.1: "Torch and branches", 0.25: "Eagle", 0.5: "Presidential seal", 1: "Eagle" },
  EUR: { 0.01: "Europe on the globe", 0.02: "Europe on the globe", 0.05: "Europe on the globe", 0.1: "Map of Europe", 0.2: "Map of Europe", 0.5: "Map of Europe", 1: "Map of Europe", 2: "Map of Europe" }
};

// ===== More designs that show an animal, plant or object (picked up by js/motifs.js) =====
Object.assign(COIN_SUBJECT.CAD, { 0.01: "Maple twigs" });
Object.assign(COIN_SUBJECT.USD, { 0.1: "Torch, olive and oak branches" });
Object.assign(COIN_SUBJECT.GBP, { 1: "Rose, thistle and shamrock" });
COIN_SUBJECT.NZD = { 0.5: "Tuatara", 1: "Kiwi", 2: "Kotuku (white heron)" };
COIN_SUBJECT.ZAR = { 1: "Springbok", 5: "Wildebeest" };
COIN_SUBJECT.KRW = { 10: "Dabotap pagoda", 50: "Rice stalk", 500: "Red-crowned crane" };
Object.assign(NOTE_SUBJECT.NZD, {
  5: { f: "@Sir Edmund Hillary", b: "Yellow-eyed penguin (hoiho)" }, 10: { f: "@Kate Sheppard", b: "Blue duck (whio)" },
  20: { f: "@Queen Elizabeth II", b: "New Zealand falcon (karearea)" }, 50: { f: "@Sir Apirana Ngata", b: "Kokako bird" }, 100: { f: "@Lord Rutherford", b: "Yellowhead (mohua) bird" } });

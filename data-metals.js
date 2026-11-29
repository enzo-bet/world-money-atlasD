// ===== PRECIOUS METALS AND GEMS =====
// Prices change every minute. The metal prices below are a snapshot (mid-point of bid and ask, from Kitco, Friday 27 November 2026)
// and can be edited on the page. Gem prices are rough ranges for typical good-quality stones, because real prices depend on the cut, colour, clarity,
// origin and treatment of each stone. Use them for orders of magnitude, not for buying or selling.
const PRICE_DATE = "27 November 2026";
const METALS = [
  { id: "gold", n: "Gold", sym: "Au", usd: 3654, density: 19.32, melt: 1064, color: "#dcb94e",
    hist: "The first metal people turned into jewellery, and the base of most money for 2,500 years. The Lydians struck coins from gold-silver alloy (electrum) around 600 BCE, and King Croesus later issued the first pure gold and silver coins. Britain moved to a gold standard in the early 1800s and the US in 1900. The Bretton Woods system of 1944 tied the US dollar to gold at $35 an ounce, until the US ended that link in 1971.",
    use: "Coins, bars, jewellery, electronics." },
  { id: "silver", n: "Silver", sym: "Ag", usd: 43.75, density: 10.49, melt: 962, color: "#cfd3d8",
    hist: "Silver was the everyday money of much of the world. The Roman denarius was a silver coin, and the 'pound sterling' began as a pound of silver. The huge mine at Potosí (in today's Bolivia), found in 1545, flooded Europe and Asia with silver coins. Most countries stopped making circulating silver coins in the 20th century because the metal became worth more than the face value.",
    use: "Coins, bullion, jewellery, solar panels, electronics." },
  { id: "platinum", n: "Platinum", sym: "Pt", usd: 1330, density: 21.45, melt: 1768, color: "#e4e8ee",
    hist: "Spanish explorers in South America called it 'platina' (little silver) and at first saw it as a nuisance in gold mining. It is far rarer than gold. It is used mainly in car exhaust catalysts, jewellery, and in some bullion coins and a few national coins.",
    use: "Catalytic converters, jewellery, bullion coins." },
  { id: "palladium", n: "Palladium", sym: "Pd", usd: 898, density: 12.02, melt: 1555, color: "#b9bfc9",
    hist: "Discovered in 1802 by the English chemist William Hyde Wollaston and named after the asteroid Pallas. It is a close relative of platinum. Today most of it goes into car exhaust catalysts. A few countries have made palladium bullion coins.",
    use: "Catalytic converters, electronics, bullion coins." }
];
// USD per carat, low and high, for a typical good-quality stone of about one carat
const GEMS = [
  { id: "diamond", n: "Diamond", lo: 2000, hi: 15000, mohs: "10", hist: "India was the world's only source until the 1720s, then Brazil and, from 1867, South Africa. The 3,106-carat Cullinan diamond was found in South Africa in 1905 and cut into stones that sit in the British crown jewels. Lab-grown diamonds have pushed down the price of natural stones in recent years." },
  { id: "ruby", n: "Ruby", lo: 1000, hi: 10000, mohs: "9", hist: "Red corundum. Burma (Myanmar) has been the most famous source for centuries, and the best stones can sell for far more than the range shown. It is the traditional gem for a 40th wedding anniversary." },
  { id: "sapphire", n: "Sapphire", lo: 500, hi: 5000, mohs: "9", hist: "Corundum in every colour except red; blue is the best known. Kashmir, Burma and Sri Lanka are classic sources. Fine stones can sell for much more than the range shown." },
  { id: "emerald", n: "Emerald", lo: 500, hi: 8000, mohs: "7.5 to 8", hist: "Mined in Egypt more than 3,000 years ago and prized by Cleopatra. Colombia is the most famous source today. Almost all emeralds have small cracks and are oiled to hide them, which is normal in the trade." },
  { id: "spinel", n: "Spinel", lo: 300, hi: 3000, mohs: "8", hist: "For centuries mistaken for ruby. The large 'Black Prince's Ruby' in the British Imperial State Crown is in fact a spinel." },
  { id: "tanzanite", n: "Tanzanite", lo: 300, hi: 1000, mohs: "6.5 to 7", hist: "Found in 1967 in northern Tanzania, the only place it is mined, which makes it one of the newest popular gems." },
  { id: "aquamarine", n: "Aquamarine", lo: 200, hi: 1000, mohs: "7.5 to 8", hist: "The blue-green form of beryl, the same mineral as emerald. Its name means 'sea water' in Latin." },
  { id: "paraiba", n: "Paraiba tourmaline", lo: 1000, hi: 15000, mohs: "7 to 7.5", hist: "Found in Paraiba, Brazil, in the late 1980s. Its glowing blue-green colour makes it one of the most valuable tourmalines." },
  { id: "opal", n: "Opal", lo: 10, hi: 150, mohs: "5.5 to 6.5", hist: "Australia produces most of the world's opal. Rare black opals are worth much more than the range shown." },
  { id: "topaz", n: "Topaz", lo: 20, hi: 100, mohs: "8", hist: "Blue topaz is very common, mostly heat-treated. Natural 'imperial' (orange-pink) topaz is much rarer and costs more." },
  { id: "amethyst", n: "Amethyst", lo: 20, hi: 50, mohs: "7", hist: "Purple quartz. Before large deposits were found in Brazil in the 1800s it was ranked with ruby and emerald, and was worth far more." },
  { id: "garnet", n: "Garnet", lo: 20, hi: 100, mohs: "6.5 to 7.5", hist: "A family of red, green and orange stones, used in jewellery since the Bronze Age. Rare green demantoid and tsavorite garnets cost more." },
  { id: "alexandrite", n: "Alexandrite", lo: 2000, hi: 15000, mohs: "8.5", hist: "A colour-changing chrysoberyl that looks green in daylight and red under lamplight. Found in Russia's Ural Mountains in the 1830s and named after the future Tsar Alexander II. Fine Russian stones are among the most expensive gems." },
  { id: "padparadscha", n: "Padparadscha sapphire", lo: 3000, hi: 20000, mohs: "9", hist: "A rare pink-orange sapphire, named after the Sinhalese word for the lotus flower. Sri Lanka is the classic source, and true padparadschas are scarce." },
  { id: "redberyl", n: "Red beryl", lo: 2000, hi: 10000, mohs: "7.5 to 8", hist: "A red form of beryl, the same mineral as emerald, found in commercial amounts almost only in Utah's Wah Wah Mountains. Most crystals are tiny, so cut stones over one carat are very rare." },
  { id: "benitoite", n: "Benitoite", lo: 1000, hi: 6000, mohs: "6 to 6.5", hist: "A sapphire-blue gem found in gem quality only in San Benito County, California, discovered in 1907. It is the official state gem of California." },
  { id: "demantoid", n: "Demantoid garnet", lo: 500, hi: 5000, mohs: "6.5 to 7", hist: "A green garnet with more sparkle than diamond. Found in Russia's Urals in the 1850s and loved by the jeweller Carl Fabergé. Stones with 'horsetail' inclusions are especially prized." },
  { id: "tsavorite", n: "Tsavorite garnet", lo: 300, hi: 2000, mohs: "7 to 7.5", hist: "A vivid green garnet found in Kenya and Tanzania in the late 1960s and named after Kenya's Tsavo National Park. It is rarely treated." },
  { id: "jadeite", n: "Jadeite jade", lo: 100, hi: 3000, mohs: "6.5 to 7", hist: "The rarer and more valuable of the two minerals called jade, mined mainly in Myanmar. Bright green 'imperial' jade can sell for far more than the range shown and has been treasured in China for centuries." },
  { id: "morganite", n: "Morganite", lo: 50, hi: 300, mohs: "7.5 to 8", hist: "Pink to peach beryl, named in 1911 after the banker and gem collector J. P. Morgan. Most stones are heated to improve the pink colour." },
  { id: "peridot", n: "Peridot", lo: 50, hi: 400, mohs: "6.5 to 7", hist: "Green olivine, one of the few gems that comes in only one colour. The ancient Egyptians mined it on Zabargad Island in the Red Sea, and some has even been found in meteorites." },
  { id: "tourmaline", n: "Tourmaline", lo: 50, hi: 500, mohs: "7 to 7.5", hist: "Comes in more colours than any other gem, including 'watermelon' stones that are pink inside and green outside. Brazil, Afghanistan and Africa are major sources." },
  { id: "zircon", n: "Zircon", lo: 50, hi: 300, mohs: "6.5 to 7.5", hist: "A natural gem with brilliant sparkle, not to be confused with man-made cubic zirconia. Some zircon crystals from Australia are over 4.3 billion years old, the oldest known pieces of Earth." },
  { id: "kunzite", n: "Kunzite", lo: 50, hi: 200, mohs: "6.5 to 7", hist: "Pink to violet spodumene, named after the gem expert George F. Kunz of Tiffany & Co. Its colour can fade in strong sunlight." },
  { id: "moonstone", n: "Moonstone", lo: 10, hi: 100, mohs: "6 to 6.5", hist: "A feldspar with a soft blue-white glow that seems to move across the stone. Sri Lanka and India are classic sources, and it was hugely popular in Art Nouveau jewellery." },
  { id: "citrine", n: "Citrine", lo: 10, hi: 40, mohs: "7", hist: "Yellow to orange quartz. Natural citrine is rare; most on the market is heated amethyst from Brazil." },
  { id: "iolite", n: "Iolite", lo: 20, hi: 100, mohs: "7 to 7.5", hist: "A violet-blue gem that changes colour depending on the angle. Legend says Viking navigators used thin slices of it to find the sun on cloudy days." },
  { id: "turquoise", n: "Turquoise", lo: 2, hi: 50, mohs: "5 to 6", hist: "An opaque blue-green stone mined in Iran and Egypt for thousands of years and treasured by Native American cultures. Persian 'robin's egg blue' turquoise is the most prized." },
  { id: "lapis", n: "Lapis lazuli", lo: 1, hi: 10, mohs: "5 to 5.5", hist: "A deep blue rock flecked with golden pyrite, mined in Afghanistan for over 6,000 years. Ground into ultramarine pigment, it was once more valuable than gold for Renaissance painters." }
];
const UNITS = { g: ["gram", 1], kg: ["kilogram", 1000], ozt: ["troy ounce", 31.1034768], oz: ["ounce (everyday)", 28.349523125], lb: ["pound (everyday)", 453.59237],
  dwt: ["pennyweight", 1.55517384], gr: ["grain", 0.06479891], tola: ["tola", 11.6638038], ct: ["carat (gems)", 0.2] };
const PURITY = [["Pure (99.9%)", 0.999], ["24 karat", 1], ["22 karat (91.7%)", 0.9167], ["18 karat (75%)", 0.75], ["14 karat (58.5%)", 0.585], ["10 karat (41.7%)", 0.417],
  ["Sterling silver (92.5%)", 0.925], ["Platinum 95%", 0.95], ["Coin silver (90%)", 0.9]];
// Famous coins: total weight in grams and fineness (share that is the precious metal)
const BULLION = [
  { n: "Canadian Gold Maple Leaf, 1 oz", m: "gold", g: 31.1035, f: 0.9999 }, { n: "Canadian Silver Maple Leaf, 1 oz", m: "silver", g: 31.1035, f: 0.9999 },
  { n: "American Gold Eagle, 1 oz", m: "gold", g: 33.931, f: 0.9167 }, { n: "American Silver Eagle, 1 oz", m: "silver", g: 31.1035, f: 0.999 },
  { n: "South African Krugerrand, 1 oz", m: "gold", g: 33.93, f: 0.9167 }, { n: "British gold sovereign", m: "gold", g: 7.988, f: 0.9167 },
  { n: "Austrian Vienna Philharmonic, 1 oz silver", m: "silver", g: 31.1035, f: 0.999 }, { n: "Australian Platinum Koala, 1 oz", m: "platinum", g: 31.1035, f: 0.9995 }
];

// ===== WHAT THE ILLUSTRATIONS ARE BASED ON =====
// Illustrations are drawn in code. They show the correct value, currency and (where listed here) the real
// colour scheme of each note and the real metal and shape of each coin. They are NOT copies of the artwork.
// Currencies that aren't listed here get a generic illustration with a neutral colour.
// To add one: NOTE_DESIGN[CODE] = { value: "colour" }  or  { value: ["base colour", "accent colour"] }.
const TINT = {
  grey: "#c4c8ce", red: "#e07a78", blue: "#7aa8e6", orange: "#f0a65a", green: "#86c795", yellowbrown: "#d2b36c",
  purple: "#b18ad0", pink: "#eca3bd", yellow: "#f2df6a", brown: "#b28f72", turquoise: "#69cfc9", lavender: "#bfa9e0",
  magenta: "#d070a8", cream: "#e9e4cc"
};
const NOTE_DESIGN = {
  USD: { 1: ["green"], 2: ["green"], 5: ["green", "purple"], 10: ["green", "orange"], 20: ["green"], 50: ["green", "pink"], 100: ["green", "blue"] },
  CAD: { 5: "blue", 10: "purple", 20: "green", 50: "red", 100: "brown" },
  EUR: { 5: "grey", 10: "red", 20: "blue", 50: "orange", 100: "green", 200: "yellowbrown", 500: "purple" },
  GBP: { 5: "turquoise", 10: "orange", 20: "purple", 50: "red" },
  JPY: { 1000: "blue", 5000: "purple", 10000: "brown" },
  AUD: { 5: "purple", 10: "blue", 20: "orange", 50: "yellow", 100: "green" },
  NZD: { 5: "orange", 10: "blue", 20: "green", 50: "purple", 100: "red" },
  CHF: { 10: "yellow", 20: "red", 50: "green", 100: "blue", 200: "brown", 1000: "purple" },
  CNY: { 1: "green", 5: "purple", 10: "blue", 20: "brown", 50: "green", 100: "red" },
  INR: { 10: "brown", 20: "yellow", 50: "blue", 100: "lavender", 200: "yellow", 500: "grey" },
  SGD: { 2: "purple", 5: "green", 10: "red", 50: "blue", 100: "orange" },
  ZAR: { 10: "green", 20: "brown", 50: "red", 100: "blue", 200: "orange" },
  KRW: { 1000: "blue", 5000: "brown", 10000: "green", 50000: "yellow" },
  BRL: { 2: "grey", 5: "purple", 10: "red", 20: "yellow", 50: "orange", 100: "blue", 200: "grey" },
  THB: { 20: "green", 50: "blue", 100: "red", 500: "purple", 1000: "brown" },
  TWD: { 100: "red", 200: "green", 500: "brown", 1000: "blue", 2000: "purple" },
  TRY: { 5: "brown", 10: "red", 20: "green", 50: "orange", 100: "blue", 200: "purple" },
  IDR: { 2000: "grey", 5000: "brown", 10000: "purple", 20000: "green", 50000: "blue", 100000: "red" },
  PHP: { 20: "orange", 50: "red", 100: "purple", 200: "green", 500: "yellow", 1000: "blue" },
  MXN: { 20: "blue", 50: "magenta", 100: "red", 200: "green", 500: "blue", 1000: "purple" },
  PLN: { 10: "brown", 20: "pink", 50: "orange", 100: "green", 200: "yellowbrown", 500: "turquoise" },
  MYR: { 1: "blue", 5: "green", 10: "red", 20: "orange", 50: "turquoise", 100: "purple" }
};
// Currencies whose notes are fully polymer (shown with a clear window)
const POLYMER = ["CAD", "GBP", "AUD", "NZD", "RON", "VND", "ILS", "BND", "PGK"];

// Coins: metal = copper | silver | gold. ring/core = two-metal coin. sides = polygon sides. square = square coin.
const COIN_DESIGN = {
  USD: { 0.01: { metal: "copper" }, 0.05: { metal: "silver" }, 0.1: { metal: "silver" }, 0.25: { metal: "silver" }, 0.5: { metal: "silver" }, 1: { metal: "gold" } },
  CAD: { 0.05: { metal: "silver" }, 0.1: { metal: "silver" }, 0.25: { metal: "silver" }, 0.5: { metal: "silver" }, 1: { metal: "gold", sides: 11 }, 2: { ring: "silver", core: "gold" } },
  EUR: { 0.01: { metal: "copper" }, 0.02: { metal: "copper" }, 0.05: { metal: "copper" }, 0.1: { metal: "gold" }, 0.2: { metal: "gold" }, 0.5: { metal: "gold" }, 1: { ring: "gold", core: "silver" }, 2: { ring: "silver", core: "gold" } },
  GBP: { 0.01: { metal: "copper" }, 0.02: { metal: "copper" }, 0.05: { metal: "silver" }, 0.1: { metal: "silver" }, 0.2: { metal: "silver", sides: 7 }, 0.5: { metal: "silver", sides: 7 }, 1: { ring: "gold", core: "silver", sides: 12 }, 2: { ring: "gold", core: "silver" } },
  JPY: { 1: { metal: "silver" }, 5: { metal: "gold" }, 10: { metal: "copper" }, 50: { metal: "silver" }, 100: { metal: "silver" }, 500: { metal: "gold" } },
  AUD: { 0.05: { metal: "silver" }, 0.1: { metal: "silver" }, 0.2: { metal: "silver" }, 0.5: { metal: "silver", sides: 12 }, 1: { metal: "gold" }, 2: { metal: "gold" } },
  KRW: { 10: { metal: "copper" }, 50: { metal: "silver" }, 100: { metal: "silver" }, 500: { metal: "silver" } },
  AWG: { 0.5: { metal: "silver", square: true } }
};

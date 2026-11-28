// ===== DIGITAL CURRENCIES =====
// Snapshot prices in US dollars from Coinbase Exchange as reported on 27 November 2026 (about 8 am Eastern); stablecoins are shown at their $1 target.
// The page tries to download live prices from CoinGecko when it opens, and every price can be edited. Crypto prices move every second.
const CRYPTO_DATE = "27 November 2026";
const COINS = [
  { id: "bitcoin", small: ["satoshi", 1e-8], cg: "bitcoin", sym: "BTC", n: "Bitcoin", usd: 61508, dec: 8, unit: "satoshi (1 BTC = 100,000,000 satoshis)", year: 2009, by: "Satoshi Nakamoto (a pseudonym)",
    d: "The first cryptocurrency. Transactions are recorded on a public ledger (the blockchain) that no bank or government runs. Only 21 million bitcoin can ever exist, and the reward for adding new blocks is cut in half about every four years (the last halving, in April 2024, cut it to 3.125 bitcoin per block)." },
  { id: "ethereum", small: ["wei", 1e-18], cg: "ethereum", sym: "ETH", n: "Ether (Ethereum)", usd: 1720, dec: 6, unit: "gwei (1 ETH = 1,000,000,000 gwei)", year: 2015, by: "Vitalik Buterin and co-founders",
    d: "A blockchain that can run small programs called smart contracts, so it hosts many other tokens and apps. It stopped using energy-hungry mining in September 2022 (the 'Merge') and now uses proof of stake." },
  { id: "tether", small: ["micro-USDT", 1e-6], cg: "tether", sym: "USDT", n: "Tether", usd: 1, dec: 2, unit: "", year: 2014, by: "Tether Limited",
    d: "A stablecoin: a token meant to stay worth one US dollar. Traders use stablecoins to move in and out of other coins without going back to a bank." },
  { id: "usdc", small: ["micro-USDC", 1e-6], cg: "usd-coin", sym: "USDC", n: "USD Coin", usd: 1, dec: 2, unit: "", year: 2018, by: "Circle and Coinbase",
    d: "Another dollar stablecoin. The company behind it says each coin is backed by reserves; the promise is only as good as those reserves." },
  { id: "xrp", small: ["drop", 1e-6], cg: "ripple", sym: "XRP", n: "XRP", usd: 0.9725, dec: 4, unit: "drop (1 XRP = 1,000,000 drops)", year: 2012, by: "Ripple founders",
    d: "Built for fast, cheap payments between banks and payment firms." },
  { id: "solana", small: ["lamport", 1e-9], cg: "solana", sym: "SOL", n: "Solana", usd: 73.09, dec: 4, unit: "lamport (1 SOL = 1,000,000,000 lamports)", year: 2020, by: "Anatoly Yakovenko",
    d: "A fast blockchain that, like Ethereum, runs smart contracts." },
  { id: "dogecoin", small: ["koinu", 1e-8], cg: "dogecoin", sym: "DOGE", n: "Dogecoin", usd: 0.0586, dec: 4, unit: "", year: 2013, by: "Billy Markus and Jackson Palmer",
    d: "Started as a joke based on the 'Doge' dog meme, and became one of the best known coins anyway." },
  { id: "cardano", small: ["lovelace", 1e-6], cg: "cardano", sym: "ADA", n: "Cardano", usd: 0.1523, dec: 4, unit: "lovelace (1 ADA = 1,000,000 lovelace)", year: 2017, by: "Charles Hoskinson",
    d: "A blockchain built around peer-reviewed research, using proof of stake." }
];
const CRYPTO_TIMELINE = [
  ["31 Oct 2008", "Satoshi Nakamoto publishes the Bitcoin white paper."],
  ["3 Jan 2009", "The first Bitcoin block (the 'genesis block') is mined."],
  ["22 May 2010", "A programmer pays 10,000 bitcoin for two pizzas, the first well-known real-world purchase. Fans mark it as Bitcoin Pizza Day."],
  ["Feb 2014", "Mt. Gox, then the biggest Bitcoin exchange, collapses with huge losses for customers."],
  ["Jul 2015", "Ethereum launches."],
  ["Oct 2020", "The Bahamas launches the Sand Dollar, among the first central bank digital currencies."],
  ["Sep 2021", "El Salvador makes Bitcoin legal tender. Acceptance by businesses was later made voluntary."],
  ["Sep 2022", "Ethereum switches to proof of stake."],
  ["Jan 2024", "The US securities regulator approves the first exchange-traded funds that hold Bitcoin directly."],
  ["Apr 2024", "Bitcoin's fourth halving cuts the new-bitcoin reward per block to 3.125."]
];
const CBDC = [
  ["Bahamas", "Sand Dollar", "Launched in October 2020, one of the first."], ["Nigeria", "eNaira", "Launched in October 2021."], ["Jamaica", "JAM-DEX", "Launched in 2022."],
  ["China", "e-CNY (digital yuan)", "Tested in pilots in many cities since 2020."], ["Euro area", "Digital euro", "Being prepared by the European Central Bank; check its site for the current status."],
  ["United Kingdom", "Digital pound", "Studied by the Bank of England and HM Treasury; check their sites for the current status."]
];

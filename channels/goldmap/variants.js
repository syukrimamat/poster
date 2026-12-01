// GoldMap EA: poster variants.
// Each entry is one poster. Copy an entry, change the text, then run:
//   node channels/goldmap/render.js            (all variants)
//   node channels/goldmap/render.js hunter     (one variant by id)
//
// Text syntax: wrap a word in [brackets] to colour it with the accent.
// accent: "red" | "blue"   (colour of the highlighted words in the cards)
// bg: optional image path relative to this folder, e.g. "assets/panther.jpg"
//     (put your own panther / gold background here; a dark overlay is added)

window.GOLDMAP_TRADES = {
  // Trade list shown on the phone. Replace with your own MT5 history.
  label: "DEMO ACCOUNT",          // shown as a badge on the phone; "" to hide
  hideBalance: false,             // true = blur the Profit / Balance figures
  trades: [
    { sym: "XAUUSD.sc", side: "sell", lot: "0.01", from: "3519.08", to: "3516.92", pl: "2.16",  time: "2026.11.20 22:55:07" },
    { sym: "XAUUSD.sc", side: "buy",  lot: "0.01", from: "3519.51", to: "3521.93", pl: "2.42",  time: "2026.11.20 22:59:34" },
    { sym: "XAUUSD.sc", side: "buy",  lot: "0.01", from: "3524.78", to: "3526.83", pl: "2.05",  time: "2026.11.20 23:00:58" },
    { sym: "XAUUSD.sc", side: "buy",  lot: "0.01", from: "3526.27", to: "3518.99", pl: "-7.28", time: "2026.11.20 23:22:06" },
    { sym: "XAUUSD.sc", side: "buy",  lot: "0.02", from: "3522.59", to: "3519.11", pl: "-6.96", time: "2026.11.20 23:22:05" },
    { sym: "XAUUSD.sc", side: "buy",  lot: "0.03", from: "3520.38", to: "3519.13", pl: "-3.75", time: "2026.11.20 23:22:04" },
    { sym: "XAUUSD.sc", side: "buy",  lot: "0.05", from: "3518.62", to: "3519.27", pl: "3.25",  time: "2026.11.20 23:22:04" },
    { sym: "XAUUSD.sc", side: "buy",  lot: "0.08", from: "3516.19", to: "3519.36", pl: "25.36", time: "2026.11.20 23:22:03" },
    { sym: "XAUUSD.sc", side: "buy",  lot: "0.13", from: "3514.56", to: "3519.21", pl: "60.45", time: "2026.11.20 23:22:03" },
    { sym: "XAUUSD.sc", side: "buy",  lot: "0.01", from: "3523.29", to: "3522.83", pl: "-0.46", time: "2026.11.20 23:34:07" },
    { sym: "XAUUSD.sc", side: "buy",  lot: "0.02", from: "3519.49", to: "3522.81", pl: "6.64",  time: "2026.11.20 23:34:06" },
    { sym: "XAUUSD.sc", side: "buy",  lot: "0.01", from: "3524.59", to: "3526.60", pl: "2.01",  time: "2026.11.20 23:34:29" }
  ],
  summary: [
    ["Deposit", "0.00"],
    ["Profit", "22 824.83"],
    ["Swap", "0.00"],
    ["Commission", "0.00"],
    ["Balance", "22 824.83"]
  ]
};

window.GOLDMAP_VARIANTS = [
  {
    id: "why-click",
    hook1: "WHY CLICK",
    hook2: "EVERY ENTRY?",
    hookOrder: "white-red",
    sub: "LET GOLDMAP EA EXECUTE A PROGRAMMED XAUUSD STRATEGY.",
    tag: "AI-ASSISTED · RUNS ON MT5",
    accent: "red",
    features: [
      { icon: "gear",   title: "FULLY AUTOMATED [EXECUTION]", desc: "Trades based on a programmed strategy." },
      { icon: "bars",   title: "BUILT FOR [XAUUSD]",          desc: "An automated gold trading system." },
      { icon: "shield", title: "SYSTEMATIC [EXECUTION]",      desc: "Follows predefined trading rules." },
      { icon: "globe",  title: "AUTOMATED TRADING",           desc: "Reduces the need for manual entries." }
    ],
    cta: "EXPLORE GOLDMAP EA",
    bg: ""
  },
  {
    id: "hunter",
    hook1: "GOLD HAS A",
    hook2: "NEW HUNTER",
    hookOrder: "white-red",
    sub: "AUTOMATED XAUUSD EXECUTION ON METATRADER 5",
    tag: "",
    accent: "blue",
    features: [
      { icon: "gear",   title: "FULLY AUTOMATED [EXECUTION]", desc: "Trades based on a programmed strategy." },
      { icon: "bars",   title: "BUILT FOR [XAUUSD]",          desc: "An automated gold trading system." },
      { icon: "shield", title: "SYSTEMATIC [EXECUTION]",      desc: "Follows predefined trading rules." },
      { icon: "globe",  title: "AUTOMATED TRADING",           desc: "Reduces the need for manual entries." }
    ],
    cta: "EXPLORE GOLDMAP EA",
    bg: ""
  },
  {
    id: "gold-moves",
    hook1: "GOLD MOVES.",
    hook2: "GOLDMAP EXECUTES.",
    hookOrder: "red-white",
    sub: "RULE-BASED XAUUSD TRADE EXECUTION.",
    tag: "AI-ASSISTED · RUNS ON MT5",
    accent: "red",
    features: [
      { icon: "bolt",    title: "FULLY AUTOMATED [EXECUTION]", desc: "Trade execution based on a programmed strategy." },
      { icon: "gold",    title: "BUILT FOR [XAUUSD]",          desc: "An automated gold trading system." },
      { icon: "sliders", title: "SYSTEMATIC [EXECUTION]",      desc: "Follows predefined trading rules." },
      { icon: "monitor", title: "AUTOMATED TRADING",           desc: "Reduces the need for manual entries." }
    ],
    cta: "EXPLORE GOLDMAP EA",
    bg: ""
  },
  {
    id: "autopilot",
    hook1: "GOLD TRADING",
    hook2: "ON AUTOPILOT",
    hookOrder: "blue-red",
    sub: "LET THE SYSTEM EXECUTE. YOU FOCUS ON WHAT MATTERS.",
    tag: "",
    accent: "blue",
    features: [
      { icon: "gear",      title: "FULLY AUTOMATED [EXECUTION]", desc: "Trades based on a programmed strategy." },
      { icon: "bars",      title: "BUILT FOR [XAUUSD]",          desc: "An automated gold trading system." },
      { icon: "clipboard", title: "TRADE HISTORY [FOR REVIEW]",  desc: "Every entry logged in MetaTrader 5." }
    ],
    cta: "EXPLORE GOLDMAP EA",
    bg: ""
  }
];

window.GOLDMAP_DISCLAIMER =
  "Trading involves risk. Past performance does not guarantee future results.";

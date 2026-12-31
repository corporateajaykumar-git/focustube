/* FocusTube — Distraction-Free YouTube Search & Focus Player */
(() => {
  "use strict";

  const STORAGE_KEYS = {
    theme: "focustube_theme_v1",
    uiLang: "focustube_uilang_v1",
    apiKey: "focustube_yt_apikey_v1",
    strictness: "focustube_strictness_v1",
    blockedWords: "focustube_blocked_words_v1",
    bookmarks: "focustube_bookmarks_v1",
    customVideos: "focustube_custom_videos_v1",
    history: "focustube_history_v1",
    notes: "focustube_notes_v1",
    autoFullscreen: "focustube_auto_fullscreen_v1",
    autoLockSec: "focustube_auto_lock_sec_v1",
    showDirectory: "focustube_show_directory_v1",
    progress: "focustube_progress_v1",
    playbackSpeed: "focustube_speed_v1"
  };

  const DEFAULT_BLOCKED = [
    "prank", "meme", "roast", "vlog", "funny", "comedy",
    "song", "music video", "whatsapp status", "reaction",
    "giveaway", "challenge", "gaming", "reel", "troll",
    "biggboss", "trailer", "cricket", "astrology"
  ];

  // Bilingual UI copy (EN / Hinglish)
  const I18N = {
    en: {
      tagline: "No-Noise YouTube",
      searchBtn: "Search",
      searchPlaceholder: "Search topic (e.g., exponential moving average) or paste YouTube URL...",
      savedBtn: "Saved",
      fmtAll: "All",
      fmtLong: "Long Video",
      fmtShort: "Shorts",
      categoriesBtn: "Categories & Topics",
      relatedBtn: "Related Categories",
      strictBtn: "Strict Focus",
      langAll: "All Languages",
      sortRel: "Most Relevant",
      sortLong: "Longest First",
      sortShort: "Shortest First",
      addUrlBtn: "Add URL",
      dirTitle: "All YouTube Categories & Topics",
      dirSub: "Pick or type any category or topic to load its videos. Nothing loads automatically.",
      turnOffBtn: "Turn Off",
      dirSearchBtn: "Search",
      homeTitle: "Search YouTube With Zero Noise",
      homeDesc: "No unsolicited videos or feed distractions. Type any keyword below, or turn ON Categories & Topics whenever you want to explore.",
      browseCatBtn: "Browse All Categories & Topics",
      hideCatBtn: "Hide Categories & Topics",
      dirOpenBtn: "Browse All Categories & Topics",
      dirHideBtn: "Hide Categories & Topics",
      dirOn: "ON",
      dirOff: "OFF",
      exploreRelated: "Related Topic Categories:",
      tryTopics: "Quick Focus:",
      tabBookmarks: "Bookmarked",
      tabCustom: "Added Links",
      tabOffline: "Offline Vault",
      tabHistory: "Watch History",
      longSectionLabel: "Long Videos",
      shortSectionLabel: "Short Videos (≤ 60s)",
      relatedHeading: "Related Categories",
      relatedDesc: "Companion topics linked to your search — toggle off anytime to return to exact matches only.",
      hideRelated: "Hide Related",
      openYoutube: "Open on YouTube",
      fullscreenBtn: "Rotate Fullscreen",
      audioFocusBtn: "Black Lock",
      zoomDoneBtn: "Done",
      offlineBtn: "Offline",
      notesLabel: "Focus Notes",
      sameTopicQueue: "More on This Topic",
      settingsTitle: "FocusTube Settings & Live YouTube API",
      settingsSubtitle: "Stored only inside your browser (localStorage).",
      apiHelp: "Search ANY keyword live right away without an API key. Optionally add your free Google YouTube Data API v3 key for ultra-fast official results.",
      strictnessLabel: "Keyword Strictness Threshold",
      blockedLabel: "Blocked Distraction Keywords",
      blockedHelp: "Comma-separated words. Any video containing these in title or tags is automatically hidden in Strict Focus mode.",
      autoRotateTitle: "Auto-Fullscreen & Rotate on Play",
      autoRotateDesc: "Automatically enter fullscreen landscape for Long videos (and portrait for Shorts) when you tap a card on mobile.",
      autoLockTitle: "Auto Pure-Black Pocket Lock (4-Tap Unlock)",
      autoLockDesc: "Automatically turns the entire screen pure black with zero words after inactivity so audio keeps playing in your pocket. Tap 4 times to unlock.",
      addModalTitle: "Add YouTube Video or Short",
      addModalSub: "Paste any YouTube watch or Shorts link to save & play without distractions.",
      exactMatches: "Exact Keyword Matches",
      noExact: "No videos matched this filter.",
      excludedSuffix: "off-topic hidden"
    },
    hi: {
      tagline: "Bina Faltu Videos",
      searchBtn: "Khojein",
      searchPlaceholder: "Koi bhi topic likhein ya YouTube link paste karein...",
      savedBtn: "Saved",
      fmtAll: "Sabhi",
      fmtLong: "Long Video",
      fmtShort: "Short Video",
      categoriesBtn: "Categories & Topics",
      relatedBtn: "Related Categories",
      strictBtn: "Strict Focus",
      langAll: "Sabhi Bhasha",
      sortRel: "Sabse Relevant",
      sortLong: "Bade Video Pehle",
      sortShort: "Chhote Video Pehle",
      addUrlBtn: "Link Jodein",
      dirTitle: "YouTube Ki Sabhi Categories Aur Topics",
      dirSub: "Jis category ya topic par click/search karenge usi ki videos aayengi. Apne aap kuch nahi khulega.",
      turnOffBtn: "Off Karein",
      dirSearchBtn: "Khojein",
      homeTitle: "Bina Faltu Videos Ke YouTube Chalayein",
      homeDesc: "Shuru mein koi video nahi aayegi. Upar ya neeche apna keyword search karein, ya apni marzi se Categories & Topics ON karein.",
      browseCatBtn: "Sabhi Categories & Topics Kholen",
      hideCatBtn: "Categories & Topics Band Karein",
      dirOpenBtn: "Sabhi Categories & Topics Kholen",
      dirHideBtn: "Categories & Topics Band Karein",
      dirOn: "ON",
      dirOff: "OFF",
      exploreRelated: "Milte-Julte Topics (Categories):",
      tryTopics: "Quick Topics:",
      tabBookmarks: "Bookmark Kiye",
      tabCustom: "Mere Links",
      tabOffline: "Offline Vault",
      tabHistory: "Dekhe Hue",
      longSectionLabel: "Long Videos (Detailed)",
      shortSectionLabel: "Short Videos (≤ 60 sec)",
      relatedHeading: "Related Categories (Sambandhit Topics)",
      relatedDesc: "Aapke keyword se jude dusre zaroori topics. Sirf exact videos dekhne ke liye upar button off kar dein.",
      hideRelated: "Related Chhupayein",
      openYoutube: "YouTube par Kholen",
      fullscreenBtn: "Rotate Full",
      audioFocusBtn: "Black Lock",
      zoomDoneBtn: "Done",
      offlineBtn: "Offline / DL",
      notesLabel: "Study Notes",
      sameTopicQueue: "Isi Topic Ke Aur Videos",
      settingsTitle: "Settings & Live YouTube Search API",
      settingsSubtitle: "Aapka data sirf aapke browser mein safe rehta hai.",
      apiHelp: "Bina API key ke bhi sabhi keywords live search hote hain. Chahein to free YouTube Data API v3 key bhi add kar sakte hain.",
      strictnessLabel: "Keyword Strictness (Kitna Exact Chahiye)",
      blockedLabel: "Faltu / Blocked Keywords",
      blockedHelp: "In shabdon wale videos Strict Focus mode mein apne-aap hide ho jayenge.",
      autoRotateTitle: "Video Chalne par Auto-Rotate Fullscreen",
      autoRotateDesc: "Mobile par Long video tap karte hi fullscreen landscape (aur Shorts portrait) mein khule.",
      autoLockTitle: "Apne-Aap Black Screen Lock (4-Tap Unlock)",
      autoLockDesc: "Kuch seconds bina touch ke poori screen bina ek word likhe pure black & lock ho jayegi. 4 baar tap karne par unlock hogi.",
      addModalTitle: "Apna YouTube Video ya Short Jodein",
      addModalSub: "Koi bhi YouTube video ya Shorts link paste karein aur bina distraction ke dekhein.",
      exactMatches: "Exact Keyword Videos",
      noExact: "Is filter ke liye koi video nahi mila.",
      excludedSuffix: "faltu/off-topic hataye"
    }
  };

  // Verified YouTube videos discovered via search (zero fabricated IDs)
  const CURATED_VIDEOS = [
    // === EXPONENTIAL MOVING AVERAGE (LONG) ===
    {
      id: "7ASY4PtZUTQ",
      title: "Moving Average & Exponential Moving Average | SMA-EMA Trading Strategy",
      channel: "Pushkar Raj Thakur",
      format: "long",
      durationSec: 0,
      durationLabel: "Long Tutorial",
      category: "Exponential Moving Average",
      lang: "hi",
      tags: ["ema", "sma", "exponential moving average", "moving average", "share market", "stock market", "trading strategy", "technical analysis"],
      description: "Detailed Hindi stock market training explaining how Simple Moving Average (SMA) and Exponential Moving Average (EMA) differ and how traders combine them for trend following."
    },
    {
      id: "gBv87anUsws",
      title: "EMA Trading Strategy in Hindi | Moving Average & Exponential Moving Average Difference",
      channel: "Stock Market Training",
      format: "long",
      durationSec: 0,
      durationLabel: "Long Tutorial",
      category: "Exponential Moving Average",
      lang: "hi",
      tags: ["ema", "exponential moving average", "moving average", "hindi", "share market", "stock market"],
      description: "Clear explanation in Hindi of why EMA reacts faster to recent closing prices than SMA and how to spot trend shifts."
    },
    {
      id: "59psFMNMSoY",
      title: "EMA Trading Strategy for Beginners | Spot Trends with 200 EMA",
      channel: "Trading Guide",
      format: "long",
      durationSec: 0,
      durationLabel: "Long Guide",
      category: "Exponential Moving Average",
      lang: "hi",
      tags: ["ema", "200 ema", "exponential moving average", "trend", "share market", "beginners"],
      description: "Beginner-friendly walkthrough of the 200 EMA strategy for identifying long-term trend bias and cleaner entries."
    },
    {
      id: "c0_o6RS-p4g",
      title: "EMA 9 + EMA 21 Crossover Strategy (Hindi) | 5 Min Scalping Setup",
      channel: "Scalping Setup Hindi",
      format: "long",
      durationSec: 0,
      durationLabel: "Long Setup",
      category: "Exponential Moving Average",
      lang: "hi",
      tags: ["ema", "9 ema", "21 ema", "crossover", "exponential moving average", "intraday", "scalping", "share market"],
      description: "Step-by-step 9 EMA and 21 EMA crossover setup in Hindi covering clear entry triggers, stop-loss placement, and targets."
    },
    {
      id: "zKgQwXt3z9o",
      title: "10:20 EMA Trading Strategy By Anant Ladha | Trading for Beginners",
      channel: "Neeraj Joshi",
      format: "long",
      durationSec: 0,
      durationLabel: "Long Strategy",
      category: "Exponential Moving Average",
      lang: "hi",
      tags: ["ema", "10 ema", "20 ema", "exponential moving average", "swing trading", "share market", "neeraj joshi"],
      description: "Practical explanation of the 10:20 EMA strategy for beginners looking to trade momentum pullbacks in stocks."
    },
    {
      id: "otgmsl7ksFo",
      title: "5 EMA Trading Strategy in Hindi | Entry, Stop Loss, Target",
      channel: "Market Udaan",
      format: "long",
      durationSec: 0,
      durationLabel: "Long Strategy",
      category: "Exponential Moving Average",
      lang: "hi",
      tags: ["5 ema", "ema", "exponential moving average", "intraday", "stop loss", "share market"],
      description: "Intraday 5 EMA trading rules in Hindi with alert candle confirmation, strict stop-loss, and target management."
    },
    {
      id: "MoniTRqznC4",
      title: "5 EMA Strategy: 5-Minute Sell Setup Explained in Hindi",
      channel: "Market Udaan",
      format: "long",
      durationSec: 0,
      durationLabel: "Long Setup",
      category: "Exponential Moving Average",
      lang: "hi",
      tags: ["5 ema", "ema", "exponential moving average", "sell setup", "mean reversion", "share market"],
      description: "Learn when a candle closes completely away from the 5 EMA and how traders look for mean-reversion sell setups."
    },
    {
      id: "pMFP4UuFmjI",
      title: "Moving Average Trading Strategy Masterclass for Beginners",
      channel: "Market Masterclass",
      format: "long",
      durationSec: 0,
      durationLabel: "Masterclass",
      category: "Exponential Moving Average",
      lang: "hi",
      tags: ["moving average", "ema", "sma", "exponential moving average", "masterclass", "share market"],
      description: "Complete beginner-to-intermediate breakdown of moving averages as dynamic support, resistance, and trend filters."
    },
    {
      id: "BhAZD_Qr-dU",
      title: "EMA Trading Strategy: How to Use Exponential Moving Average",
      channel: "Trading Training",
      format: "long",
      durationSec: 0,
      durationLabel: "Long Tutorial",
      category: "Exponential Moving Average",
      lang: "en",
      tags: ["ema", "exponential moving average", "moving average", "strategy", "stock market", "trading"],
      description: "Step-by-step guide explaining what an Exponential Moving Average is, why traders prefer it, and how to use EMA ribbons."
    },
    {
      id: "ADRTal_rWFk",
      title: "The ONLY Moving Average Trading Video You'll EVER Need",
      channel: "The Trading Channel",
      format: "long",
      durationSec: 0,
      durationLabel: "Full Course",
      category: "Exponential Moving Average",
      lang: "en",
      tags: ["moving average", "ema", "exponential moving average", "sma", "trading", "technical analysis"],
      description: "Comprehensive beginner-to-advanced training on EMA settings, dynamic support/resistance, and avoiding whipsaws."
    },
    {
      id: "joHKNtPYtLo",
      title: "Time Series 101: Exponential Moving Average, A Visual Guide",
      channel: "Visual Analytics",
      format: "long",
      durationSec: 0,
      durationLabel: "Visual Guide",
      category: "Exponential Moving Average",
      lang: "en",
      tags: ["ema", "exponential moving average", "formula", "math", "visual guide", "time series"],
      description: "Intuitive visual breakdown of how exponential weighting decay works mathematically under the hood."
    },
    {
      id: "AQQJ9qtmfMA",
      title: "What is Exponential Moving Average (EMA)? | Indicator Series Ep. 03",
      channel: "Indicator Series",
      format: "long",
      durationSec: 0,
      durationLabel: "Explainer",
      category: "Exponential Moving Average",
      lang: "en",
      tags: ["ema", "exponential moving average", "sma vs ema", "calculation", "stock market"],
      description: "Explains the EMA calculation multiplier, smoothing factor, and practical differences compared with SMA."
    },
    {
      id: "3y9GESSZmS0",
      title: "Exponential Moving Average (EMA) Mathematics & Stock Indicators",
      channel: "Quant Finance Tutorial",
      format: "long",
      durationSec: 0,
      durationLabel: "Deep Dive",
      category: "Exponential Moving Average",
      lang: "en",
      tags: ["ema", "exponential moving average", "mathematics", "python", "stock indicators"],
      description: "Covers the exact mathematical formula of Exponential Moving Average and implementing it for stock data."
    },
    {
      id: "II4B6AlOwQg",
      title: "EMA Strategy for Beginners | Simple Trend Catching Method",
      channel: "Sagar Sinha",
      format: "long",
      durationSec: 0,
      durationLabel: "Long Guide",
      category: "Exponential Moving Average",
      lang: "hi",
      tags: ["ema", "exponential moving average", "trading", "beginners", "crypto", "share market"],
      description: "Simple beginner setup demonstrating trend entries using Exponential Moving Average on live charts."
    },

    // === EXPONENTIAL MOVING AVERAGE (SHORTS) ===
    {
      id: "BlKAxK1fSqg",
      title: "How to Trade Using Exponential Moving Average (EMA) #shorts",
      channel: "Trading Shorts",
      format: "short",
      durationSec: 55,
      durationLabel: "Short",
      category: "Exponential Moving Average",
      lang: "en",
      tags: ["ema", "exponential moving average", "moving average", "shorts", "trading"],
      description: "Quick beginner summary on reading trend direction and dynamic entries with the Exponential Moving Average."
    },
    {
      id: "3HxuCVqbxrY",
      title: "9 EMA & 21 EMA Crossover: Two Lines for Intraday Trends",
      channel: "Candle Buddy",
      format: "short",
      durationSec: 52,
      durationLabel: "Short",
      category: "Exponential Moving Average",
      lang: "en",
      tags: ["9 ema", "21 ema", "ema", "crossover", "exponential moving average", "intraday", "shorts"],
      description: "Concise visual explaining why EMA 9 reacts faster than EMA 21 and what their crossover signals."
    },
    {
      id: "EAIIdGiP3Bs",
      title: "Pullback Short into Declining 9-EMA (145-Trade Data)",
      channel: "Momentum Recap",
      format: "short",
      durationSec: 58,
      durationLabel: "Short",
      category: "Exponential Moving Average",
      lang: "en",
      tags: ["9 ema", "ema", "pullback", "exponential moving average", "vwap", "shorts"],
      description: "Data-backed Short explaining how pullback traders short bounces into declining 9-EMA resistance."
    },
    {
      id: "vUt-zkSaf4Q",
      title: "Market Retracements & Trends (EMA 3 / 20 / 50 / 100)",
      channel: "Chart Pulse",
      format: "short",
      durationSec: 50,
      durationLabel: "Short",
      category: "Exponential Moving Average",
      lang: "en",
      tags: ["ema", "exponential moving average", "retracement", "trend", "shorts"],
      description: "How stacked EMAs help differentiate between a shallow pullback and a true trend reversal."
    },
    {
      id: "RrvON6uixGY",
      title: "EMA Crossovers Aligned with VWAP for Busy Day Traders",
      channel: "Intraday Edge",
      format: "short",
      durationSec: 48,
      durationLabel: "Short",
      category: "Exponential Moving Average",
      lang: "en",
      tags: ["ema", "vwap", "crossover", "exponential moving average", "intraday", "shorts"],
      description: "Pairing EMA crossovers with VWAP confirmation to avoid noisy sideways alerts."
    },
    {
      id: "oHUbVWIszbQ",
      title: "Moving Average Pullback & Fibonacci Retracement #EMA",
      channel: "Structure Charts",
      format: "short",
      durationSec: 56,
      durationLabel: "Short",
      category: "Exponential Moving Average",
      lang: "en",
      tags: ["ema", "moving average", "exponential moving average", "fibonacci", "shorts"],
      description: "Combining trend continuation EMAs with golden-zone retracements on intraday charts."
    },
    {
      id: "Tr9qDZ8cElA",
      title: "What is a Moving Average? Why Lag Actually Filters Noise",
      channel: "Trading Terms",
      format: "short",
      durationSec: 59,
      durationLabel: "Short",
      category: "Exponential Moving Average",
      lang: "en",
      tags: ["moving average", "ema", "sma", "50 dma", "exponential moving average", "shorts"],
      description: "Explains how a 50-day moving average smooths daily noise and why flat lines signal choppy markets."
    },
    {
      id: "8viPFm0oNAk",
      title: "50-Day Moving Average as Dynamic Area of Value",
      channel: "Price Action Bytes",
      format: "short",
      durationSec: 54,
      durationLabel: "Short",
      category: "Exponential Moving Average",
      lang: "en",
      tags: ["moving average", "50 dma", "support resistance", "ema", "shorts"],
      description: "Reading repeated rejections off a sloping 50-day moving average combined with prior support."
    },
    {
      id: "iDRjMKzcHLc",
      title: "VCP Pattern: Minervini's 3 Moving Average Rules (50/150/200)",
      channel: "Swing Rules",
      format: "short",
      durationSec: 51,
      durationLabel: "Short",
      category: "Exponential Moving Average",
      lang: "en",
      tags: ["moving average", "200 dma", "50 dma", "swing trading", "ema", "shorts"],
      description: "The classic 3-moving-average alignment checklist used for momentum breakout stocks."
    },
    {
      id: "C-lCnfqS2zg",
      title: "How To Pick The PERFECT Moving Average Period for Any Stock",
      channel: "Tape Reader",
      format: "short",
      durationSec: 47,
      durationLabel: "Short",
      category: "Exponential Moving Average",
      lang: "en",
      tags: ["moving average", "ema", "pullback", "period selection", "shorts"],
      description: "Quick tip on matching fast EMAs (like 8 EMA) to the stock's natural pullback rhythm."
    },

    // === RELATED CATEGORY: RSI & MACD MOMENTUM ===
    {
      id: "wN6yG_oHs9I",
      title: "Learn RSI & MACD Best Trading Strategy | Intraday with 61 EMA",
      channel: "Josh Talks Hindi",
      format: "long",
      durationSec: 0,
      durationLabel: "Long Course",
      category: "RSI & MACD Momentum",
      lang: "hi",
      tags: ["rsi", "macd", "61 ema", "momentum", "indicators", "share market", "hindi"],
      description: "Combining MACD, RSI, and 61 EMA for disciplined buy/sell timing explained clearly in Hindi."
    },
    {
      id: "jX6AxsaRmq8",
      title: "RSI + MACD Combined Trading Strategy | Momentum Confirmation",
      channel: "Upsurge Trading",
      format: "long",
      durationSec: 0,
      durationLabel: "Long Tutorial",
      category: "RSI & MACD Momentum",
      lang: "hi",
      tags: ["rsi", "macd", "combined indicator", "share market", "technical analysis"],
      description: "How pairing RSI momentum zones with MACD crossovers cuts down false trading signals."
    },
    {
      id: "zJ3FCKcin_k",
      title: "NEVER Miss a Trend! MACD Indicator Trading Strategy",
      channel: "Neeraj Joshi",
      format: "long",
      durationSec: 0,
      durationLabel: "Long Strategy",
      category: "RSI & MACD Momentum",
      lang: "hi",
      tags: ["macd", "trend", "indicator", "share market", "histogram", "hindi"],
      description: "Practical guide to reading MACD signal line crossovers, zero-line shifts, and histogram momentum."
    },
    {
      id: "zzDoHqklxD8",
      title: "The Truth About RSI and MACD: Why 10 Indicators Confuse You",
      channel: "Kundan Kishore",
      format: "long",
      durationSec: 0,
      durationLabel: "Long Lesson",
      category: "RSI & MACD Momentum",
      lang: "hi",
      tags: ["rsi", "macd", "stock market", "beginners", "share market", "hindi"],
      description: "Straightforward breakdown of what RSI and MACD actually measure so you stop cluttering your charts."
    },
    {
      id: "jZsZ1qS-OvQ",
      title: "RSI + MACD + EMA Strategy | Combine 3 TradingView Indicators",
      channel: "Indicator Lab",
      format: "long",
      durationSec: 0,
      durationLabel: "Long Guide",
      category: "RSI & MACD Momentum",
      lang: "en",
      tags: ["rsi", "macd", "ema", "tradingview", "momentum", "technical analysis"],
      description: "Walkthrough of aligning an EMA trend filter with MACD crossovers and RSI confirmation rules."
    },
    {
      id: "UlrrJqZsPxg",
      title: "Top 5 Trading Indicators for Beginners | MACD, RSI, EMA, ADX",
      channel: "Market Basics",
      format: "long",
      durationSec: 0,
      durationLabel: "Long Guide",
      category: "RSI & MACD Momentum",
      lang: "en",
      tags: ["macd", "rsi", "ema", "adx", "indicators", "technical analysis"],
      description: "Overview comparing the five most widely used momentum and trend indicators in technical analysis."
    },
    {
      id: "TfpTdN0iDIU",
      title: "RSI Indicator Trading Strategy (Hindi) | 70 / 30 Zone Rule",
      channel: "Neeraj Joshi",
      format: "short",
      durationSec: 59,
      durationLabel: "Short",
      category: "RSI & MACD Momentum",
      lang: "hi",
      tags: ["rsi", "overbought", "oversold", "hindi", "share market", "shorts"],
      description: "Quick Hindi Short explaining how RSI 70 and 30 momentum reversals work when combined with price action."
    },
    {
      id: "0Aq6hlI6UHw",
      title: "MACD Indicator Explained for Beginners in 60 Seconds",
      channel: "Chart Shorts",
      format: "short",
      durationSec: 56,
      durationLabel: "Short",
      category: "RSI & MACD Momentum",
      lang: "en",
      tags: ["macd", "histogram", "signal line", "indicator", "shorts"],
      description: "Visual breakdown of the MACD line, signal line, histogram bars, and the zero line."
    },
    {
      id: "t2cTVbkINj8",
      title: "How to Use Moving Averages with RSI & MACD Together",
      channel: "Trend Lab",
      format: "short",
      durationSec: 57,
      durationLabel: "Short",
      category: "RSI & MACD Momentum",
      lang: "en",
      tags: ["ema", "sma", "rsi", "macd", "moving average", "shorts"],
      description: "Shows why EMA gives direction while RSI confirms momentum strength behind the move."
    },
    {
      id: "ur79w_Qi5ys",
      title: "The ONLY MACD Trading Rule You Need (Avoid Choppy Traps)",
      channel: "Strike Analytics",
      format: "short",
      durationSec: 54,
      durationLabel: "Short",
      category: "RSI & MACD Momentum",
      lang: "en",
      tags: ["macd", "momentum", "crossover", "histogram", "shorts"],
      description: "Focuses on histogram strength and the zero line instead of blindly trading every crossover."
    },
    {
      id: "gSdc59sQEDM",
      title: "How Elite Traders Spot MACD Divergence & Exhaustion",
      channel: "Pro Tape",
      format: "short",
      durationSec: 58,
      durationLabel: "Short",
      category: "RSI & MACD Momentum",
      lang: "en",
      tags: ["macd", "divergence", "vwap", "momentum", "shorts"],
      description: "Explains bullish/bearish MACD divergence and when to ignore MACD inside choppy ranges."
    },
    {
      id: "Q3MolDR-xqQ",
      title: "RSI, MACD & Moving Averages Explained | Technical Basics",
      channel: "Finance Shorts",
      format: "short",
      durationSec: 49,
      durationLabel: "Short",
      category: "RSI & MACD Momentum",
      lang: "en",
      tags: ["rsi", "macd", "moving average", "technical analysis", "shorts"],
      description: "Fast 3-in-1 recap of momentum, crossovers, and trend smoothing."
    },

    // === RELATED CATEGORY: CANDLESTICKS & PRICE ACTION ===
    {
      id: "S7TL8k5nd8o",
      title: "Candlestick Patterns Free Course | Technical Analysis & Price Action",
      channel: "Pushkar Raj Thakur",
      format: "long",
      durationSec: 0,
      durationLabel: "Full Course",
      category: "Candlesticks & Price Action",
      lang: "hi",
      tags: ["candlestick", "price action", "technical analysis", "share market", "hindi"],
      description: "Complete Hindi course on reading bullish and bearish candlestick psychology and chart price action."
    },
    {
      id: "CRxca6C7gn8",
      title: "Candlestick Patterns Free Course | Price Action in Share Market",
      channel: "Market Academy",
      format: "long",
      durationSec: 0,
      durationLabel: "Long Course",
      category: "Candlesticks & Price Action",
      lang: "hi",
      tags: ["candlestick", "price action", "share market", "patterns", "hindi"],
      description: "Practical examples showing key candlestick reversal patterns inside trending Indian stock charts."
    },
    {
      id: "jOuUZbUDggw",
      title: "How to Read Price Action: The #1 Skill for New Traders",
      channel: "Mind Math Money",
      format: "long",
      durationSec: 0,
      durationLabel: "Long Guide",
      category: "Candlesticks & Price Action",
      lang: "en",
      tags: ["price action", "candlestick", "trading", "market structure"],
      description: "Stop memorizing dozens of candle names and start understanding buyer vs seller pressure at key zones."
    },
    {
      id: "gXV74gW8z9w",
      title: "The 4 Candle Patterns I Trade at Supply & Demand Zones",
      channel: "SMB Capital",
      format: "long",
      durationSec: 0,
      durationLabel: "Long Workshop",
      category: "Candlesticks & Price Action",
      lang: "en",
      tags: ["candlestick", "price action", "supply and demand", "institutional"],
      description: "High-conviction candlestick triggers framed strictly around institutional supply and demand levels."
    },
    {
      id: "8b7W92oTnKs",
      title: "Candlestick & Price Action Trading Masterclass (Complete Course)",
      channel: "Pro Trading School",
      format: "long",
      durationSec: 0,
      durationLabel: "Masterclass",
      category: "Candlesticks & Price Action",
      lang: "en",
      tags: ["candlestick", "price action", "masterclass", "technical analysis"],
      description: "Full foundation covering swing highs/lows, engulfing candles, pin bars, and trend continuation."
    },
    {
      id: "9rTH-lqNwoo",
      title: "Analyzing Stocks with RSI, MACD & Candlestick Confirmation",
      channel: "Candle Signals",
      format: "short",
      durationSec: 56,
      durationLabel: "Short",
      category: "Candlesticks & Price Action",
      lang: "en",
      tags: ["candlestick", "doji", "hammer", "rsi", "macd", "shorts"],
      description: "How hammer, engulfing, and doji candles confirm signals coming from momentum indicators."
    },
    {
      id: "pqp34ZTOwyA",
      title: "High Probability Candlestick Patterns Paired with EMA Ribbons",
      channel: "Chart Pulse",
      format: "short",
      durationSec: 52,
      durationLabel: "Short",
      category: "Candlesticks & Price Action",
      lang: "en",
      tags: ["candlestick", "ema", "bollinger bands", "price action", "shorts"],
      description: "Spot confluence when rejection candles align directly against key EMA levels."
    },

    // === RELATED CATEGORY: SUPPORT & RESISTANCE ===
    {
      id: "330Qknsqo6U",
      title: "Support & Resistance Masterclass | Price Action Trading Hindi",
      channel: "Neeraj Joshi",
      format: "long",
      durationSec: 0,
      durationLabel: "Masterclass",
      category: "Support & Resistance",
      lang: "hi",
      tags: ["support", "resistance", "support and resistance", "price action", "hindi", "share market"],
      description: "Step-by-step guide in Hindi on drawing clean horizontal zones instead of messy random lines."
    },
    {
      id: "7L9jXU0yVeo",
      title: "Support & Resistance par Trade Kaise Lein | Complete Trading Guide",
      channel: "Hindi Trading Guide",
      format: "long",
      durationSec: 0,
      durationLabel: "Long Guide",
      category: "Support & Resistance",
      lang: "hi",
      tags: ["support", "resistance", "breakout", "retest", "share market", "hindi"],
      description: "How to wait for breakout confirmation and retest entries around major support and resistance levels."
    },
    {
      id: "E4Q4vgRCpok",
      title: "Support and Resistance Strategy For Price Action Trading",
      channel: "Price Action Desk",
      format: "long",
      durationSec: 0,
      durationLabel: "Long Strategy",
      category: "Support & Resistance",
      lang: "hi",
      tags: ["support", "resistance", "price action", "strategy", "share market"],
      description: "Actionable entry and invalidation framework around proven chart reaction levels."
    },
    {
      id: "qIT0Kk2Ne28",
      title: "Support & Resistance Trading in Stock Market | Breakdown & Retest",
      channel: "Market Structure",
      format: "long",
      durationSec: 0,
      durationLabel: "Long Guide",
      category: "Support & Resistance",
      lang: "hi",
      tags: ["support", "resistance", "retest", "breakdown", "stock market"],
      description: "How to anchor high-timeframe zones and trade role reversals cleanly."
    },
    {
      id: "-7GKZlzNCwo",
      title: "Support and Resistance Masterclass (Trading Course Ep. 5)",
      channel: "Trading Series",
      format: "long",
      durationSec: 0,
      durationLabel: "Course Ep. 5",
      category: "Support & Resistance",
      lang: "hi",
      tags: ["support", "resistance", "course", "technical analysis", "share market"],
      description: "Structured episode covering fakeouts, liquidity sweeps, and multi-timeframe zones."
    },

    // === RELATED CATEGORY: RISK MANAGEMENT & POSITION SIZING ===
    {
      id: "YCErWMwROvM",
      title: "Risk Management in Trading | Position Sizing, Stop Loss & Risk-Reward",
      channel: "Josh Talks Hindi",
      format: "long",
      durationSec: 0,
      durationLabel: "Long Talk",
      category: "Risk Management",
      lang: "hi",
      tags: ["risk management", "position sizing", "stop loss", "risk reward", "share market", "hindi"],
      description: "Capital protection framework covering exact stop-loss discipline and risk-per-trade rules."
    },
    {
      id: "3wSOFIjBXwg",
      title: "The Math Behind Risk-Reward Ratio and Position Sizing (Hindi)",
      channel: "Quant Hindi",
      format: "long",
      durationSec: 0,
      durationLabel: "Long Breakdown",
      category: "Risk Management",
      lang: "hi",
      tags: ["risk management", "risk reward", "position sizing", "capital", "math", "hindi"],
      description: "Why accuracy alone doesn't make money and how expectancy + position sizing preserve capital."
    },
    {
      id: "LhOx9SgBt7I",
      title: "Risk Management aur Position Sizing ke Rules (Hindi) | Quantsapp",
      channel: "Quantsapp",
      format: "long",
      durationSec: 0,
      durationLabel: "Long Guide",
      category: "Risk Management",
      lang: "hi",
      tags: ["risk management", "position sizing", "discipline", "options", "share market", "hindi"],
      description: "Rule-based position sizing to eliminate emotional revenge trading in volatile markets."
    },
    {
      id: "zsTICw6R-fY",
      title: "How To Calculate Position Size in Trading (Step by Step)",
      channel: "Trading Discipline",
      format: "long",
      durationSec: 0,
      durationLabel: "Tutorial",
      category: "Risk Management",
      lang: "hi",
      tags: ["position sizing", "risk management", "stop loss", "trading psychology"],
      description: "Easy formula to compute exact share quantity from account size, 1% risk, and stop-loss distance."
    },
    {
      id: "Kf9zoh3P1gI",
      title: "Position Sizing in Stock Trading for Risk Management (Hindi)",
      channel: "Stock Mentor",
      format: "long",
      durationSec: 0,
      durationLabel: "Classic Guide",
      category: "Risk Management",
      lang: "hi",
      tags: ["position sizing", "risk management", "stock trading", "share market", "hindi"],
      description: "Timeless lesson on sizing trades safely so a losing streak never blows up your portfolio."
    },

    // === RELATED CATEGORY: STOCK MARKET FUNDAMENTALS ===
    {
      id: "RFP3ooXIiyI",
      title: "Complete Stock Market Basics for Beginners in Hindi",
      channel: "Pranjal Kamra",
      format: "long",
      durationSec: 0,
      durationLabel: "Full Basics",
      category: "Stock Fundamentals",
      lang: "hi",
      tags: ["share market", "stock market", "basics", "investing", "beginners", "hindi"],
      description: "Solid foundation on how the Indian stock market works, long-term investing vs trading, and key terms."
    },
    {
      id: "OmB-Sr9Y5Zw",
      title: "What is Fundamental Analysis? (Hindi) | Zerodha Varsity",
      channel: "Zerodha Varsity",
      format: "long",
      durationSec: 0,
      durationLabel: "Varsity Ep. 1",
      category: "Stock Fundamentals",
      lang: "hi",
      tags: ["fundamental analysis", "share market", "stock market", "zerodha", "investing", "hindi"],
      description: "Clear introduction to evaluating business quality, earnings, and intrinsic value in Hindi."
    },
    {
      id: "oWdUJU1L-QE",
      title: "Fundamental Analysis of Stocks for Beginners | Free Crash Course",
      channel: "Neeraj Joshi",
      format: "long",
      durationSec: 0,
      durationLabel: "Crash Course",
      category: "Stock Fundamentals",
      lang: "hi",
      tags: ["fundamental analysis", "pe ratio", "balance sheet", "share market", "hindi"],
      description: "Practical stock screening checklist using revenue growth, debt, ROE, and valuation metrics."
    },
    {
      id: "ozajDs4eLo4",
      title: "Fundamental Analysis in 5 Minutes for Beginners (Hindi)",
      channel: "Share Market Crash Course",
      format: "long",
      durationSec: 0,
      durationLabel: "Quick Guide",
      category: "Stock Fundamentals",
      lang: "hi",
      tags: ["fundamental analysis", "beginners", "share market", "hindi"],
      description: "Fast mental model summarizing how investors evaluate companies before checking charts."
    },

    // === NON-FINANCE DEMO TOPIC: PYTHON PROGRAMMING ===
    {
      id: "UrsmFxEIp5k",
      title: "Python Tutorial For Beginners in Hindi | Complete Python Course",
      channel: "CodeWithHarry",
      format: "long",
      durationSec: 0,
      durationLabel: "Full Course",
      category: "Python Programming",
      lang: "hi",
      tags: ["python", "programming", "coding", "tutorial", "beginners", "hindi"],
      description: "Complete beginner Python course covering variables, loops, functions, OOP, and real mini-projects."
    },
    {
      id: "ERCMXc8x7mc",
      title: "Python Tutorial for Beginners - Full Course with Practice Questions",
      channel: "Apna College",
      format: "long",
      durationSec: 0,
      durationLabel: "Full Course",
      category: "Python Programming",
      lang: "hi",
      tags: ["python", "programming", "beginners", "course", "notes", "hindi"],
      description: "Structured Python tutorial with hands-on exercises and notes for absolute beginners."
    },
    {
      id: "gfDE2a7MKjA",
      title: "Python Tutorial For Beginners In Hindi (With Notes)",
      channel: "CodeWithHarry",
      format: "long",
      durationSec: 0,
      durationLabel: "Full Course",
      category: "Python Programming",
      lang: "hi",
      tags: ["python", "tutorial", "beginners", "notes", "coding"],
      description: "Well-paced classic Python tutorial series walking through core syntax and logic building."
    },
    {
      id: "fr1f84rg4Nw",
      title: "15 Minute Python Tutorial For Beginners In Hindi (Crash Course)",
      channel: "CodeWithHarry",
      format: "long",
      durationSec: 0,
      durationLabel: "Crash Course",
      category: "Python Programming",
      lang: "hi",
      tags: ["python", "crash course", "15 minute", "beginners", "hindi"],
      description: "Rapid syntax refresher covering Python basics in one focused sitting."
    }
  ];

  // Domain relationship map so Related Categories feels intelligent & exact
  const RELATED_TOPIC_MAP = [
    {
      triggers: ["ema", "exponential moving average", "moving average", "sma", "200 ema", "5 ema", "9 ema", "21 ema", "crossover"],
      relatedCategories: [
        { name: "RSI & MACD Momentum", reason: "Pair trend direction (EMA) with momentum strength", liveQuery: "RSI MACD EMA strategy" },
        { name: "Candlesticks & Price Action", reason: "Confirm EMA bounces with candle rejection", liveQuery: "candlestick price action EMA" },
        { name: "Support & Resistance", reason: "Align dynamic EMAs with static horizontal zones", liveQuery: "support and resistance trading strategy" },
        { name: "Risk Management", reason: "Set strict stop-loss & position sizing per trade", liveQuery: "risk management position sizing trading" },
        { name: "Stock Fundamentals", reason: "Filter fundamentally strong stocks before charting", liveQuery: "fundamental analysis stocks beginners" }
      ]
    },
    {
      triggers: ["rsi", "macd", "momentum", "oscillator"],
      relatedCategories: [
        { name: "Exponential Moving Average", reason: "Add trend direction filter to avoid whipsaws", liveQuery: "exponential moving average trading strategy" },
        { name: "Candlesticks & Price Action", reason: "Time exact entries with reversal candles", liveQuery: "candlestick patterns price action" },
        { name: "Support & Resistance", reason: "Spot RSI divergence at major levels", liveQuery: "support and resistance levels" },
        { name: "Risk Management", reason: "Protect capital during choppy sideways phases", liveQuery: "risk reward position sizing" }
      ]
    },
    {
      triggers: ["candlestick", "price action", "chart pattern", "doji", "hammer"],
      relatedCategories: [
        { name: "Support & Resistance", reason: "Candles work best at proven demand/supply zones", liveQuery: "support and resistance price action" },
        { name: "Exponential Moving Average", reason: "Track dynamic trend pullback areas", liveQuery: "exponential moving average pullback" },
        { name: "RSI & MACD Momentum", reason: "Confirm breakout momentum behind candles", liveQuery: "RSI MACD confirmation" },
        { name: "Risk Management", reason: "Define exact invalidation below signal candle", liveQuery: "stop loss position sizing trading" }
      ]
    },
    {
      triggers: ["support", "resistance", "breakout", "retest", "demand", "supply"],
      relatedCategories: [
        { name: "Candlesticks & Price Action", reason: "Identify fakeouts vs genuine breakouts", liveQuery: "price action breakout candlestick" },
        { name: "Exponential Moving Average", reason: "Dynamic moving support & resistance lines", liveQuery: "200 EMA 50 EMA support resistance" },
        { name: "Risk Management", reason: "Place stop-loss safely beyond zones", liveQuery: "risk management stop loss trading" },
        { name: "RSI & MACD Momentum", reason: "Validate breakout strength & divergence", liveQuery: "MACD RSI breakout" }
      ]
    },
    {
      triggers: ["risk management", "position sizing", "stop loss", "risk reward", "psychology"],
      relatedCategories: [
        { name: "Exponential Moving Average", reason: "Clean trend rules to pair with 1% risk", liveQuery: "exponential moving average strategy" },
        { name: "Support & Resistance", reason: "Structural stop-loss & target placement", liveQuery: "support and resistance stop loss" },
        { name: "Stock Fundamentals", reason: "Long-term capital safety & quality selection", liveQuery: "fundamental analysis basics" }
      ]
    },
    {
      triggers: ["share market", "stock market", "trading", "fundamental", "investing"],
      relatedCategories: [
        { name: "Exponential Moving Average", reason: "Trend-following technical indicator", liveQuery: "exponential moving average tutorial" },
        { name: "Candlesticks & Price Action", reason: "Read market psychology on charts", liveQuery: "candlestick price action course" },
        { name: "RSI & MACD Momentum", reason: "Popular momentum confirmation tools", liveQuery: "RSI MACD indicator" },
        { name: "Risk Management", reason: "Essential survival rules for new traders", liveQuery: "risk management position sizing" },
        { name: "Stock Fundamentals", reason: "Evaluate company strength & valuation", liveQuery: "fundamental analysis beginners" }
      ]
    },
    {
      triggers: ["python", "coding", "programming"],
      relatedCategories: [
        { name: "Pandas & Data Analysis", reason: "Next step after Python basics (live API)", liveQuery: "python pandas data analysis tutorial" },
        { name: "Python Automation", reason: "Build useful real-world scripts (live API)", liveQuery: "python automation projects beginners" },
        { name: "Algorithmic Finance", reason: "Compute EMA indicators using Python", liveQuery: "exponential moving average python" }
      ]
    }
  ];

  // Query synonyms to boost strict relevance without admitting junk
  const SYNONYMS = {
    ema: ["exponential moving average", "ema"],
    "exponential": ["ema", "exponential moving average"],
    "moving": ["moving average", "ema", "sma"],
    average: ["moving average", "ema", "sma"],
    sma: ["simple moving average", "moving average"],
    rsi: ["rsi", "relative strength index"],
    macd: ["macd", "histogram"],
    candle: ["candlestick", "candles", "price action"],
    candlesticks: ["candlestick", "price action"],
    sr: ["support", "resistance"],
    share: ["stock", "share market", "trading"],
    stock: ["share", "stock market", "trading"]
  };

  const STOPWORDS = new Set([
    "how", "to", "what", "is", "the", "a", "an", "in", "on", "of", "for", "and", "or",
    "kaise", "kya", "kam", "kaam", "karta", "karti", "karte", "hai", "hain", "ho", "se",
    "related", "video", "videos", "mujhe", "dekhni", "dekhna", "chahiye", "batao", "samjhao",
    "ki", "ko", "ke", "ka", "mein", "me", "par", "pe", "with", "work", "works",
    "wala", "wali", "wale", "sabhi", "sari", "puri", "kuch", "bhi", "kare", "karo", "lagaye",
    "hindi", "english", "tutorial", "full", "course", "step", "by"
  ]);

  // Full YouTube Categories & Topics Directory (User-triggered only)
  const YOUTUBE_CATEGORIES = [
    {
      id: "finance",
      name: "Finance & Stock Market",
      topics: [
        "Share Market Basics", "Exponential Moving Average", "RSI and MACD",
        "Candlestick & Price Action", "Support and Resistance", "Nifty 50 Option Trading",
        "Fundamental Analysis", "Mutual Funds & SIP", "Risk Management", "Personal Finance & Tax"
      ]
    },
    {
      id: "education",
      name: "Education & Study",
      topics: [
        "Mathematics", "Physics Concepts", "Chemistry", "Biology",
        "Indian History", "Geography", "Economics", "English Speaking & Grammar",
        "UPSC Preparation", "General Knowledge"
      ]
    },
    {
      id: "tech",
      name: "Programming & Tech",
      topics: [
        "Python Programming", "JavaScript & Web Development", "React & Next.js",
        "Java & DSA", "Android App Development", "AI & Machine Learning",
        "SQL & Databases", "Cybersecurity", "Linux & DevOps", "Git & GitHub"
      ]
    },
    {
      id: "science",
      name: "Science & Technology",
      topics: [
        "Space & Astronomy", "Quantum Physics", "Robotics & AI",
        "Electric Vehicles", "Biotechnology", "Engineering Explained",
        "Computer Hardware", "Climate & Energy"
      ]
    },
    {
      id: "business",
      name: "Business & Startups",
      topics: [
        "Startup Case Studies", "Entrepreneurship", "Digital Marketing",
        "SEO & Content Growth", "E-Commerce Business", "Sales & Negotiation",
        "Freelancing Skills", "Leadership & Management"
      ]
    },
    {
      id: "howto",
      name: "How-to & Productivity",
      topics: [
        "Time Management", "Study Techniques", "Excel & Google Sheets",
        "Video Editing", "UI UX Design", "Photography Tips",
        "Public Speaking", "Notion & Note Taking"
      ]
    },
    {
      id: "health",
      name: "Health & Fitness",
      topics: [
        "Home Workout", "Gym Strength Training", "Yoga & Pranayama",
        "Meditation & Focus", "Nutrition & Diet", "Mental Health",
        "Sleep Science", "Running & Stamina"
      ]
    },
    {
      id: "news",
      name: "News & Current Affairs",
      topics: [
        "World Geopolitics", "Indian Economy", "Technology News",
        "Science Breakthroughs", "Global Markets", "Policy & Law Explained"
      ]
    },
    {
      id: "music",
      name: "Music & Audio",
      topics: [
        "Lo-Fi Study Music", "Classical Instrumental", "Guitar Tutorial",
        "Piano Lessons", "Vocal Practice", "Music Production"
      ]
    },
    {
      id: "autos",
      name: "Autos & Vehicles",
      topics: [
        "Car Reviews", "Bike & Scooter Reviews", "Electric Cars",
        "Engine Mechanics Explained", "Driving Tips", "Formula 1 & Motorsport"
      ]
    },
    {
      id: "sports",
      name: "Sports & Chess",
      topics: [
        "Chess Strategy & Openings", "Cricket Coaching", "Football Tactics",
        "Badminton Training", "Swimming Technique", "Athletics Training"
      ]
    },
    {
      id: "cooking",
      name: "Cooking & Food",
      topics: [
        "Indian Home Recipes", "Quick Healthy Meals", "High Protein Cooking",
        "Baking Basics", "Meal Prep", "Vegetarian Recipes"
      ]
    },
    {
      id: "travel",
      name: "Travel & Geography",
      topics: [
        "World Documentaries", "India Travel Guide", "Budget Travel Tips",
        "Solo Travel", "Mountain Trekking", "History & Heritage"
      ]
    },
    {
      id: "film",
      name: "Film, Design & Arts",
      topics: [
        "3D Blender Tutorial", "Sketching & Drawing", "Filmmaking & Camera",
        "Scriptwriting", "Animation Breakdown", "Calligraphy"
      ]
    },
    {
      id: "gaming",
      name: "Gaming & Game Dev",
      topics: [
        "Unity Game Development", "Unreal Engine Tutorial", "Strategy Games",
        "Chess & Mind Games", "Esports Analysis", "Sim Racing"
      ]
    },
    {
      id: "podcasts",
      name: "Podcasts & Book Summaries",
      topics: [
        "Finance & Investing Podcasts", "Tech Founder Interviews",
        "Science Podcasts", "Book Summaries", "Career Advice"
      ]
    }
  ];

  // Application State
  const state = {
    uiLang: localStorage.getItem(STORAGE_KEYS.uiLang) || "en",
    theme: localStorage.getItem(STORAGE_KEYS.theme) || "dark",
    apiKey: localStorage.getItem(STORAGE_KEYS.apiKey) || "",
    strictness: Number(localStorage.getItem(STORAGE_KEYS.strictness) || 55),
    blockedWords: loadJson(STORAGE_KEYS.blockedWords, DEFAULT_BLOCKED),
    bookmarks: loadJson(STORAGE_KEYS.bookmarks, []),
    customVideos: loadJson(STORAGE_KEYS.customVideos, []),
    history: loadJson(STORAGE_KEYS.history, []),
    notes: loadJson(STORAGE_KEYS.notes, {}),
    progressMap: loadJson(STORAGE_KEYS.progress, {}),
    playbackSpeed: Number(localStorage.getItem(STORAGE_KEYS.playbackSpeed) || 1),
    autoFullscreen: localStorage.getItem(STORAGE_KEYS.autoFullscreen) !== "false",
    autoLockSec: Number(localStorage.getItem(STORAGE_KEYS.autoLockSec) || 0),
    ytPollTimer: null,
    pendingSeekSec: 0,

    query: "",
    hasSearched: false,      // Starts cleanly with 0 videos!
    showDirectory: localStorage.getItem(STORAGE_KEYS.showDirectory) === "true",
    activeDirCatId: "finance",
    dirFilter: "",

    format: "all",           // all | long | short
    showRelated: false,      // OFF by default!
    activeRelatedCat: "all", // all | specific category name
    strictMode: true,
    langFilter: "all",       // all | hi | en
    sort: "relevance",       // relevance | duration-desc | duration-asc
    view: "search",          // search | saved
    savedTab: "bookmarks",   // bookmarks | custom | offline | history

    offlineItems: [],
    audioFocusActive: false,
    unlockTapCount: 0,
    unlockTapTimer: null,
    autoLockTimer: null,
    activeObjectUrl: null,
    zoomTouchMode: false,
    zoomScale: 1,
    zoomPanX: 0,
    zoomPanY: 0,

    liveResults: [],
    liveRelatedGroups: [],
    liveExcludedCount: 0,
    isLoading: false,
    usingLiveApi: false,
    lastApiError: "",
    activeVideo: null,
    currentQueue: []
  };

  // DOM Cache
  const el = {};

  function cacheElements() {
    [
      "brandHomeBtn", "searchForm", "searchInput", "clearSearchBtn", "searchSubmitBtn",
      "searchSuggestions", "langSwitchBtn", "savedNavBtn", "savedCount", "themeToggleBtn",
      "settingsBtn", "apiStatusDot", "apiStatusLabel", "formatToggleGroup",
      "directoryToggleBtn", "directoryStateBadge", "relatedToggleBtn", "relatedCountBadge",
      "strictModeBtn", "langFilterSelect", "sortSelect", "openAddUrlBtn",
      "directoryPanel", "closeDirectoryBtn", "directoryFilterForm", "directoryFilterInput",
      "clearDirectoryFilterBtn", "directoryCategoryGrid", "directoryTopicsBox",
      "directoryActiveCatLabel", "loadCategoryVideosBtn", "directoryTopicsGrid",
      "relatedShelf", "relatedCategoryChips",
      "homeCleanState", "heroSearchForm", "heroSearchInput", "heroSearchSubmitBtn",
      "homeOpenDirectoryBtn", "homeDirectoryBtnText",
      "feedMeta", "feedTitle", "feedSubtitle", "feedStats",
      "savedSubtabs", "savedTabBookmarks", "savedTabCustom", "savedTabOffline", "savedTabHistory",
      "offlineVaultBar", "offlineStorageInfo", "offlineFileInput", "importOfflineFileBtn",
      "loadingSkeleton", "exactSection", "exactSectionHead", "exactSectionTitle",
      "exactSectionCount", "exactLongBlock", "exactLongLabelRow", "exactLongCount",
      "exactLongGrid", "exactShortBlock", "exactShortLabelRow", "exactShortCount",
      "exactShortGrid", "relatedResultsSection", "relatedSectionTitle",
      "relatedSectionDesc", "hideRelatedBtn", "relatedGroupsContainer",
      "emptyState", "emptyTitle", "emptyDesc", "emptyActions", "toastHost",
      // Player Modal
      "playerModal", "theaterDialog", "playerFormatBadge", "playerCategoryBadge",
      "playerMatchBadge", "playerZoomBtn", "playerZoomLabel", "playerSpeedSelect", "playerFullscreenBtn", "playerAudioModeBtn", "playerAutoLockSelect",
      "playerOfflineBtn", "playerSaveBtn", "playerSaveText", "playerExternalLink",
      "closePlayerBtn", "stageShell", "iframeStage", "stageZoomPad", "stageZoomHud",
      "zoomOutBtn", "zoomResetBtn", "zoomInBtn", "zoomDoneBtn",
      "fsStageControls", "fsZoomBtn", "fsZoomLabel", "fsPocketLockBtn",
      "fsExitBtn", "audioFocusCurtain",
      "playerTitle", "playerChannel", "playerDuration",
      "playerLang", "playerDescription", "videoNotesInput", "notesSavedStatus",
      "playerQueueList", "queueCount",
      // Settings Modal
      "settingsModal", "closeSettingsBtn", "apiKeyInput", "toggleApiKeyVisBtn",
      "modalApiBadge", "strictnessRange", "strictnessValue", "blockedWordsInput",
      "autoFullscreenCheck", "autoLockSelect", "clearApiKeyBtn", "cancelSettingsBtn", "saveSettingsBtn",
      // Offline Options Modal
      "offlineOptionsModal", "closeOfflineModalBtn", "offlineModalTitle", "offlineModalSub", "offlineModalBody",
      // Add URL Modal
      "addUrlModal", "closeAddUrlBtn", "addUrlForm", "customUrlInput",
      "customTitleInput", "customTopicInput", "customFormatSelect", "cancelAddUrlBtn"
    ].forEach((id) => {
      el[id] = document.getElementById(id);
    });
  }

  // Utilities
  function loadJson(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  function saveJson(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // ignore storage quota failures
    }
  }

  function t(key) {
    return (I18N[state.uiLang] && I18N[state.uiLang][key]) || I18N.en[key] || key;
  }

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#039;");
  }

  function toast(msg) {
    const node = document.createElement("div");
    node.className = "toast";
    node.textContent = msg;
    el.toastHost.appendChild(node);
    setTimeout(() => node.remove(), 2600);
  }

  function extractYouTubeId(input) {
    const raw = (input || "").trim();
    if (!raw) return null;
    if (/^[a-zA-Z0-9_-]{11}$/.test(raw)) {
      return { id: raw, isShortUrl: false };
    }
    try {
      const url = new URL(raw.startsWith("http") ? raw : `https://${raw}`);
      const host = url.hostname.replace(/^www\.|^m\./, "");
      if (host === "youtu.be") {
        const id = url.pathname.split("/").filter(Boolean)[0];
        if (id && id.length >= 11) return { id: id.slice(0, 11), isShortUrl: false };
      }
      if (host.includes("youtube.com")) {
        if (url.pathname.startsWith("/shorts/")) {
          const id = url.pathname.split("/")[2];
          if (id && id.length >= 11) return { id: id.slice(0, 11), isShortUrl: true };
        }
        if (url.pathname.startsWith("/embed/")) {
          const id = url.pathname.split("/")[2];
          if (id && id.length >= 11) return { id: id.slice(0, 11), isShortUrl: false };
        }
        const v = url.searchParams.get("v");
        if (v && v.length >= 11) return { id: v.slice(0, 11), isShortUrl: false };
      }
    } catch {
      return null;
    }
    return null;
  }

  function parseIsoDuration(iso) {
    if (!iso) return 0;
    const match = iso.match(/PT(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?/);
    if (!match) return 0;
    const h = Number(match[1] || 0);
    const m = Number(match[2] || 0);
    const s = Number(match[3] || 0);
    return h * 3600 + m * 60 + s;
  }

  function formatDuration(sec) {
    if (!sec || sec <= 0) return "";
    const h = Math.floor(sec / 3600);
    const m = Math.floor((sec % 3600) / 60);
    const s = sec % 60;
    if (h > 0) return `${h}:${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
    return `${m}:${String(s).padStart(2, "0")}`;
  }

  function formatViews(count) {
    const n = Number(count || 0);
    if (!n) return "";
    if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1)}M views`;
    if (n >= 1_000) return `${Math.round(n / 1_000)}K views`;
    return `${n} views`;
  }

  function tokenizeQuery(q) {
    const cleaned = (q || "")
      .toLowerCase()
      .replace(/[^a-z0-9\s]/g, " ")
      .split(/\s+/)
      .filter((w) => w.length > 1 && !STOPWORDS.has(w));
    return [...new Set(cleaned)];
  }

  function containsBlockedWord(video) {
    if (!state.strictMode || !state.blockedWords.length) return false;
    const hay = `${video.title} ${(video.tags || []).join(" ")}`.toLowerCase();
    return state.blockedWords.some((word) => {
      const w = word.trim().toLowerCase();
      return w.length >= 3 && hay.includes(w);
    });
  }

  // Strict Keyword Relevance Scorer (0–100)
  function scoreRelevance(video, query) {
    const qClean = (query || "").trim().toLowerCase();
    if (!qClean) return 90;

    const title = (video.title || "").toLowerCase();
    const tags = (video.tags || []).join(" ").toLowerCase();
    const desc = (video.description || "").toLowerCase();
    const cat = (video.category || "").toLowerCase();
    const full = `${title} ${cat} ${tags} ${desc}`;

    // Exact phrase match gets highest score
    if (title.includes(qClean)) return 99;
    if (tags.includes(qClean) || cat.includes(qClean)) return 95;

    const tokens = tokenizeQuery(qClean);
    if (!tokens.length) return 70;

    let earned = 0;
    let maxScore = tokens.length * 10;

    for (const tok of tokens) {
      let tokScore = 0;
      if (title.includes(tok)) tokScore = 10;
      else if (cat.includes(tok)) tokScore = 9;
      else if (tags.includes(tok)) tokScore = 8;
      else if (desc.includes(tok)) tokScore = 5;
      else if (SYNONYMS[tok]) {
        const hit = SYNONYMS[tok].some((syn) => title.includes(syn) || tags.includes(syn) || cat.includes(syn));
        if (hit) tokScore = 8.5;
      }
      earned += tokScore;
    }

    // Bonus for EMA shorthand exact match
    if (
      (qClean.includes("exponential moving average") || qClean === "ema") &&
      (/\bema\b/.test(title) || title.includes("exponential moving average"))
    ) {
      earned = Math.max(earned, maxScore * 0.94);
    }

    const pct = Math.min(99, Math.round((earned / maxScore) * 100));
    // Require at least one real token/synonym hit inside full text
    const hasAnyHit = tokens.some(
      (tok) => full.includes(tok) || (SYNONYMS[tok] && SYNONYMS[tok].some((syn) => full.includes(syn)))
    );
    return hasAnyHit ? pct : 0;
  }

  function detectRelatedMeta(query) {
    const q = (query || "").toLowerCase();
    for (const entry of RELATED_TOPIC_MAP) {
      if (entry.triggers.some((trig) => q.includes(trig))) {
        return entry.relatedCategories;
      }
    }
    return [];
  }

  function fallbackThumbGradient(category) {
    const map = {
      "Exponential Moving Average": "linear-gradient(135deg, #1b2432 0%, #0f172a 60%, #7f1d1d 100%)",
      "RSI & MACD Momentum": "linear-gradient(135deg, #14262e 0%, #0f172a 65%, #0e7490 100%)",
      "Candlesticks & Price Action": "linear-gradient(135deg, #1a2822 0%, #0f172a 65%, #15803d 100%)",
      "Support & Resistance": "linear-gradient(135deg, #272019 0%, #0f172a 65%, #b45309 100%)",
      "Risk Management": "linear-gradient(135deg, #281b1b 0%, #0f172a 65%, #9f1239 100%)",
      "Stock Fundamentals": "linear-gradient(135deg, #1a232e 0%, #0f172a 65%, #1d4ed8 100%)",
      "Python Programming": "linear-gradient(135deg, #16232b 0%, #0f172a 65%, #0f766e 100%)"
    };
    return map[category] || "linear-gradient(135deg, #1e2430 0%, #0f1115 100%)";
  }

  function isBookmarked(videoId) {
    return state.bookmarks.some((v) => v.id === videoId);
  }

  function allLocalVideos() {
    const customIds = new Set(state.customVideos.map((v) => v.id));
    return [
      ...state.customVideos,
      ...CURATED_VIDEOS.filter((v) => !customIds.has(v.id))
    ];
  }

  // Apply UI Theme & Language
  function applyTheme() {
    document.documentElement.setAttribute("data-theme", state.theme);
    localStorage.setItem(STORAGE_KEYS.theme, state.theme);
  }

  function applyUiLang() {
    document.querySelectorAll("[data-i18n]").forEach((node) => {
      const key = node.getAttribute("data-i18n");
      node.textContent = t(key);
    });
    el.searchInput.placeholder = t("searchPlaceholder");
    if (el.heroSearchInput) el.heroSearchInput.placeholder = t("searchPlaceholder");
    el.langSwitchBtn.textContent = state.uiLang === "en" ? "EN / हिं" : "हिं / EN";
    localStorage.setItem(STORAGE_KEYS.uiLang, state.uiLang);
  }

  function updateHeaderStatus() {
    const hasKey = Boolean(state.apiKey && state.apiKey.trim().length > 10);
    const hasAndroidBridge = Boolean(window.FocusTubeAndroid && typeof window.FocusTubeAndroid.searchYouTube === "function");
    el.apiStatusDot.classList.toggle("connected", true);
    el.apiStatusLabel.textContent = hasKey ? "YT API Key" : (hasAndroidBridge ? "Live App" : "Live Search");
    el.modalApiBadge.textContent = hasKey ? "Connected" : "Optional";
    el.savedCount.textContent = String(state.bookmarks.length + state.customVideos.length + state.offlineItems.length);
    el.savedNavBtn.classList.toggle("active", state.view === "saved");
    el.savedNavBtn.setAttribute("aria-pressed", String(state.view === "saved"));
  }

  // Live YouTube Data API v3 Search
  async function runYouTubeApiSearch(query, maxResults = 24) {
    const baseParams = new URLSearchParams({
      part: "snippet",
      type: "video",
      maxResults: String(maxResults),
      q: query,
      safeSearch: "moderate",
      relevanceLanguage: state.langFilter === "all" ? "en" : state.langFilter,
      key: state.apiKey
    });

    if (state.format === "short") {
      baseParams.set("videoDuration", "short");
      baseParams.set("q", `${query} #shorts`);
    }

    const searchResp = await fetch(`https://www.googleapis.com/youtube/v3/search?${baseParams.toString()}`);
    if (!searchResp.ok) {
      const errData = await searchResp.json().catch(() => ({}));
      const msg = (errData.error && errData.error.message) || `YouTube API HTTP ${searchResp.status}`;
      throw new Error(msg);
    }

    const searchData = await searchResp.json();
    const ids = (searchData.items || [])
      .map((item) => item.id && item.id.videoId)
      .filter(Boolean);

    if (!ids.length) return [];

    // Fetch exact durations & statistics so Long vs Short classification is 100% accurate
    const detailParams = new URLSearchParams({
      part: "contentDetails,snippet,statistics",
      id: ids.join(","),
      key: state.apiKey
    });

    const detailResp = await fetch(`https://www.googleapis.com/youtube/v3/videos?${detailParams.toString()}`);
    const detailData = detailResp.ok ? await detailResp.json() : { items: [] };
    const detailMap = new Map((detailData.items || []).map((it) => [it.id, it]));

    return (searchData.items || [])
      .map((item) => {
        const vid = item.id && item.id.videoId;
        if (!vid) return null;
        const det = detailMap.get(vid);
        const snip = (det && det.snippet) || item.snippet || {};
        const durSec = det ? parseIsoDuration(det.contentDetails && det.contentDetails.duration) : 0;
        const title = snip.title || "";
        const desc = snip.description || "";
        const tags = (snip.tags || []).slice(0, 15);
        const looksShort =
          (durSec > 0 && durSec <= 62) ||
          /#shorts?\b/i.test(title) ||
          /#shorts?\b/i.test(desc);

        // Detect Hindi loosely via Devanagari or common Hinglish keywords
        const textCheck = `${title} ${desc}`.toLowerCase();
        const isHindi =
          /[\u0900-\u097F]/.test(textCheck) ||
          /\b(hindi|hinglish|kaise|kya|sikhe|samjhe|batao)\b/.test(textCheck);

        return {
          id: vid,
          title,
          channel: snip.channelTitle || "YouTube",
          format: looksShort ? "short" : "long",
          durationSec: durSec,
          durationLabel: durSec > 0 ? formatDuration(durSec) : (looksShort ? "Short" : "Video"),
          views: det && det.statistics ? formatViews(det.statistics.viewCount) : "",
          category: query,
          lang: isHindi ? "hi" : "en",
          tags,
          description: desc.slice(0, 420),
          thumbUrl:
            (snip.thumbnails && (snip.thumbnails.high?.url || snip.thumbnails.medium?.url)) ||
            `https://i.ytimg.com/vi/${vid}/hqdefault.jpg`
        };
      })
      .filter(Boolean);
  }

  function detectHindiText(text) {
    const tCheck = (text || "").toLowerCase();
    return /[\u0900-\u097F]/.test(tCheck) || /\b(hindi|hinglish|kaise|kya|sikhe|samjhe|batao|trading|share market)\b/.test(tCheck);
  }

  // Native Android APK Bridge (zero CORS, direct YouTube search)
  function runAndroidNativeSearch(query, format = "all") {
    return new Promise((resolve, reject) => {
      if (!window.FocusTubeAndroid || typeof window.FocusTubeAndroid.searchYouTube !== "function") {
        reject(new Error("Android bridge unavailable"));
        return;
      }
      const cbName = `__ftNativeCb_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
      const timer = setTimeout(() => {
        delete window[cbName];
        reject(new Error("Android search timeout"));
      }, 12000);

      window[cbName] = (payload) => {
        clearTimeout(timer);
        delete window[cbName];
        try {
          const parsed = typeof payload === "string" ? JSON.parse(payload) : payload;
          if (!Array.isArray(parsed)) {
            resolve([]);
            return;
          }
          const normalized = parsed
            .filter((item) => item && item.id && item.title)
            .map((item) => {
              const durSec = Number(item.durationSec || 0);
              const isShort = Boolean(item.isShort) || (durSec > 0 && durSec <= 62) || /#shorts?\b/i.test(item.title);
              return {
                id: String(item.id),
                title: String(item.title),
                channel: String(item.channel || "YouTube"),
                format: isShort ? "short" : "long",
                durationSec: durSec,
                durationLabel: item.duration || (durSec > 0 ? formatDuration(durSec) : (isShort ? "Short" : "Video")),
                views: item.views || "",
                category: query,
                lang: detectHindiText(item.title) ? "hi" : "en",
                tags: tokenizeQuery(query),
                description: item.description || `${item.channel || "YouTube"} · ${query}`,
                thumbUrl: `https://i.ytimg.com/vi/${item.id}/hqdefault.jpg`
              };
            });
          resolve(normalized);
        } catch (err) {
          reject(err);
        }
      };

      try {
        window.FocusTubeAndroid.searchYouTube(String(query), String(format), cbName);
      } catch (err) {
        clearTimeout(timer);
        delete window[cbName];
        reject(err);
      }
    });
  }

  // Browser / PWA Keyless Live Search via CORS-enabled Piped endpoint
  const PIPED_INSTANCES = [
    "https://api.piped.private.coffee"
  ];

  async function fetchPipedEndpoint(baseUrl, query, filter) {
    const url = `${baseUrl}/search?q=${encodeURIComponent(query)}&filter=${encodeURIComponent(filter)}`;
    const resp = await fetch(url, { mode: "cors" });
    if (!resp.ok) throw new Error(`Search HTTP ${resp.status}`);
    const data = await resp.json();
    const items = Array.isArray(data.items) ? data.items : [];
    const mapped = items
      .filter((it) => it && it.type === "stream" && typeof it.url === "string" && it.url.includes("v="))
      .map((it) => {
        const match = it.url.match(/[?&]v=([a-zA-Z0-9_-]{11})/);
        if (!match) return null;
        const vid = match[1];
        const durSec = Number(it.duration || 0);
        const title = it.title || "";
        const isLive = durSec <= 0;
        const isShort = Boolean(it.isShort) || (durSec > 0 && durSec <= 62) || /#shorts?\b/i.test(title);
        return {
          id: vid,
          title,
          channel: it.uploaderName || "YouTube",
          format: isShort ? "short" : "long",
          durationSec: Math.max(0, durSec),
          durationLabel: durSec > 0 ? formatDuration(durSec) : (isShort ? "Short" : "Live"),
          views: it.views ? formatViews(it.views) : "",
          category: query,
          lang: detectHindiText(`${title} ${it.shortDescription || ""}`) ? "hi" : "en",
          tags: tokenizeQuery(query),
          description: (it.shortDescription || "").slice(0, 320),
          thumbUrl: `https://i.ytimg.com/vi/${vid}/hqdefault.jpg`,
          _isLive: isLive
        };
      })
      .filter(Boolean);

    const vods = mapped.filter((v) => !v._isLive);
    return vods.length > 0 ? vods : mapped;
  }

  async function runPipedSearch(query, { compact = false } = {}) {
    for (const base of PIPED_INSTANCES) {
      try {
        const requests = [fetchPipedEndpoint(base, query, "videos")];
        if (!compact && state.format !== "short") {
          requests.push(fetchPipedEndpoint(base, `${query} tutorial explained`, "videos").catch(() => []));
        }
        if (state.format === "all" || state.format === "short") {
          requests.push(fetchPipedEndpoint(base, `${query} #shorts`, "all").catch(() => []));
        }
        const lists = await Promise.all(requests);
        const merged = [];
        const seen = new Set();
        for (const list of lists) {
          for (const item of (list || [])) {
            if (!seen.has(item.id)) {
              seen.add(item.id);
              merged.push(item);
            }
          }
        }
        if (merged.length > 0) return merged;
      } catch {
        // try next instance
      }
    }
    throw new Error("Live keyless search unavailable");
  }

  // Unified Search Dispatcher: API Key -> Android Native -> Piped CORS -> Local Curated
  async function runSmartLiveSearch(query, maxResults = 36, opts = {}) {
    if (state.apiKey && state.apiKey.trim().length > 10) {
      const apiItems = await runYouTubeApiSearch(query, Math.min(45, maxResults));
      return { items: apiItems, sourceLabel: "Live YouTube API" };
    }

    if (window.FocusTubeAndroid && typeof window.FocusTubeAndroid.searchYouTube === "function") {
      try {
        const nativeItems = await runAndroidNativeSearch(query, state.format);
        if (nativeItems.length > 0) {
          return { items: nativeItems, sourceLabel: "Live YouTube (App)" };
        }
      } catch {
        // fallback to Piped
      }
    }

    const pipedItems = await runPipedSearch(query, opts);
    return { items: pipedItems, sourceLabel: "Live YouTube Search" };
  }

  function resetToHome() {
    state.view = "search";
    state.query = "";
    state.hasSearched = false;
    state.usingLiveApi = false;
    state.liveResults = [];
    state.liveRelatedGroups = [];
    state.activeRelatedCat = "all";
    state.lastApiError = "";
    state.isLoading = false;
    if (el.searchInput) el.searchInput.value = "";
    if (el.heroSearchInput) el.heroSearchInput.value = "";
    if (el.clearSearchBtn) el.clearSearchBtn.hidden = true;
    if (el.searchSuggestions) el.searchSuggestions.hidden = true;
    render();
  }

  function toggleDirectory(force) {
    state.showDirectory = typeof force === "boolean" ? force : !state.showDirectory;
    localStorage.setItem(STORAGE_KEYS.showDirectory, String(state.showDirectory));
    render();
    if (state.showDirectory && el.directoryPanel) {
      el.directoryPanel.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
  }

  function renderDirectoryPanel() {
    if (!el.directoryCategoryGrid || !el.directoryTopicsGrid) return;
    const filterQ = (state.dirFilter || "").trim().toLowerCase();
    if (el.clearDirectoryFilterBtn) {
      el.clearDirectoryFilterBtn.hidden = !filterQ;
    }

    const matchingCats = YOUTUBE_CATEGORIES.filter((cat) => {
      if (!filterQ) return true;
      return (
        cat.name.toLowerCase().includes(filterQ) ||
        cat.topics.some((tp) => tp.toLowerCase().includes(filterQ))
      );
    });

    el.directoryCategoryGrid.innerHTML = "";

    if (!matchingCats.length) {
      if (el.directoryTopicsBox) el.directoryTopicsBox.hidden = true;
      const customWrap = document.createElement("div");
      customWrap.className = "dir-no-match";
      const safeTerm = state.dirFilter.trim();
      customWrap.innerHTML = `<span class="dir-no-match-text">No preset topic matched "${escapeHtml(safeTerm)}".</span>`;
      const goBtn = document.createElement("button");
      goBtn.type = "button";
      goBtn.className = "primary-btn compact-btn";
      goBtn.textContent = `Search YouTube for "${safeTerm}"`;
      goBtn.addEventListener("click", () => executeSearch(safeTerm));
      customWrap.appendChild(goBtn);
      el.directoryCategoryGrid.appendChild(customWrap);
      return;
    }

    if (el.directoryTopicsBox) el.directoryTopicsBox.hidden = false;

    if (!matchingCats.some((c) => c.id === state.activeDirCatId)) {
      state.activeDirCatId = matchingCats[0].id;
    }

    for (const cat of matchingCats) {
      const btn = document.createElement("button");
      btn.type = "button";
      const isActive = cat.id === state.activeDirCatId;
      btn.className = `dir-cat-btn ${isActive ? "active" : ""}`;
      btn.setAttribute("aria-pressed", String(isActive));
      btn.innerHTML = `<span>${escapeHtml(cat.name)}</span><span class="dir-cat-count">${cat.topics.length}</span>`;
      btn.addEventListener("click", () => {
        state.activeDirCatId = cat.id;
        loadCategoryCollection(cat);
      });
      el.directoryCategoryGrid.appendChild(btn);
    }

    const activeCat = matchingCats.find((c) => c.id === state.activeDirCatId) || matchingCats[0];
    if (el.directoryActiveCatLabel) {
      el.directoryActiveCatLabel.textContent = activeCat.name;
    }
    if (el.loadCategoryVideosBtn) {
      el.loadCategoryVideosBtn.textContent = state.uiLang === "hi"
        ? `${activeCat.name} के सभी वीडियो देखें`
        : `Load All ${activeCat.name} Videos`;
    }

    const catNameMatched = filterQ && activeCat.name.toLowerCase().includes(filterQ);
    const topicsToShow = filterQ && !catNameMatched
      ? activeCat.topics.filter((tp) => tp.toLowerCase().includes(filterQ))
      : activeCat.topics;

    el.directoryTopicsGrid.innerHTML = "";
    for (const topic of topicsToShow) {
      const chip = document.createElement("button");
      chip.type = "button";
      const isTopicActive = state.hasSearched && state.query.toLowerCase() === topic.toLowerCase();
      chip.className = `dir-topic-chip ${isTopicActive ? "active" : ""}`;
      chip.textContent = topic;
      chip.addEventListener("click", () => executeSearch(topic));
      el.directoryTopicsGrid.appendChild(chip);
    }
  }

  async function loadCategoryCollection(cat) {
    if (!cat) return;
    state.view = "search";
    state.hasSearched = true;
    state.activeDirCatId = cat.id;
    state.query = cat.name;
    state.activeRelatedCat = "all";
    state.lastApiError = "";
    state.isLoading = true;
    state.usingLiveApi = true;

    if (el.searchInput) el.searchInput.value = cat.name;
    if (el.heroSearchInput) el.heroSearchInput.value = cat.name;
    if (el.clearSearchBtn) el.clearSearchBtn.hidden = false;
    if (el.searchSuggestions) el.searchSuggestions.hidden = true;

    updateHeaderStatus();
    renderDirectoryPanel();
    renderSkeleton();

    try {
      const filterQ = (state.dirFilter || "").trim().toLowerCase();
      const prioritized = filterQ
        ? [
            ...cat.topics.filter((tp) => tp.toLowerCase().includes(filterQ)),
            ...cat.topics.filter((tp) => !tp.toLowerCase().includes(filterQ))
          ]
        : cat.topics;
      const queries = prioritized.slice(0, 4);

      const settled = await Promise.allSettled(
        queries.map(async (q) => {
          const res = await runSmartLiveSearch(q, 18, { compact: true });
          return { q, res };
        })
      );

      const combined = [];
      const seen = new Set();
      let sourceLabel = "Live YouTube Search";

      for (const entry of settled) {
        if (entry.status !== "fulfilled") continue;
        const { q, res } = entry.value;
        if (res.sourceLabel) sourceLabel = res.sourceLabel;
        for (const item of (res.items || [])) {
          if (!seen.has(item.id)) {
            seen.add(item.id);
            combined.push({
              ...item,
              category: q,
              _score: Math.max(82, scoreRelevance(item, q))
            });
          }
        }
      }

      // Append matching curated local videos if any belong to this category's topics
      for (const v of allLocalVideos()) {
        if (!seen.has(v.id) && !containsBlockedWord(v)) {
          const bestTopicScore = Math.max(
            scoreRelevance(v, cat.name),
            ...cat.topics.map((tp) => scoreRelevance(v, tp))
          );
          if (bestTopicScore >= 55) {
            seen.add(v.id);
            combined.push({ ...v, _score: bestTopicScore });
          }
        }
      }

      if (combined.length > 0) {
        state.liveSourceLabel = `${cat.name} · ${sourceLabel}`;
        state.liveResults = combined;
        state.usingLiveApi = true;
      } else {
        throw new Error("No videos returned for category");
      }

      if (state.showRelated) {
        await fetchLiveRelatedGroups();
      } else {
        state.liveRelatedGroups = [];
      }
    } catch {
      state.usingLiveApi = false;
      state.liveResults = [];
      state.liveRelatedGroups = [];
      toast("Network busy — try searching a specific keyword or paste YouTube URL");
    } finally {
      state.isLoading = false;
      render();
    }
  }

  async function executeSearch(rawQuery) {
    const query = (rawQuery || "").trim();

    // Instant URL detection — open directly inside Focus Theater!
    const parsed = extractYouTubeId(query);
    if (parsed) {
      const existing = allLocalVideos().find((v) => v.id === parsed.id);
      const vidObj = existing || {
        id: parsed.id,
        title: parsed.isShortUrl ? "Custom YouTube Short" : "Custom YouTube Video",
        channel: "Direct URL",
        format: parsed.isShortUrl ? "short" : "long",
        durationSec: parsed.isShortUrl ? 55 : 0,
        durationLabel: parsed.isShortUrl ? "Short" : "Direct Play",
        category: "Direct URL",
        lang: "en",
        tags: ["direct"],
        description: "Loaded directly in FocusTube distraction-free theater."
      };
      openPlayer(vidObj, [vidObj], { userGesture: true });
      return;
    }

    if (!query) {
      resetToHome();
      return;
    }

    state.view = "search";
    state.hasSearched = true;
    state.query = query;
    state.activeRelatedCat = "all";
    state.lastApiError = "";
    el.searchInput.value = state.query;
    if (el.heroSearchInput) el.heroSearchInput.value = state.query;
    el.clearSearchBtn.hidden = false;
    el.searchSuggestions.hidden = true;
    updateHeaderStatus();

    await fetchLiveSearch();
  }

  async function fetchLiveSearch() {
    if (!state.query) {
      resetToHome();
      return;
    }
    state.hasSearched = true;
    state.isLoading = true;
    state.usingLiveApi = true;
    state.lastApiError = "";
    renderSkeleton();

    try {
      const { items: rawVideos, sourceLabel } = await runSmartLiveSearch(state.query, 36);
      state.liveSourceLabel = sourceLabel;

      // Keep matching curated videos first for starter topics, then append live results
      const localMatches = allLocalVideos().filter((v) => {
        const sc = scoreRelevance(v, state.query);
        return sc >= 65 && !containsBlockedWord(v);
      });
      const seenIds = new Set(localMatches.map((v) => v.id));
      state.liveResults = [
        ...localMatches,
        ...rawVideos.filter((v) => !seenIds.has(v.id))
      ];

      if (state.showRelated) {
        await fetchLiveRelatedGroups();
      } else {
        state.liveRelatedGroups = [];
      }
    } catch (err) {
      state.lastApiError = "";
      state.usingLiveApi = false;
      state.liveResults = [];
      state.liveRelatedGroups = [];
      // Only toast if local library also has zero matches
      const hasLocal = allLocalVideos().some((v) => scoreRelevance(v, state.query) >= 45);
      if (!hasLocal) {
        toast("Network busy — connect API key or paste YouTube URL");
      }
    } finally {
      state.isLoading = false;
      render();
    }
  }

  async function fetchLiveRelatedGroups() {
    const mapped = detectRelatedMeta(state.query);
    let specs = mapped.slice(0, 3);

    // If topic is outside stock market/python, synthesize smart related queries dynamically
    if (!specs.length) {
      const base = state.query;
      specs = [
        { name: `${base} Basics`, reason: "Foundational concepts & explanation", liveQuery: `${base} basics explained` },
        { name: `${base} Examples`, reason: "Practical examples & walkthroughs", liveQuery: `${base} examples tutorial` },
        { name: `${base} Tips & Mistakes`, reason: "Common pitfalls & best practices", liveQuery: `${base} tips beginners` }
      ];
    }

    const groups = await Promise.all(
      specs.map(async (spec) => {
        try {
          const { items } = await runSmartLiveSearch(spec.liveQuery, 10, { compact: true });
          const deduped = items.filter((it) => !state.liveResults.some((main) => main.id === it.id));
          return {
            name: spec.name,
            reason: spec.reason,
            videos: deduped
          };
        } catch {
          return { name: spec.name, reason: spec.reason, videos: [] };
        }
      })
    );
    state.liveRelatedGroups = groups.filter((g) => g.videos.length > 0);
  }

  // Filter & Sort Helper
  function filterAndSort(videos, { applyStrict = false, minScore = 0 } = {}) {
    let excluded = 0;
    const processed = [];

    for (const v of videos) {
      if (state.format !== "all" && v.format !== state.format) continue;
      if (state.langFilter !== "all" && v.lang !== state.langFilter) continue;

      if (containsBlockedWord(v)) {
        excluded++;
        continue;
      }

      const rel = v._score !== undefined ? v._score : scoreRelevance(v, state.query);
      if (applyStrict && state.strictMode && rel < minScore) {
        excluded++;
        continue;
      }
      if (applyStrict && !state.strictMode && rel <= 0) {
        excluded++;
        continue;
      }

      processed.push({ ...v, _score: rel });
    }

    if (state.sort === "duration-desc") {
      processed.sort((a, b) => (b.durationSec || 9999) - (a.durationSec || 9999));
    } else if (state.sort === "duration-asc") {
      processed.sort((a, b) => {
        const da = a.durationSec || (a.format === "short" ? 50 : 900);
        const db = b.durationSec || (b.format === "short" ? 50 : 900);
        return da - db;
      });
    } else {
      processed.sort((a, b) => (b._score || 0) - (a._score || 0));
    }

    return { items: processed, excluded };
  }

  // Build Exact + Related Dataset
  function computeViewData() {
    if (state.view === "saved") {
      let pool = [];
      if (state.savedTab === "bookmarks") pool = state.bookmarks;
      else if (state.savedTab === "custom") pool = state.customVideos;
      else if (state.savedTab === "offline") pool = state.offlineItems;
      else pool = state.history;

      const filtered = pool.filter((v) => {
        if (state.format !== "all" && v.format !== state.format) return false;
        if (state.langFilter !== "all" && v.lang !== state.langFilter) return false;
        return true;
      });
      return { exact: filtered, relatedGroups: [], totalRelated: 0, excluded: 0 };
    }

    if (!state.hasSearched || !state.query.trim()) {
      return { exact: [], relatedGroups: [], totalRelated: 0, excluded: 0 };
    }

    const strictThreshold = state.strictMode ? state.strictness : 15;

    if (state.usingLiveApi) {
      const liveThreshold = state.strictMode ? Math.min(state.strictness, 35) : 0;
      let { items: exact, excluded } = filterAndSort(state.liveResults, {
        applyStrict: true,
        minScore: liveThreshold
      });
      // If YouTube returned valid non-blocked results whose titles are in Hindi/another script, keep non-blocked results instead of showing blank screen
      if (exact.length === 0 && state.liveResults.length > 0) {
        const fallback = filterAndSort(state.liveResults, { applyStrict: false, minScore: 0 });
        exact = fallback.items;
        excluded = fallback.excluded;
      }
      const relatedGroups = state.liveRelatedGroups.map((g) => ({
        name: g.name,
        reason: g.reason,
        videos: filterAndSort(g.videos, { applyStrict: false, minScore: 0 }).items
      })).filter((g) => g.videos.length > 0);
      const totalRelated = relatedGroups.reduce((acc, g) => acc + g.videos.length, 0);
      return { exact, relatedGroups, totalRelated, excluded };
    }

    // Curated + User-added Local Library
    const pool = allLocalVideos();
    const qLower = state.query.toLowerCase();
    const relatedMeta = detectRelatedMeta(state.query);
    const relatedCatNames = new Set(relatedMeta.map((m) => m.name.toLowerCase()));

    // Detect primary category when searching a known topic in curated mode
    const primaryCatMap = [
      { triggers: ["exponential moving average", "ema"], cat: "exponential moving average" },
      { triggers: ["rsi", "macd"], cat: "rsi & macd momentum" },
      { triggers: ["candlestick", "price action"], cat: "candlesticks & price action" },
      { triggers: ["support", "resistance"], cat: "support & resistance" },
      { triggers: ["risk management", "position sizing"], cat: "risk management" },
      { triggers: ["fundamental"], cat: "stock fundamentals" },
      { triggers: ["python"], cat: "python programming" }
    ];
    const matchedPrimaryCats = new Set(
      primaryCatMap.filter((m) => m.triggers.some((tr) => qLower.includes(tr))).map((m) => m.cat)
    );

    const exactCandidates = [];
    const exactIds = new Set();
    let excluded = 0;

    for (const v of pool) {
      const score = scoreRelevance(v, state.query);
      if (containsBlockedWord(v)) {
        excluded++;
        continue;
      }

      const vCat = v.category.toLowerCase();
      const isPrimaryCat = matchedPrimaryCats.has(vCat) || vCat === qLower;
      const isRelatedOnly =
        state.strictMode &&
        matchedPrimaryCats.size > 0 &&
        !isPrimaryCat &&
        relatedCatNames.has(vCat);

      const strongMatch = score >= (state.strictMode ? Math.max(45, strictThreshold) : 25);

      if (!isRelatedOnly && (isPrimaryCat && score >= 35 || (!matchedPrimaryCats.size && strongMatch) || vCat === qLower)) {
        exactCandidates.push({ ...v, _score: Math.max(score, isPrimaryCat ? 88 : score) });
        exactIds.add(v.id);
      } else {
        excluded++;
      }
    }

    const { items: exact } = filterAndSort(exactCandidates, { applyStrict: false, minScore: 0 });

    // Build Related Category Groups strictly from items NOT already in exact matches
    const groupMap = new Map();

    for (const meta of relatedMeta) {
      const matching = pool.filter(
        (v) => !exactIds.has(v.id) && v.category.toLowerCase() === meta.name.toLowerCase()
      );
      const filtered = filterAndSort(matching, { applyStrict: false, minScore: 0 }).items;
      if (filtered.length > 0) {
        groupMap.set(meta.name, { name: meta.name, reason: meta.reason, videos: filtered });
      }
    }

    const relatedGroups = [...groupMap.values()];
    const totalRelated = relatedGroups.reduce((acc, g) => acc + g.videos.length, 0);

    return {
      exact,
      relatedGroups,
      totalRelated,
      excluded: exact.length > 0 ? excluded : 0
    };
  }

  // Rendering Helpers
  function renderSkeleton() {
    if (el.homeCleanState) el.homeCleanState.hidden = true;
    if (el.feedMeta) {
      el.feedMeta.hidden = false;
      el.feedTitle.textContent = state.query || "Searching...";
      el.feedSubtitle.textContent = "Searching live YouTube videos...";
      el.feedStats.innerHTML = "";
    }
    el.loadingSkeleton.hidden = false;
    el.exactSection.hidden = true;
    el.relatedResultsSection.hidden = true;
    el.emptyState.hidden = true;

    el.loadingSkeleton.innerHTML = Array.from({ length: 6 })
      .map(
        () => `
        <div class="skeleton-card">
          <div class="skeleton-thumb"></div>
          <div class="skeleton-line"></div>
          <div class="skeleton-line short"></div>
        </div>`
      )
      .join("");
  }

  function createVideoCard(video, queuePool, { showMatch = true } = {}) {
    const card = document.createElement("article");
    card.className = `video-card ${video.format === "short" ? "short" : "long"}`;
    card.tabIndex = 0;
    card.setAttribute("role", "button");
    card.setAttribute("aria-label", `Play ${video.title}`);

    const isOffline = Boolean(video.isOfflineLocal);
    const saved = isBookmarked(video.id);
    const thumbSrc = isOffline ? "" : (video.thumbUrl || `https://i.ytimg.com/vi/${video.id}/hqdefault.jpg`);
    const durationText = video.durationLabel || (video.format === "short" ? "Short" : "Video");
    const matchText = !isOffline && showMatch && video._score ? `${video._score}% match` : "";
    const langTag = isOffline ? (video.mediaType === "audio" ? "Audio" : "Offline File") : (video.lang === "hi" ? "Hindi" : "EN");
    const prog = state.progressMap && state.progressMap[video.id];
    const resumeSec = prog && prog.time >= 5 ? Math.floor(prog.time) : 0;
    const resumePct = prog && prog.duration > 0 ? Math.min(98, Math.max(4, Math.round((prog.time / prog.duration) * 100))) : 0;

    const shortBadgeMap = {
      "Exponential Moving Average": "EMA",
      "RSI & MACD Momentum": "RSI & MACD",
      "Candlesticks & Price Action": "Price Action",
      "Support & Resistance": "S&R",
      "Risk Management": "Risk Mgmt",
      "Stock Fundamentals": "Fundamentals",
      "Python Programming": "Python",
      "Offline Vault": "OFFLINE"
    };
    const cleanCat = (video.category || "Video").replace(/\s*&\s*$/, "").trim();
    const shortWordBadge = cleanCat.split(/\s+/).slice(0, 2).join(" ");
    const catBadge = video.format === "short"
      ? "SHORT"
      : (shortBadgeMap[video.category] || (shortWordBadge.length <= 14 ? shortWordBadge : cleanCat.split(/\s+/)[0]));

    card.innerHTML = `
      <div class="thumb-wrap" style="background:${fallbackThumbGradient(video.category)}">
        ${isOffline
          ? `<div class="thumb-fallback" style="align-items:center;justify-content:center;gap:6px;">
               <svg viewBox="0 0 24 24" width="32" height="32" fill="none" stroke="currentColor" stroke-width="1.8" opacity="0.85">
                 ${video.mediaType === "audio"
                   ? `<path d="M3 18v-6a9 9 0 0 1 18 0v6"/><path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z"/>`
                   : `<rect x="2" y="5" width="20" height="14" rx="2"/><path d="m10 9 5 3-5 3V9Z" fill="currentColor"/>`}
               </svg>
               <span style="font-size:11px;opacity:0.8;">${escapeHtml(video.sizeLabel || "Saved locally")}</span>
             </div>`
          : `<img src="${escapeHtml(thumbSrc)}" alt="${escapeHtml(video.title)}" class="thumb-img" loading="lazy" onerror="this.style.display='none'" />`}
        <div class="thumb-overlay-gradient"></div>
        <span class="thumb-badge-tl ${video.format === "short" ? "short-badge" : ""}">
          ${escapeHtml(catBadge)}
        </span>
        ${matchText ? `<span class="thumb-match">${escapeHtml(matchText)}</span>` : ""}
        ${resumeSec > 0 ? `<span class="thumb-resume-badge">Resume ${formatDuration(resumeSec)}</span>` : ""}
        <span class="thumb-duration">${escapeHtml(durationText)}</span>
        ${resumePct > 0 ? `<div class="thumb-progress-bar"><div class="thumb-progress-fill" style="width:${resumePct}%"></div></div>` : ""}
        <span class="play-hover-btn" aria-hidden="true">
          <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
            <path d="M8 5.5v13l11-6.5-11-6.5Z"/>
          </svg>
        </span>
      </div>
      <div class="card-body">
        <h3 class="card-title">${escapeHtml(video.title)}</h3>
        <div class="card-tags">
          <span class="mini-tag">${langTag}</span>
          ${isOffline && video.sizeLabel ? `<span class="mini-tag">${escapeHtml(video.sizeLabel)}</span>` : ""}
          ${video.views ? `<span class="mini-tag">${escapeHtml(video.views)}</span>` : ""}
        </div>
        <div class="card-meta-row">
          <span class="card-channel">${escapeHtml(video.channel)}</span>
          <div class="card-actions">
            ${isOffline
              ? `<button type="button" class="card-dl-btn" title="Download file to device" aria-label="Download file">
                   <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                     <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3"/>
                   </svg>
                 </button>
                 <button type="button" class="card-del-btn" title="Delete from Offline Vault" aria-label="Delete file">
                   <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                     <path d="M3 6h18M8 6V4h8v2M6 6l1 14h10l1-14"/>
                   </svg>
                 </button>`
              : `<button type="button" class="card-save-btn ${saved ? "saved" : ""}" aria-label="${saved ? "Remove bookmark" : "Bookmark video"}" title="${saved ? "Remove bookmark" : "Save video"}">
                   <svg viewBox="0 0 24 24" width="15" height="15" fill="${saved ? "currentColor" : "none"}" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                     <path d="m19 21-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z" />
                   </svg>
                 </button>`}
          </div>
        </div>
      </div>
    `;

    card.addEventListener("click", (e) => {
      if (e.target.closest(".card-save-btn")) {
        e.stopPropagation();
        toggleBookmark(video);
        return;
      }
      if (e.target.closest(".card-dl-btn")) {
        e.stopPropagation();
        downloadOfflineFile(video);
        return;
      }
      if (e.target.closest(".card-del-btn")) {
        e.stopPropagation();
        deleteOfflineFile(video.id);
        return;
      }
      openPlayer(video, queuePool, { userGesture: true });
    });

    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openPlayer(video, queuePool);
      }
    });

    return card;
  }

  function render() {
    el.loadingSkeleton.hidden = true;
    updateHeaderStatus();

    const data = computeViewData();
    const isCleanHome = state.view === "search" && !state.hasSearched;
    const showDirPanel = state.view === "search" && state.showDirectory;

    if (el.homeCleanState) el.homeCleanState.hidden = !isCleanHome;
    if (el.feedMeta) el.feedMeta.hidden = isCleanHome;

    // Categories & Topics Directory Toggle & Panel
    if (el.directoryToggleBtn) {
      el.directoryToggleBtn.hidden = state.view === "saved";
      el.directoryToggleBtn.classList.toggle("active", showDirPanel);
      el.directoryToggleBtn.setAttribute("aria-pressed", String(showDirPanel));
      el.directoryToggleBtn.setAttribute("aria-expanded", String(showDirPanel));
    }
    if (el.directoryStateBadge) {
      el.directoryStateBadge.textContent = showDirPanel ? t("dirOn") : t("dirOff");
    }
    if (el.directoryPanel) {
      el.directoryPanel.hidden = !showDirPanel;
      if (showDirPanel) renderDirectoryPanel();
    }
    if (el.homeDirectoryBtnText) {
      el.homeDirectoryBtnText.textContent = showDirPanel ? t("dirHideBtn") : t("dirOpenBtn");
    }

    // Update Related Toggle Button State
    el.relatedToggleBtn.classList.toggle("active", state.showRelated);
    el.relatedToggleBtn.setAttribute("aria-pressed", String(state.showRelated));
    el.relatedToggleBtn.setAttribute("aria-expanded", String(state.showRelated));
    el.relatedCountBadge.textContent = String(data.totalRelated);
    el.relatedToggleBtn.hidden = state.view === "saved" || isCleanHome;

    // Strict Focus Button
    el.strictModeBtn.classList.toggle("active", state.strictMode);
    el.strictModeBtn.setAttribute("aria-pressed", String(state.strictMode));

    // Format Segmented Buttons
    el.formatToggleGroup.querySelectorAll(".seg-btn").forEach((btn) => {
      const active = btn.dataset.format === state.format;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-pressed", String(active));
    });

    // View Chrome Visibility
    el.savedSubtabs.hidden = state.view !== "saved";
    el.offlineVaultBar.hidden = !(state.view === "saved" && state.savedTab === "offline");

    // Saved tab highlights
    document.querySelectorAll("[data-saved-tab]").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.savedTab === state.savedTab);
    });

    // Related Categories Chip Shelf (shown ONLY when button toggled ON)
    const showShelf = !isCleanHome && state.view === "search" && state.showRelated && data.relatedGroups.length > 0;
    el.relatedShelf.hidden = !showShelf;
    if (showShelf) {
      el.relatedCategoryChips.innerHTML = "";
      const allChip = document.createElement("button");
      allChip.type = "button";
      allChip.className = `cat-chip ${state.activeRelatedCat === "all" ? "active" : ""}`;
      allChip.textContent = `All Related (${data.totalRelated})`;
      allChip.addEventListener("click", () => {
        state.activeRelatedCat = "all";
        render();
      });
      el.relatedCategoryChips.appendChild(allChip);

      for (const group of data.relatedGroups) {
        const chip = document.createElement("button");
        chip.type = "button";
        chip.className = `cat-chip ${state.activeRelatedCat === group.name ? "active" : ""}`;
        chip.textContent = `${group.name} (${group.videos.length})`;
        chip.addEventListener("click", () => {
          state.activeRelatedCat = group.name;
          render();
          el.relatedResultsSection.scrollIntoView({ behavior: "smooth", block: "start" });
        });
        el.relatedCategoryChips.appendChild(chip);
      }
    }

    // Feed Header
    if (state.view === "saved") {
      const tabNames = {
        bookmarks: t("tabBookmarks"),
        custom: t("tabCustom"),
        offline: t("tabOffline"),
        history: t("tabHistory")
      };
      el.feedTitle.textContent = tabNames[state.savedTab] || "Saved";
      el.feedSubtitle.textContent = state.savedTab === "offline"
        ? "Local videos & audio stored inside your browser (IndexedDB). Plays 100% offline with true screen-off background audio!"
        : "Your personal distraction-free library stored in this browser.";
      el.feedStats.innerHTML = `<span class="stat-pill">${data.exact.length} ${state.savedTab === "offline" ? "files" : "videos"}</span>`;
    } else if (!isCleanHome) {
      el.feedTitle.textContent = state.query;
      el.feedSubtitle.textContent = state.lastApiError
        ? `API issue: ${state.lastApiError} — showing verified local library.`
        : state.usingLiveApi
          ? "Live YouTube results filtered strictly by keyword & exact duration."
          : state.showRelated
            ? "Showing exact keyword videos plus companion related categories below."
            : "Exact keyword matches only. Toggle Related Categories to explore connected topics.";

      const pills = [];
      pills.push(`<span class="stat-pill">${data.exact.length} exact</span>`);
      if (state.strictMode && data.excluded > 0) {
        pills.push(`<span class="stat-pill focus-pill">Shield: ${data.excluded} ${t("excludedSuffix")}</span>`);
      }
      pills.push(
        `<span class="stat-pill ${state.usingLiveApi ? "api-pill" : ""}">${
          state.usingLiveApi ? escapeHtml(state.liveSourceLabel || "Live YouTube") : "Curated Library"
        }</span>`
      );
      el.feedStats.innerHTML = pills.join("");
    }

    // Render Exact Matches
    const longs = data.exact.filter((v) => v.format === "long");
    const shorts = data.exact.filter((v) => v.format === "short");

    el.exactLongGrid.innerHTML = "";
    el.exactShortGrid.innerHTML = "";

    const showExact = !isCleanHome && data.exact.length > 0;
    el.exactSection.hidden = !showExact;

    if (showExact) {
      el.exactSectionHead.hidden = !(state.view === "search" && state.showRelated);
      el.exactSectionTitle.textContent = t("exactMatches");
      el.exactSectionCount.textContent = `${data.exact.length} videos`;

      el.exactLongBlock.hidden = longs.length === 0;
      el.exactLongLabelRow.hidden = !(longs.length > 0 && shorts.length > 0);
      el.exactLongCount.textContent = String(longs.length);
      longs.forEach((v) => el.exactLongGrid.appendChild(createVideoCard(v, data.exact, { showMatch: state.view === "search" })));

      el.exactShortBlock.hidden = shorts.length === 0;
      el.exactShortLabelRow.hidden = !(longs.length > 0 && shorts.length > 0);
      el.exactShortCount.textContent = String(shorts.length);
      shorts.forEach((v) => el.exactShortGrid.appendChild(createVideoCard(v, data.exact, { showMatch: state.view === "search" })));
    }

    // Render Related Categories Section (ONLY when toggle button is ON)
    const activeGroups =
      state.activeRelatedCat === "all"
        ? data.relatedGroups
        : data.relatedGroups.filter((g) => g.name === state.activeRelatedCat);

    const showRelatedSection = !isCleanHome && state.view === "search" && state.showRelated && activeGroups.length > 0;
    el.relatedResultsSection.hidden = !showRelatedSection;
    el.relatedGroupsContainer.innerHTML = "";

    if (showRelatedSection) {
      for (const group of activeGroups) {
        const block = document.createElement("div");
        block.className = "related-group";
        const gLongs = group.videos.filter((v) => v.format === "long");
        const gShorts = group.videos.filter((v) => v.format === "short");

        block.innerHTML = `
          <div class="related-group-head">
            <h3 class="related-group-title">
              ${escapeHtml(group.name)}
              <span class="related-group-reason">· ${escapeHtml(group.reason)}</span>
            </h3>
            <span class="section-count">${group.videos.length}</span>
          </div>
        `;

        if (gLongs.length > 0) {
          const grid = document.createElement("div");
          grid.className = "video-grid long-grid";
          gLongs.forEach((v) => grid.appendChild(createVideoCard(v, group.videos, { showMatch: false })));
          block.appendChild(grid);
        }

        if (gShorts.length > 0) {
          const sGrid = document.createElement("div");
          sGrid.className = "video-grid short-grid";
          if (gLongs.length > 0) sGrid.style.marginTop = "14px";
          gShorts.forEach((v) => sGrid.appendChild(createVideoCard(v, group.videos, { showMatch: false })));
          block.appendChild(sGrid);
        }

        el.relatedGroupsContainer.appendChild(block);
      }
    }

    // Empty State (e.g., arbitrary keyword without API key, or empty Saved list)
    const nothingToShow = !isCleanHome && !showExact && !showRelatedSection;
    el.emptyState.hidden = !nothingToShow;
    if (nothingToShow) {
      renderEmptyState();
    }
  }

  function renderEmptyState() {
    el.emptyActions.innerHTML = "";

    if (state.view === "saved") {
      if (state.savedTab === "offline") {
        el.emptyTitle.textContent = "Offline Vault is empty";
        el.emptyDesc.textContent = "Add your own .mp4 / .mp3 / .m4a study files here to play 100% offline with true screen-off background audio, lock-screen controls, and fullscreen rotate.";
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "primary-btn";
        btn.textContent = "+ Add Local Video / Audio";
        btn.addEventListener("click", () => el.offlineFileInput.click());
        el.emptyActions.appendChild(btn);
        return;
      }
      el.emptyTitle.textContent = "Your saved list is empty";
      el.emptyDesc.textContent = "Click the bookmark icon on any video card, or paste a YouTube URL to save videos here.";
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "primary-btn";
      btn.textContent = "Add YouTube URL";
      btn.addEventListener("click", () => openAddUrlModal());
      el.emptyActions.appendChild(btn);
      return;
    }

    const qEnc = encodeURIComponent(state.query);
    el.emptyTitle.textContent = state.usingLiveApi
      ? `No strict matches found for "${state.query}"`
      : `Search "${state.query}" across all of YouTube`;

    el.emptyDesc.textContent = state.usingLiveApi
      ? "Strict Focus filtered out loosely related videos. Try lowering the strictness slider or switching Related Categories ON."
      : "This topic isn't inside the offline starter library yet. Connect your free YouTube Data API v3 key for live in-app results, or launch a pre-filtered YouTube search / paste a video URL directly.";

    if (!state.usingLiveApi) {
      const apiBtn = document.createElement("button");
      apiBtn.type = "button";
      apiBtn.className = "primary-btn";
      apiBtn.textContent = "Connect Free YouTube API Key";
      apiBtn.addEventListener("click", openSettingsModal);
      el.emptyActions.appendChild(apiBtn);

      const ytLongLink = document.createElement("a");
      ytLongLink.className = "secondary-btn";
      ytLongLink.href = `https://www.youtube.com/results?search_query=${encodeURIComponent(`"${state.query}"`)}${state.format === "short" ? "&sp=EgIYAQ%253D%253D" : ""}`;
      ytLongLink.target = "_blank";
      ytLongLink.rel = "noopener noreferrer";
      ytLongLink.textContent = `Open Exact YouTube Search ↗`;
      el.emptyActions.appendChild(ytLongLink);

      const pasteBtn = document.createElement("button");
      pasteBtn.type = "button";
      pasteBtn.className = "ghost-btn";
      pasteBtn.textContent = "Paste Video URL to Play Here";
      pasteBtn.addEventListener("click", openAddUrlModal);
      el.emptyActions.appendChild(pasteBtn);
    } else {
      const relaxBtn = document.createElement("button");
      relaxBtn.type = "button";
      relaxBtn.className = "secondary-btn";
      relaxBtn.textContent = "Turn Off Strict Focus";
      relaxBtn.addEventListener("click", () => {
        state.strictMode = false;
        render();
      });
      el.emptyActions.appendChild(relaxBtn);
    }
  }

  // Bookmarks & History
  function toggleBookmark(video) {
    const idx = state.bookmarks.findIndex((b) => b.id === video.id);
    if (idx >= 0) {
      state.bookmarks.splice(idx, 1);
      toast("Removed from Saved");
    } else {
      state.bookmarks.unshift(video);
      toast("Saved to Focus Library");
    }
    saveJson(STORAGE_KEYS.bookmarks, state.bookmarks);
    if (state.activeVideo && state.activeVideo.id === video.id) {
      syncPlayerSaveBtn(video.id);
    }
    render();
  }

  function recordHistory(video) {
    state.history = [video, ...state.history.filter((v) => v.id !== video.id)].slice(0, 40);
    saveJson(STORAGE_KEYS.history, state.history);
  }

  // === IndexedDB Offline Vault (Local User-Owned Video & Audio) ===
  const VAULT_DB_NAME = "focustube_offline_vault_v1";
  const VAULT_STORE = "media";

  function formatBytes(bytes) {
    if (!bytes || bytes <= 0) return "0 MB";
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(0)} KB`;
    if (bytes < 1024 * 1024 * 1024) return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
    return `${(bytes / (1024 * 1024 * 1024)).toFixed(2)} GB`;
  }

  function openVaultDb() {
    return new Promise((resolve, reject) => {
      if (!window.indexedDB) return reject(new Error("IndexedDB unavailable"));
      const req = indexedDB.open(VAULT_DB_NAME, 1);
      req.onupgradeneeded = () => {
        const db = req.result;
        if (!db.objectStoreNames.contains(VAULT_STORE)) {
          db.createObjectStore(VAULT_STORE, { keyPath: "id" });
        }
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    });
  }

  async function loadOfflineVaultMeta() {
    try {
      const db = await openVaultDb();
      const items = await new Promise((resolve, reject) => {
        const tx = db.transaction(VAULT_STORE, "readonly");
        const req = tx.objectStore(VAULT_STORE).getAll();
        req.onsuccess = () => resolve(req.result || []);
        req.onerror = () => reject(req.error);
      });
      state.offlineItems = items
        .sort((a, b) => (b.addedAt || 0) - (a.addedAt || 0))
        .map((rec) => ({
          id: rec.id,
          title: rec.title,
          channel: "Offline Vault",
          format: rec.format || "long",
          mediaType: rec.mediaType || "video",
          mimeType: rec.mimeType || "video/mp4",
          fileName: rec.fileName || rec.title,
          sizeBytes: rec.sizeBytes || 0,
          sizeLabel: formatBytes(rec.sizeBytes || 0),
          durationSec: rec.durationSec || 0,
          durationLabel: rec.mediaType === "audio" ? "Audio" : "Offline",
          category: "Offline Vault",
          lang: "hi",
          isOfflineLocal: true,
          description: "Stored locally inside your browser Offline Vault. Supports 100% offline playback, true screen-off background audio, and direct download export."
        }));
      const totalBytes = state.offlineItems.reduce((sum, x) => sum + (x.sizeBytes || 0), 0);
      if (el.offlineStorageInfo) {
        el.offlineStorageInfo.textContent = state.offlineItems.length
          ? `${state.offlineItems.length} file(s) stored offline (${formatBytes(totalBytes)}). Plays with screen off & works offline.`
          : "Store your own .mp4 / .mp3 files for offline viewing, true screen-off background audio & downloads.";
      }
      updateHeaderStatus();
      if (state.view === "saved" && state.savedTab === "offline") render();
    } catch {
      state.offlineItems = [];
    }
  }

  async function saveOfflineFiles(fileList) {
    const files = [...(fileList || [])];
    if (!files.length) return;
    try {
      const db = await openVaultDb();
      for (const file of files) {
        const isAudio = (file.type || "").startsWith("audio/") || /\.(mp3|m4a|wav|ogg|aac)$/i.test(file.name);
        const rec = {
          id: `local_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`,
          title: file.name.replace(/\.[^.]+$/, ""),
          fileName: file.name,
          mimeType: file.type || (isAudio ? "audio/mpeg" : "video/mp4"),
          mediaType: isAudio ? "audio" : "video",
          format: "long",
          sizeBytes: file.size || 0,
          addedAt: Date.now(),
          blob: file
        };
        await new Promise((resolve, reject) => {
          const tx = db.transaction(VAULT_STORE, "readwrite");
          tx.objectStore(VAULT_STORE).put(rec);
          tx.oncomplete = () => resolve();
          tx.onerror = () => reject(tx.error);
        });
      }
      await loadOfflineVaultMeta();
      state.view = "saved";
      state.savedTab = "offline";
      render();
      toast(`${files.length} file(s) added to Offline Vault`);
    } catch {
      toast("Could not save file (storage quota or browser limit)");
    }
  }

  async function getOfflineBlobRecord(id) {
    const db = await openVaultDb();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(VAULT_STORE, "readonly");
      const req = tx.objectStore(VAULT_STORE).get(id);
      req.onsuccess = () => resolve(req.result || null);
      req.onerror = () => reject(req.error);
    });
  }

  async function deleteOfflineFile(id) {
    try {
      const db = await openVaultDb();
      await new Promise((resolve, reject) => {
        const tx = db.transaction(VAULT_STORE, "readwrite");
        tx.objectStore(VAULT_STORE).delete(id);
        tx.oncomplete = () => resolve();
        tx.onerror = () => reject(tx.error);
      });
      await loadOfflineVaultMeta();
      toast("Removed from Offline Vault");
    } catch {
      toast("Could not remove file");
    }
  }

  async function downloadOfflineFile(video) {
    try {
      const rec = await getOfflineBlobRecord(video.id);
      if (!rec || !rec.blob) {
        toast("File data not found");
        return;
      }
      const url = URL.createObjectURL(rec.blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = rec.fileName || `${video.title}.mp4`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 4000);
      toast("Download started");
    } catch {
      toast("Could not export file");
    }
  }

  // === Fullscreen + Landscape Auto-Rotate Helpers ===
  function isTouchOrMobile() {
    return window.matchMedia("(max-width: 900px)").matches || "ontouchstart" in window || navigator.maxTouchPoints > 0;
  }

  async function enterFullscreenRotate(format = "long") {
    const target = el.stageShell;
    if (!target) return;
    try {
      if (!document.fullscreenElement && !document.webkitFullscreenElement) {
        if (target.requestFullscreen) {
          await target.requestFullscreen();
        } else if (target.webkitRequestFullscreen) {
          target.webkitRequestFullscreen();
        }
      }
      if (screen.orientation && screen.orientation.lock) {
        const want = format === "short" ? "portrait" : "landscape";
        await screen.orientation.lock(want).catch(() => {});
      }
    } catch {
      // Browser may block programmatic fullscreen/rotation without direct user tap
    }
  }

  async function exitFullscreenUnlock() {
    try {
      if (screen.orientation && screen.orientation.unlock) {
        screen.orientation.unlock();
      }
      if (document.fullscreenElement && document.exitFullscreen) {
        await document.exitFullscreen();
      } else if (document.webkitFullscreenElement && document.webkitExitFullscreen) {
        document.webkitExitFullscreen();
      }
    } catch {
      // ignore
    }
  }

  // === Pure-Black 0-Word Pocket Lock (4-Tap Unlock) & MediaSession ===
  function notifyAndroidAudioKeepAlive(active, title, pocketDim) {
    if (window.FocusTubeAndroid && typeof window.FocusTubeAndroid.setAudioKeepAlive === "function") {
      try {
        window.FocusTubeAndroid.setAudioKeepAlive(Boolean(active), String(title || "FocusTube Audio"), Boolean(pocketDim));
      } catch {
        // ignore
      }
    }
  }

  function resetUnlockTaps() {
    state.unlockTapCount = 0;
    if (state.unlockTapTimer) {
      clearTimeout(state.unlockTapTimer);
      state.unlockTapTimer = null;
    }
  }

  function clearAutoLockTimer() {
    if (state.autoLockTimer) {
      clearTimeout(state.autoLockTimer);
      state.autoLockTimer = null;
    }
  }

  function scheduleAutoLock() {
    clearAutoLockTimer();
    if (!state.activeVideo || state.audioFocusActive || !state.autoLockSec || state.autoLockSec <= 0) {
      return;
    }
    state.autoLockTimer = setTimeout(() => {
      if (state.activeVideo && !state.audioFocusActive && !el.playerModal.hidden) {
        setAudioFocusMode(true);
      }
    }, state.autoLockSec * 1000);
  }

  function setAudioFocusMode(active) {
    state.audioFocusActive = Boolean(active);
    resetUnlockTaps();
    if (state.audioFocusActive) {
      clearAutoLockTimer();
    } else {
      scheduleAutoLock();
    }

    el.playerAudioModeBtn.setAttribute("aria-pressed", String(state.audioFocusActive));
    el.playerAudioModeBtn.classList.toggle("active", state.audioFocusActive);
    el.stageShell.classList.toggle("audio-active", state.audioFocusActive);
    document.body.classList.toggle("pocket-blackout", state.audioFocusActive);
    el.audioFocusCurtain.hidden = !state.audioFocusActive;
    // Enforce zero text inside the blackout curtain
    el.audioFocusCurtain.textContent = "";

    if (state.audioFocusActive && state.activeVideo) {
      if (state.activeVideo.isOfflineLocal) {
        notifyAndroidAudioKeepAlive(true, state.activeVideo.title, true);
      } else {
        notifyAndroidAudioKeepAlive(true, state.activeVideo.title, true);
      }
    } else {
      const keepOfflineOnly = Boolean(state.activeVideo && state.activeVideo.isOfflineLocal);
      notifyAndroidAudioKeepAlive(keepOfflineOnly, state.activeVideo ? state.activeVideo.title : "", false);
    }
  }

  window.__ftUnlockPocket = () => {
    if (state.audioFocusActive) {
      setAudioFocusMode(false);
    }
  };

  function updateMediaSession(video) {
    if (!("mediaSession" in navigator) || !video) return;
    try {
      const artUrl = video.isOfflineLocal
        ? "./icons/icon-512.png"
        : (video.thumbUrl || `https://i.ytimg.com/vi/${video.id}/hqdefault.jpg`);
      navigator.mediaSession.metadata = new MediaMetadata({
        title: video.title,
        artist: video.channel || "FocusTube",
        album: video.category || "FocusTube",
        artwork: [{ src: artUrl, sizes: "512x512", type: video.isOfflineLocal ? "image/png" : "image/jpeg" }]
      });
    } catch {
      // ignore unsupported artwork/metadata
    }
  }

  // === Offline & Download Options Modal ===
  function openOfflineOptionsModal() {
    const v = state.activeVideo;
    if (!v) return;
    el.offlineModalBody.innerHTML = "";

    if (v.isOfflineLocal) {
      el.offlineModalTitle.textContent = "Export / Manage Offline File";
      el.offlineModalSub.textContent = v.fileName || v.title;
      const card = document.createElement("div");
      card.className = "offline-option-card";
      card.innerHTML = `
        <div class="offline-option-head">
          <span>Download Copy to Phone</span>
          <span class="offline-tag">${escapeHtml(v.sizeLabel || "Local")}</span>
        </div>
        <p class="offline-option-desc">Save this file directly back into your phone's Downloads folder anytime.</p>
      `;
      const dlBtn = document.createElement("button");
      dlBtn.type = "button";
      dlBtn.className = "primary-btn sm";
      dlBtn.textContent = "Download File Now";
      dlBtn.addEventListener("click", () => {
        downloadOfflineFile(v);
        el.offlineOptionsModal.hidden = true;
      });
      card.appendChild(dlBtn);
      el.offlineModalBody.appendChild(card);
    } else {
      const ytUrl = v.format === "short"
        ? `https://www.youtube.com/shorts/${v.id}`
        : `https://www.youtube.com/watch?v=${v.id}`;
      el.offlineModalTitle.textContent = "Download & Offline Options";
      el.offlineModalSub.textContent = "YouTube Terms-compliant official options & Offline Vault.";

      const c1 = document.createElement("div");
      c1.className = "offline-option-card";
      c1.innerHTML = `
        <div class="offline-option-head">
          <span>Official YouTube App Download</span>
          <span class="offline-tag">Official</span>
        </div>
        <p class="offline-option-desc">YouTube browser web players ko direct MP4 download karne ki permission nahi deta. Official YouTube app mein video khol kar wahan se <strong>Download</strong> button dabayein (India mein kaafi educational videos free offline save hote hain).</p>
        <a href="${escapeHtml(ytUrl)}" target="_blank" rel="noopener noreferrer" class="primary-btn sm">Open in YouTube App to Download ↗</a>
      `;
      el.offlineModalBody.appendChild(c1);

      const c2 = document.createElement("div");
      c2.className = "offline-option-card";
      c2.innerHTML = `
        <div class="offline-option-head">
          <span>Save to FocusTube Bookmark + Notes</span>
          <span class="offline-tag">Instant</span>
        </div>
        <p class="offline-option-desc">Video ka link, title aur aapke study notes phone par offline cached rehte hain.</p>
      `;
      const bmBtn = document.createElement("button");
      bmBtn.type = "button";
      bmBtn.className = "secondary-btn sm";
      bmBtn.textContent = isBookmarked(v.id) ? "Already Saved in Library" : "Save Bookmark for Later";
      bmBtn.addEventListener("click", () => {
        if (!isBookmarked(v.id)) toggleBookmark(v);
        el.offlineOptionsModal.hidden = true;
      });
      c2.appendChild(bmBtn);
      el.offlineModalBody.appendChild(c2);

      const c3 = document.createElement("div");
      c3.className = "offline-option-card";
      c3.innerHTML = `
        <div class="offline-option-head">
          <span>Add Your Own Video / Audio File</span>
          <span class="offline-tag warn">True Screen-Off</span>
        </div>
        <p class="offline-option-desc">Apni koi bhi downloaded <strong>.mp4 / .mp3 / .m4a</strong> file FocusTube Offline Vault mein daalein — 100% bina internet aur <strong>mobile screen off karke audio</strong> chalegi!</p>
      `;
      const addFileBtn = document.createElement("button");
      addFileBtn.type = "button";
      addFileBtn.className = "secondary-btn sm";
      addFileBtn.textContent = "+ Choose File from Phone";
      addFileBtn.addEventListener("click", () => {
        el.offlineOptionsModal.hidden = true;
        el.offlineFileInput.click();
      });
      c3.appendChild(addFileBtn);
      el.offlineModalBody.appendChild(c3);
    }

    el.offlineOptionsModal.hidden = false;
  }

  function closeOfflineOptionsModal() {
    el.offlineOptionsModal.hidden = true;
  }

  // === Touch Video Zoom In / Zoom Out (0.5x - 3.0x) ===
  function clampZoomPan() {
    if (!el.stageShell) return;
    if (state.zoomScale <= 1) {
      state.zoomPanX = 0;
      state.zoomPanY = 0;
      return;
    }
    const w = el.stageShell.clientWidth || 320;
    const h = el.stageShell.clientHeight || 180;
    const maxX = ((state.zoomScale - 1) * w) / 2;
    const maxY = ((state.zoomScale - 1) * h) / 2;
    state.zoomPanX = Math.max(-maxX, Math.min(maxX, state.zoomPanX));
    state.zoomPanY = Math.max(-maxY, Math.min(maxY, state.zoomPanY));
  }

  function applyStageZoom(gesturing = false) {
    if (!el.iframeStage) return;
    clampZoomPan();
    el.iframeStage.classList.toggle("is-gesturing", gesturing);
    el.iframeStage.style.transform =
      state.zoomScale === 1 && state.zoomPanX === 0 && state.zoomPanY === 0
        ? ""
        : `translate3d(${state.zoomPanX.toFixed(1)}px, ${state.zoomPanY.toFixed(1)}px, 0) scale(${state.zoomScale.toFixed(3)})`;

    const pct = `${Math.round(state.zoomScale * 100)}%`;
    if (el.zoomResetBtn) el.zoomResetBtn.textContent = pct;
    if (el.playerZoomLabel) {
      el.playerZoomLabel.textContent = state.zoomScale === 1 ? "Zoom" : pct;
    }
    if (el.fsZoomLabel) {
      el.fsZoomLabel.textContent = state.zoomScale === 1 ? "Zoom" : pct;
    }
    if (el.stageZoomHud) {
      el.stageZoomHud.hidden = !state.zoomTouchMode;
    }
  }

  function setStageZoom(nextScale, gesturing = false) {
    const clamped = Math.max(0.5, Math.min(3.0, Number(nextScale) || 1));
    state.zoomScale = Math.abs(clamped - 1) < 0.03 ? 1 : clamped;
    applyStageZoom(gesturing);
  }

  function setZoomTouchMode(active) {
    state.zoomTouchMode = Boolean(active);
    if (el.stageZoomPad) el.stageZoomPad.hidden = !state.zoomTouchMode;
    if (el.stageZoomHud) el.stageZoomHud.hidden = !state.zoomTouchMode;
    if (el.playerZoomBtn) {
      el.playerZoomBtn.classList.toggle("active", state.zoomTouchMode);
      el.playerZoomBtn.setAttribute("aria-pressed", String(state.zoomTouchMode));
    }
    if (el.fsZoomBtn) {
      el.fsZoomBtn.classList.toggle("active", state.zoomTouchMode);
      el.fsZoomBtn.setAttribute("aria-pressed", String(state.zoomTouchMode));
    }
    applyStageZoom(false);
  }

  function resetStageZoom() {
    state.zoomScale = 1;
    state.zoomPanX = 0;
    state.zoomPanY = 0;
    setZoomTouchMode(false);
  }

  function bindStageZoomGestures() {
    if (!el.stageZoomPad) return;
    let pinchStartDist = 0;
    let pinchStartScale = 1;
    let dragStartX = 0;
    let dragStartY = 0;
    let panStartX = 0;
    let panStartY = 0;
    let isDragging = false;
    let lastTapTime = 0;

    const getTouchDist = (t1, t2) => Math.hypot(t2.clientX - t1.clientX, t2.clientY - t1.clientY);

    el.stageZoomPad.addEventListener("touchstart", (e) => {
      if (e.touches.length === 2) {
        isDragging = false;
        pinchStartDist = getTouchDist(e.touches[0], e.touches[1]);
        pinchStartScale = state.zoomScale;
      } else if (e.touches.length === 1) {
        const now = Date.now();
        if (now - lastTapTime < 280) {
          lastTapTime = 0;
          if (state.zoomScale > 1.05) {
            state.zoomPanX = 0;
            state.zoomPanY = 0;
            setStageZoom(1, false);
          } else {
            setStageZoom(1.8, false);
          }
          return;
        }
        lastTapTime = now;
        isDragging = true;
        dragStartX = e.touches[0].clientX;
        dragStartY = e.touches[0].clientY;
        panStartX = state.zoomPanX;
        panStartY = state.zoomPanY;
      }
    }, { passive: true });

    el.stageZoomPad.addEventListener("touchmove", (e) => {
      if (e.touches.length === 2 && pinchStartDist > 0) {
        e.preventDefault();
        const dist = getTouchDist(e.touches[0], e.touches[1]);
        setStageZoom(pinchStartScale * (dist / pinchStartDist), true);
      } else if (e.touches.length === 1 && isDragging && state.zoomScale > 1) {
        e.preventDefault();
        state.zoomPanX = panStartX + (e.touches[0].clientX - dragStartX);
        state.zoomPanY = panStartY + (e.touches[0].clientY - dragStartY);
        applyStageZoom(true);
      }
    }, { passive: false });

    const endTouch = (e) => {
      if (e.touches.length < 2) pinchStartDist = 0;
      if (e.touches.length === 0) {
        isDragging = false;
        applyStageZoom(false);
      }
    };
    el.stageZoomPad.addEventListener("touchend", endTouch, { passive: true });
    el.stageZoomPad.addEventListener("touchcancel", endTouch, { passive: true });

    // Mouse drag + wheel zoom support on desktop
    el.stageZoomPad.addEventListener("mousedown", (e) => {
      isDragging = true;
      dragStartX = e.clientX;
      dragStartY = e.clientY;
      panStartX = state.zoomPanX;
      panStartY = state.zoomPanY;
    });
    window.addEventListener("mousemove", (e) => {
      if (!isDragging || !state.zoomTouchMode || state.zoomScale <= 1) return;
      state.zoomPanX = panStartX + (e.clientX - dragStartX);
      state.zoomPanY = panStartY + (e.clientY - dragStartY);
      applyStageZoom(true);
    });
    window.addEventListener("mouseup", () => {
      if (!isDragging) return;
      isDragging = false;
      applyStageZoom(false);
    });
    el.stageZoomPad.addEventListener("wheel", (e) => {
      e.preventDefault();
      const delta = e.deltaY < 0 ? 0.15 : -0.15;
      setStageZoom(state.zoomScale + delta, false);
    }, { passive: false });
  }

  // === Resume Playback & Playback Speed (0.1x - 16x) ===
  function getVideoProgress(videoId) {
    const rec = state.progressMap && state.progressMap[videoId];
    if (!rec || !Number.isFinite(rec.time) || rec.time < 5) return 0;
    if (rec.duration > 0 && rec.time >= rec.duration * 0.95) return 0;
    return Math.floor(rec.time);
  }

  function saveVideoProgress(videoId, timeSec, durationSec = 0) {
    if (!videoId || !Number.isFinite(timeSec) || timeSec < 0) return;
    if (durationSec > 0 && timeSec >= durationSec * 0.95) {
      if (state.progressMap[videoId]) {
        delete state.progressMap[videoId];
        saveJson(STORAGE_KEYS.progress, state.progressMap);
      }
      return;
    }
    if (timeSec < 5) return;
    state.progressMap[videoId] = {
      time: Math.floor(timeSec),
      duration: Math.floor(durationSec || 0),
      updatedAt: Date.now()
    };
    // Keep most recent 120 video positions
    const keys = Object.keys(state.progressMap);
    if (keys.length > 120) {
      keys.sort((a, b) => (state.progressMap[a].updatedAt || 0) - (state.progressMap[b].updatedAt || 0));
      for (const k of keys.slice(0, keys.length - 120)) {
        delete state.progressMap[k];
      }
    }
    saveJson(STORAGE_KEYS.progress, state.progressMap);
  }

  function postToYtPlayer(func, args = []) {
    if (!el.iframeStage) return;
    const iframe = el.iframeStage.querySelector("iframe");
    if (!iframe || !iframe.contentWindow) return;
    try {
      iframe.contentWindow.postMessage(JSON.stringify({ event: "command", func, args }), "*");
    } catch {
      // ignore
    }
  }

  function stopYtProgressPoll() {
    if (state.ytPollTimer) {
      clearInterval(state.ytPollTimer);
      state.ytPollTimer = null;
    }
  }

  function applyPlaybackSpeed(rate, { showNotice = false } = {}) {
    const clean = Math.max(0.1, Math.min(16, Number(rate) || 1));
    state.playbackSpeed = clean;
    localStorage.setItem(STORAGE_KEYS.playbackSpeed, String(clean));
    if (el.playerSpeedSelect) {
      el.playerSpeedSelect.value = String(clean);
    }

    const mediaEl = el.iframeStage && el.iframeStage.querySelector("video, audio");
    if (mediaEl) {
      try {
        mediaEl.playbackRate = clean;
        if (showNotice) toast(`Speed: ${clean}x`);
      } catch {
        // ignore
      }
      return;
    }

    // YouTube IFrame API supports 0.25x - 2x
    postToYtPlayer("setPlaybackRate", [clean]);
    if (showNotice) {
      if (clean < 0.25 || clean > 2) {
        toast(`YouTube 0.25x–2x support karta hai (Offline Vault mein ${clean}x full chalta hai)`);
      } else {
        toast(`Speed: ${clean}x`);
      }
    }
  }

  function setupYouTubeBridge() {
    window.addEventListener("message", (event) => {
      if (!state.activeVideo || state.activeVideo.isOfflineLocal) return;
      if (typeof event.origin === "string" && !event.origin.includes("youtube")) return;
      let data = event.data;
      if (typeof data === "string") {
        try {
          data = JSON.parse(data);
        } catch {
          return;
        }
      }
      if (!data || typeof data !== "object") return;

      if (data.event === "onReady") {
        if (state.pendingSeekSec >= 5) {
          postToYtPlayer("seekTo", [state.pendingSeekSec, true]);
          state.pendingSeekSec = 0;
        }
        if (state.playbackSpeed !== 1) {
          postToYtPlayer("setPlaybackRate", [state.playbackSpeed]);
        }
        return;
      }

      if (data.event === "infoDelivery" && data.info) {
        const info = data.info;
        if (typeof info.currentTime === "number") {
          const dur = typeof info.duration === "number" ? info.duration : (state.activeVideo.durationSec || 0);
          saveVideoProgress(state.activeVideo.id, info.currentTime, dur);
        }
        if (info.playerState === 0 && state.activeVideo) {
          // Ended
          saveVideoProgress(state.activeVideo.id, 999999, 999999);
        }
      }
    });
  }

  // Focus Theater Player Modal
  async function openPlayer(video, queuePool = [], { userGesture = false } = {}) {
    stopYtProgressPoll();
    if (state.activeObjectUrl) {
      URL.revokeObjectURL(state.activeObjectUrl);
      state.activeObjectUrl = null;
    }

    state.activeVideo = video;
    state.currentQueue = queuePool.filter((v) => v.id !== video.id).slice(0, 10);
    setAudioFocusMode(false);
    resetStageZoom();
    if (!video.isOfflineLocal) recordHistory(video);
    updateMediaSession(video);

    const savedResumeSec = getVideoProgress(video.id);
    state.pendingSeekSec = savedResumeSec;

    el.playerFormatBadge.textContent = video.isOfflineLocal
      ? (video.mediaType === "audio" ? "Offline Audio" : "Offline Video")
      : (video.format === "short" ? "Short Video" : "Long Video");
    el.playerCategoryBadge.textContent = video.category || "Focus";
    if (!video.isOfflineLocal && video._score) {
      el.playerMatchBadge.hidden = false;
      el.playerMatchBadge.textContent = `${video._score}% match`;
    } else {
      el.playerMatchBadge.hidden = true;
    }

    el.playerTitle.textContent = video.title;
    el.playerChannel.textContent = video.channel;
    el.playerDuration.textContent = video.durationLabel || (video.format === "short" ? "Short" : "Long");
    el.playerLang.textContent = video.isOfflineLocal ? (video.sizeLabel || "Local File") : (video.lang === "hi" ? "Hindi / Hinglish" : "English");
    el.playerDescription.textContent = video.description || "";
    el.playerExternalLink.hidden = Boolean(video.isOfflineLocal);
    el.playerSaveBtn.hidden = Boolean(video.isOfflineLocal);
    el.playerExternalLink.href = video.format === "short"
      ? `https://www.youtube.com/shorts/${video.id}`
      : `https://www.youtube.com/watch?v=${video.id}`;

    el.iframeStage.classList.toggle("is-short", video.format === "short");
    el.iframeStage.classList.toggle("is-audio-only", Boolean(video.isOfflineLocal && video.mediaType === "audio"));

    if (video.isOfflineLocal) {
      notifyAndroidAudioKeepAlive(true, video.title, false);
      try {
        const rec = await getOfflineBlobRecord(video.id);
        if (!rec || !rec.blob) throw new Error("Missing offline file");
        const url = URL.createObjectURL(rec.blob);
        state.activeObjectUrl = url;
        if (video.mediaType === "audio") {
          el.iframeStage.innerHTML = `
            <div style="text-align:center;color:#f3f5f8;">
              <div style="font-size:15px;font-weight:700;margin-bottom:4px;">${escapeHtml(video.title)}</div>
              <div style="font-size:12px;color:#94a3b8;">Supports true screen-off background audio</div>
            </div>
            <audio controls autoplay playsinline src="${url}"></audio>
          `;
        } else {
          el.iframeStage.innerHTML = `<video controls autoplay playsinline src="${url}"></video>`;
        }
        const mediaEl = el.iframeStage.querySelector("video, audio");
        if (mediaEl) {
          mediaEl.addEventListener("loadedmetadata", () => {
            if (savedResumeSec >= 5 && (!mediaEl.duration || savedResumeSec < mediaEl.duration * 0.95)) {
              mediaEl.currentTime = savedResumeSec;
            }
            if (state.playbackSpeed !== 1) {
              try { mediaEl.playbackRate = state.playbackSpeed; } catch {}
            }
          });
          let lastSavedAt = 0;
          mediaEl.addEventListener("timeupdate", () => {
            const now = Date.now();
            if (now - lastSavedAt >= 1500) {
              lastSavedAt = now;
              saveVideoProgress(video.id, mediaEl.currentTime, mediaEl.duration || 0);
            }
          });
          mediaEl.addEventListener("pause", () => {
            saveVideoProgress(video.id, mediaEl.currentTime, mediaEl.duration || 0);
          });
          mediaEl.addEventListener("ended", () => {
            saveVideoProgress(video.id, mediaEl.duration || 999999, mediaEl.duration || 999999);
          });
        }
      } catch {
        el.iframeStage.innerHTML = `<div style="padding:24px;color:#fff;font-size:13px;">Could not load offline file.</div>`;
      }
    } else {
      // Clean distraction-free YouTube Privacy-Enhanced embed (rel=0 keeps suggestions strictly on same channel)
      const originParam = location.origin && location.origin.startsWith("http")
        ? `&origin=${encodeURIComponent(location.origin)}`
        : "";
      const startParam = savedResumeSec >= 5 ? `&start=${savedResumeSec}` : "";
      const embedSrc = `https://www.youtube-nocookie.com/embed/${video.id}?rel=0&modestbranding=1&iv_load_policy=3&playsinline=1&enablejsapi=1&autoplay=1${startParam}${originParam}`;
      el.iframeStage.innerHTML = `<iframe src="${embedSrc}" title="${escapeHtml(video.title)}" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share; fullscreen" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe>`;
      const iframe = el.iframeStage.querySelector("iframe");
      if (iframe) {
        iframe.addEventListener("load", () => {
          try {
            iframe.contentWindow.postMessage(JSON.stringify({ event: "listening", id: 1, channel: "widget" }), "*");
          } catch {
            // ignore
          }
        });
      }
      state.ytPollTimer = setInterval(() => {
        if (!state.activeVideo || state.activeVideo.isOfflineLocal) {
          stopYtProgressPoll();
          return;
        }
        try {
          const ifr = el.iframeStage && el.iframeStage.querySelector("iframe");
          if (ifr && ifr.contentWindow) {
            ifr.contentWindow.postMessage(JSON.stringify({ event: "listening", id: 1, channel: "widget" }), "*");
          }
        } catch {
          // ignore
        }
      }, 2000);
    }

    if (el.playerSpeedSelect) {
      el.playerSpeedSelect.value = String(state.playbackSpeed || 1);
    }
    if (savedResumeSec >= 5) {
      toast(`Resuming from ${formatDuration(savedResumeSec)}`);
    }

    syncPlayerSaveBtn(video.id);

    // Load saved personal notes
    el.videoNotesInput.value = state.notes[video.id] || "";
    el.notesSavedStatus.textContent = state.notes[video.id] ? "Notes loaded" : "Saved locally";

    // Render same-topic queue (zero junk recommendations!)
    el.queueCount.textContent = String(state.currentQueue.length);
    el.playerQueueList.innerHTML = "";
    if (!state.currentQueue.length) {
      el.playerQueueList.innerHTML = `<p class="field-help">No other videos in this exact topic queue.</p>`;
    } else {
      for (const qv of state.currentQueue) {
        const item = document.createElement("button");
        item.type = "button";
        item.className = "queue-item";
        const qThumb = qv.isOfflineLocal ? "./icons/icon-192.png" : (qv.thumbUrl || `https://i.ytimg.com/vi/${qv.id}/mqdefault.jpg`);
        item.innerHTML = `
          <img src="${escapeHtml(qThumb)}" alt="" class="queue-thumb" loading="lazy" />
          <div>
            <div class="queue-item-title">${escapeHtml(qv.title)}</div>
            <div class="queue-item-meta">${escapeHtml(qv.channel)} · ${qv.format === "short" ? "Short" : "Long"}</div>
          </div>
        `;
        item.addEventListener("click", () => openPlayer(qv, queuePool, { userGesture: true }));
        el.playerQueueList.appendChild(item);
      }
    }

    el.playerModal.hidden = false;
    document.body.style.overflow = "hidden";
    el.playerAutoLockSelect.value = String(state.autoLockSec);
    scheduleAutoLock();

    // Auto-fullscreen & landscape rotate when playing a video on mobile (user gesture required!)
    if (userGesture && state.autoFullscreen && isTouchOrMobile() && !(video.isOfflineLocal && video.mediaType === "audio")) {
      enterFullscreenRotate(video.format);
    }
  }

  function syncPlayerSaveBtn(videoId) {
    const saved = isBookmarked(videoId);
    el.playerSaveText.textContent = saved ? "Saved" : "Save";
    el.playerSaveBtn.classList.toggle("active", saved);
  }

  function closePlayer() {
    stopYtProgressPoll();
    clearAutoLockTimer();
    exitFullscreenUnlock();
    state.activeVideo = null;
    setAudioFocusMode(false);
    resetStageZoom();
    notifyAndroidAudioKeepAlive(false, "", false);
    el.playerModal.hidden = true;
    el.iframeStage.innerHTML = ""; // stop playback cleanly
    if (state.activeObjectUrl) {
      URL.revokeObjectURL(state.activeObjectUrl);
      state.activeObjectUrl = null;
    }
    document.body.style.overflow = "";
    render();
  }

  // Settings Modal
  function openSettingsModal() {
    el.apiKeyInput.value = state.apiKey;
    el.apiKeyInput.type = "password";
    el.toggleApiKeyVisBtn.textContent = "Show";
    el.strictnessRange.value = String(state.strictness);
    el.strictnessValue.textContent = `${state.strictness}%`;
    el.blockedWordsInput.value = state.blockedWords.join(", ");
    el.autoFullscreenCheck.checked = state.autoFullscreen;
    el.autoLockSelect.value = String(state.autoLockSec);
    el.settingsModal.hidden = false;
  }

  function closeSettingsModal() {
    el.settingsModal.hidden = true;
  }

  // Add Custom URL Modal
  function openAddUrlModal() {
    el.customUrlInput.value = "";
    el.customTitleInput.value = "";
    el.customTopicInput.value = state.query || "Custom Study";
    el.customFormatSelect.value = "auto";
    el.addUrlModal.hidden = false;
  }

  function closeAddUrlModal() {
    el.addUrlModal.hidden = true;
  }

  // Live Autocomplete Suggestions (across all YouTube Categories & Topics)
  function updateSearchSuggestions() {
    const q = el.searchInput.value.trim().toLowerCase();
    el.clearSearchBtn.hidden = !q;

    if (!q || extractYouTubeId(q)) {
      el.searchSuggestions.hidden = true;
      return;
    }

    const allTopics = [];
    const seen = new Set();
    for (const cat of YOUTUBE_CATEGORIES) {
      if (!seen.has(cat.name.toLowerCase())) {
        seen.add(cat.name.toLowerCase());
        allTopics.push(cat.name);
      }
      for (const tp of cat.topics) {
        if (!seen.has(tp.toLowerCase())) {
          seen.add(tp.toLowerCase());
          allTopics.push(tp);
        }
      }
    }

    const matches = allTopics.filter((tp) => tp.toLowerCase().includes(q) && tp.toLowerCase() !== q).slice(0, 6);
    if (!matches.length) {
      el.searchSuggestions.hidden = true;
      return;
    }

    el.searchSuggestions.innerHTML = "";
    for (const m of matches) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "suggestion-item";
      btn.innerHTML = `<span>${escapeHtml(m)}</span><span class="suggestion-meta">Focus Search</span>`;
      btn.addEventListener("mousedown", (e) => {
        e.preventDefault();
        executeSearch(m);
      });
      el.searchSuggestions.appendChild(btn);
    }
    el.searchSuggestions.hidden = false;
  }

  // Event Binding
  function bindEvents() {
    el.brandHomeBtn.addEventListener("click", () => {
      resetToHome();
    });

    el.searchForm.addEventListener("submit", (e) => {
      e.preventDefault();
      executeSearch(el.searchInput.value);
    });

    if (el.heroSearchForm) {
      el.heroSearchForm.addEventListener("submit", (e) => {
        e.preventDefault();
        executeSearch(el.heroSearchInput.value);
      });
    }

    if (el.homeOpenDirectoryBtn) {
      el.homeOpenDirectoryBtn.addEventListener("click", () => toggleDirectory());
    }

    if (el.directoryToggleBtn) {
      el.directoryToggleBtn.addEventListener("click", () => toggleDirectory());
    }

    if (el.closeDirectoryBtn) {
      el.closeDirectoryBtn.addEventListener("click", () => toggleDirectory(false));
    }

    if (el.directoryFilterForm) {
      el.directoryFilterForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const val = el.directoryFilterInput.value.trim();
        if (val) executeSearch(val);
      });
    }

    if (el.directoryFilterInput) {
      el.directoryFilterInput.addEventListener("input", () => {
        state.dirFilter = el.directoryFilterInput.value;
        renderDirectoryPanel();
      });
    }

    if (el.clearDirectoryFilterBtn) {
      el.clearDirectoryFilterBtn.addEventListener("click", () => {
        state.dirFilter = "";
        el.directoryFilterInput.value = "";
        renderDirectoryPanel();
        el.directoryFilterInput.focus();
      });
    }

    if (el.loadCategoryVideosBtn) {
      el.loadCategoryVideosBtn.addEventListener("click", () => {
        const activeCat = YOUTUBE_CATEGORIES.find((c) => c.id === state.activeDirCatId) || YOUTUBE_CATEGORIES[0];
        if (activeCat) loadCategoryCollection(activeCat);
      });
    }

    el.searchInput.addEventListener("input", updateSearchSuggestions);
    el.searchInput.addEventListener("blur", () => {
      setTimeout(() => { el.searchSuggestions.hidden = true; }, 140);
    });

    el.clearSearchBtn.addEventListener("click", () => {
      resetToHome();
      el.searchInput.focus();
    });

    // Keyboard shortcut `/` focuses search, `Escape` closes modals
    document.addEventListener("keydown", (e) => {
      if (e.key === "/" && !["INPUT", "TEXTAREA", "SELECT"].includes(document.activeElement.tagName)) {
        e.preventDefault();
        el.searchInput.focus();
      } else if (e.key === "Escape") {
        if (state.audioFocusActive) return; // Require 4 taps to unlock when pocket-locked
        if (!el.offlineOptionsModal.hidden) closeOfflineOptionsModal();
        else if (!el.playerModal.hidden) closePlayer();
        if (!el.settingsModal.hidden) closeSettingsModal();
        if (!el.addUrlModal.hidden) closeAddUrlModal();
      }
    });

    const handleFsChange = () => {
      if (!document.fullscreenElement && !document.webkitFullscreenElement) {
        try {
          if (screen.orientation && screen.orientation.unlock) {
            screen.orientation.unlock();
          }
        } catch {
          // ignore
        }
      }
    };
    document.addEventListener("fullscreenchange", handleFsChange);
    document.addEventListener("webkitfullscreenchange", handleFsChange);

    // Theme & UI Language
    el.themeToggleBtn.addEventListener("click", () => {
      state.theme = state.theme === "dark" ? "light" : "dark";
      applyTheme();
    });

    el.langSwitchBtn.addEventListener("click", () => {
      state.uiLang = state.uiLang === "en" ? "hi" : "en";
      applyUiLang();
      render();
    });

    // Saved Library Navigation
    el.savedNavBtn.addEventListener("click", () => {
      state.view = state.view === "saved" ? "search" : "saved";
      render();
    });

    document.querySelectorAll("[data-saved-tab]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.savedTab = btn.dataset.savedTab;
        render();
      });
    });

    // Format Toggle: All / Long Video / Short Video
    el.formatToggleGroup.querySelectorAll(".seg-btn").forEach((btn) => {
      btn.addEventListener("click", async () => {
        state.format = btn.dataset.format;
        if (state.view === "search" && state.hasSearched && state.usingLiveApi) {
          const matchedCat = YOUTUBE_CATEGORIES.find((c) => c.name === state.query);
          if (matchedCat) await loadCategoryCollection(matchedCat);
          else await fetchLiveSearch();
        } else {
          render();
        }
      });
    });

    // Star Feature: Related Categories Toggle Button
    el.relatedToggleBtn.addEventListener("click", async () => {
      state.showRelated = !state.showRelated;
      state.activeRelatedCat = "all";
      if (state.showRelated && state.hasSearched && state.usingLiveApi && !state.liveRelatedGroups.length) {
        state.isLoading = true;
        renderSkeleton();
        await fetchLiveRelatedGroups();
        state.isLoading = false;
      }
      render();
      if (state.showRelated && !el.relatedResultsSection.hidden) {
        toast("Related Categories shown below");
      }
    });

    el.hideRelatedBtn.addEventListener("click", () => {
      state.showRelated = false;
      state.activeRelatedCat = "all";
      render();
      window.scrollTo({ top: 0, behavior: "smooth" });
    });

    // Strict Focus Mode
    el.strictModeBtn.addEventListener("click", () => {
      state.strictMode = !state.strictMode;
      toast(state.strictMode ? "Strict Focus ON — junk filtered" : "Strict Focus OFF");
      render();
    });

    // Language & Sort Filters
    el.langFilterSelect.addEventListener("change", () => {
      state.langFilter = el.langFilterSelect.value;
      render();
    });

    el.sortSelect.addEventListener("change", () => {
      state.sort = el.sortSelect.value;
      render();
    });

    // Player Modal Events
    el.closePlayerBtn.addEventListener("click", closePlayer);
    el.playerModal.addEventListener("click", (e) => {
      if (state.audioFocusActive) return;
      if (e.target === el.playerModal) closePlayer();
    });
    el.playerModal.addEventListener("pointerdown", () => {
      if (!state.audioFocusActive && state.activeVideo) {
        scheduleAutoLock();
      }
    }, { passive: true });
    el.playerFullscreenBtn.addEventListener("click", () => {
      if (!state.activeVideo) return;
      if (document.fullscreenElement || document.webkitFullscreenElement) {
        exitFullscreenUnlock();
      } else {
        enterFullscreenRotate(state.activeVideo.format);
      }
    });
    if (el.playerZoomBtn) {
      el.playerZoomBtn.addEventListener("click", () => {
        const next = !state.zoomTouchMode;
        setZoomTouchMode(next);
        if (next) toast("Touch Zoom ON — pinch or drag video");
      });
    }
    if (el.fsZoomBtn) {
      el.fsZoomBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        const next = !state.zoomTouchMode;
        setZoomTouchMode(next);
      });
    }
    if (el.zoomOutBtn) {
      el.zoomOutBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        setStageZoom(state.zoomScale - 0.2, false);
      });
    }
    if (el.zoomInBtn) {
      el.zoomInBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        setStageZoom(state.zoomScale + 0.2, false);
      });
    }
    if (el.zoomResetBtn) {
      el.zoomResetBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        state.zoomPanX = 0;
        state.zoomPanY = 0;
        setStageZoom(1, false);
      });
    }
    if (el.zoomDoneBtn) {
      el.zoomDoneBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        setZoomTouchMode(false);
      });
    }
    bindStageZoomGestures();
    el.fsPocketLockBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      setAudioFocusMode(true);
    });
    el.fsExitBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      exitFullscreenUnlock();
    });
    if (el.playerSpeedSelect) {
      el.playerSpeedSelect.addEventListener("change", () => {
        applyPlaybackSpeed(el.playerSpeedSelect.value, { showNotice: true });
      });
    }
    el.playerAudioModeBtn.addEventListener("click", () => {
      setAudioFocusMode(!state.audioFocusActive);
    });
    el.playerAutoLockSelect.addEventListener("change", () => {
      state.autoLockSec = Number(el.playerAutoLockSelect.value || 0);
      localStorage.setItem(STORAGE_KEYS.autoLockSec, String(state.autoLockSec));
      scheduleAutoLock();
      toast(state.autoLockSec > 0 ? `Auto Black Lock: ${state.autoLockSec}s` : "Auto Black Lock: Off");
    });

    // 4-Tap Unlock on pure black curtain (silent on taps 1-3, unlocks on tap 4)
    el.audioFocusCurtain.addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation();
      state.unlockTapCount += 1;
      if (state.unlockTapTimer) clearTimeout(state.unlockTapTimer);
      if (state.unlockTapCount >= 4) {
        resetUnlockTaps();
        setAudioFocusMode(false);
        return;
      }
      state.unlockTapTimer = setTimeout(() => {
        resetUnlockTaps();
      }, 2200);
    });
    el.playerOfflineBtn.addEventListener("click", openOfflineOptionsModal);
    el.closeOfflineModalBtn.addEventListener("click", closeOfflineOptionsModal);
    el.offlineOptionsModal.addEventListener("click", (e) => {
      if (e.target === el.offlineOptionsModal) closeOfflineOptionsModal();
    });
    el.importOfflineFileBtn.addEventListener("click", () => {
      el.offlineFileInput.click();
    });
    el.offlineFileInput.addEventListener("change", async (e) => {
      await saveOfflineFiles(e.target.files);
      el.offlineFileInput.value = "";
    });
    el.playerSaveBtn.addEventListener("click", () => {
      if (state.activeVideo) toggleBookmark(state.activeVideo);
    });
    el.videoNotesInput.addEventListener("input", () => {
      if (!state.activeVideo) return;
      state.notes[state.activeVideo.id] = el.videoNotesInput.value;
      saveJson(STORAGE_KEYS.notes, state.notes);
      el.notesSavedStatus.textContent = "Saved just now";
    });

    // Settings Modal Events
    el.settingsBtn.addEventListener("click", openSettingsModal);
    el.closeSettingsBtn.addEventListener("click", closeSettingsModal);
    el.cancelSettingsBtn.addEventListener("click", closeSettingsModal);
    el.settingsModal.addEventListener("click", (e) => {
      if (e.target === el.settingsModal) closeSettingsModal();
    });
    el.toggleApiKeyVisBtn.addEventListener("click", () => {
      const hidden = el.apiKeyInput.type === "password";
      el.apiKeyInput.type = hidden ? "text" : "password";
      el.toggleApiKeyVisBtn.textContent = hidden ? "Hide" : "Show";
    });
    el.strictnessRange.addEventListener("input", () => {
      el.strictnessValue.textContent = `${el.strictnessRange.value}%`;
    });
    el.clearApiKeyBtn.addEventListener("click", () => {
      el.apiKeyInput.value = "";
      state.apiKey = "";
      localStorage.removeItem(STORAGE_KEYS.apiKey);
      state.usingLiveApi = false;
      toast("API key cleared — using curated library");
      updateHeaderStatus();
      closeSettingsModal();
      render();
    });
    el.saveSettingsBtn.addEventListener("click", async () => {
      state.apiKey = el.apiKeyInput.value.trim();
      state.strictness = Number(el.strictnessRange.value);
      state.autoFullscreen = Boolean(el.autoFullscreenCheck.checked);
      state.autoLockSec = Number(el.autoLockSelect.value || 0);
      if (el.playerAutoLockSelect) el.playerAutoLockSelect.value = String(state.autoLockSec);
      state.blockedWords = el.blockedWordsInput.value
        .split(",")
        .map((w) => w.trim().toLowerCase())
        .filter(Boolean);

      localStorage.setItem(STORAGE_KEYS.apiKey, state.apiKey);
      localStorage.setItem(STORAGE_KEYS.strictness, String(state.strictness));
      localStorage.setItem(STORAGE_KEYS.autoFullscreen, String(state.autoFullscreen));
      localStorage.setItem(STORAGE_KEYS.autoLockSec, String(state.autoLockSec));
      saveJson(STORAGE_KEYS.blockedWords, state.blockedWords);

      updateHeaderStatus();
      closeSettingsModal();
      scheduleAutoLock();
      toast("Settings saved");

      if (state.apiKey.length > 10 && state.view === "search" && state.hasSearched) {
        const matchedCat = YOUTUBE_CATEGORIES.find((c) => c.name === state.query);
        if (matchedCat) await loadCategoryCollection(matchedCat);
        else await fetchLiveSearch();
      } else {
        render();
      }
    });

    // Add Custom URL Modal Events
    el.openAddUrlBtn.addEventListener("click", openAddUrlModal);
    el.closeAddUrlBtn.addEventListener("click", closeAddUrlModal);
    el.cancelAddUrlBtn.addEventListener("click", closeAddUrlModal);
    el.addUrlModal.addEventListener("click", (e) => {
      if (e.target === el.addUrlModal) closeAddUrlModal();
    });
    el.addUrlForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const parsed = extractYouTubeId(el.customUrlInput.value);
      if (!parsed) {
        toast("Please enter a valid YouTube link or 11-char ID");
        return;
      }
      const fmtSel = el.customFormatSelect.value;
      const format = fmtSel === "auto" ? (parsed.isShortUrl ? "short" : "long") : fmtSel;
      const newVideo = {
        id: parsed.id,
        title: el.customTitleInput.value.trim() || `Saved ${format === "short" ? "Short" : "Video"} (${parsed.id})`,
        channel: "Added by You",
        format,
        durationSec: format === "short" ? 55 : 0,
        durationLabel: format === "short" ? "Short" : "Custom",
        category: el.customTopicInput.value.trim() || "Custom Study",
        lang: state.langFilter === "all" ? "hi" : state.langFilter,
        tags: [el.customTopicInput.value.trim().toLowerCase(), "custom"],
        description: "Manually added to your personal FocusTube library."
      };

      state.customVideos = [newVideo, ...state.customVideos.filter((v) => v.id !== newVideo.id)];
      saveJson(STORAGE_KEYS.customVideos, state.customVideos);
      closeAddUrlModal();
      updateHeaderStatus();
      render();
      openPlayer(newVideo, state.customVideos);
      toast("Added & playing distraction-free");
    });
  }

  // Progressive Web App (Installable on Android & iOS)
  function setupPwa() {
    if ("serviceWorker" in navigator && (location.protocol === "https:" || location.hostname === "localhost" || location.hostname === "127.0.0.1")) {
      navigator.serviceWorker.register("./sw.js").catch(() => {});
    }

    let deferredPrompt = null;
    const installBtn = document.getElementById("installAppBtn");
    if (!installBtn) return;

    window.addEventListener("beforeinstallprompt", (e) => {
      e.preventDefault();
      deferredPrompt = e;
      installBtn.hidden = false;
    });

    installBtn.addEventListener("click", async () => {
      if (!deferredPrompt) return;
      deferredPrompt.prompt();
      const { outcome } = await deferredPrompt.userChoice;
      if (outcome === "accepted") {
        installBtn.hidden = true;
        toast("FocusTube installed on your device!");
      }
      deferredPrompt = null;
    });

    window.addEventListener("appinstalled", () => {
      installBtn.hidden = true;
      deferredPrompt = null;
    });
  }

  // Boot
  function init() {
    cacheElements();
    applyTheme();
    applyUiLang();
    el.searchInput.value = state.query;
    el.clearSearchBtn.hidden = !state.query;
    if (el.heroSearchInput) el.heroSearchInput.value = state.query;
    bindEvents();
    setupYouTubeBridge();
    render();
    loadOfflineVaultMeta();
    setupPwa();
  }

  document.addEventListener("DOMContentLoaded", init);
})();

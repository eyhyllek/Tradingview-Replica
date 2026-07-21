import { Idea, Ticker } from './types';

export const INITIAL_TICKERS: Ticker[] = [
  { symbol: 'SPX', name: 'S&P 500 Index', price: 5842.10, change: 7.01, changePercent: 0.12, high: 5855.30, low: 5831.20, volume: '2.4B' },
  { symbol: 'NDX', name: 'NASDAQ 100', price: 20381.44, change: -92.15, changePercent: -0.45, high: 20495.10, low: 20288.50, volume: '1.8B' },
  { symbol: 'BTCUSD', name: 'Bitcoin / U.S. Dollar', price: 68432.00, change: 838.00, changePercent: 1.24, high: 69120.00, low: 67200.00, volume: '32.1K' },
  { symbol: 'DXY', name: 'U.S. Dollar Index', price: 103.45, change: 0.00, changePercent: 0.00, high: 103.60, low: 103.30, volume: 'N/A' },
  { symbol: 'AAPL', name: 'Apple Inc.', price: 232.14, change: 2.02, changePercent: 0.88, high: 233.50, low: 229.80, volume: '52.4M' },
  { symbol: 'NVDA', name: 'NVIDIA Corporation', price: 138.25, change: -2.98, changePercent: -2.11, high: 141.20, low: 136.50, volume: '84.2M' },
  { symbol: 'RKLB', name: 'Rocket Lab USA, Inc.', price: 18.24, change: 0.78, changePercent: 4.50, high: 18.60, low: 17.20, volume: '12.4M' },
  { symbol: 'UKOIL', name: 'Brent Crude Oil', price: 86.22, change: -0.28, changePercent: -0.32, high: 87.10, low: 85.50, volume: '185K' },
  { symbol: 'MU', name: 'Micron Technology, Inc.', price: 88.42, change: -1.11, changePercent: -1.24, high: 90.10, low: 87.80, volume: '15.8M' },
];

export const INITIAL_IDEAS: Idea[] = [
  {
    id: 'rklb-trend-following',
    title: 'RKLB - Trend-Following Opportunity Under Watch!',
    summary: 'RKLB (Rocket Lab) is a leading space technology company specializing in satellite launches. Technically, the setup looks prime for a breakout.',
    description: `Rocket Lab (RKLB) is showing a highly bullish structure on the daily chart. Over the past few weeks, we've witnessed a consolidation pattern that perfectly retests the support and demand area around $16.50 - $17.00. 

As labeled in our detailed technical visual:
- **Rising Wedge/Breakout Channel**: We are maintaining an overall bullish trajectory inside a well-defined channel.
- **Support & Demand Zones**: Major institutional buying has stepped in repeatedly around the $16.50 handle, confirming it as a robust structural floor.
- **Trigger**: A clean daily close above the $18.50 level should trigger an aggressive expansion toward our key targets of $21.00 and $24.50. 

We recommend accumulating within the demand zone with a clear invalidation stop below $15.80 on a daily closing basis.`,
    image: 'https://lh3.googleusercontent.com/aida/AP1WRLuGDa7Nk1GeUG85fnfe3-4vBDzVbyFB9lUuqgXFYWOTSk55U1rw26AQYt0kWlBbARCKOD0u_hA5OfDIif4urFC0Flpx0w0V-THarw8XQzUpdk0MAxgtiQoT8a0mysVzrFu3gOQUddHVIKDDoMVOb2chbAbwrI738YyQSolwtOU9-X8uV3HLhcC65PHyIqmhTge3eXXDdJxeM4Kj1kVRb_SUrJncUTBffOhx-Fq5SVQjSlpcSIU0bJu6',
    author: {
      name: 'Rayannsr',
      initials: 'RA',
    },
    ticker: 'RKLB',
    direction: 'Long',
    views: 1200,
    commentsCount: 24,
    likes: 85,
    timeframe: 'Daily',
    createdAt: '2026-07-20',
    tags: ['#RKLB', '#SpaceEconomy', '#Breakout', '#GrowthStocks'],
    comments: [
      {
        id: '1',
        author: 'TraderJoe99',
        initials: 'TJ',
        content: 'Solid chart! I have been accumulating since the $16 retest. The space economy is just getting started.',
        timestamp: '3 hours ago',
      },
      {
        id: '2',
        author: 'OrbitAstro',
        initials: 'OA',
        content: 'Would you wait for the breakout or buy the current dip? I am thinking of adding some leaps.',
        timestamp: '1 hour ago',
      }
    ]
  },
  {
    id: 'apple-breakout',
    title: 'Apple Preparing Next Breakout? | Through Bitget rToken',
    summary: 'Apple continues to be one of the strongest large-cap stocks. The 4-hour chart shows an interesting consolidation below resistance.',
    description: `Apple Inc. (AAPL) is showing a textbook consolidation phase on the 4-hour (H4) interval. The stock has been trading inside a tight coil directly below the key resistance zone of $335.

Key Elements to Consider:
- **Ascending Triangle / Coil**: Higher lows are squeezing price action directly against flat resistance, suggesting that buying pressure is mounting.
- **Moving Average Confluence**: The 50 EMA and 200 EMA on the 4-hour chart are acting as dynamic support, guiding the price higher.
- **Volume Profile**: Declining volume during this consolidation is typical, setting up the stage for an explosive breakout.

If the buyers successfully clear $335 with an increase in volume, we expect a rapid move to $350 as the next physiological level. Stop-loss should be positioned below the recent higher low at $328.`,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAkkZj1JPJx1HrEutvaNpX-hDFP7__utqWrFdGU2K-TBu9FSS1IkaT6owJZGht239zYJBBdGqJ6yiZ50Hgw4IRG-skMCdH8tbK7ucFW0q0Jd1EY4RiNYTI3cLPZdBvlUlCGErU5B76ORLA5yx1G57u6Ib0-VZnJ1l3zE4KP2i35UZx921_Q2n0-9-q8ZK_ZUC3a7UJ2dFiuxkpGTm4acGo0zcELQytKO1eBq9vXZ7tuo-tYPTbHdATjDPMODHPIeNPE59vxApubgA',
    author: {
      name: 'Torik2x',
      avatarUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC5tcytaaUow1HzxFKfsvC8XoGW3D6_wO6g9Q-Xqki1LlykmQ9wHEFKe_qePk4tFllKy14ceAm_K3pre1DEySa6YgZia20ngD0DY2zHaTj1Agd97ud-eb-RCdsfwvOlMl9xmQe_fVridDsuWJQisjNClzuN6SHebmINH2wlL98IABF7_WCwZlvVeSJyJysZ0jxwrOJ-t9lXDvLt3_5PS2eF1hOx1LVh6IpH8cG8JEOd-6rSgfCjBLBjJ-6peyiQFJVJH6PWV7Ig8Q',
      initials: 'TO',
    },
    ticker: 'AAPL',
    direction: 'Long',
    views: 850,
    commentsCount: 12,
    likes: 42,
    timeframe: '4H',
    createdAt: '2026-07-19',
    tags: ['#AAPL', '#TechBreakout', '#Bullish', '#LargeCap'],
    comments: [
      {
        id: '1',
        author: 'ValueInvestor',
        initials: 'VI',
        content: 'earnings are coming up too, that might be the catalyst needed to push over $335.',
        timestamp: '1 day ago',
      }
    ]
  },
  {
    id: 'ukoilsplit-fibonacci',
    title: 'UKOILSPOT H4 | 61.8% Fibonacci Resistance Holds',
    summary: 'Based on H4 analysis, price rejected the 86.22 level which aligns with the critical 61.8% Fibonacci resistance.',
    description: `Brent Crude Oil (UKOIL) has completed a perfect test and rejection of the 61.8% Fibonacci retracement level at $86.22.

Technical Breakdown:
- **Confluence Resistance**: The 61.8% golden ratio aligns perfectly with the prior swing high and a bearish order block on the H4 timeframe.
- **Price Action Candlestick**: We observed a strong bearish pin bar/shooting star candle right at the touch, confirming institutional sell interest.
- **Target Zones**: We are targeting a retest of the recent swing lows at $82.50, and potentially a breakout lower towards the major psychological support at $80.00.

Risk Management: Maintain stops tight above $87.00. If price closes above $87.10 on a 4-hour basis, this bearish thesis is fully invalidated.`,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCNDBl0wCiNc9BaOloAH-rFf5qpxfeFpgQZT3ZNs8bRBY1oO8uM5FN6vnpEZOwyKOHZ3vuGBG-eKJHZL6Rp2CLrbw9_aRwCx2WxOtk6hvOrXaa5Re8x0ipVzNMpymJI4hsH1rakFxXmpfWtCs_51oLv2wwQugzbjAyJtlxBW0nNTs5wryQdEYyB94cFe4LjrHanVqUbqh18i-N8FXVfBank0i1-Vz-ExpBo3sIaF-44ddgPIcwPqOhF7rWBW4PWMpvN8XUJMifYAQ',
    author: {
      name: 'FXCM',
      initials: 'FX',
    },
    ticker: 'UKOIL',
    direction: 'Short',
    views: 2400,
    commentsCount: 45,
    likes: 112,
    timeframe: '4H',
    createdAt: '2026-07-18',
    tags: ['#UKOIL', '#Commodities', '#Fibonacci', '#Bearish'],
    comments: [
      {
        id: '1',
        author: 'GoldOilTrader',
        initials: 'GO',
        content: 'Totally agree. Supply is looking abundant, and technicals point to a clear rejection here.',
        timestamp: '2 days ago',
      }
    ]
  },
  {
    id: 'btc-big-drop',
    title: 'Bitcoin - Starting another big drop! 56k soon?',
    summary: 'Bitcoin is approaching a capitulation phase. The current price sits at the top of a major descending channel, acting as heavy structural resistance. A confirmed break below $62k would trigger the next leg down.',
    description: `Bitcoin (BTCUSD) is currently trading around $68,432, but warning signals are flashing across multiple weekly indicators.

Why a capitulation/major correction could be imminent:
1. **Logarithmic Growth Curve Resistance**: The weekly rainbow chart places current price action close to the 'overvalued/parabolic' threshold, where major sell-offs historically occur.
2. **Descending Channel Top**: Price is struggling to hold above the upper boundary of the macro descending channel.
3. **Liquidity Sweeps**: We have seen a clear sweep of buy-side liquidity above $69k, followed by a rapid rejection.

If BTC fails to maintain $65,000 on a weekly close, we anticipate a fast pullback into the green 'Institutional Accumulation Zone' situated between $56,000 and $58,000. This would cleanse speculative leverage before the next true macro expansion.`,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBzhCF9Fvv8yhwz7lyVS9dDWD8AFZQY0XP3tpM-IupkzT_UuL-sNivrO4-CrlZraYcg2uBhw8hrD9VHGomUcf7qeLCN0MZ60uBHW2Rz9Do25WMQq8mxgjhm4vZXyHi5zHnO7Q_H2FRACabd0scOLjvKm20ppu4Tmej1MZQN9ggdQ7TYVkl5b9XxiSwTTi4Pb76HhSt0948RbI9_oX3Eaq_-XrGPBmC-ekfLGOCQxte1uVvpRyOKzrLzMABBfJtG_AuVnq-JuN_PQg',
    author: {
      name: 'Xanrox',
      initials: 'XN',
    },
    ticker: 'BTCUSD',
    direction: 'Short',
    views: 4200,
    commentsCount: 98,
    likes: 245,
    timeframe: 'Weekly',
    createdAt: '2026-07-17',
    tags: ['#BTC', '#Crypto', '#LogCurve', '#BearishOutlook'],
    comments: [
      {
        id: '1',
        author: 'HODL_Gamer',
        initials: 'HG',
        content: 'No way we hit 56k. Spot ETFs are buying every single dip. Keep dreaming shorts!',
        timestamp: '3 days ago',
      },
      {
        id: '2',
        author: 'Chartist_Pro',
        initials: 'CP',
        content: 'Log curve has always been highly reliable. A pullback to 56k-58k would actually be extremely healthy long-term.',
        timestamp: '3 days ago',
      }
    ]
  },
  {
    id: 'nasdaq-pullback',
    title: 'NASDAQ: The Pullback Is Here',
    summary: 'Price is sitting around the previous monthly low, overlapping with an unfilled monthly fair value gap. Zone of high interest.',
    description: `The NASDAQ 100 (NAS100 / NDX) is correcting down into an important monthly Fair Value Gap (FVG). 

Key Highlights:
- **Fair Value Gap (FVG)**: Highlighted as a translucent zone on the chart, this imbalance is finally being filled.
- **Previous Monthly Low (PML)**: The index has retraced exactly to the support levels of the PML, where we expect strong bids to defend the line.
- **Long Entry setup**: We are taking a long entry in the 20,250 - 20,350 region, with a stop-loss set below 20,100. Our main target remains a retest of the all-time highs above 20,900.

This pullback represents a high-probability buying opportunity in a secular bull market.`,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDquJAaSz51_7nvzY58z7XR_1-cn4mjeGi_Ur0MyPhAQJQMiKyxlS1yivg8ivqhZ-HtVDcM9aSlC8zgXrl9Mj3olY8tu9f2h68ljlw_Yt9IB0ukZnoDg3Sz-sz8KV-qaDcwK9JiRnChp36OUJc1vFPh1p6YyZMfuLrRKhvsJjNEfFS4xaNZ_MrxZ71FMyLS6GUej7G8dB2BNl3bQbBBSg_33fQskvwvVffQUND8JIogelcYnW7XeAggMMFGxWN4cl6Pr6NohHVgAQ',
    author: {
      name: 'Yankee_algo',
      initials: 'YA',
    },
    ticker: 'NDX',
    direction: 'Long',
    views: 3100,
    commentsCount: 38,
    likes: 184,
    timeframe: 'Monthly',
    createdAt: '2026-07-16',
    tags: ['#NAS100', '#NASDAQ', '#FairValueGap', '#LongSetup'],
    comments: [
      {
        id: '1',
        author: 'AlgoWiz',
        initials: 'AW',
        content: 'Fills the gap and bounces. Classic algorithm behavior. I am in long as well.',
        timestamp: '4 days ago',
      }
    ]
  }
];

export const HIGHEST_VOLUME_MOVERS: Ticker[] = [
  { symbol: 'MU', name: 'Micron Technology', price: 88.42, change: -1.11, changePercent: -1.24, high: 90.1, low: 87.8, volume: '15.8M' },
  { symbol: 'NVDA', name: 'NVIDIA Corp', price: 138.25, change: -2.98, changePercent: -2.11, high: 141.2, low: 136.5, volume: '84.2M' },
  { symbol: 'AAPL', name: 'Apple Inc', price: 232.14, change: 2.02, changePercent: 0.88, high: 233.5, low: 229.8, volume: '52.4M' },
  { symbol: 'TSLA', name: 'Tesla Inc', price: 248.50, change: 11.20, changePercent: 4.72, high: 250.2, low: 238.1, volume: '68.9M' },
  { symbol: 'AMD', name: 'Advanced Micro Devices', price: 165.40, change: -4.10, changePercent: -2.42, high: 170.5, low: 163.2, volume: '38.4M' },
];

export const COMMUNITY_TRENDS = [
  '#RKLB',
  '#BTC',
  '#AI_Trading',
  '#Macro2026',
  '#OptionsFlow',
  '#SpaceEconomy',
  '#NASDAQ',
  '#EthMerge',
  '#GoldSafeHaven',
];

export const NEWS_ITEMS = [
  {
    id: 'news-1',
    title: 'Space Economy Set to Exceed $1.8 Trillion by 2035, Rocket Lab Well Positioned',
    source: 'Financial Signal',
    time: '2 hours ago',
    snippet: 'With satellite launches scaling up exponentially, aerospace stocks like RKLB and SpaceX suppliers are capturing unprecedented order volumes.'
  },
  {
    id: 'news-2',
    title: 'NVIDIA CEO Announces Next Generation AI Chip Architecture Details',
    source: 'Tech Market Weekly',
    time: '4 hours ago',
    snippet: 'The announcement has sparked massive option flows, though high-density profit-taking leads to a temporary intraday consolidation.'
  },
  {
    id: 'news-3',
    title: 'Federal Reserve Hints at Possible Rate Pause as Inflation Indicators Cool Down',
    source: 'Macro Signals',
    time: '6 hours ago',
    snippet: 'Market participants react positively as bond yields soften, though major indices remain tight below multi-month resistance.'
  }
];

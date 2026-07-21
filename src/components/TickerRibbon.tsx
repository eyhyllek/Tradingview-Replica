import React from 'react';
import { Ticker } from '../types';

interface TickerRibbonProps {
  tickers: Ticker[];
  onSelectTicker: (ticker: Ticker) => void;
}

export const TickerRibbon: React.FC<TickerRibbonProps> = ({ tickers, onSelectTicker }) => {
  // Duplicate list to make infinite marquee effect seamless
  const extendedTickers = [...tickers, ...tickers, ...tickers];

  return (
    <div className="fixed top-[48px] w-full bg-[#EBE9E4] h-10 border-b border-[#1A1A1A]/10 z-40 overflow-hidden flex items-center">
      <div className="flex whitespace-nowrap ticker-scroll">
        {extendedTickers.map((ticker, index) => {
          const isBullish = ticker.changePercent >= 0;
          const displayChangePercent = `${isBullish ? '+' : ''}${ticker.changePercent.toFixed(2)}%`;
          const displayPrice = ticker.price.toLocaleString(undefined, { minimumFractionDigits: 2 });

          return (
            <button
              key={`${ticker.symbol}-${index}`}
              onClick={() => onSelectTicker(ticker)}
              className="flex items-center gap-2.5 px-6 py-1 hover:bg-[#1A1A1A]/5 rounded-sm transition-colors text-left focus:outline-none cursor-pointer"
            >
              <span className="font-mono text-xs font-bold text-[#1A1A1A] tracking-wider uppercase">
                {ticker.symbol}
              </span>
              <span
                className={`font-mono text-xs font-bold ${
                  isBullish ? 'text-[#1E6B50]' : 'text-[#D14D28]'
                }`}
              >
                {displayPrice}
              </span>
              <span
                className={`font-mono text-[9px] font-bold ${
                  isBullish ? 'text-[#1E6B50]/80' : 'text-[#D14D28]/80'
                }`}
              >
                {displayChangePercent}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
};
export default TickerRibbon;

import React from 'react';
import { Ticker } from '../types';
import { TrendingUp, Users, BookOpen } from 'lucide-react';
import { COMMUNITY_TRENDS, HIGHEST_VOLUME_MOVERS, NEWS_ITEMS } from '../data';

interface ExploreTabProps {
  onSelectHashtag: (hashtag: string) => void;
  onSelectTicker: (ticker: Ticker) => void;
}

export const ExploreTab: React.FC<ExploreTabProps> = ({ onSelectHashtag, onSelectTicker }) => {
  return (
    <div className="space-y-6 bg-[#F5F4F0]">
      
      {/* Market movers and trends row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Highest Volume */}
        <div className="bg-[#F5F4F0] border border-[#1A1A1A]/10 rounded-sm p-6 shadow-sm">
          <h3 className="font-serif text-lg font-bold text-[#1A1A1A] mb-4 flex items-center gap-2 border-b border-[#1A1A1A]/10 pb-3">
            <TrendingUp className="w-4 h-4 text-[#1E6B50]" /> Highest volume stocks
          </h3>
          <div className="space-y-1">
            {HIGHEST_VOLUME_MOVERS.map((ticker) => {
              const isBullish = ticker.changePercent >= 0;
              return (
                <div
                  key={ticker.symbol}
                  onClick={() => onSelectTicker(ticker)}
                  className="flex justify-between items-center h-12 hover:bg-[#EBE9E4]/50 px-3 rounded-sm transition-colors cursor-pointer border border-transparent hover:border-[#1A1A1A]/10"
                >
                  <div className="flex flex-col">
                    <span className="font-sans text-xs font-bold text-[#1A1A1A]">{ticker.symbol}</span>
                    <span className="text-[10px] text-text-secondary font-serif">{ticker.name}</span>
                  </div>
                  <div className="text-right flex flex-col">
                    <span className="font-mono text-xs font-bold text-[#1A1A1A]">
                      {ticker.price.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                    </span>
                    <span
                      className={`font-mono text-[9px] font-bold ${
                        isBullish ? 'text-[#1E6B50]' : 'text-[#D14D28]'
                      }`}
                    >
                      {isBullish ? '+' : ''}
                      {ticker.changePercent.toFixed(2)}%
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
          <button
            onClick={() => onSelectTicker(HIGHEST_VOLUME_MOVERS[0])}
            className="w-full mt-5 bg-[#1A1A1A] hover:bg-[#D14D28] text-white font-mono text-[10px] py-2.5 rounded-sm uppercase tracking-widest font-bold transition-all cursor-pointer shadow-sm"
          >
            Review Top Mover Setup
          </button>
        </div>

        {/* Community Trends */}
        <div className="bg-[#F5F4F0] border border-[#1A1A1A]/10 rounded-sm p-6 shadow-sm">
          <h3 className="font-serif text-lg font-bold text-[#1A1A1A] mb-4 flex items-center gap-2 border-b border-[#1A1A1A]/10 pb-3">
            <Users className="w-4 h-4 text-[#D14D28]" /> Community trends
          </h3>
          
          <div className="flex flex-wrap gap-2.5">
            {COMMUNITY_TRENDS.map((hashtag) => (
              <span
                key={hashtag}
                onClick={() => onSelectHashtag(hashtag)}
                className="bg-[#EBE9E4] hover:bg-[#1A1A1A] hover:text-white px-3 py-1.5 rounded-sm text-xs font-mono uppercase tracking-wider border border-[#1A1A1A]/10 transition-all cursor-pointer select-none text-[#1A1A1A]/80 font-semibold"
              >
                {hashtag}
              </span>
            ))}
          </div>

          <div className="mt-6 bg-[#EBE9E4]/30 p-4 rounded-sm border border-[#1A1A1A]/10 font-serif italic text-xs leading-relaxed text-text-secondary">
            Join over 100 million active traders and market enthusiasts discussing real-time market structures, macro strategies, and technical layouts.
          </div>
        </div>
      </div>

      {/* Financial News Feed */}
      <div className="bg-[#F5F4F0] border border-[#1A1A1A]/10 rounded-sm p-6 shadow-sm">
        <h3 className="font-serif text-lg font-bold text-[#1A1A1A] mb-4 flex items-center gap-2 border-b border-[#1A1A1A]/10 pb-3">
          <BookOpen className="w-4 h-4 text-[#D14D28]" /> Curated Financial Signal News
        </h3>

        <div className="space-y-4">
          {NEWS_ITEMS.map((item) => (
            <div
              key={item.id}
              className="group p-4 rounded-sm border border-[#1A1A1A]/10 hover:border-[#D14D28]/40 hover:bg-[#EBE9E4]/30 transition-all cursor-pointer"
            >
              <div className="flex justify-between items-center mb-1.5 flex-wrap gap-1 font-mono text-[9px] uppercase tracking-wider">
                <span className="text-[#D14D28] font-bold">
                  {item.source}
                </span>
                <span className="text-text-secondary/70">
                  {item.time}
                </span>
              </div>
              <h4 className="text-base font-serif font-bold text-[#1A1A1A] group-hover:text-[#D14D28] transition-colors leading-tight mb-2">
                {item.title}
              </h4>
              <p className="text-xs text-text-secondary leading-relaxed font-light">
                {item.snippet}
              </p>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
};
export default ExploreTab;

import React from 'react';
import { Star, TrendingUp, Search, Lightbulb, MoreHorizontal } from 'lucide-react';

interface BottomNavProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  onOpenMenu: () => void;
}

export const BottomNav: React.FC<BottomNavProps> = ({ activeTab, setActiveTab, onOpenMenu }) => {
  return (
    <nav className="fixed bottom-0 left-0 w-full z-50 flex justify-around items-center h-14 bg-[#EBE9E4] md:hidden border-t border-[#1A1A1A]/15 backdrop-blur-md shadow-lg">
      <button
        onClick={() => setActiveTab('watchlist')}
        className={`flex flex-col items-center justify-center flex-grow py-1.5 transition-all cursor-pointer ${
          activeTab === 'watchlist' ? 'text-[#D14D28] font-bold' : 'text-[#1A1A1A]/60 hover:text-[#1A1A1A]'
        }`}
      >
        <Star className="w-4 h-4" />
        <span className="text-[9px] font-bold mt-1 uppercase tracking-wider font-mono">Watchlist</span>
      </button>

      <button
        onClick={() => setActiveTab('chart')}
        className={`flex flex-col items-center justify-center flex-grow py-1.5 transition-all cursor-pointer ${
          activeTab === 'chart' ? 'text-[#D14D28] font-bold' : 'text-[#1A1A1A]/60 hover:text-[#1A1A1A]'
        }`}
      >
        <TrendingUp className="w-4 h-4" />
        <span className="text-[9px] font-bold mt-1 uppercase tracking-wider font-mono">Chart</span>
      </button>

      <button
        onClick={() => setActiveTab('explore')}
        className={`flex flex-col items-center justify-center flex-grow py-1.5 transition-all cursor-pointer ${
          activeTab === 'explore' ? 'text-[#D14D28] font-bold' : 'text-[#1A1A1A]/60 hover:text-[#1A1A1A]'
        }`}
      >
        <Search className="w-4 h-4" />
        <span className="text-[9px] font-bold mt-1 uppercase tracking-wider font-mono">Explore</span>
      </button>

      <button
        onClick={() => setActiveTab('ideas')}
        className={`flex flex-col items-center justify-center flex-grow py-1.5 transition-all cursor-pointer ${
          activeTab === 'ideas' ? 'text-[#D14D28] font-bold' : 'text-[#1A1A1A]/60 hover:text-[#1A1A1A]'
        }`}
      >
        <Lightbulb className="w-4 h-4" />
        <span className="text-[9px] font-bold mt-1 uppercase tracking-wider font-mono">Ideas</span>
      </button>

      <button
        onClick={onOpenMenu}
        className="flex flex-col items-center justify-center flex-grow py-1.5 text-[#1A1A1A]/60 hover:text-[#1A1A1A] transition-all cursor-pointer"
      >
        <MoreHorizontal className="w-4 h-4" />
        <span className="text-[9px] font-bold mt-1 uppercase tracking-wider font-mono">Menu</span>
      </button>
    </nav>
  );
};
export default BottomNav;

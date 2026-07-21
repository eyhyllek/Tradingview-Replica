import React from 'react';
import { Globe, MessageSquare, Share2, Laptop, Smartphone } from 'lucide-react';

interface FooterProps {
  setActiveTab: (tab: string) => void;
  onOpenGetStarted: () => void;
}

export const Footer: React.FC<FooterProps> = ({ setActiveTab, onOpenGetStarted }) => {
  return (
    <footer className="hidden md:block bg-[#F5F4F0] py-12 mt-12 border-t border-[#1A1A1A]/10">
      
      {/* Editorial Meta Bar (Directly adapted layout from design HTML) */}
      <div className="max-w-7xl mx-auto px-6 mb-12 pb-8 border-b border-[#1A1A1A]/10 grid grid-cols-4 gap-8">
        <div className="flex flex-col">
          <span className="text-[9px] uppercase font-bold tracking-widest text-[#1A1A1A]/40 mb-1.5 font-mono">Curator Desk</span>
          <span className="text-[13px] font-serif font-bold text-[#1A1A1A]">Rayannsr / Torik2x</span>
        </div>
        <div className="flex flex-col">
          <span className="text-[9px] uppercase font-bold tracking-widest text-[#1A1A1A]/40 mb-1.5 font-mono">Location Offices</span>
          <span className="text-[13px] font-serif text-[#1A1A1A]">Frankfurt, DE / NY, US</span>
        </div>
        <div className="flex flex-col">
          <span className="text-[9px] uppercase font-bold tracking-widest text-[#1A1A1A]/40 mb-1.5 font-mono">Analysis Cycle</span>
          <span className="text-[13px] font-serif text-[#1A1A1A]">12 min / Monograph</span>
        </div>
        <div className="flex flex-col text-right">
          <span className="text-[9px] uppercase font-bold tracking-widest text-[#1A1A1A]/40 mb-1.5 font-mono">Next Research</span>
          <span className="text-[13px] font-serif italic text-[#D14D28] font-bold cursor-pointer hover:underline" onClick={() => setActiveTab('explore')}>
            The Fibonacci Cycle →
          </span>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6">
        
        {/* Brand Column */}
        <div className="col-span-2 pr-6">
          <span className="font-serif text-2xl font-bold text-[#1A1A1A] tracking-tight select-none">
            TradingView <span className="text-[10px] font-sans font-bold uppercase tracking-[0.2em] opacity-50">Editorial</span>
          </span>
          <p className="mt-3 text-xs text-text-secondary leading-relaxed max-w-sm font-light">
            Look first. Then leap. The world's leading charting platform and social network for active, research-oriented community analysts.
          </p>
          <div className="flex gap-3 mt-4">
            <span className="p-1.5 rounded bg-[#1A1A1A]/5 hover:bg-[#1A1A1A]/10 text-[#1A1A1A]/70 cursor-pointer transition-colors" title="Global Site">
              <Globe className="w-3.5 h-3.5" />
            </span>
            <span className="p-1.5 rounded bg-[#1A1A1A]/5 hover:bg-[#1A1A1A]/10 text-[#1A1A1A]/70 cursor-pointer transition-colors" title="Social Feed">
              <MessageSquare className="w-3.5 h-3.5" />
            </span>
            <span className="p-1.5 rounded bg-[#1A1A1A]/5 hover:bg-[#1A1A1A]/10 text-[#1A1A1A]/70 cursor-pointer transition-colors" title="Share Interface">
              <Share2 className="w-3.5 h-3.5" />
            </span>
          </div>
        </div>

        {/* Products Column */}
        <div>
          <h4 className="font-mono text-[10px] font-bold text-[#1A1A1A] uppercase tracking-widest mb-3.5">
            Products
          </h4>
          <ul className="space-y-1.5 text-xs text-text-secondary">
            <li onClick={() => setActiveTab('chart')} className="hover:text-[#D14D28] cursor-pointer transition-colors">Supercharts</li>
            <li onClick={() => setActiveTab('explore')} className="hover:text-[#D14D28] cursor-pointer transition-colors">Stock Screener</li>
            <li onClick={() => setActiveTab('explore')} className="hover:text-[#D14D28] cursor-pointer transition-colors">Economic Calendar</li>
            <li onClick={() => setActiveTab('explore')} className="hover:text-[#D14D28] cursor-pointer transition-colors">Market Heatmaps</li>
          </ul>
        </div>

        {/* Community Column */}
        <div>
          <h4 className="font-mono text-[10px] font-bold text-[#1A1A1A] uppercase tracking-widest mb-3.5">
            Community
          </h4>
          <ul className="space-y-1.5 text-xs text-text-secondary">
            <li onClick={() => setActiveTab('ideas')} className="text-[#D14D28] font-bold cursor-pointer hover:underline transition-colors">Trading Ideas</li>
            <li onClick={() => setActiveTab('explore')} className="hover:text-[#D14D28] cursor-pointer transition-colors">Pine Scripts</li>
            <li onClick={onOpenGetStarted} className="hover:text-[#D14D28] cursor-pointer transition-colors">Wall of Love</li>
            <li onClick={onOpenGetStarted} className="hover:text-[#D14D28] cursor-pointer transition-colors">Refer a friend</li>
          </ul>
        </div>

        {/* Support Column */}
        <div>
          <h4 className="font-mono text-[10px] font-bold text-[#1A1A1A] uppercase tracking-widest mb-3.5">
            Support
          </h4>
          <ul className="space-y-1.5 text-xs text-text-secondary">
            <li className="hover:text-[#D14D28] cursor-pointer transition-colors">Help Center</li>
            <li className="hover:text-[#D14D28] cursor-pointer transition-colors">Security Tips</li>
            <li className="hover:text-[#D14D28] cursor-pointer transition-colors">Terms of Use</li>
            <li className="hover:text-[#D14D28] cursor-pointer transition-colors">Privacy Policy</li>
          </ul>
        </div>

        {/* Apps Column */}
        <div>
          <h4 className="font-mono text-[10px] font-bold text-[#1A1A1A] uppercase tracking-widest mb-3.5">
            Apps
          </h4>
          <div className="flex flex-col gap-1.5">
            <button className="bg-[#EBE9E4] border border-[#1A1A1A]/15 rounded-sm px-3 py-1.5 flex items-center gap-2 hover:bg-[#D14D28] hover:text-white text-xs text-[#1A1A1A] font-medium transition-all cursor-pointer">
              <Laptop className="w-3.5 h-3.5" /> Desktop
            </button>
            <button className="bg-[#EBE9E4] border border-[#1A1A1A]/15 rounded-sm px-3 py-1.5 flex items-center gap-2 hover:bg-[#D14D28] hover:text-white text-xs text-[#1A1A1A] font-medium transition-all cursor-pointer">
              <Smartphone className="w-3.5 h-3.5" /> Mobile
            </button>
          </div>
        </div>

      </div>

      <div className="max-w-7xl mx-auto px-6 mt-12 pt-6 border-t border-[#1A1A1A]/10 flex flex-col md:flex-row justify-between items-center text-[10px] text-text-secondary gap-4 font-mono">
        <span>© 2026 TradingView, Inc. Made with precision in AI Studio.</span>
        <div className="flex gap-4">
          <span>ICE Data Services</span>
          <span>FactSet Research</span>
          <span>CUSIP Global Services</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

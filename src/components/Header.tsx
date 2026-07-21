import React, { useState } from 'react';
import { Menu, Search, X, Check, TrendingUp, Group, Settings, HelpCircle, FileText } from 'lucide-react';

interface HeaderProps {
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  onOpenPublish: () => void;
  activeTab: string;
  setActiveTab: (tab: string) => void;
  onOpenGetStarted: () => void;
  currentUser: { name: string; initials: string; tier: string } | null;
}

export const Header: React.FC<HeaderProps> = ({
  searchQuery,
  setSearchQuery,
  onOpenPublish,
  activeTab,
  setActiveTab,
  onOpenGetStarted,
  currentUser,
}) => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isSearchVisible, setIsSearchVisible] = useState(false);

  const menuItems = [
    { id: 'ideas', label: 'Community Ideas', icon: Group },
    { id: 'chart', label: 'Interactive Chart', icon: TrendingUp },
    { id: 'watchlist', label: 'Watchlist & Alerts', icon: FileText },
    { id: 'explore', label: 'Explore Markets', icon: Search },
  ];

  return (
    <>
      <header className="bg-background-surface fixed top-0 w-full z-50 flex justify-between items-center px-6 h-14 border-b border-[#1A1A1A]/10 transition-colors duration-200">
        <div className="flex items-center gap-4">
          <button
            onClick={() => setIsSidebarOpen(true)}
            className="text-[#1A1A1A] hover:text-primary transition-colors cursor-pointer p-1.5 hover:bg-[#1A1A1A]/5 rounded"
            id="menu-toggle-btn"
          >
            <Menu className="w-5 h-5" />
          </button>
          
          <div 
            onClick={() => setActiveTab('ideas')}
            className="flex items-center gap-2 cursor-pointer select-none"
          >
            {/* Minimalist modern brand mark */}
            <div className="w-6 h-6 bg-[#1A1A1A] flex items-center justify-center font-serif italic text-sm text-white font-bold rounded-sm">
              T
            </div>
            <span className="font-serif text-lg font-bold text-[#1A1A1A] tracking-tight">
              TradingView <span className="text-[9px] font-sans font-bold uppercase tracking-[0.2em] text-[#1A1A1A]/55">Editorial</span>
            </span>
          </div>
        </div>

        {/* Elegant Desktop Navigation Tabs */}
        <div className="hidden md:flex items-center gap-8 text-[11px] font-bold uppercase tracking-widest mx-4">
          {menuItems.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`hover:opacity-60 transition-opacity cursor-pointer py-1 ${
                  isActive ? 'border-b-2 border-[#1A1A1A] text-[#1A1A1A]' : 'text-[#1A1A1A]/60'
                }`}
              >
                {item.label.replace('Interactive ', '').replace(' & Alerts', '').replace('Markets', '')}
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-2 md:gap-4">
          {/* Desktop Search bar */}
          <div className="hidden md:flex items-center bg-[#EBE9E4] border border-[#1A1A1A]/15 hover:border-[#1A1A1A]/30 rounded-sm px-3 py-1 text-xs text-text-secondary focus-within:border-primary-container transition-all w-60">
            <Search className="w-3.5 h-3.5 mr-2 text-text-secondary" />
            <input
              type="text"
              placeholder="Search setups, tickers, tags..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="bg-transparent border-none outline-none text-on-surface text-xs w-full placeholder:text-text-secondary/50"
            />
            {searchQuery && (
              <button onClick={() => setSearchQuery('')} className="p-0.5 hover:text-on-surface cursor-pointer">
                <X className="w-3 h-3" />
              </button>
            )}
          </div>

          {/* Mobile search toggle */}
          <button
            onClick={() => setIsSearchVisible(!isSearchVisible)}
            className="md:hidden text-[#1A1A1A] hover:text-primary p-1.5 rounded hover:bg-[#1A1A1A]/5 cursor-pointer"
          >
            <Search className="w-4 h-4" />
          </button>

          <button
            onClick={onOpenPublish}
            className="hidden sm:inline-flex items-center bg-transparent text-[#1A1A1A] border border-[#1A1A1A]/20 hover:bg-[#1A1A1A] hover:text-white px-4 py-1.5 text-[10px] uppercase font-bold tracking-widest transition-colors cursor-pointer rounded-sm"
          >
            Publish Idea
          </button>

          <button
            onClick={onOpenGetStarted}
            className="bg-[#1A1A1A] hover:bg-[#D14D28] text-white px-4 py-1.5 text-[10px] uppercase font-bold tracking-widest transition-colors cursor-pointer rounded-sm"
          >
            Get started
          </button>
        </div>
      </header>

      {/* Floating mobile search bar overlay */}
      {isSearchVisible && (
        <div className="fixed top-12 left-0 w-full bg-background-main border-b border-background-subtle z-50 p-2.5 flex items-center gap-2 md:hidden">
          <div className="flex-grow flex items-center bg-background-surface border border-outline-variant rounded-md px-3 py-1.5 text-xs text-text-secondary focus-within:border-primary-container">
            <Search className="w-3.5 h-3.5 mr-2" />
            <input
              type="text"
              placeholder="Search tickers, ideas, tags..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="bg-transparent border-none outline-none text-on-surface text-xs w-full"
              autoFocus
            />
            {searchQuery && (
              <button onClick={() => setSearchQuery('')} className="p-0.5 hover:text-on-surface">
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
          <button
            onClick={() => {
              setIsSearchVisible(false);
              setSearchQuery('');
            }}
            className="text-xs text-text-secondary hover:text-on-surface px-2 py-1"
          >
            Cancel
          </button>
        </div>
      )}

      {/* Sidebar navigation drawer */}
      {isSidebarOpen && (
        <>
          {/* Overlay background */}
          <div
            onClick={() => setIsSidebarOpen(false)}
            className="fixed inset-0 bg-black/40 z-50 backdrop-blur-xs"
          />

          {/* Drawer menu */}
          <aside className="fixed top-0 left-0 h-full w-72 bg-background-surface border-r border-[#1A1A1A]/10 z-50 p-6 flex flex-col justify-between shadow-xl animate-in slide-in-from-left duration-200">
            <div>
              <div className="flex justify-between items-center mb-8">
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 bg-[#1A1A1A] flex items-center justify-center font-serif italic text-sm text-white font-bold rounded-sm">
                    T
                  </div>
                  <span className="font-serif text-lg font-bold text-[#1A1A1A] tracking-tight">
                    TradingView <span className="text-[9px] font-sans font-bold uppercase tracking-[0.2em] text-[#1A1A1A]/55">Editorial</span>
                  </span>
                </div>
                <button
                  onClick={() => setIsSidebarOpen(false)}
                  className="text-text-secondary hover:text-on-surface cursor-pointer p-1.5 hover:bg-[#1A1A1A]/5 rounded"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="space-y-1.5">
                <p className="text-[10px] font-bold text-[#1A1A1A]/40 uppercase tracking-widest px-2 mb-2 font-mono">
                  Navigation
                </p>
                {menuItems.map((item) => {
                  const IconComponent = item.icon;
                  const isActive = activeTab === item.id;
                  return (
                    <button
                      key={item.id}
                      onClick={() => {
                        setActiveTab(item.id);
                        setIsSidebarOpen(false);
                      }}
                      className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-sm text-xs font-semibold tracking-wide transition-all text-left cursor-pointer ${
                        isActive
                          ? 'bg-[#1A1A1A] text-white'
                          : 'text-[#1A1A1A]/80 hover:bg-[#1A1A1A]/5'
                      }`}
                    >
                      <IconComponent className="w-4 h-4" />
                      {item.label}
                    </button>
                  );
                })}
              </div>

              <div className="mt-8 pt-6 border-t border-[#1A1A1A]/10 space-y-3">
                <p className="text-[10px] font-bold text-[#1A1A1A]/40 uppercase tracking-widest px-2 font-mono">
                  Services
                </p>
                <button
                  onClick={() => {
                    onOpenPublish();
                    setIsSidebarOpen(false);
                  }}
                  className="w-full flex items-center gap-3 px-3 py-2 rounded-sm text-xs text-[#1A1A1A]/80 hover:bg-[#1A1A1A]/5 text-left cursor-pointer font-medium"
                >
                  <FileText className="w-4 h-4 text-text-secondary" />
                  Publish New Setup
                </button>
                <div className="flex items-center justify-between px-3 py-1.5 text-xs text-[#1A1A1A]/60">
                  <span className="font-medium">Connection</span>
                  <span className="flex items-center gap-1.5 text-[10px] text-bull-green font-bold uppercase tracking-wider font-mono">
                    <span className="w-1.5 h-1.5 rounded-full bg-bull-green animate-pulse" /> Live
                  </span>
                </div>
              </div>
            </div>

            <div className="pt-6 border-t border-[#1A1A1A]/10 space-y-4">
              <div className="flex items-center gap-2.5 px-2">
                <div className="w-8 h-8 rounded-sm bg-[#1A1A1A] text-white flex items-center justify-center font-bold text-xs shadow-inner">
                  {currentUser ? currentUser.initials : 'GU'}
                </div>
                <div>
                  <p className="text-xs font-bold text-on-surface">{currentUser ? currentUser.name : 'Guest User'}</p>
                  <p className="text-[10px] text-text-secondary font-mono uppercase tracking-wider">{currentUser ? currentUser.tier : 'Level 1 Trader'}</p>
                </div>
              </div>
              <p className="text-[10px] text-text-secondary/70 leading-relaxed px-2 font-serif italic">
                Looking first before you leap since 2026. Crafted with meticulous precision.
              </p>
            </div>
          </aside>
        </>
      )}
    </>
  );
};
export default Header;

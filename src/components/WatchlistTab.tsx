import React, { useState, useEffect } from 'react';
import { WatchlistItem, Ticker } from '../types';
import { Plus, Trash2, Bell, AlertCircle, Play, Pause, Sparkles, TrendingUp, TrendingDown } from 'lucide-react';

interface WatchlistTabProps {
  initialTickers: Ticker[];
}

export const WatchlistTab: React.FC<WatchlistTabProps> = ({ initialTickers }) => {
  const [watchlist, setWatchlist] = useState<WatchlistItem[]>(() => {
    const saved = localStorage.getItem('tradingview_watchlist');
    if (saved) return JSON.parse(saved);
    return [
      { symbol: 'SPX', name: 'S&P 500 Index', price: 5842.10, change: 7.01, changePercent: 0.12 },
      { symbol: 'NDX', name: 'NASDAQ 100', price: 20381.44, change: -92.15, changePercent: -0.45 },
      { symbol: 'BTCUSD', name: 'Bitcoin / U.S. Dollar', price: 68432.00, change: 838.00, changePercent: 1.24 },
      { symbol: 'AAPL', name: 'Apple Inc.', price: 232.14, change: 2.02, changePercent: 0.88 },
      { symbol: 'NVDA', name: 'NVIDIA Corporation', price: 138.25, change: -2.98, changePercent: -2.11 },
    ];
  });

  const [newSymbol, setNewSymbol] = useState('');
  const [alertSymbol, setAlertSymbol] = useState('');
  const [alertPrice, setAlertPrice] = useState<number | ''>('');
  const [activeAlerts, setActiveAlerts] = useState<{ symbol: string; target: number }[]>(() => {
    const saved = localStorage.getItem('tradingview_active_alerts');
    return saved ? JSON.parse(saved) : [];
  });
  const [triggeredAlerts, setTriggeredAlerts] = useState<string[]>([]);
  const [isLiveSimulating, setIsLiveSimulating] = useState(true);

  // Persistence
  useEffect(() => {
    localStorage.setItem('tradingview_watchlist', JSON.stringify(watchlist));
  }, [watchlist]);

  useEffect(() => {
    localStorage.setItem('tradingview_active_alerts', JSON.stringify(activeAlerts));
  }, [activeAlerts]);

  // Simulated live pricing ticks
  useEffect(() => {
    if (!isLiveSimulating) return;

    const interval = setInterval(() => {
      setWatchlist((prevList) => {
        return prevList.map((item) => {
          // Add standard random variation +/- 0.05%
          const percentChange = (Math.random() - 0.49) * 0.001; // subtle bias upwards
          const oldPrice = item.price;
          const newPrice = oldPrice * (1 + percentChange);
          const priceDiff = newPrice - oldPrice;
          
          // Recalculate percent total
          const newTotalChange = item.change + priceDiff;
          const basePrice = oldPrice / (1 + item.changePercent / 100);
          const newTotalPercent = (newTotalChange / basePrice) * 100;

          // Check if any active alerts are triggered
          activeAlerts.forEach((alert) => {
            if (alert.symbol === item.symbol) {
              const triggeredAbove = oldPrice <= alert.target && newPrice >= alert.target;
              const triggeredBelow = oldPrice >= alert.target && newPrice <= alert.target;
              if (triggeredAbove || triggeredBelow) {
                const message = `🚨 Alert Triggered! ${item.symbol} crossed your target of $${alert.target.toLocaleString(undefined, { minimumFractionDigits: 2 })} (Current: $${newPrice.toLocaleString(undefined, { minimumFractionDigits: 2 })})`;
                if (!triggeredAlerts.includes(message)) {
                  setTriggeredAlerts((prev) => [message, ...prev]);
                }
              }
            }
          });

          return {
            ...item,
            price: Number(newPrice.toFixed(2)),
            change: Number(newTotalChange.toFixed(2)),
            changePercent: Number(newTotalPercent.toFixed(3)),
          };
        });
      });
    }, 3000);

    return () => clearInterval(interval);
  }, [isLiveSimulating, activeAlerts, triggeredAlerts]);

  const handleAddSymbol = (e: React.FormEvent) => {
    e.preventDefault();
    const sym = newSymbol.trim().toUpperCase();
    if (!sym) return;

    // Check if already in watchlist
    if (watchlist.some((w) => w.symbol === sym)) {
      setNewSymbol('');
      return;
    }

    // Try to find in presets or use generic base
    const matchedPreset = initialTickers.find((t) => t.symbol === sym);
    const addedItem: WatchlistItem = matchedPreset
      ? {
          symbol: matchedPreset.symbol,
          name: matchedPreset.name,
          price: matchedPreset.price,
          change: matchedPreset.change,
          changePercent: matchedPreset.changePercent,
        }
      : {
          symbol: sym,
          name: `${sym} Asset`,
          price: 100 + Math.random() * 500,
          change: 0,
          changePercent: 0,
        };

    setWatchlist((prev) => [...prev, addedItem]);
    setNewSymbol('');
  };

  const handleRemoveSymbol = (symbol: string) => {
    setWatchlist((prev) => prev.filter((item) => item.symbol !== symbol));
    // Clear associated alerts
    setActiveAlerts((prev) => prev.filter((alert) => alert.symbol !== symbol));
  };

  const handleCreateAlert = (e: React.FormEvent) => {
    e.preventDefault();
    if (!alertSymbol || alertPrice === '' || Number(alertPrice) <= 0) return;

    const newAlert = {
      symbol: alertSymbol,
      target: Number(alertPrice),
    };

    setActiveAlerts((prev) => [...prev, newAlert]);
    setAlertPrice('');
  };

  const handleRemoveAlert = (index: number) => {
    setActiveAlerts((prev) => prev.filter((_, idx) => idx !== index));
  };

  const handleClearTriggeredAlerts = () => {
    setTriggeredAlerts([]);
  };

  return (
    <div className="space-y-6">
      
      {/* Dynamic Alerts Toasts */}
      {triggeredAlerts.length > 0 && (
        <div className="bg-[#D14D28]/10 border-l-4 border-[#D14D28] p-4 rounded-sm space-y-2 animate-pulse shadow-md">
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-2">
              <AlertCircle className="w-5 h-5 text-[#D14D28]" />
              <span className="font-mono text-xs uppercase text-[#1A1A1A] tracking-widest font-bold">
                Active Price Alerts Triggered
              </span>
            </div>
            <button
              onClick={handleClearTriggeredAlerts}
              className="text-[10px] font-bold uppercase tracking-widest text-[#D14D28] hover:underline cursor-pointer"
            >
              Clear Alerts
            </button>
          </div>
          <div className="space-y-1">
            {triggeredAlerts.slice(0, 3).map((alert, index) => (
              <p key={index} className="text-xs font-bold text-[#1A1A1A] font-serif">
                {alert}
              </p>
            ))}
          </div>
        </div>
      )}

      {/* Main Watchlist Dashboard Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Watchlist Table Area */}
        <div className="lg:col-span-2 glass-card rounded-sm p-6 border border-[#1A1A1A]/10 flex flex-col justify-between">
          <div>
            <div className="flex justify-between items-center mb-5">
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-[#D14D28]" />
                <h3 className="font-serif text-lg font-bold text-[#1A1A1A]">
                  Custom Watchlist
                </h3>
              </div>
              
              {/* Simulation Mode Selector */}
              <button
                onClick={() => setIsLiveSimulating(!isLiveSimulating)}
                className={`flex items-center gap-1.5 px-3 py-1 rounded-sm text-[9px] font-bold uppercase tracking-widest transition-all cursor-pointer font-mono ${
                  isLiveSimulating
                    ? 'bg-[#1E6B50]/15 text-[#1E6B50] border border-[#1E6B50]/30'
                    : 'bg-[#EBE9E4] text-text-secondary hover:text-[#1A1A1A]'
                }`}
              >
                {isLiveSimulating ? (
                  <>
                    <Play className="w-3 h-3 fill-[#1E6B50]" /> Live Streaming
                  </>
                ) : (
                  <>
                    <Pause className="w-3 h-3 fill-text-secondary" /> Streaming Paused
                  </>
                )}
              </button>
            </div>

            {/* Quick add form */}
            <form onSubmit={handleAddSymbol} className="flex gap-2 mb-5">
              <input
                type="text"
                placeholder="Add Symbol (e.g. BTCUSD, TSLA)..."
                value={newSymbol}
                onChange={(e) => setNewSymbol(e.target.value)}
                className="flex-grow bg-[#EBE9E4] border border-[#1A1A1A]/15 focus:border-[#1A1A1A]/50 text-xs rounded-sm px-4 py-2.5 outline-none text-[#1A1A1A] font-semibold tracking-wider uppercase transition-all placeholder:normal-case placeholder:text-text-secondary/55"
              />
              <button
                type="submit"
                className="bg-[#1A1A1A] hover:bg-[#D14D28] text-white px-5 rounded-sm transition-all flex items-center justify-center cursor-pointer shadow-sm"
              >
                <Plus className="w-4 h-4" />
              </button>
            </form>

            {/* Watchlist Items list */}
            <div className="space-y-1.5">
              <div className="flex justify-between text-[9px] font-bold text-[#1A1A1A]/40 uppercase tracking-widest px-3 py-1.5 border-b border-[#1A1A1A]/10 font-mono">
                <span>Symbol</span>
                <span className="text-right">Price / Change</span>
              </div>
              
              {watchlist.map((item) => {
                const isBullish = item.changePercent >= 0;
                return (
                  <div
                    key={item.symbol}
                    className="flex justify-between items-center h-12 bg-[#EBE9E4]/20 hover:bg-[#EBE9E4]/50 px-3 py-1.5 rounded-sm border border-[#1A1A1A]/10 transition-all group"
                  >
                    <div className="flex flex-col">
                      <span className="font-sans text-xs font-bold text-[#1A1A1A] tracking-wide">
                        {item.symbol}
                      </span>
                      <span className="text-[10px] text-text-secondary truncate max-w-[150px] font-serif">
                        {item.name}
                      </span>
                    </div>

                    <div className="flex items-center gap-3">
                      <div className="text-right flex flex-col">
                        <span className="font-mono text-xs font-bold text-[#1A1A1A]">
                          {item.price.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                        </span>
                        <span
                          className={`font-mono text-[9px] font-bold flex items-center justify-end gap-0.5 ${
                            isBullish ? 'text-[#1E6B50]' : 'text-[#D14D28]'
                          }`}
                        >
                          {isBullish ? (
                            <TrendingUp className="w-3 h-3" />
                          ) : (
                            <TrendingDown className="w-3 h-3" />
                          )}
                          {isBullish ? '+' : ''}
                          {item.changePercent.toFixed(2)}%
                        </span>
                      </div>

                      {/* Remove Button */}
                      <button
                        onClick={() => handleRemoveSymbol(item.symbol)}
                        className="text-text-secondary hover:text-[#D14D28] p-1 rounded hover:bg-[#1A1A1A]/5 opacity-0 group-hover:opacity-100 transition-all cursor-pointer"
                        title="Remove from watchlist"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
          
          <p className="text-[9px] text-[#1A1A1A]/40 font-mono uppercase tracking-wider mt-5">
            * Note: Watchlist operates locally inside browser cache using live dynamic simulation.
          </p>
        </div>

        {/* Alert Setup & Active alerts Side-panel */}
        <div className="glass-card rounded-sm p-6 border border-[#1A1A1A]/10 space-y-5">
          <div>
            <h3 className="font-serif text-base font-bold text-[#1A1A1A] flex items-center gap-2 mb-3.5 italic">
              <Bell className="w-4 h-4 text-[#D14D28]" /> Create Price Alert
            </h3>

            <form onSubmit={handleCreateAlert} className="space-y-3">
              <div>
                <label className="block text-[9px] font-bold text-[#1A1A1A]/50 uppercase tracking-widest mb-1.5 font-mono">
                  Asset symbol
                </label>
                <select
                  value={alertSymbol}
                  onChange={(e) => setAlertSymbol(e.target.value)}
                  className="w-full bg-[#EBE9E4] border border-[#1A1A1A]/15 focus:border-[#1A1A1A]/50 text-xs rounded-sm px-3 py-2.5 outline-none text-[#1A1A1A] font-semibold cursor-pointer transition-all"
                  required
                >
                  <option value="">Select a Ticker...</option>
                  {watchlist.map((item) => (
                    <option key={item.symbol} value={item.symbol}>
                      {item.symbol} (Current: ${item.price})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-[9px] font-bold text-[#1A1A1A]/50 uppercase tracking-widest mb-1.5 font-mono">
                  Trigger Price threshold ($USD)
                </label>
                <input
                  type="number"
                  step="any"
                  placeholder="e.g. 68500 or 235"
                  value={alertPrice}
                  onChange={(e) => setAlertPrice(e.target.value === '' ? '' : Number(e.target.value))}
                  className="w-full bg-[#EBE9E4] border border-[#1A1A1A]/15 focus:border-[#1A1A1A]/50 text-xs rounded-sm px-3 py-2.5 outline-none text-[#1A1A1A] font-semibold font-mono transition-all"
                  required
                />
              </div>

              <button
                type="submit"
                className="w-full bg-[#1A1A1A] hover:bg-[#D14D28] text-white py-2.5 rounded-sm text-[10px] uppercase font-bold tracking-widest transition-all cursor-pointer flex items-center justify-center gap-1.5 shadow"
              >
                <Bell className="w-3.5 h-3.5" /> Set Price Alert
              </button>
            </form>
          </div>

          <div className="border-t border-[#1A1A1A]/10 pt-4.5">
            <h4 className="text-[10px] font-bold text-[#1A1A1A]/50 uppercase tracking-widest mb-2.5 font-mono">
              Active Monitoring Alerts ({activeAlerts.length})
            </h4>

            {activeAlerts.length === 0 ? (
              <p className="text-xs text-text-secondary/60 italic text-center py-4 font-serif">
                No active price alerts set. Specify a price alert above to get notified.
              </p>
            ) : (
              <div className="space-y-1.5 max-h-[200px] overflow-y-auto scrollbar-hide">
                {activeAlerts.map((alert, idx) => (
                  <div
                    key={idx}
                    className="flex justify-between items-center bg-[#EBE9E4]/30 px-3 py-2 rounded-sm border border-[#1A1A1A]/10"
                  >
                    <div className="flex flex-col">
                      <span className="text-xs font-bold text-[#1A1A1A]">{alert.symbol}</span>
                      <span className="text-[10px] font-mono text-text-secondary">
                        Trigger: ${alert.target.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                      </span>
                    </div>
                    <button
                      onClick={() => handleRemoveAlert(idx)}
                      className="text-text-secondary hover:text-[#D14D28] p-1 rounded hover:bg-[#1A1A1A]/5 cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

      </div>
    </div>
  );
};
export default WatchlistTab;

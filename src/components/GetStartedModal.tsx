import React, { useState } from 'react';
import { X, Sparkles, Check, ChevronRight, User } from 'lucide-react';

interface GetStartedModalProps {
  onClose: () => void;
  onJoin: (username: string, initials: string, tier: string) => void;
}

export const GetStartedModal: React.FC<GetStartedModalProps> = ({ onClose, onJoin }) => {
  const [username, setUsername] = useState('');
  const [tier, setTier] = useState('Swing Trader');
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!username.trim()) return;

    const initials = username
      .trim()
      .split(' ')
      .map((w) => w[0])
      .slice(0, 2)
      .join('')
      .toUpperCase() || 'GT';

    onJoin(username, initials, tier);
    setIsSuccess(true);
  };

  return (
    <div className="fixed inset-0 bg-black/70 z-100 flex items-center justify-center p-4 backdrop-blur-xs animate-fade-in">
      <div className="bg-[#F5F4F0] border border-[#1A1A1A]/15 rounded-sm w-full max-w-md overflow-hidden flex flex-col shadow-2xl relative animate-in zoom-in-95 duration-200">
        
        {/* Header toolbar */}
        <div className="flex justify-between items-center px-5 py-4 border-b border-[#1A1A1A]/10 bg-[#EBE9E4]">
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-[#D14D28]" />
            <span className="font-serif font-bold text-[#1A1A1A] text-base">
              Join TradingView Community
            </span>
          </div>
          <button
            onClick={onClose}
            className="text-text-secondary hover:text-[#1A1A1A] p-1.5 hover:bg-[#1A1A1A]/5 rounded transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {isSuccess ? (
          <div className="p-8 text-center space-y-6 animate-scale-in">
            <div className="w-14 h-14 bg-[#1E6B50]/10 border border-[#1E6B50]/30 flex items-center justify-center mx-auto text-[#1E6B50] rounded-sm">
              <Check className="w-7 h-7" />
            </div>
            <div>
              <h3 className="font-serif text-xl font-bold text-[#1A1A1A] mb-2 italic">Welcome Aboard, {username}!</h3>
              <p className="text-xs text-text-secondary max-w-sm mx-auto leading-relaxed font-light">
                Your TradingView account was generated locally. You can now publish ideas, comment on charts, and save custom alerts!
              </p>
            </div>
            <button
              onClick={onClose}
              className="bg-[#1A1A1A] hover:bg-[#D14D28] text-white px-8 py-2.5 rounded-sm text-[10px] uppercase font-bold tracking-widest transition-colors cursor-pointer shadow"
            >
              Start Exploring
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="p-6 space-y-5">
            <div className="text-center">
              <p className="text-xs text-[#1A1A1A]/70 max-w-xs mx-auto leading-relaxed font-light">
                Create a local profile to start publishing technical setups, liking ideas, and getting dynamic price alerts.
              </p>
            </div>

            <div>
              <label className="block text-[10px] font-bold text-[#1A1A1A]/50 uppercase tracking-widest mb-1.5 font-mono">
                Trader Handle / Nickname
              </label>
              <div className="relative">
                <User className="absolute left-3 top-2.5 w-4 h-4 text-text-secondary/60" />
                <input
                  type="text"
                  required
                  placeholder="e.g. Rayannsr or Torik2x"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="w-full bg-[#EBE9E4] border border-[#1A1A1A]/15 focus:border-[#1A1A1A]/50 text-xs rounded-sm pl-9 pr-4 py-2.5 outline-none text-[#1A1A1A] transition-all"
                />
              </div>
            </div>

            <div>
              <label className="block text-[10px] font-bold text-[#1A1A1A]/50 uppercase tracking-widest mb-1.5 font-mono">
                Your Trading Strategy Style
              </label>
              <select
                value={tier}
                onChange={(e) => setTier(e.target.value)}
                className="w-full bg-[#EBE9E4] border border-[#1A1A1A]/15 focus:border-[#1A1A1A]/50 text-xs rounded-sm px-3 py-2.5 outline-none text-[#1A1A1A] font-semibold cursor-pointer transition-all"
              >
                <option value="Swing Trader">Swing Trader</option>
                <option value="Intraday Scalper">Intraday Scalper</option>
                <option value="Long Term Investor">Long Term Investor</option>
                <option value="Macro Analyst">Macro Analyst</option>
              </select>
            </div>

            <div className="pt-2">
              <button
                type="submit"
                className="w-full bg-[#1A1A1A] hover:bg-[#D14D28] text-white py-2.5 rounded-sm text-[10px] uppercase font-bold tracking-widest transition-colors flex items-center justify-center gap-1 cursor-pointer shadow-sm"
              >
                Set Profile Handle <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};

export default GetStartedModal;

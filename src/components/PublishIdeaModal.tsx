import React, { useState } from 'react';
import { X, FileText, Send, Check } from 'lucide-react';
import { Idea } from '../types';

interface PublishIdeaModalProps {
  onClose: () => void;
  onPublish: (idea: Omit<Idea, 'id' | 'views' | 'commentsCount' | 'comments' | 'likes' | 'createdAt'>) => void;
}

const PRESET_IMAGES = [
  {
    name: 'Aerospace Setup',
    url: 'https://lh3.googleusercontent.com/aida/AP1WRLuGDa7Nk1GeUG85fnfe3-4vBDzVbyFB9lUuqgXFYWOTSk55U1rw26AQYt0kWlBbARCKOD0u_hA5OfDIif4urFC0Flpx0w0V-THarw8XQzUpdk0MAxgtiQoT8a0mysVzrFu3gOQUddHVIKDDoMVOb2chbAbwrI738YyQSolwtOU9-X8uV3HLhcC65PHyIqmhTge3eXXDdJxeM4Kj1kVRb_SUrJncUTBffOhx-Fq5SVQjSlpcSIU0bJu6',
  },
  {
    name: 'Stock Terminal Analysis',
    url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAkkZj1JPJx1HrEutvaNpX-hDFP7__utqWrFdGU2K-TBu9FSS1IkaT6owJZGht239zYJBBdGqJ6yiZ50Hgw4IRG-skMCdH8tbK7ucFW0q0Jd1EY4RiNYTI3cLPZdBvlUlCGErU5B76ORLA5yx1G57u6Ib0-VZnJ1l3zE4KP2i35UZx921_Q2n0-9-q8ZK_ZUC3a7UJ2dFiuxkpGTm4acGo0zcELQytKO1eBq9vXZ7tuo-tYPTbHdATjDPMODHPIeNPE59vxApubgA',
  },
  {
    name: 'Commodity Fib Setup',
    url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCNDBl0wCiNc9BaOloAH-rFf5qpxfeFpgQZT3ZNs8bRBY1oO8uM5FN6vnpEZOwyKOHZ3vuGBG-eKJHZL6Rp2CLrbw9_aRwCx2WxOtk6hvOrXaa5Re8x0ipVzNMpymJI4hsH1rakFxXmpfWtCs_51oLv2wwQugzbjAyJtlxBW0nNTs5wryQdEYyB94cFe4LjrHanVqUbqh18i-N8FXVfBank0i1-Vz-ExpBo3sIaF-44ddgPIcwPqOhF7rWBW4PWMpvN8XUJMifYAQ',
  },
  {
    name: 'Crypto Cycles Curve',
    url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBzhCF9Fvv8yhwz7lyVS9dDWD8AFZQY0XP3tpM-IupkzT_UuL-sNivrO4-CrlZraYcg2uBhw8hrD9VHGomUcf7qeLCN0MZ60uBHW2Rz9Do25WMQq8mxgjhm4vZXyHi5zHnO7Q_H2FRACabd0scOLjvKm20ppu4Tmej1MZQN9ggdQ7TYVkl5b9XxiSwTTi4Pb76HhSt0948RbI9_oX3Eaq_-XrGPBmC-ekfLGOCQxte1uVvpRyOKzrLzMABBfJtG_AuVnq-JuN_PQg',
  },
  {
    name: 'Gap Imbalance Retest',
    url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDquJAaSz51_7nvzY58z7XR_1-cn4mjeGi_Ur0MyPhAQJQMiKyxlS1yivg8ivqhZ-HtVDcM9aSlC8zgXrl9Mj3olY8tu9f2h68ljlw_Yt9IB0ukZnoDg3Sz-sz8KV-qaDcwK9JiRnChp36OUJc1vFPh1p6YyZMfuLrRKhvsJjNEfFS4xaNZ_MrxZ71FMyLS6GUej7G8dB2BNl3bQbBBSg_33fQskvwvVffQUND8JIogelcYnW7XeAggMMFGxWN4cl6Pr6NohHVgAQ',
  },
];

export const PublishIdeaModal: React.FC<PublishIdeaModalProps> = ({ onClose, onPublish }) => {
  const [ticker, setTicker] = useState('');
  const [title, setTitle] = useState('');
  const [summary, setSummary] = useState('');
  const [description, setDescription] = useState('');
  const [direction, setDirection] = useState<'Long' | 'Short' | 'Neutral'>('Long');
  const [timeframe, setTimeframe] = useState('Daily');
  const [selectedImage, setSelectedImage] = useState(PRESET_IMAGES[0].url);
  const [customImage, setCustomImage] = useState('');
  const [tagsInput, setTagsInput] = useState('');

  const handlePublishSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!ticker || !title || !summary || !description) return;

    const tags = tagsInput
      .split(',')
      .map((t) => t.trim())
      .filter((t) => t.length > 0)
      .map((t) => (t.startsWith('#') ? t : `#${t}`));

    onPublish({
      ticker: ticker.toUpperCase(),
      title,
      summary,
      description,
      direction,
      timeframe,
      image: customImage.trim() || selectedImage,
      author: {
        name: 'Guest Trader',
        initials: 'GT',
      },
      tags: tags.length > 0 ? tags : [`#${ticker.toUpperCase()}`, '#TradingSetup'],
    });
  };

  return (
    <div className="fixed inset-0 bg-black/70 z-100 flex items-center justify-center p-4 backdrop-blur-xs overflow-y-auto animate-fade-in">
      <div className="bg-[#F5F4F0] border border-[#1A1A1A]/15 rounded-sm w-full max-w-2xl max-h-[92vh] overflow-hidden flex flex-col shadow-2xl relative animate-in zoom-in-95 duration-200">
        
        {/* Header Toolbar */}
        <div className="flex justify-between items-center px-5 py-4 border-b border-[#1A1A1A]/10 bg-[#EBE9E4]">
          <div className="flex items-center gap-2">
            <FileText className="w-4 h-4 text-[#D14D28]" />
            <span className="font-serif font-bold text-[#1A1A1A] text-base">
              Publish Community Trading Setup
            </span>
          </div>
          <button
            onClick={onClose}
            className="text-text-secondary hover:text-[#1A1A1A] p-1.5 hover:bg-[#1A1A1A]/5 rounded transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form Container */}
        <form onSubmit={handlePublishSubmit} className="overflow-y-auto p-6 space-y-4 flex-grow scrollbar-hide bg-[#F5F4F0]">
          <div className="grid grid-cols-2 gap-4">
            {/* Ticker Input */}
            <div>
              <label className="block text-[10px] font-bold text-[#1A1A1A]/50 uppercase tracking-widest mb-1.5 font-mono">
                Symbol / Ticker *
              </label>
              <input
                type="text"
                required
                placeholder="e.g. BTCUSD, AAPL, RKLB"
                value={ticker}
                onChange={(e) => setTicker(e.target.value)}
                className="w-full bg-[#EBE9E4] border border-[#1A1A1A]/15 focus:border-[#1A1A1A]/50 text-xs rounded-sm px-3.5 py-2.5 outline-none text-[#1A1A1A] font-semibold tracking-wider uppercase transition-all"
              />
            </div>

            {/* Timeframe selector */}
            <div>
              <label className="block text-[10px] font-bold text-[#1A1A1A]/50 uppercase tracking-widest mb-1.5 font-mono">
                Timeframe
              </label>
              <select
                value={timeframe}
                onChange={(e) => setTimeframe(e.target.value)}
                className="w-full bg-[#EBE9E4] border border-[#1A1A1A]/15 focus:border-[#1A1A1A]/50 text-xs rounded-sm px-3 py-2.5 outline-none text-[#1A1A1A] font-semibold cursor-pointer transition-all"
              >
                <option value="15m">15m Interval</option>
                <option value="1H">1H Interval</option>
                <option value="4H">4H Interval</option>
                <option value="Daily">Daily Chart</option>
                <option value="Weekly">Weekly Chart</option>
                <option value="Monthly">Monthly Chart</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Direction Selection */}
            <div>
              <label className="block text-[10px] font-bold text-[#1A1A1A]/50 uppercase tracking-widest mb-1.5 font-mono">
                Trade Outlook
              </label>
              <div className="flex gap-2">
                {(['Long', 'Short', 'Neutral'] as const).map((dir) => {
                  const active = direction === dir;
                  return (
                    <button
                      key={dir}
                      type="button"
                      onClick={() => setDirection(dir)}
                      className={`flex-1 text-center py-2.5 rounded-sm text-xs font-bold border transition-all cursor-pointer ${
                        active
                          ? dir === 'Long'
                            ? 'bg-[#1E6B50]/15 text-[#1E6B50] border-[#1E6B50]'
                            : dir === 'Short'
                            ? 'bg-[#D14D28]/15 text-[#D14D28] border-[#D14D28]'
                            : 'bg-[#1A1A1A]/10 text-[#1A1A1A] border-[#1A1A1A]/30'
                          : 'bg-[#EBE9E4] border-[#1A1A1A]/10 text-text-secondary hover:text-[#1A1A1A]'
                      }`}
                    >
                      {dir}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Tags Input */}
            <div>
              <label className="block text-[10px] font-bold text-[#1A1A1A]/50 uppercase tracking-widest mb-1.5 font-mono">
                Hashtags
              </label>
              <input
                type="text"
                placeholder="e.g. macro2026, breakout (comma separated)"
                value={tagsInput}
                onChange={(e) => setTagsInput(e.target.value)}
                className="w-full bg-[#EBE9E4] border border-[#1A1A1A]/15 focus:border-[#1A1A1A]/50 text-xs rounded-sm px-3.5 py-2.5 outline-none text-[#1A1A1A] transition-all"
              />
            </div>
          </div>

          {/* Title */}
          <div>
            <label className="block text-[10px] font-bold text-[#1A1A1A]/50 uppercase tracking-widest mb-1.5 font-mono">
              Idea Title *
            </label>
            <input
              type="text"
              required
              placeholder="e.g. RKLB consolidates at critical daily support zone"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full bg-[#EBE9E4] border border-[#1A1A1A]/15 focus:border-[#1A1A1A]/50 text-xs rounded-sm px-3.5 py-2.5 outline-none text-[#1A1A1A] font-bold transition-all"
            />
          </div>

          {/* Short Summary */}
          <div>
            <label className="block text-[10px] font-bold text-[#1A1A1A]/50 uppercase tracking-widest mb-1.5 font-mono">
              Brief Pitch / Summary *
            </label>
            <input
              type="text"
              required
              placeholder="Write a 1-2 sentence preview description."
              value={summary}
              onChange={(e) => setSummary(e.target.value)}
              className="w-full bg-[#EBE9E4] border border-[#1A1A1A]/15 focus:border-[#1A1A1A]/50 text-xs rounded-sm px-3.5 py-2.5 outline-none text-[#1A1A1A] transition-all"
            />
          </div>

          {/* In-depth commentary */}
          <div>
            <label className="block text-[10px] font-bold text-[#1A1A1A]/50 uppercase tracking-widest mb-1.5 font-mono">
              Detailed Technical Commentary / Analysis *
            </label>
            <textarea
              required
              rows={4}
              placeholder="Write out your full breakdown, support/resistance targets, invalidations, and fundamental details..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full bg-[#EBE9E4] border border-[#1A1A1A]/15 focus:border-[#1A1A1A]/50 text-xs rounded-sm px-3.5 py-2.5 outline-none text-[#1A1A1A] transition-all resize-none"
            />
          </div>

          {/* Chart Image presets selection */}
          <div>
            <label className="block text-[10px] font-bold text-[#1A1A1A]/50 uppercase tracking-widest mb-1.5 font-mono">
              Chart Visual Mock Selection
              <span className="ml-1 text-[9px] font-normal italic lowercase">(monograph graphic placeholders)</span>
            </label>
            <div className="grid grid-cols-5 gap-2.5">
              {PRESET_IMAGES.map((img, i) => {
                const isSelected = selectedImage === img.url && !customImage;
                return (
                  <button
                    key={i}
                    type="button"
                    onClick={() => {
                      setSelectedImage(img.url);
                      setCustomImage('');
                    }}
                    className={`relative rounded-sm overflow-hidden aspect-video border cursor-pointer hover:opacity-100 transition-all ${
                      isSelected ? 'border-[#1A1A1A] opacity-100 ring-1 ring-[#1A1A1A]/30' : 'border-[#1A1A1A]/10 opacity-60'
                    }`}
                  >
                    <img src={img.url} alt={img.name} className="w-full h-full object-cover grayscale" referrerPolicy="no-referrer" />
                    {isSelected && (
                      <div className="absolute inset-0 bg-[#1A1A1A]/20 flex items-center justify-center">
                        <Check className="w-4 h-4 text-white font-bold" />
                      </div>
                    )}
                  </button>
                );
              })}
            </div>
            
            <div className="mt-3">
              <span className="text-[10px] text-text-secondary font-mono uppercase tracking-widest block mb-1">
                Or supply custom image link:
              </span>
              <input
                type="url"
                placeholder="https://example.com/your-chart-screenshot.png"
                value={customImage}
                onChange={(e) => setCustomImage(e.target.value)}
                className="w-full bg-[#EBE9E4] border border-[#1A1A1A]/15 focus:border-[#1A1A1A]/50 text-xs rounded-sm px-3 py-2 outline-none text-[#1A1A1A] transition-all font-mono"
              />
            </div>
          </div>

          {/* Submit button */}
          <div className="pt-4 border-t border-[#1A1A1A]/10 flex justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="bg-[#EBE9E4] hover:bg-[#1A1A1A]/5 border border-[#1A1A1A]/15 text-[#1A1A1A] px-5 py-2.5 rounded-sm text-[10px] uppercase font-bold tracking-widest transition-all cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="bg-[#1A1A1A] hover:bg-[#D14D28] text-white px-6 py-2.5 rounded-sm text-[10px] uppercase font-bold tracking-widest transition-all cursor-pointer flex items-center gap-1.5 shadow"
            >
              <Send className="w-3.5 h-3.5" /> Publish Setup
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default PublishIdeaModal;

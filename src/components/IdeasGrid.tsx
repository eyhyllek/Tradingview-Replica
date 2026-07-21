import React, { useState } from 'react';
import { Idea } from '../types';
import { Eye, MessageSquare, Heart, ArrowUpRight, ArrowDownRight, RefreshCw } from 'lucide-react';

interface IdeasGridProps {
  ideas: Idea[];
  onSelectIdea: (idea: Idea) => void;
  onLikeIdea: (id: string, e: React.MouseEvent) => void;
  activeFilter: 'editors' | 'popular' | 'new';
  setActiveFilter: (filter: 'editors' | 'popular' | 'new') => void;
}

export const IdeasGrid: React.FC<IdeasGridProps> = ({
  ideas,
  onSelectIdea,
  onLikeIdea,
  activeFilter,
  setActiveFilter,
}) => {
  return (
    <section className="mb-8">
      {/* Tab Filter Control Bar */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-3 mb-6 border-b border-[#1A1A1A]/10 pb-3">
        <h2 className="font-serif text-2xl font-bold text-[#1A1A1A] tracking-tight">
          Community Ideas
        </h2>
        <div className="flex gap-4 sm:gap-6 overflow-x-auto scrollbar-hide w-full sm:w-auto">
          <button
            onClick={() => setActiveFilter('editors')}
            className={`font-mono text-[10px] uppercase tracking-widest whitespace-nowrap pb-1.5 cursor-pointer transition-all ${
              activeFilter === 'editors'
                ? 'text-[#1A1A1A] border-b border-[#1A1A1A] font-bold'
                : 'text-text-secondary hover:text-[#1A1A1A]'
            }`}
          >
            Editors' picks
          </button>
          <button
            onClick={() => setActiveFilter('popular')}
            className={`font-mono text-[10px] uppercase tracking-widest whitespace-nowrap pb-1.5 cursor-pointer transition-all ${
              activeFilter === 'popular'
                ? 'text-[#1A1A1A] border-b border-[#1A1A1A] font-bold'
                : 'text-text-secondary hover:text-[#1A1A1A]'
            }`}
          >
            Popular
          </button>
          <button
            onClick={() => setActiveFilter('new')}
            className={`font-mono text-[10px] uppercase tracking-widest whitespace-nowrap pb-1.5 cursor-pointer transition-all ${
              activeFilter === 'new'
                ? 'text-[#1A1A1A] border-b border-[#1A1A1A] font-bold'
                : 'text-text-secondary hover:text-[#1A1A1A]'
            }`}
          >
            More / New
          </button>
        </div>
      </div>

      {ideas.length === 0 ? (
        <div className="glass-card rounded-xl p-12 text-center flex flex-col items-center justify-center border border-outline-variant/30">
          <p className="text-sm text-text-secondary mb-4">No ideas match your current search query or filter.</p>
          <button
            onClick={() => setActiveFilter('editors')}
            className="text-xs font-semibold text-primary-container hover:underline cursor-pointer"
          >
            Reset filter to Editors' Picks
          </button>
        </div>
      ) : (
        /* Ideas Bento Grid */
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {ideas.map((idea) => {
            const isLong = idea.direction === 'Long';
            const isShort = idea.direction === 'Short';
            const isLargeSpan = idea.id === 'btc-big-drop'; // Bitcoin spans 2 cols

            return (
              <div
                key={idea.id}
                onClick={() => onSelectIdea(idea)}
                className={`glass-card rounded-sm overflow-hidden flex flex-col group hover:border-[#1A1A1A]/40 hover:shadow-md hover:-translate-y-0.5 transition-all duration-300 cursor-pointer ${
                  isLargeSpan ? 'lg:col-span-2' : ''
                }`}
              >
                {/* Horizontal configuration for the large span item */}
                <div className={`flex flex-col h-full ${isLargeSpan ? 'md:flex-row' : ''}`}>
                  {/* Card Image Area */}
                  <div
                    className={`relative overflow-hidden bg-background-surface ${
                      isLargeSpan ? 'w-full md:w-1/2 h-48 md:h-full min-h-[220px]' : 'h-48 w-full'
                    }`}
                  >
                    <img
                      className="w-full h-full object-cover grayscale-15 group-hover:grayscale-0 group-hover:scale-101 transition-all duration-500"
                      src={idea.image}
                      alt={idea.title}
                      referrerPolicy="no-referrer"
                    />
                    
                    {/* Badge Overlay */}
                    <div className="absolute top-3 right-3 flex gap-1.5 z-10">
                      <span
                        className={`px-2 py-0.5 rounded-sm text-[9px] font-bold uppercase tracking-wider backdrop-blur-md ${
                          isLong
                            ? 'bg-[#1E6B50]/15 text-[#1E6B50] border border-[#1E6B50]/30'
                            : isShort
                            ? 'bg-[#D14D28]/15 text-[#D14D28] border border-[#D14D28]/30'
                            : 'bg-background-subtle/80 text-[#1A1A1A]'
                        }`}
                      >
                        {idea.direction}
                      </span>
                      <span className="bg-[#F5F4F0]/95 text-[#1A1A1A] px-2 py-0.5 rounded-sm text-[9px] font-bold uppercase tracking-wider border border-[#1A1A1A]/10 shadow-sm">
                        {idea.ticker}
                      </span>
                    </div>

                    {isLargeSpan && (
                      <div className="absolute inset-0 bg-gradient-to-r from-transparent to-[#F5F4F0]/90 hidden md:block" />
                    )}
                  </div>

                  {/* Card Info Area */}
                  <div
                    className={`p-6 flex-grow flex flex-col justify-between ${
                      isLargeSpan ? 'md:w-1/2' : ''
                    }`}
                  >
                    <div>
                      {/* Subtitle / Timeframe info */}
                      <div className="flex items-center gap-2 mb-2.5 text-[9px] text-[#1A1A1A]/40 uppercase font-mono font-bold tracking-widest">
                        <span>{idea.timeframe} View</span>
                        <span>•</span>
                        <span>{idea.createdAt}</span>
                      </div>

                      {/* Heading */}
                      <h3
                        className={`font-serif font-bold text-[#1A1A1A] group-hover:text-[#D14D28] transition-colors leading-snug mb-2.5 ${
                          isLargeSpan ? 'text-xl md:text-2xl font-normal italic' : 'text-base sm:text-lg'
                        }`}
                      >
                        {idea.title}
                      </h3>

                      {/* Brief text */}
                      <p className="text-text-secondary text-xs line-clamp-3 mb-5 leading-relaxed font-light">
                        {idea.summary}
                      </p>
                    </div>

                    {/* Footer Metrics & Author */}
                    <div className="mt-auto pt-3.5 border-t border-[#1A1A1A]/10 flex justify-between items-center">
                      <div className="flex items-center gap-2">
                        {idea.author.avatarUrl ? (
                          <img
                            src={idea.author.avatarUrl}
                            alt={idea.author.name}
                            className="w-5 h-5 rounded-sm object-cover border border-[#1A1A1A]/10"
                            referrerPolicy="no-referrer"
                          />
                        ) : (
                          <div className="w-5 h-5 rounded-sm bg-[#1A1A1A] flex items-center justify-center text-[9px] font-bold text-white">
                            {idea.author.initials}
                          </div>
                        )}
                        <span className="text-[11px] font-bold text-[#1A1A1A]/80">
                          by {idea.author.name}
                        </span>
                      </div>

                      <div className="flex items-center gap-3 text-text-secondary">
                        <span className="flex items-center gap-1 text-[10px] font-mono">
                          <Eye className="w-3.5 h-3.5 text-[#1A1A1A]/40" />
                          {(idea.views / 1000).toFixed(1)}k
                        </span>
                        <span className="flex items-center gap-1 text-[10px] font-mono">
                          <MessageSquare className="w-3.5 h-3.5 text-[#1A1A1A]/40" />
                          {idea.commentsCount}
                        </span>
                        <button
                          onClick={(e) => onLikeIdea(idea.id, e)}
                          className={`flex items-center gap-1 text-[10px] transition-colors p-1 rounded-sm hover:bg-[#1A1A1A]/5 cursor-pointer font-mono ${
                            idea.likedByUser ? 'text-[#D14D28] font-bold' : 'hover:text-[#D14D28]'
                          }`}
                        >
                          <Heart
                            className={`w-3.5 h-3.5 ${
                              idea.likedByUser ? 'fill-[#D14D28] text-[#D14D28]' : ''
                            }`}
                          />
                          {idea.likes}
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
};
export default IdeasGrid;

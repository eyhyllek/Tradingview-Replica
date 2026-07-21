import React, { useState } from 'react';
import { Idea } from '../types';
import { X, Heart, Eye, MessageSquare, Send, Calendar, Flame, TrendingUp, TrendingDown } from 'lucide-react';

interface IdeaDetailModalProps {
  idea: Idea;
  onClose: () => void;
  onLike: (id: string) => void;
  onAddComment: (id: string, content: string) => void;
}

export const IdeaDetailModal: React.FC<IdeaDetailModalProps> = ({
  idea,
  onClose,
  onLike,
  onAddComment,
}) => {
  const [commentText, setCommentText] = useState('');

  const handleSubmitComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!commentText.trim()) return;
    onAddComment(idea.id, commentText);
    setCommentText('');
  };

  const isLong = idea.direction === 'Long';
  const isShort = idea.direction === 'Short';

  return (
    <div className="fixed inset-0 bg-black/70 z-100 flex items-center justify-center p-4 backdrop-blur-xs overflow-y-auto animate-fade-in">
      <div className="bg-[#F5F4F0] border border-[#1A1A1A]/15 rounded-sm w-full max-w-4xl max-h-[92vh] overflow-hidden flex flex-col shadow-2xl relative animate-in zoom-in-95 duration-200">
        
        {/* Header toolbar */}
        <div className="flex justify-between items-center px-5 py-4 border-b border-[#1A1A1A]/10 bg-[#EBE9E4]">
          <div className="flex items-center gap-2">
            <span
              className={`px-2 py-0.5 rounded-sm text-[9px] font-bold uppercase tracking-wider ${
                isLong
                  ? 'bg-[#1E6B50]/15 text-[#1E6B50] border border-[#1E6B50]/20'
                  : isShort
                  ? 'bg-[#D14D28]/15 text-[#D14D28] border border-[#D14D28]/20'
                  : 'bg-[#1A1A1A]/10 text-text-primary'
              }`}
            >
              {idea.direction}
            </span>
            <span className="bg-[#F5F4F0] text-[#1A1A1A] px-2 py-0.5 rounded-sm text-[9px] font-bold uppercase border border-[#1A1A1A]/10 font-mono">
              {idea.ticker}
            </span>
            <span className="text-[10px] text-text-secondary font-mono uppercase tracking-widest hidden sm:inline">
              • {idea.timeframe} Chart View
            </span>
          </div>
          <button
            onClick={onClose}
            className="text-text-secondary hover:text-[#1A1A1A] p-1.5 hover:bg-[#1A1A1A]/5 rounded transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable contents area */}
        <div className="overflow-y-auto p-6 space-y-6 flex-grow scrollbar-hide bg-[#F5F4F0]">
          {/* Main Title & Author */}
          <div>
            <h1 className="font-serif text-2xl sm:text-3xl font-bold text-[#1A1A1A] leading-tight mb-4">
              {idea.title}
            </h1>
            <div className="flex justify-between items-center flex-wrap gap-4 border-b border-[#1A1A1A]/10 pb-4">
              <div className="flex items-center gap-3">
                {idea.author.avatarUrl ? (
                  <img
                    src={idea.author.avatarUrl}
                    alt={idea.author.name}
                    className="w-8 h-8 rounded-sm object-cover border border-[#1A1A1A]/10"
                    referrerPolicy="no-referrer"
                  />
                ) : (
                  <div className="w-8 h-8 rounded-sm bg-[#1A1A1A] flex items-center justify-center text-xs font-bold text-white">
                    {idea.author.initials}
                  </div>
                )}
                <div>
                  <p className="text-xs font-bold text-[#1A1A1A]">by {idea.author.name}</p>
                  <p className="text-[10px] text-text-secondary font-mono uppercase tracking-wider">published {idea.createdAt}</p>
                </div>
              </div>

              {/* Stat indicators */}
              <div className="flex items-center gap-4 text-text-secondary">
                <span className="flex items-center gap-1.5 text-xs font-semibold font-mono">
                  <Eye className="w-4 h-4 text-[#1A1A1A]/40" />
                  {idea.views.toLocaleString()} views
                </span>
                <span className="flex items-center gap-1.5 text-xs font-semibold font-mono">
                  <MessageSquare className="w-4 h-4 text-[#1A1A1A]/40" />
                  {idea.commentsCount} comments
                </span>
                <button
                  onClick={() => onLike(idea.id)}
                  className={`flex items-center gap-1.5 text-xs font-bold transition-all px-3 py-1.5 rounded-sm cursor-pointer border ${
                    idea.likedByUser
                      ? 'bg-[#D14D28]/15 text-[#D14D28] border-[#D14D28]/30'
                      : 'bg-[#EBE9E4] hover:bg-[#1A1A1A]/5 text-[#1A1A1A] border-[#1A1A1A]/10'
                  }`}
                >
                  <Heart className={`w-3.5 h-3.5 ${idea.likedByUser ? 'fill-[#D14D28] text-[#D14D28]' : ''}`} />
                  {idea.likes} {idea.likedByUser ? 'Liked!' : 'Like'}
                </button>
              </div>
            </div>
          </div>

          {/* Technical Analysis Chart Panel */}
          <div className="relative rounded-sm overflow-hidden bg-[#BCB8B1] border border-[#1A1A1A]/15 p-1">
            <div className="absolute top-4 left-5 z-10 flex items-center gap-2">
              <span className="font-mono text-xs font-bold text-[#1A1A1A] bg-[#F5F4F0]/95 px-2 py-0.5 rounded-sm border border-[#1A1A1A]/15 shadow-sm">
                {idea.ticker}
              </span>
              <span className="text-[9px] bg-[#1A1A1A] text-white px-1.5 py-0.5 rounded-sm font-bold uppercase tracking-wider">
                {idea.timeframe}
              </span>
            </div>
            <img
              src={idea.image}
              alt="TradingView Setup Chart"
              className="w-full h-auto object-cover max-h-[350px] md:max-h-[420px] rounded-sm grayscale-5 hover:grayscale-0 transition-all duration-300"
              referrerPolicy="no-referrer"
            />
            {/* Dynamic decorative trend angle indicator */}
            <div className="absolute bottom-4 right-5 bg-[#F5F4F0]/95 text-[9px] font-bold px-2.5 py-1 rounded-sm border border-[#1A1A1A]/15 flex items-center gap-1.5 shadow-sm">
              {isLong ? (
                <>
                  <TrendingUp className="w-3.5 h-3.5 text-[#1E6B50]" />
                  <span className="text-[#1E6B50] font-mono tracking-wider uppercase">Bullish Structure</span>
                </>
              ) : (
                <>
                  <TrendingDown className="w-3.5 h-3.5 text-[#D14D28]" />
                  <span className="text-[#D14D28] font-mono tracking-wider uppercase">Bearish Structure</span>
                </>
              )}
            </div>
          </div>

          {/* Analysis Details Description Text */}
          <div className="space-y-4">
            <h3 className="font-mono text-[10px] font-bold text-[#1A1A1A]/50 uppercase tracking-widest flex items-center gap-2 border-b border-[#1A1A1A]/10 pb-2">
              <Flame className="w-4 h-4 text-[#D14D28]" /> Technical Commentary
            </h3>
            <div className="text-sm text-text-primary leading-relaxed whitespace-pre-wrap font-serif space-y-4 pr-2">
              {idea.description}
            </div>
          </div>

          {/* Tags */}
          <div className="flex flex-wrap gap-2 pt-2">
            {idea.tags.map((tag) => (
              <span
                key={tag}
                className="bg-[#EBE9E4] hover:bg-[#1A1A1A]/5 border border-[#1A1A1A]/15 px-2.5 py-1 rounded-sm text-xs text-text-secondary font-mono tracking-wide transition-colors cursor-pointer"
              >
                {tag}
              </span>
            ))}
          </div>

          {/* Comments section */}
          <div className="space-y-4 pt-6 border-t border-[#1A1A1A]/10">
            <h3 className="font-serif text-lg font-bold text-[#1A1A1A] flex items-center gap-2 italic">
              <MessageSquare className="w-4 h-4 text-[#D14D28]" /> Discussion ({idea.comments.length})
            </h3>

            {/* Comment Form */}
            <form onSubmit={handleSubmitComment} className="flex gap-2">
              <input
                type="text"
                placeholder="Share your perspective on this setup..."
                value={commentText}
                onChange={(e) => setCommentText(e.target.value)}
                className="flex-grow bg-[#EBE9E4] border border-[#1A1A1A]/15 focus:border-[#1A1A1A]/50 text-xs rounded-sm px-4 py-3 outline-none text-[#1A1A1A] transition-all placeholder:text-text-secondary/40"
              />
              <button
                type="submit"
                className="bg-[#1A1A1A] hover:bg-[#D14D28] text-white p-3 rounded-sm transition-colors cursor-pointer flex items-center justify-center shadow"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>

            {/* Comments Feed List */}
            <div className="space-y-3.5 mt-4">
              {idea.comments.length === 0 ? (
                <p className="text-xs text-text-secondary/60 italic text-center py-4 font-serif">
                  No commentary posted yet. Be the first to share your opinion!
                </p>
              ) : (
                idea.comments.map((comment) => (
                  <div
                    key={comment.id}
                    className="bg-[#EBE9E4]/40 border border-[#1A1A1A]/10 rounded-sm p-4 space-y-2 hover:bg-[#EBE9E4]/60 transition-all"
                  >
                    <div className="flex justify-between items-center">
                      <div className="flex items-center gap-2">
                        <div className="w-6 h-6 rounded-sm bg-[#1A1A1A] flex items-center justify-center text-[9px] font-bold text-white">
                          {comment.initials}
                        </div>
                        <span className="text-xs font-bold text-[#1A1A1A]">{comment.author}</span>
                      </div>
                      <span className="text-[10px] text-text-secondary/70 flex items-center gap-1 font-mono uppercase tracking-wider">
                        <Calendar className="w-3 h-3 text-text-secondary/50" />
                        {comment.timestamp}
                      </span>
                    </div>
                    <p className="text-xs text-[#1A1A1A]/80 leading-relaxed pl-8 font-serif">
                      {comment.content}
                    </p>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
        
        {/* Footer info panel */}
        <div className="bg-[#EBE9E4] border-t border-[#1A1A1A]/10 px-6 py-4 text-[10px] text-text-secondary flex justify-between items-center font-mono">
          <span>TradingView Ideas Sandbox • Published under license Creative Commons BY-NC-ND</span>
          <span className="font-bold text-[#1E6B50] uppercase tracking-wider">● Market Status: Active</span>
        </div>
      </div>
    </div>
  );
};

export default IdeaDetailModal;

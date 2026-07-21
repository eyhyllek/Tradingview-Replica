import React, { useState, useEffect } from 'react';
import { Idea, Ticker } from './types';
import { INITIAL_IDEAS, INITIAL_TICKERS } from './data';
import TickerRibbon from './components/TickerRibbon';
import Header from './components/Header';
import Hero from './components/Hero';
import IdeasGrid from './components/IdeasGrid';
import IdeaDetailModal from './components/IdeaDetailModal';
import PublishIdeaModal from './components/PublishIdeaModal';
import WatchlistTab from './components/WatchlistTab';
import ChartTab from './components/ChartTab';
import ExploreTab from './components/ExploreTab';
import GetStartedModal from './components/GetStartedModal';
import Footer from './components/Footer';
import BottomNav from './components/BottomNav';

export default function App() {
  const [activeTab, setActiveTab] = useState<string>('ideas');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [activeFilter, setActiveFilter] = useState<'editors' | 'popular' | 'new'>('editors');
  const [isPublishOpen, setIsPublishOpen] = useState(false);
  const [isGetStartedOpen, setIsGetStartedOpen] = useState(false);
  const [selectedIdea, setSelectedIdea] = useState<Idea | null>(null);

  // Load custom user profile
  const [currentUser, setCurrentUser] = useState<{ name: string; initials: string; tier: string } | null>(() => {
    const saved = localStorage.getItem('tradingview_current_user');
    return saved ? JSON.parse(saved) : null;
  });

  // Load ideas with local persistence to preserve custom user setups
  const [ideas, setIdeas] = useState<Idea[]>(() => {
    const saved = localStorage.getItem('tradingview_custom_ideas');
    if (saved) return JSON.parse(saved);
    return INITIAL_IDEAS;
  });

  // Sync ideas to localStorage
  useEffect(() => {
    localStorage.setItem('tradingview_custom_ideas', JSON.stringify(ideas));
  }, [ideas]);

  // Handle setting profile user details
  const handleUserJoin = (name: string, initials: string, tier: string) => {
    const profile = { name, initials, tier };
    setCurrentUser(profile);
    localStorage.setItem('tradingview_current_user', JSON.stringify(profile));
  };

  // Add Comment to an idea
  const handleAddComment = (ideaId: string, commentContent: string) => {
    setIdeas((prevIdeas) => {
      const updated = prevIdeas.map((idea) => {
        if (idea.id === ideaId) {
          const newComment = {
            id: String(Date.now()),
            author: currentUser ? currentUser.name : 'Guest Trader',
            initials: currentUser ? currentUser.initials : 'GT',
            content: commentContent,
            timestamp: 'Just now',
          };
          return {
            ...idea,
            commentsCount: idea.commentsCount + 1,
            comments: [newComment, ...idea.comments],
          };
        }
        return idea;
      });
      
      // Update selectedIdea modal details as well to show comment instantly
      const updatedSelected = updated.find((idea) => idea.id === ideaId);
      if (updatedSelected) {
        setSelectedIdea(updatedSelected);
      }
      return updated;
    });
  };

  // Handle Liking / Voting an idea
  const handleLikeIdea = (ideaId: string, e?: React.MouseEvent) => {
    if (e) {
      e.stopPropagation(); // prevent card click
    }
    setIdeas((prevIdeas) => {
      const updated = prevIdeas.map((idea) => {
        if (idea.id === ideaId) {
          const alreadyLiked = idea.likedByUser;
          return {
            ...idea,
            likedByUser: !alreadyLiked,
            likes: alreadyLiked ? idea.likes - 1 : idea.likes + 1,
          };
        }
        return idea;
      });

      const updatedSelected = updated.find((idea) => idea.id === ideaId);
      if (updatedSelected) {
        setSelectedIdea(updatedSelected);
      }
      return updated;
    });
  };

  // Handle Publishing a new Setup
  const handlePublishSetup = (newSetup: Omit<Idea, 'id' | 'views' | 'commentsCount' | 'comments' | 'likes' | 'createdAt'>) => {
    const freshIdea: Idea = {
      ...newSetup,
      id: `custom-setup-${Date.now()}`,
      views: 100 + Math.floor(Math.random() * 200),
      commentsCount: 0,
      likes: 0,
      comments: [],
      createdAt: new Date().toISOString().split('T')[0],
      author: {
        name: currentUser ? currentUser.name : newSetup.author.name,
        initials: currentUser ? currentUser.initials : newSetup.author.initials,
      },
    };

    setIdeas((prev) => [freshIdea, ...prev]);
    setIsPublishOpen(false);
    setActiveTab('ideas');
    setActiveFilter('new'); // highlight the uploaded new content instantly!
  };

  // Select a hashtag from explores/trends to search instantly
  const handleSelectHashtag = (hashtag: string) => {
    setSearchQuery(hashtag);
    setActiveTab('ideas');
  };

  // Select a ticker from ticker tape or movers list
  const handleSelectTicker = (ticker: Ticker) => {
    // Dynamically filter ideas by symbol or switch view
    setSearchQuery(ticker.symbol);
    setActiveTab('ideas');
  };

  // Filter ideas based on search query AND active pick tabs
  const filteredIdeas = ideas.filter((idea) => {
    const matchesSearch =
      searchQuery === '' ||
      idea.ticker.toLowerCase().includes(searchQuery.toLowerCase()) ||
      idea.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      idea.tags.some((tag) => tag.toLowerCase().includes(searchQuery.toLowerCase())) ||
      idea.author.name.toLowerCase().includes(searchQuery.toLowerCase());

    if (!matchesSearch) return false;

    // Apply pick categories
    if (activeFilter === 'editors') {
      // Show default preset ideas first
      return ['rklb-trend-following', 'apple-breakout', 'ukoilsplit-fibonacci', 'btc-big-drop', 'nasdaq-pullback'].includes(idea.id);
    } else if (activeFilter === 'popular') {
      // Sort or filter by high view count / likes
      return idea.likes >= 40;
    } else {
      // More / custom setups
      return true;
    }
  });

  return (
    <div className="min-h-screen bg-background-main text-on-surface flex flex-col font-sans select-none pb-16 md:pb-0">
      
      {/* Top AppBar */}
      <Header
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        onOpenPublish={() => setIsPublishOpen(true)}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        onOpenGetStarted={() => setIsGetStartedOpen(true)}
        currentUser={currentUser}
      />

      {/* Scrolling Stock Ribbon */}
      <TickerRibbon tickers={INITIAL_TICKERS} onSelectTicker={handleSelectTicker} />

      {/* Primary content view container */}
      <main className="flex-grow pt-[100px] max-w-7xl mx-auto w-full px-4 sm:px-6">
        
        {activeTab === 'ideas' && (
          <div className="animate-fade-in duration-300">
            {/* Show landing hero if search or category is empty */}
            {!searchQuery && <Hero onOpenGetStarted={() => setIsGetStartedOpen(true)} />}
            
            {/* Main Community grid */}
            <IdeasGrid
              ideas={filteredIdeas}
              onSelectIdea={setSelectedIdea}
              onLikeIdea={handleLikeIdea}
              activeFilter={activeFilter}
              setActiveFilter={setActiveFilter}
            />
          </div>
        )}

        {activeTab === 'chart' && (
          <div className="py-4 animate-fade-in duration-300">
            <h2 className="font-headline text-lg sm:text-xl font-bold text-on-surface mb-4 tracking-tight">
              Interactive Trading terminal
            </h2>
            <ChartTab tickers={INITIAL_TICKERS} />
          </div>
        )}

        {activeTab === 'watchlist' && (
          <div className="py-4 animate-fade-in duration-300">
            <h2 className="font-headline text-lg sm:text-xl font-bold text-on-surface mb-4 tracking-tight">
              Watchlist Dashboard
            </h2>
            <WatchlistTab initialTickers={INITIAL_TICKERS} />
          </div>
        )}

        {activeTab === 'explore' && (
          <div className="py-4 animate-fade-in duration-300">
            <h2 className="font-headline text-lg sm:text-xl font-bold text-on-surface mb-4 tracking-tight">
              Market Explorer
            </h2>
            <ExploreTab
              onSelectHashtag={handleSelectHashtag}
              onSelectTicker={handleSelectTicker}
            />
          </div>
        )}

      </main>

      {/* Responsive Desktop Footer */}
      <Footer setActiveTab={setActiveTab} onOpenGetStarted={() => setIsGetStartedOpen(true)} />

      {/* Responsive Mobile Bottom Navigation Menu */}
      <BottomNav
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        onOpenMenu={() => setIsGetStartedOpen(true)}
      />

      {/* Modals & Dialog Portals */}
      
      {/* 1. Idea Details Dialog */}
      {selectedIdea && (
        <IdeaDetailModal
          idea={selectedIdea}
          onClose={() => setSelectedIdea(null)}
          onLike={handleLikeIdea}
          onAddComment={handleAddComment}
        />
      )}

      {/* 2. Publish New setup Dialog */}
      {isPublishOpen && (
        <PublishIdeaModal
          onClose={() => setIsPublishOpen(false)}
          onPublish={handlePublishSetup}
        />
      )}

      {/* 3. Welcome / Join Profile Dialog */}
      {isGetStartedOpen && (
        <GetStartedModal
          onClose={() => setIsGetStartedOpen(false)}
          onJoin={handleUserJoin}
        />
      )}

    </div>
  );
}

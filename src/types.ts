export interface Author {
  name: string;
  avatarUrl?: string;
  initials: string;
}

export interface Comment {
  id: string;
  author: string;
  avatarUrl?: string;
  initials: string;
  content: string;
  timestamp: string;
}

export interface Idea {
  id: string;
  title: string;
  summary: string;
  description: string;
  image: string;
  author: Author;
  ticker: string;
  direction: 'Long' | 'Short' | 'Neutral';
  views: number;
  commentsCount: number;
  comments: Comment[];
  likes: number;
  likedByUser?: boolean;
  timeframe: string;
  createdAt: string;
  tags: string[];
}

export interface Ticker {
  symbol: string;
  name: string;
  price: number;
  change: number;
  changePercent: number;
  high: number;
  low: number;
  volume: string;
}

export interface WatchlistItem {
  symbol: string;
  name: string;
  price: number;
  change: number;
  changePercent: number;
  alertPrice?: number;
}

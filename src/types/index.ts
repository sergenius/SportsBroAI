export interface User {
  id: string;
  name: string;
  avatar: string;
  level: string;
  bankroll: number;
  profit: number;
  accuracy: number;
}

export interface Bet {
  id: string;
  match: string;
  type: string;
  odds: number;
  amount: number;
  status: 'active' | 'won' | 'lost';
  sport: string;
  league: string;
}

export interface Match {
  id: string;
  homeTeam: string;
  awayTeam: string;
  homeScore: number;
  awayScore: number;
  league: string;
  status: 'live' | 'upcoming' | 'finished';
  time: string;
  odds: {
    home: number;
    draw: number;
    away: number;
  };
}

export interface Notification {
  id: string;
  title: string;
  message: string;
  type: 'info' | 'success' | 'warning' | 'error';
  timestamp: Date;
  read: boolean;
}

export interface Task {
  id: string;
  title: string;
  description: string;
  reward: number;
  completed: boolean;
  type: 'daily' | 'weekly' | 'achievement';
}

export interface Strategy {
  id: string;
  name: string;
  description: string;
  creator: string;
  followers: number;
  winRate: number;
  profit: number;
  isFollowing: boolean;
  recentTips: Tip[];
  performance: PerformanceData[];
}

export interface Tip {
  id: string;
  match: string;
  prediction: string;
  odds: number;
  confidence: number;
  status: 'pending' | 'won' | 'lost';
  date: Date;
}

export interface PerformanceData {
  date: string;
  value: number;
}

export interface Transaction {
  id: string;
  type: 'deposit' | 'withdrawal' | 'bet' | 'win';
  amount: number;
  status: 'pending' | 'completed' | 'failed';
  date: Date;
  method?: string;
  description: string;
}

export interface PaymentMethod {
  id: string;
  name: string;
  type: 'card' | 'bank' | 'crypto' | 'ewallet';
  icon: string;
  minAmount: number;
  maxAmount: number;
  processingTime: string;
}

export interface Referral {
  id: string;
  name: string;
  email: string;
  joinDate: Date;
  status: 'active' | 'inactive';
  commission: number;
}

export interface Subscription {
  id: string;
  name: string;
  price: number;
  duration: string;
  features: string[];
  isPopular?: boolean;
  discount?: number;
}

export interface MatchDetail extends Match {
  description: string;
  venue: string;
  weather?: string;
  headToHead: {
    homeWins: number;
    awayWins: number;
    draws: number;
  };
  teamStats: {
    home: TeamStats;
    away: TeamStats;
  };
  availableBets: BetType[];
  aiPrediction: {
    prediction: string;
    confidence: number;
    reasoning: string[];
  };
}

export interface TeamStats {
  form: string;
  goalsFor: number;
  goalsAgainst: number;
  possession: number;
  shots: number;
  corners: number;
}

export interface BetType {
  id: string;
  name: string;
  options: BetOption[];
}

export interface BetOption {
  id: string;
  name: string;
  odds: number;
}
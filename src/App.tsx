import React, { useState } from 'react';
import Layout from './components/Layout';
import Dashboard from './components/Dashboard';
import LiveBetting from './components/LiveBetting';
import Analytics from './components/Analytics';
import Profile from './components/Profile';
import Notifications from './components/Notifications';
import Strategies from './components/Strategies';
import Settings from './components/Settings';
import BetHistory from './components/BetHistory';
import Payments from './components/Payments';
import Referrals from './components/Referrals';
import Subscriptions from './components/Subscriptions';
import Support from './components/Support';
import MatchDetail from './components/MatchDetail';
import { User, Bet } from './types';

function App() {
  const [currentPage, setCurrentPage] = useState('dashboard');
  const [selectedMatchId, setSelectedMatchId] = useState<string>('');

  // Mock user data
  const user: User = {
    id: '1',
    name: 'Sergio M',
    avatar: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=64&h=64',
    level: 'Usuario Plata',
    bankroll: 7500,
    profit: 14.71,
    accuracy: 73
  };

  // Mock active bets
  const activeBets: Bet[] = [
    {
      id: '1',
      match: 'Real Madrid vs Barcelona',
      type: 'Más de 2.5 goles',
      odds: 1.85,
      amount: 100,
      status: 'active',
      sport: 'Fútbol',
      league: 'La Liga'
    },
    {
      id: '2',
      match: 'Lakers vs Warriors',
      type: 'Local gana',
      odds: 2.20,
      amount: 75,
      status: 'active',
      sport: 'Baloncesto',
      league: 'NBA'
    },
    {
      id: '3',
      match: 'Djokovic vs Nadal',
      type: 'Más de 3.5 sets',
      odds: 2.10,
      amount: 50,
      status: 'active',
      sport: 'Tenis',
      league: 'ATP'
    }
  ];

  const handleNavigate = (page: string) => {
    setCurrentPage(page);
  };

  const renderCurrentPage = () => {
    switch (currentPage) {
      case 'dashboard':
        return <Dashboard user={user} activeBets={activeBets} />;
      case 'live':
        return <LiveBetting />;
      case 'analytics':
        return <Analytics />;
      case 'profile':
        return <Profile user={user} />;
      case 'notifications':
        return <Notifications />;
      case 'strategies':
        return <Strategies />;
      case 'settings':
        return <Settings />;
      case 'history':
        return <BetHistory />;
      case 'payments':
        return <Payments />;
      case 'referrals':
        return <Referrals />;
      case 'subscriptions':
        return <Subscriptions />;
      case 'support':
        return <Support />;
      case 'match-detail':
        return <MatchDetail matchId={selectedMatchId} onBack={() => setCurrentPage('live')} />;
      default:
        return <Dashboard user={user} activeBets={activeBets} />;
    }
  };

  return (
    <Layout currentPage={currentPage} onNavigate={handleNavigate}>
      {renderCurrentPage()}
    </Layout>
  );
}

export default App;
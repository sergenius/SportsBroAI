import React, { useState } from 'react';
import { Calendar, Filter, TrendingUp, TrendingDown, Clock, CheckCircle, XCircle } from 'lucide-react';
import { Bet } from '../types';

const BetHistory: React.FC = () => {
  const [selectedFilter, setSelectedFilter] = useState<'all' | 'won' | 'lost' | 'active'>('all');
  const [selectedPeriod, setSelectedPeriod] = useState<'7d' | '30d' | '90d' | 'all'>('30d');

  const [bets] = useState<Bet[]>([
    {
      id: '1',
      match: 'Real Madrid vs Barcelona',
      type: 'Más de 2.5 goles',
      odds: 1.85,
      amount: 100,
      status: 'won',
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
      status: 'lost',
      sport: 'Tenis',
      league: 'ATP'
    },
    {
      id: '4',
      match: 'Manchester City vs Liverpool',
      type: 'Empate',
      odds: 3.40,
      amount: 25,
      status: 'won',
      sport: 'Fútbol',
      league: 'Premier League'
    },
    {
      id: '5',
      match: 'Celtics vs Heat',
      type: 'Menos de 210.5 puntos',
      odds: 1.95,
      amount: 80,
      status: 'lost',
      sport: 'Baloncesto',
      league: 'NBA'
    },
    {
      id: '6',
      match: 'PSG vs Lyon',
      type: 'Local gana',
      odds: 1.60,
      amount: 150,
      status: 'active',
      sport: 'Fútbol',
      league: 'Ligue 1'
    }
  ]);

  const filteredBets = bets.filter(bet => {
    if (selectedFilter === 'all') return true;
    return bet.status === selectedFilter;
  });

  const stats = {
    total: bets.length,
    won: bets.filter(b => b.status === 'won').length,
    lost: bets.filter(b => b.status === 'lost').length,
    active: bets.filter(b => b.status === 'active').length,
    totalStaked: bets.reduce((sum, bet) => sum + bet.amount, 0),
    totalWon: bets.filter(b => b.status === 'won').reduce((sum, bet) => sum + (bet.amount * bet.odds), 0),
    profit: bets.filter(b => b.status === 'won').reduce((sum, bet) => sum + (bet.amount * bet.odds), 0) - 
            bets.filter(b => b.status === 'lost').reduce((sum, bet) => sum + bet.amount, 0)
  };

  const getStatusIcon = (status: Bet['status']) => {
    switch (status) {
      case 'won':
        return <CheckCircle className="w-5 h-5 text-green-400" />;
      case 'lost':
        return <XCircle className="w-5 h-5 text-red-400" />;
      case 'active':
        return <Clock className="w-5 h-5 text-yellow-400" />;
      default:
        return null;
    }
  };

  const getStatusColor = (status: Bet['status']) => {
    switch (status) {
      case 'won':
        return 'text-green-400 bg-green-500/20 border-green-500/30';
      case 'lost':
        return 'text-red-400 bg-red-500/20 border-red-500/30';
      case 'active':
        return 'text-yellow-400 bg-yellow-500/20 border-yellow-500/30';
      default:
        return 'text-gray-400 bg-gray-500/20 border-gray-500/30';
    }
  };

  return (
    <div className="space-y-6 pb-20">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-white">Historial de Apuestas</h2>
        <div className="flex items-center space-x-2">
          <Calendar className="w-5 h-5 text-gray-400" />
          <span className="text-gray-400 text-sm">Últimos 30 días</span>
        </div>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-2 gap-4">
        <div className="bg-gray-800/50 rounded-xl p-4 border border-gray-700/50">
          <div className="flex items-center justify-between mb-2">
            <div className="w-10 h-10 bg-green-500/20 rounded-lg flex items-center justify-center">
              <TrendingUp className="w-5 h-5 text-green-400" />
            </div>
            <span className={`text-sm font-medium ${stats.profit >= 0 ? 'text-green-400' : 'text-red-400'}`}>
              {stats.profit >= 0 ? '+' : ''}€{stats.profit.toFixed(2)}
            </span>
          </div>
          <p className="text-white font-bold text-lg">€{stats.totalStaked}</p>
          <p className="text-gray-400 text-sm">Total Apostado</p>
        </div>

        <div className="bg-gray-800/50 rounded-xl p-4 border border-gray-700/50">
          <div className="flex items-center justify-between mb-2">
            <div className="w-10 h-10 bg-yellow-500/20 rounded-lg flex items-center justify-center">
              <CheckCircle className="w-5 h-5 text-yellow-400" />
            </div>
            <span className="text-yellow-400 text-sm font-medium">
              {stats.total > 0 ? Math.round((stats.won / stats.total) * 100) : 0}%
            </span>
          </div>
          <p className="text-white font-bold text-lg">{stats.won}/{stats.total}</p>
          <p className="text-gray-400 text-sm">Apuestas Ganadas</p>
        </div>
      </div>

      {/* Filters */}
      <div className="space-y-4">
        {/* Status Filter */}
        <div className="flex space-x-2 bg-gray-800/50 rounded-xl p-1">
          {(['all', 'won', 'lost', 'active'] as const).map((filter) => (
            <button
              key={filter}
              onClick={() => setSelectedFilter(filter)}
              className={`flex-1 py-2 px-3 rounded-lg text-sm font-medium transition-all ${
                selectedFilter === filter
                  ? 'bg-yellow-500 text-black'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              {filter === 'all' ? 'Todas' : 
               filter === 'won' ? 'Ganadas' : 
               filter === 'lost' ? 'Perdidas' : 'Activas'}
              <span className="ml-1 text-xs">
                ({filter === 'all' ? stats.total : 
                  filter === 'won' ? stats.won : 
                  filter === 'lost' ? stats.lost : stats.active})
              </span>
            </button>
          ))}
        </div>

        {/* Period Filter */}
        <div className="flex space-x-2 bg-gray-800/50 rounded-xl p-1">
          {(['7d', '30d', '90d', 'all'] as const).map((period) => (
            <button
              key={period}
              onClick={() => setSelectedPeriod(period)}
              className={`flex-1 py-2 px-3 rounded-lg text-sm font-medium transition-all ${
                selectedPeriod === period
                  ? 'bg-gray-600 text-white'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              {period === '7d' ? '7 días' : 
               period === '30d' ? '30 días' : 
               period === '90d' ? '90 días' : 'Todo'}
            </button>
          ))}
        </div>
      </div>

      {/* Bets List */}
      <div className="space-y-3">
        {filteredBets.map((bet) => (
          <div key={bet.id} className="bg-gray-800/50 rounded-xl p-4 border border-gray-700/50">
            <div className="flex items-start justify-between mb-3">
              <div className="flex-1">
                <div className="flex items-center space-x-2 mb-1">
                  <h3 className="text-white font-medium">{bet.match}</h3>
                  {getStatusIcon(bet.status)}
                </div>
                <p className="text-gray-400 text-sm">{bet.type}</p>
                <p className="text-gray-500 text-xs">{bet.league} • {bet.sport}</p>
              </div>
              
              <div className="text-right">
                <div className={`px-2 py-1 rounded-full text-xs font-medium border ${getStatusColor(bet.status)}`}>
                  {bet.status === 'won' ? 'Ganada' : 
                   bet.status === 'lost' ? 'Perdida' : 'Activa'}
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4 text-sm">
                <div>
                  <span className="text-gray-400">Cuota: </span>
                  <span className="text-white font-medium">{bet.odds.toFixed(2)}</span>
                </div>
                <div>
                  <span className="text-gray-400">Apuesta: </span>
                  <span className="text-white font-medium">€{bet.amount}</span>
                </div>
              </div>
              
              <div className="text-right">
                {bet.status === 'won' && (
                  <div>
                    <p className="text-green-400 font-bold">+€{(bet.amount * bet.odds - bet.amount).toFixed(2)}</p>
                    <p className="text-gray-400 text-xs">Ganancia</p>
                  </div>
                )}
                {bet.status === 'lost' && (
                  <div>
                    <p className="text-red-400 font-bold">-€{bet.amount}</p>
                    <p className="text-gray-400 text-xs">Pérdida</p>
                  </div>
                )}
                {bet.status === 'active' && (
                  <div>
                    <p className="text-yellow-400 font-bold">€{(bet.amount * bet.odds).toFixed(2)}</p>
                    <p className="text-gray-400 text-xs">Posible ganancia</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {filteredBets.length === 0 && (
        <div className="text-center py-12">
          <div className="w-16 h-16 bg-gray-700/50 rounded-full flex items-center justify-center mx-auto mb-4">
            <Filter className="w-8 h-8 text-gray-400" />
          </div>
          <h3 className="text-white font-medium mb-2">No hay apuestas</h3>
          <p className="text-gray-400 text-sm">
            No se encontraron apuestas con los filtros seleccionados
          </p>
        </div>
      )}
    </div>
  );
};

export default BetHistory;
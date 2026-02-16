import React, { useState } from 'react';
import { TrendingUp, Users, Target, Star, Eye, Plus, BarChart3, Trophy } from 'lucide-react';
import { Strategy } from '../types';

const Strategies: React.FC = () => {
  const [strategies, setStrategies] = useState<Strategy[]>([
    {
      id: '1',
      name: 'Goleador Pro',
      description: 'Estrategia enfocada en apuestas de goles y corners con alta precisión',
      creator: 'Carlos Experto',
      followers: 1247,
      winRate: 78.5,
      profit: 24.3,
      isFollowing: true,
      recentTips: [
        {
          id: '1',
          match: 'Real Madrid vs Barcelona',
          prediction: 'Más de 2.5 goles',
          odds: 1.85,
          confidence: 85,
          status: 'won',
          date: new Date(Date.now() - 24 * 60 * 60 * 1000)
        }
      ],
      performance: [
        { date: '2024-01', value: 15.2 },
        { date: '2024-02', value: 18.7 },
        { date: '2024-03', value: 24.3 }
      ]
    },
    {
      id: '2',
      name: 'Defensiva Sólida',
      description: 'Apuestas conservadoras con enfoque en under y empates',
      creator: 'Ana Táctica',
      followers: 892,
      winRate: 82.1,
      profit: 18.9,
      isFollowing: false,
      recentTips: [
        {
          id: '2',
          match: 'Atlético vs Valencia',
          prediction: 'Menos de 2.5 goles',
          odds: 2.10,
          confidence: 78,
          status: 'pending',
          date: new Date()
        }
      ],
      performance: [
        { date: '2024-01', value: 12.1 },
        { date: '2024-02', value: 15.8 },
        { date: '2024-03', value: 18.9 }
      ]
    },
    {
      id: '3',
      name: 'IA Predictor',
      description: 'Estrategia basada 100% en algoritmos de machine learning',
      creator: 'Sistema IA',
      followers: 2156,
      winRate: 74.2,
      profit: 31.7,
      isFollowing: true,
      recentTips: [
        {
          id: '3',
          match: 'Liverpool vs Chelsea',
          prediction: 'Local gana',
          odds: 2.35,
          confidence: 92,
          status: 'pending',
          date: new Date()
        }
      ],
      performance: [
        { date: '2024-01', value: 22.4 },
        { date: '2024-02', value: 28.1 },
        { date: '2024-03', value: 31.7 }
      ]
    }
  ]);

  const [selectedTab, setSelectedTab] = useState<'all' | 'following'>('all');

  const toggleFollow = (strategyId: string) => {
    setStrategies(prev =>
      prev.map(strategy =>
        strategy.id === strategyId
          ? { ...strategy, isFollowing: !strategy.isFollowing }
          : strategy
      )
    );
  };

  const filteredStrategies = selectedTab === 'following' 
    ? strategies.filter(s => s.isFollowing)
    : strategies;

  return (
    <div className="space-y-6 pb-20">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-white">Estrategias</h2>
        <div className="flex items-center space-x-1 bg-purple-500/20 px-3 py-1 rounded-full">
          <Trophy className="w-4 h-4 text-purple-400" />
          <span className="text-purple-400 text-sm font-medium">Pro Tips</span>
        </div>
      </div>

      {/* Tab Selector */}
      <div className="flex space-x-2 bg-gray-800/50 rounded-xl p-1">
        <button
          onClick={() => setSelectedTab('all')}
          className={`flex-1 py-2 px-4 rounded-lg text-sm font-medium transition-all ${
            selectedTab === 'all'
              ? 'bg-yellow-500 text-black'
              : 'text-gray-400 hover:text-white'
          }`}
        >
          Todas las Estrategias
        </button>
        <button
          onClick={() => setSelectedTab('following')}
          className={`flex-1 py-2 px-4 rounded-lg text-sm font-medium transition-all ${
            selectedTab === 'following'
              ? 'bg-yellow-500 text-black'
              : 'text-gray-400 hover:text-white'
          }`}
        >
          Siguiendo ({strategies.filter(s => s.isFollowing).length})
        </button>
      </div>

      {/* Strategies List */}
      <div className="space-y-4">
        {filteredStrategies.map((strategy) => (
          <div key={strategy.id} className="bg-gray-800/50 rounded-2xl p-6 border border-gray-700/50">
            {/* Strategy Header */}
            <div className="flex items-start justify-between mb-4">
              <div className="flex-1">
                <div className="flex items-center space-x-2 mb-2">
                  <h3 className="text-white font-bold text-lg">{strategy.name}</h3>
                  {strategy.isFollowing && (
                    <div className="bg-green-500/20 px-2 py-1 rounded-full">
                      <span className="text-green-400 text-xs font-medium">Siguiendo</span>
                    </div>
                  )}
                </div>
                <p className="text-gray-400 text-sm mb-2">{strategy.description}</p>
                <p className="text-gray-500 text-xs">Por {strategy.creator}</p>
              </div>
              
              <button
                onClick={() => toggleFollow(strategy.id)}
                className={`px-4 py-2 rounded-lg font-medium transition-all ${
                  strategy.isFollowing
                    ? 'bg-gray-600 text-white hover:bg-gray-500'
                    : 'bg-gradient-to-r from-yellow-500 to-orange-500 text-black hover:shadow-lg'
                }`}
              >
                {strategy.isFollowing ? 'Siguiendo' : 'Seguir'}
              </button>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-4 gap-4 mb-4">
              <div className="text-center">
                <div className="flex items-center justify-center mb-1">
                  <Users className="w-4 h-4 text-blue-400 mr-1" />
                </div>
                <p className="text-blue-400 font-bold">{strategy.followers.toLocaleString()}</p>
                <p className="text-gray-400 text-xs">Seguidores</p>
              </div>
              
              <div className="text-center">
                <div className="flex items-center justify-center mb-1">
                  <Target className="w-4 h-4 text-green-400 mr-1" />
                </div>
                <p className="text-green-400 font-bold">{strategy.winRate}%</p>
                <p className="text-gray-400 text-xs">Aciertos</p>
              </div>
              
              <div className="text-center">
                <div className="flex items-center justify-center mb-1">
                  <TrendingUp className="w-4 h-4 text-yellow-400 mr-1" />
                </div>
                <p className="text-yellow-400 font-bold">+{strategy.profit}%</p>
                <p className="text-gray-400 text-xs">Ganancia</p>
              </div>
              
              <div className="text-center">
                <div className="flex items-center justify-center mb-1">
                  <Star className="w-4 h-4 text-purple-400 mr-1" />
                </div>
                <p className="text-purple-400 font-bold">4.8</p>
                <p className="text-gray-400 text-xs">Rating</p>
              </div>
            </div>

            {/* Performance Chart */}
            <div className="bg-gray-700/30 rounded-xl p-4 mb-4">
              <div className="flex items-center justify-between mb-3">
                <span className="text-white text-sm font-medium">Rendimiento (3 meses)</span>
                <BarChart3 className="w-4 h-4 text-gray-400" />
              </div>
              
              <div className="relative h-16">
                <svg className="w-full h-full">
                  <defs>
                    <linearGradient id={`gradient-${strategy.id}`} x1="0%" y1="0%" x2="0%" y2="100%">
                      <stop offset="0%" stopColor="#10B981" stopOpacity="0.3" />
                      <stop offset="100%" stopColor="#10B981" stopOpacity="0" />
                    </linearGradient>
                  </defs>
                  <path
                    d={`M 0,${64 - (strategy.performance[0].value * 64) / 35} ${strategy.performance
                      .map((point, index) => `L ${(index * (280 / (strategy.performance.length - 1)))},${64 - (point.value * 64) / 35}`)
                      .join(' ')}`}
                    fill="none"
                    stroke="#10B981"
                    strokeWidth="2"
                  />
                  <path
                    d={`M 0,${64 - (strategy.performance[0].value * 64) / 35} ${strategy.performance
                      .map((point, index) => `L ${(index * (280 / (strategy.performance.length - 1)))},${64 - (point.value * 64) / 35}`)
                      .join(' ')} L 280,64 L 0,64 Z`}
                    fill={`url(#gradient-${strategy.id})`}
                  />
                </svg>
              </div>
            </div>

            {/* Recent Tip */}
            {strategy.recentTips.length > 0 && (
              <div className="bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-xl p-4 border border-blue-500/30">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-blue-300 text-sm font-medium">Último Tip</span>
                  <div className={`px-2 py-1 rounded-full text-xs font-medium ${
                    strategy.recentTips[0].status === 'won' 
                      ? 'bg-green-500/20 text-green-400'
                      : strategy.recentTips[0].status === 'lost'
                      ? 'bg-red-500/20 text-red-400'
                      : 'bg-yellow-500/20 text-yellow-400'
                  }`}>
                    {strategy.recentTips[0].status === 'won' ? 'Ganado' : 
                     strategy.recentTips[0].status === 'lost' ? 'Perdido' : 'Pendiente'}
                  </div>
                </div>
                <p className="text-white font-medium">{strategy.recentTips[0].match}</p>
                <p className="text-gray-300 text-sm">{strategy.recentTips[0].prediction} • Cuota: {strategy.recentTips[0].odds}</p>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Create Strategy CTA */}
      <div className="bg-gradient-to-r from-purple-500/20 to-pink-500/20 rounded-2xl p-6 border border-purple-500/30">
        <div className="text-center">
          <div className="w-16 h-16 bg-purple-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
            <Plus className="w-8 h-8 text-purple-400" />
          </div>
          <h3 className="text-white font-bold text-lg mb-2">¿Tienes una estrategia ganadora?</h3>
          <p className="text-gray-400 text-sm mb-4">
            Comparte tus tips y gana comisiones por cada seguidor
          </p>
          <button className="bg-gradient-to-r from-purple-500 to-pink-500 text-white font-semibold py-3 px-6 rounded-xl hover:shadow-lg transition-all duration-300 transform hover:scale-105">
            Crear Estrategia
          </button>
        </div>
      </div>
    </div>
  );
};

export default Strategies;
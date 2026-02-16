import React from 'react';
import { TrendingUp, TrendingDown, Target, Zap } from 'lucide-react';
import { User, Bet } from '../types';

interface DashboardProps {
  user: User;
  activeBets: Bet[];
}

const Dashboard: React.FC<DashboardProps> = ({ user, activeBets }) => {
  const chartData = [
    { day: 'L', value: 20 },
    { day: 'M', value: 45 },
    { day: 'X', value: 30 },
    { day: 'J', value: 60 },
    { day: 'V', value: 80 },
    { day: 'S', value: 55 },
    { day: 'D', value: 90 },
  ];

  return (
    <div className="space-y-6 pb-20">
      {/* Welcome Section */}
      <div className="bg-gradient-to-r from-gray-800/50 to-gray-700/30 rounded-2xl p-6 border border-gray-700/50">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold text-white mb-2">¡Bienvenido, {user.name}!</h2>
            <p className="text-gray-400">Nivel: {user.level}</p>
          </div>
          <div className="w-16 h-16 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full flex items-center justify-center">
            <img src={user.avatar} alt={user.name} className="w-12 h-12 rounded-full" />
          </div>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 gap-4">
        <div className="bg-gray-800/50 rounded-xl p-4 border border-gray-700/50">
          <div className="flex items-center justify-between mb-2">
            <div className="w-10 h-10 bg-green-500/20 rounded-lg flex items-center justify-center">
              <TrendingUp className="w-5 h-5 text-green-400" />
            </div>
            <span className="text-green-400 text-sm font-medium">+{user.profit.toFixed(2)}%</span>
          </div>
          <p className="text-white font-bold text-lg">${user.bankroll.toLocaleString()}</p>
          <p className="text-gray-400 text-sm">Bankroll Total</p>
        </div>

        <div className="bg-gray-800/50 rounded-xl p-4 border border-gray-700/50">
          <div className="flex items-center justify-between mb-2">
            <div className="w-10 h-10 bg-yellow-500/20 rounded-lg flex items-center justify-center">
              <Target className="w-5 h-5 text-yellow-400" />
            </div>
            <span className="text-yellow-400 text-sm font-medium">{user.accuracy}%</span>
          </div>
          <p className="text-white font-bold text-lg">Alta Precisión</p>
          <p className="text-gray-400 text-sm">Promedio Semanal</p>
        </div>
      </div>

      {/* Chart Section */}
      <div className="bg-gray-800/50 rounded-2xl p-6 border border-gray-700/50">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-white font-semibold">Rendimiento Semanal</h3>
          <button className="text-yellow-400 text-sm font-medium flex items-center space-x-1">
            <span>Ver detalles</span>
            <TrendingUp className="w-4 h-4" />
          </button>
        </div>
        
        <div className="relative h-32">
          <svg className="w-full h-full">
            <defs>
              <linearGradient id="chartGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#FFD700" stopOpacity="0.3" />
                <stop offset="100%" stopColor="#FFD700" stopOpacity="0" />
              </linearGradient>
            </defs>
            <path
              d={`M 0,${128 - (chartData[0].value * 128) / 100} ${chartData
                .map((point, index) => `L ${(index * (300 / (chartData.length - 1)))},${128 - (point.value * 128) / 100}`)
                .join(' ')}`}
              fill="none"
              stroke="#FFD700"
              strokeWidth="2"
              className="drop-shadow-lg"
            />
            <path
              d={`M 0,${128 - (chartData[0].value * 128) / 100} ${chartData
                .map((point, index) => `L ${(index * (300 / (chartData.length - 1)))},${128 - (point.value * 128) / 100}`)
                .join(' ')} L 300,128 L 0,128 Z`}
              fill="url(#chartGradient)"
            />
          </svg>
          <div className="absolute bottom-0 left-0 right-0 flex justify-between text-xs text-gray-400 px-2">
            {chartData.map((point, index) => (
              <span key={index}>{point.day}</span>
            ))}
          </div>
        </div>
      </div>

      {/* Active Bets */}
      <div className="bg-gray-800/50 rounded-2xl p-6 border border-gray-700/50">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-white font-semibold">Apuestas Activas</h3>
          <div className="flex items-center space-x-1 text-green-400">
            <Zap className="w-4 h-4" />
            <span className="text-sm">{activeBets.length} activas</span>
          </div>
        </div>

        <div className="space-y-3">
          {activeBets.slice(0, 3).map((bet) => (
            <div key={bet.id} className="bg-gray-700/30 rounded-xl p-4 border border-gray-600/30">
              <div className="flex items-center justify-between mb-2">
                <span className="text-white font-medium">{bet.match}</span>
                <span className="text-yellow-400 font-bold">{bet.odds.toFixed(2)}</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-400">{bet.type} • {bet.league}</span>
                <span className="text-white">${bet.amount}</span>
              </div>
            </div>
          ))}
        </div>

        <button className="w-full mt-4 bg-gradient-to-r from-yellow-500 to-orange-500 text-black font-semibold py-3 rounded-xl hover:shadow-lg transition-all duration-300 transform hover:scale-105">
          Ver Todas las Apuestas
        </button>
      </div>
    </div>
  );
};

export default Dashboard;
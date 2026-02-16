import React, { useState } from 'react';
import { BarChart3, TrendingUp, Target, PieChart, Calendar, Brain } from 'lucide-react';

const Analytics: React.FC = () => {
  const [selectedPeriod, setSelectedPeriod] = useState<'7d' | '30d' | '90d'>('30d');
  
  const performanceData = [
    { period: '7d', profit: 12.5, accuracy: 68, bets: 15 },
    { period: '30d', profit: 23.8, accuracy: 71, bets: 64 },
    { period: '90d', profit: 45.2, accuracy: 69, bets: 189 },
  ];

  const currentData = performanceData.find(d => d.period === selectedPeriod)!;

  const sportsDistribution = [
    { sport: 'Fútbol', percentage: 45, color: 'bg-green-500' },
    { sport: 'Baloncesto', percentage: 25, color: 'bg-orange-500' },
    { sport: 'Tenis', percentage: 20, color: 'bg-blue-500' },
    { sport: 'Otros', percentage: 10, color: 'bg-purple-500' },
  ];

  const weeklyChart = [
    { day: 'L', value: 30, profit: 150 },
    { day: 'M', value: 60, profit: 280 },
    { day: 'X', value: 45, profit: -120 },
    { day: 'J', value: 80, profit: 450 },
    { day: 'V', value: 55, profit: 220 },
    { day: 'S', value: 90, profit: 380 },
    { day: 'D', value: 70, profit: 310 },
  ];

  const predictions = [
    {
      match: 'Real Madrid vs Barcelona',
      prediction: 'Más de 2.5 goles',
      confidence: 85,
      odds: 1.95,
      league: 'La Liga'
    },
    {
      match: 'Manchester City vs Arsenal',
      prediction: 'Local gana',
      confidence: 78,
      odds: 2.10,
      league: 'Premier League'
    },
    {
      match: 'Bayern vs Dortmund',
      prediction: 'Ambos equipos anotan',
      confidence: 72,
      odds: 1.85,
      league: 'Bundesliga'
    },
  ];

  return (
    <div className="space-y-6 pb-20">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-white">Centro de Análisis</h2>
        <div className="flex items-center space-x-1 bg-blue-500/20 px-3 py-1 rounded-full">
          <Brain className="w-4 h-4 text-blue-400" />
          <span className="text-blue-400 text-sm font-medium">IA Activa</span>
        </div>
      </div>

      {/* Period Selector */}
      <div className="flex space-x-2 bg-gray-800/50 rounded-xl p-1">
        {(['7d', '30d', '90d'] as const).map((period) => (
          <button
            key={period}
            onClick={() => setSelectedPeriod(period)}
            className={`flex-1 py-2 px-4 rounded-lg text-sm font-medium transition-all ${
              selectedPeriod === period
                ? 'bg-yellow-500 text-black'
                : 'text-gray-400 hover:text-white'
            }`}
          >
            {period === '7d' ? '7 días' : period === '30d' ? '30 días' : '90 días'}
          </button>
        ))}
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-3 gap-4">
        <div className="bg-gray-800/50 rounded-xl p-4 border border-gray-700/50">
          <div className="flex items-center space-x-2 mb-2">
            <TrendingUp className="w-5 h-5 text-green-400" />
            <span className="text-gray-400 text-sm">Ganancia</span>
          </div>
          <p className="text-2xl font-bold text-green-400">+{currentData.profit}%</p>
        </div>

        <div className="bg-gray-800/50 rounded-xl p-4 border border-gray-700/50">
          <div className="flex items-center space-x-2 mb-2">
            <Target className="w-5 h-5 text-yellow-400" />
            <span className="text-gray-400 text-sm">Precisión</span>
          </div>
          <p className="text-2xl font-bold text-yellow-400">{currentData.accuracy}%</p>
        </div>

        <div className="bg-gray-800/50 rounded-xl p-4 border border-gray-700/50">
          <div className="flex items-center space-x-2 mb-2">
            <BarChart3 className="w-5 h-5 text-blue-400" />
            <span className="text-gray-400 text-sm">Apuestas</span>
          </div>
          <p className="text-2xl font-bold text-blue-400">{currentData.bets}</p>
        </div>
      </div>

      {/* Weekly Performance Chart */}
      <div className="bg-gray-800/50 rounded-2xl p-6 border border-gray-700/50">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-white font-semibold">Rendimiento Semanal</h3>
          <div className="flex items-center space-x-2">
            <Calendar className="w-4 h-4 text-gray-400" />
            <span className="text-gray-400 text-sm">Última semana</span>
          </div>
        </div>

        <div className="relative h-40 mb-4">
          <div className="absolute inset-0 flex items-end justify-between space-x-2">
            {weeklyChart.map((point, index) => (
              <div key={index} className="flex flex-col items-center flex-1">
                <div 
                  className={`w-full rounded-t-lg transition-all duration-500 ${
                    point.profit > 0 ? 'bg-green-500' : 'bg-red-500'
                  }`}
                  style={{ height: `${(point.value / 100) * 100}%` }}
                ></div>
                <span className="text-xs text-gray-400 mt-2">{point.day}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-4 gap-4 text-center">
          <div>
            <p className="text-green-400 font-bold text-lg">+$1,670</p>
            <p className="text-gray-400 text-sm">Total Ganado</p>
          </div>
          <div>
            <p className="text-red-400 font-bold text-lg">-$420</p>
            <p className="text-gray-400 text-sm">Total Perdido</p>
          </div>
          <div>
            <p className="text-white font-bold text-lg">$1,250</p>
            <p className="text-gray-400 text-sm">Ganancia Neta</p>
          </div>
          <div>
            <p className="text-yellow-400 font-bold text-lg">6.8</p>
            <p className="text-gray-400 text-sm">ROI Promedio</p>
          </div>
        </div>
      </div>

      {/* Sports Distribution */}
      <div className="bg-gray-800/50 rounded-2xl p-6 border border-gray-700/50">
        <h3 className="text-white font-semibold mb-4 flex items-center space-x-2">
          <PieChart className="w-5 h-5" />
          <span>Distribución por Deporte</span>
        </h3>

        <div className="space-y-3">
          {sportsDistribution.map((sport, index) => (
            <div key={index} className="flex items-center space-x-3">
              <div className="w-3 h-3 rounded-full" style={{ backgroundColor: sport.color.replace('bg-', '').replace('-500', '') === 'green' ? '#10B981' : sport.color.replace('bg-', '').replace('-500', '') === 'orange' ? '#F97316' : sport.color.replace('bg-', '').replace('-500', '') === 'blue' ? '#3B82F6' : '#8B5CF6' }}></div>
              <div className="flex-1">
                <div className="flex justify-between items-center mb-1">
                  <span className="text-white text-sm font-medium">{sport.sport}</span>
                  <span className="text-gray-400 text-sm">{sport.percentage}%</span>
                </div>
                <div className="w-full bg-gray-700 rounded-full h-2">
                  <div 
                    className={`h-2 rounded-full ${sport.color} transition-all duration-500`}
                    style={{ width: `${sport.percentage}%` }}
                  ></div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* AI Predictions */}
      <div className="bg-gray-800/50 rounded-2xl p-6 border border-gray-700/50">
        <h3 className="text-white font-semibold mb-4 flex items-center space-x-2">
          <Brain className="w-5 h-5 text-purple-400" />
          <span>Predicciones IA</span>
        </h3>

        <div className="space-y-4">
          {predictions.map((pred, index) => (
            <div key={index} className="bg-gray-700/30 rounded-xl p-4 border border-gray-600/30">
              <div className="flex items-center justify-between mb-2">
                <span className="text-white font-medium">{pred.match}</span>
                <span className="text-gray-400 text-sm">{pred.league}</span>
              </div>
              
              <div className="flex items-center justify-between mb-3">
                <span className="text-yellow-400 font-medium">{pred.prediction}</span>
                <span className="text-white font-bold">Cuota: {pred.odds}</span>
              </div>
              
              <div className="flex items-center space-x-2">
                <span className="text-gray-400 text-sm">Confianza:</span>
                <div className="flex-1 bg-gray-600 rounded-full h-2">
                  <div 
                    className="bg-gradient-to-r from-green-400 to-blue-500 h-2 rounded-full transition-all duration-500"
                    style={{ width: `${pred.confidence}%` }}
                  ></div>
                </div>
                <span className={`text-sm font-medium ${pred.confidence >= 80 ? 'text-green-400' : pred.confidence >= 70 ? 'text-yellow-400' : 'text-orange-400'}`}>
                  {pred.confidence}%
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Analytics;
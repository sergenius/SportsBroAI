import React from 'react';
import { Trophy, Target, TrendingUp, Award, Star, Settings } from 'lucide-react';
import { User } from '../types';

interface ProfileProps {
  user: User;
}

const Profile: React.FC<ProfileProps> = ({ user }) => {
  const achievements = [
    { id: 1, name: 'Primera Victoria', description: 'Ganaste tu primera apuesta', completed: true, icon: Trophy },
    { id: 2, name: 'Racha de 5', description: 'Gana 5 apuestas consecutivas', completed: true, icon: Target },
    { id: 3, name: 'Alto Rendimiento', description: 'Mantén 80% de precisión', completed: false, icon: TrendingUp },
    { id: 4, name: 'VIP Gold', description: 'Alcanza el nivel Gold', completed: false, icon: Award },
  ];

  const stats = [
    { label: 'Apuestas Totales', value: '247', color: 'text-blue-400' },
    { label: 'Ganadas', value: '156', color: 'text-green-400' },
    { label: 'Perdidas', value: '91', color: 'text-red-400' },
    { label: 'Precisión', value: `${user.accuracy}%`, color: 'text-yellow-400' },
  ];

  const levelProgress = 75; // Progreso hacia el siguiente nivel

  return (
    <div className="space-y-6 pb-20">
      {/* Profile Header */}
      <div className="bg-gradient-to-r from-gray-800/50 to-gray-700/30 rounded-2xl p-6 border border-gray-700/50">
        <div className="flex items-center space-x-4 mb-4">
          <div className="w-20 h-20 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full flex items-center justify-center p-1">
            <img src={user.avatar} alt={user.name} className="w-full h-full rounded-full object-cover" />
          </div>
          <div className="flex-1">
            <h2 className="text-2xl font-bold text-white">{user.name}</h2>
            <p className="text-yellow-400 font-medium">{user.level}</p>
            <div className="flex items-center space-x-1 mt-1">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-4 h-4 text-yellow-400" fill="currentColor" />
              ))}
            </div>
          </div>
          <button className="p-2 text-gray-400 hover:text-white transition-colors">
            <Settings className="w-6 h-6" />
          </button>
        </div>

        {/* Level Progress */}
        <div className="space-y-2">
          <div className="flex justify-between text-sm">
            <span className="text-gray-400">Progreso al siguiente nivel</span>
            <span className="text-yellow-400">{levelProgress}%</span>
          </div>
          <div className="w-full bg-gray-700 rounded-full h-2">
            <div 
              className="bg-gradient-to-r from-yellow-400 to-orange-500 h-2 rounded-full transition-all duration-500"
              style={{ width: `${levelProgress}%` }}
            ></div>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 gap-4">
        {stats.map((stat, index) => (
          <div key={index} className="bg-gray-800/50 rounded-xl p-4 border border-gray-700/50">
            <p className={`text-2xl font-bold ${stat.color}`}>{stat.value}</p>
            <p className="text-gray-400 text-sm mt-1">{stat.label}</p>
          </div>
        ))}
      </div>

      {/* Financial Overview */}
      <div className="bg-gray-800/50 rounded-2xl p-6 border border-gray-700/50">
        <h3 className="text-white font-semibold mb-4 flex items-center space-x-2">
          <TrendingUp className="w-5 h-5 text-green-400" />
          <span>Resumen Financiero</span>
        </h3>
        
        <div className="grid grid-cols-2 gap-4">
          <div className="text-center">
            <p className="text-3xl font-bold text-white">${user.bankroll.toLocaleString()}</p>
            <p className="text-gray-400 text-sm">Bankroll Actual</p>
          </div>
          <div className="text-center">
            <p className={`text-3xl font-bold ${user.profit >= 0 ? 'text-green-400' : 'text-red-400'}`}>
              {user.profit >= 0 ? '+' : ''}{user.profit.toFixed(2)}%
            </p>
            <p className="text-gray-400 text-sm">Ganancia Total</p>
          </div>
        </div>

        <div className="mt-4 bg-gradient-to-r from-green-500/20 to-blue-500/20 rounded-xl p-4 border border-green-500/30">
          <div className="flex items-center justify-between">
            <span className="text-white font-medium">Próximo objetivo:</span>
            <span className="text-green-400 font-bold">$10,000</span>
          </div>
          <div className="mt-2 w-full bg-gray-700 rounded-full h-2">
            <div className="bg-gradient-to-r from-green-400 to-blue-500 h-2 rounded-full w-3/4"></div>
          </div>
        </div>
      </div>

      {/* Achievements */}
      <div className="bg-gray-800/50 rounded-2xl p-6 border border-gray-700/50">
        <h3 className="text-white font-semibold mb-4 flex items-center space-x-2">
          <Award className="w-5 h-5 text-yellow-400" />
          <span>Logros</span>
        </h3>
        
        <div className="space-y-3">
          {achievements.map((achievement) => (
            <div 
              key={achievement.id} 
              className={`flex items-center space-x-3 p-3 rounded-xl border transition-all ${
                achievement.completed 
                  ? 'bg-yellow-500/20 border-yellow-500/30 text-white' 
                  : 'bg-gray-700/30 border-gray-600/30 text-gray-400'
              }`}
            >
              <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                achievement.completed ? 'bg-yellow-500/30' : 'bg-gray-600/30'
              }`}>
                <achievement.icon className="w-5 h-5" />
              </div>
              <div className="flex-1">
                <p className="font-medium">{achievement.name}</p>
                <p className="text-sm opacity-75">{achievement.description}</p>
              </div>
              {achievement.completed && (
                <div className="w-6 h-6 bg-yellow-500 rounded-full flex items-center justify-center">
                  <span className="text-black text-xs font-bold">✓</span>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Profile;
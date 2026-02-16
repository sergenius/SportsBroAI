import React, { useState } from 'react';
import { Users, Share2, Gift, Copy, Check, Star, TrendingUp } from 'lucide-react';
import { Referral } from '../types';

const Referrals: React.FC = () => {
  const [referralCode] = useState('SERGIO2024');
  const [copied, setCopied] = useState(false);
  
  const [referrals] = useState<Referral[]>([
    {
      id: '1',
      name: 'María García',
      email: 'maria@email.com',
      joinDate: new Date(Date.now() - 15 * 24 * 60 * 60 * 1000),
      status: 'active',
      commission: 25.50
    },
    {
      id: '2',
      name: 'Carlos López',
      email: 'carlos@email.com',
      joinDate: new Date(Date.now() - 8 * 24 * 60 * 60 * 1000),
      status: 'active',
      commission: 18.75
    },
    {
      id: '3',
      name: 'Ana Martín',
      email: 'ana@email.com',
      joinDate: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000),
      status: 'inactive',
      commission: 0
    }
  ]);

  const stats = {
    totalReferrals: referrals.length,
    activeReferrals: referrals.filter(r => r.status === 'active').length,
    totalCommission: referrals.reduce((sum, r) => sum + r.commission, 0),
    thisMonth: 44.25
  };

  const copyReferralCode = () => {
    navigator.clipboard.writeText(`https://sportspro.app/ref/${referralCode}`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const shareReferralLink = () => {
    if (navigator.share) {
      navigator.share({
        title: 'Únete a SportsPro',
        text: '¡Únete a SportsPro y obtén bonificaciones exclusivas!',
        url: `https://sportspro.app/ref/${referralCode}`
      });
    }
  };

  return (
    <div className="space-y-6 pb-20">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-white">Programa de Referidos</h2>
        <div className="flex items-center space-x-1 bg-purple-500/20 px-3 py-1 rounded-full">
          <Gift className="w-4 h-4 text-purple-400" />
          <span className="text-purple-400 text-sm font-medium">Gana €10</span>
        </div>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-2 gap-4">
        <div className="bg-gray-800/50 rounded-xl p-4 border border-gray-700/50">
          <div className="flex items-center justify-between mb-2">
            <div className="w-10 h-10 bg-purple-500/20 rounded-lg flex items-center justify-center">
              <Users className="w-5 h-5 text-purple-400" />
            </div>
            <span className="text-purple-400 text-sm font-medium">{stats.activeReferrals} activos</span>
          </div>
          <p className="text-white font-bold text-lg">{stats.totalReferrals}</p>
          <p className="text-gray-400 text-sm">Total Referidos</p>
        </div>

        <div className="bg-gray-800/50 rounded-xl p-4 border border-gray-700/50">
          <div className="flex items-center justify-between mb-2">
            <div className="w-10 h-10 bg-green-500/20 rounded-lg flex items-center justify-center">
              <TrendingUp className="w-5 h-5 text-green-400" />
            </div>
            <span className="text-green-400 text-sm font-medium">+€{stats.thisMonth}</span>
          </div>
          <p className="text-white font-bold text-lg">€{stats.totalCommission.toFixed(2)}</p>
          <p className="text-gray-400 text-sm">Total Comisiones</p>
        </div>
      </div>

      {/* Referral Link */}
      <div className="bg-gradient-to-r from-purple-500/20 to-pink-500/20 rounded-2xl p-6 border border-purple-500/30">
        <div className="text-center mb-4">
          <h3 className="text-white font-bold text-lg mb-2">Tu Código de Referido</h3>
          <p className="text-gray-300 text-sm">
            Comparte tu código y gana €10 por cada amigo que se registre
          </p>
        </div>

        <div className="bg-gray-800/50 rounded-xl p-4 mb-4">
          <div className="flex items-center justify-between">
            <div className="flex-1">
              <p className="text-gray-400 text-sm">Código:</p>
              <p className="text-white font-bold text-xl">{referralCode}</p>
            </div>
            <button
              onClick={copyReferralCode}
              className="flex items-center space-x-2 bg-yellow-500 text-black font-semibold py-2 px-4 rounded-lg hover:bg-yellow-400 transition-colors"
            >
              {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
              <span>{copied ? 'Copiado' : 'Copiar'}</span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <button
            onClick={copyReferralCode}
            className="bg-gray-700/50 text-white font-medium py-3 rounded-xl hover:bg-gray-600/50 transition-colors flex items-center justify-center space-x-2"
          >
            <Copy className="w-4 h-4" />
            <span>Copiar Enlace</span>
          </button>
          <button
            onClick={shareReferralLink}
            className="bg-gradient-to-r from-yellow-500 to-orange-500 text-black font-semibold py-3 rounded-xl hover:shadow-lg transition-all duration-300 transform hover:scale-105 flex items-center justify-center space-x-2"
          >
            <Share2 className="w-4 h-4" />
            <span>Compartir</span>
          </button>
        </div>
      </div>

      {/* How it Works */}
      <div className="bg-gray-800/50 rounded-2xl p-6 border border-gray-700/50">
        <h3 className="text-white font-semibold mb-4">¿Cómo Funciona?</h3>
        
        <div className="space-y-4">
          <div className="flex items-start space-x-3">
            <div className="w-8 h-8 bg-yellow-500 rounded-full flex items-center justify-center text-black font-bold text-sm">
              1
            </div>
            <div>
              <p className="text-white font-medium">Comparte tu código</p>
              <p className="text-gray-400 text-sm">Envía tu código de referido a tus amigos</p>
            </div>
          </div>
          
          <div className="flex items-start space-x-3">
            <div className="w-8 h-8 bg-yellow-500 rounded-full flex items-center justify-center text-black font-bold text-sm">
              2
            </div>
            <div>
              <p className="text-white font-medium">Ellos se registran</p>
              <p className="text-gray-400 text-sm">Tus amigos se registran usando tu código</p>
            </div>
          </div>
          
          <div className="flex items-start space-x-3">
            <div className="w-8 h-8 bg-yellow-500 rounded-full flex items-center justify-center text-black font-bold text-sm">
              3
            </div>
            <div>
              <p className="text-white font-medium">Ambos ganan</p>
              <p className="text-gray-400 text-sm">Tú ganas €10 y ellos obtienen €5 de bono</p>
            </div>
          </div>
        </div>
      </div>

      {/* Referrals List */}
      <div className="bg-gray-800/50 rounded-2xl border border-gray-700/50 overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-700/50">
          <h3 className="text-white font-semibold">Tus Referidos</h3>
        </div>

        <div className="divide-y divide-gray-700/50">
          {referrals.map((referral) => (
            <div key={referral.id} className="p-4 hover:bg-gray-700/30 transition-colors">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-gradient-to-br from-purple-400 to-pink-500 rounded-full flex items-center justify-center">
                    <span className="text-white font-bold text-sm">
                      {referral.name.charAt(0)}
                    </span>
                  </div>
                  <div>
                    <p className="text-white font-medium">{referral.name}</p>
                    <p className="text-gray-400 text-sm">{referral.email}</p>
                  </div>
                </div>
                
                <div className="text-right">
                  <div className="flex items-center space-x-2 mb-1">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                      referral.status === 'active' 
                        ? 'bg-green-500/20 text-green-400'
                        : 'bg-gray-500/20 text-gray-400'
                    }`}>
                      {referral.status === 'active' ? 'Activo' : 'Inactivo'}
                    </span>
                  </div>
                  <p className="text-white font-bold">€{referral.commission.toFixed(2)}</p>
                  <p className="text-gray-400 text-xs">
                    {new Date(referral.joinDate).toLocaleDateString()}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {referrals.length === 0 && (
          <div className="p-8 text-center">
            <div className="w-16 h-16 bg-gray-700/50 rounded-full flex items-center justify-center mx-auto mb-4">
              <Users className="w-8 h-8 text-gray-400" />
            </div>
            <h3 className="text-white font-medium mb-2">Aún no tienes referidos</h3>
            <p className="text-gray-400 text-sm">
              Comparte tu código para empezar a ganar comisiones
            </p>
          </div>
        )}
      </div>

      {/* Leaderboard */}
      <div className="bg-gray-800/50 rounded-2xl p-6 border border-gray-700/50">
        <h3 className="text-white font-semibold mb-4 flex items-center space-x-2">
          <Star className="w-5 h-5 text-yellow-400" />
          <span>Top Referidores</span>
        </h3>
        
        <div className="space-y-3">
          {[
            { name: 'Alex Pro', referrals: 47, commission: 470 },
            { name: 'María Expert', referrals: 32, commission: 320 },
            { name: 'Carlos Master', referrals: 28, commission: 280 }
          ].map((user, index) => (
            <div key={index} className="flex items-center justify-between p-3 bg-gray-700/30 rounded-xl">
              <div className="flex items-center space-x-3">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${
                  index === 0 ? 'bg-yellow-500 text-black' :
                  index === 1 ? 'bg-gray-400 text-black' :
                  'bg-orange-500 text-white'
                }`}>
                  {index + 1}
                </div>
                <div>
                  <p className="text-white font-medium">{user.name}</p>
                  <p className="text-gray-400 text-sm">{user.referrals} referidos</p>
                </div>
              </div>
              <p className="text-green-400 font-bold">€{user.commission}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Referrals;
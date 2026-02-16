import React, { useState, useEffect } from 'react';
import { Play, Clock, Trophy, TrendingUp } from 'lucide-react';
import { Match } from '../types';

const LiveBetting: React.FC = () => {
  const [liveMatches, setLiveMatches] = useState<Match[]>([
    {
      id: '1',
      homeTeam: 'Real Madrid',
      awayTeam: 'Barcelona',
      homeScore: 2,
      awayScore: 1,
      league: 'La Liga',
      status: 'live',
      time: "67'",
      odds: { home: 2.1, draw: 3.4, away: 3.8 }
    },
    {
      id: '2',
      homeTeam: 'Manchester City',
      awayTeam: 'Liverpool',
      homeScore: 1,
      awayScore: 1,
      league: 'Premier League',
      status: 'live',
      time: "45'",
      odds: { home: 1.9, draw: 3.2, away: 4.1 }
    },
    {
      id: '3',
      homeTeam: 'PSG',
      awayTeam: 'Lyon',
      homeScore: 0,
      awayScore: 0,
      league: 'Ligue 1',
      status: 'upcoming',
      time: '20:00',
      odds: { home: 1.6, draw: 4.2, away: 5.5 }
    }
  ]);

  const [selectedBets, setSelectedBets] = useState<{[key: string]: string}>({});

  useEffect(() => {
    const interval = setInterval(() => {
      setLiveMatches(matches => 
        matches.map(match => ({
          ...match,
          odds: {
            home: match.odds.home + (Math.random() - 0.5) * 0.1,
            draw: match.odds.draw + (Math.random() - 0.5) * 0.1,
            away: match.odds.away + (Math.random() - 0.5) * 0.1
          }
        }))
      );
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const handleBetSelect = (matchId: string, betType: string) => {
    setSelectedBets(prev => ({
      ...prev,
      [matchId]: prev[matchId] === betType ? '' : betType
    }));
  };

  const getBetButtonClass = (matchId: string, betType: string) => {
    const isSelected = selectedBets[matchId] === betType;
    return `flex-1 py-3 rounded-lg text-center font-medium transition-all duration-200 ${
      isSelected 
        ? 'bg-yellow-500 text-black shadow-lg transform scale-105' 
        : 'bg-gray-700/50 text-white hover:bg-gray-600/50'
    }`;
  };

  return (
    <div className="space-y-6 pb-20">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-white">Apuestas en Vivo</h2>
        <div className="flex items-center space-x-2 bg-red-500/20 px-3 py-1 rounded-full">
          <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
          <span className="text-red-400 text-sm font-medium">EN VIVO</span>
        </div>
      </div>

      {/* Live Matches */}
      <div className="space-y-4">
        {liveMatches.map((match) => (
          <div key={match.id} className="bg-gray-800/50 rounded-2xl p-6 border border-gray-700/50">
            {/* Match Header */}
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center">
                  <Trophy className="w-4 h-4 text-white" />
                </div>
                <span className="text-gray-300 text-sm">{match.league}</span>
              </div>
              <div className="flex items-center space-x-2">
                {match.status === 'live' ? (
                  <>
                    <Play className="w-4 h-4 text-red-500" />
                    <span className="text-red-400 font-medium">{match.time}</span>
                  </>
                ) : (
                  <>
                    <Clock className="w-4 h-4 text-gray-400" />
                    <span className="text-gray-400">{match.time}</span>
                  </>
                )}
              </div>
            </div>

            {/* Score Section */}
            <div className="flex items-center justify-between mb-6">
              <div className="flex-1 text-center">
                <p className="text-white font-semibold text-lg">{match.homeTeam}</p>
                <div className="w-12 h-12 mx-auto mt-2 bg-gray-700/50 rounded-full flex items-center justify-center">
                  <span className="text-2xl font-bold text-white">{match.homeScore}</span>
                </div>
              </div>
              
              <div className="px-4">
                <div className="text-center">
                  <span className="text-gray-400 text-sm">VS</span>
                </div>
              </div>
              
              <div className="flex-1 text-center">
                <p className="text-white font-semibold text-lg">{match.awayTeam}</p>
                <div className="w-12 h-12 mx-auto mt-2 bg-gray-700/50 rounded-full flex items-center justify-center">
                  <span className="text-2xl font-bold text-white">{match.awayScore}</span>
                </div>
              </div>
            </div>

            {/* Betting Options */}
            <div className="space-y-3">
              <div className="flex items-center justify-between mb-2">
                <span className="text-gray-300 text-sm">Resultado Final</span>
                <TrendingUp className="w-4 h-4 text-green-400" />
              </div>
              
              <div className="grid grid-cols-3 gap-2">
                <button 
                  onClick={() => handleBetSelect(match.id, 'home')}
                  className={getBetButtonClass(match.id, 'home')}
                >
                  <div>
                    <div className="text-sm opacity-75">Local</div>
                    <div className="font-bold">{match.odds.home.toFixed(2)}</div>
                  </div>
                </button>
                
                <button 
                  onClick={() => handleBetSelect(match.id, 'draw')}
                  className={getBetButtonClass(match.id, 'draw')}
                >
                  <div>
                    <div className="text-sm opacity-75">Empate</div>
                    <div className="font-bold">{match.odds.draw.toFixed(2)}</div>
                  </div>
                </button>
                
                <button 
                  onClick={() => handleBetSelect(match.id, 'away')}
                  className={getBetButtonClass(match.id, 'away')}
                >
                  <div>
                    <div className="text-sm opacity-75">Visitante</div>
                    <div className="font-bold">{match.odds.away.toFixed(2)}</div>
                  </div>
                </button>
              </div>
            </div>

            {/* AI Prediction */}
            {match.status === 'upcoming' && (
              <div className="mt-4 bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-xl p-3 border border-blue-500/30">
                <div className="flex items-center space-x-2 mb-2">
                  <div className="w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center">
                    <span className="text-white text-xs font-bold">AI</span>
                  </div>
                  <span className="text-blue-300 text-sm font-medium">Predicción IA</span>
                </div>
                <p className="text-white text-sm">
                  Probabilidad alta de más de 2.5 goles (73% confianza)
                </p>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Bet Slip */}
      {Object.keys(selectedBets).length > 0 && (
        <div className="fixed bottom-20 left-4 right-4 bg-gradient-to-r from-yellow-500 to-orange-500 rounded-xl p-4 shadow-2xl">
          <div className="flex items-center justify-between mb-2">
            <span className="text-black font-semibold">Boleto de Apuesta</span>
            <span className="text-black text-sm">{Object.keys(selectedBets).length} selección(es)</span>
          </div>
          <button className="w-full bg-black text-yellow-400 font-semibold py-3 rounded-lg hover:bg-gray-900 transition-colors">
            Realizar Apuesta
          </button>
        </div>
      )}
    </div>
  );
};

export default LiveBetting;
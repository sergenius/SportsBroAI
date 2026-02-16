import React, { useState } from 'react';
import { ArrowLeft, Clock, MapPin, Cloud, TrendingUp, Users, Target, Brain } from 'lucide-react';
import { MatchDetail as MatchDetailType } from '../types';

interface MatchDetailProps {
  matchId: string;
  onBack: () => void;
}

const MatchDetail: React.FC<MatchDetailProps> = ({ matchId, onBack }) => {
  const [selectedBets, setSelectedBets] = useState<{[key: string]: string}>({});
  
  // Mock match data - in real app this would come from props or API
  const match: MatchDetailType = {
    id: matchId,
    homeTeam: 'Real Madrid',
    awayTeam: 'Barcelona',
    homeScore: 0,
    awayScore: 0,
    league: 'La Liga',
    status: 'upcoming',
    time: '20:00',
    odds: { home: 2.1, draw: 3.4, away: 3.8 },
    description: 'El Clásico español en el Santiago Bernabéu',
    venue: 'Santiago Bernabéu, Madrid',
    weather: '18°C, Despejado',
    headToHead: {
      homeWins: 102,
      awayWins: 97,
      draws: 52
    },
    teamStats: {
      home: {
        form: 'WWDWL',
        goalsFor: 45,
        goalsAgainst: 18,
        possession: 62,
        shots: 18,
        corners: 7
      },
      away: {
        form: 'WLWWW',
        goalsFor: 38,
        goalsAgainst: 22,
        possession: 58,
        shots: 15,
        corners: 5
      }
    },
    availableBets: [
      {
        id: 'match-result',
        name: 'Resultado Final',
        options: [
          { id: 'home', name: 'Real Madrid', odds: 2.1 },
          { id: 'draw', name: 'Empate', odds: 3.4 },
          { id: 'away', name: 'Barcelona', odds: 3.8 }
        ]
      },
      {
        id: 'total-goals',
        name: 'Total de Goles',
        options: [
          { id: 'over-2.5', name: 'Más de 2.5', odds: 1.85 },
          { id: 'under-2.5', name: 'Menos de 2.5', odds: 1.95 }
        ]
      },
      {
        id: 'both-score',
        name: 'Ambos Equipos Anotan',
        options: [
          { id: 'yes', name: 'Sí', odds: 1.70 },
          { id: 'no', name: 'No', odds: 2.10 }
        ]
      }
    ],
    aiPrediction: {
      prediction: 'Más de 2.5 goles',
      confidence: 87,
      reasoning: [
        'Ambos equipos promedian más de 2 goles por partido',
        'Historial de goles en enfrentamientos directos',
        'Condiciones meteorológicas favorables',
        'Motivación alta por la rivalidad'
      ]
    }
  };

  const handleBetSelect = (betTypeId: string, optionId: string) => {
    setSelectedBets(prev => ({
      ...prev,
      [betTypeId]: prev[betTypeId] === optionId ? '' : optionId
    }));
  };

  const getFormColor = (result: string) => {
    switch (result) {
      case 'W': return 'bg-green-500';
      case 'D': return 'bg-yellow-500';
      case 'L': return 'bg-red-500';
      default: return 'bg-gray-500';
    }
  };

  return (
    <div className="space-y-6 pb-20">
      {/* Header */}
      <div className="flex items-center space-x-4">
        <button
          onClick={onBack}
          className="w-10 h-10 bg-gray-800/50 rounded-lg flex items-center justify-center border border-gray-700/50 hover:bg-gray-700/50 transition-colors"
        >
          <ArrowLeft className="w-5 h-5 text-white" />
        </button>
        <div>
          <h2 className="text-xl font-bold text-white">{match.homeTeam} vs {match.awayTeam}</h2>
          <p className="text-gray-400 text-sm">{match.league}</p>
        </div>
      </div>

      {/* Match Info */}
      <div className="bg-gray-800/50 rounded-2xl p-6 border border-gray-700/50">
        <div className="text-center mb-6">
          <div className="flex items-center justify-between mb-4">
            <div className="text-center flex-1">
              <div className="w-16 h-16 bg-gradient-to-br from-white to-gray-300 rounded-full mx-auto mb-2 flex items-center justify-center">
                <span className="text-gray-800 font-bold text-sm">RM</span>
              </div>
              <p className="text-white font-semibold">{match.homeTeam}</p>
            </div>
            
            <div className="text-center px-4">
              <div className="text-4xl font-bold text-white mb-2">
                {match.homeScore} - {match.awayScore}
              </div>
              <div className="flex items-center justify-center space-x-2 text-gray-400 text-sm">
                <Clock className="w-4 h-4" />
                <span>{match.time}</span>
              </div>
            </div>
            
            <div className="text-center flex-1">
              <div className="w-16 h-16 bg-gradient-to-br from-blue-600 to-red-600 rounded-full mx-auto mb-2 flex items-center justify-center">
                <span className="text-white font-bold text-sm">FCB</span>
              </div>
              <p className="text-white font-semibold">{match.awayTeam}</p>
            </div>
          </div>
          
          <div className="flex items-center justify-center space-x-4 text-sm text-gray-400">
            <div className="flex items-center space-x-1">
              <MapPin className="w-4 h-4" />
              <span>{match.venue}</span>
            </div>
            <div className="flex items-center space-x-1">
              <Cloud className="w-4 h-4" />
              <span>{match.weather}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Head to Head */}
      <div className="bg-gray-800/50 rounded-2xl p-6 border border-gray-700/50">
        <h3 className="text-white font-semibold mb-4 flex items-center space-x-2">
          <Users className="w-5 h-5" />
          <span>Historial de Enfrentamientos</span>
        </h3>
        
        <div className="grid grid-cols-3 gap-4 text-center">
          <div>
            <p className="text-2xl font-bold text-white">{match.headToHead.homeWins}</p>
            <p className="text-gray-400 text-sm">Victorias {match.homeTeam}</p>
          </div>
          <div>
            <p className="text-2xl font-bold text-white">{match.headToHead.draws}</p>
            <p className="text-gray-400 text-sm">Empates</p>
          </div>
          <div>
            <p className="text-2xl font-bold text-white">{match.headToHead.awayWins}</p>
            <p className="text-gray-400 text-sm">Victorias {match.awayTeam}</p>
          </div>
        </div>
      </div>

      {/* Team Stats */}
      <div className="bg-gray-800/50 rounded-2xl p-6 border border-gray-700/50">
        <h3 className="text-white font-semibold mb-4 flex items-center space-x-2">
          <Target className="w-5 h-5" />
          <span>Estadísticas del Equipo</span>
        </h3>
        
        <div className="space-y-4">
          {/* Form */}
          <div className="flex items-center justify-between">
            <div className="text-center">
              <p className="text-gray-400 text-sm mb-2">Forma (últimos 5)</p>
              <div className="flex space-x-1">
                {match.teamStats.home.form.split('').map((result, index) => (
                  <div key={index} className={`w-6 h-6 rounded-full flex items-center justify-center text-white text-xs font-bold ${getFormColor(result)}`}>
                    {result}
                  </div>
                ))}
              </div>
            </div>
            
            <div className="text-center">
              <p className="text-gray-400 text-sm mb-2">Forma (últimos 5)</p>
              <div className="flex space-x-1">
                {match.teamStats.away.form.split('').map((result, index) => (
                  <div key={index} className={`w-6 h-6 rounded-full flex items-center justify-center text-white text-xs font-bold ${getFormColor(result)}`}>
                    {result}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Stats Comparison */}
          {[
            { label: 'Goles a Favor', home: match.teamStats.home.goalsFor, away: match.teamStats.away.goalsFor },
            { label: 'Goles en Contra', home: match.teamStats.home.goalsAgainst, away: match.teamStats.away.goalsAgainst },
            { label: 'Posesión Promedio', home: match.teamStats.home.possession, away: match.teamStats.away.possession, suffix: '%' },
            { label: 'Tiros por Partido', home: match.teamStats.home.shots, away: match.teamStats.away.shots },
            { label: 'Corners por Partido', home: match.teamStats.home.corners, away: match.teamStats.away.corners }
          ].map((stat, index) => (
            <div key={index} className="flex items-center justify-between">
              <div className="text-white font-medium w-16 text-center">
                {stat.home}{stat.suffix || ''}
              </div>
              <div className="flex-1 mx-4">
                <p className="text-gray-400 text-sm text-center mb-1">{stat.label}</p>
                <div className="relative h-2 bg-gray-700 rounded-full">
                  <div 
                    className="absolute left-0 top-0 h-full bg-white rounded-full"
                    style={{ width: `${(stat.home / (stat.home + stat.away)) * 100}%` }}
                  ></div>
                </div>
              </div>
              <div className="text-white font-medium w-16 text-center">
                {stat.away}{stat.suffix || ''}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* AI Prediction */}
      <div className="bg-gradient-to-r from-purple-500/20 to-blue-500/20 rounded-2xl p-6 border border-purple-500/30">
        <h3 className="text-white font-semibold mb-4 flex items-center space-x-2">
          <Brain className="w-5 h-5 text-purple-400" />
          <span>Predicción IA</span>
        </h3>
        
        <div className="mb-4">
          <div className="flex items-center justify-between mb-2">
            <p className="text-white font-medium">{match.aiPrediction.prediction}</p>
            <div className="flex items-center space-x-2">
              <div className="w-full bg-gray-700 rounded-full h-2 w-24">
                <div 
                  className="bg-gradient-to-r from-green-400 to-blue-500 h-2 rounded-full"
                  style={{ width: `${match.aiPrediction.confidence}%` }}
                ></div>
              </div>
              <span className="text-green-400 font-bold text-sm">{match.aiPrediction.confidence}%</span>
            </div>
          </div>
        </div>
        
        <div className="space-y-2">
          <p className="text-gray-300 text-sm font-medium">Factores clave:</p>
          {match.aiPrediction.reasoning.map((reason, index) => (
            <div key={index} className="flex items-center space-x-2">
              <div className="w-1.5 h-1.5 bg-purple-400 rounded-full"></div>
              <p className="text-gray-400 text-sm">{reason}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Betting Options */}
      <div className="space-y-4">
        {match.availableBets.map((betType) => (
          <div key={betType.id} className="bg-gray-800/50 rounded-2xl p-6 border border-gray-700/50">
            <h3 className="text-white font-semibold mb-4">{betType.name}</h3>
            
            <div className="grid grid-cols-2 gap-3">
              {betType.options.map((option) => (
                <button
                  key={option.id}
                  onClick={() => handleBetSelect(betType.id, option.id)}
                  className={`p-4 rounded-xl border transition-all ${
                    selectedBets[betType.id] === option.id
                      ? 'border-yellow-500 bg-yellow-500/20'
                      : 'border-gray-600/50 bg-gray-700/30 hover:bg-gray-600/30'
                  }`}
                >
                  <div className="text-center">
                    <p className="text-white font-medium mb-1">{option.name}</p>
                    <p className="text-yellow-400 font-bold text-lg">{option.odds.toFixed(2)}</p>
                  </div>
                </button>
              ))}
            </div>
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

export default MatchDetail;
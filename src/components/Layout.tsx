import React, { useState } from 'react';
import { Home, TrendingUp, User, Bell, Settings, Trophy, BarChart3, Target, CreditCard, Users, Crown, HelpCircle, History } from 'lucide-react';

interface LayoutProps {
  children: React.ReactNode;
  currentPage: string;
  onNavigate: (page: string) => void;
}

const Layout: React.FC<LayoutProps> = ({ children, currentPage, onNavigate }) => {
  const [notifications] = useState(3);
  const [showMenu, setShowMenu] = useState(false);

  const navItems = [
    { id: 'dashboard', icon: Home, label: 'Inicio' },
    { id: 'live', icon: TrendingUp, label: 'En Vivo' },
    { id: 'analytics', icon: BarChart3, label: 'Análisis' },
    { id: 'profile', icon: User, label: 'Perfil' },
  ];

  const menuItems = [
    { id: 'strategies', icon: Target, label: 'Estrategias' },
    { id: 'history', icon: History, label: 'Historial' },
    { id: 'payments', icon: CreditCard, label: 'Pagos' },
    { id: 'referrals', icon: Users, label: 'Referidos' },
    { id: 'subscriptions', icon: Crown, label: 'Premium' },
    { id: 'support', icon: HelpCircle, label: 'Ayuda' },
    { id: 'settings', icon: Settings, label: 'Ajustes' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-black">
      {/* Header */}
      <header className="bg-gray-800/80 backdrop-blur-sm border-b border-gray-700/50 px-4 py-3">
        <div className="flex items-center justify-between max-w-7xl mx-auto">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-lg flex items-center justify-center">
              <Trophy className="w-5 h-5 text-white" />
            </div>
            <h1 className="text-xl font-bold text-white">SportsBroAI</h1>
          </div>
          
          <div className="flex items-center space-x-4">
            <button 
              onClick={() => onNavigate('notifications')}
              className="relative p-2 text-gray-400 hover:text-white transition-colors"
            >
              <Bell className="w-5 h-5" />
              {notifications > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                  {notifications}
                </span>
              )}
            </button>
            <div className="relative">
              <button 
                onClick={() => setShowMenu(!showMenu)}
                className="p-2 text-gray-400 hover:text-white transition-colors"
              >
                <Settings className="w-5 h-5" />
              </button>
              
              {/* Dropdown Menu */}
              {showMenu && (
                <div className="absolute right-0 top-12 w-48 bg-gray-800 rounded-xl border border-gray-700/50 shadow-2xl z-50">
                  <div className="py-2">
                    {menuItems.map((item) => (
                      <button
                        key={item.id}
                        onClick={() => {
                          onNavigate(item.id);
                          setShowMenu(false);
                        }}
                        className="w-full flex items-center space-x-3 px-4 py-3 text-gray-300 hover:text-white hover:bg-gray-700/50 transition-colors"
                      >
                        <item.icon className="w-4 h-4" />
                        <span className="text-sm">{item.label}</span>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 px-4 py-6">
        <div className="max-w-7xl mx-auto">
          {children}
        </div>
      </main>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 bg-gray-800/90 backdrop-blur-sm border-t border-gray-700/50 px-4 py-2">
        <div className="flex justify-around items-center max-w-md mx-auto">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => onNavigate(item.id)}
              className={`flex flex-col items-center space-y-1 p-2 rounded-lg transition-all ${
                currentPage === item.id
                  ? 'bg-yellow-500/20 text-yellow-400'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              <item.icon className="w-5 h-5" />
              <span className="text-xs">{item.label}</span>
            </button>
          ))}
        </div>
      </nav>
    </div>
  );
};

export default Layout;
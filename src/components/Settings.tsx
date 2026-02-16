import React, { useState } from 'react';
import { 
  Bell, 
  Shield, 
  CreditCard, 
  User, 
  Globe, 
  Moon, 
  Volume2, 
  Smartphone,
  Lock,
  AlertTriangle,
  ChevronRight
} from 'lucide-react';

const Settings: React.FC = () => {
  const [notifications, setNotifications] = useState({
    push: true,
    email: false,
    sms: true,
    betUpdates: true,
    promotions: false
  });

  const [limits, setLimits] = useState({
    dailyLimit: 500,
    weeklyLimit: 2000,
    monthlyLimit: 5000
  });

  const [preferences, setPreferences] = useState({
    language: 'es',
    currency: 'EUR',
    theme: 'dark',
    sound: true
  });

  const settingSections = [
    {
      title: 'Cuenta',
      icon: User,
      items: [
        { name: 'Información Personal', description: 'Actualiza tu perfil y datos', action: 'navigate' },
        { name: 'Verificación de Cuenta', description: 'Verifica tu identidad', action: 'navigate', status: 'pending' },
        { name: 'Cambiar Contraseña', description: 'Actualiza tu contraseña', action: 'navigate' }
      ]
    },
    {
      title: 'Seguridad',
      icon: Shield,
      items: [
        { name: 'Autenticación de Dos Factores', description: '2FA activado', action: 'toggle', enabled: true },
        { name: 'Sesiones Activas', description: 'Gestiona tus dispositivos', action: 'navigate' },
        { name: 'Historial de Acceso', description: 'Ver inicios de sesión', action: 'navigate' }
      ]
    },
    {
      title: 'Límites de Apuesta',
      icon: AlertTriangle,
      items: [
        { name: 'Límite Diario', description: `€${limits.dailyLimit}`, action: 'edit' },
        { name: 'Límite Semanal', description: `€${limits.weeklyLimit}`, action: 'edit' },
        { name: 'Límite Mensual', description: `€${limits.monthlyLimit}`, action: 'edit' }
      ]
    }
  ];

  const toggleNotification = (key: keyof typeof notifications) => {
    setNotifications(prev => ({
      ...prev,
      [key]: !prev[key]
    }));
  };

  return (
    <div className="space-y-6 pb-20">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-white">Configuración</h2>
        <div className="flex items-center space-x-1 bg-blue-500/20 px-3 py-1 rounded-full">
          <Shield className="w-4 h-4 text-blue-400" />
          <span className="text-blue-400 text-sm font-medium">Seguro</span>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-2 gap-4">
        <div className="bg-gray-800/50 rounded-xl p-4 border border-gray-700/50">
          <div className="flex items-center space-x-3 mb-2">
            <div className="w-10 h-10 bg-green-500/20 rounded-lg flex items-center justify-center">
              <Shield className="w-5 h-5 text-green-400" />
            </div>
            <div>
              <p className="text-white font-medium">Cuenta Verificada</p>
              <p className="text-green-400 text-sm">Nivel 2</p>
            </div>
          </div>
        </div>

        <div className="bg-gray-800/50 rounded-xl p-4 border border-gray-700/50">
          <div className="flex items-center space-x-3 mb-2">
            <div className="w-10 h-10 bg-yellow-500/20 rounded-lg flex items-center justify-center">
              <Lock className="w-5 h-5 text-yellow-400" />
            </div>
            <div>
              <p className="text-white font-medium">2FA Activo</p>
              <p className="text-yellow-400 text-sm">Protegido</p>
            </div>
          </div>
        </div>
      </div>

      {/* Notifications Settings */}
      <div className="bg-gray-800/50 rounded-2xl border border-gray-700/50 overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-700/50">
          <h3 className="text-white font-semibold flex items-center space-x-2">
            <Bell className="w-5 h-5" />
            <span>Notificaciones</span>
          </h3>
        </div>

        <div className="p-6 space-y-4">
          {Object.entries(notifications).map(([key, value]) => (
            <div key={key} className="flex items-center justify-between">
              <div>
                <p className="text-white font-medium">
                  {key === 'push' ? 'Notificaciones Push' :
                   key === 'email' ? 'Notificaciones Email' :
                   key === 'sms' ? 'Notificaciones SMS' :
                   key === 'betUpdates' ? 'Actualizaciones de Apuestas' :
                   'Promociones'}
                </p>
                <p className="text-gray-400 text-sm">
                  {key === 'push' ? 'Recibe alertas en tiempo real' :
                   key === 'email' ? 'Resúmenes por correo electrónico' :
                   key === 'sms' ? 'Alertas importantes por SMS' :
                   key === 'betUpdates' ? 'Estado de tus apuestas' :
                   'Ofertas y bonificaciones'}
                </p>
              </div>
              <button
                onClick={() => toggleNotification(key as keyof typeof notifications)}
                className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                  value ? 'bg-yellow-500' : 'bg-gray-600'
                }`}
              >
                <span
                  className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                    value ? 'translate-x-6' : 'translate-x-1'
                  }`}
                />
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Settings Sections */}
      {settingSections.map((section, index) => (
        <div key={index} className="bg-gray-800/50 rounded-2xl border border-gray-700/50 overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-700/50">
            <h3 className="text-white font-semibold flex items-center space-x-2">
              <section.icon className="w-5 h-5" />
              <span>{section.title}</span>
            </h3>
          </div>

          <div className="divide-y divide-gray-700/50">
            {section.items.map((item, itemIndex) => (
              <div key={itemIndex} className="px-6 py-4 hover:bg-gray-700/30 transition-colors">
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <div className="flex items-center space-x-2">
                      <p className="text-white font-medium">{item.name}</p>
                      {item.status === 'pending' && (
                        <span className="bg-yellow-500/20 text-yellow-400 text-xs px-2 py-1 rounded-full">
                          Pendiente
                        </span>
                      )}
                    </div>
                    <p className="text-gray-400 text-sm">{item.description}</p>
                  </div>
                  
                  <div className="flex items-center space-x-2">
                    {item.action === 'toggle' && (
                      <button
                        className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                          item.enabled ? 'bg-green-500' : 'bg-gray-600'
                        }`}
                      >
                        <span
                          className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                            item.enabled ? 'translate-x-6' : 'translate-x-1'
                          }`}
                        />
                      </button>
                    )}
                    <ChevronRight className="w-5 h-5 text-gray-400" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}

      {/* Preferences */}
      <div className="bg-gray-800/50 rounded-2xl border border-gray-700/50 overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-700/50">
          <h3 className="text-white font-semibold flex items-center space-x-2">
            <Globe className="w-5 h-5" />
            <span>Preferencias</span>
          </h3>
        </div>

        <div className="p-6 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-white font-medium">Idioma</p>
              <p className="text-gray-400 text-sm">Español</p>
            </div>
            <ChevronRight className="w-5 h-5 text-gray-400" />
          </div>

          <div className="flex items-center justify-between">
            <div>
              <p className="text-white font-medium">Moneda</p>
              <p className="text-gray-400 text-sm">EUR (€)</p>
            </div>
            <ChevronRight className="w-5 h-5 text-gray-400" />
          </div>

          <div className="flex items-center justify-between">
            <div>
              <p className="text-white font-medium">Tema</p>
              <p className="text-gray-400 text-sm">Oscuro</p>
            </div>
            <div className="flex items-center space-x-2">
              <Moon className="w-4 h-4 text-gray-400" />
              <ChevronRight className="w-5 h-5 text-gray-400" />
            </div>
          </div>

          <div className="flex items-center justify-between">
            <div>
              <p className="text-white font-medium">Sonidos</p>
              <p className="text-gray-400 text-sm">Activados</p>
            </div>
            <div className="flex items-center space-x-2">
              <Volume2 className="w-4 h-4 text-gray-400" />
              <button
                className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                  preferences.sound ? 'bg-yellow-500' : 'bg-gray-600'
                }`}
              >
                <span
                  className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                    preferences.sound ? 'translate-x-6' : 'translate-x-1'
                  }`}
                />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Danger Zone */}
      <div className="bg-red-500/10 rounded-2xl border border-red-500/30 overflow-hidden">
        <div className="px-6 py-4 border-b border-red-500/30">
          <h3 className="text-red-400 font-semibold flex items-center space-x-2">
            <AlertTriangle className="w-5 h-5" />
            <span>Zona de Peligro</span>
          </h3>
        </div>

        <div className="p-6 space-y-4">
          <button className="w-full text-left p-4 rounded-xl border border-red-500/30 hover:bg-red-500/10 transition-colors">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-red-400 font-medium">Autoexclusión Temporal</p>
                <p className="text-gray-400 text-sm">Suspende tu cuenta temporalmente</p>
              </div>
              <ChevronRight className="w-5 h-5 text-red-400" />
            </div>
          </button>

          <button className="w-full text-left p-4 rounded-xl border border-red-500/30 hover:bg-red-500/10 transition-colors">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-red-400 font-medium">Eliminar Cuenta</p>
                <p className="text-gray-400 text-sm">Elimina permanentemente tu cuenta</p>
              </div>
              <ChevronRight className="w-5 h-5 text-red-400" />
            </div>
          </button>
          </div>
        </div>
      </div>
  );
};

export default Settings;
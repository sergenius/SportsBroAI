import React, { useState } from 'react';
import { Bell, CheckCircle, AlertCircle, Info, X, Settings } from 'lucide-react';
import { Notification, Task } from '../types';

const Notifications: React.FC = () => {
  const [notifications, setNotifications] = useState<Notification[]>([
    {
      id: '1',
      title: 'Apuesta Ganada!',
      message: 'Tu apuesta en Real Madrid vs Barcelona ha sido ganadora. +$150',
      type: 'success',
      timestamp: new Date(Date.now() - 10 * 60 * 1000),
      read: false
    },
    {
      id: '2',
      title: 'Nuevo Tip Disponible',
      message: 'Nuestro modelo IA ha identificado una oportunidad en el partido Liverpool vs Chelsea',
      type: 'info',
      timestamp: new Date(Date.now() - 30 * 60 * 1000),
      read: false
    },
    {
      id: '3',
      title: 'Límite de Apuesta',
      message: 'Te acercas al límite diario de apuestas. Quedan $500 disponibles.',
      type: 'warning',
      timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000),
      read: true
    },
  ]);

  const [tasks, setTasks] = useState<Task[]>([
    {
      id: '1',
      title: 'Activa las notificaciones',
      description: 'Habilita las notificaciones push para no perderte ninguna oportunidad',
      reward: 50,
      completed: false,
      type: 'daily'
    },
    {
      id: '2',
      title: 'Realiza tu primera apuesta',
      description: 'Coloca tu primera apuesta para comenzar tu experiencia',
      reward: 100,
      completed: true,
      type: 'achievement'
    },
    {
      id: '3',
      title: 'Comparte con amigos',
      description: 'Invita a tus amigos y obtén bonificaciones por cada referido',
      reward: 200,
      completed: false,
      type: 'weekly'
    },
    {
      id: '4',
      title: 'Sigue una estrategia',
      description: 'Sigue al menos una estrategia de nuestros expertos',
      reward: 75,
      completed: false,
      type: 'daily'
    },
  ]);

  const markAsRead = (notificationId: string) => {
    setNotifications(prev => 
      prev.map(notif => 
        notif.id === notificationId ? { ...notif, read: true } : notif
      )
    );
  };

  const deleteNotification = (notificationId: string) => {
    setNotifications(prev => prev.filter(notif => notif.id !== notificationId));
  };

  const completeTask = (taskId: string) => {
    setTasks(prev =>
      prev.map(task =>
        task.id === taskId ? { ...task, completed: true } : task
      )
    );
  };

  const getNotificationIcon = (type: Notification['type']) => {
    switch (type) {
      case 'success':
        return <CheckCircle className="w-5 h-5 text-green-400" />;
      case 'warning':
        return <AlertCircle className="w-5 h-5 text-yellow-400" />;
      case 'error':
        return <AlertCircle className="w-5 h-5 text-red-400" />;
      default:
        return <Info className="w-5 h-5 text-blue-400" />;
    }
  };

  const getTaskTypeColor = (type: Task['type']) => {
    switch (type) {
      case 'daily':
        return 'bg-green-500/20 text-green-400 border-green-500/30';
      case 'weekly':
        return 'bg-blue-500/20 text-blue-400 border-blue-500/30';
      case 'achievement':
        return 'bg-purple-500/20 text-purple-400 border-purple-500/30';
      default:
        return 'bg-gray-500/20 text-gray-400 border-gray-500/30';
    }
  };

  const formatTimeAgo = (timestamp: Date) => {
    const now = new Date();
    const diff = now.getTime() - timestamp.getTime();
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(diff / 3600000);
    
    if (minutes < 60) {
      return `hace ${minutes}m`;
    } else {
      return `hace ${hours}h`;
    }
  };

  return (
    <div className="space-y-6 pb-20">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-white">Notificaciones</h2>
        <button className="p-2 text-gray-400 hover:text-white transition-colors">
          <Settings className="w-5 h-5" />
        </button>
      </div>

      {/* Notifications Section */}
      <div className="bg-gray-800/50 rounded-2xl border border-gray-700/50 overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-700/50">
          <div className="flex items-center justify-between">
            <h3 className="text-white font-semibold flex items-center space-x-2">
              <Bell className="w-5 h-5" />
              <span>Notificaciones Recientes</span>
            </h3>
            <span className="text-gray-400 text-sm">
              {notifications.filter(n => !n.read).length} sin leer
            </span>
          </div>
        </div>

        <div className="divide-y divide-gray-700/50">
          {notifications.map((notification) => (
            <div
              key={notification.id}
              className={`p-4 transition-all hover:bg-gray-700/30 ${
                !notification.read ? 'bg-gray-700/20' : ''
              }`}
            >
              <div className="flex items-start space-x-3">
                {getNotificationIcon(notification.type)}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-1">
                    <p className="text-white font-medium">{notification.title}</p>
                    <div className="flex items-center space-x-2">
                      <span className="text-gray-400 text-xs">
                        {formatTimeAgo(notification.timestamp)}
                      </span>
                      <button
                        onClick={() => deleteNotification(notification.id)}
                        className="text-gray-400 hover:text-red-400 transition-colors"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                  <p className="text-gray-400 text-sm">{notification.message}</p>
                  {!notification.read && (
                    <button
                      onClick={() => markAsRead(notification.id)}
                      className="text-yellow-400 text-xs mt-2 hover:text-yellow-300 transition-colors"
                    >
                      Marcar como leída
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Tasks Section */}
      <div className="bg-gray-800/50 rounded-2xl border border-gray-700/50 overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-700/50">
          <h3 className="text-white font-semibold">Centro de Tareas</h3>
          <p className="text-gray-400 text-sm mt-1">
            Completa tareas para ganar recompensas y mejorar tu experiencia
          </p>
        </div>

        <div className="p-6 space-y-4">
          {tasks.map((task) => (
            <div
              key={task.id}
              className={`rounded-xl p-4 border transition-all ${
                task.completed
                  ? 'bg-green-500/10 border-green-500/30'
                  : 'bg-gray-700/30 border-gray-600/30 hover:bg-gray-600/30'
              }`}
            >
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center space-x-3">
                  <div
                    className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all ${
                      task.completed
                        ? 'bg-green-500 border-green-500'
                        : 'border-gray-400 hover:border-yellow-400'
                    }`}
                  >
                    {task.completed && (
                      <CheckCircle className="w-4 h-4 text-white" />
                    )}
                  </div>
                  <div>
                    <h4 className="text-white font-medium">{task.title}</h4>
                    <p className="text-gray-400 text-sm">{task.description}</p>
                  </div>
                </div>
                
                <div className="text-right">
                  <div className="flex items-center space-x-2 mb-1">
                    <span
                      className={`px-2 py-1 text-xs font-medium rounded-full border ${getTaskTypeColor(
                        task.type
                      )}`}
                    >
                      {task.type === 'daily' ? 'Diaria' : task.type === 'weekly' ? 'Semanal' : 'Logro'}
                    </span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <span className="text-yellow-400 font-bold">+{task.reward}</span>
                    <span className="text-gray-400 text-sm">pts</span>
                  </div>
                </div>
              </div>

              {!task.completed && (
                <button
                  onClick={() => completeTask(task.id)}
                  className="w-full bg-gradient-to-r from-yellow-500 to-orange-500 text-black font-semibold py-2 rounded-lg hover:shadow-lg transition-all duration-300 transform hover:scale-105"
                >
                  Completar Tarea
                </button>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Summary */}
      <div className="bg-gradient-to-r from-yellow-500/20 to-orange-500/20 rounded-2xl p-6 border border-yellow-500/30">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-white font-semibold mb-1">¡Enhorabuena!</h3>
            <p className="text-gray-300 text-sm">
              Has completado {tasks.filter(t => t.completed).length} de {tasks.length} tareas disponibles
            </p>
          </div>
          <div className="text-right">
            <p className="text-yellow-400 font-bold text-xl">
              +{tasks.filter(t => t.completed).reduce((sum, t) => sum + t.reward, 0)} pts
            </p>
            <p className="text-gray-400 text-sm">Total ganado</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Notifications;
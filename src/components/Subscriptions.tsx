import React, { useState } from 'react';
import { Crown, Check, Star, Zap, TrendingUp, Shield, Users } from 'lucide-react';
import { Subscription } from '../types';

const Subscriptions: React.FC = () => {
  const [currentPlan] = useState('free');
  
  const subscriptions: Subscription[] = [
    {
      id: 'free',
      name: 'Gratuito',
      price: 0,
      duration: 'Siempre',
      features: [
        'Acceso básico a apuestas',
        'Estadísticas limitadas',
        '3 tips diarios',
        'Soporte por email'
      ]
    },
    {
      id: 'pro',
      name: 'Pro',
      price: 19.99,
      duration: 'mes',
      isPopular: true,
      features: [
        'Acceso completo a apuestas',
        'Estadísticas avanzadas',
        'Tips ilimitados',
        'Predicciones IA',
        'Análisis en tiempo real',
        'Soporte prioritario',
        'Sin publicidad'
      ]
    },
    {
      id: 'premium',
      name: 'Premium',
      price: 49.99,
      duration: 'mes',
      discount: 20,
      features: [
        'Todo lo de Pro',
        'Estrategias exclusivas',
        'Alertas personalizadas',
        'Análisis de expertos',
        'Acceso VIP a eventos',
        'Gestor personal',
        'Cashback 5%'
      ]
    }
  ];

  const benefits = [
    {
      icon: TrendingUp,
      title: 'Mejores Predicciones',
      description: 'Acceso a nuestro modelo de IA más avanzado con 85% de precisión'
    },
    {
      icon: Zap,
      title: 'Alertas Instantáneas',
      description: 'Recibe notificaciones en tiempo real sobre oportunidades de apuesta'
    },
    {
      icon: Shield,
      title: 'Análisis Profesional',
      description: 'Informes detallados de nuestro equipo de analistas deportivos'
    },
    {
      icon: Users,
      title: 'Comunidad VIP',
      description: 'Acceso exclusivo a grupos privados y discusiones de expertos'
    }
  ];

  return (
    <div className="space-y-6 pb-20">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-white">Suscripciones</h2>
        <div className="flex items-center space-x-1 bg-yellow-500/20 px-3 py-1 rounded-full">
          <Crown className="w-4 h-4 text-yellow-400" />
          <span className="text-yellow-400 text-sm font-medium">Premium</span>
        </div>
      </div>

      {/* Current Plan Status */}
      <div className="bg-gradient-to-r from-gray-800/50 to-gray-700/30 rounded-2xl p-6 border border-gray-700/50">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-white font-bold text-lg">Plan Actual</h3>
            <p className="text-yellow-400 font-medium capitalize">{currentPlan}</p>
          </div>
          <div className="w-16 h-16 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full flex items-center justify-center">
            <Crown className="w-8 h-8 text-white" />
          </div>
        </div>
        
        {currentPlan === 'free' ? (
          <div className="bg-gradient-to-r from-yellow-500/20 to-orange-500/20 rounded-xl p-4 border border-yellow-500/30">
            <p className="text-white font-medium mb-2">¡Mejora tu experiencia!</p>
            <p className="text-gray-300 text-sm">
              Desbloquea predicciones IA, análisis avanzados y mucho más con nuestros planes premium.
            </p>
          </div>
        ) : (
          <div className="bg-green-500/20 rounded-xl p-4 border border-green-500/30">
            <p className="text-green-400 font-medium mb-2">¡Plan activo!</p>
            <p className="text-gray-300 text-sm">
              Tu suscripción se renueva automáticamente el 15 de enero de 2024.
            </p>
          </div>
        )}
      </div>

      {/* Subscription Plans */}
      <div className="space-y-4">
        {subscriptions.map((plan) => (
          <div
            key={plan.id}
            className={`rounded-2xl p-6 border transition-all ${
              plan.isPopular
                ? 'border-yellow-500/50 bg-gradient-to-r from-yellow-500/10 to-orange-500/10'
                : 'border-gray-700/50 bg-gray-800/50'
            } ${currentPlan === plan.id ? 'ring-2 ring-green-500/50' : ''}`}
          >
            {/* Plan Header */}
            <div className="flex items-center justify-between mb-4">
              <div>
                <div className="flex items-center space-x-2 mb-1">
                  <h3 className="text-white font-bold text-xl">{plan.name}</h3>
                  {plan.isPopular && (
                    <span className="bg-yellow-500 text-black text-xs font-bold px-2 py-1 rounded-full">
                      MÁS POPULAR
                    </span>
                  )}
                  {currentPlan === plan.id && (
                    <span className="bg-green-500 text-white text-xs font-bold px-2 py-1 rounded-full">
                      ACTUAL
                    </span>
                  )}
                </div>
                <div className="flex items-baseline space-x-1">
                  <span className="text-white font-bold text-3xl">
                    €{plan.price}
                  </span>
                  {plan.price > 0 && (
                    <span className="text-gray-400 text-sm">/{plan.duration}</span>
                  )}
                  {plan.discount && (
                    <span className="bg-red-500 text-white text-xs font-bold px-2 py-1 rounded-full ml-2">
                      -{plan.discount}%
                    </span>
                  )}
                </div>
              </div>
              
              <div className={`w-12 h-12 rounded-full flex items-center justify-center ${
                plan.id === 'free' ? 'bg-gray-600' :
                plan.id === 'pro' ? 'bg-gradient-to-r from-blue-500 to-purple-500' :
                'bg-gradient-to-r from-yellow-400 to-orange-500'
              }`}>
                {plan.id === 'free' ? <Star className="w-6 h-6 text-white" /> :
                 plan.id === 'pro' ? <Zap className="w-6 h-6 text-white" /> :
                 <Crown className="w-6 h-6 text-white" />}
              </div>
            </div>

            {/* Features List */}
            <div className="space-y-3 mb-6">
              {plan.features.map((feature, index) => (
                <div key={index} className="flex items-center space-x-3">
                  <div className="w-5 h-5 bg-green-500 rounded-full flex items-center justify-center">
                    <Check className="w-3 h-3 text-white" />
                  </div>
                  <span className="text-gray-300 text-sm">{feature}</span>
                </div>
              ))}
            </div>

            {/* Action Button */}
            {currentPlan === plan.id ? (
              <button className="w-full bg-green-500/20 text-green-400 font-semibold py-3 rounded-xl border border-green-500/30 cursor-default">
                Plan Actual
              </button>
            ) : plan.id === 'free' ? (
              <button className="w-full bg-gray-600 text-white font-semibold py-3 rounded-xl cursor-default">
                Plan Gratuito
              </button>
            ) : (
              <button className="w-full bg-gradient-to-r from-yellow-500 to-orange-500 text-black font-semibold py-3 rounded-xl hover:shadow-lg transition-all duration-300 transform hover:scale-105">
                Actualizar a {plan.name}
              </button>
            )}
          </div>
        ))}
      </div>

      {/* Benefits Section */}
      <div className="bg-gray-800/50 rounded-2xl p-6 border border-gray-700/50">
        <h3 className="text-white font-semibold mb-4">¿Por qué actualizar?</h3>
        
        <div className="grid grid-cols-1 gap-4">
          {benefits.map((benefit, index) => (
            <div key={index} className="flex items-start space-x-3 p-3 bg-gray-700/30 rounded-xl">
              <div className="w-10 h-10 bg-yellow-500/20 rounded-lg flex items-center justify-center">
                <benefit.icon className="w-5 h-5 text-yellow-400" />
              </div>
              <div>
                <p className="text-white font-medium">{benefit.title}</p>
                <p className="text-gray-400 text-sm">{benefit.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Testimonials */}
      <div className="bg-gradient-to-r from-purple-500/20 to-pink-500/20 rounded-2xl p-6 border border-purple-500/30">
        <h3 className="text-white font-semibold mb-4 text-center">Lo que dicen nuestros usuarios</h3>
        
        <div className="space-y-4">
          <div className="bg-gray-800/50 rounded-xl p-4">
            <div className="flex items-center space-x-2 mb-2">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-4 h-4 text-yellow-400" fill="currentColor" />
              ))}
            </div>
            <p className="text-gray-300 text-sm mb-2">
              "Las predicciones IA han mejorado mis ganancias en un 40%. Totalmente recomendado."
            </p>
            <p className="text-gray-400 text-xs">- Carlos M., Usuario Premium</p>
          </div>
          
          <div className="bg-gray-800/50 rounded-xl p-4">
            <div className="flex items-center space-x-2 mb-2">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-4 h-4 text-yellow-400" fill="currentColor" />
              ))}
            </div>
            <p className="text-gray-300 text-sm mb-2">
              "El análisis en tiempo real es increíble. No puedo apostar sin SportsPro."
            </p>
            <p className="text-gray-400 text-xs">- Ana L., Usuario Pro</p>
          </div>
        </div>
      </div>

      {/* FAQ */}
      <div className="bg-gray-800/50 rounded-2xl p-6 border border-gray-700/50">
        <h3 className="text-white font-semibold mb-4">Preguntas Frecuentes</h3>
        
        <div className="space-y-4">
          <div>
            <p className="text-white font-medium mb-1">¿Puedo cancelar en cualquier momento?</p>
            <p className="text-gray-400 text-sm">
              Sí, puedes cancelar tu suscripción en cualquier momento desde tu perfil.
            </p>
          </div>
          
          <div>
            <p className="text-white font-medium mb-1">¿Hay garantía de devolución?</p>
            <p className="text-gray-400 text-sm">
              Ofrecemos garantía de devolución de 7 días para todos nuestros planes premium.
            </p>
          </div>
          
          <div>
            <p className="text-white font-medium mb-1">¿Las predicciones están garantizadas?</p>
            <p className="text-gray-400 text-sm">
              Nuestro modelo IA tiene 85% de precisión, pero las apuestas siempre conllevan riesgo.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Subscriptions;
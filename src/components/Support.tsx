import React, { useState } from 'react';
import { MessageCircle, Phone, Mail, HelpCircle, Search, ChevronDown, ChevronRight, Send } from 'lucide-react';

const Support: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('');
  const [expandedFaq, setExpandedFaq] = useState<string>('');
  const [message, setMessage] = useState('');
  const [searchQuery, setSearchQuery] = useState('');

  const faqCategories = [
    {
      id: 'account',
      name: 'Cuenta y Perfil',
      questions: [
        {
          id: 'verify-account',
          question: '¿Cómo verifico mi cuenta?',
          answer: 'Para verificar tu cuenta, ve a Configuración > Verificación de Cuenta y sube los documentos requeridos: DNI/Pasaporte y comprobante de domicilio.'
        },
        {
          id: 'change-password',
          question: '¿Cómo cambio mi contraseña?',
          answer: 'Puedes cambiar tu contraseña en Configuración > Seguridad > Cambiar Contraseña. Te recomendamos usar una contraseña segura.'
        },
        {
          id: 'two-factor',
          question: '¿Qué es la autenticación de dos factores?',
          answer: 'La autenticación de dos factores (2FA) añade una capa extra de seguridad a tu cuenta requiriendo un código adicional al iniciar sesión.'
        }
      ]
    },
    {
      id: 'betting',
      name: 'Apuestas',
      questions: [
        {
          id: 'place-bet',
          question: '¿Cómo realizo una apuesta?',
          answer: 'Selecciona un evento, elige tu predicción, ingresa el monto y confirma la apuesta. Asegúrate de tener saldo suficiente.'
        },
        {
          id: 'bet-limits',
          question: '¿Cuáles son los límites de apuesta?',
          answer: 'Los límites varían según tu nivel de verificación. Usuarios verificados pueden apostar hasta €5,000 por día.'
        },
        {
          id: 'cancel-bet',
          question: '¿Puedo cancelar una apuesta?',
          answer: 'Las apuestas solo pueden cancelarse antes del inicio del evento y dentro de los primeros 5 minutos después de realizarla.'
        }
      ]
    },
    {
      id: 'payments',
      name: 'Pagos',
      questions: [
        {
          id: 'deposit-methods',
          question: '¿Qué métodos de depósito aceptan?',
          answer: 'Aceptamos tarjetas de crédito/débito, PayPal, transferencias bancarias y criptomonedas como Bitcoin y Ethereum.'
        },
        {
          id: 'withdrawal-time',
          question: '¿Cuánto tardan los retiros?',
          answer: 'Los retiros a tarjetas tardan 1-3 días laborables, PayPal es instantáneo, y las transferencias bancarias 3-5 días laborables.'
        },
        {
          id: 'withdrawal-fees',
          question: '¿Hay comisiones por retiro?',
          answer: 'El primer retiro del mes es gratuito. Retiros adicionales tienen una comisión de €2.50.'
        }
      ]
    }
  ];

  const contactMethods = [
    {
      icon: MessageCircle,
      title: 'Chat en Vivo',
      description: 'Respuesta inmediata',
      availability: '24/7',
      action: 'Iniciar Chat'
    },
    {
      icon: Mail,
      title: 'Email',
      description: 'soporte@sportspro.app',
      availability: 'Respuesta en 2-4 horas',
      action: 'Enviar Email'
    },
    {
      icon: Phone,
      title: 'Teléfono',
      description: '+34 900 123 456',
      availability: 'Lun-Vie 9:00-18:00',
      action: 'Llamar'
    }
  ];

  const filteredFaqs = faqCategories.map(category => ({
    ...category,
    questions: category.questions.filter(q =>
      searchQuery === '' ||
      q.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
      q.answer.toLowerCase().includes(searchQuery.toLowerCase())
    )
  })).filter(category => category.questions.length > 0);

  const toggleFaq = (questionId: string) => {
    setExpandedFaq(expandedFaq === questionId ? '' : questionId);
  };

  return (
    <div className="space-y-6 pb-20">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-white">Centro de Ayuda</h2>
        <div className="flex items-center space-x-1 bg-blue-500/20 px-3 py-1 rounded-full">
          <HelpCircle className="w-4 h-4 text-blue-400" />
          <span className="text-blue-400 text-sm font-medium">24/7</span>
        </div>
      </div>

      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Buscar en la ayuda..."
          className="w-full bg-gray-800/50 border border-gray-700/50 rounded-xl py-3 pl-10 pr-4 text-white placeholder-gray-400 focus:border-yellow-500 focus:outline-none"
        />
      </div>

      {/* Contact Methods */}
      <div className="grid grid-cols-1 gap-4">
        {contactMethods.map((method, index) => (
          <div key={index} className="bg-gray-800/50 rounded-xl p-4 border border-gray-700/50">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-blue-500/20 rounded-lg flex items-center justify-center">
                  <method.icon className="w-5 h-5 text-blue-400" />
                </div>
                <div>
                  <p className="text-white font-medium">{method.title}</p>
                  <p className="text-gray-400 text-sm">{method.description}</p>
                  <p className="text-gray-500 text-xs">{method.availability}</p>
                </div>
              </div>
              <button className="bg-gradient-to-r from-blue-500 to-purple-500 text-white font-medium py-2 px-4 rounded-lg hover:shadow-lg transition-all duration-300 transform hover:scale-105">
                {method.action}
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Quick Contact Form */}
      <div className="bg-gray-800/50 rounded-2xl p-6 border border-gray-700/50">
        <h3 className="text-white font-semibold mb-4">Envíanos un Mensaje</h3>
        
        <div className="space-y-4">
          <div>
            <label className="block text-gray-400 text-sm mb-2">Categoría</label>
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="w-full bg-gray-700/50 border border-gray-600/50 rounded-xl py-3 px-4 text-white focus:border-yellow-500 focus:outline-none"
            >
              <option value="">Selecciona una categoría</option>
              <option value="account">Cuenta y Perfil</option>
              <option value="betting">Apuestas</option>
              <option value="payments">Pagos</option>
              <option value="technical">Problemas Técnicos</option>
              <option value="other">Otro</option>
            </select>
          </div>
          
          <div>
            <label className="block text-gray-400 text-sm mb-2">Mensaje</label>
            <textarea
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Describe tu consulta o problema..."
              rows={4}
              className="w-full bg-gray-700/50 border border-gray-600/50 rounded-xl py-3 px-4 text-white placeholder-gray-400 focus:border-yellow-500 focus:outline-none resize-none"
            />
          </div>
          
          <button
            disabled={!selectedCategory || !message.trim()}
            className="w-full bg-gradient-to-r from-yellow-500 to-orange-500 text-black font-semibold py-3 rounded-xl hover:shadow-lg transition-all duration-300 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none flex items-center justify-center space-x-2"
          >
            <Send className="w-4 h-4" />
            <span>Enviar Mensaje</span>
          </button>
        </div>
      </div>

      {/* FAQ Section */}
      <div className="bg-gray-800/50 rounded-2xl border border-gray-700/50 overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-700/50">
          <h3 className="text-white font-semibold">Preguntas Frecuentes</h3>
        </div>

        <div className="divide-y divide-gray-700/50">
          {filteredFaqs.map((category) => (
            <div key={category.id}>
              <div className="px-6 py-3 bg-gray-700/30">
                <h4 className="text-white font-medium text-sm">{category.name}</h4>
              </div>
              
              {category.questions.map((faq) => (
                <div key={faq.id}>
                  <button
                    onClick={() => toggleFaq(faq.id)}
                    className="w-full px-6 py-4 text-left hover:bg-gray-700/30 transition-colors"
                  >
                    <div className="flex items-center justify-between">
                      <p className="text-white font-medium">{faq.question}</p>
                      {expandedFaq === faq.id ? (
                        <ChevronDown className="w-5 h-5 text-gray-400" />
                      ) : (
                        <ChevronRight className="w-5 h-5 text-gray-400" />
                      )}
                    </div>
                  </button>
                  
                  {expandedFaq === faq.id && (
                    <div className="px-6 pb-4">
                      <p className="text-gray-400 text-sm leading-relaxed">
                        {faq.answer}
                      </p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          ))}
        </div>

        {filteredFaqs.length === 0 && searchQuery && (
          <div className="p-8 text-center">
            <div className="w-16 h-16 bg-gray-700/50 rounded-full flex items-center justify-center mx-auto mb-4">
              <Search className="w-8 h-8 text-gray-400" />
            </div>
            <h3 className="text-white font-medium mb-2">No se encontraron resultados</h3>
            <p className="text-gray-400 text-sm">
              Intenta con otros términos de búsqueda o contacta con nuestro soporte
            </p>
          </div>
        )}
      </div>

      {/* Status Page */}
      <div className="bg-gray-800/50 rounded-2xl p-6 border border-gray-700/50">
        <h3 className="text-white font-semibold mb-4">Estado del Sistema</h3>
        
        <div className="space-y-3">
          <div className="flex items-center justify-between p-3 bg-green-500/10 rounded-xl border border-green-500/30">
            <div className="flex items-center space-x-3">
              <div className="w-3 h-3 bg-green-500 rounded-full"></div>
              <span className="text-white font-medium">Plataforma de Apuestas</span>
            </div>
            <span className="text-green-400 text-sm">Operativo</span>
          </div>
          
          <div className="flex items-center justify-between p-3 bg-green-500/10 rounded-xl border border-green-500/30">
            <div className="flex items-center space-x-3">
              <div className="w-3 h-3 bg-green-500 rounded-full"></div>
              <span className="text-white font-medium">Sistema de Pagos</span>
            </div>
            <span className="text-green-400 text-sm">Operativo</span>
          </div>
          
          <div className="flex items-center justify-between p-3 bg-green-500/10 rounded-xl border border-green-500/30">
            <div className="flex items-center space-x-3">
              <div className="w-3 h-3 bg-green-500 rounded-full"></div>
              <span className="text-white font-medium">API de Datos</span>
            </div>
            <span className="text-green-400 text-sm">Operativo</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Support;
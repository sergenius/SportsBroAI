import React, { useState } from 'react';
import { CreditCard, Wallet, ArrowUpRight, ArrowDownLeft, Clock, CheckCircle, XCircle, Plus } from 'lucide-react';
import { Transaction, PaymentMethod } from '../types';

const Payments: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'deposit' | 'withdraw' | 'history'>('deposit');
  const [amount, setAmount] = useState('');
  const [selectedMethod, setSelectedMethod] = useState<string>('');

  const [transactions] = useState<Transaction[]>([
    {
      id: '1',
      type: 'deposit',
      amount: 500,
      status: 'completed',
      date: new Date(Date.now() - 2 * 60 * 60 * 1000),
      method: 'Visa **** 1234',
      description: 'Depósito con tarjeta'
    },
    {
      id: '2',
      type: 'bet',
      amount: -100,
      status: 'completed',
      date: new Date(Date.now() - 4 * 60 * 60 * 1000),
      description: 'Apuesta: Real Madrid vs Barcelona'
    },
    {
      id: '3',
      type: 'win',
      amount: 185,
      status: 'completed',
      date: new Date(Date.now() - 6 * 60 * 60 * 1000),
      description: 'Ganancia: Real Madrid vs Barcelona'
    },
    {
      id: '4',
      type: 'withdrawal',
      amount: -200,
      status: 'pending',
      date: new Date(Date.now() - 24 * 60 * 60 * 1000),
      method: 'Transferencia bancaria',
      description: 'Retiro a cuenta bancaria'
    }
  ]);

  const paymentMethods: PaymentMethod[] = [
    {
      id: 'visa',
      name: 'Tarjeta de Crédito/Débito',
      type: 'card',
      icon: '💳',
      minAmount: 10,
      maxAmount: 5000,
      processingTime: 'Instantáneo'
    },
    {
      id: 'paypal',
      name: 'PayPal',
      type: 'ewallet',
      icon: '🅿️',
      minAmount: 10,
      maxAmount: 2000,
      processingTime: 'Instantáneo'
    },
    {
      id: 'bank',
      name: 'Transferencia Bancaria',
      type: 'bank',
      icon: '🏦',
      minAmount: 50,
      maxAmount: 10000,
      processingTime: '1-3 días laborables'
    },
    {
      id: 'crypto',
      name: 'Criptomonedas',
      type: 'crypto',
      icon: '₿',
      minAmount: 20,
      maxAmount: 50000,
      processingTime: '10-30 minutos'
    }
  ];

  const balance = 7500;

  const getTransactionIcon = (type: Transaction['type']) => {
    switch (type) {
      case 'deposit':
        return <ArrowDownLeft className="w-5 h-5 text-green-400" />;
      case 'withdrawal':
        return <ArrowUpRight className="w-5 h-5 text-blue-400" />;
      case 'bet':
        return <ArrowUpRight className="w-5 h-5 text-red-400" />;
      case 'win':
        return <ArrowDownLeft className="w-5 h-5 text-green-400" />;
      default:
        return <Wallet className="w-5 h-5 text-gray-400" />;
    }
  };

  const getStatusIcon = (status: Transaction['status']) => {
    switch (status) {
      case 'completed':
        return <CheckCircle className="w-4 h-4 text-green-400" />;
      case 'pending':
        return <Clock className="w-4 h-4 text-yellow-400" />;
      case 'failed':
        return <XCircle className="w-4 h-4 text-red-400" />;
      default:
        return null;
    }
  };

  const formatTimeAgo = (date: Date) => {
    const now = new Date();
    const diff = now.getTime() - date.getTime();
    const hours = Math.floor(diff / 3600000);
    const days = Math.floor(diff / 86400000);
    
    if (days > 0) {
      return `hace ${days}d`;
    } else {
      return `hace ${hours}h`;
    }
  };

  return (
    <div className="space-y-6 pb-20">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-white">Pagos</h2>
        <div className="text-right">
          <p className="text-gray-400 text-sm">Saldo disponible</p>
          <p className="text-white font-bold text-xl">€{balance.toLocaleString()}</p>
        </div>
      </div>

      {/* Balance Card */}
      <div className="bg-gradient-to-r from-gray-800/50 to-gray-700/30 rounded-2xl p-6 border border-gray-700/50">
        <div className="flex items-center justify-between mb-4">
          <div>
            <p className="text-gray-400 text-sm">Balance Total</p>
            <p className="text-white font-bold text-3xl">€{balance.toLocaleString()}</p>
          </div>
          <div className="w-16 h-16 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full flex items-center justify-center">
            <Wallet className="w-8 h-8 text-white" />
          </div>
        </div>
        
        <div className="grid grid-cols-2 gap-4">
          <button className="bg-green-500/20 text-green-400 font-semibold py-3 rounded-xl hover:bg-green-500/30 transition-colors flex items-center justify-center space-x-2">
            <ArrowDownLeft className="w-5 h-5" />
            <span>Depositar</span>
          </button>
          <button className="bg-blue-500/20 text-blue-400 font-semibold py-3 rounded-xl hover:bg-blue-500/30 transition-colors flex items-center justify-center space-x-2">
            <ArrowUpRight className="w-5 h-5" />
            <span>Retirar</span>
          </button>
        </div>
      </div>

      {/* Tab Navigation */}
      <div className="flex space-x-2 bg-gray-800/50 rounded-xl p-1">
        {(['deposit', 'withdraw', 'history'] as const).map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`flex-1 py-2 px-4 rounded-lg text-sm font-medium transition-all ${
              activeTab === tab
                ? 'bg-yellow-500 text-black'
                : 'text-gray-400 hover:text-white'
            }`}
          >
            {tab === 'deposit' ? 'Depositar' : 
             tab === 'withdraw' ? 'Retirar' : 'Historial'}
          </button>
        ))}
      </div>

      {/* Deposit/Withdraw Form */}
      {(activeTab === 'deposit' || activeTab === 'withdraw') && (
        <div className="bg-gray-800/50 rounded-2xl p-6 border border-gray-700/50">
          <h3 className="text-white font-semibold mb-4">
            {activeTab === 'deposit' ? 'Realizar Depósito' : 'Realizar Retiro'}
          </h3>

          {/* Amount Input */}
          <div className="mb-6">
            <label className="block text-gray-400 text-sm mb-2">Cantidad</label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400">€</span>
              <input
                type="number"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                placeholder="0.00"
                className="w-full bg-gray-700/50 border border-gray-600/50 rounded-xl py-3 pl-8 pr-4 text-white placeholder-gray-400 focus:border-yellow-500 focus:outline-none"
              />
            </div>
          </div>

          {/* Payment Methods */}
          <div className="mb-6">
            <label className="block text-gray-400 text-sm mb-3">Método de Pago</label>
            <div className="space-y-3">
              {paymentMethods.map((method) => (
                <button
                  key={method.id}
                  onClick={() => setSelectedMethod(method.id)}
                  className={`w-full p-4 rounded-xl border transition-all text-left ${
                    selectedMethod === method.id
                      ? 'border-yellow-500 bg-yellow-500/10'
                      : 'border-gray-600/50 bg-gray-700/30 hover:bg-gray-600/30'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <span className="text-2xl">{method.icon}</span>
                      <div>
                        <p className="text-white font-medium">{method.name}</p>
                        <p className="text-gray-400 text-sm">
                          €{method.minAmount} - €{method.maxAmount.toLocaleString()}
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-gray-400 text-sm">{method.processingTime}</p>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Quick Amount Buttons */}
          <div className="mb-6">
            <label className="block text-gray-400 text-sm mb-3">Cantidades rápidas</label>
            <div className="grid grid-cols-4 gap-2">
              {[50, 100, 250, 500].map((quickAmount) => (
                <button
                  key={quickAmount}
                  onClick={() => setAmount(quickAmount.toString())}
                  className="py-2 px-3 bg-gray-700/50 text-white rounded-lg hover:bg-gray-600/50 transition-colors text-sm font-medium"
                >
                  €{quickAmount}
                </button>
              ))}
            </div>
          </div>

          {/* Submit Button */}
          <button
            disabled={!amount || !selectedMethod}
            className="w-full bg-gradient-to-r from-yellow-500 to-orange-500 text-black font-semibold py-3 rounded-xl hover:shadow-lg transition-all duration-300 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
          >
            {activeTab === 'deposit' ? 'Depositar' : 'Retirar'} €{amount || '0'}
          </button>
        </div>
      )}

      {/* Transaction History */}
      {activeTab === 'history' && (
        <div className="bg-gray-800/50 rounded-2xl border border-gray-700/50 overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-700/50">
            <h3 className="text-white font-semibold">Historial de Transacciones</h3>
          </div>

          <div className="divide-y divide-gray-700/50">
            {transactions.map((transaction) => (
              <div key={transaction.id} className="p-4 hover:bg-gray-700/30 transition-colors">
                <div className="flex items-center space-x-4">
                  <div className="w-10 h-10 bg-gray-700/50 rounded-lg flex items-center justify-center">
                    {getTransactionIcon(transaction.type)}
                  </div>
                  
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-1">
                      <p className="text-white font-medium">{transaction.description}</p>
                      <div className="flex items-center space-x-2">
                        <p className={`font-bold ${
                          transaction.amount > 0 ? 'text-green-400' : 'text-red-400'
                        }`}>
                          {transaction.amount > 0 ? '+' : ''}€{Math.abs(transaction.amount)}
                        </p>
                        {getStatusIcon(transaction.status)}
                      </div>
                    </div>
                    
                    <div className="flex items-center justify-between text-sm">
                      <p className="text-gray-400">
                        {transaction.method && `${transaction.method} • `}
                        {formatTimeAgo(transaction.date)}
                      </p>
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                        transaction.status === 'completed' ? 'bg-green-500/20 text-green-400' :
                        transaction.status === 'pending' ? 'bg-yellow-500/20 text-yellow-400' :
                        'bg-red-500/20 text-red-400'
                      }`}>
                        {transaction.status === 'completed' ? 'Completado' :
                         transaction.status === 'pending' ? 'Pendiente' : 'Fallido'}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Quick Stats */}
      <div className="grid grid-cols-3 gap-4">
        <div className="bg-gray-800/50 rounded-xl p-4 border border-gray-700/50 text-center">
          <p className="text-green-400 font-bold text-lg">
            €{transactions.filter(t => t.type === 'deposit').reduce((sum, t) => sum + t.amount, 0)}
          </p>
          <p className="text-gray-400 text-sm">Total Depositado</p>
        </div>
        
        <div className="bg-gray-800/50 rounded-xl p-4 border border-gray-700/50 text-center">
          <p className="text-blue-400 font-bold text-lg">
            €{Math.abs(transactions.filter(t => t.type === 'withdrawal').reduce((sum, t) => sum + t.amount, 0))}
          </p>
          <p className="text-gray-400 text-sm">Total Retirado</p>
        </div>
        
        <div className="bg-gray-800/50 rounded-xl p-4 border border-gray-700/50 text-center">
          <p className="text-yellow-400 font-bold text-lg">
            €{transactions.filter(t => t.type === 'win').reduce((sum, t) => sum + t.amount, 0)}
          </p>
          <p className="text-gray-400 text-sm">Total Ganado</p>
        </div>
      </div>
    </div>
  );
};

export default Payments;
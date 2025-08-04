import React, { useState } from 'react';
import { Mail, CheckCircle, AlertCircle, Send } from 'lucide-react';

const Newsletter: React.FC = () => {
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [message, setMessage] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!email || !name) {
      setStatus('error');
      setMessage('Por favor, preencha todos os campos.');
      return;
    }

    setStatus('loading');
    
    try {
      // Aqui você pode integrar com sua API de backend
      // Por enquanto, vamos simular o envio
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Simular sucesso
      setStatus('success');
      setMessage('Inscrição realizada com sucesso! Verifique seu email.');
      setEmail('');
      setName('');
      
      // Reset status after 5 seconds
      setTimeout(() => {
        setStatus('idle');
        setMessage('');
      }, 5000);
      
    } catch (error) {
      setStatus('error');
      setMessage('Erro ao realizar inscrição. Tente novamente.');
    }
  };

  return (
    <section id="newsletter" className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-primary-50 to-accent-50">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <div className="inline-flex items-center px-4 py-2 rounded-full bg-primary-100 text-primary-700 text-sm font-medium mb-6">
            <Mail className="h-4 w-4 mr-2" />
            Inscreva-se Gratuitamente
          </div>
          
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Receba as melhores notícias de{' '}
            <span className="gradient-text">IA e Automação</span>
          </h2>
          
          <p className="text-xl text-gray-600 mb-8">
            Junte-se a milhares de profissionais que já recebem nossa newsletter diária. 
            Sem spam, apenas conteúdo de qualidade.
          </p>
        </div>

        <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                  Nome Completo
                </label>
                <input
                  type="text"
                  id="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all duration-200"
                  placeholder="Seu nome completo"
                  required
                />
              </div>
              
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                  Email Profissional
                </label>
                <input
                  type="email"
                  id="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all duration-200"
                  placeholder="seu@email.com"
                  required
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={status === 'loading'}
              className="w-full btn-primary flex items-center justify-center space-x-2 text-lg py-4 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {status === 'loading' ? (
                <>
                  <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                  <span>Inscrevendo...</span>
                </>
              ) : (
                <>
                  <Send className="h-5 w-5" />
                  <span>Inscrever-se Gratuitamente</span>
                </>
              )}
            </button>

            {/* Status Messages */}
            {message && (
              <div className={`flex items-center space-x-2 p-4 rounded-lg ${
                status === 'success' 
                  ? 'bg-green-50 text-green-700 border border-green-200' 
                  : 'bg-red-50 text-red-700 border border-red-200'
              }`}>
                {status === 'success' ? (
                  <CheckCircle className="h-5 w-5" />
                ) : (
                  <AlertCircle className="h-5 w-5" />
                )}
                <span>{message}</span>
              </div>
            )}
          </form>

          {/* Benefits */}
          <div className="mt-8 pt-8 border-t border-gray-200">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
              <div className="flex flex-col items-center">
                <div className="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center mb-3">
                  <Mail className="h-6 w-6 text-primary-600" />
                </div>
                <h4 className="font-semibold text-gray-900 mb-1">Email + Telegram</h4>
                <p className="text-sm text-gray-600">Receba em ambos os canais</p>
              </div>
              
              <div className="flex flex-col items-center">
                <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mb-3">
                  <CheckCircle className="h-6 w-6 text-green-600" />
                </div>
                <h4 className="font-semibold text-gray-900 mb-1">Sem Spam</h4>
                <p className="text-sm text-gray-600">Apenas conteúdo relevante</p>
              </div>
              
              <div className="flex flex-col items-center">
                <div className="w-12 h-12 bg-accent-100 rounded-full flex items-center justify-center mb-3">
                  <Send className="h-6 w-6 text-accent-600" />
                </div>
                <h4 className="font-semibold text-gray-900 mb-1">Cancele Quando Quiser</h4>
                <p className="text-sm text-gray-600">Descadastro em 1 clique</p>
              </div>
            </div>
          </div>
        </div>

        {/* Social Proof */}
        <div className="text-center mt-12">
          <p className="text-gray-600 mb-4">Também nos siga no Telegram para updates em tempo real:</p>
          <a
            href="https://t.me/torusautomacoes"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center space-x-2 bg-blue-500 hover:bg-blue-600 text-white font-semibold py-3 px-6 rounded-lg transition-all duration-300 transform hover:scale-105"
          >
            <Send className="h-5 w-5" />
            <span>Canal Telegram</span>
          </a>
        </div>
      </div>
    </section>
   );
};

export default Newsletter;
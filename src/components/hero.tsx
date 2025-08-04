import React from 'react';
import { ArrowRight, Sparkles, TrendingUp, Clock } from 'lucide-react';

const Hero: React.FC = () => {
  const scrollToNewsletter = () => {
    document.getElementById('newsletter')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="inicio" className="pt-20 pb-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center">
          {/* Badge */}
          <div className="inline-flex items-center px-4 py-2 rounded-full bg-primary-100 text-primary-700 text-sm font-medium mb-8 animate-fade-in">
            <Sparkles className="h-4 w-4 mr-2" />
            Newsletter #1 de IA e Automação do Brasil
          </div>

          {/* Main Heading */}
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 mb-6 animate-slide-up">
            Domine o Futuro da{' '}
            <span className="gradient-text">
              Inteligência Artificial
            </span>
          </h1>

          {/* Subtitle */}
          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto leading-relaxed animate-slide-up">
            Receba as <strong>3 melhores notícias</strong> sobre IA e automação todos os dias. 
            Conteúdo curado por inteligência artificial para profissionais que querem se manter à frente.
          </p>

          {/* Stats */}
          <div className="flex flex-wrap justify-center gap-8 mb-12 animate-fade-in">
            <div className="flex items-center space-x-2 text-gray-600">
              <Clock className="h-5 w-5 text-primary-600" />
              <span className="font-medium">3 edições diárias</span>
            </div>
            <div className="flex items-center space-x-2 text-gray-600">
              <TrendingUp className="h-5 w-5 text-primary-600" />
              <span className="font-medium">Curadoria por IA</span>
            </div>
            <div className="flex items-center space-x-2 text-gray-600">
              <Sparkles className="h-5 w-5 text-primary-600" />
              <span className="font-medium">100% Gratuito</span>
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16">
            <button
              onClick={scrollToNewsletter}
              className="btn-primary flex items-center space-x-2 text-lg px-8 py-4"
            >
              <span>Receber Newsletter</span>
              <ArrowRight className="h-5 w-5" />
            </button>
            <a
              href="https://t.me/torusautomacoes"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary flex items-center space-x-2 text-lg px-8 py-4"
            >
              <span>Canal Telegram</span>
            </a>
          </div>

          {/* Hero Visual */}
          <div className="relative max-w-4xl mx-auto">
            <div className="bg-gradient-to-r from-primary-600 to-accent-600 rounded-2xl p-8 shadow-2xl animate-float">
              <div className="bg-white rounded-xl p-6 shadow-lg">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-3">
                    <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                    <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                    <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                  </div>
                  <span className="text-sm text-gray-500">Newsletter Torus</span>
                </div>
                <div className="text-left space-y-3">
                  <div className="h-4 bg-gray-200 rounded w-3/4"></div>
                  <div className="h-4 bg-gray-200 rounded w-1/2"></div>
                  <div className="h-4 bg-primary-200 rounded w-2/3"></div>
                  <div className="h-4 bg-gray-200 rounded w-5/6"></div>
                </div>
              </div>
            </div>
            
            {/* Floating elements */}
            <div className="absolute -top-4 -left-4 w-20 h-20 bg-accent-500 rounded-full opacity-20 animate-pulse-slow"></div>
            <div className="absolute -bottom-4 -right-4 w-16 h-16 bg-primary-500 rounded-full opacity-20 animate-pulse-slow"></div>
          </div>
        </div>
      </div>
    </section>
   );
};

export default Hero;
import React from 'react';
import { Brain, Zap, Clock, Target, Globe, Shield } from 'lucide-react';

const Features: React.FC = () => {
  const features = [
    {
      icon: Brain,
      title: 'Curadoria por IA',
      description: 'Algoritmos avançados selecionam apenas as notícias mais relevantes e impactantes do mundo da tecnologia.',
      color: 'text-purple-600'
    },
    {
      icon: Clock,
      title: '3 Edições Diárias',
      description: 'Manhã (8h), tarde (18h) e noite (22h). Sempre atualizado com as últimas tendências e inovações.',
      color: 'text-blue-600'
    },
    {
      icon: Target,
      title: 'Conteúdo Focado',
      description: 'Especializado em IA, automação empresarial e tecnologias emergentes que realmente importam.',
      color: 'text-green-600'
    },
    {
      icon: Zap,
      title: 'Entrega Instantânea',
      description: 'Receba via email e Telegram simultaneamente. Nunca perca uma informação importante.',
      color: 'text-yellow-600'
    },
    {
      icon: Globe,
      title: 'Visão Global',
      description: 'Cobertura internacional com foco no mercado brasileiro e oportunidades locais.',
      color: 'text-indigo-600'
    },
    {
      icon: Shield,
      title: '100% Gratuito',
      description: 'Sem pegadinhas, sem spam. Apenas conteúdo de qualidade direto na sua caixa de entrada.',
      color: 'text-red-600'
    }
  ];

  return (
    <section id="sobre" className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Por que escolher a{' '}
            <span className="gradient-text">Torus Newsletter</span>?
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Desenvolvida para profissionais que precisam se manter atualizados 
            no mundo da inteligência artificial e automação empresarial.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-gray-50 rounded-xl p-6 card-hover border border-gray-100"
            >
              <div className={`inline-flex p-3 rounded-lg bg-white shadow-sm mb-4 ${feature.color}`}>
                <feature.icon className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                {feature.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>

        {/* Testimonial Section */}
        <div className="mt-20 bg-gradient-to-r from-primary-600 to-accent-600 rounded-2xl p-8 text-white text-center">
          <div className="max-w-3xl mx-auto">
            <h3 className="text-2xl font-bold mb-4">
              Junte-se a milhares de profissionais
            </h3>
            <p className="text-lg opacity-90 mb-6">
              "A Torus Newsletter se tornou minha fonte principal de informações sobre IA. 
              O conteúdo é sempre relevante e me ajuda a tomar decisões estratégicas na minha empresa."
            </p>
            <div className="flex items-center justify-center space-x-4">
              <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
                <span className="text-lg font-bold">M</span>
              </div>
              <div className="text-left">
                <p className="font-semibold">Maria Silva</p>
                <p className="text-sm opacity-75">CTO, TechCorp Brasil</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Features;
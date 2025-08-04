import React from 'react';
import { Bot, Zap, Mail, MessageCircle, Instagram, Linkedin } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-900 text-white py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center space-x-2 mb-4">
              <div className="relative">
                <Bot className="h-8 w-8 text-primary-400" />
                <Zap className="h-4 w-4 text-accent-400 absolute -top-1 -right-1" />
              </div>
              <span className="text-xl font-bold">Torus Newsletter</span>
            </div>
            <p className="text-gray-400 mb-6 max-w-md">
              A newsletter de IA e automação mais completa do Brasil. 
              Conteúdo curado por inteligência artificial para profissionais que querem se manter à frente.
            </p>
            <div className="flex space-x-4">
              <a
                href="https://instagram.com/torusautomacoes"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center hover:bg-primary-600 transition-colors"
              >
                <Instagram className="h-5 w-5" />
              </a>
              <a
                href="https://t.me/torusautomacoes"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center hover:bg-primary-600 transition-colors"
              >
                <MessageCircle className="h-5 w-5" />
              </a>
              <a
                href="mailto:newsletter@torusautomacoes.com"
                className="w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center hover:bg-primary-600 transition-colors"
              >
                <Mail className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Newsletter</h3>
            <ul className="space-y-3 text-gray-400">
              <li>
                <a href="#newsletter" className="hover:text-white transition-colors">
                  Inscrever-se
                </a>
              </li>
              <li>
                <a href="#sobre" className="hover:text-white transition-colors">
                  Como Funciona
                </a>
              </li>
              <li>
                <a href="https://t.me/torusautomacoes" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">
                  Canal Telegram
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  Arquivo de Edições
                </a>
              </li>
            </ul>
          </div>

          {/* Empresa */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Torus Automações</h3>
            <ul className="space-y-3 text-gray-400">
              <li>
                <a href="https://instagram.com/torusautomacoes" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">
                  Sobre Nós
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  Serviços
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  Grupo VIP
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  Contato
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-gray-800 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-400 text-sm">
            © 2025 Torus Automações. Todos os direitos reservados.
          </p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="text-gray-400 hover:text-white text-sm transition-colors">
              Política de Privacidade
            </a>
            <a href="#" className="text-gray-400 hover:text-white text-sm transition-colors">
              Termos de Uso
            </a>
            <a href="#" className="text-gray-400 hover:text-white text-sm transition-colors">
              Descadastrar
            </a>
          </div>
        </div>
      </div>
    </footer>
   );
};

export default Footer;
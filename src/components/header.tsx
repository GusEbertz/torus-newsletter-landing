import React, { useState, useEffect } from 'react';
import { Menu, X, Bot, Zap } from 'lucide-react';

const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      isScrolled ? 'bg-white/95 backdrop-blur-md shadow-lg' : 'bg-transparent'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          {/* Logo */}
          <div className="flex items-center space-x-2">
            <div className="relative">
              <Bot className="h-8 w-8 text-primary-600" />
              <Zap className="h-4 w-4 text-accent-500 absolute -top-1 -right-1" />
            </div>
            <span className="text-xl font-bold gradient-text">
              Torus Newsletter
            </span>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <a href="#inicio" className="text-gray-700 hover:text-primary-600 transition-colors font-medium">
              Início
            </a>
            <a href="#sobre" className="text-gray-700 hover:text-primary-600 transition-colors font-medium">
              Sobre
            </a>
            <a href="#newsletter" className="text-gray-700 hover:text-primary-600 transition-colors font-medium">
              Newsletter
            </a>
            <a 
              href="https://t.me/torusautomacoes" 
              target="_blank" 
              rel="noopener noreferrer"
              className="btn-primary"
            >
              Telegram
            </a>
          </nav>

          {/* Mobile menu button */}
          <button
            className="md:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors"
            onClick={( ) => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-gray-200 bg-white/95 backdrop-blur-md">
            <nav className="flex flex-col space-y-4">
              <a href="#inicio" className="text-gray-700 hover:text-primary-600 transition-colors font-medium">
                Início
              </a>
              <a href="#sobre" className="text-gray-700 hover:text-primary-600 transition-colors font-medium">
                Sobre
              </a>
              <a href="#newsletter" className="text-gray-700 hover:text-primary-600 transition-colors font-medium">
                Newsletter
              </a>
              <a 
                href="https://t.me/torusautomacoes" 
                target="_blank" 
                rel="noopener noreferrer"
                className="btn-primary inline-block text-center"
              >
                Telegram
              </a>
            </nav>
          </div>
         )}
      </div>
    </header>
  );
};

export default Header;
import React, { useState } from "react";
import { Button } from "./ui/button";
import { Menu, X } from "lucide-react";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="dark-header">
      <div className="flex items-center">
        <div className="dark-logo text-2xl font-bold">
          <span className="text-white">Crypto</span>
          <span style={{ color: 'var(--brand-primary)' }}>Wallet</span>
          <span className="text-white">Checker</span>
        </div>
      </div>
      
      <nav className="dark-nav hidden md:flex">
        <a href="#features" className="dark-nav-link">Возможности</a>
        <a href="#example" className="dark-nav-link">Пример отчета</a>
        <a href="#contact" className="dark-nav-link">Контакты</a>
      </nav>

      <div className="hidden md:block">
        <Button 
          className="btn-primary"
          onClick={() => window.open('https://t.me/CryptoWalletChecker_bot', '_blank')}
        >
          Получить демо-отчет
        </Button>
      </div>

      {/* Mobile menu button */}
      <button
        className="md:hidden text-white"
        onClick={() => setIsMenuOpen(!isMenuOpen)}
      >
        {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
      </button>

      {/* Mobile menu */}
      {isMenuOpen && (
        <div className="absolute top-20 left-0 right-0 bg-black border-t border-gray-800 md:hidden">
          <nav className="flex flex-col p-4 space-y-4">
            <a href="#features" className="dark-nav-link">Возможности</a>
            <a href="#example" className="dark-nav-link">Пример отчета</a>
            <a href="#contact" className="dark-nav-link">Контакты</a>
            <Button 
              className="btn-primary mt-4"
              onClick={() => window.open('https://t.me/CryptoWalletChecker_bot', '_blank')}
            >
              Получить демо-отчет
            </Button>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;
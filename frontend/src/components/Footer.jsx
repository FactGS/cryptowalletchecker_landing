import React from "react";
import { Mail, MessageCircle, Globe } from "lucide-react";

const Footer = () => {
  return (
    <footer id="contact" className="bg-black border-t border-gray-800 py-16">
      <div className="dark-full-container">
        <div className="dark-content-container">
          <div className="grid md:grid-cols-3 gap-12 mb-12">
            {/* Brand */}
            <div className="space-y-6">
              <div className="text-2xl font-bold">
                <span className="text-white">Crypto</span>
                <span style={{ color: 'var(--brand-primary)' }}>Wallet</span>
                <span className="text-white">Checker</span>
              </div>
              <p className="body-small text-gray-400">
                Информационный сервис для анализа публичных данных криптокошельков. 
                Образовательный проект для изучения блокчейн-технологий.
              </p>
            </div>

            {/* Navigation */}
            <div className="space-y-6">
              <h3 className="heading-3">Навигация</h3>
              <nav className="space-y-3">
                <a href="#features" className="block text-gray-400 hover:text-white transition-colors">
                  Возможности
                </a>
                <a href="#example" className="block text-gray-400 hover:text-white transition-colors">
                  Пример отчета
                </a>
                <a href="#contact" className="block text-gray-400 hover:text-white transition-colors">
                  Контакты
                </a>
              </nav>
            </div>

            {/* Contact */}
            <div className="space-y-6">
              <h3 className="heading-3">Контакты</h3>
              <div className="space-y-4">
                <div className="flex items-center gap-3 text-gray-400">
                  <MessageCircle size={18} />
                  <a 
                    href="https://t.me/CryptoWalletChecker_bot" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="hover:text-white transition-colors"
                  >
                    @CryptoWalletChecker_bot
                  </a>
                </div>
                <div className="flex items-center gap-3 text-gray-400">
                  <Mail size={18} />
                  <a 
                    href="mailto:info@blockchaindata.info" 
                    className="hover:text-white transition-colors"
                  >
                    info@blockchaindata.info
                  </a>
                </div>
                <div className="flex items-center gap-3 text-gray-400">
                  <Globe size={18} />
                  <span>Доступно 24/7</span>
                </div>
              </div>
            </div>
          </div>

          {/* Legal */}
          <div className="border-t border-gray-800 pt-8">
            <div className="bg-gray-900/30 p-6 rounded-lg mb-6">
              <h4 className="text-white font-semibold mb-3">Юридический дисклеймер</h4>
              <p className="text-xs text-gray-400 leading-relaxed">
                Настоящий сервис предоставляет исключительно информационные и образовательные материалы 
                на основе публично доступных данных блокчейна. Информация не является финансовой консультацией, 
                рекомендацией к покупке или продаже, оценкой рисков или призывом к инвестированию. 
                Все данные предоставляются "как есть" без каких-либо гарантий. Пользователи несут 
                полную ответственность за принимаемые на основе полученной информации решения.
              </p>
            </div>
            
            <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-500">
              <p>© 2024 CryptoWalletChecker. Образовательный проект.</p>
              <div className="flex gap-6">
                <a href="#" className="hover:text-gray-300 transition-colors">Условия использования</a>
                <a href="#" className="hover:text-gray-300 transition-colors">Политика конфиденциальности</a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
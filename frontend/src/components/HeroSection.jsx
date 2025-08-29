import React from "react";
import { Button } from "./ui/button";
// import SplineBackground from "./SplineBackground";

const HeroSection = () => {
  return (
    <section className="min-h-screen flex items-center relative overflow-hidden">
      <div className="dark-full-container">
        <div className="dark-content-container">
          <div className="flex items-center justify-center min-h-[80vh]">
            {/* Full width content */}
            <div className="space-y-8 z-10 relative max-w-4xl mx-auto text-center">
              <div className="space-y-6">
                <h1 className="display-huge">
                  Анализ 
                  <br />
                  <span style={{ color: 'var(--brand-primary)' }}>
                    криптокошельков
                  </span>
                </h1>
                <p className="body-large mx-auto">
                  Изучайте публичную историю и статистику транзакций в Bitcoin, 
                  Ethereum, TON и других сетях. Информационный сервис для анализа 
                  данных блокчейна.
                </p>
              </div>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button 
                  className="btn-primary"
                  size="lg"
                  onClick={() => window.open('https://t.me/CryptoWalletChecker_bot', '_blank')}
                >
                  Получить демо-отчет
                </Button>
                <Button 
                  className="btn-secondary"
                  size="lg"
                  onClick={() => document.getElementById('features')?.scrollIntoView({ behavior: 'smooth' })}
                >
                  Узнать больше
                </Button>
              </div>

              {/* Disclaimer */}
              <div className="bg-gray-900/50 border border-gray-800 p-4 rounded-sm max-w-2xl mx-auto">
                <p className="text-sm text-gray-400">
                  <strong>Важно:</strong> Сервис предоставляет исключительно информационные данные 
                  из публичных источников блокчейна и не является финансовой рекомендацией.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
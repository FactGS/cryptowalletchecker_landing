import React, { Suspense } from "react";
import { Button } from "./ui/button";
// import SplineBackground from "./SplineBackground";

const HeroSection = () => {
  return (
    <section className="min-h-screen flex items-center relative overflow-hidden">
      <div className="dark-full-container">
        <div className="dark-content-container">
          <div className="grid lg:grid-cols-2 gap-12 items-center min-h-[80vh]">
            {/* Left content */}
            <div className="space-y-8 z-10 relative">
              <div className="space-y-6">
                <h1 className="display-huge">
                  Анализ данных 
                  <br />
                  <span style={{ color: 'var(--brand-primary)' }}>
                    блокчейн-кошельков
                  </span>
                </h1>
                <p className="body-large max-w-2xl">
                  Изучайте публичную историю и статистику транзакций в Bitcoin, 
                  Ethereum, TON и других сетях. Информационный сервис для анализа 
                  данных блокчейна.
                </p>
              </div>
              
              <div className="flex flex-col sm:flex-row gap-4">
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
              <div className="bg-gray-900/50 border border-gray-800 p-4 rounded-sm">
                <p className="text-sm text-gray-400">
                  <strong>Важно:</strong> Сервис предоставляет исключительно информационные данные 
                  из публичных источников блокчейна и не является финансовой рекомендацией.
                </p>
              </div>
            </div>

            {/* Right side - Placeholder for future 3D */}
            <div className="relative lg:block hidden">
              <div className="w-full h-[600px] relative overflow-visible">
                <div className="w-full h-full bg-gradient-to-br from-gray-900 to-black rounded-lg flex items-center justify-center border border-gray-800">
                  <div className="text-center">
                    <div className="w-20 h-20 mx-auto mb-4 rounded-full border-2 flex items-center justify-center" style={{ borderColor: 'var(--brand-primary)' }}>
                      <div className="w-8 h-8 rounded-full" style={{ backgroundColor: 'var(--brand-primary)' }}></div>
                    </div>
                    <p className="text-gray-400">3D Blockchain Visualization</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
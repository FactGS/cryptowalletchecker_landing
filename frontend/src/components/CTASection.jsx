import React from "react";
import { Button } from "./ui/button";
import { ArrowRight, MessageCircle } from "lucide-react";

const CTASection = () => {
  return (
    <section className="py-24">
      <div className="dark-full-container">
        <div className="dark-content-container">
          <div className="text-center space-y-8 max-w-4xl mx-auto">
            <h2 className="display-large">
              Готовы изучить данные 
              <br />
              <span style={{ color: 'var(--brand-primary)' }}>блокчейна?</span>
            </h2>
            
            <p className="body-large text-gray-300 max-w-2xl mx-auto">
              Получите демонстрационный отчет для любого Bitcoin, Ethereum или TON адреса 
              и убедитесь в качестве нашего анализа данных
            </p>

            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
              <Button 
                className="btn-primary text-lg px-8 py-4"
                size="lg"
                onClick={() => window.open('https://t.me/CryptoWalletChecker_bot', '_blank')}
              >
                <MessageCircle className="mr-2" size={20} />
                Получить демо-отчет
                <ArrowRight className="ml-2" size={20} />
              </Button>
              
              <Button 
                className="btn-secondary text-lg px-8 py-4"
                size="lg"
                onClick={() => document.getElementById('features')?.scrollIntoView({ behavior: 'smooth' })}
              >
                Узнать больше
              </Button>
            </div>

            <div className="bg-gray-900/30 border border-gray-800 p-6 rounded-lg max-w-2xl mx-auto mt-12">
              <p className="text-sm text-gray-400 leading-relaxed">
                <strong className="text-gray-300">Образовательный сервис:</strong> Мы предоставляем 
                информационные данные о публичных блокчейн-транзакциях исключительно для изучения 
                и анализа. Сервис не предоставляет финансовых советов и не является инструментом 
                для принятия инвестиционных решений.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTASection;
import React from "react";
import { Database, Shield, Network } from "lucide-react";
import { Card, CardContent } from "./ui/card";

const FeaturesSection = () => {
  const features = [
    {
      icon: Database,
      title: "Публичная статистика",
      description: "Анализ транзакций, балансов и активности на основе открытых данных блокчейна"
    },
    {
      icon: Shield,
      title: "Проверка по реестрам",
      description: "Сопоставление адресов с известными публичными реестрами и базами данных"
    },
    {
      icon: Network,
      title: "Мультичейн поддержка",
      description: "Работа с Bitcoin, Ethereum, TON, BSC и другими популярными блокчейн-сетями"
    }
  ];

  return (
    <section id="features" className="py-24">
      <div className="dark-full-container">
        <div className="dark-content-container">
          <div className="text-center mb-16">
            <h2 className="display-large mb-6">
              Возможности <span style={{ color: 'var(--brand-primary)' }}>анализа</span>
            </h2>
            <p className="body-large max-w-3xl mx-auto">
              Наш сервис предоставляет комплексный анализ данных блокчейна 
              для образовательных и информационных целей
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {features.map((feature, index) => {
              const IconComponent = feature.icon;
              return (
                <Card 
                  key={index} 
                  className="border-gray-700 hover:border-gray-600 transition-all duration-300 group overflow-hidden relative"
                  style={{
                    background: `linear-gradient(135deg, var(--brand-gradient-start), var(--brand-gradient-end))`
                  }}
                >
                  <CardContent className="p-6 text-center space-y-4 relative z-10">
                    <div 
                      className="w-14 h-14 mx-auto rounded-lg flex items-center justify-center transition-all duration-300 group-hover:scale-110"
                      style={{ backgroundColor: 'rgba(0, 255, 209, 0.15)' }}
                    >
                      <IconComponent 
                        size={28} 
                        style={{ color: 'var(--brand-primary)' }}
                      />
                    </div>
                    <h3 className="heading-3 text-white">{feature.title}</h3>
                    <p className="body-small text-gray-300">{feature.description}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
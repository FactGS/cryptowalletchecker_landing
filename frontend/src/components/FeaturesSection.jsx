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

          <div className="dark-grid max-w-6xl mx-auto">
            {features.map((feature, index) => {
              const IconComponent = feature.icon;
              return (
                <Card key={index} className="bg-gray-900/50 border-gray-800 hover:bg-gray-900/70 transition-all duration-300 group">
                  <CardContent className="p-8 text-center space-y-6">
                    <div 
                      className="w-16 h-16 mx-auto rounded-lg flex items-center justify-center transition-all duration-300 group-hover:scale-110"
                      style={{ backgroundColor: 'rgba(0, 255, 209, 0.1)' }}
                    >
                      <IconComponent 
                        size={32} 
                        style={{ color: 'var(--brand-primary)' }}
                      />
                    </div>
                    <h3 className="heading-2">{feature.title}</h3>
                    <p className="body-medium text-gray-300">{feature.description}</p>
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
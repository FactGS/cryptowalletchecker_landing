import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";

const ReportExample = () => {
  const mockReport = {
    address: "0x742d35Cc…f44e",
    networks: "Мультичейн-анализ (Ethereum, Bitcoin, TON, BSC, Solana)",
    type: "EOA (Externally Owned Account — обычный кошелек)",
    walletAge: "более 3 месяцев назад (≈98 дней)",
    currentBalance: "Эквивалент ~0.01 ETH (активен в нескольких сетях)",
    lifetimeVolume: "~$42,500 USD",
    txCount: "124 (80 входящих / 44 исходящих)",
    avgTransaction: "≈$342 USD",
    activity: "Пики активности совпадают с рабочими днями (UTC+3)"
  };

  return (
    <section id="example" className="py-24 bg-gray-950/30">
      <div className="dark-full-container">
        <div className="dark-content-container">
          <div className="text-center mb-16">
            <h2 className="display-large mb-6">
              Пример <span style={{ color: 'var(--brand-primary)' }}>отчета</span>
            </h2>
            <p className="body-large max-w-3xl mx-auto">
              Образец аналитических данных, которые предоставляет наш сервис
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            <Card className="bg-gray-900/50 border-gray-800">
              <CardHeader>
                <CardTitle className="heading-2 flex items-center gap-4">
                  Анализ адреса Bitcoin
                  <Badge variant="outline" className="text-green-400 border-green-400">
                    Проверенный
                  </Badge>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-4">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-gray-400">Адрес</label>
                      <p className="font-mono text-sm bg-gray-800 p-3 rounded">
                        {mockReport.address}
                      </p>
                    </div>
                    
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-gray-400">Тип</label>
                      <p className="body-medium">{mockReport.type}</p>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-400">▫️ Сети</label>
                    <p className="body-medium">{mockReport.networks}</p>
                  </div>
                </div>

                <div className="border-t border-gray-700 pt-6">
                  <h4 className="heading-3 mb-4 flex items-center gap-2">
                    📊 ОБЗОР АКТИВНОСТИ (ACTIVITY OVERVIEW)
                  </h4>
                  
                  <div className="grid lg:grid-cols-2 gap-4 space-y-2">
                    <div>
                      <span className="text-gray-400">Возраст кошелька:</span>
                      <p className="body-medium">{mockReport.walletAge}</p>
                    </div>
                    
                    <div>
                      <span className="text-gray-400">Текущий баланс:</span>
                      <p className="body-medium">{mockReport.currentBalance}</p>
                    </div>
                    
                    <div>
                      <span className="text-gray-400">Суммарный объем транзакций:</span>
                      <p className="body-medium">{mockReport.lifetimeVolume}</p>
                    </div>
                    
                    <div>
                      <span className="text-gray-400">Всего транзакций:</span>
                      <p className="body-medium">{mockReport.txCount}</p>
                    </div>
                    
                    <div>
                      <span className="text-gray-400">Средняя сумма транзакции:</span>
                      <p className="body-medium">{mockReport.avgTransaction}</p>
                    </div>
                    
                    <div>
                      <span className="text-gray-400">Активность:</span>
                      <p className="body-medium">{mockReport.activity}</p>
                    </div>
                  </div>
                </div>

                <div className="border-t border-gray-700 pt-6">
                  <h4 className="heading-3 mb-4 flex items-center gap-2">
                    🔍 РЕЗУЛЬТАТЫ ИССЛЕДОВАНИЙ (RESEARCH RESULTS)
                  </h4>
                  
                  <div className="space-y-3 text-sm">
                    <p><strong>Публичные базы данных (CryptoScamDB):</strong> Записей не найдено.</p>
                    <p><strong>Публичные базы данных (Etherscan):</strong> Записей не найдено.</p>
                    <p><strong>Внутренние базы данных:</strong> Записей не найдено.</p>
                    <p><strong>Анализ кластеризации:</strong> Адрес относится к кластеру "Retail Holder".</p>
                    <p><strong>Связь с биржами:</strong> 2 прямых перевода на Binance, Kraken за 30 дней.</p>
                  </div>
                </div>

                <div className="border-t border-gray-700 pt-6">
                  <h4 className="heading-3 mb-4 flex items-center gap-2">
                    📝 ИНТЕРПРЕТАЦИЯ ДАННЫХ (DATA INTERPRETATION)  
                  </h4>
                  
                  <p className="body-small text-gray-300 leading-relaxed">
                    Адрес проявляет стандартную активность, характерную для розничного пользователя. 
                    Отсутствие взаимодействия со смарт-контрактами и DeFi-протоколами значительно 
                    снижает риски. Низкие показатели по метрикам санкций являются положительным сигналом.
                  </p>
                </div>

                <div className="bg-amber-900/20 border border-amber-800 p-4 rounded">
                  <p className="text-sm text-amber-200">
                    <strong>⚠️ ВАЖНОЕ ПРИМЕЧАНИЕ:</strong> Данный отчет содержит исключительно информацию из публичных 
                    источников и не является финансовой рекомендацией, гарантией безопасности 
                    или призывом к действию. Решение о проведении любой транзакции принимается 
                    вами самостоятельно и на ваш собственный риск.
                  </p>
                </div>
                
                <div className="bg-gray-800/50 p-4 rounded text-xs text-gray-400">
                  <p className="mb-2"><strong>Источники данных:</strong> Aggregated public blockchain data from Etherscan, BTC.com, Tonviewer, BscScan.</p>
                  <p><strong>Методология:</strong> Анализ включает проверку по публичным базам данных, базовый кластерный анализ и оценку рисков на основе открытых метрик.</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ReportExample;
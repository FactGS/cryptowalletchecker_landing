import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";

const ReportExample = () => {
  const mockData = {
    address: "1A1zP1eP5QGefi2DMPTfTL5SLmv7DivfNa",
    balance: "0.00000000 BTC",
    transactions: 1432,
    firstSeen: "2009-01-03",
    lastActivity: "2024-01-15",
    tags: ["Genesis Block", "Historical"]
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
              <CardContent className="space-y-8">
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-400">Адрес кошелька</label>
                    <p className="font-mono text-sm break-all bg-gray-800 p-3 rounded">
                      {mockData.address}
                    </p>
                  </div>
                  
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-400">Текущий баланс</label>
                    <p className="body-medium">{mockData.balance}</p>
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-400">Количество транзакций</label>
                    <p className="body-medium">{mockData.transactions.toLocaleString()}</p>
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-400">Первая активность</label>
                    <p className="body-medium">{mockData.firstSeen}</p>
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-400">Последняя активность</label>
                    <p className="body-medium">{mockData.lastActivity}</p>
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-400">Метки</label>
                    <div className="flex flex-wrap gap-2">
                      {mockData.tags.map((tag, index) => (
                        <Badge key={index} variant="secondary" className="bg-blue-900/30 text-blue-300">
                          {tag}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="bg-amber-900/20 border border-amber-800 p-4 rounded">
                  <p className="text-sm text-amber-200">
                    <strong>Дисклеймер:</strong> Данный отчет содержит исключительно информацию из публичных 
                    источников блокчейна и не является финансовой рекомендацией, оценкой безопасности 
                    или призывом к каким-либо действиям. Информация предоставляется в образовательных целях.
                  </p>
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
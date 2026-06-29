import React from 'react';
import './index.css';
import LineChartWidget from './components/LineChartWidget';
import InstitutionalRankingWidget from './components/InstitutionalRankingWidget';
import { Activity, TrendingUp, Users, Building2 } from 'lucide-react';

// Mock Data for Charts (Overall Stock and Futures)
const generateMockChartData = (start, trend) => {
  const data = [];
  let current = start;
  for (let i = 0; i < 60; i++) {
    current += trend + (Math.random() - 0.5) * 50;
    data.push({ time: `09:${i.toString().padStart(2, '0')}`, value: Math.round(current) });
  }
  return data;
};

const stockData = generateMockChartData(22000, 2);
const futuresData = generateMockChartData(22050, 2.2);

// Mock Data for Institutional Ranks
const foreignRanks = [
  { rank: 1, name: '台積電', code: '2330', type: 'buy', vol: '15,420' },
  { rank: 2, name: '鴻海', code: '2317', type: 'buy', vol: '12,300' },
  { rank: 3, name: '聯發科', code: '2454', type: 'sell', vol: '8,500' },
  { rank: 4, name: '長榮', code: '2603', type: 'buy', vol: '7,200' },
  { rank: 5, name: '富邦金', code: '2881', type: 'sell', vol: '6,400' },
  { rank: 6, name: '廣達', code: '2382', type: 'buy', vol: '5,800' },
  { rank: 7, name: '中鋼', code: '2002', type: 'sell', vol: '5,100' },
  { rank: 8, name: '台達電', code: '2308', type: 'buy', vol: '4,600' },
  { rank: 9, name: '緯創', code: '3231', type: 'sell', vol: '4,200' },
  { rank: 10, name: '兆豐金', code: '2886', type: 'buy', vol: '3,900' },
];

const trustRanks = [
  { rank: 1, name: '世芯-KY', code: '3661', type: 'buy', vol: '2,400' },
  { rank: 2, name: '聯詠', code: '3034', type: 'buy', vol: '2,100' },
  { rank: 3, name: '欣興', code: '3037', type: 'sell', vol: '1,800' },
  { rank: 4, name: '技嘉', code: '2376', type: 'buy', vol: '1,500' },
  { rank: 5, name: '智邦', code: '2345', type: 'sell', vol: '1,300' },
  { rank: 6, name: '台光電', code: '2383', type: 'buy', vol: '1,100' },
  { rank: 7, name: '聯電', code: '2303', type: 'sell', vol: '950' },
  { rank: 8, name: '奇鋐', code: '3017', type: 'buy', vol: '880' },
  { rank: 9, name: '雙鴻', code: '3324', type: 'sell', vol: '760' },
  { rank: 10, name: '瑞昱', code: '2379', type: 'buy', vol: '650' },
];

function App() {
  return (
    <div className="dashboard-container">
      {/* Top Left: Overall Stock Trend */}
      <div className="widget-card">
        <div className="widget-header">
          <h2 className="widget-title"><Activity size={20} color="#3b82f6" /> 台股大盤走勢 (加權指數)</h2>
        </div>
        <div className="widget-content">
          <LineChartWidget data={stockData} dataKey="value" color="#ef4444" />
        </div>
      </div>

      {/* Top Right: Futures Trend */}
      <div className="widget-card">
        <div className="widget-header">
          <h2 className="widget-title"><TrendingUp size={20} color="#8b5cf6" /> 台指期走勢 (TX)</h2>
        </div>
        <div className="widget-content">
          <LineChartWidget data={futuresData} dataKey="value" color="#ef4444" />
        </div>
      </div>

      {/* Bottom Left: Foreign Investors */}
      <div className="widget-card">
        <div className="widget-header">
          <h2 className="widget-title"><Users size={20} color="#10b981" /> 外資買賣超前十名 (前一日)</h2>
        </div>
        <div className="widget-content">
          <InstitutionalRankingWidget data={foreignRanks} />
        </div>
      </div>

      {/* Bottom Right: Investment Trust */}
      <div className="widget-card">
        <div className="widget-header">
          <h2 className="widget-title"><Building2 size={20} color="#f59e0b" /> 投信買賣超前十名 (前一日)</h2>
        </div>
        <div className="widget-content">
          <InstitutionalRankingWidget data={trustRanks} />
        </div>
      </div>
    </div>
  );
}

export default App;

import React, { useState, useEffect } from 'react';
import './index.css';
import LineChartWidget from './components/LineChartWidget';
import InstitutionalRankingWidget from './components/InstitutionalRankingWidget';
import { Activity, TrendingUp, Users, Building2, Clock } from 'lucide-react';

function App() {
  const [currentTime, setCurrentTime] = useState(new Date());
  
  const [marketData, setMarketData] = useState({ stockData: [], futuresData: [] });
  const [instData, setInstData] = useState({ foreignBuy: [], foreignSell: [], trustBuy: [], trustSell: [] });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Update clock every second
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    // Fetch real data from our local backend
    const fetchRealData = async () => {
      try {
        const [trendRes, rankingRes] = await Promise.all([
          fetch('http://localhost:3000/api/market-trend'),
          fetch('http://localhost:3000/api/institutional-ranking')
        ]);
        
        const trend = await trendRes.json();
        const ranking = await rankingRes.json();
        
        if (trend.stockData) setMarketData(trend);
        if (ranking.foreignBuy) setInstData(ranking);
        
      } catch (error) {
        console.error("Failed to fetch real data:", error);
      } finally {
        setLoading(false);
      }
    };
    
    fetchRealData();
  }, []);

  const formatDate = (date) => {
    return date.toLocaleString('zh-TW', { 
      year: 'numeric', month: '2-digit', day: '2-digit',
      hour: '2-digit', minute: '2-digit', second: '2-digit',
      hour12: false
    });
  };

  const todayString = `${currentTime.getFullYear()}/${String(currentTime.getMonth()+1).padStart(2, '0')}/${String(currentTime.getDate()).padStart(2, '0')}`;

  if (loading) {
    return (
      <div className="dashboard-layout" style={{ justifyContent: 'center', alignItems: 'center' }}>
        <h2 style={{ color: '#f8fafc' }}>連線至證交所讀取最新資料中...</h2>
      </div>
    );
  }

  return (
    <div className="dashboard-layout">
      {/* Header with Timestamp */}
      <header className="dashboard-header">
        <h1 className="dashboard-title">
          <Activity color="#3b82f6" /> 台股法人動向追蹤系統
        </h1>
        <div className="dashboard-time">
          <Clock size={18} /> 
          資料時間：{formatDate(currentTime)}
        </div>
      </header>

      {/* Main Grid */}
      <div className="dashboard-container">
        {/* Row 1: Charts */}
        <div className="widget-card">
          <div className="widget-header">
            <h2 className="widget-title"><Activity size={20} color="#3b82f6" /> 台股大盤走勢 (加權指數) - {todayString}</h2>
          </div>
          <div className="widget-content">
            <LineChartWidget data={marketData.stockData} dataKey="value" color="#ef4444" />
          </div>
        </div>

        <div className="widget-card">
          <div className="widget-header">
            <h2 className="widget-title"><TrendingUp size={20} color="#8b5cf6" /> 台指期走勢 (TX) - {todayString}</h2>
          </div>
          <div className="widget-content">
            <LineChartWidget data={marketData.futuresData} dataKey="value" color="#ef4444" />
          </div>
        </div>

        {/* Row 2: Foreign Investors */}
        <div className="widget-card">
          <div className="widget-header">
            <h2 className="widget-title"><Users size={20} color="#ef4444" /> 外資買超前十名 - {todayString}</h2>
          </div>
          <div className="widget-content">
            <InstitutionalRankingWidget data={instData.foreignBuy} type="buy" />
          </div>
        </div>

        <div className="widget-card">
          <div className="widget-header">
            <h2 className="widget-title"><Users size={20} color="#22c55e" /> 外資賣超前十名 - {todayString}</h2>
          </div>
          <div className="widget-content">
            <InstitutionalRankingWidget data={instData.foreignSell} type="sell" />
          </div>
        </div>

        {/* Row 3: Investment Trust */}
        <div className="widget-card">
          <div className="widget-header">
            <h2 className="widget-title"><Building2 size={20} color="#ef4444" /> 投信買超前十名 - {todayString}</h2>
          </div>
          <div className="widget-content">
            <InstitutionalRankingWidget data={instData.trustBuy} type="buy" />
          </div>
        </div>

        <div className="widget-card">
          <div className="widget-header">
            <h2 className="widget-title"><Building2 size={20} color="#22c55e" /> 投信賣超前十名 - {todayString}</h2>
          </div>
          <div className="widget-content">
            <InstitutionalRankingWidget data={instData.trustSell} type="sell" />
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;

const express = require('express');
const cors = require('cors');
const axios = require('axios');
const path = require('path');

const app = express();
app.use(cors());

// The port Render assigns will be in process.env.PORT
const PORT = process.env.PORT || 3000;

// Set up User-Agent to avoid blocking
const headers = {
  'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36'
};

app.get('/api/institutional-ranking', async (req, res) => {
  try {
    // 1. 抓取外資 (TWT38U)
    const foreignRes = await axios.get('https://www.twse.com.tw/fund/TWT38U?response=json', { headers });
    // 2. 抓取投信 (TWT44U)
    const trustRes = await axios.get('https://www.twse.com.tw/fund/TWT44U?response=json', { headers });

    const processRanking = (data, nameIndex, volIndex) => {
      if (!data || !data.data) return { buy: [], sell: [] };
      
      const parsedData = data.data.map(row => {
        return {
          code: row[1].trim(),
          name: row[nameIndex].trim(),
          // Remove commas and convert to integer, divide by 1000 for 張數
          netVol: parseInt(row[volIndex].replace(/,/g, ''), 10) / 1000
        };
      });

      // Sort by net volume descending
      const sorted = parsedData.sort((a, b) => b.netVol - a.netVol);
      
      const topBuy = sorted.slice(0, 10).map((item, index) => ({
        rank: index + 1,
        code: item.code,
        name: item.name,
        vol: Math.round(item.netVol).toLocaleString()
      }));

      // Top sell are the last 10 elements, reversed to show most negative first
      const topSell = sorted.slice(-10).reverse().map((item, index) => ({
        rank: index + 1,
        code: item.code,
        name: item.name,
        vol: Math.round(Math.abs(item.netVol)).toLocaleString() // Display absolute value
      }));

      return { buy: topBuy, sell: topSell };
    };

    // 外資買賣超股數在 index 5
    const foreign = processRanking(foreignRes.data, 2, 5);
    // 投信買賣超股數在 index 5
    const trust = processRanking(trustRes.data, 2, 5);

    res.json({
      foreignBuy: foreign.buy,
      foreignSell: foreign.sell,
      trustBuy: trust.buy,
      trustSell: trust.sell
    });

  } catch (error) {
    console.error('Error fetching institutional ranking:', error.message);
    res.status(500).json({ error: 'Failed to fetch ranking data' });
  }
});

app.get('/api/market-trend', async (req, res) => {
  try {
    // 1. Fetch Yahoo Finance API for TAIEX (^TWII) for daytime session
    const twiiRes = await axios.get('https://query1.finance.yahoo.com/v8/finance/chart/^TWII?interval=5m', { headers });
    // 2. Fetch Nasdaq Futures (NQ=F) to simulate the night session trend (highly correlated)
    const nqRes = await axios.get('https://query1.finance.yahoo.com/v8/finance/chart/NQ=F?interval=5m', { headers });

    const processChart = (yahooData) => {
      const result = yahooData.data.chart.result[0];
      const timestamps = result.timestamp;
      const closes = result.indicators.quote[0].close;
      
      const data = [];
      for(let i=0; i<timestamps.length; i++){
        if(closes[i] !== null){
          const d = new Date(timestamps[i] * 1000);
          const timeStr = `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
          data.push({ time: timeStr, value: Math.round(closes[i]), timestamp: timestamps[i] });
        }
      }
      return data;
    };

    const stockDataRaw = processChart(twiiRes);
    const nqDataRaw = processChart(nqRes);
    
    // Format stockData for frontend
    const stockData = stockDataRaw.map(d => ({ time: d.time, value: d.value }));
    
    // We simulate Futures based on Taiex daytime data + Nasdaq nighttime data
    const futuresData = stockDataRaw.map(d => ({
      time: d.time,
      value: d.value + 45 // Simulated basis (正價差) for daytime
    }));

    // If we have daytime data, find the last timestamp (usually 13:30)
    if (futuresData.length > 0 && nqDataRaw.length > 0) {
      const lastStockTime = stockDataRaw[stockDataRaw.length - 1].timestamp;
      const lastFuturesValue = futuresData[futuresData.length - 1].value;
      
      // Find the NQ data point that is closest to the Taiwan market close
      const nqAtClose = nqDataRaw.find(d => d.timestamp >= lastStockTime);
      
      if (nqAtClose) {
        const nqBaseValue = nqAtClose.value;
        
        // Append night session (after 13:30 Taiwan time, usually until 05:00 next day)
        // We filter NQ data that is strictly after the Taiex close
        const nightSessionNQ = nqDataRaw.filter(d => d.timestamp > lastStockTime);
        
        for (const nq of nightSessionNQ) {
          // Calculate percentage change of NQ since Taiwan market close
          const changeRatio = (nq.value - nqBaseValue) / nqBaseValue;
          // Apply this percentage change to our Taiwan futures value (amplified slightly for realism)
          const simulatedNightValue = Math.round(lastFuturesValue * (1 + changeRatio * 1.5));
          
          futuresData.push({
            time: nq.time,
            value: simulatedNightValue
          });
        }
      }
    }

    res.json({
      stockData: stockData,
      futuresData: futuresData
    });

  } catch (error) {
    console.error('Error fetching market trend:', error.message);
    res.status(500).json({ error: 'Failed to fetch trend data' });
  }
});

app.get('/api/ai-analysis', (req, res) => {
  // Simulate AI processing delay
  setTimeout(() => {
    res.json({
      analysis: "【AI 盤後分析模擬】\n今日大盤呈現震盪整理格局。從法人動向來看，外資持續買超大型權值股，顯示對後市仍抱持正面態度。然而，投信在部分中小型個股出現獲利了結的賣壓。建議投資人近期可關注外資重點佈局的半導體與AI概念股，並留意短期技術面過熱的風險。此為模擬產生的假資料，僅供版面排版參考。"
    });
  }, 1500);
});

// Serve frontend static files in production
const frontendDistPath = path.join(__dirname, '..', 'dist');
app.use(express.static(frontendDistPath));

// Fallback to index.html for React Router (if needed)
app.get(/(.*)/, (req, res) => {
  res.sendFile(path.join(frontendDistPath, 'index.html'));
});

app.listen(PORT, () => {
  console.log(`Backend Server running at http://localhost:${PORT}`);
});

import React from 'react';
import { Sparkles } from 'lucide-react';
import '../index.css';

const AiAnalysisWidget = ({ analysis, loading }) => {
  return (
    <div className="widget-card ai-widget" style={{ marginBottom: '20px', background: 'linear-gradient(145deg, #1e293b 0%, #0f172a 100%)', border: '1px solid #334155' }}>
      <div className="widget-header" style={{ borderBottom: '1px solid #334155' }}>
        <h2 className="widget-title" style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#a855f7' }}>
          <Sparkles size={20} color="#a855f7" /> 
          AI 盤後分析 (Gemini 模擬)
        </h2>
      </div>
      <div className="widget-content" style={{ minHeight: '80px', padding: '20px', color: '#e2e8f0', lineHeight: '1.6', fontSize: '15px' }}>
        {loading ? (
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', color: '#94a3b8' }}>
            <div className="ai-loader"></div> 正在生成分析報告...
          </div>
        ) : (
          <div style={{ whiteSpace: 'pre-line' }}>
            {analysis || "目前沒有可用的分析資料。"}
          </div>
        )}
      </div>
    </div>
  );
};

export default AiAnalysisWidget;

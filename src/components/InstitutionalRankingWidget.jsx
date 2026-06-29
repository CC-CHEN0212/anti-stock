import React from 'react';

export default function InstitutionalRankingWidget({ data }) {
  return (
    <table className="data-table">
      <thead>
        <tr>
          <th>排名</th>
          <th>代號</th>
          <th>名稱</th>
          <th>動向</th>
          <th style={{ textAlign: 'right' }}>張數</th>
        </tr>
      </thead>
      <tbody>
        {data.map((item) => (
          <tr key={item.rank}>
            <td>{item.rank}</td>
            <td style={{ color: '#94a3b8' }}>{item.code}</td>
            <td>{item.name}</td>
            <td>
              {item.type === 'buy' 
                ? <span className="text-up">買超</span> 
                : <span className="text-down">賣超</span>
              }
            </td>
            <td style={{ textAlign: 'right' }} className={item.type === 'buy' ? 'text-up' : 'text-down'}>
              {item.type === 'buy' ? '+' : '-'}{item.vol}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

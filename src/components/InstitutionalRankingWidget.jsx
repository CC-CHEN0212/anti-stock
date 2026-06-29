import React from 'react';

export default function InstitutionalRankingWidget({ data, type }) {
  const isBuy = type === 'buy';
  const colorClass = isBuy ? 'text-up' : 'text-down';
  const sign = isBuy ? '+' : '-';

  return (
    <table className="data-table">
      <thead>
        <tr>
          <th>排名</th>
          <th>代號</th>
          <th>名稱</th>
          <th style={{ textAlign: 'right' }}>張數</th>
        </tr>
      </thead>
      <tbody>
        {data.map((item) => (
          <tr key={item.rank}>
            <td>{item.rank}</td>
            <td style={{ color: '#94a3b8' }}>{item.code}</td>
            <td style={{ fontWeight: 500 }}>{item.name}</td>
            <td style={{ textAlign: 'right' }} className={colorClass}>
              {sign}{item.vol}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

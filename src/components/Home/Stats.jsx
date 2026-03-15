import React from 'react';
import '../../styles/Home/Stats.css';

const STATS = [
  { value: '12K', suffix: '+', label: 'Sinh viên đã tham gia' },
  { value: '50',  suffix: ' câu', label: 'Câu hỏi chuyên sâu' },
  { value: '98',  suffix: '%',   label: 'Tỉ lệ hài lòng' },
  { value: '500', suffix: '+',   label: 'Doanh nghiệp đối tác' },
];

const Stats = () => (
  <section className="stats">
    <div className="container">
      <div className="stats__grid">
        {STATS.map(({ value, suffix, label }) => (
          <div className="stat-item" key={label}>
            <div className="stat-item__value">
              {value}<span>{suffix}</span>
            </div>
            <div className="stat-item__label">{label}</div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default Stats;
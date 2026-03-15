import React from 'react';
import { Link } from 'react-router-dom';
import '../../styles/Home/Hero.css';

const PROGRESS_DATA = [
  { label: 'Tư duy phân tích',      pct: 87, color: '#10b981' },
  { label: 'Kỹ năng giao tiếp',     pct: 73, color: '#34d399' },
  { label: 'Lãnh đạo & Quản lý',    pct: 64, color: '#6ee7b7' },
  { label: 'Sáng tạo & Đổi mới',    pct: 91, color: '#10b981' },
];

// Placeholder avatars using initials
const AVATARS = ['AN', 'BM', 'CH', 'DT'];

const Hero = () => (
  <section className="hero">
    <div className="hero__dots" />
    <div className="hero__inner">

      {/* ── Left content ── */}
      <div className="hero__content">
        <div className="hero__eyebrow">
          <span className="badge badge--green badge--dot">Nền tảng #1 định hướng nghề nghiệp</span>
        </div>

        <h1 className="hero__title">
          Sẵn sàng<br />
          <em>bứt phá</em> sự<br />
          nghiệp của bạn?
        </h1>

        <p className="hero__desc">
          Khám phá tiềm năng thực sự qua bộ 50 câu hỏi trắc nghiệm chuyên sâu.
          Nhận lộ trình nghề nghiệp được cá nhân hoá bởi chuyên gia.
        </p>

        <div className="hero__actions">
          <Link to="/bat-dau" className="btn btn--primary">
            Bắt đầu miễn phí
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
              <path d="M5 12h14M12 5l7 7-7 7" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </Link>
        </div>

        <div className="hero__trust">
          <div className="hero__trust-avatars">
            {AVATARS.map((a, i) => (
              <div
                key={i}
                style={{
                  width: 36, height: 36, borderRadius: '50%',
                  background: `hsl(${160 + i * 25}, 60%, ${70 - i * 6}%)`,
                  border: '2.5px solid #fff',
                  marginLeft: i === 0 ? 0 : -10,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: '.65rem', fontWeight: 700, color: '#fff',
                }}
              >
                {a}
              </div>
            ))}
          </div>
          <div className="hero__trust-text">
            <strong>12,000+ sinh viên</strong>
            đã định hướng thành công
          </div>
        </div>
      </div>

      {/* ── Right visual ── */}
      <div className="hero__visual">
        {/* Float top-left */}
        <div className="hero__float hero__float--tl">
          <div className="hero__float-icon"></div>
          <div className="hero__float-val">80%</div>
          <div className="hero__float-label">Độ chính xác</div>
        </div>

        {/* Main card */}
        <div className="hero__card-main">
          <div className="hero__card-header">
            <h3>Báo cáo năng lực của bạn</h3>
            <span className="badge badge--green" style={{ fontSize: '.7rem', padding: '3px 20px 0px 40px' }}>Hoàn thành</span>
          </div>
          <div className="hero__progress-list">
            {PROGRESS_DATA.map(({ label, pct, color }) => (
              <div className="hero__progress-item" key={label}>
                <div className="hero__progress-top">
                  <span className="hero__progress-label">{label}</span>
                  <span className="hero__progress-val">{pct}%</span>
                </div>
                <div className="hero__progress-bar">
                  <div
                    className="hero__progress-fill"
                    style={{ width: `${pct}%`, background: `linear-gradient(90deg, ${color}88, ${color})` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Float bottom-right */}
        <div className="hero__float hero__float--br">
          <div className="hero__float-icon"></div>
          <div className="hero__float-val">20 phút</div>
          <div className="hero__float-label">Thời gian làm bài</div>
        </div>
      </div>

    </div>
  </section>
);

export default Hero;
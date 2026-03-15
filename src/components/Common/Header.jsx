import React from 'react';
import { Link } from 'react-router-dom';
import '../../styles/Common/Header.css';

const Header = () => {
  return (
    <header className="hero">
      {/* Background decorative blobs */}
      <div className="hero__blob hero__blob--1" />
      <div className="hero__blob hero__blob--2" />
      <div className="hero__blob hero__blob--3" />

      <div className="hero__container">
        <div className="hero__card">
          {/* Top accent line */}
          <div className="hero__card-accent" />

          {/* Icon */}
          <div className="hero__icon">
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none">
              <path d="M13 10V3L4 14h7v7l9-11h-7z" stroke="#00b894" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>

          {/* Heading */}
          <h1 className="hero__title">
            Sẵn sàng bứt phá sự nghiệp?
          </h1>

          {/* Subtext */}
          <p className="hero__subtitle">
            Khám phá tiềm năng qua 50 câu hỏi trắc nghiệm chuyên sâu để<br />
            tìm ra con đường sự nghiệp phù hợp nhất.
          </p>

          {/* CTA */}
          <Link to="/bat-dau" className="hero__btn">
            Bắt đầu ngay
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" style={{marginLeft: '8px'}}>
              <path d="M5 12h14M12 5l7 7-7 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </Link>
        </div>
      </div>
    </header>
  );
};

export default Header;
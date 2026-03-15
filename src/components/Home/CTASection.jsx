import React from 'react';
import { Link } from 'react-router-dom';
import '../../styles/Home/CTA.css';

const CTASection = () => (
  <section className="cta-section">
    <div className="container">
      <div className="cta-section__box">
        <div className="cta-section__badge">
          <span className="badge badge--dot">Miễn phí 100%</span>
        </div>

        <h2 className="cta-section__title">
          Bắt đầu hành trình<br />
          <em>định hướng sự nghiệp</em> ngay hôm nay
        </h2>

        <p className="cta-section__sub">
          Chỉ mất 15 phút — nhận ngay báo cáo năng lực cá nhân hoá và lộ trình nghề nghiệp phù hợp nhất với bạn.
        </p>

        <div className="cta-section__actions">
          <Link to="/bat-dau" className="btn btn--primary" style={{ padding: '15px 32px', fontSize: '1rem' }}>
            Làm bài khảo sát ngay
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
              <path d="M5 12h14M12 5l7 7-7 7" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </Link>
          <Link to="/gioi-thieu" className="btn" style={{ background: 'rgba(255,255,255,.1)', color: '#fff', padding: '15px 32px', fontSize: '1rem', border: '1px solid rgba(255,255,255,.15)' }}>
            Tìm hiểu thêm
          </Link>
        </div>

        <p className="cta-section__note">Không cần thẻ tín dụng · Không spam · Bảo mật tuyệt đối</p>
      </div>
    </div>
  </section>
);

export default CTASection;
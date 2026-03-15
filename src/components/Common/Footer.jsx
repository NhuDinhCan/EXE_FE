import React from 'react';
import { Link } from 'react-router-dom';
import '../../styles/Common/Footer.css';

const LINKS_PRODUCT = [
  { label: 'Khảo sát nghề nghiệp', path: '/khao-sat' },
  { label: 'Báo cáo năng lực',     path: '/bao-cao' },
  { label: 'Lộ trình học tập',     path: '/lo-trinh' },
  { label: 'Kết nối doanh nghiệp', path: '/doanh-nghiep' },
];

const LINKS_COMPANY = [
  { label: 'Giới thiệu',   path: '/gioi-thieu' },
  { label: 'Blog',          path: '/blog' },
  { label: 'Tuyển dụng',   path: '/tuyen-dung' },
  { label: 'Liên hệ',      path: '/lien-he' },
];

const SOCIALS = [
  {
    label: 'Facebook',
    href: '#',
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
        <path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z"/>
      </svg>
    ),
  },
  {
    label: 'Instagram',
    href: '#',
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
        <circle cx="12" cy="12" r="4"/>
        <circle cx="17.5" cy="6.5" r="1.5" fill="currentColor" stroke="none"/>
      </svg>
    ),
  },
  {
    label: 'LinkedIn',
    href: '#',
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
        <path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z"/>
        <circle cx="4" cy="4" r="2"/>
      </svg>
    ),
  },
  {
    label: 'TikTok',
    href: '#',
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
        <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.89-2.89 2.89 2.89 0 012.89-2.89c.28 0 .54.04.79.1V9.01a6.33 6.33 0 00-.79-.05 6.34 6.34 0 00-6.34 6.34 6.34 6.34 0 006.34 6.34 6.34 6.34 0 006.33-6.34V8.69a8.18 8.18 0 004.79 1.54V6.78a4.85 4.85 0 01-1.02-.09z"/>
      </svg>
    ),
  },
];

const Footer = () => (
  <footer className="footer">
    <div className="container">
      <div className="footer__main">

        {/* Brand */}
        <div className="footer__brand">
          <Link to="/" className="footer__logo">
            <div className="footer__logo-mark">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                <path d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M9 12l2 2 4-4" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
            T/Growth
          </Link>
          <p className="footer__desc">
            Nền tảng định hướng nghề nghiệp hàng đầu Việt Nam, giúp sinh viên và học sinh khám phá tiềm năng và xây dựng tương lai vững chắc.
          </p>
          <div className="footer__socials">
            {SOCIALS.map(({ label, href, icon }) => (
              <a key={label} href={href} className="footer__social" aria-label={label}>
                {icon}
              </a>
            ))}
          </div>
        </div>

        {/* Product links */}
        <div>
          <div className="footer__col-title">Sản phẩm</div>
          <nav className="footer__col-links">
            {LINKS_PRODUCT.map(({ label, path }) => (
              <Link key={path} to={path} className="footer__col-link">{label}</Link>
            ))}
          </nav>
        </div>

        {/* Company links */}
        <div>
          <div className="footer__col-title">Công ty</div>
          <nav className="footer__col-links">
            {LINKS_COMPANY.map(({ label, path }) => (
              <Link key={path} to={path} className="footer__col-link">{label}</Link>
            ))}
          </nav>
        </div>

        {/* Contact */}
        <div>
          <div className="footer__col-title">Liên hệ</div>
          <div className="footer__contact">
            <div className="footer__contact-item">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/>
              </svg>
              contact@TGrowth.vn
            </div>
            <div className="footer__contact-item">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 014.47 12 19.79 19.79 0 011.4 3.41 2 2 0 013.38 1.23h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L7.91 8.64a16 16 0 006.29 6.29l1.48-1.73a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z"/>
              </svg>
              +84 (028) 1234 5678
            </div>
            <div className="footer__contact-item">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/>
              </svg>
              Hòa Lạc, Hà Nội
            </div>
            <div className="footer__contact-item">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>
              </svg>
              Thứ 2 – Thứ 6: 8:00 – 17:30
            </div>
          </div>
        </div>

      </div>
    </div>

    {/* Bottom bar */}
    <div className="footer__bottom">
      <p className="footer__copy">© {new Date().getFullYear()} SurveyPro. All rights reserved.</p>
      <div className="footer__bottom-links">
        <Link to="/chinh-sach-bao-mat" className="footer__bottom-link">Chính sách bảo mật</Link>
        <Link to="/dieu-khoan"         className="footer__bottom-link">Điều khoản sử dụng</Link>
        <Link to="/cookie"             className="footer__bottom-link">Cookie</Link>
      </div>
    </div>
  </footer>
);

export default Footer;
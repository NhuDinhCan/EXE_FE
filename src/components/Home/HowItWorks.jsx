import React, { useState } from 'react';
import '../../styles/Home/HowItWorks.css';

const STEPS = [
  {
    title: 'Đăng ký tài khoản miễn phí',
    desc: 'Tạo tài khoản chỉ trong 30 giây, không cần thẻ tín dụng. Hoàn toàn miễn phí để bắt đầu.',
  },
  {
    title: 'Làm bài khảo sát 50 câu',
    desc: 'Trả lời trung thực 50 câu hỏi được thiết kế khoa học. Trung bình chỉ mất 15–20 phút.',
  },
  {
    title: 'Nhận báo cáo cá nhân hoá',
    desc: 'Hệ thống phân tích và tạo báo cáo năng lực chi tiết, bao gồm điểm mạnh và lĩnh vực cần phát triển.',
  },
  {
    title: 'Khám phá lộ trình phù hợp',
    desc: 'Nhận danh sách ngành nghề, trường học và chứng chỉ phù hợp được cá nhân hoá riêng cho bạn.',
  },
];

const DEMO_OPTIONS = [
  'A. Lập trình và công nghệ',
  'B. Kinh doanh và tài chính',
  'C. Sáng tạo và nghệ thuật',
  'D. Khoa học và nghiên cứu',
];

const HowItWorks = () => {
  const [active, setActive] = useState(0);

  return (
    <section className="how">
      <div className="container">
        <div className="how__inner">
          {/* Left */}
          <div>
            <div className="section-label">
              <span className="badge badge--green badge--dot">Quy trình</span>
            </div>
            <h2 className="section-title">Chỉ 4 bước<br />đến đích đến của bạn</h2>

            <div className="how__steps">
              {STEPS.map(({ title, desc }, i) => (
                <div
                  key={i}
                  className={`how__step${active === i ? ' how__step--active' : ''}`}
                  onClick={() => setActive(i)}
                >
                  <div className="how__step-num">0{i + 1}</div>
                  <div className="how__step-body">
                    <div className="how__step-title">{title}</div>
                    <div className="how__step-desc">{desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: mock UI */}
          <div className="how__visual">
            <div className="how__visual-screen">
              <div className="how__visual-title">
                Câu 12/50 — Lĩnh vực nào thu hút bạn nhất?
              </div>
              {DEMO_OPTIONS.map((opt, i) => (
                <div
                  key={i}
                  className={`how__q-card${i === 0 ? ' how__q-card--selected' : ''}`}
                >
                  {opt}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
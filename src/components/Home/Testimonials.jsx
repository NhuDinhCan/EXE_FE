import React from 'react';
import '../../styles/Home/Testimonials.css';

const TESTIMONIALS = [
  {
    stars: 5,
    text: 'SurveyPro đã giúp mình xác định được đam mê thực sự với ngành UX Design. Báo cáo chi tiết và lộ trình rõ ràng, mình đã tự tin apply học bổng và được nhận!',
    name: 'Nguyễn Anh Thư',
    role: 'Sinh viên ĐH Bách Khoa HN',
    emoji: '',
    bg: '#d1fae5',
  },
  {
    stars: 5,
    text: 'Trước đây mình cứ loay hoay không biết chọn ngành gì. Sau khi làm bài khảo sát 20 phút, mình nhận ra mình phù hợp với Tài chính Doanh nghiệp. Đúng 100%!',
    name: 'Trần Minh Khoa',
    role: 'Sinh viên ĐH Kinh Tế TPHCM',
    emoji: '',
    bg: '#dbeafe',
  },
  {
    stars: 5,
    text: 'Mình rất thích cách SurveyPro trình bày kết quả bằng biểu đồ trực quan. Bố mẹ mình cũng dễ hiểu và ủng hộ quyết định chọn ngành của mình hơn rất nhiều.',
    name: 'Lê Thị Hồng Châu',
    role: 'Học sinh THPT Lê Quý Đôn',
    emoji: '',
    bg: '#fce7f3',
  },
];

const Testimonials = () => (
  <section className="testimonials">
    <div className="container">
      <div className="testimonials__header">
        <div className="section-label">
          <span className="badge badge--green badge--dot">Câu chuyện thành công</span>
        </div>
        <h2 className="section-title">Hàng nghìn bạn trẻ<br />đã tìm thấy con đường</h2>
        <p className="section-sub">
          Đừng chỉ tin lời chúng tôi — hãy nghe từ chính những người đã thay đổi cuộc đời nhờ SurveyPro.
        </p>
      </div>

      <div className="testimonials__grid">
        {TESTIMONIALS.map(({ stars, text, name, role, emoji, bg }) => (
          <div className="testimonial-card" key={name}>
            <div className="testimonial-card__stars">
              {Array.from({ length: stars }).map((_, i) => <span key={i}>★</span>)}
            </div>
            <p className="testimonial-card__text">{text}</p>
            <div className="testimonial-card__author">
              <div
                className="testimonial-card__avatar"
                style={{ background: bg }}
              >
                {emoji}
              </div>
              <div>
                <div className="testimonial-card__name">{name}</div>
                <div className="testimonial-card__role">{role}</div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default Testimonials;
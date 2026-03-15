import React from 'react';
import '../../styles/Home/Features.css';

const FEATURES = [
  {
    icon: '',
    color: 'green',
    title: 'Trắc nghiệm chuyên sâu',
    desc: '50 câu hỏi được thiết kế bởi chuyên gia tâm lý học và hướng nghiệp hàng đầu Việt Nam.',
  },
  {
    icon: '',
    color: 'amber',
    title: 'Báo cáo chi tiết',
    desc: 'Nhận báo cáo năng lực cá nhân hoá với biểu đồ trực quan, dễ hiểu và dễ chia sẻ.',
  },
  {
    icon: '🗺',
    color: 'violet',
    title: 'Lộ trình nghề nghiệp',
    desc: 'Hệ thống gợi ý lộ trình học tập và phát triển kỹ năng phù hợp với từng cá nhân.',
  },
  {
    icon: '',
    color: 'sky',
    title: 'Kết nối cơ hội việc làm',
    desc: 'Kết nối trực tiếp với hơn 500 doanh nghiệp đang tuyển dụng phù hợp với hồ sơ của bạn.',
  },
  {
    icon: '',
    color: 'coral',
    title: 'Tư vấn 1-1 chuyên gia',
    desc: 'Đặt lịch tư vấn trực tiếp với chuyên gia hướng nghiệp sau khi nhận kết quả khảo sát.',
  },
  {
    icon: '',
    color: 'slate',
    title: 'Bảo mật thông tin',
    desc: 'Dữ liệu của bạn được mã hoá và bảo mật tuyệt đối, không chia sẻ với bên thứ ba.',
  },
];

const Features = () => (
  <section className="features">
    <div className="container">
      <div className="features__header">
        <div className="section-label">
          <span className="badge badge--green badge--dot">Tính năng nổi bật</span>
        </div>
        <h2 className="section-title">Mọi thứ bạn cần<br />để định hướng đúng</h2>
        <p className="section-sub">
          TGrowth cung cấp bộ công cụ toàn diện giúp sinh viên và học sinh khám phá điểm mạnh, xác định đam mê và chọn đúng con đường sự nghiệp.
        </p>
      </div>

      <div className="features__grid">
        {FEATURES.map(({ icon, color, title, desc }) => (
          <div className="feature-card" key={title}>
            <div className={`feature-card__icon feature-card__icon--${color}`}>
              {icon}
            </div>
            <h3 className="feature-card__title">{title}</h3>
            <p className="feature-card__desc">{desc}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default Features;
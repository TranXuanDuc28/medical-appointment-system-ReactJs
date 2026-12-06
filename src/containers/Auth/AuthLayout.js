import React from "react";
import lifecareLogo from "../../assets/images/lifecare-logo.svg";
import "./Login.scss";

/** Khung dùng chung cho Đăng nhập / Quên mật khẩu / Đặt lại mật khẩu (cột thương hiệu + cột form). */
const AuthLayout = ({ onSubmit, children }) => (
  <div className="login-background">
    <div className="login-container">
      <aside className="login-brand">
        <img src={lifecareLogo} alt="Life Care" className="brand-logo" />
        <h2>Chăm sóc sức khỏe toàn diện</h2>
        <p>
          Đặt lịch khám, theo dõi hàng đợi và trao đổi với bác sĩ — tất cả trong
          một nền tảng.
        </p>
        <ul>
          <li>
            <i className="fas fa-calendar-check"></i> Đặt lịch nhanh chóng
          </li>
          <li>
            <i className="fas fa-user-md"></i> Đội ngũ bác sĩ chuyên khoa
          </li>
          <li>
            <i className="fas fa-shield-alt"></i> Bảo mật thông tin y tế
          </li>
        </ul>
      </aside>
      <form
        className="login-content"
        onSubmit={(e) => {
          e.preventDefault();
          if (onSubmit) onSubmit();
        }}
      >
        <img src={lifecareLogo} alt="Life Care" className="brand-logo-mobile" />
        {children}
      </form>
    </div>
  </div>
);

export default AuthLayout;

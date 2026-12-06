import React, { Component } from "react";
import { Link } from "react-router-dom";
import AuthLayout from "./AuthLayout";
import { forgotPasswordApi } from "../../services/userServices";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

class ForgotPassword extends Component {
  state = { email: "", isLoading: false, errMessage: "", sentTo: "" };

  componentDidMount() {
    this._mounted = true;
  }
  componentWillUnmount() {
    this._mounted = false;
  }

  handleSubmit = async () => {
    const email = this.state.email.trim();
    if (this.state.isLoading) return;
    if (!EMAIL_RE.test(email)) {
      this.setState({ errMessage: "Vui lòng nhập địa chỉ email hợp lệ" });
      return;
    }
    this.setState({ isLoading: true, errMessage: "" });
    try {
      await forgotPasswordApi(email);
      if (this._mounted) this.setState({ sentTo: email });
    } catch (error) {
      const msg =
        error.response && error.response.data && error.response.data.errMessage;
      if (this._mounted)
        this.setState({ errMessage: msg || "Không thể kết nối máy chủ" });
    } finally {
      if (this._mounted) this.setState({ isLoading: false });
    }
  };

  render() {
    const { email, isLoading, errMessage, sentTo } = this.state;
    return (
      <AuthLayout onSubmit={this.handleSubmit}>
        {sentTo ? (
          <>
            <div className="status-icon success">
              <i className="fas fa-envelope-open-text"></i>
            </div>
            <h1 className="text-login center">Kiểm tra email của bạn</h1>
            <p className="text-sub center">
              Nếu <b>{sentTo}</b> có trong hệ thống, chúng tôi đã gửi liên kết
              đặt lại mật khẩu. Liên kết có hiệu lực 30 phút.
            </p>
            <p className="text-sub center">
              Không thấy email? Kiểm tra thư mục spam hoặc{" "}
              <span
                className="link-inline"
                onClick={() => this.setState({ sentTo: "" })}
              >
                thử lại
              </span>
              .
            </p>
            <Link className="btn-login as-link" to="/login">
              Quay lại đăng nhập
            </Link>
          </>
        ) : (
          <>
            <h1 className="text-login">Quên mật khẩu?</h1>
            <p className="text-sub">
              Nhập email đăng ký, chúng tôi sẽ gửi liên kết để bạn đặt mật khẩu
              mới.
            </p>
            <div className="login-input">
              <label htmlFor="fp-email">Email</label>
              <div className="input-wrap">
                <i className="fas fa-envelope input-icon"></i>
                <input
                  id="fp-email"
                  className="form-control"
                  type="email"
                  autoComplete="email"
                  autoFocus
                  placeholder="name@example.com"
                  value={email}
                  onChange={(e) => this.setState({ email: e.target.value })}
                />
              </div>
            </div>
            {errMessage && (
              <div className="login-error" role="alert">
                <i className="fas fa-exclamation-circle"></i> {errMessage}
              </div>
            )}
            <button type="submit" className="btn-login" disabled={isLoading}>
              {isLoading ? (
                <>
                  <span className="spinner"></span> Đang gửi...
                </>
              ) : (
                "Gửi liên kết đặt lại"
              )}
            </button>
            <Link className="back-home" to="/login">
              <i className="fas fa-arrow-left"></i> Quay lại đăng nhập
            </Link>
          </>
        )}
      </AuthLayout>
    );
  }
}

export default ForgotPassword;

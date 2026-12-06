import React, { Component } from "react";
import { Link } from "react-router-dom";
import AuthLayout from "./AuthLayout";
import {
  checkResetTokenApi,
  resetPasswordApi,
} from "../../services/userServices";

const MIN_LEN = 6;

class ResetPassword extends Component {
  constructor(props) {
    super(props);
    this.token = new URLSearchParams(props.location.search).get("token") || "";
    this.state = {
      status: "checking", // checking | invalid | form | done
      password: "",
      confirm: "",
      show: false,
      isLoading: false,
      errMessage: "",
    };
  }

  async componentDidMount() {
    this._mounted = true;
    let valid = false;
    try {
      const r = await checkResetTokenApi(this.token);
      valid = !!(r && r.valid);
    } catch (e) {
      valid = false;
    }
    if (this._mounted) this.setState({ status: valid ? "form" : "invalid" });
  }
  componentWillUnmount() {
    this._mounted = false;
  }

  handleSubmit = async () => {
    const { password, confirm, isLoading } = this.state;
    if (isLoading) return;
    if (password.length < MIN_LEN) {
      this.setState({ errMessage: `Mật khẩu tối thiểu ${MIN_LEN} ký tự` });
      return;
    }
    if (password !== confirm) {
      this.setState({ errMessage: "Mật khẩu xác nhận không khớp" });
      return;
    }
    this.setState({ isLoading: true, errMessage: "" });
    try {
      await resetPasswordApi(this.token, password);
      if (this._mounted) this.setState({ status: "done" });
    } catch (error) {
      const msg =
        error.response && error.response.data && error.response.data.errMessage;
      if (this._mounted)
        this.setState({ errMessage: msg || "Không thể kết nối máy chủ" });
    } finally {
      if (this._mounted) this.setState({ isLoading: false });
    }
  };

  renderField(id, label, value, key, autoFocus) {
    return (
      <div className="login-input">
        <label htmlFor={id}>{label}</label>
        <div className="input-wrap">
          <i className="fas fa-lock input-icon"></i>
          <input
            id={id}
            className="form-control"
            autoComplete="new-password"
            autoFocus={autoFocus}
            placeholder={label}
            type={this.state.show ? "text" : "password"}
            value={value}
            onChange={(e) => this.setState({ [key]: e.target.value })}
          />
          {key === "password" && (
            <button
              type="button"
              className="toggle-password"
              aria-label={this.state.show ? "Ẩn mật khẩu" : "Hiện mật khẩu"}
              onClick={() => this.setState({ show: !this.state.show })}
            >
              <i className={this.state.show ? "fas fa-eye" : "fas fa-eye-slash"}></i>
            </button>
          )}
        </div>
      </div>
    );
  }

  render() {
    const { status, password, confirm, isLoading, errMessage } = this.state;
    let body;
    if (status === "checking") {
      body = (
        <p className="text-sub center">
          <span className="spinner dark"></span> Đang kiểm tra liên kết...
        </p>
      );
    } else if (status === "invalid") {
      body = (
        <>
          <div className="status-icon error">
            <i className="fas fa-link-slash"></i>
          </div>
          <h1 className="text-login center">Liên kết không hợp lệ</h1>
          <p className="text-sub center">
            Liên kết đặt lại mật khẩu đã hết hạn hoặc đã được sử dụng. Vui lòng
            yêu cầu liên kết mới.
          </p>
          <Link className="btn-login as-link" to="/forgot-password">
            Gửi lại liên kết
          </Link>
        </>
      );
    } else if (status === "done") {
      body = (
        <>
          <div className="status-icon success">
            <i className="fas fa-check"></i>
          </div>
          <h1 className="text-login center">Đã đặt lại mật khẩu</h1>
          <p className="text-sub center">
            Các phiên đăng nhập cũ đã bị đăng xuất. Hãy đăng nhập bằng mật khẩu
            mới.
          </p>
          <Link className="btn-login as-link" to="/login">
            Đến trang đăng nhập
          </Link>
        </>
      );
    } else {
      body = (
        <>
          <h1 className="text-login">Đặt mật khẩu mới</h1>
          <p className="text-sub">Tối thiểu {MIN_LEN} ký tự.</p>
          {this.renderField("rp-pass", "Mật khẩu mới", password, "password", true)}
          {this.renderField("rp-confirm", "Nhập lại mật khẩu", confirm, "confirm", false)}
          {errMessage && (
            <div className="login-error" role="alert">
              <i className="fas fa-exclamation-circle"></i> {errMessage}
            </div>
          )}
          <button type="submit" className="btn-login" disabled={isLoading}>
            {isLoading ? (
              <>
                <span className="spinner"></span> Đang lưu...
              </>
            ) : (
              "Đặt lại mật khẩu"
            )}
          </button>
        </>
      );
    }
    return <AuthLayout onSubmit={this.handleSubmit}>{body}</AuthLayout>;
  }
}

export default ResetPassword;

import React, { Component } from "react";
import { connect } from "react-redux";
import { push } from "connected-react-router";
import { Link } from "react-router-dom";

import * as actions from "../../store/actions";
import "./Login.scss";
import { handleLoginApi } from "../../services/userServices";
import { reconnectSocket } from "../../socket";
import AuthLayout from "./AuthLayout";
class Login extends Component {
  constructor(props) {
    super(props);
    this.state = {
      username: "",
      password: "",
      isShowPassword: false,
      errMessage: "",
      isLoading: false,
    };
  }
  componentDidMount() {
    this._mounted = true;
  }
  componentWillUnmount() {
    this._mounted = false;
  }
  handleOnChangeUsername = (event) => {
    this.setState({
      username: event.target.value,
    });
  };
  handleOnChangePassword = (event) => {
    this.setState({
      password: event.target.value,
    });
  };
  handleButtonLogin = async () => {
    if (this.state.isLoading) return;
    if (!this.state.username.trim() || !this.state.password) {
      this.setState({ errMessage: "Vui lòng nhập tên đăng nhập và mật khẩu" });
      return;
    }
    this.setState({
      errMessage: "",
      isLoading: true,
    });
    try {
      let data = await handleLoginApi(this.state.username, this.state.password);
      if (data && data.errCode !== 0) {
        this.setState({
          errMessage: data.errMessage,
        });
      }
      if (data && data.errCode === 0) {
        this.props.userLoginSuccess(data.users);
        reconnectSocket();
      }
    } catch (error) {
      if (error.response) {
        if (error.response.data) {
          this.setState({
            errMessage: error.response.data.errMessage,
          });
        }
      } else {
        this.setState({ errMessage: "Không thể kết nối máy chủ" });
      }
    } finally {
      if (this._mounted) this.setState({ isLoading: false });
    }
  };
  isShowHidePassword = () => {
    this.setState({
      isShowPassword: !this.state.isShowPassword,
    });
  };
  render() {
    const { username, password, isShowPassword, errMessage, isLoading } =
      this.state;
    return (
      <AuthLayout onSubmit={this.handleButtonLogin}>
            <h1 className="text-login">Đăng nhập</h1>
            <p className="text-sub">Chào mừng bạn quay trở lại 👋</p>

            <div className="login-input">
              <label htmlFor="login-username">Tên đăng nhập</label>
              <div className="input-wrap">
                <i className="fas fa-user input-icon"></i>
                <input
                  id="login-username"
                  className="form-control"
                  name="username"
                  autoComplete="username"
                  autoFocus
                  placeholder="Nhập tên đăng nhập"
                  value={username}
                  onChange={this.handleOnChangeUsername}
                />
              </div>
            </div>

            <div className="login-input">
              <label htmlFor="login-password">Mật khẩu</label>
              <div className="input-wrap">
                <i className="fas fa-lock input-icon"></i>
                <input
                  id="login-password"
                  className="form-control"
                  name="password"
                  autoComplete="current-password"
                  placeholder="Nhập mật khẩu"
                  type={isShowPassword ? "text" : "password"}
                  value={password}
                  onChange={this.handleOnChangePassword}
                />
                <button
                  type="button"
                  className="toggle-password"
                  aria-label={isShowPassword ? "Ẩn mật khẩu" : "Hiện mật khẩu"}
                  onClick={this.isShowHidePassword}
                >
                  <i
                    className={isShowPassword ? "fas fa-eye" : "fas fa-eye-slash"}
                  ></i>
                </button>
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
                  <span className="spinner"></span> Đang đăng nhập...
                </>
              ) : (
                "Đăng nhập"
              )}
            </button>

            <div className="forget-password">
              <Link to="/forgot-password">Quên mật khẩu?</Link>
            </div>

            <div className="divider">
              <span>Hoặc đăng nhập với</span>
            </div>
            <div className="social-login">
              <button type="button" className="google" aria-label="Google">
                <i className="fab fa-google"></i>
              </button>
              <button type="button" className="facebook" aria-label="Facebook">
                <i className="fab fa-facebook-f"></i>
              </button>
            </div>

            <a className="back-home" href="/home">
              <i className="fas fa-arrow-left"></i> Về trang chủ
            </a>
      </AuthLayout>
    );
  }
}

const mapStateToProps = (state) => {
  return {
    lang: state.app.language,
  };
};

const mapDispatchToProps = (dispatch) => {
  return {
    navigate: (path) => dispatch(push(path)),
    userLoginSuccess: (userInfo) =>
      dispatch(actions.userLoginSuccess(userInfo)),
    userLoginFail: () => dispatch(actions.userLoginFail()),
  };
};

export default connect(mapStateToProps, mapDispatchToProps)(Login);

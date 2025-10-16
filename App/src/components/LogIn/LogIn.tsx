import React from "react";
import Button from "../Button/Button";
import "./Login.css";
import loginImage from "../LogIn/signin.png";
import { useNavigate } from "react-router-dom";
import { useLoginUser } from "../BackEnd/user-login";
import { useState } from "react";

type LoginProps = {
  onSuccess?: () => void;
};

const Login: React.FC<LoginProps> = ({ onSuccess }) => {
  const navigate = useNavigate();
  const { loginUser } = useLoginUser();
  const [email, setEmail] = React.useState("");
  const [password, setPassword] = React.useState("");
  const [rememberMe, setRememberMe] = React.useState(false);
  const [formError, setFormError] = useState("");

  const handleLogin = async () => {
    try {
      const { status, result } = await loginUser({
        email,
        password,
      });

      if (status === 401) {
        setFormError("wrong email or password!");
        return; // stop submission
      }
      console.log("Login successful:", result);
      navigate("my-pages");
      if (onSuccess) {
        onSuccess();
      }
    } catch (error) {
      console.log("Error loggin in", error);
    }
  };

  return (
    <>
      <div className="login-box">
        <div className="login-image">
          <img src={loginImage} alt="Login" />
        </div>

        <div className="login-form">
          <button className="close" onClick={onSuccess}>×</button>
          <h1>Sign in</h1>
          <div className="form-group">
            <label htmlFor="email">Email</label>
            <input
              id="email"
              type="text"
              className="login-input"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input
              id="password"
              type="password"
              className="login-input"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <div className="form-options">
            <div className="remember-wrap">
              <input
                id="rememberMe"
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
              />
              <label htmlFor="rememberMe">Remember me</label>
            </div>
            <a href="/reset-password">Forgot your password?</a>
          </div>
          {formError && <div className="form-error">{formError}</div>}
          <Button
            text="Log in"
            onClick={handleLogin}
            style="primary"
            className="login-button"
          />

          <a href="/create-account" id="register">
            Don't have an account? Sign up here
          </a>
        </div>
      </div>
    </>
  );
};

export default Login;

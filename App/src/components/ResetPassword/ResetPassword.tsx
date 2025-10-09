import Button from "../Button/Button";
import "./ResetPassword.css";
import { useState } from "react";
import Window from "../Window/Window";
import { useNavigate } from "react-router-dom";

const ResetPassword = () => {
  const [emailSent, setEmailSent] = useState(false);
  const navigate = useNavigate();

  const handleSendEmail = () => {
    // Simulate sending email
    setEmailSent(true);
  };

  return (
    <div className="reset-password-page">
      <h1 className="page-title">My Pages</h1>
      <div className="top-bar">
        <div className="top-bar-item-password active">Profile</div>
        <div
          className={`top-bar-item-password ${
            location.pathname === "/my-pages/invoices" ? "active" : ""
          }`}
          onClick={() => {
            navigate("/my-pages/invoices");
          }}
        >
          Invoices
        </div>
      </div>
      <Window>
        <div className="reset-password-form">
          <h1>Reset Password</h1>
          {!emailSent && (
            <>
              <h2>Fill in your email to receive a link to</h2>
              <h3>reset your password</h3>
              <input type="email" name="email" id="email" />
              <Button
                text="Reset Password"
                style="primary"
                onClick={() => {
                  handleSendEmail();
                }}
                className="reset-password-button"
              />
            </>
          )}
          {emailSent && (
            <>
              <h2>A link has been sent with a link to </h2>
              <h3>restore your password</h3>
              <Button
                text="Back to Login"
                style="primary"
                onClick={() => {
                  navigate("/");
                }}
                className="reset-password-button"
              />
            </>
          )}
        </div>
      </Window>
    </div>
  );
};

export default ResetPassword;

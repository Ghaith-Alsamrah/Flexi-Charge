import Button from "../Button/Button";
import "./ReserPassword.css";
const ResetPassword = () => {
  return (
    <div className="reset-password-page">
      <h1 className="page-title">My Pages</h1>
      <div className="top-bar">
        <div className="top-bar-item">Profile</div>
        <div className="top-bar-item">Invoices</div>
      </div>
      <div className="reset-password-content">
        <div className="reset-password-form">
          <h1>Reset Password</h1>
          <h2>Fill in your email to receive a link to</h2>
            <h3>reset your password</h3>
          <input type="email" name="email" id="email" />
          <Button
            text="Reset Password"
            style="primary"
            onClick={() => {}}
            className="reset-password-button"
          />
        </div>
      </div>
    </div>
  );
};

export default ResetPassword;

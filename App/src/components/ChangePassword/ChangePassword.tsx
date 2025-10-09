import Button from "../Button/Button";
import "./ChangePassword.css";
import Window from "../Window/Window";
import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import ReplayMessage from "../ReplayMassage/ReplayMassage";
import { useChangePassword } from "../BackEnd/changePassward";

const ChangePassword = () => {
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [userIsDone, setUserIsDone] = useState(false);
  const navigate = useNavigate();
  const { changePassword } = useChangePassword();

  const validatePassword = (value: string) => {
    // Regex: one lowercase, one uppercase, one number, one special char, min 8 chars
    const regex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*]).{8,}$/;
    return regex.test(value);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setPassword(value);

    if (validatePassword(value)) {
      setMessage("✅ Strong password!");
    } else {
      setMessage(
        "❌ Must include uppercase, lowercase, number, special char (!@#$%^&*), and min 8 chars."
      );
    }
  };

  function userIsDoneChanging() {
    setUserIsDone(true);
  }

  function handleSubmit() {
    const userPassword = { password: password };
    changePassword(userPassword);
  }
  return !userIsDone ? (
    <div className="change-password-page">
      <h1 className="page-title">My Pages</h1>
      <div className="top-bar" id="top-bar-change">
        <div className="top-bar-item-change-password active">Profile</div>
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
        <div
          className={`top-bar-item-password ${
            location.pathname === "/my-pages/user-history" ? "active" : ""
          }`}
          onClick={() => {
            navigate("/my-pages/user-history");
          }}
        >
          Charging History
        </div>{" "}
      </div>
      <Window>
        <div className="Change-password-form">
          <h1>Change Password</h1>
          <div className="input-group-change">
            <label htmlFor="old-password">Old Password:</label>
            <input type="password" name="old-password" id="old-password" />
            <label htmlFor="new-password">New Password:</label>
            <input
              type="password"
              name="new-password"
              id="new-password"
              value={password}
              onChange={handleChange}
            />
            <p>{message}</p>
          </div>
          <Button
            text="Update Password"
            style="primary"
            onClick={() => {
              if (validatePassword(password)) {
                handleSubmit();
                userIsDoneChanging();
              }
            }}
            className="change-password-button"
          />
          <Link to="/reset-password" className="forget-password-link">
            I have forgot my password
          </Link>
        </div>
      </Window>
    </div>
  ) : (
    <ReplayMessage
      text="Your password has been updated"
      buttonText="Back"
      onClick={() => navigate(-1)}
    />
  );
};

export default ChangePassword;

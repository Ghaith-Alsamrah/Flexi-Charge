import history from "./logo/history.svg";
import invoice from "./logo/invoice.svg";
import profile from "./logo/profile.svg";
import "./MyPages.css";
import Button from "../Button/Button.tsx";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../globalComponents/Authotication/AuthContext.tsx";

export default function MyPages() {
  const context = useAuth();

  const navigate = useNavigate();

  return (
    <div className="mypages">
      <h1 className="mypages-title">My Pages</h1>
      <div className="mypages-options">
        <div onClick={() => navigate("/my-pages/profile")}>
          <img src={profile} alt="Profile" />
          Profile
        </div>
        <div onClick={() => navigate("/my-pages/invoices")}>
          <img src={invoice} alt="Invoice" />
          Invoice
        </div>
        <div onClick={() => navigate("/my-pages/user-history")}>
          <img src={history} alt="History" />
          History
        </div>
      </div>

      <Button
        text="Log Out"
        onClick={() => {
          context.setIsLoggedIn(false);
          navigate("/");
        }}
        style="primary"
        className="logout-button"
      />
    </div>
  );
}

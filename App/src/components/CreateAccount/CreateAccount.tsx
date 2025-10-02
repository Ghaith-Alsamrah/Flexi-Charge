import Window from "../Window/Window";
import "./CreateAccount.css";
import { useNavigate } from "react-router-dom";
import Button from "../Button/Button";

const CreateAccount = () => {
  const navigate = useNavigate();
  return (
    <Window className="">
      <h1 className="bigText pb-3">Create Account</h1>

      <div className="d-flex flex-row justify-content-between gap-5 mb-5">
        {/* ________________________________________________ Left Column ________________________________________________ */}
        <div className="d-flex flex-column gap-3 flex-fill">
          <div className="d-flex flex-column text-start bigText">
            First name:
            <input className="whiteBG2" type="text" />
          </div>
          <div className="d-flex flex-column text-start bigText">
            Surname:
            <input className="whiteBG2" type="text" />
          </div>
          <div className="d-flex flex-column text-start bigText">
            Phone number:
            <input className="whiteBG2" type="text" />
          </div>
          <div className="d-flex flex-column text-start bigText">
            Email:
            <input className="whiteBG2" type="text" />
          </div>
        </div>
        {/* ________________________________________________ Right Column ________________________________________________ */}
        <div className="d-flex flex-column gap-3 flex-fill">
          <div className="d-flex flex-column text-start bigText">
            Password:
            <input className="whiteBG2" type="password" />
          </div>
          <div className="d-flex flex-column text-start bigText">
            Confirm Password:
            <input className="whiteBG2" type="password" />
          </div>
          <div className="d-flex flex-column text-start bigText">
            Address:
            <input className="whiteBG2" type="text" />
          </div>
          <div className="d-flex flex-column text-start bigText">
            City:
            <input className="whiteBG2" type="text" />
          </div>
        </div>
      </div>
      <Button
        style="primary"
        text="Create Account"
        className="p-2 bigText"
        onClick={() => {
          navigate("/findCharger/map");
        }}
      />
    </Window>
  );
};

export default CreateAccount;

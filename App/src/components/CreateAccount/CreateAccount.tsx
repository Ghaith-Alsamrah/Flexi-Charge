import Window from "../Window/Window";
import "./CreateAccount.css";
import { useNavigate } from "react-router-dom";
import Button from "../Button/Button";
import { useState } from "react";
import { useRegisterUser } from "../BackEnd/user-registration";

const CreateAccount = () => {
  const navigate = useNavigate();
  const { registerUser } = useRegisterUser();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [username, setUsername] = useState("");
  const [surname, setSurname] = useState("");
  const [phone_Number, setPhone_Number] = useState("");
  const [country, setCountry] = useState("");
  const [postcode, setPostcode] = useState("");
  const [town, setTown] = useState("");
  const [streetaddress, setStreetaddress] = useState("");

  async function handleCreateAccount() {
    try {
      const result = await registerUser({
        email,
        password,
        username,
        surname,
        phone_Number,
        country,
        postcode,
        town,
        streetaddress
      });

      console.log("Register result:", result);
      navigate("map")
    } catch (error) {
      console.error("Error registering user:", error);
    }
  }

  return (
    <Window className="">
      <h1 className="bigText pb-3">Create Account</h1>

      <div className="d-flex flex-row justify-content-between gap-5 mb-5">
        {/* ________________________________________________ Left Column ________________________________________________ */}
        <div className="d-flex flex-column gap-3 flex-fill">
          <div className="d-flex flex-column text-start bigText">
            First name:
            <input
              className="whiteBG2"
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
            />
          </div>
          <div className="d-flex flex-column text-start bigText">
            Surname:
            <input
              className="whiteBG2"
              type="text"
              value={surname}
              onChange={(e) => setSurname(e.target.value)}
            />
          </div>
          <div className="d-flex flex-column text-start bigText">
            Phone number:
            <input
              className="whiteBG2"
              type="number"
              value={phone_Number}
              onChange={(e) => setPhone_Number(e.target.value)}
            />
          </div>
          <div className="d-flex flex-column text-start bigText">
            Email:
            <input
              className="whiteBG2"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
          <div className="d-flex flex-column text-start bigText">
            Post Code:
            <input
              className="whiteBG2"
              type="text"
              value={postcode}
              onChange={(e) => setPostcode(e.target.value)}
            />
          </div>
        </div>
        {/* ________________________________________________ Right Column ________________________________________________ */}
        <div className="d-flex flex-column gap-3 flex-fill">
          <div className="d-flex flex-column text-start bigText">
            Password:
            <input
              className="whiteBG2"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>
          <div className="d-flex flex-column text-start bigText">
            Confirm Password:
            <input className="whiteBG2" type="password" />
          </div>
          <div className="d-flex flex-column text-start bigText">
            Street Address:
            <input
              className="whiteBG2"
              type="text"
              value={streetaddress}
              onChange={(e) => setStreetaddress(e.target.value)}
            />
          </div>
          <div className="d-flex flex-column text-start bigText">
            Country:
            <input
              className="whiteBG2"
              type="text"
              value={country}
              onChange={(e) => setCountry(e.target.value)}
            />
          </div>
          <div className="d-flex flex-column text-start bigText">
            Town:
            <input
              className="whiteBG2"
              type="text"
              value={town}
              onChange={(e) => setTown(e.target.value)}
            />
          </div>
        </div>
      </div>
      <Button
        style="primary"
        text="Create Account"
        className="p-2 bigText"
        onClick={handleCreateAccount}
      />
    </Window>
  );
};

export default CreateAccount;

import Window from "../Window/Window";
import "./CreateAccount.css";
import { useNavigate } from "react-router-dom";
import Button from "../Button/Button";
import { useRef, useState } from "react";
import { useRegisterUser } from "../BackEnd/user-registration";
import bcrypt from "bcryptjs";
import { useAuth } from "../../globalComponents/Authotication/AuthContext";

const CreateAccount = () => {
  const navigate = useNavigate();
  const { registerUser } = useRegisterUser();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [firstname, setFirstname] = useState("");
  const [surname, setSurname] = useState("");
  const [phone_Number, setPhone_Number] = useState("");
  const [country, setCountry] = useState("");
  const [postcode, setPostcode] = useState("");
  const [town, setTown] = useState("");
  const [streetaddress, setStreetaddress] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const passwordRef = useRef<HTMLInputElement>(null);
  const [formError, setFormError] = useState("");
  const { setIsLoggedIn } = useAuth();

  async function handleCreateAccount() {
    setFormError(""); // reset previous errors
    if (password !== confirmPassword) {
      alert("Passwords do not match!");
      return;
    }
    if (passwordRef.current && !passwordRef.current.checkValidity()) {
      passwordRef.current.reportValidity();
      return;
    }
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);
    try {
      const { status, result } = await registerUser({
        email,
        password: hashedPassword, // send hashed password
        firstname,
        surname,
        phone_Number,
        country,
        postcode,
        town,
        streetaddress,
      });

      if (status === 409) {
        setFormError("Email already exists!");
        return; // stop submission
      }
      console.log("Register result:", result);

      setIsLoggedIn(true);
      navigate("/findCharger/map");
    } catch (error) {
      console.error("Error registering user:", error);
    }
  }

  return (
    <Window className="">
      <h1 className="bigText pb-3">Create Account</h1>
      <form
        onSubmit={(e) => {
          e.preventDefault(); // prevent page refresh
          handleCreateAccount();
        }}
      >
        <div className="d-flex flex-row justify-content-between gap-5 mb-5">
          {/* ________________________________________________ Left Column ________________________________________________ */}
          <div className="d-flex flex-column gap-3 flex-fill">
            <div className="d-flex flex-column text-start bigText">
              First name:
              <input
                className="whiteBG2"
                type="text"
                value={firstname}
                required
                onChange={(e) => setFirstname(e.target.value)}
              />
            </div>
            <div className="d-flex flex-column text-start bigText">
              Surname:
              <input
                className="whiteBG2"
                type="text"
                value={surname}
                required
                onChange={(e) => setSurname(e.target.value)}
              />
            </div>
            <div className="d-flex flex-column text-start bigText">
              Phone number:
              <input
                className="whiteBG2"
                type="tel"
                placeholder="077-777-7777"
                pattern="[0-9]{3}-[0-9]{3}-[0-9]{4}"
                required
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
                placeholder="xxxx@xxx.com"
                required
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
            <div className="d-flex flex-column text-start bigText">
              Post Code:
              <input
                className="whiteBG2"
                type="tel"
                placeholder="12345"
                pattern="[1-9]{5}"
                value={postcode}
                required
                onChange={(e) => setPostcode(e.target.value)}
              />
            </div>
          </div>
          {/* ________________________________________________ Right Column ________________________________________________ */}
          <div className="d-flex flex-column gap-3 flex-fill">
            <div className="d-flex flex-column text-start bigText">
              <div className="d-flex flex-row">Password:</div>
              <input
                ref={passwordRef}
                className="whiteBG2"
                type="password"
                value={password}
                required
                pattern="(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*]).{8,}"
                onChange={(e) => {
                  setPassword(e.target.value);
                }}
                onInvalid={(e) =>
                  (e.target as HTMLInputElement).setCustomValidity(
                    "Password must be at least 8 chars, include upper/lowercase, number & special char."
                  )
                }
                onInput={(e) =>
                  (e.target as HTMLInputElement).setCustomValidity("")
                }
              />
            </div>
            <div className="d-flex flex-column text-start bigText">
              Confirm Password:
              <input
                className="whiteBG2"
                type="password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                required
              />
            </div>
            <div className="d-flex flex-column text-start bigText">
              Street Address:
              <input
                className="whiteBG2"
                type="text"
                value={streetaddress}
                required
                onChange={(e) => setStreetaddress(e.target.value)}
              />
            </div>
            <div className="d-flex flex-column text-start bigText">
              Country:
              <input
                className="whiteBG2"
                type="text"
                value={country}
                required
                onChange={(e) => setCountry(e.target.value)}
              />
            </div>
            <div className="d-flex flex-column text-start bigText">
              Town:
              <input
                className="whiteBG2"
                type="text"
                value={town}
                required
                onChange={(e) => setTown(e.target.value)}
              />
            </div>
          </div>
        </div>
        {formError && <div className="form-error">{formError}</div>}
        <Button
          style="primary"
          text="Create Account"
          className="p-2 bigText"
          type="submit"
        />
      </form>
    </Window>
  );
};

export default CreateAccount;

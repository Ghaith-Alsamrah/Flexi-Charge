import Window from "../Window/Window";
import "./CreateAccount.css";
import { useNavigate } from "react-router-dom";
import Button from "../Button/Button";
import { useState } from "react";
import { useRegisterUser } from "./../BackEnd/user-registration";

const CreateAccount = () => {
  const navigate = useNavigate();
  const { registerUser } = useRegisterUser();
  const [formError, setFormError] = useState("");

  const [formData, setFormData] = useState({
    name: "",
    surname: "",
    phoneNumber: "",
    email: "",
    password: "",
    confirmPassword: "",
    address: "",
    city: "",
  });

  const [errors, setErrors] = useState({
    email: "",
    password: "",
    confirmPassword: "",
  });

  const validateEmail = (email: string) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email) {
      return "Email is required";
    }
    if (!emailRegex.test(email)) {
      return "Please enter a valid email address";
    }
    return "";
  };

  const validatePassword = (password: string) => {
    if (!password) {
      return "Password is required";
    }
    if (password.length < 8) {
      return "Password must be at least 8 characters long";
    }
    if (!/(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/.test(password)) {
      return "Password must contain at least one uppercase letter, one lowercase letter, and one number";
    }
    return "";
  };

  const validateConfirmPassword = (
    confirmPassword: string,
    password: string
  ) => {
    if (!confirmPassword) {
      return "Please confirm your password";
    }
    if (confirmPassword !== password) {
      return "Passwords do not match";
    }
    return "";
  };

  //_________________________________________________________________ this function handles input changes real time_________________________
  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));

    let error = "";
    if (field === "email") {
      error = validateEmail(value);
    } else if (field === "password") {
      error = validatePassword(value);
      // Also revalidate confirm password if it exists
      if (formData.confirmPassword) {
        setErrors((prev) => ({
          ...prev,
          confirmPassword: validateConfirmPassword(
            formData.confirmPassword,
            value
          ),
        }));
      }
    } else if (field === "confirmPassword") {
      error = validateConfirmPassword(value, formData.password);
    }

    setErrors((prev) => ({ ...prev, [field]: error }));
  };
  //_______________________________________________________________ this function handles input submission_________________________

  const handleSubmit = async () => {
    const emailError = validateEmail(formData.email);
    const passwordError = validatePassword(formData.password);
    const confirmPasswordError = validateConfirmPassword(
      formData.confirmPassword,
      formData.password
    );

    setErrors({
      email: emailError,
      password: passwordError,
      confirmPassword: confirmPasswordError,
    });

    if (!emailError && !passwordError && !confirmPasswordError) {
      console.log("Form is valid, creating account...", formData);

      const userData = {
        firstname: formData.name,
        surname: formData.surname,
        streetaddress: formData.address,
        town: formData.city,
        phone_Number: formData.phoneNumber,
        country: "Sweden",
        postcode: "00000",
        email: formData.email,
        password: formData.password,
      };
      const { status } = await registerUser(userData);
      if (status === 409) {
        setFormError("Email already exists!");
        return; // stop submission
      }
      navigate("/findCharger/map");
    }
  };

  //________________________________________________________________________________________________________________

  return (
    <Window className="">
      <div className="createUserDev">
        <h1 className="bigText pb-2">Create Account</h1>
        <div className="d-flex flex-row justify-content-between gap-5 ">
          {/* ________________________________________________ Left Column ________________________________________________ */}
          <div className="d-flex flex-column gap-3 flex-fill">
            <div className="d-flex flex-column text-start bigText input-container">
              First name:
              <input
                className="whiteBG2"
                type="text"
                value={formData.name}
                onChange={(e) => handleInputChange("name", e.target.value)}
              />
            </div>
            <div className="d-flex flex-column text-start bigText input-container">
              Surname:
              <input
                className="whiteBG2"
                type="text"
                value={formData.surname}
                onChange={(e) => handleInputChange("surname", e.target.value)}
              />
            </div>
            <div className="d-flex flex-column text-start bigText input-container">
              Phone number:
              <input
                className="whiteBG2"
                type="text"
                value={formData.phoneNumber}
                onChange={(e) =>
                  handleInputChange("phoneNumber", e.target.value)
                }
              />
            </div>
            <div className="d-flex flex-column text-start bigText input-container ">
              Email:
              <input
                className={`whiteBG2 ${errors.email ? "error-input" : ""}`}
                type="email"
                value={formData.email}
                onChange={(e) => handleInputChange("email", e.target.value)}
              />
              {errors.email && (
                <span className="error-text">{errors.email}</span>
              )}
            </div>
          </div>
          {/* ________________________________________________ Right Column ________________________________________________ */}
          <div className="d-flex flex-column gap-3 flex-fill ">
            <div className="d-flex flex-column text-start bigText input-container">
              Password:
              <input
                className={`whiteBG2 ${errors.password ? "error-input" : ""}`}
                type="password"
                value={formData.password}
                onChange={(e) => handleInputChange("password", e.target.value)}
              />
              {errors.password && (
                <span className="error-text">{errors.password}</span>
              )}
            </div>
            <div className="d-flex flex-column text-start bigText input-container">
              Confirm Password:
              <input
                className={`whiteBG2 ${
                  errors.confirmPassword ? "error-input" : ""
                }`}
                type="password"
                value={formData.confirmPassword}
                onChange={(e) =>
                  handleInputChange("confirmPassword", e.target.value)
                }
              />
              {errors.confirmPassword && (
                <span className="error-text">{errors.confirmPassword}</span>
              )}
            </div>
            <div className="d-flex flex-column text-start bigText input-container">
              Address:
              <input
                className="whiteBG2"
                type="text"
                value={formData.address}
                onChange={(e) => handleInputChange("address", e.target.value)}
              />
            </div>
            <div className="d-flex flex-column text-start bigText input-container">
              City:
              <input
                className="whiteBG2"
                type="text"
                value={formData.city}
                onChange={(e) => handleInputChange("city", e.target.value)}
              />
            </div>
          </div>
        </div>
        {formError && <div className="error-message">{formError}</div>}
        <Button
          style="primary"
          text="Create Account"
          className="p-2 bigText mt-5"
          onClick={handleSubmit}
        />
      </div>
    </Window>
  );
};

export default CreateAccount;

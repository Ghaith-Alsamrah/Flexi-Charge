// LoginOverlay.tsx
import React from "react";
import Login from "../LogIn/LogIn"; 
import "./LoginOverlay.css";

type LoginOverlayProps = {
  onClose: () => void;
};

const LoginOverlay: React.FC<LoginOverlayProps> = ({ onClose }) => {
  return (
     <div className="login-overlay"> 
      <button className="close-btn" onClick={onClose}>×</button>
       <Login onSuccess={onClose} />  
    </div>
  );
};

export default LoginOverlay;


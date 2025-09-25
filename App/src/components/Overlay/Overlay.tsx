import React from "react";

type OverlayProps = {
  show: boolean;
  children: React.ReactNode;
  onClose?: () => void;
};

const Overlay: React.FC<OverlayProps> = ({ show, children }) => {
  if (!show) return null;

  return (
    <div
      className="modal show d-block"
      tabIndex={-1}
      style={{
        backgroundColor: "rgba(255, 255, 255, 0.6)",
        position: "fixed",
        top: 0,
        left: 0,
        alignItems: "center",
      }}
    >
      <div
        className="modal-dialog"
        style={{ maxWidth: "17rem", marginTop: "10rem" }}
      >
        <div className="overlay-style" style={{ pointerEvents: "auto" }}>
          <div tabIndex={1000}>{children}</div>
        </div>
      </div>
    </div>
  );
};

export default Overlay;

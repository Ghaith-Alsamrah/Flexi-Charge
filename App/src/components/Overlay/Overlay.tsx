import React from "react";

type OverlayProps = {
  show: boolean;

  children: React.ReactNode;
};

const Overlay: React.FC<OverlayProps> = ({ show, children }) => {
  if (!show) return null;

  return (
    <div
      className="modal show d-block"
      tabIndex={-1}
      style={{
        backgroundColor: "rgba(0,0,0,0.5)",
        position: "fixed",
        top: 0,
        left: 0,
        width: "100vw",
        height: "100vh",
        zIndex: 1050,
      }}
    >
      <div className="modal-dialog modal-dialog-centered">
        <div className="overlay-style" style={{ pointerEvents: "auto" }}>
          <div>{children}</div>
        </div>
      </div>
    </div>
  );
};

export default Overlay;

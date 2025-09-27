import React from "react";
import "./Window.css";

interface WindowProps {
  children?: React.ReactNode;
  style?: React.CSSProperties;
}

const Window = React.forwardRef<HTMLDivElement, WindowProps>(
  ({ children, style }, ref) => {
    return (
      <div ref={ref} className="window" style={style}>
        {children}
      </div>
    );
  }
);

Window.displayName = "Window";

export default Window;

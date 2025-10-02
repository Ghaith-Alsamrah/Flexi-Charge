import React from "react";
import "./Window.css";

interface WindowProps {
  children?: React.ReactNode;
  style?: React.CSSProperties;
  className?: string;
}

const Window = React.forwardRef<HTMLDivElement, WindowProps>(
  ({ children, style, className }, ref) => {
    return (
      <div ref={ref} className={`window ${className}`} style={style}>
        {children}
      </div>
    );
  }
);

Window.displayName = "Window";

export default Window;

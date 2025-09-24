import "./window.css";

const Window: React.FC<React.PropsWithChildren<{}>> = ({ children }) => {
  return <div className="window">
    {children}
  </div>;
};
export default Window;

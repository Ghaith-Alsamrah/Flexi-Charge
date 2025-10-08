type Style = "primary" | "secondary" | "success" | "danger"  | "none";

interface ButtonProps {
  text: string | React.ReactNode;
  onClick?: () => void ;
  style: Style;
  className?: string;
  disabled?: boolean;
  icon?: React.ReactNode;
  type?: "button" | "submit" | "reset";
}

const button = (props: ButtonProps) => {
  return (
    <button
      className={`button ${props.style} buttonText ${props.className}`}
      onClick={props.onClick}
      disabled={props.disabled}
      type={props.type}
    >
      {props.text} {props.icon}
    </button>
  );
};

export default button;

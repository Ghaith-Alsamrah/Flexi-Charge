type Style = "primary" | "secondary" | "success" | "danger";

interface ButtonProps {
  text: string;
  onClick: () => void;
  style: Style;
  className?: string;
  disabled?: boolean; 
}

const button = (props: ButtonProps) => {
  return (
    <div
      className={`button ${props.style} buttonText ${props.className}`}
      onClick={props.disabled ? undefined : props.onClick}
      aria-disabled={props.disabled} 
    >
      {props.text}
    </div>
  );
};

export default button;

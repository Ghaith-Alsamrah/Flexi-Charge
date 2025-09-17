type Style = "primary" | "secondary" | "success" | "danger";

interface ButtonProps {
  text: string;
  onClick: () => void;
  style: Style;
  className?: string;
}

const button = (props: ButtonProps) => {
  return (
    <div
      className={`button ${props.style} buttonText ${props.className}`}
      onClick={props.onClick}
    >
      {props.text}
    </div>
  );
};

export default button;

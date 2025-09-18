type Style = "primary" | "secondary" | "success" | "danger";

interface ButtonProps {
  text: string;
  onClick: () => void;
  style: Style;
  className?: string;
  disabled?: boolean;
}

const button = (
  props: ButtonProps,
  ...rest: React.HTMLAttributes<HTMLDivElement>[]
) => {
  return (
    <div
      className={`button ${props.style} buttonText ${props.className}`}
      onClick={props.onClick}
      {...rest}
    >
      {props.text}
    </div>
  );
};

export default button;

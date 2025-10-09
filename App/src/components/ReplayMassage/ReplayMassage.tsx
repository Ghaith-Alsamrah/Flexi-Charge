import Button from "../Button/Button";
interface ReplayMessageProps {
  text: string;
  buttonText: string;
  extraButton?: boolean;
  extraButtonText?: string;
  onClick: () => void;
  onExtraButtonClick?: () => void;
  className?: string;
}

const ReplayMessage = (props: ReplayMessageProps) => {
  return (
    <div className={`back-square ${props.className}`}>
      <h1 className="title-back">{props.text}</h1>
      <Button
        text={props.buttonText}
        style="primary"
        onClick={props.onClick}
        className="back-button"
      />
      {props.extraButton && props.onExtraButtonClick && (
        <Button
          text={props.extraButtonText}
          style="primary"
          onClick={props.onExtraButtonClick}
          className="back-button"
        />
      )}
    </div>
  );
};

export default ReplayMessage;

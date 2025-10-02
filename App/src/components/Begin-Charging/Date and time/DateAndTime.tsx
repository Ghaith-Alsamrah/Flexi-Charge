// DateTimePicker.tsx
import "./DateTimePicker.css";

const DateTimePicker: React.FC = () => {
  const now = new Date();

  return (
    <div className="badges">
      <span className="badgee date">
        {now.toLocaleDateString("en-US", {
          month: "short",
          day: "numeric",
          year: "numeric",
        })}
      </span>
      <span className="badgee">
        {now.toLocaleTimeString("en-US", {
          hour: "2-digit",
          minute: "2-digit",
        })}
      </span>
    </div>
  );
};

export default DateTimePicker;

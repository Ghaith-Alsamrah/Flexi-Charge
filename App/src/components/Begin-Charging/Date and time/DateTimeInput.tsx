import { useState } from "react";

function DateTimeInput() {
  const [value, setValue] = useState("");

  const now = new Date();
  const min = now.toISOString().slice(0, 16); // yyyy-MM-ddThh:mm
  const maxDate = new Date(now.getTime() + 2 * 60 * 60 * 1000);
  const max = maxDate.toISOString().slice(0, 16);

  const handleChange = (val: string) => {
    const picked = new Date(val);
    const now = new Date();
    const maxTime = new Date(now.getTime() + 2 * 60 * 60 * 1000);

    if (picked < now || picked > maxTime) {
      alert("Please select a time within the next 2 hours.");
      return;
    }
    setValue(val);
  };

  return (
    <div className="flex flex-col gap-2">
      <label htmlFor="dateTime" className="font-medium">
      </label>
      <input
        id="dateTime"
        type="datetime-local"
        value={value}
        onChange={(e) => handleChange(e.target.value)}
        min={min}
        max={max}
        className="rounded-lg border px-3 py-2 shadow-sm focus:ring focus:ring-blue-400"
      />
    </div>
  );
}

export default DateTimeInput;

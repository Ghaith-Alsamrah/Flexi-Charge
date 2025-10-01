interface Charger {
  chargerId: string;
  status: string;
}

const SelectCharger = ({
  items,
  id,
  onSelect,
  text,
  reservedCharger,
  className = "",
}: {
  items: Charger[];
  id: string;
  onSelect: (chargerId: string) => void;
  text?: string;
  className?: string;
  reservedCharger?: string | null;
}) => {
  const handleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const selectedIndex = Number(e.target.value) - 1;
    const selectedCharger = items[selectedIndex];
    if (selectedCharger && selectedCharger.status === "available") {
      onSelect(selectedCharger.chargerId);
    }
  };
  return (
    <div className={`select-charger ${className}`}>
      <p className="textGreen">{text || "Select charger:"}</p>
      <select
        className="list-of-charger normalText2"
        name="list-of-charger"
        style={{ background: "var(--whiteBackground)" }}
        defaultValue={""}
        onChange={handleChange}
        disabled={reservedCharger != null}
      >
        {reservedCharger == null ? (
          <option value="" disabled hidden></option>
        ) : (
          <option key={0} value={0}>
            {reservedCharger}
          </option>
        )}
        {items.map((item, index) => (
          <option
            key={index}
            value={index + 1}
            disabled={item.status !== "available"}
          >
            {id} {item.chargerId}-({item.status})
          </option>
        ))}
      </select>
    </div>
  );
};

export default SelectCharger;

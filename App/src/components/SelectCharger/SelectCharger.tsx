interface Charger {
  chargerId: string;
  status: string;
}

const SelectCharger = ({ items }: { items: Charger[] }) => {
  return (
    <div className="select-charger">
      <p>Select charger:</p>
      <select
        className="list-of-charger normalText2"
        name="list-of-charger"
        style={{ background: "var(--whiteBackground)" }}
      >
        {items.map((item, index) => (
          <option key={index} value={index + 1}>
            {item.chargerId} - ({item.status})
          </option>
        ))}
      </select>
    </div>
  );
};

export default SelectCharger;

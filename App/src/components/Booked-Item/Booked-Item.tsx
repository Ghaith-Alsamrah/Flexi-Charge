import Window from "../Window/Window";
import "./Booked-Item.css";

const BookedItem = () => {
  return (
    <Window>
      <div className="booking">
        <div className="header">
          <p className="station-id normalText">5160</p>
          <p className="normalText headerTitle">Ascecs Entré B, Jönköping</p>
          
        </div>
        <hr className = "divider" />
        <div className="details"></div>
      </div>
      <div className="booking">BookedItem</div>
    </Window>
  );
};

export default BookedItem;

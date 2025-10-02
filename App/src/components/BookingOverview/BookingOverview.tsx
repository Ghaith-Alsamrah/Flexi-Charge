import "./BookingOverview.css";
import Window from "../Window/Window";
import img from "./logo_seperate_dark.png"

const BookingOverview = () => {
  return (
    <Window>
      <div className="booking-overview-container ">
        <p className="booking-text">Your bookings will be displayed here</p>
        <img
          src={img}
          alt="Logo"
          className="booking-logo"
        />
      </div>
    </Window>
  );
};

export default BookingOverview;

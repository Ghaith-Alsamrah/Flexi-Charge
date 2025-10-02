import "./BookingOverview.css";
import Window from "../Window/Window";

const BookingOverview = () => {
  return (
    <Window>
      <div className="booking-overview-container ">
        <p className="booking-text">Your bookings will be displayed here</p>
        <img
          src="/LogosGeneral/PNG/logo_seperate_dark.png"
          alt="Logo"
          className="booking-logo"
        />
      </div>
    </Window>
  );
};

export default BookingOverview;

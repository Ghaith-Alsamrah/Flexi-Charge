import { useEffect, useMemo, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import "./BookingDetails.css";
import mapPin from "../../graphics/SmallMapPin"; // samma ikon som i BeginCharging

type BookingState = {
  stationId: string;
  charger: string;
  address: string;
  price: string | number;
  payment: "card" | "invoice" | string;
};

const pad = (n: number) => n.toString().padStart(2, "0");

const BookingDetails = () => {
  const { state } = useLocation();
  const navigate = useNavigate();

  // data från navigate(..., { state }) – med fallback till mock
  const booking: BookingState = useMemo(() => {
    const s = (state || {}) as Partial<BookingState>;
    return {
      stationId: s.stationId ?? "5160",
      charger: s.charger ?? "5160-01",
      address: s.address ?? "Asecs Entré B, Jönköping",
      price: `${s.price ?? 3}kr/kWh`,
      payment:
        s.payment === "invoice"
          ? "Invoice"
          : s.payment === "card"
          ? "Card"
          : s.payment ?? "Invoice",
    };
  }, [state]);

  const [timeRemaining, setTimeRemaining] = useState(60);
  const [cancelled, setCancelled] = useState(false);

  useEffect(() => {
    if (timeRemaining <= 0 || cancelled) return;
    const id = setInterval(() => setTimeRemaining((t) => t - 1), 1000);
    return () => clearInterval(id);
  }, [timeRemaining, cancelled]);

  if (cancelled) {
    return (
      <div className="booking-details-container">
        <div className="booking-card cancelled">
          <p className="cancelled-title">Your booking has been cancelled</p>
          <button className="back-button" onClick={() => navigate(-1)}>
            Back
          </button>
        </div>
      </div>
    );
  }

  const hh = pad(Math.floor(timeRemaining / 3600));
  const mm = pad(Math.floor((timeRemaining % 3600) / 60));
  const ss = pad(timeRemaining % 60);

  return (
    <div className="booking-details-container">
      <div className="booking-card">
        {/* Top row */}
        <div className="top-row">
          <span className="badge-id">{booking.stationId}</span>
          <div className="address">
            {mapPin()} <span>{booking.address}</span>
          </div>
        </div>

        <hr className="thin-divider" />

        {/* Info row */}
        <div className="info-row">
          <div className="left">
            <span className="label">Charger:</span>
            <span className="chip">{booking.charger}</span>
          </div>
          <div className="right">
            <span className="label">Payment:</span>
            <span className="pill">{booking.payment}</span>
          </div>
        </div>
        <div className="price-row">Price: {booking.price}</div>

        <div className="time-row">
         <div className="time-label-wrapper">
           <span className="time-label">Booking time remaining:</span>
        </div>
         <div className="time-badge-wrapper">
           <span className="time-badge">{`${hh}:${mm}:${ss}`}</span>
         </div>
         </div>


        {/* Actions */}
        <button className="connect-btn">Connect</button>
        <button className="cancel-btn" onClick={() => setCancelled(true)}>
          Cancel Reservation
        </button>
      </div>
    </div>
  );
};

export default BookingDetails;

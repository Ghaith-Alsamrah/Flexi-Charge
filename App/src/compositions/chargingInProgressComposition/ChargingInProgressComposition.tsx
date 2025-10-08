import Overlay from "../../components/Overlay/Overlay.tsx";
import { useLocation } from "react-router-dom";
import List from "../../components/List/List.tsx";
import Map from "../../components/Map/Map.tsx";

const ChargingInProgressComposition = () => {
  const location = useLocation();
  const { state } = location;
  const station = state?.station;
  const previousPage = state?.previousPage;
  const paymentMethod = state?.paymentMethod;

  // here I make sure thet the data is taken correctly from the useLocation ______________________________________________________________________
  if (!station || !previousPage) {
    throw new Error(
      "Station or previousPage data coming from Begin-Charging is null"
    );
  }

  if (paymentMethod !== "card" && paymentMethod !== "invoice") {
    throw new Error(
      "Payment method must be either 'card' or 'invoice', but got: " +
        paymentMethod
    );
  }

  const renderComponent =
    paymentMethod === "invoice" ? "chargingInProgress" : "cardPayment";

  //______________________________________________________________________

  return (
    <div className="relativeBox">
      <Overlay
        show={true}
        defaultContent={renderComponent}
        station={station}
        callingPage={previousPage}
      />
      {previousPage === "list" ? <List /> : <Map />}
    </div>
  );
};

export default ChargingInProgressComposition;

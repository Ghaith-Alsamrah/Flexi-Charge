import { useLocation } from "react-router-dom";
import Overlay from "../../components/Overlay/Overlay";
import List from "../../components/List/List.tsx";
import Map from "../../components/Map/Map.tsx";

const PaymentComposition = () => {
  const location = useLocation();
  const { state } = location;
  const station = state?.station;
  const previousPage = state?.previousPage;

  if (!station) {
    throw new Error(
      "Station data is missing in location state in PaymentComposition."
    );
  }

  return (
    <div className="relativeBox">
      <Overlay
        show={true}
        defaultContent="cardPayment"
        station={station}
        callingPage={previousPage}
      />
      {previousPage === "list" ? <List /> : <Map />}
    </div>
  );
};

export default PaymentComposition;

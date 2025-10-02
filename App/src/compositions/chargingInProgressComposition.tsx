import Window from "../components/Window/Window.tsx";
import Overlay from "../components/Overlay/Overlay.tsx";

const ChargingInProgressComposition = () => {
  return (
    <div className="relativeBox">
      <Overlay show={true} defaultContent={"cardPayment"} />
      <Window></Window>
    </div>
  );
};

export default ChargingInProgressComposition;

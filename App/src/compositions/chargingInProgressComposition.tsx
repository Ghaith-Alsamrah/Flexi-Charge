import Window from "../components/Window/Window.tsx";
import Overlay from "../components/Overlay/Overlay.tsx";
import Map from "../components/Map/Map.tsx";

const ChargingInProgressComposition = () => {
  return (
    <div className="relativeBox">
      <Overlay show={true} defaultContent={"chargingInProgress"} />
      <Window>
        <Map />
      </Window>
    </div>
  );
};

export default ChargingInProgressComposition;

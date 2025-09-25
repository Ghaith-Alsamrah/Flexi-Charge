import { useStations } from "../../globalComponents/ListOfStations/StationsContext";
import "./List.css";
import Window from "../Window/Window";
import logoGreenSmall from "../../assets/logoGreenSmall";

const List = () => {
  const { stations, loading, error, refreshStations, updateStation } =
    useStations();

  return (
    <Window>
      <div className="py-5 px-5">
        <div className="d-flex flex-column">
          {stations.map((station) => (
            <div
              key={station.stationId}
              className="d-flex flex-row py-2 px-3 justify-content-between bigText borderList mb-3 bg-white"
            >
              <div className="d-flex flex-column justify-content-start align-items-start">
                <div className="d-flex align-items-center">
                  <span className="small-logo align-self-start">
                    {logoGreenSmall}
                  </span>
                  {station.address}
                </div>
                <div className="text-start listBoldText">
                  available chargers
                </div>
              </div>
              <div className="id-station">{station.stationId}</div>
            </div>
          ))}
        </div>
      </div>
    </Window>
  );
};

export default List;

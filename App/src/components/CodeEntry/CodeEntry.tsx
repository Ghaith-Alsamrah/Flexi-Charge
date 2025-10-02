import "./CodeEntry.css";
import Button from "../Button/Button";
import { useState, useRef, useEffect } from "react";
import Window from "../Window/Window";
import Overlay from "../Overlay/Overlay";
import { useStations } from "../../globalComponents/ListOfStations/StationsContext";
import type { ChargingStation } from "../../http";

export default function CodeEntry() {
  const [values, setValues] = useState<string[]>(Array(6).fill(""));
  const [validChargers, setValidChargers] = useState<
    { code: string; station: ChargingStation }[]
  >([]);
  const [showOverlay, setShowOverlay] = useState(false);
  const { stations } = useStations();
  const [selectedStation, setSelectedStation] = useState<
    ChargingStation | undefined
  >(undefined);

  // Refs to each inputfield
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  // Generate valid charger codes from stations context
  useEffect(() => {
    if (stations.length > 0) {
      // Ex: stationId = "5160", chargerId = "01" → "516001"
      const codes = stations.flatMap((station) =>
        station.chargers
          .filter((charger) => charger.status === "available") // Filters to available chargers only
          .map((charger) => ({
            code: station.stationId + charger.chargerId,
            station: station,
          }))
      );
      setValidChargers(codes);
    }
  }, [stations]);

  function handleChange(index: number, val: string) {
    const digit = val.replace(/\D/g, "").slice(0, 1); // only digits, only one
    const next = [...values];
    next[index] = digit;
    setValues(next);
    //Jump to next input
    if (digit && index < inputRefs.current.length - 1) {
      inputRefs.current[index + 1]?.focus();
    }
  }

  function handleKeyDown(
    index: number,
    e: React.KeyboardEvent<HTMLInputElement>
  ) {
    //Backspace will jump back if the input is empy
    if (e.key === "Backspace" && !values[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  }

  function handleSubmit() {
    const code = values.join("");
    const matchedCharger = validChargers.find(
      (charger) => charger.code === code
    );

    if (matchedCharger) {
      console.log(
        "Code matches charger:",
        code,
        "at station:",
        matchedCharger.station.stationId
      );
      setSelectedStation(matchedCharger.station);
      setShowOverlay(true);
    } else {
      alert("Invalid charger code, please try again.");
    }
  }

  const isComplete = values.join("").length === 6;
  return (
    <div className="relativeBox">
      <div className="fullSpaceBoxInRelative">
        {showOverlay && (
          <Overlay
            show={showOverlay}
            defaultContent="beginCharging"
            station={selectedStation}
            onClose={() => {
              setShowOverlay(false);
              setSelectedStation(undefined);
            }}
          />
        )}
      </div>
      <Window>
        <div className="mt-3">
          <h3 className="code-entry-title">
            Enter the Code written on the charger
          </h3>
          <div className="input-fields">
            {values.map((v, i) => (
              <>
                <div key={i} className="digit-wrapper">
                  <input
                    ref={(el) => {
                      inputRefs.current[i] = el;
                    }}
                    type="text"
                    pattern="[0-9]*"
                    maxLength={1}
                    value={v}
                    onChange={(e) => handleChange(i, e.target.value)}
                    onKeyDown={(e) => handleKeyDown(i, e)}
                  />
                </div>
                {i === 3 && (
                  <div key="separator" className="digit-separator"></div>
                )}
              </>
            ))}
          </div>
          <div className="Select-ChargerButton">
            <Button
              text="Select Charger"
              onClick={handleSubmit}
              style="primary"
              className="codeentry-button"
              disabled={!isComplete} /*Button disabled if  digits !=6 siffror*/
            />
          </div>
        </div>
      </Window>
    </div>
  );
}

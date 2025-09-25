import "./CodeEntry.css";
import Button from "../Button/Button";
import { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { fetchChargingStations } from "../../http";
import type { ChargingStationsResponse } from "../../http";
import Window from "../Window/Window";
import BeginChargingContent from "../Begin-Charging/Begin-Charging";


export default function CodeEntry() {
    const [values, setValues] = useState<string[]>(Array(6).fill(""));
    const [validChargers, setValidChargers] = useState<string[]>([]);
    const [showBeginCharging, setShowBeginCharging] = useState(false);

    const navigate = useNavigate();
    // Refs to each inputfield
    const inputRefs = useRef<(HTMLInputElement | null)[]>([]);


 //using the fetchChargingStations
    useEffect(() => {
        fetchChargingStations().then((data: ChargingStationsResponse) => {
            // Ex: stationId = "5160", chargerId = "01" → "516001"
            const codes = data.chargingStations.flatMap(station =>
                station.chargers
                .filter(charger=> charger.status==="available") //Filters to available chargers only
                .map(charger => station.stationId + charger.chargerId)
            );
            setValidChargers(codes);
        });
    }, []);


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


    function handleKeyDown(index: number, e: React.KeyboardEvent<HTMLInputElement>) {
        //Backspace will jump back if the input is empy
        if (e.key === "Backspace" && !values[index] && index > 0) {
            inputRefs.current[index - 1]?.focus();
        }
    }



    function handleSubmit() {
        const code = values.join("");
        if (validChargers.includes(code)) {
            console.log(" Code matches charger:", code);

            setShowBeginCharging(true);
        } else {
            alert("Invalid charger code, please try again.");
        }
    }

    const isComplete = values.join("").length === 6;
    return (
        <div>
        <Window>
            {showBeginCharging && <BeginChargingContent />}
            <h3 className="code-entry-title">Enter the Code written on the charger</h3>
            <div className="input-fields">
                    {values.map((v, i) => (
                        <>
                            <div key={i} className="digit-wrapper">
                                <input
                                    ref={(el) => { inputRefs.current[i] = el; }}
                                    type="text"
                                    pattern="[0-9]*"
                                    maxLength={1}
                                    value={v}
                                    onChange={(e) => handleChange(i, e.target.value)}
                                    onKeyDown={(e) => handleKeyDown(i, e)}
                                />
                            </div>
                            {i === 3 && <div key="separator" className="digit-separator"></div>}
                        </>
                    ))}
            </div>
            <div className="Select-ChargerButton">
                <Button
                    text="Select Charger"
                    onClick={handleSubmit}
                    style="primary"
                    className="codeentry-button"
                    disabled={!isComplete}   /*Button disabled if  digits !=6 siffror*/
                />
            </div>
        </Window>
        </div>
    );
}


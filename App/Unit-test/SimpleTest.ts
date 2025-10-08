import { fetchChargingStations } from "../src/components/BackEnd/http";

const data = await fetchChargingStations();
console.log(data);

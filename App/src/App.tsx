import "./App.css";
import BeginChargingContent from "./components/Begin-Charging/Begin-Charging.tsx";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import ChargingInProgress from "./components/ChargingInProgress/ChargingInProgress.tsx";
import logo from "./assets/logo.tsx";
import Window from "./components/Window/Window.tsx";

function App() {
  return (
    <Router>
      {/* <div>{logo}</div> */}
      <Routes>
        <Route
          path="/"
          element={
            <div>
              <Window />
            </div>
          }
        />
        <Route
          path="/charging"
          element={
            <div>
              <ChargingInProgress />
            </div>
          }
        />
      </Routes>
    </Router>
  );
}

export default App;

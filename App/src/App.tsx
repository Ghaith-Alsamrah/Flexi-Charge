import "./App.css";
import BeginChargingContent from "./components/Begin-Charging/Begin-Charging-Content.tsx";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import ChargingInProgress from "./components/ChargingInProgress/ChargingInProgress.tsx";
import logo from "./assets/logo.tsx";

function App() {
  return (
    <Router>
      <div>{logo}</div>
      <Routes>
        <Route path="/" element={<BeginChargingContent />} />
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

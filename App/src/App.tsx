import "./App.css";
import BeginChargingContent from "./components/Begin-Charging/Begin-Charging-Content.tsx";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import ChargingInProgress from "./components/ChargingInProgress/ChargingInProgress.tsx";


function App() {
  return (
    <Router>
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

// this is made from ghassan branch

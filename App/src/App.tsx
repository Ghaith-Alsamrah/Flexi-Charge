import { RouterProvider } from "react-router-dom";
import { router } from "./routes";
import { StationsProvider } from "./globalComponents/ListOfStations/StationsContext";
import "./App.css";

function App() {
  return (
    <StationsProvider>
      <RouterProvider router={router} />
    </StationsProvider>
  );
}

export default App;

import { RouterProvider } from "react-router-dom";
import { router } from "./routes";
import { StationsProvider } from "./globalComponents/ListOfStations/StationsContext";
import "./App.css";
import "./components/Booked-Item/Booked-Item"
import BookedItem from "./components/Booked-Item/Booked-Item";
import Window from "../src/components/Window/Window";
function App() {
  return (
    /*
    <StationsProvider>
      <RouterProvider router={router} />
    </StationsProvider>
    */
    <BookedItem />
    

  );
}

export default App;

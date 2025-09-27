import { RouterProvider } from "react-router-dom";
import { router } from "./routes";
import { StationsProvider } from "./globalComponents/ListOfStations/StationsContext";
import { AuthProvider } from "./globalComponents/Authotication/AuthContext";
import "./App.css";


function App() {
  return (
    <AuthProvider>
      <StationsProvider>
        <RouterProvider router={router} />
      </StationsProvider>
    </AuthProvider>
  );
}


export default App;

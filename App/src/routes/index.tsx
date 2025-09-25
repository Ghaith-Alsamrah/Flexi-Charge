import { createBrowserRouter } from "react-router-dom";
import MainLayout from "../components/Layout/MainLayout.tsx";
import BeginChargingContent from "../components/Begin-Charging/Begin-Charging.tsx";
import ChargingInProgress from "../components/ChargingInProgress/ChargingInProgress.tsx";
import Window from "../components/Window/Window.tsx";
import List from "../components/List/List.tsx";

export const routes = {
  home: "/",
  charging: "/charging",
  profile: "/profile",
  findCharger: "/find-charger",
  carPayment: "/car-payment",
  List: "/list",
};

export const router = createBrowserRouter([
  {
    path: routes.home,
    element: <MainLayout />,
    children: [
      {
        index: true,
        element: <BeginChargingContent />,
      },
      {
        path: routes.charging,
        element: <ChargingInProgress />,
      },
      {
        path: routes.findCharger,
        element: <Window />,
      },
      {
        path: routes.List,
        element: <List />,
      },
    ],
  },
]);

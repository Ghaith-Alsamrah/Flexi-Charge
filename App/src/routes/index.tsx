import { createBrowserRouter } from "react-router-dom";
import MainLayout from "../components/Layout/MainLayout.tsx";
import BeginChargingContent from "../components/Begin-Charging/Begin-Charging.tsx";
import ChargingInProgress from "../components/ChargingInProgress/ChargingInProgress.tsx";
import Window from "../components/Window/Window.tsx";
import CodeEntry from "../components/CodeEntry/CodeEntry.tsx";
import BookingOverview from "../components/BookingOverview/BookingOverview.tsx";
import CardPayment from "../components/CardPayment/CardPayment.tsx";

export const routes = {
  home: "/",
  list: "/list",
  map: "/map",
  code: "/code",
  bookings: "/bookings",
  charging: "/charging",
  profile: "/profile",
  beginCharging: "/begin-charging",
  cardPayment: "/cardPayment",
};

export const router = createBrowserRouter([
  {
    path: routes.home,
    element: <MainLayout />,
    children: [
      {
        index: true,
        element: <Window />,
      },
      {
        path: routes.map,
        element: <Window />,
      },
      {
        path: routes.list,
        element: <Window />,
      },
      {
        path: routes.code,
        element: <CodeEntry />,
      },
      {
        path: routes.bookings,
        element: <BookingOverview />,
      },
    ],
  },
]);

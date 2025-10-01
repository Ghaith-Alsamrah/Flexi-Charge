import { createBrowserRouter } from "react-router-dom";
import MainLayout from "../components/Layout/MainLayout.tsx";
import Map from "../components/Map/Map.tsx";
import CodeEntry from "../components/CodeEntry/CodeEntry.tsx";
import BookingOverview from "../components/BookingOverview/BookingOverview.tsx";
import List from "../components/List/List.tsx";
import HomePage from "../components/HomePage/HomePage.tsx";
import ChargingLayout from "../components/Layout/ChargingLayout.tsx";
import ResetPassword from "../components/ResetPassword/ResetPassword.tsx";

export const routes = {
  home: "/",
  list: "/charging/list",
  map: "/charging/map",
  code: "/charging/code",
  bookings: "/charging/bookings",
  charging: "/charging",
  profile: "/profile",
  beginCharging: "/begin-charging",
  cardPayment: "/cardPayment",
  resetPassword: "/reset-password",
};

export const router = createBrowserRouter([
  {
    path: routes.home,
    element: <MainLayout />,
    children: [
      {
        index: true,
        element: <HomePage />, // Default to Home view
      },
      {
        path: routes.resetPassword,
        element: <ResetPassword />,
      },
      {
        path: routes.charging,
        element: <ChargingLayout />,
        children: [
          {
            path: routes.map,
            element: <Map />,
          },
          {
            path: routes.list,
            element: <List />,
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
    ],
  },
]);

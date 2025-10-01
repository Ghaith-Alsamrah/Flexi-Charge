import { createBrowserRouter } from "react-router-dom";
import MainLayout from "../components/Layout/MainLayout.tsx";
import Window from "../components/Window/Window.tsx";
import CodeEntry from "../components/CodeEntry/CodeEntry.tsx";
import BookingOverview from "../components/BookingOverview/BookingOverview.tsx";
import List from "../components/List/List.tsx";
import BookingDetails from "../components/BookingDetails/BookingDetails.tsx";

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
  bookingDetails: "/bookingdetails", 
};

export const router = createBrowserRouter([
  {
    path: routes.home,
    element: <MainLayout />,
    children: [
      {
        index: true,
        element: <List />, // Default to List view
      },
      {
        path: routes.map,
        element: <Window />,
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
      {
        path: routes.bookingDetails, 
        element: <BookingDetails />,
      },
    ],
  },
]);

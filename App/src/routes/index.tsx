import { createBrowserRouter } from "react-router-dom";
import MainLayout from "../components/Layout/MainLayout.tsx";
import Window from "../components/Window/Window.tsx";
import CodeEntry from "../components/CodeEntry/CodeEntry.tsx";
import BookingOverview from "../components/BookingOverview/BookingOverview.tsx";
import List from "../components/List/List.tsx";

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
  List: "/list",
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
      {
        path: routes.List,
        element: <List />,
      },
    ],
  },
]);

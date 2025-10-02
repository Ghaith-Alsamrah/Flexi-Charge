import { createBrowserRouter } from "react-router-dom";
import MainLayout from "../components/Layout/MainLayout.tsx";
import Map from "../components/Map/Map.tsx";
import CodeEntry from "../components/CodeEntry/CodeEntry.tsx";
import BookingOverview from "../components/BookingOverview/BookingOverview.tsx";
import List from "../components/List/List.tsx";
import HomePage from "../components/HomePage/HomePage.tsx";
import ChargingLayout from "../components/Layout/ChargingLayout.tsx";
import ResetPassword from "../components/ResetPassword/ResetPassword.tsx";
import AboutUs from "../components/AboutUs/AboutUs.tsx";
import Overlay from "../components/Overlay/Overlay.tsx";
import BookingDetails from "../components/BookingDetails/BookingDetails.tsx";

export const routes = {
  home: "/",
  list: "list",
  aboutUs: "aboutus",
  map: "map",
  code: "code",
  bookings: "bookings",
  findCharger: "/findCharger",
  profile: "/profile",
  beginCharging: "/begin-charging",
  bookingDetails: "bookingdetails",
  cardPayment: "/cardPayment",
  resetPassword: "/reset-password",
  startSession: "start/:chargerId",
  changePassword: "/change-password",
};

export const router = createBrowserRouter([
  {
    path: routes.home,
    element: <MainLayout />,
    children: [
      {
        index: true,
        element: <HomePage />,
      },
      {
        path: routes.resetPassword,
        element: <ResetPassword />,
      },
      {
        path: routes.aboutUs,
        element: <AboutUs />,
      },

      {
        path: routes.findCharger,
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
          {
            path: routes.startSession,
            element: (
              <Overlay show={true} defaultContent={"chargingInProgress"} />
            ),
          },
          {
            path: routes.bookingDetails,
            element: <BookingDetails />,
          },
        ],
      },
    ],
  },
]);

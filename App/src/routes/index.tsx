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
import MyPages from "../components/MyPages/My-Pages.tsx";
import BookingDetails from "../components/BookingDetails/BookingDetails.tsx";
import ChargingInProgressComposition from "../compositions/chargingInProgressComposition/ChargingInProgressComposition.tsx";
import CreateAccount from "../components/CreateAccount/CreateAccount.tsx";
import ChangePassword from "../components/ChangePassword/ChangePassword.tsx";
import MyPagesLayout from "../components/Layout/MyPagesLayout.tsx";
import PaymentComposition from "../compositions/PaymentComposition/PaymentComposition.tsx";
import Profile from "../components/Profile/Profile.tsx";
import Invoices from "../components/Invoices/Invoices";
import UserHistory from "../components/User_history/UserHistory";


export const routes = {
  home: "/",
  list: "list",
  aboutUs: "about-us",
  map: "map",
  code: "code",
  bookings: "bookings",
  findCharger: "/findCharger",
  beginCharging: "/begin-charging",
  bookingDetails: "bookingdetails",
  cardPayment: "cardPayment",
  resetPassword: "/reset-password",
  startSession: "start/:chargerId",
  changePassword: "/change-password",
  createAccount: "/create-account",
  myPages: "/my-pages",
  MyPagesLayout: "/my-pages-layout",
  profile: "profile",
  invoices: "invoices",
  userHistory: "user-history",
};

export const router = createBrowserRouter([
  {
    //-------------------------------------------------------- Main Layout __________________________________________________________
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
        path: routes.changePassword,
        element: <ChangePassword />,
      },
      {
        path: routes.aboutUs,
        element: <AboutUs />,
      },
      {
        path: routes.createAccount,
        element: <CreateAccount />,
      },
         //____________________________________________________ My pages children __________________________________________________________
      {
        path: routes.myPages,
        element: <MyPages />, 
      },
      {
        path: routes.myPages, 
        element: <MyPagesLayout />, 
        children: [
          {
            path: routes.profile, 
            element: <Profile />,
          },
          {
            path: routes.invoices, 
            element: <Invoices />,
          },
          {
            path: routes.userHistory, 
            element: <UserHistory />,
          },
        ],
      },

      //____________________________________________________ Find charger childeren __________________________________________________________
      {
        path: routes.findCharger,
        element: <ChargingLayout />,
        children: [
          {
            path: routes.map,
            element: <Map />,
          },
          {
            path: routes.cardPayment,
            element: <PaymentComposition />,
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
            element: <ChargingInProgressComposition />,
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

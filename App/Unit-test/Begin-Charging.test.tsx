// import { render, screen } from "@testing-library/react";
// import BeginCharging from "../src/components/Begin-Charging/Begin-Charging";
// import "@testing-library/jest-dom";
// import { BrowserRouter } from "react-router-dom";
// import userEvent from "@testing-library/user-event";
// import { AuthProvider } from "../src/globalComponents/Authotication/AuthContext";
// import type { ChargingStation } from "../src/http";

// const mockStation: ChargingStation = {
//   stationId: "station-1",
//   name: "Test Station",
//   address: "123 Main Street, Test City",
//   coordinates: {
//     lat: 59.3293,
//     lng: 18.0686,
//   },
//   pricePerKwh: 5.5,
//   chargers: [
//     {
//       id: "charger-1",
//       status: "available",
//     },
//     {
//       id: "charger-2",
//       status: "unavailable",
//     },
//   ],
//   availableChargers: 1,
//   totalChargers: 1,
// };

// function showContent() {
//   return;
// }

// test("check if the invoice button are disabled when the user is not logged in", async () => {
//   // Arrange
//   render(
//     <AuthProvider>
//       <BrowserRouter>
//         <BeginCharging
//           station={mockStation}
//           showContent={() => showContent()}
//         />
//       </BrowserRouter>
//     </AuthProvider>
//   );
//   // Assert
//   const buttonElement = screen.getByText("Invoice");
//   const bookButton = screen.getByText("Book Charger");
//   const connectButton = screen.getByText("Connect");
//   expect(buttonElement).toBeDisabled();
//   expect(bookButton).toBeDisabled();
//   expect(connectButton).toBeDisabled();
// });

// // Mock global fetch
// beforeEach(() => {
//   global.fetch = jest.fn(() =>
//     Promise.resolve({
//       json: () =>
//         Promise.resolve({
//           chargingStations: [
//             {
//               stationId: 1,
//               chargers: [
//                 { chargerId: "A1", status: "available" },
//                 { chargerId: "A2", status: "available" },
//               ],
//             },
//             {
//               stationId: 2,
//               chargers: [{ chargerId: "B1", status: "available" }],
//             },
//           ],
//         }),
//     })
//   ) as jest.Mock;
// });

// afterEach(() => {
//   jest.resetAllMocks();
// });

// test("check if connect button is enable after choosing a charger and payment method", async () => {
//   // Arrange
//   render(
//     <AuthProvider>
//       <BrowserRouter>
//         <BeginCharging
//           station={mockStation}
//           showContent={() => showContent()}
//         />
//       </BrowserRouter>
//     </AuthProvider>
//   );

//   // Act
//   const select = await screen.findByRole("combobox"); //combobox is the role for select element
//   console.log(select.outerHTML); // see the full select element
//   console.log(
//     Array.from((select as HTMLSelectElement).options).map((o) => o.value)
//   ); // list all option values

//   await userEvent.selectOptions(select, "1");
//   const buttonElement = screen.getByText("Card");
//   await userEvent.click(buttonElement);

//   // Assert
//   const connectButton = screen.getByText("Connect");
//   expect(connectButton).toBeEnabled();
// });

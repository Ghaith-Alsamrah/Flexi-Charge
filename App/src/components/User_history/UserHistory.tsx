// import { useStations } from "../../globalComponents/ListOfStations/StationsContext";
import { useState } from "react";
import "./UserHistory.css";
import Window from "../Window/Window";
import { useHistory } from "../BackEnd/history";
import { useEffect } from "react";
import type { ChargingHistoryResponse } from "../BackEnd/history";
import { chargingHistoryExample } from "../BackEnd/history";

const testingObject = [
  {
    name: "Asecs Entré B, Jönköping",
    cost: "19.50 kr",
  },
  { name: "Sjukhusgatan, Jönköping", cost: "20.00 kr" },
  { name: "Kungsgatan, Jönköping", cost: "21.00 kr" },
  { name: "Sjukhusgatan, Jönköping", cost: "22.00 kr" },
  { name: "Kungsgatan, Jönköping", cost: "23.00 kr" },
  { name: "Asecs Entré B, Jönköping", cost: "24.00 kr" },
  { name: "Sjukhusgatan, Jönköping", cost: "25.00 kr" },
];

const arrow = (
  <svg width="30" height="30" viewBox="0 0 24 24">
    <path
      fill="none"
      stroke="#000000"
      stroke-linecap="round"
      stroke-linejoin="round"
      stroke-width="2"
      d="m7 10l5 5l5-5"
    />
  </svg>
);

const arrowLeft = (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="20"
    height="20"
    viewBox="0 0 24 24"
  >
    <path
      fill="none"
      stroke="#000000"
      stroke-linecap="round"
      stroke-linejoin="round"
      stroke-width="2"
      d="M5 12h14m-7-7l-7 7l7 7"
    />
  </svg>
);

const arrowRight = (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="20"
    height="20"
    viewBox="0 0 24 24"
  >
    <path
      fill="none"
      stroke="#000000"
      stroke-linecap="round"
      stroke-linejoin="round"
      stroke-width="2"
      d="M5 12h14m-7-7l7 7l-7 7"
    />
  </svg>
);

//_________________________________________________________________History component_____________________________________________________________
const UserHistory = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const [historyData, setHistoryData] =
    useState<ChargingHistoryResponse | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [useTestData, setUseTestData] = useState(false);

  const getHistory = useHistory();

  const convertedTestData: ChargingHistoryResponse = {
    success: true,
    message: "Test data",
    responseObject: {
      items: testingObject.map((item, index) => ({
        location: item.name,
        totalAmount: parseFloat(item.cost.replace(" kr", "")),
        currency: "NOK",
        date: new Date(2025, 9, 14 - index).toISOString(),
        durationSec: 3600 + index * 300,
        kWh: 20 + index * 2,
        pricePerkWh: 5.5 + index * 0.1,
      })),
      pagination: {
        page: currentPage,
        limit: 5,
        total: testingObject.length,
        totalPages: Math.ceil(testingObject.length / 5),
      },
    },
    statusCode: 200,
  };

  const dataToUse = useTestData
    ? convertedTestData
    : historyData || chargingHistoryExample;

  const goToPage = async (page: number) => {
    if (
      page >= 1 &&
      page <= (dataToUse.responseObject.pagination.totalPages || 1)
    ) {
      setCurrentPage(page);
      if (!useTestData) {
        await fetchHistory(page);
      }
    }
  };

  //______________________________________________________________    Functions  _______________________________________________________________
  const fetchHistory = async (page: number = 1) => {
    setIsLoading(true);
    console.log("Fetching history for page:", page);
    try {
      const data = await getHistory();
      console.log("Fetched history data:", data);

      if (data && data.success) {
        setHistoryData(data);
        setUseTestData(false);
      } else {
        console.log("No history data found, using test data");
        setUseTestData(true);
      }
    } catch (error) {
      console.error("Error fetching history data:", error);
      setUseTestData(true);
    }
    setIsLoading(false);
  };

  //____________________________________________________________useEffect section____________________________________________________________
  useEffect(() => {
    fetchHistory(currentPage);
  }, []);
  //__________________________________________________________________________________________________________________________________________
  return (
    <Window>
      <div className="historyMotherDiv">
        <div className="stations-content">
          <h2 className="bigText2">Charging History</h2>
          {isLoading ? (
            <div className="text-center">Loading charging history...</div>
          ) : (
            dataToUse.responseObject.items.map((item, index) => (
              <div
                key={`${item.location}-${item.date}-${index}`}
                className="historyDiv bigText "
              >
                <div>{item.location}</div>
                <div>
                  <div className="d-flex flex-row justify-content-between gap-3">
                    <div>
                      {item.totalAmount.toFixed(2)} {item.currency}
                    </div>
                    <div className=""> {arrow}</div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        <div className="d-flex flex-row justify-content-center gap-5 bigText mt-3  ">
          <button
            onClick={() => goToPage(currentPage - 1)}
            disabled={currentPage === 1}
            className="btn-pagination"
          >
            <span>{arrowLeft}</span>Previous
          </button>

          {Array.from(
            {
              length: Math.min(
                dataToUse.responseObject.pagination.totalPages,
                5
              ),
            },
            (_, i) => {
              const pageNum = i + 1;
              return (
                <button
                  key={pageNum}
                  onClick={() => goToPage(pageNum)}
                  className={
                    currentPage === pageNum ? "active-page" : "btn-pagination"
                  }
                >
                  {pageNum}
                </button>
              );
            }
          )}

          <button
            onClick={() => goToPage(currentPage + 1)}
            disabled={
              currentPage === dataToUse.responseObject.pagination.totalPages
            }
            className="btn-pagination"
          >
            Next <span>{arrowRight}</span>
          </button>
        </div>
      </div>
    </Window>
  );
};

export default UserHistory;

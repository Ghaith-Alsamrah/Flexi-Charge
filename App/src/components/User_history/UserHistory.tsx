// import { useStations } from "../../globalComponents/ListOfStations/StationsContext";
import { useState } from "react";
import "./UserHistory.css";
import Window from "../Window/Window";
import { useHistory } from "../BackEnd/history";
import { useEffect } from "react";
import type { ChargingHistoryResponse } from "../BackEnd/history";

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

const convertDate = (dataString: string): string => {
  const date = new Date(dataString);

  const months = [
    "january",
    "february",
    "march",
    "april",
    "may",
    "june",
    "july",
    "august",
    "september",
    "october",
    "november",
    "december",
  ];

  const day = date.getDate();
  const month = months[date.getMonth()];
  const hours = date.getHours().toString().padStart(2, "0");
  const minutes = date.getMinutes().toString().padStart(2, "0");

  return `${day} ${month}, kl ${hours}:${minutes}`;
};

const convertSecToMin = (seconds: number): string => {
  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = seconds % 60;
  return `${minutes} min ${remainingSeconds} sec`;
};
//_________________________________________________________________History component_____________________________________________________________
const UserHistory = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const [historyData, setHistoryData] =
    useState<ChargingHistoryResponse | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [useTestData, setUseTestData] = useState(false);
  const [pages, setPages] = useState<number[]>([]);
  const [limit, setLimit] = useState<number>(0);
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null);

  const getHistory = useHistory();

  const dataToUse = historyData || null;

  const goToPage = async (page: number) => {
    if (
      page >= 1 &&
      page <= (dataToUse?.responseObject.pagination.totalPages || 1)
    ) {
      setCurrentPage(page);
      if (!useTestData) {
        await fetchHistory(page);
      }
    }
  };

  //______________________________________________________________    Pagination  _______________________________________________________________
  const calculatePagination = () => {
    if (dataToUse) {
      const totalPages = Math.ceil(
        (dataToUse.responseObject.pagination.total || 0) /
          dataToUse.responseObject.pagination.limit
      );
      const newPages = Array.from({ length: totalPages }, (_, i) => i + 1);
      setPages(newPages);
      setLimit(dataToUse.responseObject.pagination.limit);
      console.log("Pagination calculated:", pages);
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

  useEffect(() => {
    // if (historyData !== null) {
    //   historyData.responseObject.pagination.limit = 3;
    //   historyData.responseObject.pagination.totalPages = 2;
    //   const totalPages = Math.ceil(
    //     (historyData.responseObject.pagination.total || 0) /
    //       historyData.responseObject.pagination.limit
    //   );
    //   historyData.responseObject.pagination.totalPages = totalPages;
    // }
    // console.log(
    //   "Modified historyData for testing:",
    //   historyData?.responseObject.pagination
    // );
    calculatePagination();
  }, [historyData]);

  //__________________________________________________________________________________________________________________________________________
  return (
    <Window>
      <div className="historyMotherDiv">
        <div className="stations-content">
          <h2 className="bigText2">Charging History</h2>
          <div>
            {dataToUse === null && (
              <div className="text-center">
                {useTestData
                  ? "No history data found, displaying test data."
                  : "Loading history data..."}
              </div>
            )}
          </div>
          {isLoading ? (
            <div className="text-center">Loading charging history...</div>
          ) : (
            dataToUse?.responseObject.items
              .slice((currentPage - 1) * limit, currentPage * limit)
              .map((item, index) => (
                //-------------------------------------------------------------- one history item ------------------------------------------------------
                <div className="motherDivH">
                  <div
                    key={`${item.location}-${item.date}-${index}`}
                    className="historyDiv bigText  "
                  >
                    <div>{item.location}</div>
                    <div className="">
                      <div className="d-flex flex-row justify-content-between gap-3">
                        <div>
                          {item.totalAmount.toFixed(2)} {item.currency}
                        </div>
                        <div
                          className="arrowHover"
                          onClick={() =>
                            setExpandedIndex(
                              index === expandedIndex ? null : index
                            )
                          }
                        >
                          {arrow}
                        </div>
                      </div>
                    </div>
                  </div>
                  {/* start of expanding div */}
                  {expandedIndex === index && (
                    <div className="normalText3">
                      <div className="flexCenter">
                        <div className="">
                          <div>Price:</div>
                          <div>Date:</div>
                          <div>Duration:</div>
                          <div>Kwh:</div>
                          <div>kr/kWh:</div>
                        </div>
                        <div>
                          <div>
                            {item.totalAmount.toFixed(2)} {item.currency}
                          </div>
                          <div>{convertDate(item.date)}</div>
                          <div>{convertSecToMin(item.durationSec)}</div>
                          <div>{item.kWh} kWh</div>
                          <div>{item.pricePerkWh} kr/kWh</div>
                        </div>
                      </div>
                    </div>
                  )}
                  {/* end of expanding div */}
                </div>

                //here

                //-------------------------------------------------------------- end of one history item ------------------------------------------------------
              ))
          )}
        </div>

        {dataToUse && (
          <div className="d-flex flex-row justify-content-center gap-5 bigText mt-3 pb-3  ">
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
                  dataToUse?.responseObject.pagination.totalPages ?? 1,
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
                currentPage === dataToUse?.responseObject.pagination.totalPages
              }
              className="btn-pagination"
            >
              Next <span>{arrowRight}</span>
            </button>
          </div>
        )}
      </div>
    </Window>
  );
};

export default UserHistory;

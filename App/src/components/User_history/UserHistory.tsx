import { useStations } from "../../globalComponents/ListOfStations/StationsContext";
import { useState, useMemo } from "react";
import "./UserHistory.css";
import Window from "../Window/Window";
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

const UserHistory = () => {
  const { stations } = useStations();
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5; // Show 5 stations per page

  // Calculate pagination
  const totalPages = Math.ceil(stations.length / itemsPerPage);
  const paginatedStations = useMemo(() => {
    const start = (currentPage - 1) * itemsPerPage;
    return stations.slice(start, start + itemsPerPage);
  }, [stations, currentPage, itemsPerPage]);

  const goToPage = (page: number) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
    }
  };

  return (
    <Window>
      <div className="historyMotherDiv">
        <h2 className="bigText2">Charging History</h2>
        {paginatedStations.map((station) => (
          <div key={station.stationId} className="historyDiv bigText">
            <div>{station.address}</div>
            <div>
              <div className="d-flex flex-row justify-content-between gap-3">
                <div>{station.pricePerKwh} kr</div>
                <div className=""> {arrow}</div>
              </div>
            </div>
          </div>
        ))}

        {/* Pagination Controls */}
        <div className="d-flex flex-row justify-content-center gap-5 bigText mt-4">
          <button
            onClick={() => goToPage(currentPage - 1)}
            disabled={currentPage === 1}
            className="btn-pagination"
          >
            <span>{arrowLeft}</span>Previous
          </button>

          {/* Page Numbers */}
          {Array.from({ length: Math.min(totalPages, 5) }, (_, i) => {
            const pageNum = i + 1;
            return (
              <button
                key={pageNum}
                onClick={() => goToPage(pageNum)}
                className={currentPage === pageNum ? "active-page" : ""}
              >
                {pageNum}
              </button>
            );
          })}

          <button
            onClick={() => goToPage(currentPage + 1)}
            disabled={currentPage === totalPages}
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

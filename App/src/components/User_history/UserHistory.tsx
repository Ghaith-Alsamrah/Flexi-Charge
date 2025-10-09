// import { useStations } from "../../globalComponents/ListOfStations/StationsContext";
import { useState, useMemo } from "react";
import "./UserHistory.css";
import Window from "../Window/Window";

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

const UserHistory = () => {
  const objectToUse = testingObject;
  // const { stations } = useStations();
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;

  const totalPages = Math.ceil(objectToUse.length / itemsPerPage);
  const paginatedStations = useMemo(() => {
    const start = (currentPage - 1) * itemsPerPage;
    return objectToUse.slice(start, start + itemsPerPage);
  }, [objectToUse, currentPage, itemsPerPage]);

  const goToPage = (page: number) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
    }
  };

  return (
    <Window>
      <div className="historyMotherDiv">
        <div className="stations-content">
          <h2 className="bigText2">Charging History</h2>
          {paginatedStations.map((station) => (
            <div key={station.name} className="historyDiv bigText ">
              <div>{station.name}</div>
              <div>
                <div className="d-flex flex-row justify-content-between gap-3">
                  <div>{station.cost}</div>
                  <div className=""> {arrow}</div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="d-flex flex-row justify-content-center gap-5 bigText mt-3  ">
          <button
            onClick={() => goToPage(currentPage - 1)}
            disabled={currentPage === 1}
            className="btn-pagination"
          >
            <span>{arrowLeft}</span>Previous
          </button>

          {Array.from({ length: Math.min(totalPages, 5) }, (_, i) => {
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

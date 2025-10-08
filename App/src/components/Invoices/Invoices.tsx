// components/Invoices/Invoices.tsx
import "./Invoices.css";
import Window from "../Window/Window";

const invoiceData = [
  { id: 1, month: "June 2025", amount: "102,43kr" },
  { id: 2, month: "May 2025", amount: "91,31kr" },
  { id: 3, month: "April 2025", amount: "114,49kr" },
  { id: 4, month: "Mars 2025", amount: "43,11kr" },
];

const Invoices = () => {
  return (
    <div>
      <div className="top-bar" id="top-bar-change">
        <div className="top-bar-item-change-password">Profile</div>
        <div className="top-bar-item-change-password active">Invoices</div>
        <div className="top-bar-item-change-password">Charging History</div>
      </div>

      <Window>
        <div className="invoices-container">
          <h2 className="invoices-title">Invoices</h2>

          <div className="invoice-list">
            {invoiceData.map((invoice) => (
              <div key={invoice.id} className="invoice-item">
                <div className="invoice-month">{invoice.month}</div>
                <div className="invoice-amount">{invoice.amount}</div>
                <button className="invoice-button">Show Invoice</button>
              </div>
            ))}
          </div>
        </div>
      </Window>
    </div>
  );
};

export default Invoices;

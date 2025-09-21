
import "./index.css";

const MatrixCardComponent = ({ report }) => {
  
  if (!report) return null;

  return (
    <div className="metrics-cards-container">
      <div className="card total-orders">
        <h3>Total Orders</h3>
        <p>{report.totalOrders ?? 0}</p>
      </div>

      <div className="card total-revenue">
        <h3>Total Revenue</h3>
        <p>₹ {report.totalRevenue?.toLocaleString() ?? 0}</p>
      </div>

      <div className="card avg-order-value">
        <h3>Average Order Value</h3>
        <p>₹ {report.avgOrderValue?.toFixed(2) ?? 0}</p>
      </div>
    </div>
  );
};

export default MatrixCardComponent;

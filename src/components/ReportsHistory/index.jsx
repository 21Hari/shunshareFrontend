import "./index.css";

const ReportsHistory = ({ reports = [], setReport }) => {

    const reportList = Array.isArray(reports) ? reports : [];

    return (
        <div className="history-container">
            <h3>Reports History</h3>
            <table>
                <thead>
                    <tr>
                        <th>Report Date</th>
                        <th>Start - End</th>
                        <th>Orders</th>
                        <th>Revenue</th>
                        <th>Action</th>
                    </tr>
                </thead>
                <tbody>
                    {reportList.length > 0 ? (
                        reportList.map(r => (
                            <tr key={r.id}>
                                <td>{new Date(r.createdAt).toLocaleDateString()}</td>
                                <td>{r.startDate} - {r.endDate}</td>
                                <td>{r.totalOrders}</td>
                                <td>₹ {r.totalRevenue.toLocaleString()}</td>
                                <td>
                                    <button onClick={() => setReport(r)}>View</button>
                                </td>
                            </tr>
                        ))
                    ) : (
                        <tr>
                            <td colSpan="5" style={{ textAlign: "center" }}>
                                No reports available
                            </td>
                        </tr>
                    )}
                </tbody>
            </table>
        </div>
    );
};

export default ReportsHistory;

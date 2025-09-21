import "./index.css";

const TopCustomersTable = ({ topCustomers = [] }) => {
    
    const customers = Array.isArray(topCustomers) ? topCustomers : [];

    return (
        <div className="table-container">
            <h3>Top Customers</h3>
            <table>
                <thead>
                    <tr>
                        <th>Customer Name</th>
                        <th>Total Spend</th>
                    </tr>
                </thead>
                <tbody>
                    {customers.length > 0 ? (
                        customers.map((c, index) => (
                            <tr key={index}>
                                <td>{c.name}</td>
                                <td>₹ {c.spend.toLocaleString()}</td>
                            </tr>
                        ))
                    ) : (
                        <tr>
                            <td colSpan="2" style={{ textAlign: "center" }}>
                                No customer orders in this period
                            </td>
                        </tr>
                    )}
                </tbody>
            </table>
        </div>
    );
};

export default TopCustomersTable;

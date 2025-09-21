import "./index.css";

const TopProductsTable = ({ topProducts = [] }) => {

    const products = Array.isArray(topProducts) ? topProducts : [];

    return (
        <div className="table-container">
            <h3>Top Products</h3>
            <table>
                <thead>
                    <tr>
                        <th>Product Name</th>
                        <th>Quantity Sold</th>
                    </tr>
                </thead>
                <tbody>
                    {products.length > 0 ? (
                        products.map((p, index) => (
                            <tr key={index}>
                                <td>{p.name}</td>
                                <td>{p.count}</td>
                            </tr>
                        ))
                    ) : (
                        <tr>
                            <td colSpan="2" style={{ textAlign: "center" }}>
                                No products sold in this period
                            </td>
                        </tr>
                    )}
                </tbody>
            </table>
        </div>
    );
};

export default TopProductsTable;

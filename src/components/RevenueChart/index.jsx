import { useEffect, useState } from "react";
import { Line } from "react-chartjs-2";
import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    Title,
    Tooltip,
    Legend,
} from "chart.js";
import "./index.css";

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend);

const RevenueChart = ({ report }) => {
    const [chartData, setChartData] = useState({
        labels: [],
        datasets: [],
    });

    useEffect(() => {

        const topProducts = Array.isArray(report?.topProducts) ? report.topProducts : [];

        const labels = topProducts.map(p => p.name);
        const data = topProducts.map(p => p.count);

        setChartData({
            labels,
            datasets: [
                {
                    label: "Quantity Sold",
                    data,
                    fill: false,
                    borderColor: "#2563eb",
                    backgroundColor: "#2563eb",
                    tension: 0.3,
                },
            ],
        });
    }, [report]);




    if (!report || chartData.labels.length === 0) {
        return <p>No data available for Revenue Trend</p>;
    }

    return (
        <div className="chart-container">
            <h3>Revenue Trend</h3>
            <Line
                data={chartData}
                options={{
                    responsive: true,
                    plugins: { legend: { position: "top" } },
                }}
            />
        </div>
    );
};

export default RevenueChart;

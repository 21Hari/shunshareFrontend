import { useState, useEffect } from "react";
import DatePickerComponent from "../DatePickerComponent";
import MatrixCardComponent from "../MatrixCardComponent";
import TopProductsTable from "../TopProductsTable";
import TopCustomersTable from "../TopCustomersTable";
import RevenueChart from "../RevenueChart";
import ReportsHistory from "../ReportsHistory";
import "./index.css";

const DashboardPage = () => {
    const [report, setReport] = useState(null);
    const [reportsHistory, setReportsHistory] = useState([]);

    useEffect(() => {
        fetchReportsHistory();
    }, []);

    const fetchReportsHistory = async () => {
        try {
            const res = await fetch("https://shunsharebackend-production.up.railway.app/reports", {
                method: "GET",
            });
            const data = await res.json();
            setReportsHistory(data);
        } catch (err) {
            console.error("Error fetching reports history:", err);
        }
    };

    const generateReport = async (startDate, endDate) => {
        try {
            const res = await fetch("https://shunsharebackend-production.up.railway.app/reports", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ startDate, endDate }),
            });

            const data = await res.json();
            setReport(data);

           
            fetchReportsHistory();
        } catch (err) {
            console.error("Error generating report:", err);
        }
    };

    return (
        <div className="dashboard-container">
            <DatePickerComponent generateReport={generateReport} />
            {report && <MatrixCardComponent report={report} />}
            <div className="tables-charts-grid">
                {report && <TopProductsTable topProducts={report.topProducts} />}
                {report && <TopCustomersTable topCustomers={report.topCustomers} />}
            </div>
            {report && <RevenueChart report={report} />}
            <ReportsHistory reports={reportsHistory} setReport={setReport} />
        </div>
    );
};

export default DashboardPage;

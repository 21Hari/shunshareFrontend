import React, { useState } from "react";
import "./index.css";

const DatePickerComponent = ({ generateReport }) => {
    const [startDate, setStartDate] = useState("");
    const [endDate, setEndDate] = useState("");

    const handleGenerate = () => {
        if (!startDate || !endDate) {
            alert("Please select both start and end dates.");
            return;
        }
        generateReport(startDate, endDate);
    };

    return (
        <div className="date-picker-container">
            <input
                type="date"
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
            />
            <input
                type="date"
                value={endDate}
                onChange={(e) => setEndDate(e.target.value)}
            />
            <button onClick={handleGenerate}>Generate Report</button>
        </div>
    );
};

export default DatePickerComponent;

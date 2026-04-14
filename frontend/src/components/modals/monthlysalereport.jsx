import { useState } from "react"
import MonthlyReport from "./monthlyreport"
import ProfComMonthly from "./profcommonthly"
import PubRemitMonthly from "./pubremitmonthly"
export default function MonthlySaleReport() {
    const [month, setMonth] = useState("March");
    const [year, setYear] = useState("2026");
    const months = [
        "January","February","March","April","May","June",
        "July","August","September","October","November","December"
    ];
    const years = ["2024", "2025", "2026", "2027"];
    return(
        <>
        <div className="flex items-center gap-4 text-sm bg-gray-100 p-3 rounded-md w-fit">
          {/* Label */}
          <span className="text-gray-700 font-medium">Month:</span>

          {/* Month Dropdown */}
          <select
            value={month}
            onChange={(e) => setMonth(e.target.value)}
            className="bg-transparent border-none focus:outline-none cursor-pointer"
          >
            {months.map((m) => (
              <option key={m}>{m}</option>
            ))}
          </select>

          {/* Year Dropdown */}
          <select
            value={year}
            onChange={(e) => setYear(e.target.value)}
            className="bg-transparent border-none focus:outline-none cursor-pointer"
          >
            {years.map((y) => (
              <option key={y}>{y}</option>
            ))}
          </select>

          {/* View Button */}
          <button
            onClick={() => console.log(month, year)}
            className="text-green-600 font-medium hover:underline"
          >
            View
          </button>
        </div>
        <p className="font-light mb-5">Showing results for: <span className="font-bold">{month} {year}</span></p>
        <div className="grid grid-cols-4 gap-4 mb-5">
            <div className="bg-green-900 text-white text-center p-2 rounded shadow-md">
                <p className="font-light">Total Sales</p>
                <p className="font-bold text-2xl">$150.00</p>
            </div>
            <div className="bg-green-900 text-white text-center p-2 rounded shadow-md">
                <p className="font-light">Books Sold</p>
                <p className="font-bold text-2xl">25</p>
            </div>
            <div className="bg-green-900 text-white text-center p-2 rounded shadow-md">
                <p className="font-light">Prof. Comm.</p>
                <p className="font-bold text-2xl">$150.00</p>
            </div>
            <div className="bg-green-900 text-white text-center p-2 rounded shadow-md">
                <p className="font-light">School Comm.</p>
                <p className="font-bold text-2xl">$150.00</p>
            </div>
        </div>
        <div className="mt-5">
            <MonthlyReport />
            <ProfComMonthly />
            <PubRemitMonthly />
        </div>
        </>
    )
}
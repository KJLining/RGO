import SemDaily from "./semdaily"
import ProfSem from "./profsem";
import PubSem from "./pubsem";
import { useState } from "react"
export default function SemReport() {
    const [sem, setSem] = useState("2nd Semester");
    const [year, setYear] = useState("2026");
    const semesters = ["1st Semester", "2nd Semester", "Summer"];
    const years = ["2024-2025", "2025-2026", "2026-2027", "2027-2028"];
    return(
        <>
        <div className="flex items-center gap-4 text-sm bg-gray-100 p-3 rounded-md w-fit">
          {/* Label */}
          <span className="text-gray-700 font-medium">Semester:</span>

          {/* Semester Dropdown */}
          <select
            value={sem}
            onChange={(e) => setSem(e.target.value)}
            className="bg-transparent border-none focus:outline-none cursor-pointer"
          >
            {semesters.map((s) => (
              <option key={s}>{s}</option>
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
            onClick={() => console.log(sem, year)}
            className="text-green-600 font-medium hover:underline"
          >
            View
          </button>
        </div>
        <p className="font-light">Showing results for: <span className="font-bold">{sem} {year}</span></p>
        <div className="grid grid-cols-4 gap-4 mt-5">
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
        <SemDaily />
        <ProfSem />
        <PubSem />
        </>
    )
}
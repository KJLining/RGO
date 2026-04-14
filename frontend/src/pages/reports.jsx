import { useState } from "react";
import DailySaleReport from "../components/modals/dailysalereport";
import MonthlySaleReport from "../components/modals/monthlysalereport";
import SemReport from "../components/modals/semreport";
export default function Reports(){
    const [active, setActive] = useState("daily");
    return(
        <>
        <h1 className="text-3xl text-white text-shadow-black text-shadow-sm font-bold text-center mb-4">Reports</h1>
    <div className="p-4">
      {/* Tabs */}
      <div className="flex gap-2 border-b-2 mb-6">
        <button
          onClick={() => setActive("daily")}
          className={`px-4 py-2 transition ${
            active === "daily"
              ? "border-b-2 border-green-800 text-green-900 font-semibold"
              : "text-gray-500 hover:text-green-500"
          }`}
        >
          Daily
        </button>

        <button
          onClick={() => setActive("monthly")}
          className={`px-4 py-2 transition ${
            active === "monthly"
              ? "border-b-2 border-green-800 text-green-900 font-semibold"
              : "text-gray-500 hover:text-green-500"
          }`}
        >
          Monthly
        </button>

        <button
          onClick={() => setActive("semester")}
          className={`px-4 py-2 transition ${
            active === "semester"
              ? "border-b-2 border-green-800 text-green-900 font-semibold"
              : "text-gray-500 hover:text-green-500"
          }`}
        >
          Per Semester
        </button>
      </div>

      {/* Content (placeholder only) */}
      <div className="bg-gray-100 p-4 rounded-lg">
        {active === "daily" && <DailySaleReport />}
        {active === "monthly" && <MonthlySaleReport />}
        {active === "semester" && <SemReport />}
      </div>
    </div>
        </>
    )
}
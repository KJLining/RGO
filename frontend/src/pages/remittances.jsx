import { useState } from "react"
import DailySaleReport from "../components/modals/dailysalereport"
import MonthlySaleReport from "../components/modals/monthlysalereport"
import SemReport from "../components/modals/semreport"
import RemittanceFilter from "../components/buttons/remittancefilter"
export default function Remittances() {
    const [active, setActive] = useState("daily")
    return(
        <>
        <RemittanceFilter />
        <div className="grid grid-cols-3 gap-4 mt-4 text-center">
            <div className="bg-green-800 text-white rounded shadow-md p-4">
                <p className="font-light">Unpaid - Professors</p>
                <p className="text-2xl font-bold">₱ 50,000</p>
            </div>
            <div className="bg-green-800 text-white rounded shadow-md p-4">
                <p className="font-light">Unpaid - Publishers</p>
                <p className="text-2xl font-bold">₱ 50,000</p>
            </div>
            <div className="bg-green-800 text-white rounded shadow-md p-4">
                <p className="font-light">School Commission Earned</p>
                <p className="text-2xl font-bold">₱ 50,000</p>
            </div>
        </div>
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
import ProfCom from "../modals/profcom"
import DailyReport from "./dailyreport"
import PubRemitDaily from "./pubremitdaily"
import { useState } from "react"

export default function DailySaleReport(){
    const [date, setDate] = useState("");
    return(
        <>
        <div className="flex items-center gap-3 text-sm mb-5">
          {/* Label */}
          <span className="text-gray-700 font-medium">
            Select date:
          </span>

          {/* Date Input */}
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="border border-gray-300 rounded-md px-2 py-1 text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-400"
          />

          {/* View Button */}
          <button
            onClick={() => console.log(date)}
            className="text-green-600 hover:underline font-medium"
          >
            View
        </button>
        </div>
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
        <p className="font-light flex flex-col">Showing results for: <span className="font-bold text-2xl">{date}</span></p>
        <DailyReport />
        <ProfCom />
        <PubRemitDaily />
        </>
    )
}
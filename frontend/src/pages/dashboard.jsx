import DashboardCards from "../components/cards/dashboardcards"
import GraphImage from "../components/images/graph.png"
import SalesByProf from "../components/tables/SalesByProf"
import LowStocks from "../components/tables/LowStocks"
import RecentSales from "../components/tables/RecentSales"

export default function Dashboard() {
return(
    <>
    <div className="flex flex-row gap-5">
        <DashboardCards />
    </div>
    <div className="flex flex-row justify-evenly mt-10">
        <div className="flex flex-col text-white text-center">
            <span className="text-2xl font-semibold mb-3">Sales Trends</span>
            <img src={GraphImage} alt="Graph" className="w-xs h-auto rounded-2xl" />
        </div>
        <SalesByProf />
        <LowStocks />
    </div>
    <RecentSales />
    </>
)
}
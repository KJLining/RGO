import { Link } from "react-router-dom"
export default function Sidebar() {
    return(
        <>
        <div className="bg-green-700 text-white w-50 p-4 flex-col fixed top-16 left-0 h-[calc(100vh-4rem)] text-center">
            <Link to="/dashboard" className="block py-2 px-4 hover:bg-green-600 rounded">Dashboard</Link>
            <Link to="/teacherslist" className="block py-2 px-4 hover:bg-green-600 rounded">Professors List</Link>
            <Link to="/inventory" className="block py-2 px-4 hover:bg-green-600 rounded">Inventory</Link>
            <Link to="/dailysales" className="block py-2 px-4 hover:bg-green-600 rounded">Buy Book</Link>
            <Link to="/reports" className="block py-2 px-4 hover:bg-green-600 rounded">Reports</Link>
            <Link to="/remittances" className="block py-2 px-4 hover:bg-green-600 rounded">Remittances</Link>
            <Link to="/" className="block py-2 px-4 hover:bg-green-600 rounded">Exit</Link>
        </div>
        </>
    )
}
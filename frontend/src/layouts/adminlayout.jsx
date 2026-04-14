import Navbar from '../components/nav/navbar';
import Sidebar from '../components/nav/sidebar';
import { Outlet } from "react-router-dom";
export default function AdminLayout() {
    return(
    <div>
        <Navbar />
        <Sidebar />
        <div className='ml-52 p-4 h-screen mt-16'>
        <Outlet />
        </div>
    </div>
    )
}
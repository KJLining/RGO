import { Link } from "react-router-dom"
import {BookUp2, Printer, UserRound, WalletCards, BanknoteArrowDown} from "lucide-react"

import Navbar from "../components/nav/navbar"
export default function LandingPage(){
    return(
        <>
        <Navbar />
<div className="mt-20">
    <h1 className="font-bold text-white text-center text-4xl mt-32">
        Hello Admin!
    </h1>
    <div className="flex justify-center mt-10">
        <div className="flex-col space-y-10">
        <Link 
            to="/dashboard" 
            className="bg-green-800 text-white px-10 py-4 rounded-xl font-semibold hover:bg-green-700 transition flex flex-row gap-3 w-md text-2xl items-center shadow-md"
        >
            <BookUp2 />
            Book Selling
        </Link>
        <Link 
            to="/dashboard" 
            className="bg-green-800 text-white px-10 py-4 rounded-xl font-semibold hover:bg-green-700 transition flex flex-row gap-3 w-md text-2xl items-center shadow-md"
        >
            <Printer />
            Printing Services
        </Link>
        <Link 
            to="/dashboard" 
            className="bg-green-800 text-white px-10 py-4 rounded-xl font-semibold hover:bg-green-700 transition flex flex-row gap-3 w-md text-2xl items-center shadow-md"
        >
            <UserRound />
            Concessionaires
        </Link>
        <Link 
            to="/dashboard" 
            className="bg-green-800 text-white px-10 py-4 rounded-xl font-semibold hover:bg-green-700 transition flex flex-row gap-3 w-md text-2xl items-center shadow-md"
        >
            <WalletCards />
            Rentals
        </Link>
        <Link 
            to="/dashboard" 
            className="bg-green-800 text-white px-10 py-4 rounded-xl font-semibold hover:bg-green-700 transition flex flex-row gap-3 w-md text-2xl items-center shadow-md"
        >
            <BanknoteArrowDown />
            Department IGP
        </Link>
        </div>
    </div>
</div>
        </>
    )
}
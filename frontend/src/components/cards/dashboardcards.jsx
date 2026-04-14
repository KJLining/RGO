import { useState } from "react"
import Modal from "../modals/modal"
export default function DashboardCards() {
    const [isTodaySaleOpen, setIsTodaySaleOpen] = useState(false);
    const [isMonthlySaleOpen, setIsMonthlySaleOpen] = useState(false);
    const [isOnHandOpen, setIsOnHandOpen] = useState(false);
    const [isTopSellingOpen, setIsTopSellingOpen] = useState(false);
    return(
    <>
        <button 
        className="w-xs bg-green-800 rounded-lg shadow-md p-2 text-center hover:bg-green-900"
        onClick={() => {setIsTodaySaleOpen(true);}}>
            <h3 className=" font-normal mb-2 text-white">Today's Sales</h3>
            <p className="text-white mb-2 font-extrabold">$1,234</p>
            <p className="font-medium text-white">25 books</p>
            <p className="font-light text-white">+12% from yesterday</p>
        </button>

        <Modal isOpen={isTodaySaleOpen} onClose={() => setIsTodaySaleOpen(false)}>
            <h2 className="font-bold text-3xl text-center">Today's Sales</h2>
            <table className="bg-white border border-black text-center justify-center w-full mt-5">
                <thead>
                    <tr className="bg-green-800 text-white">
                        <th className="border-black border px-2">Book Title</th>
                        <th className="border-black border px-2">Quantity Sold</th>
                        <th className="border-black border px-2">Total Amount</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td className="border-black border px-2">Science Technology and Society</td>
                        <td className="border-black border px-2">3</td>
                        <td className="border-black border px-2">1230</td>
                    </tr>
                    <tr>
                        <td className="border-black border px-2">Understanding the Self</td>
                        <td className="border-black border px-2">3</td>
                        <td className="border-black border px-2">1230</td>
                    </tr>
                    <tr>
                        <td className="border-black border px-2">Rizal Life and Works</td>
                        <td className="border-black border px-2">3</td>
                        <td className="border-black border px-2">1230</td>
                    </tr>
                </tbody>
            </table>
        </Modal>

        <button 
        className="w-xs bg-green-800 rounded-lg shadow-md p-2 text-center"
        onClick={()=> {setIsMonthlySaleOpen(true);}}>
            <h3 className=" font-normal mb-2 text-white">Monthly Sales</h3>
            <p className="text-white mb-2 font-extrabold">$1,234</p>
            <p className="font-medium text-white">25 books</p>
            <p className="font-light text-white">+12% from yesterday</p>
        </button>
        <Modal isOpen={isMonthlySaleOpen} onClose={() => setIsMonthlySaleOpen(false)}>
            <h2 className="font-bold text-3xl text-center">Monthly Sales</h2>
            <p className="italic font-light text-center">for the month of <span className="italic font-medium">March 2026</span></p>
            <table className="bg-white border border-black text-center justify-center w-full mt-5">
                <thead>
                    <tr className="bg-green-800 text-white">
                        <th className="border-black border px-2">Book Title</th>
                        <th className="border-black border px-2">Quantity Sold</th>
                        <th className="border-black border px-2">Total Amount</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td className="border-black border px-2">Science Technology and Society</td>
                        <td className="border-black border px-2">3</td>
                        <td className="border-black border px-2">1230</td>
                    </tr>
                    <tr>
                        <td className="border-black border px-2">Understanding the Self</td>
                        <td className="border-black border px-2">3</td>
                        <td className="border-black border px-2">1230</td>
                    </tr>
                    <tr>
                        <td className="border-black border px-2">Rizal Life and Works</td>
                        <td className="border-black border px-2">3</td>
                        <td className="border-black border px-2">1230</td>
                    </tr>
                </tbody>
            </table>
        </Modal>

        <button 
        className="w-xs bg-green-800 rounded-lg shadow-md p-2 text-center"
        onClick={()=>{setIsOnHandOpen(true);}}>
            <h3 className=" font-normal mb-2 text-white">On Hand</h3>
            <p className="text-white mb-2 font-extrabold">150</p>
            <p className="font-medium text-white">books</p>
        </button>
        <Modal isOpen={isOnHandOpen} onClose={() => setIsOnHandOpen(false)}>
            <h2 className="font-bold text-3xl text-center">On Hand</h2>
            <p className="italic font-light text-center">for the month of <span className="italic font-medium">March 2026</span></p>
            <table className="bg-white border border-black text-center justify-center w-full mt-5">
                <thead>
                    <tr className="bg-green-800 text-white">
                        <th className="border-black border px-2">Book Title</th>
                        <th className="border-black border px-2">Quantity</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td className="border-black border px-2">Science Technology and Society</td>
                        <td className="border-black border px-2">50</td>
                    </tr>
                    <tr>
                        <td className="border-black border px-2">Understanding the Self</td>
                        <td className="border-black border px-2">50</td>
                    </tr>
                    <tr>
                        <td className="border-black border px-2">Rizal Life and Works</td>
                        <td className="border-black border px-2">50</td>
                    </tr>
                </tbody>
            </table>
        </Modal>

        <button 
        className="w-xs bg-green-800 rounded-lg shadow-md p-2 text-center"
        onClick={()=>{setIsTopSellingOpen(true);}}>
            <h3 className=" font-normal mb-2 text-white">Top Selling</h3>
            <p className="text-white mb-2 font-extrabold">STS</p>
            <p className="font-medium text-white">450 books</p>
        </button>
        <Modal isOpen={isTopSellingOpen} onClose={() => setIsTopSellingOpen(false)}>
            <h2 className="font-bold text-3xl text-center">Top Selling Books</h2>
            <table className="bg-white border border-black text-center justify-center w-full mt-5">
                <thead>
                    <tr className="bg-green-800 text-white">
                        <th className="border-black border px-2">Book Title</th>
                        <th className="border-black border px-2">Quantity</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td className="border-black border px-2">Science Technology and Society</td>
                        <td className="border-black border px-2">50</td>
                    </tr>
                    <tr>
                        <td className="border-black border px-2">Understanding the Self</td>
                        <td className="border-black border px-2">50</td>
                    </tr>
                    <tr>
                        <td className="border-black border px-2">Rizal Life and Works</td>
                        <td className="border-black border px-2">50</td>
                    </tr>
                </tbody>
            </table>
        </Modal>
    </>
    )
}
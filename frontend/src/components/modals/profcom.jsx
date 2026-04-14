import {Printer } from "lucide-react"
export default function ProfCom() {
    return(
        <>
        <div className="border-b-2 border-gray-500">
        <div className="flex justify-between mb-5 mt-5">
        <h1 className="text-xl">Professor Commission</h1>
        <button className="text-white bg-green-800 hover:bg-green-900 rounded inline-flex px-2 py-1 gap-2">
        <Printer />
        Export
        </button>
        </div>
        <table className="text-center border border-black w-full bg-white table mb-20">
            <thead>
                <tr className="bg-green-900">
                    <th className="border border-black text-white">Professor Name</th>
                    <th className="border border-black text-white">Book Sold</th>
                    <th className="border border-black text-white">Commission</th>
                </tr>
            </thead>
            <tbody>
                <tr>
                    <td className="border border-black">Dr. Smith</td>
                    <td className="border border-black">100</td>
                    <td className="border border-black">$1,500.00</td>
                </tr>
                <tr>
                    <td className="border border-black">Dr. Smith</td>
                    <td className="border border-black">100</td>
                    <td className="border border-black">$1,500.00</td>
                </tr>
                <tr>
                    <td className="border border-black">Dr. Smith</td>
                    <td className="border border-black">100</td>
                    <td className="border border-black">$1,500.00</td>
                </tr>
            </tbody>
            <tfoot>
                <tr className="bg-green-900">
                    <td className="border border-black text-white" colSpan={2}>Total</td>
                    <td className="border border-black text-white">$4,500.00</td>
                </tr>
            </tfoot>
        </table>
        </div>
        </>
    )
}
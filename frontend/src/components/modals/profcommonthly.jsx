import { Printer } from "lucide-react";
export default function ProfComMonthly() {
    return(
        <>
        <div className="border-b-2 border-gray-500">
            <div className="flex justify-between mb-5 mt-5">
            <h1 className="text-xl">Prof Comm</h1>
            <button className="text-white bg-green-800 hover:bg-green-900 rounded inline-flex px-2 py-1 gap-2">
                <Printer />
                Export
            </button>
        </div>
        <table className="text-center border border-black w-full bg-white table mb-10">
            <thead>
                <tr className="bg-green-900">
                    <th className="border border-black text-white">Professor Name</th>
                    <th className="border border-black text-white">Book Prescribed</th>
                    <th className="border border-black text-white">Total Copies Sold</th>
                    <th className="border border-black text-white">Commission</th>
                </tr>
            </thead>
            <tbody>
                <tr>
                    <td className="border border-black">Dr. Smith</td>
                    <td className="border border-black">Science Technology and Society</td>
                    <td className="border border-black">25</td>
                    <td className="border border-black">$625.00</td>
                </tr>
                <tr>
                    <td className="border border-black">Dr. Smith</td>
                    <td className="border border-black">Science Technology and Society</td>
                    <td className="border border-black">25</td>
                    <td className="border border-black">$625.00</td>
                </tr>
                <tr>
                    <td className="border border-black">Dr. Smith</td>
                    <td className="border border-black">Science Technology and Society</td>
                    <td className="border border-black">25</td>
                    <td className="border border-black">$625.00</td>
                </tr>
            </tbody>
            <tfoot>
                <tr className="bg-green-900">
                    <td className="border border-black text-white" colSpan={3}>Total</td>
                    <td className="border border-black text-white">$4,500.00</td>
                </tr>
            </tfoot>
        </table>
        </div>
        </>
    )
}
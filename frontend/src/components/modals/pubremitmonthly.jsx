import { Printer } from "lucide-react";
export default function PubRemitMonthly() {
    return(
        <>
        <div className="flex justify-between mb-5 mt-5">
            <h1 className="text-xl">Publisher Commission</h1>
            <button className="text-white bg-green-800 hover:bg-green-900 rounded inline-flex px-2 py-1 gap-2">
                <Printer />
                Export
            </button>
        </div>
        <table className="border border-black w-full bg-white table mb-20">
            <thead>
                <tr className="bg-green-900 text-white">
                    <th className="border border-black">Publisher Name</th>
                    <th className="border border-black">Books Supplied</th>
                    <th className ="border border-black">Books Sold</th>
                    <th className="border border-black">Amount to Remit</th>
                </tr>
            </thead>
            <tbody>
                <tr>
                    <td className="border border-black">ABC Publishing</td>
                    <td className="border border-black">Science Technology and Society</td>
                    <td className="border border-black">200</td>
                    <td className="border border-black">$3,000.00</td>
                </tr>
                <tr>
                    <td className="border border-black">XYZ Books</td>
                    <td className="border border-black">Science Technology and Society</td>
                    <td className="border border-black">150</td>
                    <td className="border border-black">$2,250.00</td>
                </tr>
                <tr>
                    <td className="border border-black">PQR Publications</td>
                    <td className="border border-black">Science Technology and Society</td>
                    <td className="border border-black">100</td>
                    <td className="border border-black">$1,500.00</td>
                </tr>
            </tbody>
            <tfoot>
                <tr className="bg-green-900 text-white">
                    <td className="border border-black" colSpan={2}>Total</td>
                    <td className="border border-black">40</td>
                    <td className="border border-black">$6,750.00</td>
                </tr>
            </tfoot>
        </table>
        </>
    )
}
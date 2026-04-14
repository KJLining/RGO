import { Printer } from "lucide-react";
export default function MonthlyReport() {
    return(
        <>
        <div className="border-b-2 border-gray-500">
            <div className="flex justify-between mb-5 mt-5">
                <h1 className="text-xl">Sales Log</h1>
                <button className="text-white bg-green-800 hover:bg-green-900 rounded inline-flex px-2 py-1 gap-2">
                    <Printer />
                    Export
                </button>
            </div>
        <table className="text-center border border-black w-full bg-white table mt-5 mb-10">
            <thead>
                <tr className="bg-green-900 text-white">
                 <th className="border border-black">#</th>
                 <th className="border border-black">Book Title</th>
                 <th className="border border-black">Publisher</th>
                 <th className="border border-black">Professor/s</th>
                 <th className="border border-black">Copies Sold</th>
                 <th className="border border-black">Price</th>
                 <th className="border border-black">Total Revenue</th>
                 <th className="border border-black">School Comm.</th>
                 <th className="border border-black">Prof Comm.</th>
                 <th className="border border-black">Pub. Remittance</th>
                </tr>
            </thead>
            <tbody>
                <tr>
                    <td className="border border-black">1</td>
                    <td className="border border-black">Science Technology and Society</td>
                    <td className="border border-black">Pearson</td>
                    <td className="border border-black">Dr. Smith</td>
                    <td className="border border-black">25</td>
                    <td className="border border-black">$50.00</td>
                    <td className="border border-black">$1250.00</td>
                    <td className="border border-black">$250.00</td>
                    <td className="border border-black">$625.00</td>
                    <td className="border border-black">$375.00</td>
                </tr>
                <tr>
                    <td className="border border-black">1</td>
                    <td className="border border-black">Science Technology and Society</td>
                    <td className="border border-black">Pearson</td>
                    <td className="border border-black">Dr. Smith</td>
                    <td className="border border-black">25</td>
                    <td className="border border-black">$50.00</td>
                    <td className="border border-black">$1250.00</td>
                    <td className="border border-black">$250.00</td>
                    <td className="border border-black">$625.00</td>
                    <td className="border border-black">$375.00</td>
                </tr>
                <tr>
                    <td className="border border-black">1</td>
                    <td className="border border-black">Science Technology and Society</td>
                    <td className="border border-black">Pearson</td>
                    <td className="border border-black">Dr. Smith</td>
                    <td className="border border-black">25</td>
                    <td className="border border-black">$50.00</td>
                    <td className="border border-black">$1250.00</td>
                    <td className="border border-black">$250.00</td>
                    <td className="border border-black">$625.00</td>
                    <td className="border border-black">$375.00</td>
                </tr>
            </tbody>
            <tfoot>
                <tr className="bg-green-900 text-white">
                    <td className="border border-black" colSpan={6}>Total</td>
                    <td className="border border-black">$150.00</td>
                    <td className="border border-black">$30.00</td>
                    <td className="border border-black">$75.00</td>
                    <td className="border border-black">$45.00</td>
                </tr>
            </tfoot>
        </table>    
        </div>  
        </>
    )
}
export default function SummaryTable(){
    return(
        <table className="w-full h-auto bg-white border-black border shadow-md text-center">
            <thead>
                <tr className="bg-green-900 border-black border">
                    <th colSpan={"3"} className="py-2 text-xl text-white">Summary</th>
                </tr>
                <tr className="bg-green-800">
                    <th className="border border-black py-2 text-white">Total Stock</th>
                    <th className="border border-black py-2 text-white">Total Sold</th>
                    <th className="border border-black py-2 text-white">Profit</th>
                </tr>
            </thead>
            <tbody>
                <tr>
                    <td className="border border-black py-2 font-bold bg-gray-300">500</td>
                    <td className="border border-black py-2 font-bold bg-gray-300">25</td>
                    <td className="border border-black py-2 font-bold bg-gray-300">$1234</td>
                </tr>
            </tbody>
        </table>
    )
}
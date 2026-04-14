export default function SalesByProf() {
    return(
        <>
        <table className="w-sm h-auto bg-white border-black border shadow-md text-center">
            <thead>
                <tr className="bg-green-900 border-black border">
                    <th colSpan={"3"} className="text-white">Sales by Prof</th>
                </tr>
                <tr className="bg-green-800">
                    <th className="border border-black text-white">Prof Name</th>
                    <th className="border border-black text-white">No. of Books</th>
                    <th className="border border-black text-white">Total Sales</th>
                </tr>
            </thead>
            <tbody>
                <tr className="">
                    <td className="border border-black">Mr. Cerillo</td>
                    <td className="border border-black">25</td>
                    <td className="border border-black">$1234</td>
                </tr>
                <tr className="bg-green-50">
                    <td className="border border-black">Ms. Viado</td>
                    <td className="border border-black">25</td>
                    <td className="border border-black">$1234</td>
                </tr>
                <tr>
                    <td className="border border-black">Ms. Viado</td>
                    <td className="border border-black">25</td>
                    <td className="border border-black">$1234</td>
                </tr>
            </tbody>
        </table>
        </>
    )
}
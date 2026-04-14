export default function LowStocks() {
    return(
        <>
        <table className="bg-white border border-black shadow-md w-sm h-auto text-center">
            <thead>
                <tr className="bg-green-900 border border-black">
                    <th colSpan={"2"} className="text-white">Low Stocks</th>
                </tr>
                <tr className="bg-green-800">
                    <th className="border border-black text-white">Title</th>
                    <th className="border border-black text-white">On Hand</th>
                </tr>
            </thead>
            <tbody>
                <tr>
                    <td className="border border-black">Science Technology and Society</td>
                    <td className="border border-black">5</td>
                </tr>
                <tr className="bg-green-50">
                    <td className="border border-black">Gender and Society</td>
                    <td className="border border-black">3</td>
                </tr>
                <tr>
                    <td className="border border-black">Mathematics in the Modern World</td>
                    <td className="border border-black">2</td>
                </tr>
            </tbody>
        </table>
        </>
    )
}
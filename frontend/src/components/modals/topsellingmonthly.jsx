export default function TopSellingMonthly() {
    return(
        <>
        <h1 className="text-xl mt-5">Top Selling Books</h1>
        <table className="text-center border border-black w-full bg-white table">
            <thead>
                <tr className="bg-green-900">
                    <th className="text-white border border-black">Book Title</th>
                    <th className="text-white border border-black">Publisher</th>
                    <th className="text-white border border-black">Professor</th>
                    <th className="text-white border border-black">Copies Sold</th>
                    <th className="text-white border border-black">Total Revenue</th>
                </tr>
            </thead>
            <tbody>
                <tr>
                    <td className="border border-black">Science Technology and Society</td>
                    <td className="border border-black">Pearson</td>
                    <td className="border border-black">Dr. Smith</td>
                    <td className="border border-black">100</td>
                    <td className="border border-black">$5,000.00</td>
                </tr>   
                <tr>
                    <td className="border border-black">Introduction to Programming</td>
                    <td className="border border-black">McGraw-Hill</td>
                    <td className="border border-black">Prof. Johnson</td>
                    <td className="border border-black">80</td>
                    <td className="border border-black">$4,000.00</td>
                </tr>
                <tr>
                    <td className="border border-black">Data Structures and Algorithms</td>
                    <td className="border border-black">O'Reilly</td>
                    <td className="border border-black">Dr. Lee</td>
                    <td className="border border-black">60</td>
                    <td className="border border-black">$3,000.00</td>
                </tr>
            </tbody>
            <tfoot>
                <tr className="bg-green-900 text-white">
                    <td className="border border-black" colSpan={3}>Total</td>
                    <td className="border border-black">240</td>
                    <td className="border border-black">$12,000.00</td>
                </tr>
            </tfoot>
        </table>
        </>
    )
}
import { PencilLine } from "lucide-react"
import { Trash } from "lucide-react"
export default function SalesLog(){
    return(
        <>
        <table className="text-center border border-black mt-10 w-full bg-white table">
            <thead>
                <tr className="bg-green-900">
                    <th className="text-white border border-black">Cntrl #</th>
                    <th className="text-white border border-black">Date</th>
                    <th className="text-white border border-black">Student Name</th>
                    <th className="text-white border border-black">Course</th>
                    <th className="text-white border border-black">Prof Name</th>
                    <th className="text-white border border-black">Book Name</th>
                    <th className="text-white border border-black">Amount</th>
                    <th className="text-white border border-black">Action</th>
                </tr>
            </thead>
            <tbody>
                <tr>
                    <td className="border border-black">500</td>
                    <td className="border border-black">02-09-2025</td>
                    <td className="border border-black">John Doe</td>
                    <td className="border border-black">BSIT-2E</td>
                    <td className="border border-black">Mr. Cerillo</td>
                    <td className="border border-black">Science Technology and Society</td>
                    <td className="border border-black">410.00</td>
                    <td className="p-2 space-x-2 border">
                        <button className="bg-green-800 text-white inline-flex gap-1 rounded p-1 hover:bg-green-900">
                            <PencilLine />
                            Edit
                        </button>
                        <button className="bg-red-800 text-white inline-flex gap-1 rounded p-1 hover:bg-red-900">
                            <Trash />
                            Remove
                        </button>
                    </td>
                </tr>
                <tr>
                    <td className="border border-black">500</td>
                    <td className="border border-black">02-09-2025</td>
                    <td className="border border-black">John Doe</td>
                    <td className="border border-black">BSIT-2E</td>
                    <td className="border border-black">Mr. Cerillo</td>
                    <td className="border border-black">Science Technology and Society</td>
                    <td className="border border-black">410.00</td>
                    <td className="p-2 space-x-2 border">
                        <button className="bg-green-800 text-white inline-flex gap-1 rounded p-1 hover:bg-green-900">
                            <PencilLine />
                            Edit
                        </button>
                        <button className="bg-red-800 text-white inline-flex gap-1 rounded p-1 hover:bg-red-900">
                            <Trash />
                            Remove
                        </button>
                    </td>
                </tr>
            </tbody>
        </table>
        </>
    )
}
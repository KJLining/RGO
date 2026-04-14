import {Link } from "react-router-dom"
import { Eye } from "lucide-react"
export default function Teachers(){
    return(
        <>
        <table className="bg-white text-center w-full mt-5 border">
            <thead>
                <tr>
                    <th className="bg-green-900 text-white font-bold border border-black"> Last Name</th>
                    <th className="bg-green-900 text-white font-bold border border-black"> First Name</th>
                    <th className="bg-green-900 text-white font-bold border border-black"> Department</th>
                    <th className="bg-green-900 text-white font-bold border border-black"> Books Assigned</th>
                    <th className="bg-green-900 text-white font-bold border border-black">Commission</th>
                    <th className="bg-green-900 text-white font-bold border border-black"> Action</th>
                </tr>
            </thead>
            <tbody>
                <tr>
                    <td className="border border-black">Cerillo</td>
                    <td className="border border-black">Ramer</td>
                    <td className="border border-black">Sciences</td>
                    <td className="border border-black">1 book</td>
                    <td className="border border-black text-center">
                    $1234.00
                    </td>
                    <td className="border border-black">
                    <Link 
                        to="/teacherdetails" 
                        className="inline-flex bg-green-800 text-white px-3 py-1 rounded m-1 gap-1"
                      >
                        <Eye />
                        View
                    </Link>
                    </td>
                </tr>
                <tr>
                    <td className="border border-black">Lucas</td>
                    <td className="border border-black">Grace</td>
                    <td className="border border-black">Sciences</td>
                    <td className="border border-black">1 book</td>
                    <td className="border border-black text-center">
                        $1234.00
                    </td>
                    <td className="border border-black text-center">
                    <Link 
                        to="/teacherdetails" 
                        className="inline-flex bg-green-800 text-white px-3 py-1 rounded m-1 gap-1"
                      >
                        <Eye />
                        View
                    </Link>
                    </td>
                </tr>
            </tbody>
        </table>
        </>
    )
}
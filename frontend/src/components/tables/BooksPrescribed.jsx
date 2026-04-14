import { useState } from "react"
import { PenLine } from "lucide-react";
import Modal from "../modals/modal"
export default function BooksPrescribed(){
    const [isEditOpen, setIsEditOpen] = useState(false);
    const [Edit, setEdit] = useState(false);
    return(
        <>
        <table className="bg-white border border-black justify-center text-center w-full mt-10">
        <thead>
            <tr className="bg-green-800 text-white font-bold">
                <th className="border border-black" colSpan={"7"}>Books Prescribed</th>
            </tr>
            <tr className="bg-green-900 text-white">
                <th className="border border-black">Delivery Number</th>
                <th className="border border-black">Book Title</th>
                <th className="border border-black">Price</th>
                <th className="border border-black">Books Sold</th>
                <th className="border border-black">Unpaid Commission</th>
                <th className="border border-black">Paid Commission</th>
                <th className="border border-black">Action</th>
            </tr>
        </thead>
        <tbody>
            <tr>
                <td className="border border-black">DR002</td>
                <td className="border border-black">Science Technology and Society</td>
                <td className="border border-black">410</td>
                <td className="border border-black">50</td>
                <td className="border border-black">200.00</td>
                <td className="border border-black">2000.00</td>
                <td className="border border-black">
                    <button
                    className="inline-flex p-1 m-1 bg-green-700 text-white font-bold gap-2 rounded"
                    onClick={()=> {
                        setEdit({
                            drNum:"DR002",
                            title:"Science Technology and Society",
                            price:410,
                            comPerBook:40
                        });
                        setIsEditOpen(true);}}
                        >
                            <PenLine />
                            Edit
                    </button>
                </td>
            </tr>
            <tr>
                <td className="border border-black">DR001</td>
                <td className="border border-black">Science Technology and Society</td>
                <td className="border border-black">410</td>
                <td className="border border-black">50</td>
                <td className="border border-black">0</td>
                <td className="border border-black">2000.00</td>
                <td>

                </td>
            </tr>
        </tbody>
        </table>
        <Modal isOpen={isEditOpen} onClose={()=>{setIsEditOpen(false)}}>
            <h2 className="text-2xl font-bold">Edit Prescribed Book</h2>
            <label>Delivery Number</label>
            <input
            type="text"
            value={Edit?.drNum || ""}
            onChange={(e) =>
            setEdit({ ...Edit, drNum: e.target.value })
            }
            className="w-full border p-2 rounded mb-2"
            placeholder="Deliver Number"
          />
        <label>Title</label>
          <input
            type="text"
            value={Edit?.title || ""}
            onChange={(e) =>
              setEdit({ ...Edit, title: e.target.value })
            }
            className="w-full border p-2 rounded mb-2"
            placeholder="Book Title"
          />
        </Modal>
        </>
    )
}
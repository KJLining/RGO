import { useState } from "react"
import Modal from "../modals/modal"
export default function BatchList(){
    const [isEditBatchOpen, setIsEditBatchOpen] = useState(false)
    const [editBatch,setEditBatch] = useState(null)
    return(
    <>
    <table className="bg-white border border-black shadow-md w-full h-auto text-center">
            <thead>
                <tr className="bg-green-900">
                    <th colSpan={"9"} className="text-white">Batch List</th>
                </tr>
                <tr className="bg-green-800">
                    <th className="border border-black text-white">Batch</th>
                    <th className="border border-black text-white">Date</th>
                    <th className="border border-black text-white">Qty</th>
                    <th className="border border-black text-white">Cost</th>
                    <th className="border border-black text-white">Sold</th>
                    <th className="border border-black text-white">Left</th>
                    <th className="border border-black text-white">Profit</th>
                    <th className="border border-black text-white">Status</th>
                    <th className="border border-black text-white">Action</th>
                </tr>
            </thead>
            <tbody>
                <tr>
                    <td className="border border-black bg-gray-300">BOO2</td>
                    <td className="border border-black bg-gray-300">2024-06-01</td>
                    <td className="border border-black bg-gray-300">50</td>
                    <td className="border border-black bg-gray-300">410</td>
                    <td className="border border-black bg-gray-300">50</td>
                    <td className="border border-black bg-gray-300">390</td>
                    <td className="border border-black bg-gray-300">$1243</td>
                    <td className="border border-black bg-gray-300">Active</td>
                    <td className="border border-black bg-gray-300">
                        <button 
                        className="bg-green-700 hover:bg-green-800 text-white py-2 px-4 m-2 rounded"
                        onClick={()=>{
                            setEditBatch({
                                drNum:"DR002",
                                date: "2024-09-02",
                                quantity:500,
                                cost:400,
                            });
                            setIsEditBatchOpen(true);
                        }}>
                            Edit
                        </button>
                    </td>
                </tr>
                <tr>
                    <td className="border border-black">BOO1</td>
                    <td className="border border-black">2024-06-01</td>
                    <td className="border border-black">50</td>
                    <td className="border border-black">410</td>
                    <td className="border border-black">50</td>
                    <td className="border border-black">390</td>
                    <td className="border border-black">$1243</td>
                    <td className="border border-black">Done</td>
                </tr>
            </tbody>
        </table>
        <Modal isOpen={isEditBatchOpen} onClose={()=>setIsEditBatchOpen(false)}>
        <h1 className="font-bold text-center text-2xl">Edit Batch</h1>
          <label>Delivery Number</label>
          <input
            type="text"
            value={editBatch?.drNum || ""}
            onChange={(e) =>
              setEditBatch({ ...editBatch, drNum: e.target.value })
            }
            className="w-full border p-2 rounded mb-2"
            placeholder="Deliver Number"
          />
          <label>Date</label>
          <input
            type="date"
            value={editBatch?.date || ""}
            onChange={(e) =>
              setEditBatch({ ...editBatch, date: e.target.value })
            }
            className="w-full border p-2 rounded mb-2"
            placeholder="Date"
          />
        <label>Quantity</label>
          <input
            type="number"
            value={editBatch?.quantity || ""}
            onChange={(e) =>
              setEditBatch({ ...editBatch, quantity: e.target.value })
            }
            className="w-full border p-2 rounded mb-2"
            placeholder="Quantity"
          />
        <label>Price</label>
          <input
            type="number"
            value={editBatch?.cost || ""}
            onChange={(e) =>
              setEditBatch({ ...editBatch, cost: e.target.value })
            }
            className="w-full border p-2 rounded mb-2"
            placeholder="Price"
          />
          <div className="flex justify-end gap-2 mt-4">
            <button
              onClick={() => setIsEditBatchOpen(false)}
              className="bg-gray-300 px-4 py-2 rounded"
            >
              Cancel
            </button>
        
            <button
              onClick={() => {
                console.log("Updated:", editBatch);
                setIsEditBatchOpen(false);
              }}
              className="bg-green-600 text-white px-4 py-2 rounded"
            >
              Save
            </button>
        </div>
        </Modal>
    </>
    )
}
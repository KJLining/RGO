import { Plus } from "lucide-react"
import Modal from "../modals/modal"
import { useState } from "react"
export default function AddBatch() {
    const [isAddBatchOpen, isSetAddBatchOpen] = useState(false);
    const[selectedBatch, setSelectedBatch] = useState(null);
    return (
        <>
        <button 
        className="bg-green-700 hover:bg-green-500 text-white font-bold py-2 px-4 border border-green-700 rounded flex flex-row gap-2 mb-5"
        onClick={()=>{
            setSelectedBatch({
                drNum:"DR002",
                quantity:200,
                price:410
            });
            isSetAddBatchOpen(true);}}
        >
            <Plus /> Add Batch
        </button>
        <Modal isOpen={isAddBatchOpen} onClose={()=>isSetAddBatchOpen(false)}>
          <h2 className="text-xl font-bold mb-4">Science, Technology and Society</h2>
          <label>Delivery Number</label>
          <input
            type="text"
            value={selectedBatch?.drNum || ""}
            onChange={(e) =>
              setSelectedBatch({ ...selectedBatch, drNum: e.target.value })
            }
            className="w-full border p-2 rounded mb-2"
            placeholder="Deliver Number"
          />
          <label>Quantity</label>
          <input
            type="number"
            value={selectedBatch?.quantity || ""}
            onChange={(e) =>
              setSelectedBatch({ ...selectedBatch, quantity: e.target.value })
            }
            className="w-full border p-2 rounded mb-2"
            placeholder="Book Title"
            min={0}
            max={1000}
          />
          <label>Price</label>
          <input
            type="number"
            value={selectedBatch?.price || ""}
            onChange={(e) =>
              setSelectedBatch({ ...selectedBatch, price: e.target.value })
            }
            className="w-full border p-2 rounded mb-2"
            placeholder="Book Title"
          /> 
            <div className="flex justify-end gap-2 mt-4">
            <button
              onClick={() => isSetAddBatchOpen(false)}
              className="bg-gray-300 px-4 py-2 rounded"
            >
              Cancel
            </button>
        
            <button
              onClick={() => {
                console.log("Updated:", selectedBatch);
                isSetAddBatchOpen(false);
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
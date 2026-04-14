import { useState } from "react";
import { Plus } from "lucide-react";
import Modal
 from "../modals/modal";
export default function AddSale(){
const [isAddSaleOpen, isSetAddSaleOpen] = useState(false);
const[selectedSale, setSelectedSale] = useState(null);
    return(
        <>        
        <button 
        className="bg-green-700 hover:bg-green-500 text-white font-bold p-2 border border-green-700 rounded flex flex-row gap-2"
        onClick={()=>{
            setSelectedSale({
                name:"KJ Lining",
                courseAndSection:"BSIT-4E",
                studentNumber:202210993
            });
            isSetAddSaleOpen(true);}}
        >
            <Plus /> Add Sale
        </button>
        <Modal isOpen={isAddSaleOpen} onClose={()=>isSetAddSaleOpen(false)}>
          <h2 className="text-xl font-bold mb-4 text-center">Add Sale</h2>
          <label>Date</label>
          <input 
          type="date"
          className="w-full border p-2 rounded mb-2"
          />
          <label>Name</label>
          <input
            type="text"
            value={selectedSale?.name || ""}
            onChange={(e) =>
              setSelectedSale({ ...selectedSale, name: e.target.value })
            }
            className="w-full border p-2 rounded mb-2"
            placeholder="Name"
          />
          <label>Quantity</label>
          <input
            type="number"
            value={selectedSale?.quantity || ""}
            onChange={(e) =>
              setSelectedSale({ ...selectedSale, quantity: e.target.value })
            }
            className="w-full border p-2 rounded mb-2"
            placeholder="Book Title"
            min={0}
            max={1000}
          />
          <label>Price</label>
          <input
            type="number"
            value={selectedSale?.price || ""}
            onChange={(e) =>
              setSelectedSale({ ...selectedSale, price: e.target.value })
            }
            className="w-full border p-2 rounded mb-2"
            placeholder="Book Title"
          /> 
            <div className="flex justify-end gap-2 mt-4">
            <button
              onClick={() => isSetAddSaleOpen(false)}
              className="bg-gray-300 px-4 py-2 rounded"
            >
              Cancel
            </button>
        
            <button
              onClick={() => {
                console.log("Updated:", selectedSale);
                isSetAddSaleOpen(false);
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
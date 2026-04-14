import { Plus } from "lucide-react"
import { useState } from "react"
import Modal from "../modals/modal"
export default function AddBook() {
    const [isAddBookOpen,setIsAddBookOpen] = useState(false);
    const [AddBook, setAddBook] = useState(null);
    return (
        <>
        <button onClick={()=>{
            setAddBook({
                drNum: "DR001",
                title: "Science, Technology and Society",
                quantity: 500,
                price: 200,
            });
            setIsAddBookOpen(true);}} 
        className="bg-green-800 text-white font-bold hover:bg-green-900 flex flex-row p-2 rounded">
            <Plus />Add Book
        </button>
        <Modal isOpen={isAddBookOpen} onClose={() => setIsAddBookOpen(false)}>
          <h2 className="text-xl font-bold mb-4">Add Book</h2>
          <label>Delivery Number</label>
          <input
            type="text"
            value={AddBook?.drNum || ""}
            onChange={(e) =>
              setAddBook({ ...AddBook, drNum: e.target.value })
            }
            className="w-full border p-2 rounded mb-2"
            placeholder="Deliver Number"
          />

          <label>Title</label>
          <input
            type="text"
            value={AddBook?.title || ""}
            onChange={(e) =>
              setAddBook({ ...AddBook, title: e.target.value })
            }
            className="w-full border p-2 rounded mb-2"
            placeholder="Book Title"
          />

          <label>Quantity</label>
          <input
            type="number"
            value={AddBook?.quantity || ""}
            onChange={(e) =>
              setAddBook({ ...AddBook, quantity: e.target.value })
            }
            className="w-full border p-2 rounded mb-2"
            placeholder="Book Title"
            min={0}
            max={1000}
          />  
          <label>Price</label>
          <input
            type="number"
            value={AddBook?.price || ""}
            onChange={(e) =>
              setAddBook({ ...AddBook, price: e.target.value })
            }
            className="w-full border p-2 rounded mb-2"
            placeholder="Book Title"
          />           

          <div className="flex justify-end gap-2 mt-4">
            <button
              onClick={() => setIsAddBookOpen(false)}
              className="bg-gray-300 px-4 py-2 rounded"
            >
              Cancel
            </button>
        
            <button
              onClick={() => {
                console.log("Updated:", AddBook);
                setIsAddBookOpen(false);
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
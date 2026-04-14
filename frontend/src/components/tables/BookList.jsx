import { Link } from "react-router-dom";
import { useState } from "react";
import Modal from "../modals/modal";

export default function BookList() {
    const [isEditOpen, setIsEditOpen] = useState(false);
    const [selectedBook, setSelectedBook] = useState(null);
    return (
        <>
        <table className="text-center bg-white border border-black mt-5 shadow-md w-full">
            <thead>
                <tr className="bg-green-900 ">
                    <th colSpan={"7"} className="text-white">Book List</th>
                </tr>
                <tr className="bg-green-800">
                    <th className="border border-black text-white">Quantity</th>
                    <th className="border border-black text-white">Particulars</th>
                    <th className="border border-black text-white">Price</th>
                    <th className="border border-black text-white">Books Sold</th>
                    <th className="border border-black text-white">On Hand</th>
                    <th className="border border-black text-white">Total</th>
                    <th className="border border-black text-white">Action</th>
                </tr>
            </thead>
            <tbody>
                <tr>
                    <td className="border border-black py-4">10</td>
                    <td className="border border-black py-4">Science Technology and Society</td>
                    <td className="border border-black py-4">500</td>
                    <td className="border border-black py-4">5</td>
                    <td className="border border-black py-4">5</td>
                    <td className="border border-black py-4">2500</td>
                    <td className="justify-center items-center py-4 border-black border space-x-2">
                        <Link to="/bookdetails" className="bg-green-800 hover:bg-green-500 rounded text-white p-2">View</Link>
                        <button
                          onClick={() => {
                            setSelectedBook({
                              quantity: 10,
                              title: "Science Technology and Society",
                              price: 500,
                            });
                            setIsEditOpen(true);
                          }}
                          className="bg-green-800 hover:bg-green-500 text-white p-2 rounded"
                        >
                          Edit
                        </button>
                    </td>
                </tr>
                <tr>
                    <td className="border border-black py-4">10</td>
                    <td className="border border-black py-4">Gender and Society</td>
                    <td className="border border-black py-4">500</td>
                    <td className="border border-black py-4">5</td>
                    <td className="border border-black py-4">5</td>
                    <td className="border border-black py-4">2500</td>
                    <td className="justify-center items-center py-2 border-black border">
                        <Link to="/bookdetails" className="bg-green-800 hover:bg-green-500 rounded text-white p-2">View</Link>
                    </td>
                </tr>
                <tr>
                    <td className="border border-black py-4">10</td>
                    <td className="border border-black py-4">Mathematics in the Modern World</td>
                    <td className="border border-black py-4">500</td>
                    <td className="border border-black py-4">5</td>
                    <td className="border border-black py-4">5</td>
                    <td className="border border-black py-4">2500</td>
                    <td className="justify-center items-center py-4 border-black border">
                        <Link to="/bookdetails" className="bg-green-800 hover:bg-green-500 rounded text-white p-2">View</Link>
                    </td>
                </tr>
            </tbody>
        </table>
        <Modal isOpen={isEditOpen} onClose={() => setIsEditOpen(false)}>
  
          <h2 className="text-xl font-bold mb-4">Edit Book</h2>

          <input
            type="text"
            value={selectedBook?.title || ""}
            onChange={(e) =>
              setSelectedBook({ ...selectedBook, title: e.target.value })
            }
            className="w-full border p-2 rounded mb-2"
            placeholder="Book Title"
          />

          <div className="flex justify-end gap-2 mt-4">
            <button
              onClick={() => setIsEditOpen(false)}
              className="bg-gray-300 px-4 py-2 rounded"
            >
              Cancel
            </button>
        
            <button
              onClick={() => {
                console.log("Updated:", selectedBook);
                setIsEditOpen(false);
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
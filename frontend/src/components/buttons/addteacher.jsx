import { useState } from "react"
import{ Plus } from "lucide-react"
import Modal from "../modals/modal";
export default function AddTeacher(){
    const [isAddTeacherOpen, setIsAddTeacherOpen] = useState(false);
    const [addTeacher, setAddTeacher] = useState(null)
    return(
        <>
        <button 
        className=" bg-green-700 text-white hover:bg-green-800 flex flex-row p-2 rounded shadow"
        onClick={()=>{
            setAddTeacher({
                lastName:"Cerillo",
                firstName:"Ramer",
                department:"Sciences",
            });
            setIsAddTeacherOpen(true);}}
        >
        <Plus />
        Add Prof
        </button>
        <Modal isOpen={isAddTeacherOpen} onClose={()=>{setIsAddTeacherOpen(false)}}>
            <h2 className="text-xl font-bold mb-4 text-center">Add Teacher</h2>
          <label>Last Name</label>
          <input
            type="text"
            value={addTeacher?.drNum || ""}
            onChange={(e) =>
              setAddTeacher({ ...addTeacher, drNum: e.target.value })
            }
            className="w-full border p-2 rounded mb-2"
            placeholder="Last Name"
          />

          <label>First Name</label>
          <input
            type="text"
            value={addTeacher?.title || ""}
            onChange={(e) =>
              setAddTeacher({ ...addTeacher, title: e.target.value })
            }
            className="w-full border p-2 rounded mb-2"
            placeholder="First Name"
          />
          <label>Department</label>
          <input
            type="text"
            value={addTeacher?.title || ""}
            onChange={(e) =>
              setAddTeacher({ ...addTeacher, title: e.target.value })
            }
            className="w-full border p-2 rounded mb-2"
            placeholder="Department"
          />
          <div className="flex justify-end gap-2 mt-4">
            <button
              onClick={() => setIsAddTeacherOpen(false)}
              className="bg-gray-300 px-4 py-2 rounded"
            >
              Cancel
            </button>
        
            <button
              onClick={() => {
                console.log("Updated:", addTeacher);
                setIsAddTeacherOpen(false);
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
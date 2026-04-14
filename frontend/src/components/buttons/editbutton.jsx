import { PencilLine } from "lucide-react"
export default function EditButton(){
    return(
        <button className="bg-green-700 hover:bg-green-500 text-white font-bold py-2 px-4 border border-green-700 rounded flex flex-row gap-2 mb-5">
            <PencilLine /> Edit
        </button>
    )
}
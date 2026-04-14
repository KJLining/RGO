import { ArrowLeftFromLine } from "lucide-react"
export default function BackButton(){
    return(
        <button className="bg-green-700 hover:bg-green-800 text-white font-bold py-2 px-4 rounded flex flex-row gap-2 shadow">
            <ArrowLeftFromLine /> Back
        </button>
    )
}
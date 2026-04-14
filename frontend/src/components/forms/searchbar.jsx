export default function SearchBar() {
    return (
        <>
        <div className="inline-flex gap-4">
        <input type="text" placeholder="Search..." className="border border-gray-300 rounded w-xs bg-white p-2" />
        <button className="bg-green-700 hover:bg-green-500 text-white font-bold py-2 px-4 border border-green-800 rounded">
            Search
        </button>    
        </div> 
        </>
    )
}
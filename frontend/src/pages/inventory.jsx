import AddBook from "../components/buttons/addbook"
import SearchBar from "../components/forms/searchbar"
import BookList from "../components/tables/BookList"
import { Link } from "react-router-dom"
export default function Inventory() {
    return(
        <>
        <h1 className="font-bold text-3xl text-white mb-5">Inventory</h1>
        <div className="flex flex-row gap-x-2">
            <AddBook />
            <SearchBar />
            <Link to="/teacherslist" className="bg-green-800 text-white font-bold p-2 rounded hover:bg-green-900">
            Go To Prof List
            </Link>
        </div>
        <BookList />
        </>
    )
}   
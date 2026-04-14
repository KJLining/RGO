import AddTeacher from "../buttons/addteacher"
import SearchBar from "../forms/searchbar"
import Teachers from "../tables/teachers"
export default function TeachersList(){
    return(
        <>
        <h1 className="text-3xl text-white text-shadow-md text-shadow-black font-bold mb-5">Professors List</h1>
        <div className="flex justify-between">
        <SearchBar />
        <AddTeacher />
        </div>
        <Teachers />
        </>
    )
}
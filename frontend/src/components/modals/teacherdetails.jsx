import BooksPrescribed from "../tables/BooksPrescribed"
import BackButton from "../buttons/backbutton"
import { Link } from "react-router-dom"
export default function TeacherDetails(){
    return(
        <>
        <h1 className="text-3xl text-white text-shadow-black text-shadow-md font-bold">Cerillo, Ramer</h1>
        <div className="mt-3 flex justify-between">
            <Link to="/teacherslist" className="inline-block"><BackButton /></Link>
        </div>
        <BooksPrescribed />
        </>
    )
}
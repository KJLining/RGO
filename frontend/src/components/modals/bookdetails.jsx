import { Link } from "react-router-dom";
import BackButton from "../buttons/backbutton";
import SummaryTable from "../tables/SummaryTable";
import AddBatch from "../buttons/addbatch";
import BatchList from "../tables/BatchList";
import EditButton from "../buttons/editbutton";
export default function BookDetails(){
    return(
        <>
        <h1 className="font-bold text-white text-3xl mb-5">Science Technology and Society</h1>
        <Link to="/inventory"><BackButton /></Link>
        <SummaryTable />
        <div className="flex flex-row justify-between mt-10">
            <AddBatch />
        </div>
        <BatchList />
        </>
    )
}
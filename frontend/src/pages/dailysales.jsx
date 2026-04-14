import SearchBar from "../components/forms/searchbar"
import AddSale from "../components/buttons/addsale"
import SalesLog from "../components/tables/SalesLog"
import Dropdown from "../components/buttons/dropdown"
import DateSelector from "../components/buttons/dateselector"
import { useState } from "react"
export default function DailySales() {
const filterOptions = [
    { label: "Course", value: "course" },
    { label: "Prof", value: "prof" },
    { label: "Book", value: "book" },
  ];
  const sortOptions = [
    { label: "Newest", value: "newest" },
    { label: "Oldest", value: "oldest" },
  ];
  const [selectedDate, setSelectedDate] = useState("");

    return(
        <>
        <h1 className="text-3xl text-white text-shadow-black text-shadow-sm font-bold text-center mb-4">Sales Log</h1>
        <div className="flex space-x-5">
            <SearchBar />
            <AddSale />
        <Dropdown
          label="Filter By"
          options={filterOptions}
          onSelect={(option) => console.log(option)}
        />

        <Dropdown
          label="Sort By"
          options={sortOptions}
          onSelect={(option) => console.log(option)}
        />
    <DateSelector
      value={selectedDate}
      onChange={setSelectedDate}
      label="Choose Sales Date"
    />
        </div>
        <SalesLog />
        </>
    )
}
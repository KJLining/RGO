import Dropdown from "./dropdown"
export default function RemittanceFilter() {
    const filterOptions = [
        {label: "Monthly", value: "monthly"},
        {label: "All Time", value: "alltime"},
        {label:"Per Semester", value: "persemester"}
    ]
    const semOptions = [
        {label: "1st Sem", value: "1stsem"},
        {label: "2nd Sem", value: "2ndsem"},
        {label: "Summer", value: "summer"}
    ]
    const schoolYearOptions = [
        {label: "2020-2021", value: "2020-2021"},
        {label: "2021-2022", value: "2021-2022"},
        {label: "2022-2023", value: "2022-2023"},
        {label: "2023-2024", value: "2023-2024"},
        {label: "2024-2025", value: "2024-2025"},
        {label: "2025-2026", value: "2025-2026"},
    ]
    return(
        <>
        <h1 className="text-3xl text-white text-shadow-black text-shadow-sm font-bold text-center mb-4">Remittances</h1>
        <div className="bg-green-800 text-white rounded shadow-md p-4 w-full flex flex-row gap-4 items-center">
            <h2 className="font-light">Period:</h2>
            <Dropdown
                label="Select Period"
                options={filterOptions}
                onSelect={(option) => console.log(option)}
            />
            <Dropdown
                label="Select Semester"
                options={semOptions}
                onSelect={(option) => console.log(option)}
            />
            <Dropdown
                label="Select School Year"
                options={schoolYearOptions}
                onSelect={(option) => console.log(option)}
            />
            <button className="bg-green-900 hover:bg-green-700 text-white rounded py-2 px-7"> View </button>
        </div>
        </>
    )
}
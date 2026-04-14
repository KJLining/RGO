import CvSULogo from '../images/cvsulogo.png'
export default function Navbar() {
    return(
        <>
        <nav className="bg-green-800 border-green-900 border-b-2 w-full fixed top-0 left-0 text-white p-3 z-10">
            <div className="flex flex-row items-center">
                <img src={CvSULogo} alt="CvSU Logo" className="h-10 w-10 mr-4" />
                <span className="text-lg">RESOURCE GENERATION OFFICE</span>
            </div>
        </nav>
        </>
    )
}
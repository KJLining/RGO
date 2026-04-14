import { BrowserRouter, Route, Routes } from "react-router-dom"
import LandingPage from './pages/landingpage'
import AdminLayout from './layouts/adminlayout'
import Dashboard from './pages/dashboard'
import DailySales from './pages/dailysales'
import Inventory from './pages/inventory'
import Reports from './pages/reports'
import BookDetails from './components/modals/bookdetails'
import TeachersList from './components/modals/teacherslist'
import TeacherDetails from './components/modals/teacherdetails'
import Remittances from "./pages/remittances"
function App() {

  return (
    <BrowserRouter>
      <Routes>

        {/* 🌐 Landing Page FIRST */}
        <Route path='/' element={<LandingPage />} />

        {/* 🔒 Admin Layout */}
        <Route element={<AdminLayout />}>
          <Route path='/dashboard' element={<Dashboard />} />
          <Route path='/dailysales' element={<DailySales />} />
          <Route path='/inventory' element={<Inventory />} />
          <Route path='/reports' element={<Reports />} />
          <Route path='/remittances' element={<Remittances />} />

          <Route path='/bookdetails' element={<BookDetails />} />
          <Route path='/teacherslist' element={<TeachersList />} />
          <Route path='/teacherdetails' element = {<TeacherDetails />} />
        </Route>

      </Routes>
    </BrowserRouter>
  )
}

export default App

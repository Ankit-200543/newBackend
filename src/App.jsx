import { useEffect } from 'react'
import { Routes, Route, Link } from 'react-router-dom';
import { useSelector } from "react-redux";



import './App.css'






// import AdminDashboard from './Components/Dashboard/AdminDashboard'
import EmployeeDashboard from './Components/Dashboard/EmployeeDashboard'
import Navbar from './Components/Navbar'
import Login from './Components/auth/Login/Login'
import AuthErrorPopUp from './Components/common/authErrorPopUp'
import Page1 from './test/page1'
import Page2 from './test/page2'


function App() {
     const authError = useSelector(
      (state) => state.authError.authError
    );
  return (
    <>
      <div className='flex w-screen flex-col h-fit items-center'>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/employee" element={<EmployeeDashboard />} />
          {/* <Route path="*" element={ />} /> */}
        </Routes>
      </div>
      <Page1 />
      <Page2 />
      {
        authError &&     <AuthErrorPopUp />

      }
      {/* < Navbar /> */}
    </>
  )
}

export default App
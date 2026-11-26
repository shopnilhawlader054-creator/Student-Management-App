import React from 'react'
import StudentForm from './StudentForm'
import Home from './Home/Home'
import {Routes, Route} from "react-router";
import Navber from './Home/Navber'
export default function App() {
  return (<>
 
   

    <div className='min-h-screen w-full bg-[#0b0c10]  '>
   {/* <StudentForm/> */}

   <Navber/>
   
   <div className='mt-10'>
     <Routes>
     <Route path='/' element={<Home/>}></Route>
     <Route path='addstudent' element={<StudentForm/>}></Route>
   </Routes>
   </div>
     
    </div>

    </>
  )
}

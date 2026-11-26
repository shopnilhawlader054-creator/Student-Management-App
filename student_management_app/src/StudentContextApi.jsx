import { createContext, useContext} from "react";
import { useState } from "react";
const StudentContext = createContext(null)

import React from 'react'

export default function StudentContextApi({ children }) {
    const [allstudent,setAllStudent] = useState([])
    const [studentupdate,setStudentUpdate] =useState(null)
function addstudent(data){
  const targetindex = allstudent.findIndex((item) => item.id === data.id)
  if(targetindex === -1){
    setAllStudent([...allstudent,data])
  }
  else{
    const newarray = [...allstudent]
    newarray[targetindex] = data
    setAllStudent(newarray)
  }
  

}


function deletestudent(student){
  setAllStudent((prev) => prev.filter((item) => item.id !==student.id))

}
function studentfilter (index) {
  // const newdata = {...allstudent[index],index,}
     setStudentUpdate(allstudent[index])
}
  return (
    <>
    <StudentContext.Provider value={{addstudent,allstudent,studentfilter,studentupdate,deletestudent}}>
        {children}
    </StudentContext.Provider>
    </>

  )


}
export function usestudent() {
   return useContext(StudentContext)
    
}

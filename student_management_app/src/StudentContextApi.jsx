import { createContext, useContext} from "react";
import { useState } from "react";
const StudentContext = createContext(null)

import React from 'react'

export default function StudentContextApi({ children }) {
    const [allstudent,setAllStudent] = useState([])
    const[showmsg,setShowMsg] = useState({
      edit:false,
      delete:false,
      add:false
    })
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

function deletemsg(){
  setShowMsg({...showmsg,delete:!showmsg.delete})
}
function addstudentmsg(){
  setShowMsg({...setShowMsg,add:!showmsg.add})
}
function deletestudent(student){
    // setShowMsg({...showmsg,delete:!showmsg.delete})
  setAllStudent((prev) => prev.filter((item) => item.id !==student.id))

}
function studentfilter (index) {
  // const newdata = {...allstudent[index],index,}
     setStudentUpdate(allstudent[index])
}
  return (
    <>
    <StudentContext.Provider value={{addstudent,allstudent,studentfilter,studentupdate,deletestudent,showmsg,deletemsg,addstudentmsg}}>
        {children}
    </StudentContext.Provider>
    </>

  )


}
export function usestudent() {
   return useContext(StudentContext)
    
}

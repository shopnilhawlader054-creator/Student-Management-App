import React from 'react';
import { useState,useEffect} from 'react';
import { usestudent } from './StudentContextApi';
import StudentAddSuccess from './ShowMsg/StudentAddSuccess';

export default function StudentForm() {
  const {allstudent,addstudent,studentupdate,addstudentmsg,showmsg}= usestudent()
  const [errors,setErrors] = useState({})
  const [student,setStudent] = useState({
    id:crypto.randomUUID(),
    name:'',
    email:'',
    number:'',
    deparment:'',
  })
  function submitbtn(e){
    e.preventDefault()
    const formdata = new FormData(e.target)
    const newerrors = {}
    if (!formdata.get('studentName')?.trim()){
      newerrors.name = 'Please fill out this name field.'
    }
    if (!formdata.get("Email")?.trim()){
      newerrors.email = 'Please fill out this email field.'
    }
    if (!formdata.get('Number')?.trim()){
      newerrors.number =  'Please fill out this number field.'
    }
    if(!formdata.get("Department")?.trim()){
      newerrors.deparment = 'Please fill out this deparment field.'
    }
    if(Object.keys(newerrors).length > 0){
      setErrors(newerrors)
      return
    }
    setErrors({})
   addstudent(student)
   addstudentmsg()
  }
function closemsg(){
  addstudentmsg()
       setStudent({
      id:crypto.randomUUID(),
       name:'',
       email:'',
       number:'',
       deparment:'',
    })
}
function clearform(){
      setStudent({
      id:crypto.randomUUID(),
       name:'',
       email:'',
       number:'',
       deparment:'',
    })
}
  useEffect(() =>{
   if(studentupdate){
    setStudent({
      id:studentupdate.id,
      name:studentupdate.name || "",
      email:studentupdate.email || "",
      number:studentupdate.number || "",
      deparment:studentupdate.deparment || "",
    })
   }
   else{
    setStudent({
       id:crypto.randomUUID(),
       name:'',
       email:'',
       number:'',
       deparment:'',
    })
   }
  },[studentupdate])
  return (
    <>
    {showmsg.add &&(
      <StudentAddSuccess studentname = {student.name} onColse={closemsg}/>
    )}
    <div className="mx-auto max-w-2xl rounded-2xl border border-amber-500/20 bg-[#121212] p-6 shadow-2xl shadow-black/60 sm:p-10">
      <div className="mb-8 border-b border-zinc-800 pb-5">
        <span className="inline-block rounded-full border border-amber-400/30 bg-amber-400/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-widest text-amber-300">
          Student Registry
        </span>
        <h1 className="mt-3 text-2xl font-bold tracking-tight text-white sm:text-3xl">
          Student Management Form
        </h1>
        <p className="mt-1.5 text-sm text-zinc-400">
          Add or update student enrollment details with accurate contact and department information.
        </p>
      </div>

      {/* FORM SECTION */}
      <form onSubmit={submitbtn} className="space-y-6">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
          {/* Student Name */}
          <div className="sm:col-span-2">
            <label
              htmlFor="studentName"
              className="mb-2 block text-xs font-semibold uppercase tracking-wider text-zinc-300"
            >
              Student name
            </label>
            <input
              id="studentName"
              name="studentName"
              value={student.name}
              onChange={(e) => setStudent((prev)=>({...prev,name:e.target.value}))}
              type="text"
              className={`w-full rounded-xl border  bg-[#0b0c10] px-4 py-3 text-sm text-white transition focus:border-amber-400/70 focus:outline-none focus:ring-2 focus:ring-amber-400/20
                ${errors.name ? 'border-red-500/50': ' border-zinc-800 ' }
                `}
            />
             {errors.name &&(
              <p className="text-red-400 text-[11px] font-mono mt-1.5">{errors.email}</p>
            )}
          </div>

          {/* Email */}
          <div>
            <label
              htmlFor="Email"
              className="mb-2 block text-xs font-semibold uppercase tracking-wider text-zinc-300"
            >
              Email
            </label>
            <input
              id="Email"
              name="Email"
              type="email"
              value={student.email}
              onChange={(e) => setStudent((prev) => ({...prev,email:e.target.value}))}
              className={`w-full rounded-xl border bg-[#0b0c10] px-4 py-3 text-sm text-white transition focus:border-amber-400/70 focus:outline-none focus:ring-2 focus:ring-amber-400/20
                ${
                  errors.email ? 'border-red-500/50': ' border-zinc-800 '
                }`}
            />
            {errors.email &&(
              <p className="text-red-400 text-[11px] font-mono mt-1.5">{errors.email}</p>
            )}
          </div>

          {/* Phone Number */}
          <div>
            <label
              htmlFor="Number"
              className="mb-2 block text-xs font-semibold uppercase tracking-wider text-zinc-300"
            >
              Phone Number
            </label>
            <input
              type="tel"
              id="Number"
              name="Number"
              value={student.number}
              onChange={(e) => setStudent((prev) => ({...prev,number:e.target.value}))}
              className={`w-full rounded-xl border bg-[#0b0c10] px-4 py-3 text-sm text-white transition focus:border-amber-400/70 focus:outline-none focus:ring-2 focus:ring-amber-400/20
                ${
                  errors.number ?'border-red-500/50':' border-zinc-800 '
                }
                `}
            />
              {errors.number &&(
              <p className="text-red-400 text-[11px] font-mono mt-1.5">{errors.email}</p>
            )}
          </div>

          {/* Department */}
          <div className="sm:col-span-2">
            <label
              htmlFor="Department"
              className="mb-2 block text-xs font-semibold uppercase tracking-wider text-zinc-300"
            >
              Department
            </label>
            <select
              name="Department"
              id="Department"
              value={student.deparment}
              onChange={(e) => setStudent((prev) => ({...prev,deparment:e.target.value}))}
              className={`w-full rounded-xl border bg-[#0b0c10] px-4 py-3 text-sm text-white transition focus:border-amber-400/70 focus:outline-none focus:ring-2 focus:ring-amber-400/20
                ${
                  errors.deparment ?'border-red-500/50':' border-zinc-800 '
                }
              `}
            >
              <option value="" disabled className="text-zinc-500">
                Select a department
              </option>
              <option value="Computer Science & Engineering"  className="bg-[#121212] text-white">
                Computer Science & Engineering
              </option>
              <option value="Software Engineering"className="bg-[#121212] text-white">
                Software Engineering
              </option>
              <option value="Electrical & Electronic Engineering"  className="bg-[#121212] text-white">
                Electrical & Electronic Engineering
              </option>
              <option value="Business Administration"  className="bg-[#121212] text-white">
                Business Administration
              </option>
              <option value="Mathematics & Data Science" className="bg-[#121212] text-white">
                Mathematics & Data Science
              </option>
            </select>
            {errors.deparment &&(
               <p className="text-red-400 text-[11px] font-mono mt-1.5">{errors.deparment}</p>
            
            )}
          </div>
        </div>

        {/* Action */}
        <div className="flex flex-col-reverse gap-3 border-t border-zinc-600 pt-6 sm:flex-row sm:justify-end">
          <button
            type="reset"
            onClick={() => clearform()}
            className="rounded-xl border border-zinc-700 bg-transparent px-6 py-2.5 text-sm font-medium text-zinc-300 transition hover:border-zinc-500 hover:text-white"
          >
            Clear
          </button>

          <button
            type="submit"
            disabled={showmsg.add}
            className="rounded-xl border bg-amber-400 px-6 py-2.5 text-sm font-bold text-zinc-950 shadow-lg shadow-amber-500/15 transition hover:brightness-110 active:scale-[0.99]"
          >
            Save Student
          </button>
        </div>
      </form>
    </div>
    </>
  );
}
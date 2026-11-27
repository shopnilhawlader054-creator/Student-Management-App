import { usestudent } from "../StudentContextApi";
import { useNavigate, useSearchParams } from "react-router";
import DeleteMsg from "../ShowMsg/DeleteMsg";
import { useState } from "react";
export default function AllStudentList() {
    const {allstudent,studentfilter,deletestudent,showmsg,deletemsg} = usestudent()
    const [deletename,setDeleteName] = useState('')
   const navigate = useNavigate()
    function editbtn(index){
      studentfilter(index)
      navigate('/addstudent');
    }

      function deletebtn(student){
  
           deletestudent(student)
            deletemsg()
            setDeleteName(student.name)
        
      }
function closemsg(){
  deletemsg()
}
  return (
    <>    {showmsg.delete &&(
          <DeleteMsg onClose={closemsg} studentName = {deletename}/>
      )}
    <div className="mx-auto max-w-5xl rounded-2xl border border-amber-500/20 bg-[#121212] p-6 shadow-2xl shadow-black/60 sm:p-10">
  
      {/* Header Section */}
      <div className="mb-8 flex flex-col justify-between gap-4 border-b border-zinc-800 pb-5 sm:flex-row sm:items-center">
        <div>
          <span className="inline-block rounded-full border border-amber-400/30 bg-amber-400/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-widest text-amber-300">
            Enrolled Records
          </span>
          <h2 className="mt-3 text-2xl font-bold tracking-tight text-white sm:text-3xl">
            Student Directory
          </h2>
          <p className="mt-1.5 text-sm text-zinc-400">
            View, manage, and update registered student records across departments.
          </p>
        </div>
      </div>

      {/* Table Container */}
      <div className="overflow-x-auto rounded-xl border border-zinc-800 bg-[#0b0c10]">
        <table className="w-full border-collapse text-left">
          {/* Table Head */}
          <thead>
            <tr className="border-b border-zinc-800 text-xs font-semibold uppercase tracking-wider text-zinc-400">
              <th className="px-6 py-4">Student Name</th>
              <th className="px-6 py-4">Email</th>
              <th className="px-6 py-4">Phone Number</th>
              <th className="px-6 py-4">Department</th>
              <th className="px-6 py-4 text-right">Actions</th>
            </tr>
          </thead>

          {/* Table Body */}
          <tbody className="divide-y divide-zinc-800/80 text-sm">
          { !allstudent.length ?(
          <tr>
            <td colSpan={5} className="px-6 py-14 text-center">
                  <p className="text-base font-semibold text-zinc-200">
                    No students found
                  </p>
                  <p className="mt-1 text-xs text-zinc-400">
                    Add a new student record to see it listed here.
                  </p>
                </td>
          </tr>)
          :( 
            allstudent.map((item,index) =>
             <tr className="transition hover:bg-zinc-900/40">
              <td className="whitespace-nowrap px-6 py-4 font-medium text-white">
                {item.name}
              </td>
              <td className="whitespace-nowrap px-6 py-4 text-zinc-300">
                {item.email}
              </td>
              <td className="whitespace-nowrap px-6 py-4 text-zinc-300">
                {item.number}
              </td>
              <td className="whitespace-nowrap px-6 py-4">
                <span className="inline-block rounded-full border border-amber-400/30 bg-amber-400/10 px-3 py-1 text-xs font-medium text-amber-300">
                  {item.deparment}
                </span>
              </td>
              <td className="whitespace-nowrap px-6 py-4 text-right">
                <div className="inline-flex items-center gap-2">
                  <button
                    type="button"
                      onClick={() => editbtn(index)}
                    className="cursor-pointer rounded-lg border border-amber-400/30 bg-amber-400/10 px-3 py-1.5 text-xs font-semibold text-amber-300 transition hover:bg-amber-400/20 active:scale-[0.98]"
                  >
                    Edit
                  </button>
                  <button
                    type="button"
                     onClick={() => deletebtn(item)}
                    className="cursor-pointer rounded-lg border border-red-500/30 bg-red-500/10 px-3 py-1.5 text-xs font-semibold text-red-400 transition hover:bg-red-500/20 active:scale-[0.98]"
                  >
                    Delete
                  </button>
                </div>
              </td>
            </tr> )
        ) }
          </tbody>
        </table>
      </div>
    </div>
    </>
  );
}
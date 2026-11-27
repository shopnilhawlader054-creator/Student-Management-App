import React from 'react'
import { usestudent } from '../StudentContextApi'
export default function DeleteMsg({onClose,studentName}) {
  const {deletemsg} = usestudent()
  function deletebtn(){
    deletemsg()
  }
  return (
<div
      role="status"
      aria-live="polite"
      className="flex items-center justify-between gap-4 rounded-xl border border-rose-500/30 bg-[#121212] px-4 py-3 text-slate-100 shadow-lg"
    >
      <div className="flex items-center gap-3">
        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-rose-500/15 text-rose-400 font-bold">
          🗑
        </span>
        <div>
          <p className="text-sm font-semibold text-rose-300">
            Delete Student Success
          </p>
          <p className="text-xs text-slate-300">
            {studentName ? `${studentName} has been removed from the records.` : "Student record deleted successfully."}
          </p>
        </div>
      </div>

      {onClose && (
        <button
          type="button"
          onClick={onClose}
          aria-label="Dismiss notification"
          className="rounded-md px-2 py-1 text-xs text-slate-400 hover:bg-slate-800 hover:text-slate-200 transition"
        >
          ✕
        </button>
      )}
    </div>
  )
}

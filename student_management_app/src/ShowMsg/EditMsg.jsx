import React from 'react'

export default function EditMsg() {
  return (
   <div
      role="status"
      aria-live="polite"
      className="flex items-center justify-between gap-4 rounded-xl border border-amber-400/30 bg-[#121212] px-4 py-3 text-slate-100 shadow-lg"
    >
      <div className="flex items-center gap-3">
        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-amber-400/15 text-amber-300 font-bold">
          ✎
        </span>
        <div>
          <p className="text-sm font-semibold text-amber-300">
            Edit Successful
          </p>
          <p className="text-xs text-slate-300">
            {studentName ? `${studentName}'s details have been updated.` : "Student information updated successfully."}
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

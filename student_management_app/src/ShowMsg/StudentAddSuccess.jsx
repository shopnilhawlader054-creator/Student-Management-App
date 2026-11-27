import React from 'react'

export default function StudentAddSuccess({studentname,onColse}) {
  return (
<div
      role="status"
      aria-live="polite"
      className="flex items-center justify-between gap-4 rounded-xl border border-emerald-500/30 bg-[#121212] px-4 py-3 text-slate-100 shadow-lg"
    >
      <div className="flex items-center gap-3">
        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-emerald-500/15 text-emerald-400 font-bold">
          ✓
        </span>
        <div>
          <p className="text-sm font-semibold text-emerald-300">
            Add Student Success
          </p>
          <p className="text-xs text-slate-300">
            {studentname ? `${studentname} has been added to the student list.` : "New student record added successfully."}
          </p>
        </div>
      </div>

      {onColse && (
        <button
          type="button"
          onClick={onColse}
          aria-label="Dismiss notification"
          className="rounded-md px-2 py-1 text-xs text-slate-400 hover:bg-slate-800 hover:text-slate-200 transition"
        >
          ✕
        </button>
      )}
    </div>
  )
}

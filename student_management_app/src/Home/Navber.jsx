import React from 'react'
import { Link, NavLink } from 'react-router'
export default function Navber() {
  return (
    <>
    <header className="sticky top-0 z-50 w-full border-b border-zinc-800/80 bg-[#0b0c10]/90 backdrop-blur-md">
      <nav className="mx-auto flex max-w-5xl items-center justify-between px-4 py-4 sm:px-6">
        {/* Website Name / Brand */}
        <Link to='/' className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-amber-400/30 bg-amber-400/10 text-sm font-bold text-amber-300">
            SM
          </div>
          <div>
            <span className="text-lg font-bold tracking-tight text-white">
              Edu<span className="text-amber-400">Registry</span>
            </span>
          </div>
        </Link>

        {/* Action Button */}
        <div>
          <Link
            to={'/addstudent/'}
            className="inline-flex items-center gap-2 rounded-xl bg-amber-400 px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-zinc-950 shadow-lg shadow-amber-500/20 transition hover:bg-amber-300 active:scale-[0.98] sm:px-5 sm:text-sm sm:normal-case sm:tracking-normal"
          >
            <span className="text-base leading-none">+</span>
            Add Student
          </Link>
        </div>
      </nav>
    </header>
    </>
  )
}

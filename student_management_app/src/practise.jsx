
      <div className="mx-auto max-w-5xl rounded-2xl border border-amber-500/20 bg-[#121212] p-6 shadow-2xl shadow-black/60 sm:p-10">
        {/* HEADER SECTION */}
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

        {/* TABLE WRAPPER (মোবাইলে হরাইজন্টাল স্ক্রলের জন্য overflow-x-auto) */}
        <div className="overflow-x-auto rounded-xl border border-zinc-800 bg-[#0b0c10]">
          <table className="w-full border-collapse text-left">
            {/* TABLE HEAD */}
            <thead>
              <tr className="border-b border-zinc-800 bg-zinc-900/60 text-xs font-semibold uppercase tracking-wider text-zinc-400">
                <th className="px-6 py-4">Student Name</th>
                <th className="px-6 py-4">Email</th>
                <th className="px-6 py-4">Phone Number</th>
                <th className="px-6 py-4">Department</th>
                <th className="px-6 py-4 text-right">Actions</th>
              </tr>
            </thead>

            {/* TABLE BODY */}
            <tbody className="divide-y divide-zinc-800/80 text-sm">
              {/* Row 1 */}
              <tr className="transition hover:bg-zinc-900/40">
                <td className="whitespace-nowrap px-6 py-4 font-medium text-white">
                  Rahim Uddin
                </td>
                <td className="whitespace-nowrap px-6 py-4 text-zinc-300">
                  rahim.uddin@example.com
                </td>
                <td className="whitespace-nowrap px-6 py-4 text-zinc-300">
                  +880 1712-345678
                </td>
                <td className="whitespace-nowrap px-6 py-4">
                  <span className="inline-block rounded-full border border-amber-400/30 bg-amber-400/10 px-3 py-1 text-xs font-medium text-amber-300">
                    CSE
                  </span>
                </td>
                <td className="whitespace-nowrap px-6 py-4 text-right">
                  <div className="inline-flex items-center gap-2">
                    <button
                      type="button"
                      className="rounded-lg border border-amber-400/30 bg-amber-400/10 px-3 py-1.5 text-xs font-semibold text-amber-300 transition hover:bg-amber-400/20 active:scale-[0.98]"
                    >
                      Edit
                    </button>
                    <button
                      type="button"
                      className="rounded-lg border border-red-500/30 bg-red-500/10 px-3 py-1.5 text-xs font-semibold text-red-400 transition hover:bg-red-500/20 active:scale-[0.98]"
                    >
                      Delete
                    </button>
                  </div>
                </td>
              </tr>

              {/* Row 2 */}
              <tr className="transition hover:bg-zinc-900/40">
                <td className="whitespace-nowrap px-6 py-4 font-medium text-white">
                  Nusrat Jahan
                </td>
                <td className="whitespace-nowrap px-6 py-4 text-zinc-300">
                  nusrat.jahan@example.com
                </td>
                <td className="whitespace-nowrap px-6 py-4 text-zinc-300">
                  +880 1819-987654
                </td>
                <td className="whitespace-nowrap px-6 py-4">
                  <span className="inline-block rounded-full border border-amber-400/30 bg-amber-400/10 px-3 py-1 text-xs font-medium text-amber-300">
                    EEE
                  </span>
                </td>
                <td className="whitespace-nowrap px-6 py-4 text-right">
                  <div className="inline-flex items-center gap-2">
                    <button
                      type="button"
                      className="rounded-lg border border-amber-400/30 bg-amber-400/10 px-3 py-1.5 text-xs font-semibold text-amber-300 transition hover:bg-amber-400/20 active:scale-[0.98]"
                    >
                      Edit
                    </button>
                    <button
                      type="button"
                      className="rounded-lg border border-red-500/30 bg-red-500/10 px-3 py-1.5 text-xs font-semibold text-red-400 transition hover:bg-red-500/20 active:scale-[0.98]"
                    >
                      Delete
                    </button>
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

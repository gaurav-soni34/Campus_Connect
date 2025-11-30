// import { motion } from 'framer-motion'
// import { useCampusStore } from '../store/campusStore'

// const resources = [
//   {
//     title: 'AI Research Capsule',
//     detail: 'Pre-loaded Kindle Scribes · GPT4 sandboxes · Model cards',
//   },
//   {
//     title: 'Creator Suite',
//     detail: 'Mirrorless cameras · Mic kits · Editing bays',
//   },
//   {
//     title: 'Wellness Corner',
//     detail: 'Meditation pods · Aroma kits · Journaling guides',
//   },
// ]

// export const LibraryPage = () => {
//   const { libraryRequests } = useCampusStore()

//   return (
//     <div className="space-y-8">
//       <section className="glass-panel p-6">
//         <p className="text-xs uppercase tracking-[0.3em] text-slate-500 dark:text-slate-300">
//           Immersive Library
//         </p>
//         <div className="mt-2 flex flex-wrap items-end justify-between gap-4">
//           <div>
//             <h1 className="text-3xl font-bold">Borrow, reserve, and recharge.</h1>
//             <p className="text-sm text-slate-500 dark:text-slate-300">
//               Explore the most requested collections and see how the concierge desk is processing tickets in real time.
//             </p>
//           </div>
//         </div>
//         <div className="mt-6 grid gap-4 md:grid-cols-3">
//           {resources.map((resource) => (
//             <motion.article
//               key={resource.title}
//               whileHover={{ y: -6 }}
//               className="rounded-2xl border border-slate-200/60 bg-white/70 p-4 dark:border-white/10 dark:bg-slate-900/40"
//             >
//               <h3 className="text-xl font-semibold">{resource.title}</h3>
//               <p className="text-sm text-slate-500 dark:text-slate-300">
//                 {resource.detail}
//               </p>
//             </motion.article>
//           ))}
//         </div>
//       </section>

//       <section className="glass-panel grid gap-8 p-6 lg:grid-cols-[2fr,1fr]">
//         <div>
//           <p className="text-xs uppercase tracking-[0.3em] text-slate-500 dark:text-slate-300">
//             Concierge Timeline
//           </p>
//           <ul className="mt-4 space-y-4">
//             {libraryRequests.map((request) => (
//               <li
//                 key={request.id}
//                 className="rounded-2xl border border-slate-200/60 px-4 py-3 dark:border-white/10"
//               >
//                 <div className="flex items-center justify-between">
//                   <div>
//                     <p className="text-lg font-semibold text-slate-900 dark:text-white">
//                       {request.book_name}
//                     </p>
//                     <p className="text-sm text-slate-500 dark:text-slate-300">
//                       Requested by {request.student_id}
//                     </p>
//                   </div>
//                   <span
//                     className={`rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-wide ${
//                       request.status === 'issued'
//                         ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-300'
//                         : 'bg-sky-500/10 text-sky-600 dark:text-sky-300'
//                     }`}
//                   >
//                     {request.status}
//                   </span>
//                 </div>
//               </li>
//             ))}
//           </ul>
//         </div>
//         <div className="space-y-4 rounded-2xl border border-slate-200/60 bg-white/70 p-4 dark:border-white/10 dark:bg-slate-900/40">
//           <p className="text-xs uppercase tracking-[0.3em] text-slate-500 dark:text-slate-300">
//             Quick Filters
//           </p>
//           <div className="flex flex-wrap gap-2">
//             {['AI', 'Design', 'Entrepreneurship', 'Health', 'Finance'].map((chip) => (
//               <button
//                 key={chip}
//                 className="rounded-full border border-slate-200/70 px-3 py-1 text-xs font-semibold text-slate-600 transition hover:border-slate-400 dark:border-white/10 dark:text-slate-200"
//               >
//                 {chip}
//               </button>
//             ))}
//           </div>
//           <div className="rounded-2xl bg-slate-900/80 p-4 text-white shadow-inner">
//             <h3 className="text-lg font-semibold">Library automation</h3>
//             <p className="text-sm text-slate-300">
//               Issue requests from your phone, auto-notify students, and keep approvals flowing with Supabase + Edge Functions.
//             </p>
//           </div>
//         </div>
//       </section>
//     </div>
//   )
// }


import { motion } from 'framer-motion'
import { useCampusStore } from '../store/campusStore'

const resources = [
  {
    title: 'AI Research Capsule',
    detail: 'Pre-loaded Kindle Scribes · GPT sandboxes · Model cards',
  },
  {
    title: 'Creator Suite',
    detail: 'Mirrorless cameras · Mic kits · Editing bays',
  },
  {
    title: 'Wellness Corner',
    detail: 'Meditation pods · Aroma kits · Journaling guides',
  },
]

export const LibraryPage = () => {
  const { libraryRequests } = useCampusStore()

  return (
    <div className="space-y-10">

      {/* ---------------- HEADER ---------------- */}
      <section className="rounded-3xl bg-white dark:bg-slate-900 p-8 border border-green-900/20 shadow-sm">
        <p className="text-xs uppercase tracking-[0.3em] text-green-900/60">
          Campus Library
        </p>

        <div className="mt-2">
          <h1 className="text-4xl font-extrabold text-green-900">
            Borrow, Reserve & Recharge
          </h1>
          <p className="text-sm text-green-900/70 max-w-xl">
            Explore premium resources and track library requests in real time.
          </p>
        </div>

        {/* ---------------- RESOURCE CARDS ---------------- */}
        <div className="mt-6 grid gap-6 md:grid-cols-3">
          {resources.map((resource) => (
            <motion.article
              key={resource.title}
              whileHover={{ y: -6, scale: 1.02 }}
              transition={{ duration: 0.25 }}
              className="rounded-2xl p-5 bg-white border border-green-900/20 shadow-sm hover:shadow-lg"
            >
              <h3 className="text-xl font-semibold text-green-900">
                {resource.title}
              </h3>
              <p className="text-sm text-green-900/60">
                {resource.detail}
              </p>
            </motion.article>
          ))}
        </div>
      </section>

      {/* ---------------- TIMELINE + FILTERS ---------------- */}
      <section className="grid gap-8 p-8 rounded-3xl bg-white dark:bg-slate-900 border border-green-900/20 shadow-sm lg:grid-cols-[2fr,1fr]">

        {/* ---------------- TIMELINE ---------------- */}
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-green-900/60">
            Concierge Timeline
          </p>

          <ul className="mt-5 space-y-4">
            {libraryRequests.map((request) => (
              <li
                key={request.id}
                className="rounded-2xl border border-green-900/20 px-4 py-3 bg-white shadow-sm"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-lg font-semibold text-green-900">
                      {request.book_name}
                    </p>
                    <p className="text-sm text-green-900/70">
                      Requested by {request.student_id}
                    </p>
                  </div>

                  {/* STATUS CHIP */}
                  <span
                    className={`rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-wide ${
                      request.status === 'issued'
                        ? 'bg-green-100 text-green-900'
                        : 'bg-yellow-100 text-yellow-800'
                    }`}
                  >
                    {request.status}
                  </span>
                </div>
              </li>
            ))}
          </ul>
        </div>

        {/* ---------------- FILTERS + MINI CARD ---------------- */}
        <div className="space-y-4 rounded-2xl border border-green-900/20 bg-white p-5 shadow-sm">
          <p className="text-xs uppercase tracking-[0.3em] text-green-900/60">
            Quick Filters
          </p>

          <div className="flex flex-wrap gap-2">
            {['AI', 'Design', 'Entrepreneurship', 'Health', 'Finance'].map((chip) => (
              <button
                key={chip}
                className="rounded-full border border-green-900/30 px-3 py-1 text-xs font-semibold text-green-900 hover:bg-green-100 transition"
              >
                {chip}
              </button>
            ))}
          </div>

          <div className="rounded-2xl bg-green-900 p-5 text-white shadow-inner">
            <h3 className="text-lg font-semibold">Library Automation</h3>
            <p className="text-sm text-white/80">
              Issue requests from your phone, auto-notify students, and keep approvals flowing
              with Supabase + Edge Functions.
            </p>
          </div>
        </div>
      </section>

    </div>
  )
}


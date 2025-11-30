// import { useEffect, useState } from 'react'
// import { useAuth } from '../context/AuthContext'
// import { teacherNoticesApi } from '../supabase/db/teacherNoticesApi'
// import type { TeacherNotice } from '../types'
// import { Loader2 } from 'lucide-react'

// export const StudentNoticesPage = () => {
//   const { role } = useAuth()
//   const [notices, setNotices] = useState<TeacherNotice[]>([])
//   const [loading, setLoading] = useState(true)
//   const [error, setError] = useState<string | null>(null)

//   useEffect(() => {
//     const load = async () => {
//       try {
//         setLoading(true)
//         const data = await teacherNoticesApi.getPublishedNotices()
//         setNotices(data)
//         setError(null)
//       } catch (err: any) {
//         setError(err.message ?? 'Failed to load notices')
//       } finally {
//         setLoading(false)
//       }
//     }
//     load()
//   }, [])

//   return (
//     <div className="space-y-8">
//       <header>
//         <h1 className="text-3xl font-bold text-slate-900 dark:text-white">Notices</h1>
//         <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
//           Stay up to date with the latest announcements from your teachers.
//         </p>
//       </header>

//       <section className="glass-panel p-6">
//         {loading && (
//           <div className="flex items-center gap-2 text-sm text-slate-500 dark:text-slate-300">
//             <Loader2 className="h-4 w-4 animate-spin" /> Loading notices...
//           </div>
//         )}
//         {error && !loading && (
//           <p className="text-sm font-medium text-rose-600 dark:text-rose-400">{error}</p>
//         )}
//         {!loading && !error && notices.length === 0 && (
//           <p className="text-sm text-slate-500 dark:text-slate-300">
//             There are no recent notices. Check back later.
//           </p>
//         )}
//         <ul className="space-y-3">
//           {notices.map((notice) => (
//             <li
//               key={notice.id}
//               className="rounded-2xl border border-slate-200/70 bg-white/80 px-4 py-3 text-sm dark:border-white/10 dark:bg-slate-900/40"
//             >
//               <div className="flex flex-col gap-1">
//                 <div className="flex flex-wrap items-center justify-between gap-2">
//                   <p className="font-semibold text-slate-900 dark:text-white">
//                     {notice.title}
//                   </p>
//                   <span className="text-xs text-slate-500 dark:text-slate-400">
//                     {new Date(
//                       notice.published_at ?? notice.created_at
//                     ).toLocaleString(undefined, {
//                       dateStyle: 'medium',
//                       timeStyle: 'short',
//                     })}
//                   </span>
//                 </div>
//                 <p className="text-sm text-slate-700 dark:text-slate-200">
//                   {notice.message}
//                 </p>
//               </div>
//             </li>
//           ))}
//         </ul>
//       </section>
//     </div>
//   )
// }


import { useEffect, useState } from 'react'
import { useAuth } from '../context/AuthContext'
import { teacherNoticesApi } from '../supabase/db/teacherNoticesApi'
import type { TeacherNotice } from '../types'
import { Loader2 } from 'lucide-react'

export const StudentNoticesPage = () => {
  const { role } = useAuth()
  const [notices, setNotices] = useState<TeacherNotice[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const load = async () => {
      try {
        setLoading(true)
        const data = await teacherNoticesApi.getPublishedNotices()
        setNotices(data)
        setError(null)
      } catch (err: any) {
        setError(err.message ?? 'Failed to load notices')
      } finally {
        setLoading(false)
      }
    }
    load()
  }, [])

  return (
    <div className="space-y-8">
      <header>
        <h1 className="text-3xl font-bold text-slate-900 dark:text-white">Notices</h1>
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
          Stay up to date with the latest announcements from your teachers.
        </p>
      </header>

      <section className="glass-panel p-6">
        {loading && (
          <div className="flex items-center gap-2 text-sm text-slate-500 dark:text-slate-300">
            <Loader2 className="h-4 w-4 animate-spin" /> Loading notices...
          </div>
        )}

        {error && !loading && (
          <p className="text-sm font-medium text-rose-600 dark:text-rose-400">{error}</p>
        )}

        {!loading && !error && notices.length === 0 && (
          <p className="text-sm text-slate-500 dark:text-slate-300">
            There are no recent notices. Check back later.
          </p>
        )}

        <ul className="space-y-3">
          {notices.map((notice) => (
            <li
              key={notice.id}
              className="rounded-2xl border border-slate-200/70 bg-white/80 px-4 py-3 text-sm dark:border-white/10 dark:bg-slate-900/40"
            >
              <div className="flex flex-col gap-1">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="font-semibold text-slate-900 dark:text-white">
                    {notice.title}
                  </p>
                  <span className="text-xs text-slate-500 dark:text-slate-400">
                    {new Date(
                      notice.published_at ?? notice.created_at
                    ).toLocaleString(undefined, {
                      dateStyle: 'medium',
                      timeStyle: 'short',
                    })}
                  </span>
                </div>
                <p className="text-sm text-slate-700 dark:text-slate-200">
                  {notice.message}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </section>
    </div>
  )
}

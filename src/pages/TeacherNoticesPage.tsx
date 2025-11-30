// import { useEffect, useState, FormEvent } from 'react'
// import { useAuth } from '../context/AuthContext'
// import { teacherNoticesApi } from '../supabase/db/teacherNoticesApi'
// import type { TeacherNotice, NoticeStatus } from '../types'
// import { Loader2, Trash2, Edit2 } from 'lucide-react'

// export const TeacherNoticesPage = () => {
//   const { profile, role } = useAuth()
//   const teacherId = profile?.id

//   const [notices, setNotices] = useState<TeacherNotice[]>([])
//   const [loading, setLoading] = useState(true)
//   const [submitting, setSubmitting] = useState(false)
//   const [error, setError] = useState<string | null>(null)
//   const [success, setSuccess] = useState<string | null>(null)
//   const [editingId, setEditingId] = useState<string | null>(null)

//   const [form, setForm] = useState({
//     title: '',
//     message: '',
//     status: 'draft' as NoticeStatus,
//   })

//   const loadNotices = async () => {
//     if (!teacherId) return
//     try {
//       setLoading(true)
//       const data = await teacherNoticesApi.getTeacherNotices(teacherId)
//       setNotices(data)
//       setError(null)
//     } catch (err: any) {
//       setError(err.message ?? 'Failed to load notices')
//     } finally {
//       setLoading(false)
//     }
//   }

//   useEffect(() => {
//     loadNotices()
//     // eslint-disable-next-line react-hooks/exhaustive-deps
//   }, [teacherId])

//   const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
//     e.preventDefault()
//     if (!teacherId) return

//     try {
//       setSubmitting(true)
//       setError(null)
//       setSuccess(null)

//       if (editingId) {
//         await teacherNoticesApi.updateNotice(editingId, {
//           title: form.title.trim(),
//           message: form.message.trim(),
//           status: form.status,
//         })
//         setSuccess('Notice updated successfully.')
//       } else {
//         await teacherNoticesApi.createNotice({
//           teacher_id: teacherId,
//           title: form.title.trim(),
//           message: form.message.trim(),
//           status: form.status,
//         })
//         setSuccess('Notice created successfully.')
//       }

//       setForm({ title: '', message: '', status: 'draft' })
//       setEditingId(null)
//       await loadNotices()
//     } catch (err: any) {
//       setError(err.message ?? 'Unable to save notice')
//     } finally {
//       setSubmitting(false)
//     }
//   }

//   const handleEdit = (notice: TeacherNotice) => {
//     setEditingId(notice.id)
//     setForm({
//       title: notice.title,
//       message: notice.message,
//       status: notice.status,
//     })
//     window.scrollTo({ top: 0, behavior: 'smooth' })
//   }

//   const handleDelete = async (id: string) => {
//     if (!window.confirm('Delete this notice?')) return
//     try {
//       await teacherNoticesApi.deleteNotice(id)
//       setNotices((prev) => prev.filter((n) => n.id !== id))
//     } catch (err: any) {
//       setError(err.message ?? 'Failed to delete notice')
//     }
//   }

//   if (role !== 'teacher') {
//     return (
//       <div className="space-y-4">
//         <h1 className="text-2xl font-bold">Teacher Notices</h1>
//         <p className="text-sm text-slate-500 dark:text-slate-300">
//           Only teachers can manage notices.
//         </p>
//       </div>
//     )
//   }

//   return (
//     <div className="space-y-8">
//       <header>
//         <h1 className="text-3xl font-bold text-slate-900 dark:text-white">Manage Notices</h1>
//         <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
//           Create, update, and remove important announcements for your students.
//         </p>
//       </header>

//       <section className="glass-panel space-y-4 p-6">
//         <h2 className="text-xl font-semibold text-slate-900 dark:text-white">
//           {editingId ? 'Edit Notice' : 'Create Notice'}
//         </h2>
//         <form onSubmit={handleSubmit} className="space-y-4">
//           <div>
//             <label className="text-sm font-medium text-slate-700 dark:text-slate-200">
//               Title
//             </label>
//             <input
//               value={form.title}
//               onChange={(e) => setForm((prev) => ({ ...prev, title: e.target.value }))}
//               required
//               maxLength={120}
//               className="mt-1 w-full rounded-2xl border border-slate-200/80 bg-transparent px-4 py-2.5 text-base focus:border-slate-900 focus:outline-none dark:border-white/15"
//               placeholder="Exam schedule update"
//             />
//           </div>
//           <div>
//             <label className="text-sm font-medium text-slate-700 dark:text-slate-200">
//               Message
//             </label>
//             <textarea
//               value={form.message}
//               onChange={(e) => setForm((prev) => ({ ...prev, message: e.target.value }))}
//               required
//               rows={4}
//               className="mt-1 w-full rounded-2xl border border-slate-200/80 bg-transparent px-4 py-3 text-base focus:border-slate-900 focus:outline-none dark:border-white/15"
//               placeholder="Write the full details of the notice here..."
//             />
//           </div>
//           <div className="flex flex-wrap items-center gap-3">
//             <label className="text-sm font-medium text-slate-700 dark:text-slate-200">
//               Status
//             </label>
//             <select
//               value={form.status}
//               onChange={(e) =>
//                 setForm((prev) => ({ ...prev, status: e.target.value as NoticeStatus }))
//               }
//               className="rounded-2xl border border-slate-200/80 bg-transparent px-3 py-2 text-sm font-medium dark:border-white/15"
//             >
//               <option value="draft">Draft</option>
//               <option value="published">Publish</option>
//             </select>
//           </div>
//           <button
//             type="submit"
//             disabled={submitting}
//             className="inline-flex items-center gap-2 rounded-2xl bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-slate-900/30 transition hover:bg-emerald-700 disabled:opacity-60"
//           >
//             {submitting ? (
//               <>
//                 <Loader2 className="h-4 w-4 animate-spin" /> Saving
//               </>
//             ) : editingId ? (
//               'Update Notice'
//             ) : (
//               'Create Notice'
//             )}
//           </button>
//           {error && (
//             <p className="text-sm font-medium text-rose-600 dark:text-rose-400">{error}</p>
//           )}
//           {success && (
//             <p className="text-sm font-medium text-emerald-600 dark:text-emerald-400">
//               {success}
//             </p>
//           )}
//         </form>
//       </section>

//       <section className="glass-panel p-6">
//         <h2 className="text-xl font-semibold text-slate-900 dark:text-white mb-4">
//           Your Notices
//         </h2>
//         {loading ? (
//           <div className="flex items-center gap-2 text-sm text-slate-500 dark:text-slate-300">
//             <Loader2 className="h-4 w-4 animate-spin" /> Loading...
//           </div>
//         ) : notices.length === 0 ? (
//           <p className="text-sm text-slate-500 dark:text-slate-300">
//             You haven’t created any notices yet.
//           </p>
//         ) : (
//           <ul className="space-y-3">
//             {notices.map((notice) => (
//               <li
//                 key={notice.id}
//                 className="rounded-2xl border border-slate-200/70 bg-white/80 px-4 py-3 text-sm dark:border-white/10 dark:bg-slate-900/40"
//               >
//                 <div className="flex flex-wrap items-center justify-between gap-2">
//                   <div>
//                     <p className="font-semibold text-slate-900 dark:text-white">
//                       {notice.title}
//                     </p>
//                     <p className="text-xs text-slate-500 dark:text-slate-300 line-clamp-2">
//                       {notice.message}
//                     </p>
//                   </div>
//                   <div className="flex items-center gap-2">
//                     <button
//                       onClick={() => handleEdit(notice)}
//                       className="inline-flex items-center gap-1 rounded-full border border-slate-300 px-3 py-1 text-xs font-semibold text-slate-700 hover:bg-slate-100 dark:border-white/20 dark:text-slate-200 dark:hover:bg-slate-800"
//                     >
//                       <Edit2 className="h-3 w-3" /> Edit
//                     </button>
//                     <button
//                       onClick={() => handleDelete(notice.id)}
//                       className="inline-flex items-center gap-1 rounded-full border border-rose-500 px-3 py-1 text-xs font-semibold text-rose-600 hover:bg-rose-50 dark:border-rose-400 dark:text-rose-300 dark:hover:bg-rose-500/10"
//                     >
//                       <Trash2 className="h-3 w-3" /> Delete
//                     </button>
//                   </div>
//                 </div>
//               </li>
//             ))}
//           </ul>
//         )}
//       </section>
//     </div>
//   )
// }



import { useEffect, useState, FormEvent } from 'react'
import { useAuth } from '../context/AuthContext'
import { teacherNoticesApi } from '../supabase/db/teacherNoticesApi'
import type { TeacherNotice, NoticeStatus } from '../types'
import { Loader2, Trash2, Edit2 } from 'lucide-react'

export const TeacherNoticesPage = () => {
  const { profile, role } = useAuth()
  const teacherId = profile?.id

  const [notices, setNotices] = useState<TeacherNotice[]>([])
  const [loading, setLoading] = useState(true)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [success, setSuccess] = useState<string | null>(null)
  const [editingId, setEditingId] = useState<string | null>(null)

  const [form, setForm] = useState({
    title: '',
    message: '',
    status: 'draft' as NoticeStatus,
  })

  const loadNotices = async () => {
    if (!teacherId) {
      setNotices([])
      setLoading(false)
      return
    }
    try {
      setLoading(true)
      const data = await teacherNoticesApi.getTeacherNotices(teacherId)
      setNotices(data)
      setError(null)
    } catch (err: any) {
      setError(err.message ?? 'Failed to load notices')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadNotices()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [teacherId])

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (!teacherId) return

    try {
      setSubmitting(true)
      setError(null)
      setSuccess(null)

      const payload = {
        teacher_id: teacherId,
        title: form.title.trim(),
        message: form.message.trim(),
        status: form.status,
      } as any

      if (editingId) {
        await teacherNoticesApi.updateNotice(editingId, payload)
        setSuccess('Notice updated successfully.')
      } else {
        await teacherNoticesApi.createNotice(payload)
        setSuccess('Notice created successfully.')
      }

      setForm({ title: '', message: '', status: 'draft' })
      setEditingId(null)
      await loadNotices()
    } catch (err: any) {
      setError(err.message ?? 'Unable to save notice')
    } finally {
      setSubmitting(false)
      // hide success after a short while
      setTimeout(() => setSuccess(null), 4000)
    }
  }

  const handleEdit = (notice: TeacherNotice) => {
    setEditingId(notice.id)
    setForm({
      title: notice.title,
      message: notice.message,
      status: (notice.status ?? 'draft') as NoticeStatus,
    })
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleDelete = async (id: string) => {
    if (!window.confirm('Delete this notice?')) return
    try {
      await teacherNoticesApi.deleteNotice(id)
      setNotices((prev) => prev.filter((n) => n.id !== id))
    } catch (err: any) {
      setError(err.message ?? 'Failed to delete notice')
    }
  }

  if (role !== 'teacher') {
    return (
      <div className="space-y-4">
        <h1 className="text-2xl font-bold">Teacher Notices</h1>
        <p className="text-sm text-slate-500 dark:text-slate-300">
          Only teachers can manage notices.
        </p>
      </div>
    )
  }

  return (
    <div className="space-y-8">
      <header>
        <h1 className="text-3xl font-bold text-slate-900 dark:text-white">Manage Notices</h1>
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
          Create, update, and remove important announcements for your students.
        </p>
      </header>

      <section className="glass-panel space-y-4 p-6">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-white">
          {editingId ? 'Edit Notice' : 'Create Notice'}
        </h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="text-sm font-medium text-slate-700 dark:text-slate-200">
              Title
            </label>
            <input
              value={form.title}
              onChange={(e) => setForm((prev) => ({ ...prev, title: e.target.value }))}
              required
              maxLength={120}
              className="mt-1 w-full rounded-2xl border border-slate-200/80 bg-transparent px-4 py-2.5 text-base focus:border-slate-900 focus:outline-none dark:border-white/15"
              placeholder="Exam schedule update"
            />
          </div>
          <div>
            <label className="text-sm font-medium text-slate-700 dark:text-slate-200">
              Message
            </label>
            <textarea
              value={form.message}
              onChange={(e) => setForm((prev) => ({ ...prev, message: e.target.value }))}
              required
              rows={4}
              className="mt-1 w-full rounded-2xl border border-slate-200/80 bg-transparent px-4 py-3 text-base focus:border-slate-900 focus:outline-none dark:border-white/15"
              placeholder="Write the full details of the notice here..."
            />
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <label className="text-sm font-medium text-slate-700 dark:text-slate-200">
              Status
            </label>
            <select
              value={form.status}
              onChange={(e) =>
                setForm((prev) => ({ ...prev, status: e.target.value as NoticeStatus }))
              }
              className="rounded-2xl border border-slate-200/80 bg-transparent px-3 py-2 text-sm font-medium dark:border-white/15"
            >
              <option value="draft">Draft</option>
              <option value="published">Published</option>
            </select>
          </div>
          <button
            type="submit"
            disabled={submitting}
            className="inline-flex items-center gap-2 rounded-2xl bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-slate-900/30 transition hover:bg-emerald-700 disabled:opacity-60"
          >
            {submitting ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" /> Saving
              </>
            ) : editingId ? (
              'Update Notice'
            ) : (
              'Create Notice'
            )}
          </button>
          {error && (
            <p className="text-sm font-medium text-rose-600 dark:text-rose-400">{error}</p>
          )}
          {success && (
            <p className="text-sm font-medium text-emerald-600 dark:text-emerald-400">
              {success}
            </p>
          )}
        </form>
      </section>

      <section className="glass-panel p-6">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-white mb-4">
          Your Notices
        </h2>
        {loading ? (
          <div className="flex items-center gap-2 text-sm text-slate-500 dark:text-slate-300">
            <Loader2 className="h-4 w-4 animate-spin" /> Loading...
          </div>
        ) : notices.length === 0 ? (
          <p className="text-sm text-slate-500 dark:text-slate-300">
            You haven’t created any notices yet.
          </p>
        ) : (
          <ul className="space-y-3">
            {notices.map((notice) => (
              <li
                key={notice.id}
                className="rounded-2xl border border-slate-200/70 bg-white/80 px-4 py-3 text-sm dark:border-white/10 dark:bg-slate-900/40"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <p className="font-semibold text-slate-900 dark:text-white">
                      {notice.title}
                    </p>
                    <p className="text-xs text-slate-500 dark:text-slate-300 line-clamp-2">
                      {notice.message}
                    </p>
                    <p className="text-xs text-slate-400 mt-1">
                      {notice.status === 'published'
                        ? `Published: ${new Date(notice.published_at ?? notice.created_at).toLocaleString()}`
                        : `Draft: ${new Date(notice.created_at).toLocaleString()}`}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => handleEdit(notice)}
                      className="inline-flex items-center gap-1 rounded-full border border-slate-300 px-3 py-1 text-xs font-semibold text-slate-700 hover:bg-slate-100 dark:border-white/20 dark:text-slate-200 dark:hover:bg-slate-800"
                    >
                      <Edit2 className="h-3 w-3" /> Edit
                    </button>
                    <button
                      onClick={() => handleDelete(notice.id)}
                      className="inline-flex items-center gap-1 rounded-full border border-rose-500 px-3 py-1 text-xs font-semibold text-rose-600 hover:bg-rose-50 dark:border-rose-400 dark:text-rose-300 dark:hover:bg-rose-500/10"
                    >
                      <Trash2 className="h-3 w-3" /> Delete
                    </button>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  )
}

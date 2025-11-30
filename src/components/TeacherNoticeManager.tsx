import { FormEvent, useCallback, useEffect, useMemo, useState } from 'react'
import { FileText, Loader2, Megaphone, CheckCircle2 } from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import { teacherNoticesApi } from '../supabase/db/teacherNoticesApi'
import type { NoticeStatus, TeacherNotice } from '../types'

const statusStyles: Record<NoticeStatus, string> = {
  draft: 'bg-slate-200 text-slate-700 dark:bg-white/10 dark:text-white',
  published: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300',
  archived: 'bg-slate-100 text-slate-500 dark:bg-white/5 dark:text-slate-300',
}

const statusLabel: Record<NoticeStatus, string> = {
  draft: 'Draft',
  published: 'Published',
  archived: 'Archived',
}

export const TeacherNoticeManager = () => {
  const { profile, role } = useAuth()
  const teacherId = profile?.id

  const [form, setForm] = useState({
    title: '',
    message: '',
    status: 'draft' as NoticeStatus,
  })
  const [notices, setNotices] = useState<TeacherNotice[]>([])
  const [loading, setLoading] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const loadNotices = useCallback(async () => {
    if (!teacherId) return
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
  }, [teacherId])

  useEffect(() => {
    loadNotices()
  }, [loadNotices])

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!teacherId) return
    try {
      setSubmitting(true)
      await teacherNoticesApi.createNotice({
        teacher_id: teacherId,
        title: form.title.trim(),
        message: form.message.trim(),
        status: form.status,
      })
      setForm({ title: '', message: '', status: 'draft' })
      await loadNotices()
    } catch (err: any) {
      setError(err.message ?? 'Unable to save notice')
    } finally {
      setSubmitting(false)
    }
  }

  const handleStatusChange = async (
    id: string,
    nextStatus: NoticeStatus
  ): Promise<void> => {
    try {
      await teacherNoticesApi.updateNotice(id, { status: nextStatus })
      await loadNotices()
    } catch (err: any) {
      setError(err.message ?? 'Failed to update notice')
    }
  }

  const noAccess = useMemo(() => role !== 'teacher', [role])

  if (noAccess) return null

  return (
    <section id="teacher-notices" className="glass-panel space-y-6 p-6">
      <header className="flex items-center gap-3">
        <div className="rounded-2xl bg-slate-900/5 p-3 dark:bg-white/10">
          <Megaphone className="h-6 w-6 text-slate-900 dark:text-white" />
        </div>
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-slate-500 dark:text-slate-300">
            Teacher notices
          </p>
          <h2 className="text-2xl font-semibold">Publish important alerts</h2>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Draft or publish notices that students will see instantly.
          </p>
        </div>
      </header>

      <form onSubmit={handleSubmit} className="space-y-4 rounded-2xl border border-white/60 bg-white/60 p-4 shadow-inner dark:border-white/10 dark:bg-slate-900/50">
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
            placeholder="Campus Wi-Fi upgrade"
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
            placeholder="Detail the notice for students..."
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
            <option value="published">Publish now</option>
          </select>
        </div>
        <button
          type="submit"
          disabled={submitting}
          className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-slate-900 px-4 py-3 text-sm font-semibold text-white shadow-lg shadow-slate-900/30 transition hover:bg-emerald-700 disabled:opacity-60"
        >
          {submitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" /> Saving
            </>
          ) : (
            <>
              <FileText className="h-4 w-4" /> Save notice
            </>
          )}
        </button>
        {error && (
          <p className="text-sm font-medium text-rose-600 dark:text-rose-400">
            {error}
          </p>
        )}
      </form>

      <div className="space-y-3">
        <div className="flex items-center gap-2">
          <CheckCircle2 className="h-4 w-4 text-emerald-500" />
          <p className="text-sm font-semibold text-slate-700 dark:text-slate-200">
            Recent notices
          </p>
        </div>
        <div className="space-y-3">
          {loading && (
            <p className="text-sm text-slate-500 dark:text-slate-400">Loading notices...</p>
          )}
          {!loading && notices.length === 0 && (
            <p className="text-sm text-slate-500 dark:text-slate-400">
              No notices yet. Create your first update above.
            </p>
          )}
          {notices.map((notice) => (
            <article
              key={notice.id}
              className="rounded-2xl border border-slate-200/70 bg-white/70 p-4 dark:border-white/10 dark:bg-slate-900/50"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-lg font-semibold text-slate-900 dark:text-white">
                  {notice.title}
                </h3>
                <span className={`rounded-full px-3 py-1 text-xs font-semibold ${statusStyles[notice.status]}`}>
                  {statusLabel[notice.status]}
                </span>
              </div>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">{notice.message}</p>
              <div className="mt-4 flex flex-wrap items-center gap-3 text-xs text-slate-500 dark:text-slate-400">
                <span>
                  Created {new Date(notice.created_at).toLocaleString(undefined, { dateStyle: 'medium', timeStyle: 'short' })}
                </span>
                {notice.status === 'published' && notice.published_at && (
                  <span>
                    Published {new Date(notice.published_at).toLocaleString(undefined, { dateStyle: 'medium', timeStyle: 'short' })}
                  </span>
                )}
              </div>
              <div className="mt-4 flex flex-wrap gap-2">
                {notice.status !== 'published' && notice.status !== 'archived' && (
                  <button
                    className="rounded-full border border-emerald-500 px-4 py-1.5 text-sm font-semibold text-emerald-600 transition hover:bg-emerald-50 dark:text-emerald-300 dark:hover:bg-emerald-500/10"
                    onClick={() => handleStatusChange(notice.id, 'published')}
                  >
                    Publish
                  </button>
                )}
                {notice.status === 'published' && (
                  <button
                    className="rounded-full border border-slate-300 px-4 py-1.5 text-sm font-semibold text-slate-600 transition hover:bg-slate-100 dark:border-white/15 dark:text-slate-200 dark:hover:bg-white/5"
                    onClick={() => handleStatusChange(notice.id, 'archived')}
                  >
                    Archive
                  </button>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}



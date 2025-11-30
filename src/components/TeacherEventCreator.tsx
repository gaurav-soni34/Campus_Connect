import { FormEvent, useCallback, useEffect, useState } from 'react'
import { CalendarPlus, Loader2 } from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import { teacherEventsApi } from '../supabase/db/teacherEventsApi'
import type { TeacherEvent } from '../types'

export const TeacherEventCreator = () => {
  const { profile, role } = useAuth()
  const teacherId = profile?.id

  const [events, setEvents] = useState<TeacherEvent[]>([])
  const [loading, setLoading] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [form, setForm] = useState({
    title: '',
    description: '',
    eventDate: '',
  })

  const loadEvents = useCallback(async () => {
    if (!teacherId) return
    try {
      setLoading(true)
      const data = await teacherEventsApi.getTeacherEvents(teacherId)
      setEvents(data)
      setError(null)
    } catch (err: any) {
      setError(err.message ?? 'Failed to load events')
    } finally {
      setLoading(false)
    }
  }, [teacherId])

  useEffect(() => {
    loadEvents()
  }, [loadEvents])

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!teacherId) return
    try {
      setSubmitting(true)
      await teacherEventsApi.createEvent({
        teacher_id: teacherId,
        title: form.title.trim(),
        description: form.description.trim(),
        event_date: form.eventDate,
      })
      setForm({ title: '', description: '', eventDate: '' })
      await loadEvents()
    } catch (err: any) {
      setError(err.message ?? 'Unable to create event')
    } finally {
      setSubmitting(false)
    }
  }

  if (role !== 'teacher') return null

  return (
    <section id="teacher-events" className="glass-panel space-y-6 p-6">
      <header className="flex items-center gap-3">
        <div className="rounded-2xl bg-slate-900/5 p-3 dark:bg-white/10">
          <CalendarPlus className="h-6 w-6 text-slate-900 dark:text-white" />
        </div>
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-slate-500 dark:text-slate-300">
            Campus events
          </p>
          <h2 className="text-2xl font-semibold">Schedule a new event</h2>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Events sync instantly with the student calendar.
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
            className="mt-1 w-full rounded-2xl border border-slate-200/80 bg-transparent px-4 py-2.5 text-base focus:border-slate-900 focus:outline-none dark:border-white/15"
            placeholder="Innovation Fair"
          />
        </div>
        <div>
          <label className="text-sm font-medium text-slate-700 dark:text-slate-200">
            Description
          </label>
          <textarea
            value={form.description}
            onChange={(e) => setForm((prev) => ({ ...prev, description: e.target.value }))}
            required
            rows={3}
            className="mt-1 w-full rounded-2xl border border-slate-200/80 bg-transparent px-4 py-3 text-base focus:border-slate-900 focus:outline-none dark:border-white/15"
            placeholder="Share agenda, speakers, and details..."
          />
        </div>
        <div>
          <label className="text-sm font-medium text-slate-700 dark:text-slate-200">
            Date
          </label>
          <input
            type="date"
            value={form.eventDate}
            onChange={(e) => setForm((prev) => ({ ...prev, eventDate: e.target.value }))}
            required
            className="mt-1 w-full rounded-2xl border border-slate-200/80 bg-transparent px-4 py-2.5 text-base focus:border-slate-900 focus:outline-none dark:border-white/15"
          />
        </div>
        <button
          type="submit"
          disabled={submitting}
          className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-emerald-600 px-4 py-3 text-sm font-semibold text-white shadow-lg shadow-emerald-600/40 transition hover:bg-emerald-500 disabled:opacity-60"
        >
          {submitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" /> Saving
            </>
          ) : (
            'Create event'
          )}
        </button>
        {error && (
          <p className="text-sm font-medium text-rose-600 dark:text-rose-400">{error}</p>
        )}
      </form>

      <div>
        <p className="text-sm font-semibold text-slate-600 dark:text-slate-200">
          Upcoming events
        </p>
        {loading && (
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-2">Loading...</p>
        )}
        {!loading && events.length === 0 && (
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-2">
            No events scheduled yet.
          </p>
        )}
        <ul className="mt-3 space-y-2">
          {events.map((event) => (
            <li
              key={event.id}
              className="rounded-2xl border border-slate-200/70 bg-white/70 px-4 py-3 text-sm dark:border-white/10 dark:bg-slate-900/40"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="font-semibold text-slate-900 dark:text-white">{event.title}</p>
                <span className="text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-300">
                  {new Date(event.event_date).toLocaleDateString(undefined, {
                    month: 'short',
                    day: 'numeric',
                  })}
                </span>
              </div>
              {event.description && (
                <p className="text-xs text-slate-500 dark:text-slate-300">{event.description}</p>
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}



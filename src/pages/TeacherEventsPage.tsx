import { useEffect, useState, FormEvent } from 'react'
import { useAuth } from '../context/AuthContext'
import { teacherEventsApi } from '../supabase/db/teacherEventsApi'
import type { TeacherEvent } from '../types'
import { Loader2, Trash2, Edit2 } from 'lucide-react'

export const TeacherEventsPage = () => {
  const { profile, role } = useAuth()
  const teacherId = profile?.id

  const [events, setEvents] = useState<TeacherEvent[]>([])
  const [loading, setLoading] = useState(true)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [success, setSuccess] = useState<string | null>(null)
  const [editingId, setEditingId] = useState<string | null>(null)

  const [form, setForm] = useState({
    title: '',
    description: '',
    eventDate: '',
  })

  const loadEvents = async () => {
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
  }

  useEffect(() => {
    loadEvents()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [teacherId])

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (!teacherId) return
    if (!form.eventDate) {
      setError('Please choose an event date.')
      return
    }
    try {
      setSubmitting(true)
      setError(null)
      setSuccess(null)

      if (editingId) {
        await teacherEventsApi.updateEvent(editingId, {
          title: form.title.trim(),
          description: form.description.trim(),
          event_date: form.eventDate,
        })
        setSuccess('Event updated successfully.')
      } else {
        await teacherEventsApi.createEvent({
          teacher_id: teacherId,
          title: form.title.trim(),
          description: form.description.trim(),
          event_date: form.eventDate,
        })
        setSuccess('Event created successfully.')
      }

      setForm({ title: '', description: '', eventDate: '' })
      setEditingId(null)
      await loadEvents()
    } catch (err: any) {
      setError(err.message ?? 'Unable to save event')
    } finally {
      setSubmitting(false)
    }
  }

  const handleEdit = (event: TeacherEvent) => {
    setEditingId(event.id)
    setForm({
      title: event.title,
      description: event.description ?? '',
      eventDate: event.event_date,
    })
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleDelete = async (id: string) => {
    if (!window.confirm('Delete this event?')) return
    try {
      await teacherEventsApi.deleteEvent(id)
      setEvents((prev) => prev.filter((e) => e.id !== id))
    } catch (err: any) {
      setError(err.message ?? 'Failed to delete event')
    }
  }

  if (role !== 'teacher') {
    return (
      <div className="space-y-4">
        <h1 className="text-2xl font-bold">Teacher Events</h1>
        <p className="text-sm text-slate-500 dark:text-slate-300">
          Only teachers can manage events.
        </p>
      </div>
    )
  }

  return (
    <div className="space-y-8">
      <header>
        <h1 className="text-3xl font-bold text-slate-900 dark:text-white">Manage Events</h1>
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
          Plan campus events that students will see in real-time in their calendar.
        </p>
      </header>

      <section className="glass-panel space-y-4 p-6">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-white">
          {editingId ? 'Edit Event' : 'Create Event'}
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
              className="mt-1 w-full rounded-2xl border border-slate-200/80 bg-transparent px-4 py-2.5 text-base focus:border-slate-900 focus:outline-none dark:border-white/15"
              placeholder="Tech Talk: Building with Supabase"
            />
          </div>
          <div>
            <label className="text-sm font-medium text-slate-700 dark:text-slate-200">
              Description
            </label>
            <textarea
              value={form.description}
              onChange={(e) =>
                setForm((prev) => ({ ...prev, description: e.target.value }))
              }
              required
              rows={3}
              className="mt-1 w-full rounded-2xl border border-slate-200/80 bg-transparent px-4 py-3 text-base focus:border-slate-900 focus:outline-none dark:border-white/15"
              placeholder="Describe the event, speakers, and expectations..."
            />
          </div>
          <div>
            <label className="text-sm font-medium text-slate-700 dark:text-slate-200">
              Date
            </label>
            <input
              type="date"
              value={form.eventDate}
              onChange={(e) =>
                setForm((prev) => ({ ...prev, eventDate: e.target.value }))
              }
              required
              className="mt-1 w-full rounded-2xl border border-slate-200/80 bg-transparent px-4 py-2.5 text-base focus:border-slate-900 focus:outline-none dark:border-white/15"
            />
          </div>
          <button
            type="submit"
            disabled={submitting}
            className="inline-flex items-center gap-2 rounded-2xl bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-emerald-600/40 transition hover:bg-emerald-500 disabled:opacity-60"
          >
            {submitting ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" /> Saving
              </>
            ) : editingId ? (
              'Update Event'
            ) : (
              'Create Event'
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
          Your Events
        </h2>
        {loading ? (
          <div className="flex items-center gap-2 text-sm text-slate-500 dark:text-slate-300">
            <Loader2 className="h-4 w-4 animate-spin" /> Loading...
          </div>
        ) : events.length === 0 ? (
          <p className="text-sm text-slate-500 dark:text-slate-300">
            You haven’t scheduled any events yet.
          </p>
        ) : (
          <ul className="space-y-3">
            {events.map((event) => (
              <li
                key={event.id}
                className="rounded-2xl border border-slate-200/70 bg-white/80 px-4 py-3 text-sm dark:border-white/10 dark:bg-slate-900/40"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <p className="font-semibold text-slate-900 dark:text-white">
                      {event.title}
                    </p>
                    <p className="text-xs text-slate-500 dark:text-slate-300 line-clamp-2">
                      {event.description}
                    </p>
                    <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                      {new Date(event.event_date).toLocaleDateString(undefined, {
                        month: 'short',
                        day: 'numeric',
                        year: 'numeric',
                      })}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => handleEdit(event)}
                      className="inline-flex items-center gap-1 rounded-full border border-slate-300 px-3 py-1 text-xs font-semibold text-slate-700 hover:bg-slate-100 dark:border-white/20 dark:text-slate-200 dark:hover:bg-slate-800"
                    >
                      <Edit2 className="h-3 w-3" /> Edit
                    </button>
                    <button
                      onClick={() => handleDelete(event.id)}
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



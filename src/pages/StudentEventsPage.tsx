import { useEffect, useState } from 'react'
import { useAuth } from '../context/AuthContext'
import { teacherEventsApi } from '../supabase/db/teacherEventsApi'
import type { TeacherEvent } from '../types'
import { Loader2 } from 'lucide-react'
import { StudentEventCalendar } from '../components/StudentEventCalendar'

export const StudentEventsPage = () => {
  const { role } = useAuth()
  const [events, setEvents] = useState<TeacherEvent[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const load = async () => {
      try {
        setLoading(true)
        const data = await teacherEventsApi.getAllEvents()
        setEvents(data)
        setError(null)
      } catch (err: any) {
        setError(err.message ?? 'Failed to load events')
      } finally {
        setLoading(false)
      }
    }
    load()
  }, [])

  return (
    <div className="space-y-8">
      <header>
        <h1 className="text-3xl font-bold text-slate-900 dark:text-white">Events</h1>
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
          Browse upcoming campus events in a calendar and list view.
        </p>
      </header>

      {/* Calendar + grouped list */}
      <StudentEventCalendar />

      {/* Flat list view */}
      <section className="glass-panel p-6">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-white mb-3">
          All upcoming events
        </h2>
        {loading && (
          <div className="flex items-center gap-2 text-sm text-slate-500 dark:text-slate-300">
            <Loader2 className="h-4 w-4 animate-spin" /> Loading events...
          </div>
        )}
        {error && !loading && (
          <p className="text-sm font-medium text-rose-600 dark:text-rose-400">{error}</p>
        )}
        {!loading && !error && events.length === 0 && (
          <p className="text-sm text-slate-500 dark:text-slate-300">
            No events have been scheduled yet.
          </p>
        )}
        <ul className="mt-2 space-y-3">
          {events.map((event) => (
            <li
              key={event.id}
              className="rounded-2xl border border-slate-200/70 bg-white/80 px-4 py-3 text-sm dark:border-white/10 dark:bg-slate-900/40"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="font-semibold text-slate-900 dark:text-white">
                  {event.title}
                </p>
                <span className="text-xs text-slate-500 dark:text-slate-400">
                  {new Date(event.event_date).toLocaleDateString(undefined, {
                    month: 'short',
                    day: 'numeric',
                    year: 'numeric',
                  })}
                </span>
              </div>
              {event.description && (
                <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">
                  {event.description}
                </p>
              )}
            </li>
          ))}
        </ul>
      </section>
    </div>
  )
}



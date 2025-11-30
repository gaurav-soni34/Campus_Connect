import { useEffect, useMemo, useState } from 'react'
import { CalendarDays, Loader2 } from 'lucide-react'
import { supabase } from '../lib/supabaseClient'
import { teacherEventsApi } from '../supabase/db/teacherEventsApi'
import type { TeacherEvent } from '../types'
import { useAuth } from '../context/AuthContext'

const groupEventsByDate = (events: TeacherEvent[]) => {
  return events.reduce<Record<string, TeacherEvent[]>>((acc, event) => {
    const key = event.event_date
    if (!acc[key]) acc[key] = []
    acc[key].push(event)
    return acc
  }, {})
}

export const StudentEventCalendar = () => {
  const { role } = useAuth()
  const [events, setEvents] = useState<TeacherEvent[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const loadEvents = async () => {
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

  useEffect(() => {
    loadEvents()
    const channel = supabase
      .channel('teacher-events-calendar')
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: 'teacher_events' },
        () => {
          loadEvents()
        }
      )
      .subscribe()

    return () => {
      supabase.removeChannel(channel)
    }
  }, [])

  const grouped = useMemo(() => groupEventsByDate(events), [events])
  const sortedDates = useMemo(
    () => Object.keys(grouped).sort((a, b) => a.localeCompare(b)),
    [grouped]
  )

  if (role !== 'student') return null

  return (
    <section className="glass-panel p-6">
      <header className="flex items-center gap-3">
        <div className="rounded-2xl bg-slate-900/5 p-3 dark:bg-white/10">
          <CalendarDays className="h-6 w-6 text-slate-900 dark:text-white" />
        </div>
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-slate-500 dark:text-slate-300">
            Student calendar
          </p>
          <h2 className="text-2xl font-semibold">Upcoming campus events</h2>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Updates arrive in real-time—no refresh required.
          </p>
        </div>
      </header>

      {loading && (
        <div className="mt-6 flex items-center gap-2 text-sm text-slate-500 dark:text-slate-300">
          <Loader2 className="h-4 w-4 animate-spin" /> Loading events...
        </div>
      )}
      {error && (
        <p className="mt-4 text-sm font-medium text-rose-600 dark:text-rose-400">{error}</p>
      )}
      {!loading && !error && events.length === 0 && (
        <p className="mt-4 text-sm text-slate-500 dark:text-slate-300">
          No events posted yet. Check back soon!
        </p>
      )}

      <div className="mt-6 space-y-6">
        {sortedDates.map((date) => (
          <div key={date} className="space-y-3">
            <div className="flex items-center gap-3">
              <div className="rounded-full bg-slate-900/5 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-slate-600 dark:bg-white/10 dark:text-white">
                {new Date(date).toLocaleDateString(undefined, {
                  weekday: 'short',
                  month: 'short',
                  day: 'numeric',
                })}
              </div>
              <span className="h-px flex-1 bg-slate-200 dark:bg-white/10" />
            </div>
            <div className="space-y-2">
              {grouped[date].map((event) => (
                <article
                  key={event.id}
                  className="rounded-2xl border border-slate-200/70 bg-white/80 p-4 shadow-sm transition hover:border-slate-300 dark:border-white/10 dark:bg-slate-900/40"
                >
                  <h3 className="text-base font-semibold text-slate-900 dark:text-white">
                    {event.title}
                  </h3>
                  {event.description && (
                    <p className="text-sm text-slate-600 dark:text-slate-300">
                      {event.description}
                    </p>
                  )}
                </article>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}



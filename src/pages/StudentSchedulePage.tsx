import { useEffect, useMemo, useState } from 'react'
import { useAuth } from '../context/AuthContext'
import { teacherSchedulesApi } from '../supabase/db/teacherSchedulesApi'
import type { TeacherSchedule } from '../types'
import { supabase } from '../lib/supabaseClient'
import { CalendarDays, Loader2, Bell } from 'lucide-react'
import { SaathiAssistant } from '../components/SaathiAssistant'

const typeStyles: Record<string, string> = {
  class: 'border-emerald-200 bg-emerald-50/70 dark:border-emerald-500/20 dark:bg-emerald-500/5',
  exam: 'border-amber-200 bg-amber-50/70 dark:border-amber-500/20 dark:bg-amber-500/5',
  activity: 'border-sky-200 bg-sky-50/70 dark:border-sky-500/20 dark:bg-sky-500/5',
}

const typeLabels: Record<string, string> = {
  class: 'Class',
  exam: 'Exam',
  activity: 'Extracurricular',
}

const groupByDate = (items: TeacherSchedule[]) => {
  return items.reduce<Record<string, TeacherSchedule[]>>((acc, item) => {
    const key = item.start_time.slice(0, 10)
    if (!acc[key]) acc[key] = []
    acc[key].push(item)
    return acc
  }, {})
}

export const StudentSchedulePage = () => {
  const { role } = useAuth()
  const [entries, setEntries] = useState<TeacherSchedule[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const loadEntries = async () => {
    try {
      setLoading(true)
      const data = await teacherSchedulesApi.getAllSchedules()
      setEntries(data)
      setError(null)
    } catch (err: any) {
      setError(err.message ?? 'Failed to load schedule')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadEntries()
    const channel = supabase
      .channel('teacher-schedules-feed')
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: 'teacher_schedules' },
        () => loadEntries()
      )
      .subscribe()
    return () => {
      supabase.removeChannel(channel)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const grouped = useMemo(() => groupByDate(entries), [entries])
  const sortedDates = useMemo(() => Object.keys(grouped).sort(), [grouped])
  const nextThree = useMemo(() => {
    const future = entries
      .slice()
      .filter((item) => new Date(item.end_time) >= new Date())
      .sort((a, b) => new Date(a.start_time).getTime() - new Date(b.start_time).getTime())
    return future.slice(0, 3)
  }, [entries])

  return (
    <div className="space-y-8">
      <header>
        <h1 className="text-3xl font-bold text-slate-900 dark:text-white">Integrated Calendar</h1>
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
          Track classes, exams, and extracurricular activities with live updates and reminders.
        </p>
      </header>

      <section className="glass-panel p-6">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-white mb-3">
          Upcoming highlights
        </h2>
        {loading ? (
          <div className="flex items-center gap-2 text-sm text-slate-500 dark:text-slate-300">
            <Loader2 className="h-4 w-4 animate-spin" /> Loading schedule...
          </div>
        ) : nextThree.length === 0 ? (
          <p className="text-sm text-slate-500 dark:text-slate-300">
            No upcoming entries at the moment.
          </p>
        ) : (
          <div className="grid gap-3 md:grid-cols-3">
            {nextThree.map((item) => (
              <article
                key={item.id}
                className={`rounded-2xl border px-4 py-3 text-sm shadow-sm ${typeStyles[item.schedule_type]}`}
              >
                <p className="text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-300">
                  {typeLabels[item.schedule_type]}
                </p>
                <h3 className="mt-1 text-base font-semibold text-slate-900 dark:text-white">
                  {item.title}
                </h3>
                {item.description && (
                  <p className="text-xs text-slate-600 dark:text-slate-300 line-clamp-2">
                    {item.description}
                  </p>
                )}
                <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">
                  {new Date(item.start_time).toLocaleString(undefined, {
                    weekday: 'short',
                    month: 'short',
                    day: 'numeric',
                    hour: '2-digit',
                    minute: '2-digit',
                  })}
                </p>
                {item.reminder_minutes > 0 && (
                  <span className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-slate-500 dark:text-slate-300">
                    <Bell className="h-3 w-3" />
                    Reminder {item.reminder_minutes} min early
                  </span>
                )}
              </article>
            ))}
          </div>
        )}
      </section>

      <section className="glass-panel p-6">
        <header className="flex items-center gap-3">
          <div className="rounded-2xl bg-slate-900/5 p-3 dark:bg-white/10">
            <CalendarDays className="h-6 w-6 text-slate-900 dark:text-white" />
          </div>
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-slate-500 dark:text-slate-300">
              Calendar
            </p>
            <h2 className="text-2xl font-semibold">All scheduled items</h2>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Live updates arrive instantly—no page refresh required.
            </p>
          </div>
        </header>

        {error && (
          <p className="mt-4 text-sm font-medium text-rose-600 dark:text-rose-400">{error}</p>
        )}

        {!loading && !error && sortedDates.length === 0 && (
          <p className="mt-4 text-sm text-slate-500 dark:text-slate-300">
            No schedule entries have been posted yet.
          </p>
        )}

        <div className="mt-6 space-y-6">
          {sortedDates.map((date) => (
            <div key={date} className="space-y-3">
              <div className="flex items-center gap-3">
                <div className="rounded-full bg-slate-900/5 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-slate-600 dark:bg-white/10 dark:text-white">
                  {new Date(date).toLocaleDateString(undefined, {
                    weekday: 'long',
                    month: 'short',
                    day: 'numeric',
                  })}
                </div>
                <span className="h-px flex-1 bg-slate-200 dark:bg-white/10" />
              </div>
              <div className="space-y-2">
                {grouped[date]
                  .slice()
                  .sort((a, b) => new Date(a.start_time).getTime() - new Date(b.start_time).getTime())
                  .map((item) => (
                    <article
                      key={item.id}
                      className={`rounded-2xl border px-4 py-3 text-sm shadow-sm transition hover:border-slate-300 dark:hover:border-white/30 ${typeStyles[item.schedule_type]}`}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <p className="font-semibold text-slate-900 dark:text-white">{item.title}</p>
                        <span className="text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-300">
                          {typeLabels[item.schedule_type]}
                        </span>
                      </div>
                      {item.description && (
                        <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">
                          {item.description}
                        </p>
                      )}
                      <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">
                        {new Date(item.start_time).toLocaleTimeString(undefined, {
                          hour: '2-digit',
                          minute: '2-digit',
                        })}{' '}
                        -{' '}
                        {new Date(item.end_time).toLocaleTimeString(undefined, {
                          hour: '2-digit',
                          minute: '2-digit',
                        })}
                      </p>
                      {item.reminder_minutes > 0 && (
                        <div className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-slate-500 dark:text-slate-300">
                          <Bell className="h-3 w-3" />
                          Reminder {item.reminder_minutes} min ahead
                        </div>
                      )}
                    </article>
                  ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="glass-panel p-6">
        <SaathiAssistant audience="student" />
      </section>
    </div>
  )
}



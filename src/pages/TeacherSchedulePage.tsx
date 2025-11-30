import { FormEvent, useEffect, useState } from 'react'
import { useAuth } from '../context/AuthContext'
import { teacherSchedulesApi } from '../supabase/db/teacherSchedulesApi'
import type { ScheduleType, TeacherSchedule } from '../types'
import { Loader2, Edit2, Trash2, Bell } from 'lucide-react'
import { SaathiAssistant } from '../components/SaathiAssistant'

const scheduleLabels: Record<ScheduleType, string> = {
  class: 'Class',
  exam: 'Exam',
  activity: 'Activity',
}

const scheduleColors: Record<ScheduleType, string> = {
  class: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300',
  exam: 'bg-amber-100 text-amber-700 dark:bg-amber-500/10 dark:text-amber-300',
  activity: 'bg-sky-100 text-sky-700 dark:bg-sky-500/10 dark:text-sky-300',
}

const reminderOptions = [
  { label: 'No reminder', value: 0 },
  { label: '10 minutes before', value: 10 },
  { label: '30 minutes before', value: 30 },
  { label: '1 hour before', value: 60 },
  { label: '1 day before', value: 24 * 60 },
]

export const TeacherSchedulePage = () => {
  const { profile, role } = useAuth()
  const teacherId = profile?.id

  const [schedules, setSchedules] = useState<TeacherSchedule[]>([])
  const [loading, setLoading] = useState(true)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [success, setSuccess] = useState<string | null>(null)
  const [editingId, setEditingId] = useState<string | null>(null)

  const [form, setForm] = useState({
    title: '',
    description: '',
    scheduleType: 'class' as ScheduleType,
    startTime: '',
    endTime: '',
    reminderMinutes: 0,
  })

  const loadSchedules = async () => {
    if (!teacherId) return
    try {
      setLoading(true)
      const data = await teacherSchedulesApi.getTeacherSchedules(teacherId)
      setSchedules(data)
      setError(null)
    } catch (err: any) {
      setError(err.message ?? 'Failed to load schedule')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadSchedules()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [teacherId])

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!teacherId) return
    if (new Date(form.endTime) < new Date(form.startTime)) {
      setError('End time must be after start time.')
      return
    }
    try {
      setSubmitting(true)
      setError(null)
      setSuccess(null)
      if (editingId) {
        await teacherSchedulesApi.updateSchedule(editingId, {
          title: form.title.trim(),
          description: form.description.trim(),
          schedule_type: form.scheduleType,
          start_time: form.startTime,
          end_time: form.endTime,
          reminder_minutes: form.reminderMinutes,
        })
        setSuccess('Entry updated successfully.')
      } else {
        await teacherSchedulesApi.createSchedule({
          teacher_id: teacherId,
          title: form.title.trim(),
          description: form.description.trim(),
          schedule_type: form.scheduleType,
          start_time: form.startTime,
          end_time: form.endTime,
          reminder_minutes: form.reminderMinutes,
        })
        setSuccess('Entry added to schedule.')
      }

      setForm({
        title: '',
        description: '',
        scheduleType: 'class',
        startTime: '',
        endTime: '',
        reminderMinutes: 0,
      })
      setEditingId(null)
      await loadSchedules()
    } catch (err: any) {
      setError(err.message ?? 'Unable to save schedule entry')
    } finally {
      setSubmitting(false)
    }
  }

  const handleEdit = (item: TeacherSchedule) => {
    setEditingId(item.id)
    setForm({
      title: item.title,
      description: item.description ?? '',
      scheduleType: item.schedule_type,
      startTime: item.start_time.slice(0, 16),
      endTime: item.end_time.slice(0, 16),
      reminderMinutes: item.reminder_minutes,
    })
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleDelete = async (id: string) => {
    if (!window.confirm('Delete this schedule entry?')) return
    try {
      await teacherSchedulesApi.deleteSchedule(id)
      setSchedules((prev) => prev.filter((item) => item.id !== id))
    } catch (err: any) {
      setError(err.message ?? 'Failed to delete entry')
    }
  }

  if (role !== 'teacher') {
    return (
      <div className="space-y-4">
        <h1 className="text-2xl font-bold">Teacher Schedule</h1>
        <p className="text-sm text-slate-500 dark:text-slate-300">
          Only teachers can manage the integrated calendar.
        </p>
      </div>
    )
  }

  const upcoming = schedules
    .slice()
    .sort((a, b) => new Date(a.start_time).getTime() - new Date(b.start_time).getTime())

  return (
    <div className="space-y-8">
      <header>
        <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
          Integrated Schedule Planner
        </h1>
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
          Plan classes, exams, and activities with reminders students can see instantly.
        </p>
      </header>

      <section className="glass-panel space-y-4 p-6">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-white">
          {editingId ? 'Edit entry' : 'Add new entry'}
        </h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2">
            <div>
              <label className="text-sm font-medium text-slate-700 dark:text-slate-200">
                Title
              </label>
              <input
                value={form.title}
                onChange={(e) => setForm((prev) => ({ ...prev, title: e.target.value }))}
                required
                className="mt-1 w-full rounded-2xl border border-slate-200/80 bg-transparent px-4 py-2.5 text-base focus:border-slate-900 focus:outline-none dark:border-white/15"
                placeholder="Physics Lecture"
              />
            </div>
            <div>
              <label className="text-sm font-medium text-slate-700 dark:text-slate-200">
                Type
              </label>
              <select
                value={form.scheduleType}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, scheduleType: e.target.value as ScheduleType }))
                }
                className="mt-1 w-full rounded-2xl border border-slate-200/80 bg-transparent px-3 py-2 text-sm font-medium dark:border-white/15"
              >
                <option value="class">Class</option>
                <option value="exam">Exam</option>
                <option value="activity">Extracurricular</option>
              </select>
            </div>
          </div>

          <div>
            <label className="text-sm font-medium text-slate-700 dark:text-slate-200">
              Description
            </label>
            <textarea
              value={form.description}
              onChange={(e) => setForm((prev) => ({ ...prev, description: e.target.value }))}
              rows={3}
              className="mt-1 w-full rounded-2xl border border-slate-200/80 bg-transparent px-4 py-3 text-base focus:border-slate-900 focus:outline-none dark:border-white/15"
              placeholder="Topics, room number, special instructions..."
            />
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <div>
              <label className="text-sm font-medium text-slate-700 dark:text-slate-200">
                Starts
              </label>
              <input
                type="datetime-local"
                value={form.startTime}
                onChange={(e) => setForm((prev) => ({ ...prev, startTime: e.target.value }))}
                required
                className="mt-1 w-full rounded-2xl border border-slate-200/80 bg-transparent px-4 py-2.5 text-base focus:border-slate-900 focus:outline-none dark:border-white/15"
              />
            </div>
            <div>
              <label className="text-sm font-medium text-slate-700 dark:text-slate-200">
                Ends
              </label>
              <input
                type="datetime-local"
                value={form.endTime}
                onChange={(e) => setForm((prev) => ({ ...prev, endTime: e.target.value }))}
                required
                className="mt-1 w-full rounded-2xl border border-slate-200/80 bg-transparent px-4 py-2.5 text-base focus:border-slate-900 focus:outline-none dark:border-white/15"
              />
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <div>
              <label className="text-sm font-medium text-slate-700 dark:text-slate-200">
                Reminder
              </label>
              <select
                value={form.reminderMinutes}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, reminderMinutes: Number(e.target.value) }))
                }
                className="mt-1 w-full rounded-2xl border border-slate-200/80 bg-transparent px-3 py-2 text-sm font-medium dark:border-white/15"
              >
                {reminderOptions.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </div>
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
              'Update entry'
            ) : (
              'Add to calendar'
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
          Upcoming schedule
        </h2>
        {loading ? (
          <div className="flex items-center gap-2 text-sm text-slate-500 dark:text-slate-300">
            <Loader2 className="h-4 w-4 animate-spin" /> Loading entries...
          </div>
        ) : upcoming.length === 0 ? (
          <p className="text-sm text-slate-500 dark:text-slate-300">
            Nothing scheduled yet. Start by adding a class, exam, or activity.
          </p>
        ) : (
          <ul className="space-y-3">
            {upcoming.map((item) => (
              <li
                key={item.id}
                className="rounded-2xl border border-slate-200/70 bg-white/80 px-4 py-3 text-sm shadow-sm dark:border-white/10 dark:bg-slate-900/40"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-3">
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-semibold ${scheduleColors[item.schedule_type]}`}
                    >
                      {scheduleLabels[item.schedule_type]}
                    </span>
                    <p className="font-semibold text-slate-900 dark:text-white">{item.title}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    {item.reminder_minutes > 0 && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-slate-900/5 px-3 py-1 text-xs font-semibold text-slate-600 dark:bg-white/5 dark:text-white/80">
                        <Bell className="h-3 w-3" />
                        Reminder {item.reminder_minutes} min prior
                      </span>
                    )}
                    <button
                      onClick={() => handleEdit(item)}
                      className="inline-flex items-center gap-1 rounded-full border border-slate-300 px-3 py-1 text-xs font-semibold text-slate-700 hover:bg-slate-100 dark:border-white/20 dark:text-slate-200 dark:hover:bg-slate-800"
                    >
                      <Edit2 className="h-3 w-3" /> Edit
                    </button>
                    <button
                      onClick={() => handleDelete(item.id)}
                      className="inline-flex items-center gap-1 rounded-full border border-rose-500 px-3 py-1 text-xs font-semibold text-rose-600 hover:bg-rose-50 dark:border-rose-400 dark:text-rose-300 dark:hover:bg-rose-500/10"
                    >
                      <Trash2 className="h-3 w-3" /> Delete
                    </button>
                  </div>
                </div>
                {item.description && (
                  <p className="mt-2 text-xs text-slate-600 dark:text-slate-300">{item.description}</p>
                )}
                <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">
                  {new Date(item.start_time).toLocaleString(undefined, {
                    weekday: 'short',
                    month: 'short',
                    day: 'numeric',
                    hour: '2-digit',
                    minute: '2-digit',
                  })}{' '}
                  —{' '}
                  {new Date(item.end_time).toLocaleString(undefined, {
                    hour: '2-digit',
                    minute: '2-digit',
                  })}
                </p>
              </li>
            ))}
          </ul>
        )}
      </section>

      <section className="glass-panel p-6">
        <SaathiAssistant audience="teacher" />
      </section>
    </div>
  )
}



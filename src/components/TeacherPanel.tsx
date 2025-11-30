import { useState } from 'react'
import type { FormEvent } from 'react'
import { motion } from 'framer-motion'
import { useAuth } from '../context/AuthContext'
import { useCampusStore } from '../store/campusStore'

export const TeacherPanel = () => {
  const { profile } = useAuth()
  const { addEventDraft } = useCampusStore()
  const [form, setForm] = useState({
    title: '',
    description: '',
  })

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!form.title.trim() || !form.description.trim()) return
    addEventDraft({
      title: form.title,
      description: form.description,
      created_by: profile?.id ?? 'u-teacher',
    })
    setForm({ title: '', description: '' })
  }

  return (
    <motion.section
      className="glass-panel p-6"
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
    >
      <header className="mb-6">
        <p className="text-xs uppercase tracking-wide text-slate-500 dark:text-slate-300">
          Faculty Workspace
        </p>
        <h2 className="text-2xl font-semibold">Draft an Event</h2>
        <p className="text-sm text-slate-500 dark:text-slate-400">
          Submissions move into the pending queue. Admin approval makes them visible to students.
        </p>
      </header>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="text-sm font-medium text-slate-600 dark:text-slate-200">
            Title
          </label>
          <input
            value={form.title}
            onChange={(event) =>
              setForm((prev) => ({ ...prev, title: event.target.value }))
            }
            className="mt-1 w-full rounded-2xl border border-slate-200/80 bg-transparent px-4 py-2.5 text-base shadow-inner focus:border-brand focus:outline-none dark:border-white/15"
            placeholder="Generative AI Jam Session"
            required
          />
        </div>
        <div>
          <label className="text-sm font-medium text-slate-600 dark:text-slate-200">
            Description
          </label>
          <textarea
            value={form.description}
            onChange={(event) =>
              setForm((prev) => ({ ...prev, description: event.target.value }))
            }
            className="mt-1 w-full rounded-2xl border border-slate-200/80 bg-transparent px-4 py-3 text-base shadow-inner focus:border-brand focus:outline-none dark:border-white/15"
            rows={4}
            placeholder="Share agenda, speakers, and any prep students should do."
            required
          />
        </div>
        <button
          type="submit"
          className="w-full rounded-2xl bg-brand px-4 py-3 text-base font-semibold text-white shadow-lg shadow-brand/40 transition hover:bg-brand-dark"
        >
          Submit for Approval
        </button>
      </form>
    </motion.section>
  )
}


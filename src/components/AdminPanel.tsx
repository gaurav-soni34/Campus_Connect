import { useState } from 'react'
import { motion } from 'framer-motion'
import type { Variants } from 'framer-motion'
import { useCampusStore } from '../store/campusStore'
import { supabase } from '../lib/supabaseClient'

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.08, type: 'spring' as const, stiffness: 90 },
  }),
}

export const AdminPanel = () => {
  const { users, events, toggleUserApproval, toggleEventApproval } =
    useCampusStore()
  const [feedback, setFeedback] = useState<string | null>(null)

  const handleEventToggle = async (id: string) => {
    const updated = toggleEventApproval(id)
    if (!updated) return
    if (updated.is_approved) {
      try {
        await supabase.functions.invoke('event-approved-email', {
          body: { record: { id: updated.id, is_approved: true } },
        })
        setFeedback(`Notification queued for “${updated.title}”.`)
      } catch (error) {
        console.warn('Unable to trigger email', error)
        setFeedback(`“${updated.title}” approved locally. Email failed.`)
      }
    } else {
      setFeedback(`“${updated.title}” moved back to pending.`)
    }
  }

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <motion.section
        className="glass-panel p-6"
        variants={cardVariants}
        custom={0}
        initial="hidden"
        animate="visible"
      >
        <header className="mb-4 flex items-center justify-between">
          <div>
            <p className="text-xs uppercase tracking-wide text-slate-500 dark:text-slate-400">
              Approval Gate
            </p>
            <h2 className="text-xl font-semibold">User Directory</h2>
          </div>
        </header>
        {feedback && (
          <p className="mb-4 rounded-xl bg-slate-50 px-4 py-2 text-sm text-slate-500 dark:bg-slate-900/60 dark:text-slate-300">
            {feedback}
          </p>
        )}
        <div className="overflow-auto">
          <table className="min-w-full text-sm">
            <thead>
              <tr className="text-left text-slate-500 dark:text-slate-300">
                <th className="pb-2">Name</th>
                <th className="pb-2">Role</th>
                <th className="pb-2">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-white/5">
              {users.map((user) => (
                <tr key={user.id} className="align-top">
                  <td className="py-3 font-medium">{user.name}</td>
                  <td className="py-3 capitalize text-slate-500 dark:text-slate-400">
                    {user.role}
                  </td>
                  <td className="py-3">
                    <button
                      onClick={() => toggleUserApproval(user.id)}
                      className={`rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-wide ${
                        user.isApproved
                          ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-300'
                          : 'bg-amber-500/10 text-amber-600 dark:text-amber-300'
                      }`}
                    >
                      {user.isApproved ? 'Approved' : 'Pending'}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </motion.section>

      <motion.section
        className="glass-panel p-6"
        variants={cardVariants}
        custom={1}
        initial="hidden"
        animate="visible"
      >
        <header className="mb-4 flex items-center justify-between">
          <div>
            <p className="text-xs uppercase tracking-wide text-slate-500 dark:text-slate-400">
              Events Queue
            </p>
            <h2 className="text-xl font-semibold">Faculty Submissions</h2>
          </div>
        </header>
        <div className="space-y-4">
          {events.map((event) => (
            <motion.article
              key={event.id}
              layout
              className="rounded-2xl border border-slate-200/60 p-4 dark:border-white/10"
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h3 className="text-lg font-semibold">{event.title}</h3>
                  <p className="text-sm text-slate-500 dark:text-slate-300">
                    {event.description}
                  </p>
                </div>
                <button
                  onClick={() => handleEventToggle(event.id)}
                  className={`rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-wide ${
                    event.is_approved
                      ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-300'
                      : 'bg-amber-500/10 text-amber-600 dark:text-amber-300'
                  }`}
                >
                  {event.is_approved ? 'Approved' : 'Pending'}
                </button>
              </div>
            </motion.article>
          ))}
        </div>
      </motion.section>
    </div>
  )
}


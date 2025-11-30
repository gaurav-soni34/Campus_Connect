import { useState } from 'react'
import type { ChangeEvent } from 'react'
import { motion } from 'framer-motion'
import { useCampusStore } from '../store/campusStore'

export const StudentPreview = () => {
  const { events, addLibraryRequest, libraryRequests } = useCampusStore()
  const [title, setTitle] = useState('')

  const approvedEvents = events.filter((event) => event.is_approved)

  const handleRequest = () => {
    if (!title.trim()) return
    addLibraryRequest(title.trim())
    setTitle('')
  }

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <motion.section
        className="glass-panel p-6"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <header className="mb-4">
          <p className="text-xs uppercase tracking-[0.3em] text-slate-500 dark:text-slate-300">
            Approved Feed
          </p>
          <h2 className="text-2xl font-semibold">Events & Announcements</h2>
        </header>
        <div className="space-y-3">
          {approvedEvents.map((event) => (
            <motion.article
              key={event.id}
              layout
              className="rounded-2xl border border-slate-200/60 bg-white/70 p-4 dark:border-white/10 dark:bg-slate-900/50"
            >
              <h3 className="text-lg font-semibold text-slate-900 dark:text-white">
                {event.title}
              </h3>
              <p className="text-sm text-slate-500 dark:text-slate-300">
                {event.description}
              </p>
            </motion.article>
          ))}
          {approvedEvents.length === 0 && (
            <p className="text-sm text-slate-500 dark:text-slate-300">
              No approved content yet.
            </p>
          )}
        </div>
      </motion.section>

      <motion.section
        className="glass-panel p-6"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <header className="mb-4">
          <p className="text-xs uppercase tracking-[0.3em] text-slate-500 dark:text-slate-300">
            Smart Library
          </p>
          <h2 className="text-2xl font-semibold">Request a Book</h2>
        </header>
        <div className="space-y-3">
          <div>
            <input
              value={title}
              onChange={(event: ChangeEvent<HTMLInputElement>) =>
                setTitle(event.target.value)
              }
              placeholder="Creative Selection"
              className="w-full rounded-2xl border border-slate-200/70 bg-transparent px-4 py-3 text-base focus:border-brand focus:outline-none dark:border-white/10"
            />
            <button
              onClick={handleRequest}
              className="mt-3 w-full rounded-2xl bg-slate-900 px-4 py-3 text-sm font-semibold text-white shadow-lg shadow-slate-900/40 transition hover:bg-brand"
            >
              Request Book
            </button>
          </div>
          <div>
            <p className="text-xs uppercase tracking-wide text-slate-500 dark:text-slate-300">
              Latest requests
            </p>
            <ul className="mt-2 space-y-2 text-sm">
              {libraryRequests.slice(0, 4).map((req) => (
                <li
                  key={req.id}
                  className="rounded-xl border border-slate-200/60 px-3 py-2 dark:border-white/10"
                >
                  <div className="font-medium text-slate-900 dark:text-white">
                    {req.book_name}
                  </div>
                  <div className="text-xs uppercase tracking-wide text-slate-500 dark:text-slate-400">
                    {req.status}
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </motion.section>
    </div>
  )
}


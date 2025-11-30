import { motion } from 'framer-motion'
import { useCampusStore } from '../store/campusStore'

const featured = [
  {
    title: 'Design Huddle',
    meta: 'Updated hourly',
    desc: 'Curated design research papers and creative briefs.',
  },
  {
    title: 'Deep Learning Shelf',
    meta: '12 GPU-bound slots',
    desc: 'Reserve lab compute and borrow high-demand AI titles.',
  },
  {
    title: 'Makerspace Vault',
    meta: 'Tools & wearables',
    desc: 'Borrow sensors, VR headsets, and prototyping kits.',
  },
]

export const LibraryShowcase = () => {
  const { libraryRequests } = useCampusStore()

  return (
    <section className="glass-panel grid gap-6 p-6 lg:grid-cols-[2fr,1fr]">
      <div>
        <p className="text-xs uppercase tracking-[0.3em] text-slate-500 dark:text-slate-300">
          Library Spotlight
        </p>
        <h2 className="text-2xl font-semibold">Resources trending this week</h2>
        <div className="mt-4 grid gap-4 md:grid-cols-3">
          {featured.map((item) => (
            <motion.article
              key={item.title}
              whileHover={{ y: -6 }}
              className="rounded-2xl border border-slate-200/60 bg-white/70 p-4 shadow-sm dark:border-white/10 dark:bg-slate-900/40"
            >
              <p className="text-xs uppercase tracking-wide text-slate-500 dark:text-slate-300">
                {item.meta}
              </p>
              <h3 className="text-lg font-semibold">{item.title}</h3>
              <p className="text-sm text-slate-500 dark:text-slate-300">
                {item.desc}
              </p>
            </motion.article>
          ))}
        </div>
      </div>
      <div className="rounded-2xl border border-slate-200/60 bg-white/70 p-4 dark:border-white/10 dark:bg-slate-900/40">
        <p className="text-xs uppercase tracking-[0.3em] text-slate-500 dark:text-slate-300">
          Live Queue
        </p>
        <h3 className="text-lg font-semibold">Recent book requests</h3>
        <ul className="mt-4 space-y-3 text-sm">
          {libraryRequests.slice(0, 5).map((req) => (
            <li key={req.id} className="rounded-xl border border-slate-100 px-3 py-2 dark:border-white/10">
              <p className="font-semibold text-slate-900 dark:text-white">{req.book_name}</p>
              <p className="text-xs uppercase tracking-wide text-slate-500 dark:text-slate-300">
                {req.status}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}


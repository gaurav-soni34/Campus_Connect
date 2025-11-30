import { motion } from 'framer-motion'
import { ThemeToggle } from './ThemeToggle'
import { RoleSwitcher } from './RoleSwitcher'

export const Hero = () => {
  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-sm uppercase tracking-[0.3em] text-brand">
            Campus Connect · MVP
          </p>
          <h1 className="mt-2 text-4xl font-black leading-tight text-slate-900 dark:text-white">
            Unified approvals, analytics, and student delight.
          </h1>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <RoleSwitcher />
          <ThemeToggle />
        </div>
      </div>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-panel grid gap-6 p-6 md:grid-cols-3"
      >
        {[
          {
            label: 'Avg. Mock Test Score',
            value: '82%',
            caption: 'Auto-updates via SQL trigger',
          },
          {
            label: 'Approvals this week',
            value: '14',
            caption: 'Students and events unlocked',
          },
          {
            label: 'Library requests',
            value: '32',
            caption: 'Queued with NativeWind UI',
          },
        ].map((stat) => (
          <div key={stat.label}>
            <p className="text-xs uppercase tracking-wide text-slate-500 dark:text-slate-400">
              {stat.label}
            </p>
            <p className="text-3xl font-semibold text-slate-900 dark:text-white">
              {stat.value}
            </p>
            <p className="text-sm text-slate-500 dark:text-slate-300">
              {stat.caption}
            </p>
          </div>
        ))}
      </motion.div>
    </div>
  )
}


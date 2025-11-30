import { motion } from 'framer-motion'

export const ApprovalGate = () => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    className="glass-panel flex flex-col gap-3 p-6 text-slate-600 dark:text-slate-100"
  >
    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-amber-500">
      Awaiting Verification
    </p>
    <h2 className="text-2xl font-semibold">
      Your account has been submitted for approval
    </h2>
    <p className="text-sm text-slate-500 dark:text-slate-300">
      Once an administrator marks you as active, you&apos;ll gain access to content,
      resource booking, and collaborative spaces.
    </p>
  </motion.div>
)


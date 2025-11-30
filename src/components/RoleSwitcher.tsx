import { useAuth } from '../context/AuthContext'
import type { UserRole } from '../types'

const roles: UserRole[] = ['admin', 'teacher', 'student']

export const RoleSwitcher = () => {
  const { profile, role, setMockRole } = useAuth()

  if (profile) {
    return (
      <span className="inline-flex items-center rounded-full border border-emerald-400/60 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-emerald-600 dark:border-emerald-300/40 dark:text-emerald-200">
        {profile.role} · {profile.is_approved ? 'approved' : 'pending'}
      </span>
    )
  }

  return (
    <div className="flex gap-2 rounded-full bg-slate-100/60 p-1 text-xs font-medium dark:bg-white/10">
      {roles.map((type) => (
        <button
          key={type}
          onClick={() => setMockRole(type)}
          className={`rounded-full px-3 py-1 capitalize transition ${
            role === type
              ? 'bg-white text-slate-900 shadow dark:bg-slate-900 dark:text-white'
              : 'text-slate-500 dark:text-slate-300'
          }`}
        >
          {type}
        </button>
      ))}
    </div>
  )
}


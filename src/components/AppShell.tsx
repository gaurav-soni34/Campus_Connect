import { Link, NavLink, Outlet } from 'react-router-dom'
import { ThemeToggle } from './ThemeToggle'
import { useAuth } from '../context/AuthContext'
import { StudentNoticePopup } from './StudentNoticePopup'

const links = [
  { to: '/dashboard', label: 'Dashboard' },
  { to: '/library', label: 'Library' },
]

export const AppShell = () => {
  const { profile, role, signOut } = useAuth()

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 via-white to-slate-100 text-slate-900 transition dark:from-slate-950 dark:via-slate-900 dark:to-slate-950 dark:text-white">
      <div className="mx-auto flex min-h-screen max-w-6xl flex-col px-4 pb-10 pt-6 lg:px-8">
        <header className="mb-8 flex flex-wrap items-center gap-4 rounded-3xl border border-white/70 bg-white/80 px-6 py-4 shadow-lg shadow-slate-900/5 dark:border-white/10 dark:bg-slate-900/60">
          <Link to="/dashboard" className="text-lg font-black tracking-tight">
            Campus Connect
          </Link>
          <nav className="flex flex-1 flex-wrap gap-2">
            {links.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                className={({ isActive }) =>
                  `rounded-full px-4 py-2 text-sm font-semibold transition ${
                    isActive
                      ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-900'
                      : 'text-slate-500 hover:text-slate-900 dark:text-slate-300'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </nav>
          <div className="flex items-center gap-3">
            <span className="rounded-full bg-slate-900/5 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-slate-500 dark:bg-white/10 dark:text-slate-200">
              {profile?.role ?? role}
            </span>
            <ThemeToggle />
            <button
              onClick={signOut}
              className="rounded-full border border-slate-200 px-4 py-1.5 text-sm font-semibold text-slate-600 transition hover:border-slate-300 hover:text-slate-900 dark:border-white/20 dark:text-slate-100"
            >
              Sign out
            </button>
          </div>
        </header>
        <StudentNoticePopup />
        <main className="flex-1 space-y-8">
          <Outlet />
        </main>
      </div>
    </div>
  )
}


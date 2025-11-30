import { Link, NavLink } from 'react-router-dom'
import { ThemeToggle } from './ThemeToggle'
import { useAuth } from '../context/AuthContext'
import { SVVVConnecLogo } from './SVVVConnecLogo'
import { ChevronDown } from 'lucide-react'
import { useState } from 'react'

const links = [
  { to: '/dashboard', label: 'Dashboard', icon: '📊' },
  { to: '/library', label: 'Library', icon: '📚' },
  { to: '/upcoming', label: 'Upcoming', icon: '📅' },
]

const roles = ['student', 'teacher', 'admin']

export const Navbar = () => {
  const { profile, role, signOut, setMockRole } = useAuth()
  const [roleDropdownOpen, setRoleDropdownOpen] = useState(false)

  const currentRole = profile?.role ?? role

  return (
    <div className="flex gap-6 mb-8">
      {/* Left Sidebar Navbar */}
      <aside className="w-64 rounded-3xl border border-white/70 bg-white/95 px-6 py-8 shadow-lg shadow-slate-900/5 backdrop-blur-sm dark:border-white/10 dark:bg-slate-900/95 h-fit sticky top-6">
        {/* Logo and Brand */}
        <Link to="/" className="flex items-center gap-3 transition hover:opacity-80 mb-8">
          <SVVVConnecLogo className="w-12 h-12" />
          <span className="text-lg font-black tracking-tight bg-gradient-to-r from-blue-600 to-purple-600 dark:from-blue-400 dark:to-purple-400 bg-clip-text text-transparent">
            SVVVCONNEC
          </span>
        </Link>

        {/* Role Selector Dropdown */}
        <div className="mb-8">
          <label className="text-xs font-semibold uppercase tracking-widest text-slate-500 dark:text-slate-400 block mb-2">
            Your Role
          </label>
          <div className="relative">
            <button
              onClick={() => setRoleDropdownOpen(!roleDropdownOpen)}
              className="w-full px-4 py-3 rounded-xl border border-blue-200 dark:border-blue-800 bg-gradient-to-r from-blue-50 to-purple-50 dark:from-slate-700/50 dark:to-slate-600/50 text-blue-700 dark:text-blue-300 font-semibold text-sm flex items-center justify-between hover:border-blue-400 dark:hover:border-blue-600 transition"
            >
              <span className="capitalize">{currentRole}</span>
              <ChevronDown className={`w-4 h-4 transition ${roleDropdownOpen ? 'rotate-180' : ''}`} />
            </button>

            {/* Dropdown Menu */}
            {roleDropdownOpen && (
              <div className="absolute top-full left-0 right-0 mt-2 rounded-xl border border-blue-200 dark:border-blue-800 bg-white dark:bg-slate-800 shadow-lg z-50">
                {roles.map((r) => (
                  <button
                    key={r}
                    onClick={() => {
                      setMockRole(r as any)
                      setRoleDropdownOpen(false)
                    }}
                    className={`w-full px-4 py-2 text-left text-sm font-medium capitalize transition ${
                      currentRole === r
                        ? 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300'
                        : 'text-slate-600 hover:bg-slate-50 dark:text-slate-300 dark:hover:bg-slate-700'
                    }`}
                  >
                    {r}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Navigation Links */}
        <nav className="space-y-2 mb-8">
          <label className="text-xs font-semibold uppercase tracking-widest text-slate-500 dark:text-slate-400 block mb-3">
            Navigation
          </label>
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold transition ${
                  isActive
                    ? 'bg-blue-600 text-white dark:bg-blue-500 shadow-lg'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800'
                }`
              }
            >
              <span className="text-lg">{link.icon}</span>
              {link.label}
            </NavLink>
          ))}
        </nav>

        {/* Divider */}
        <div className="h-px bg-gradient-to-r from-blue-200 to-purple-200 dark:from-blue-900 dark:to-purple-900 mb-8" />

        {/* Bottom Actions */}
        <div className="space-y-3">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-semibold uppercase tracking-widest text-slate-500 dark:text-slate-400">
              Theme
            </span>
            <ThemeToggle />
          </div>

          <button
            onClick={signOut}
            className="w-full rounded-xl border border-red-200 dark:border-red-800/50 px-4 py-2.5 text-sm font-semibold text-red-600 dark:text-red-400 transition hover:border-red-300 hover:text-red-700 hover:bg-red-50 dark:hover:bg-red-900/20"
          >
            Sign out
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1" />
    </div>
  )
}


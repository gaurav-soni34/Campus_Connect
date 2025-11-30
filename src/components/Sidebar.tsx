import { useState } from 'react'
import { NavLink } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { ChevronDown, X, Menu } from 'lucide-react'

const roles = ['student', 'teacher', 'admin']

const getRoleLinks = (role: string) => {
  const commonLinks = [
    { to: '/', label: 'Home', icon: '🏠' },
  ]

  const roleLinks: Record<string, typeof commonLinks> = {
    student: [
      ...commonLinks,
      { to: '/student/community', label: 'Community', icon: '👥' },
      { to: '/student/exams', label: 'Exams', icon: '📝' },
      { to: '/student/library', label: 'Library', icon: '📚' },
      { to: '/student/notices', label: 'Notices', icon: '📢' },
      { to: '/student/events', label: 'Events', icon: '🗓️' },
      { to: '/student/schedule', label: 'Integrated calendar', icon: '📆' },
    ],
    teacher: [
      ...commonLinks,
      { to: '/teacher/community', label: 'Community', icon: '👥' },
      { to: '/teacher/exams', label: 'My Exams', icon: '📋' },
      { to: '/teacher/notices', label: 'Notices', icon: '📢' },
      { to: '/teacher/events', label: 'Events', icon: '🗓️' },
      { to: '/teacher/schedule', label: 'Schedule planner', icon: '📆' },
    ],
    admin: [
      ...commonLinks,
      { to: '/admin/library', label: 'Library Mgmt', icon: '📚' },
    ],
  }

  return roleLinks[role] || commonLinks
}

export const Sidebar = ({ isOpen, setIsOpen }: { isOpen: boolean; setIsOpen: (open: boolean) => void }) => {
  const [roleDropdownOpen, setRoleDropdownOpen] = useState(false)
  const { profile, role, setMockRole } = useAuth()

  const currentRole = profile?.role ?? role
  const links = getRoleLinks(currentRole)

  return (
    <>
      {/* Sidebar */}
      <aside
        className={`fixed left-0 top-16 bottom-0 z-40 border-r border-white/70 bg-white/95 backdrop-blur-sm dark:border-white/10 dark:bg-slate-900/95 shadow-lg transition-all duration-300 ${
          isOpen ? 'w-56' : 'w-0'
        } overflow-hidden`}
      >
        <div className="h-full overflow-y-auto p-4 space-y-4">
          {/* Role Selector with Toggle Button */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="text-xs font-semibold uppercase tracking-widest text-slate-500 dark:text-slate-400">
                Your Role
              </label>
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="p-1.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white transition dark:bg-blue-500 dark:hover:bg-blue-600"
                title={isOpen ? 'Collapse' : 'Expand'}
              >
                {isOpen ? <X className="w-3.5 h-3.5" /> : <Menu className="w-3.5 h-3.5" />}
              </button>
            </div>
            <div className="relative">
              <button
                onClick={() => setRoleDropdownOpen(!roleDropdownOpen)}
                className="w-full px-3 py-2 rounded-lg border border-blue-200 dark:border-blue-800 bg-gradient-to-r from-blue-50 to-purple-50 dark:from-slate-700/50 dark:to-slate-600/50 text-blue-700 dark:text-blue-300 font-semibold text-xs flex items-center justify-between hover:border-blue-400 dark:hover:border-blue-600 transition"
              >
                <span className="capitalize truncate">{currentRole}</span>
                <ChevronDown className={`w-3 h-3 flex-shrink-0 transition ${roleDropdownOpen ? 'rotate-180' : ''}`} />
              </button>

              {/* Dropdown Menu */}
              {roleDropdownOpen && (
                <div className="absolute top-full left-0 right-0 mt-1 rounded-lg border border-blue-200 dark:border-blue-800 bg-white dark:bg-slate-800 shadow-lg z-50">
                  {roles.map((r) => (
                    <button
                      key={r}
                      onClick={() => {
                        setMockRole(r as any)
                        setRoleDropdownOpen(false)
                      }}
                      className={`w-full px-3 py-2 text-left text-xs font-medium capitalize transition ${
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

          {/* Divider */}
          <div className="h-px bg-gradient-to-r from-blue-200 to-purple-200 dark:from-blue-900 dark:to-purple-900" />

          {/* Navigation Links */}
          <nav className="space-y-1">
            {links.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                className={({ isActive }) =>
                  `flex items-center gap-3 rounded-lg px-3 py-2 text-xs font-semibold transition ${
                    isActive
                      ? 'bg-blue-600 text-white dark:bg-blue-500'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800'
                  }`
                }
              >
                <span className="text-sm">{link.icon}</span>
                <span className="truncate">{link.label}</span>
              </NavLink>
            ))}
          </nav>
        </div>
      </aside>

      {/* Content Margin */}
      <div className={`transition-all duration-300 ${isOpen ? 'ml-56' : 'ml-0'}`} />

      {/* Expand Button - Shows when sidebar is collapsed */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="fixed left-0 top-16 z-40 p-2.5 rounded-r-lg bg-blue-600 hover:bg-blue-700 text-white transition dark:bg-blue-500 dark:hover:bg-blue-600 shadow-lg"
          title="Expand menu"
        >
          <Menu className="w-5 h-5" />
        </button>
      )}
    </>
  )
}

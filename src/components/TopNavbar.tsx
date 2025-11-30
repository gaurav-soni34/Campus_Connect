import { ThemeToggle } from './ThemeToggle'
import { useAuth } from '../context/AuthContext'
import { SVVVConnecLogo } from './SVVVConnecLogo'
import { useNavigate } from 'react-router-dom'

export const TopNavbar = () => {
  const { signOut } = useAuth()
  const navigate = useNavigate()

  return (
    <header className="fixed top-0 left-0 right-0 z-50 border-b border-white/70 bg-white/95 backdrop-blur-sm px-4 py-3 shadow-sm dark:border-white/10 dark:bg-slate-900/95">
      <div className="flex items-center justify-between">
        {/* Logo and Brand Name */}
        <button
          onClick={() => navigate('/')}
          className="flex items-center gap-2 transition hover:opacity-80 cursor-pointer"
        >
          <SVVVConnecLogo className="w-8 h-8" />
          <span className="text-sm font-black tracking-tight bg-gradient-to-r from-blue-600 to-purple-600 dark:from-blue-400 dark:to-purple-400 bg-clip-text text-transparent">
            SVVVCONNEC
          </span>
        </button>

        {/* Right side - Theme Toggle and Sign Out */}
        <div className="flex items-center gap-2">
          <ThemeToggle />
          <button
            onClick={signOut}
            className="text-xs font-semibold text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white transition px-2 py-1"
          >
            Logout
          </button>
        </div>
      </div>
    </header>
  )
}



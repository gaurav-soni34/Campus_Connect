import { useTheme } from '../context/ThemeContext'

export const ThemeToggle = () => {
  const { theme, toggleTheme } = useTheme()
  const target = theme === 'light' ? 'dark' : 'light'

  return (
    <button
      onClick={toggleTheme}
      aria-label={`Switch to ${target} mode`}
      className="inline-flex items-center gap-2 rounded-full border border-slate-200 px-4 py-1.5 text-sm font-semibold text-slate-600 shadow-sm transition hover:border-slate-300 hover:text-slate-900 dark:border-white/10 dark:text-slate-100"
    >
      <span className="text-lg">{target === 'light' ? '🌞' : '🌚'}</span>
      <span>{target === 'light' ? 'Light' : 'Dark'} mode</span>
    </button>
  )
}


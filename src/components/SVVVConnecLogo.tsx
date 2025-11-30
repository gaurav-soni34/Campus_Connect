export const SVVVConnecLogo = ({ className = "w-10 h-10" }: { className?: string }) => {
  return (
    <div className={`${className} flex items-center justify-center`}>
      <svg viewBox="0 0 100 100" className="w-full h-full" fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* Background circle */}
        <circle cx="50" cy="50" r="48" className="fill-blue-100 dark:fill-blue-900/30" />
        <circle cx="50" cy="50" r="48" className="stroke-blue-500 dark:stroke-blue-400" strokeWidth="2" />

        {/* Central network node */}
        <circle cx="50" cy="50" r="8" className="fill-blue-600 dark:fill-blue-400" />

        {/* Connected nodes forming a unique pattern */}
        {/* Top node */}
        <circle cx="50" cy="20" r="5" className="fill-emerald-500 dark:fill-emerald-400" />
        <line x1="50" y1="28" x2="50" y2="42" className="stroke-blue-400 dark:stroke-blue-500" strokeWidth="1.5" />

        {/* Right-top node */}
        <circle cx="72" cy="30" r="5" className="fill-purple-500 dark:fill-purple-400" />
        <line x1="62" y1="39" x2="55" y2="48" className="stroke-blue-400 dark:stroke-blue-500" strokeWidth="1.5" />

        {/* Right node */}
        <circle cx="80" cy="50" r="5" className="fill-pink-500 dark:fill-pink-400" />
        <line x1="72" y1="50" x2="58" y2="50" className="stroke-blue-400 dark:stroke-blue-500" strokeWidth="1.5" />

        {/* Bottom node */}
        <circle cx="50" cy="80" r="5" className="fill-amber-500 dark:fill-amber-400" />
        <line x1="50" y1="72" x2="50" y2="58" className="stroke-blue-400 dark:stroke-blue-500" strokeWidth="1.5" />

        {/* Left node */}
        <circle cx="20" cy="50" r="5" className="fill-cyan-500 dark:fill-cyan-400" />
        <line x1="28" y1="50" x2="42" y2="50" className="stroke-blue-400 dark:stroke-blue-500" strokeWidth="1.5" />

        {/* Left-bottom node */}
        <circle cx="32" cy="70" r="5" className="fill-red-500 dark:fill-red-400" />
        <line x1="40" y1="60" x2="48" y2="52" className="stroke-blue-400 dark:stroke-blue-500" strokeWidth="1.5" />

        {/* Subtle network lines between outer nodes */}
        <path d="M 72 30 Q 80 40 80 50" className="stroke-blue-200 dark:stroke-blue-700" strokeWidth="1" strokeDasharray="2,2" opacity="0.5" />
        <path d="M 50 80 Q 60 75 72 70" className="stroke-blue-200 dark:stroke-blue-700" strokeWidth="1" strokeDasharray="2,2" opacity="0.5" />
      </svg>
    </div>
  )
}

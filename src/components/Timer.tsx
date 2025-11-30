import { useEffect, useState } from 'react'
import { Clock } from 'lucide-react'

interface TimerProps {
  initialMinutes: number
  onTimeUp: () => void
  isActive: boolean
}

export const Timer = ({ initialMinutes, onTimeUp, isActive }: TimerProps) => {
  const [timeRemaining, setTimeRemaining] = useState(initialMinutes * 60) // in seconds

  useEffect(() => {
    if (!isActive) return

    const interval = setInterval(() => {
      setTimeRemaining((prev) => {
        if (prev <= 1) {
          clearInterval(interval)
          onTimeUp()
          return 0
        }
        return prev - 1
      })
    }, 1000)

    return () => clearInterval(interval)
  }, [isActive, onTimeUp])

  const minutes = Math.floor(timeRemaining / 60)
  const seconds = timeRemaining % 60
  const percentage = (timeRemaining / (initialMinutes * 60)) * 100

  const isWarning = timeRemaining < 300 // Last 5 minutes
  const isCritical = timeRemaining < 60 // Last minute

  return (
    <div className="flex items-center gap-3">
      <div className="flex flex-col items-end">
        <div
          className={`text-2xl font-bold font-mono ${
            isCritical
              ? 'text-red-600 dark:text-red-400'
              : isWarning
                ? 'text-yellow-600 dark:text-yellow-400'
                : 'text-green-600 dark:text-green-400'
          }`}
        >
          {String(minutes).padStart(2, '0')}:{String(seconds).padStart(2, '0')}
        </div>
        <div
          className={`text-xs ${
            isCritical
              ? 'text-red-500'
              : isWarning
                ? 'text-yellow-500'
                : 'text-green-500'
          }`}
        >
          {isCritical ? 'TIME RUNNING OUT!' : 'Time Remaining'}
        </div>
      </div>

      <div className="w-24 h-24 relative">
        <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
          <circle
            cx="50"
            cy="50"
            r="45"
            fill="none"
            stroke="currentColor"
            strokeWidth="3"
            className="text-gray-200 dark:text-gray-700"
          />
          <circle
            cx="50"
            cy="50"
            r="45"
            fill="none"
            stroke="currentColor"
            strokeWidth="3"
            strokeDasharray={`${(percentage / 100) * 282.7} 282.7`}
            className={
              isCritical
                ? 'text-red-600 dark:text-red-400'
                : isWarning
                  ? 'text-yellow-600 dark:text-yellow-400'
                  : 'text-green-600 dark:text-green-400'
            }
            strokeLinecap="round"
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <Clock
            size={32}
            className={
              isCritical
                ? 'text-red-600 dark:text-red-400'
                : isWarning
                  ? 'text-yellow-600 dark:text-yellow-400'
                  : 'text-green-600 dark:text-green-400'
            }
          />
        </div>
      </div>
    </div>
  )
}

import { useEffect, useMemo, useState } from 'react'
import { Megaphone, X } from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import { teacherNoticesApi } from '../supabase/db/teacherNoticesApi'
import type { TeacherNotice } from '../types'

export const StudentNoticePopup = () => {
  const { role } = useAuth()
  const [notice, setNotice] = useState<TeacherNotice | null>(null)
  const [visible, setVisible] = useState(false)
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    if (role !== 'student') return
    let active = true
    const run = async () => {
      try {
        setLoading(true)
        const data = await teacherNoticesApi.getLatestActiveNotice()
        if (active && data) {
          setNotice(data)
          setVisible(true)
        }
      } catch {
        // ignore popup errors silently
      } finally {
        setLoading(false)
      }
    }
    run()
    return () => {
      active = false
    }
  }, [role])

  useEffect(() => {
    if (!visible) return
    const timer = setTimeout(() => setVisible(false), 10_000)
    return () => clearTimeout(timer)
  }, [visible])

  const shouldRender = useMemo(
    () => role === 'student' && visible && notice && !loading,
    [role, visible, notice, loading]
  )

  if (!shouldRender || !notice) return null

  return (
    <div className="pointer-events-none fixed inset-x-0 top-6 z-50 flex justify-center px-4">
      <div className="pointer-events-auto w-full max-w-lg rounded-3xl border border-white/10 bg-[#3a5a40] p-5 text-white shadow-2xl shadow-black/40">
        <div className="flex items-start gap-3">
          <div className="rounded-2xl bg-white/10 p-3">
            <Megaphone className="h-6 w-6 text-white" />
          </div>
          <div className="flex-1">
            <p className="text-xs uppercase tracking-[0.4em] text-white/70">Notice</p>
            <h3 className="text-xl font-semibold">{notice.title}</h3>
            <p className="mt-1 text-sm text-white/90">{notice.message}</p>
            <p className="mt-2 text-xs text-white/60">
              Published{' '}
              {notice.published_at
                ? new Date(notice.published_at).toLocaleString(undefined, {
                    dateStyle: 'medium',
                    timeStyle: 'short',
                  })
                : new Date(notice.created_at).toLocaleString(undefined, {
                    dateStyle: 'medium',
                    timeStyle: 'short',
                  })}
            </p>
          </div>
          <button
            className="rounded-full bg-white/15 p-2 text-white transition hover:bg-white/25"
            onClick={() => setVisible(false)}
            aria-label="Dismiss notice"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  )
}



import { Hero } from '../components/Hero'
import { AdminPanel } from '../components/AdminPanel'
import { TeacherPanel } from '../components/TeacherPanel'
import { TeacherNoticeManager } from '../components/TeacherNoticeManager'
import { TeacherEventCreator } from '../components/TeacherEventCreator'
import { StudentPreview } from '../components/StudentPreview'
import { ApprovalGate } from '../components/ApprovalGate'
import { LibraryShowcase } from '../components/LibraryShowcase'
import { useAuth } from '../context/AuthContext'
import { StudentEventCalendar } from '../components/StudentEventCalendar'

export const DashboardPage = () => {
  const { role, isApproved } = useAuth()

  const renderPanel = () => {
    if (role === 'admin') return <AdminPanel />
    if (!isApproved) return <ApprovalGate />
    if (role === 'teacher')
      return (
        <div className="space-y-8">
          <TeacherPanel />
          <TeacherNoticeManager />
          <TeacherEventCreator />
        </div>
      )
    return (
      <div className="space-y-8">
        <StudentPreview />
        <StudentEventCalendar />
      </div>
    )
  }

  return (
    <div className="space-y-10">
      <Hero />
      {renderPanel()}
      <LibraryShowcase />
    </div>
  )
}


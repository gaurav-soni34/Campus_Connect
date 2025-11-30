import type { ReactNode } from 'react'
import { Navigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

interface RoleProtectedRouteProps {
  children: ReactNode
  allowedRoles: ('student' | 'teacher' | 'admin')[]
}

export const RoleProtectedRoute = ({ children, allowedRoles }: RoleProtectedRouteProps) => {
  const { profile } = useAuth()

  if (!profile) {
    return <Navigate to="/login" replace />
  }

  if (!allowedRoles.includes(profile.role as any)) {
    // Redirect to appropriate dashboard based on role
    const dashboardMap: Record<string, string> = {
      student: '/student/exams',
      teacher: '/teacher/exams',
      admin: '/admin/library'
    }
    return <Navigate to={dashboardMap[profile.role] || '/'} replace />
  }

  return <>{children}</>
}

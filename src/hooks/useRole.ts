import { useAuth } from '../context/AuthContext'

export const useUserRole = () => {
  const { profile, role } = useAuth()
  return profile?.role ?? role
}

export const useIsTeacher = () => {
  const role = useUserRole()
  return role === 'teacher'
}

export const useIsStudent = () => {
  const role = useUserRole()
  return role === 'student'
}

export const useIsAdmin = () => {
  const role = useUserRole()
  return role === 'admin'
}

export const useSessionUser = () => {
  const { session, profile } = useAuth()
  return {
    id: session?.user.id,
    email: session?.user.email,
    profile
  }
}

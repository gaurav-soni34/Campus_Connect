import type { Session } from '@supabase/supabase-js'
import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import type { ReactNode } from 'react'
import { supabase } from '../lib/supabaseClient'
import type { Profile, UserRole } from '../types'

interface AuthContextValue {
  session: Session | null
  profile: Profile | null
  role: UserRole
  isApproved: boolean
  loading: boolean
  setMockRole: (role: UserRole) => void
  mockRole: UserRole
  refreshProfile: () => Promise<void>
  signIn: (email: string, password: string) => Promise<boolean>
  signUp: (payload: { email: string; password: string; fullName: string; role: UserRole }) => Promise<boolean>
  signOut: () => Promise<void>
  authLoading: boolean
  authError: string | null
  clearAuthError: () => void
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined)

const defaultRole: UserRole = 'admin'

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [session, setSession] = useState<Session | null>(null)
  const [profile, setProfile] = useState<Profile | null>(null)
  const [loading, setLoading] = useState(true)
  const [mockRole, setMockRole] = useState<UserRole>(defaultRole)
  const [authLoading, setAuthLoading] = useState(false)
  const [authError, setAuthError] = useState<string | null>(null)

  useEffect(() => {
    const fetchSession = async () => {
      const { data } = await supabase.auth.getSession()
      setSession(data.session)
      setLoading(false)
    }
    fetchSession()

    const { data: authListener } = supabase.auth.onAuthStateChange(
      (_event, newSession) => {
        setSession(newSession)
      }
    )

    return () => {
      authListener.subscription.unsubscribe()
    }
  }, [])

  const fetchProfile = async (userId: string) => {
    const { data } = await supabase
      .from('profiles')
      .select('id,role,is_approved,interests,average_score')
      .eq('id', userId)
      .single()
    if (data) {
      setProfile({
        id: data.id,
        role: data.role as UserRole,
        is_approved: data.is_approved,
        interests: data.interests ?? [],
        average_score: data.average_score ?? 0,
      })
    } else {
      setProfile(null)
    }
  }

  useEffect(() => {
    if (!session?.user) {
      setProfile(null)
      return
    }
    fetchProfile(session.user.id)
  }, [session?.user?.id])

  const role: UserRole = profile?.role ?? mockRole
  const fallbackApproval = role === 'admin' ? true : role === 'teacher'
  const isApproved = profile?.is_approved ?? fallbackApproval

  const value = useMemo<AuthContextValue>(
    () => ({
      session,
      profile,
      role,
      isApproved,
      loading,
      setMockRole,
      mockRole,
      refreshProfile: async () => {
        if (session?.user) {
          await fetchProfile(session.user.id)
        }
      },
      signIn: async (email, password) => {
        setAuthError(null)
        setAuthLoading(true)
        const { error } = await supabase.auth.signInWithPassword({
          email,
          password,
        })
        if (error) {
          setAuthError(error.message)
          setAuthLoading(false)
          return false
        }
        setAuthLoading(false)
        return true
      },
      signUp: async ({ email, password, fullName, role: signupRole }) => {
        setAuthError(null)
        setAuthLoading(true)
        const { error } = await supabase.auth.signUp({
          email,
          password,
          options: {
            data: {
              full_name: fullName,
              role: signupRole,
            },
          },
        })
        if (error) {
          setAuthError(error.message)
          setAuthLoading(false)
          return false
        }
        setAuthLoading(false)
        return true
      },
      signOut: async () => {
        await supabase.auth.signOut()
        setProfile(null)
      },
      authLoading,
      authError,
      clearAuthError: () => setAuthError(null),
    }),
    [session, profile, role, isApproved, loading, mockRole, authLoading, authError]
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export const useAuth = () => {
  const ctx = useContext(AuthContext)
  if (!ctx) {
    throw new Error('useAuth must be used inside AuthProvider')
  }
  return ctx
}


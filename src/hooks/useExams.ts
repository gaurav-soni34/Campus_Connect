import { useState, useEffect } from 'react'
import { examsApi, type Exam } from '../supabase/db/examsApi'
import { useSessionUser } from './useRole'

export const useTeacherExams = () => {
  const { id: teacherId } = useSessionUser()
  const [exams, setExams] = useState<Exam[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (!teacherId) return

    const fetchExams = async () => {
      try {
        setLoading(true)
        const data = await examsApi.getTeacherExams(teacherId)
        setExams(data || [])
        setError(null)
      } catch (err: any) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }

    fetchExams()
  }, [teacherId])

  const createExam = async (examData: any) => {
    try {
      const newExam = await examsApi.createExam({
        ...examData,
        created_by: teacherId!
      })
      setExams([newExam, ...exams])
      return newExam
    } catch (err: any) {
      setError(err.message)
      throw err
    }
  }

  const deleteExam = async (examId: string) => {
    try {
      await examsApi.deleteExam(examId)
      setExams(exams.filter(e => e.id !== examId))
    } catch (err: any) {
      setError(err.message)
      throw err
    }
  }

  return { exams, loading, error, createExam, deleteExam, refetch: () => location.reload() }
}

export const useStudentAvailableExams = () => {
  const { id: studentId } = useSessionUser()
  const [exams, setExams] = useState<Exam[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (!studentId) return

    const fetchExams = async () => {
      try {
        setLoading(true)
        const data = await examsApi.getAvailableExamsForStudent(studentId)
        setExams(data || [])
        setError(null)
      } catch (err: any) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }

    const interval = setInterval(fetchExams, 5000) // Refresh every 5 seconds
    fetchExams()

    return () => clearInterval(interval)
  }, [studentId])

  return { exams, loading, error }
}

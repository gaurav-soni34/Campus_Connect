import { supabase } from '../../lib/supabaseClient'

export type ExamAttempt = {
  id: string
  test_id: string
  student_id: string
  score_obtained: number
  created_at: string
  test?: {
    title: string
    subject: string
    total_marks: number
  }
  profile?: {
    id: string
    full_name?: string
  }
}

export type ExamAttemptInsert = Omit<ExamAttempt, 'id' | 'created_at' | 'test' | 'profile'>

/**
 * Exam Attempts API - Maps to test_results table
 * Stores student exam submissions with scores
 * 
 * Key features:
 * - submitAttempt: Save a student's exam result (expires exam immediately for that student)
 * - hasAttempted: Check if student already attempted exam (used to show/hide exam from list)
 * - getExamResults: Teacher view - get all results for a specific test
 * - getStudentAttempts: Student view - get all their past attempts
 */
export const examAttemptsApi = {
  // Submit exam attempt (save result)
  // This insertion effectively "expires" the exam for the student (they can't retake it)
  async submitAttempt(attempt: ExamAttemptInsert) {
    try {
      const { data, error } = await supabase
        .from('test_results')
        .insert([{
          student_id: attempt.student_id,
          test_id: attempt.test_id,
          score_obtained: attempt.score_obtained
        }])
        .select()
        .single()
      
      if (error) throw error
      
      console.log(`Attempt submitted: student=${attempt.student_id}, test=${attempt.test_id}, score=${attempt.score_obtained}`)
      
      return data as ExamAttempt
    } catch (err: any) {
      console.error('Error submitting attempt:', err)
      throw err
    }
  },

  // Get student's attempts (all completed exams)
  async getStudentAttempts(studentId: string) {
    try {
      const { data, error } = await supabase
        .from('test_results')
        .select('*, tests:test_id(title, subject, total_marks)')
        .eq('student_id', studentId)
        .order('created_at', { ascending: false })
      
      if (error) throw error
      
      return data as ExamAttempt[]
    } catch (err: any) {
      console.error('Error fetching student attempts:', err)
      throw err
    }
  },

  // Get single attempt
  async getAttempt(attemptId: string) {
    try {
      const { data, error } = await supabase
        .from('test_results')
        .select('*')
        .eq('id', attemptId)
        .single()
      
      if (error) throw error
      
      return data as ExamAttempt
    } catch (err: any) {
      console.error('Error fetching attempt:', err)
      throw err
    }
  },

  // Get student's attempt for specific exam (returns the result if exists)
  async getStudentExamAttempt(studentId: string, testId: string) {
    try {
      const { data, error } = await supabase
        .from('test_results')
        .select('*')
        .eq('student_id', studentId)
        .eq('test_id', testId)
        .single()
      
      if (error) throw error
      
      return data as ExamAttempt
    } catch (err: any) {
      console.error('Error fetching student exam attempt:', err)
      throw err
    }
  },

  // Check if student already attempted exam
  // This is the key function for exam expiration logic
  // If this returns true, the exam should NOT appear in student's available list
  async hasAttempted(studentId: string, testId: string) {
    try {
      const { error, count } = await supabase
        .from('test_results')
        .select('id', { count: 'exact' })
        .eq('student_id', studentId)
        .eq('test_id', testId)
      
      if (error) throw error
      
      const hasAttempted = (count || 0) > 0
      console.log(`Has student ${studentId} attempted exam ${testId}? ${hasAttempted}`)
      
      return hasAttempted
    } catch (err: any) {
      console.error('Error checking attempt:', err)
      throw err
    }
  },

  // Get exam results for teacher (all attempts for a specific test)
  // Teacher uses this to view all student submissions for an exam they created
  async getExamResults(testId: string) {
    try {
      const { data, error } = await supabase
        .from('test_results')
        .select('*, profiles:student_id(id, full_name)')
        .eq('test_id', testId)
        .order('created_at', { ascending: false })
      
      if (error) throw error
      
      console.log(`Fetched ${data?.length || 0} results for exam ${testId}`)
      
      return data as ExamAttempt[]
    } catch (err: any) {
      console.error('Error fetching exam results:', err)
      throw err
    }
  }
}

























































































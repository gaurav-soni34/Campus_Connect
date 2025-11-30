import { supabase } from '../../lib/supabaseClient'

export type TestResult = {
  id: string
  student_id: string
  test_id: string
  score_obtained: number
  created_at: string
  test?: {
    title: string
    subject: string
    total_marks: number
  }
  student_profile?: {
    full_name?: string
  }
}

export type TestResultInsert = Omit<TestResult, 'id' | 'created_at' | 'test' | 'student_profile'>

export const testResultsApi = {
  // Submit test result
  async submitTestResult(result: TestResultInsert) {
    const { data, error } = await supabase
      .from('test_results')
      .insert([result])
      .select()
      .single()
    if (error) throw error
    return data as TestResult
  },

  // Get student's test results
  async getStudentResults(studentId: string) {
    const { data, error } = await supabase
      .from('test_results')
      .select('*, tests:test_id(title, subject, total_marks)')
      .eq('student_id', studentId)
      .order('created_at', { ascending: false })
    if (error) throw error
    return data as TestResult[]
  },

  // Get test results for a specific test (teacher view)
  async getTestResults(testId: string) {
    const { data, error } = await supabase
      .from('test_results')
      .select('*, profiles:student_id(full_name)')
      .eq('test_id', testId)
      .order('created_at', { ascending: false })
    if (error) throw error
    return data as TestResult[]
  },

  // Get single test result
  async getTestResult(resultId: string) {
    const { data, error } = await supabase
      .from('test_results')
      .select('*')
      .eq('id', resultId)
      .single()
    if (error) throw error
    return data as TestResult
  },

  // Check if student already attempted test
  async hasAttempted(studentId: string, testId: string) {
    const { error, count } = await supabase
      .from('test_results')
      .select('id', { count: 'exact' })
      .eq('student_id', studentId)
      .eq('test_id', testId)
    
    if (error) throw error
    return (count || 0) > 0
  }
}

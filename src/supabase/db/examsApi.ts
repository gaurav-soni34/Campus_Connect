import { supabase } from '../../lib/supabaseClient'

export type Exam = {
  id: string
  title: string
  subject: string
  total_marks: number
  created_at: string
}

export type ExamInsert = Omit<Exam, 'id' | 'created_at'>

/**
 * Exam API - Maps to the 'tests' table in Supabase
 * Used for exam management and student exam discovery
 */
export const examsApi = {
  // Create exam
  async createExam(exam: ExamInsert) {
    const { data, error } = await supabase
      .from('tests')
      .insert([exam])
      .select()
      .single()
    if (error) throw error
    return data as Exam
  },

  // Get exam by ID
  async getExamById(examId: string) {
    const { data, error } = await supabase
      .from('tests')
      .select('*')
      .eq('id', examId)
      .single()
    if (error) throw error
    return data as Exam
  },

  // Get all exams
  async getAllExams() {
    const { data, error } = await supabase
      .from('tests')
      .select('*')
      .order('created_at', { ascending: false })
    if (error) throw error
    return data as Exam[]
  },

  // Get teacher exams (if tests have created_by field, filter by it)
  async getTeacherExams(teacherId: string) {
    const all = await this.getAllExams()
    // If created_by exists on rows, filter; otherwise return all
    if (all.length > 0 && Object.prototype.hasOwnProperty.call(all[0], 'created_by')) {
      // @ts-ignore
      return all.filter((t: any) => t.created_by === teacherId)
    }
    return all
  },

  // Get available exams for student (exclude tests already attempted)
  // This is the core function for ensuring students only see unattempted exams
  async getAvailableExamsForStudent(studentId: string) {
    try {
      // First, fetch all tests
      const { data: allTests, error: testsError } = await supabase
        .from('tests')
        .select('*')
        .order('created_at', { ascending: false })
      
      if (testsError) throw testsError
      const all = allTests as Exam[]

      // Fetch attempted test ids from test_results for this student
      const { data: attempts, error: attemptsError } = await supabase
        .from('test_results')
        .select('test_id')
        .eq('student_id', studentId)
      
      if (attemptsError) throw attemptsError

      // Create a set of attempted test IDs for efficient lookup
      const attemptedIds = new Set((attempts || []).map((a: any) => a.test_id))
      
      // Return only tests that haven't been attempted
      const available = all.filter(t => !attemptedIds.has(t.id))
      
      console.log(`Available exams for student ${studentId}: ${available.length} (attempted: ${attemptedIds.size})`)
      
      return available
    } catch (err: any) {
      console.error('Error fetching available exams:', err)
      throw err
    }
  },

  // Update exam
  async updateExam(examId: string, updates: Partial<ExamInsert>) {
    const { data, error } = await supabase
      .from('tests')
      .update(updates)
      .eq('id', examId)
      .select()
      .single()
    if (error) throw error
    return data as Exam
  },

  // Delete exam
  async deleteExam(examId: string) {
    const { error } = await supabase.from('tests').delete().eq('id', examId)
    if (error) throw error
  }
}


import { supabase } from '../../lib/supabaseClient'

export type Test = {
  id: string
  title: string
  subject: string
  total_marks: number
  created_at: string
  created_by?: string // Teacher ID (if we extend schema, otherwise omit)
}

export type TestInsert = Omit<Test, 'id' | 'created_at'>

export const testsApi = {
  // Create test (exam)
  async createTest(test: TestInsert) {
    const { data, error } = await supabase
      .from('tests')
      .insert([test])
      .select()
      .single()
    if (error) throw error
    return data as Test
  },

  // Get test by ID
  async getTestById(testId: string) {
    const { data, error } = await supabase
      .from('tests')
      .select('*')
      .eq('id', testId)
      .single()
    if (error) throw error
    return data as Test
  },

  // Get all tests
  async getAllTests() {
    const { data, error } = await supabase
      .from('tests')
      .select('*')
      .order('created_at', { ascending: false })
    if (error) throw error
    return data as Test[]
  },

  // Update test
  async updateTest(testId: string, updates: Partial<TestInsert>) {
    const { data, error } = await supabase
      .from('tests')
      .update(updates)
      .eq('id', testId)
      .select()
      .single()
    if (error) throw error
    return data as Test
  },

  // Delete test
  async deleteTest(testId: string) {
    const { error } = await supabase.from('tests').delete().eq('id', testId)
    if (error) throw error
  }
}

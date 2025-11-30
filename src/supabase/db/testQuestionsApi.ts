/**
 * Questions are stored as JSON in a Supabase storage bucket or as a separate table.
 * For now, we'll use a simple in-memory cache pattern.
 * In production, you'd either:
 * 1. Add a test_questions table to Supabase
 * 2. Store questions as JSON in Supabase storage
 * 3. Embed questions in the tests table as a JSON field
 * 
 * This API provides a working interface that can be swapped out.
 */

export type TestQuestion = {
  id: string
  test_id: string
  question_text: string
  option_a: string
  option_b: string
  option_c: string
  option_d: string
  correct_option: 'a' | 'b' | 'c' | 'd'
  order: number
}

export type TestQuestionInsert = Omit<TestQuestion, 'id'>

// Local storage for questions (in-memory during session)
// In production, migrate to Supabase table or storage bucket
const questionsStore = new Map<string, TestQuestion[]>()

export const testQuestionsApi = {
  // Create question
  async createQuestion(question: TestQuestionInsert) {
    const id = `q_${Date.now()}_${Math.random().toString(36).substring(7)}`
    const newQuestion: TestQuestion = { ...question, id }

    if (!questionsStore.has(question.test_id)) {
      questionsStore.set(question.test_id, [])
    }
    questionsStore.get(question.test_id)!.push(newQuestion)

    // TODO: Persist to Supabase table when schema is updated
    // const { data, error } = await supabase
    //   .from('test_questions')
    //   .insert([newQuestion])
    //   .select()
    //   .single()
    // if (error) throw error
    // return data as TestQuestion

    return newQuestion
  },

  // Get questions for a test
  async getTestQuestions(testId: string) {
    const questions = questionsStore.get(testId) || []
    
    // TODO: Fetch from Supabase when table exists
    // const { data, error } = await supabase
    //   .from('test_questions')
    //   .select('*')
    //   .eq('test_id', testId)
    //   .order('order')
    // if (error) throw error
    // return data as TestQuestion[]

    return questions.sort((a, b) => a.order - b.order)
  },

  // Update question
  async updateQuestion(questionId: string, updates: Partial<TestQuestionInsert>) {
    for (const questions of questionsStore.values()) {
      const idx = questions.findIndex(q => q.id === questionId)
      if (idx !== -1) {
        questions[idx] = { ...questions[idx], ...updates }
        return questions[idx]
      }
    }
    throw new Error('Question not found')
  },

  // Delete question
  async deleteQuestion(questionId: string) {
    for (const [testId, questions] of questionsStore.entries()) {
      const idx = questions.findIndex(q => q.id === questionId)
      if (idx !== -1) {
        questionsStore.set(testId, questions.filter(q => q.id !== questionId))
        return
      }
    }
    throw new Error('Question not found')
  },

  // Delete all questions for a test
  async deleteTestQuestions(testId: string) {
    questionsStore.delete(testId)
  },

  // Clear all (for testing)
  async clearAll() {
    questionsStore.clear()
  }
}

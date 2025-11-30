/**
 * Exam Questions API - Uses in-memory storage for now
 * Questions are not persisted to database (schema doesn't have exam_questions/test_questions table)
 * This API provides in-memory CRUD for exam questions during the session
 * 
 * In production, migrate to a Supabase table (test_questions)
 */

export type ExamQuestion = {
  id: string
  exam_id: string
  question_text: string
  option_a: string
  option_b: string
  option_c: string
  option_d: string
  correct_option: 'a' | 'b' | 'c' | 'd'
  created_at: string
}

export type ExamQuestionInsert = Omit<ExamQuestion, 'id' | 'created_at'>

// Local storage for exam questions (in-memory during session)
// Each test can have multiple questions, stored by exam_id
const questionsStore = new Map<string, ExamQuestion[]>()

export const examQuestionsApi = {
  // Create question
  async createQuestion(question: ExamQuestionInsert) {
    const id = `q_${Date.now()}_${Math.random().toString(36).substring(7)}`
    const now = new Date().toISOString()
    const newQuestion: ExamQuestion = { ...question, id, created_at: now }

    if (!questionsStore.has(question.exam_id)) {
      questionsStore.set(question.exam_id, [])
    }
    const questions = questionsStore.get(question.exam_id)!
    questions.push(newQuestion)
    
    console.log(`Question created: exam=${question.exam_id}, questionId=${id}, total=${questions.length}`)

    return newQuestion
  },

  // Get all questions for exam
  async getExamQuestions(examId: string) {
    const questions = questionsStore.get(examId) || []
    console.log(`Retrieved ${questions.length} questions for exam ${examId}`)
    return questions
  },

  // Update question
  async updateQuestion(questionId: string, updates: Partial<ExamQuestionInsert>) {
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
    for (const [examId, questions] of questionsStore.entries()) {
      const idx = questions.findIndex(q => q.id === questionId)
      if (idx !== -1) {
        questionsStore.set(examId, questions.filter(q => q.id !== questionId))
        return
      }
    }
    throw new Error('Question not found')
  },

  // Delete all questions for exam
  async deleteExamQuestions(examId: string) {
    questionsStore.delete(examId)
    console.log(`Deleted all questions for exam ${examId}`)
  }
}

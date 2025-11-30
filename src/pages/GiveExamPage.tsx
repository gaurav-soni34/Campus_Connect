import { useState, useEffect } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { ChevronLeft } from 'lucide-react'
import { ExamTake } from '../components/ExamTake'
import { type Test } from '../supabase/db/testsApi'
import { testResultsApi } from '../supabase/db/testResultsApi'
import { testQuestionsApi } from '../supabase/db/testQuestionsApi'
import { examsApi } from '../supabase/db/examsApi'
import { useSessionUser } from '../hooks/useRole'

export const GiveExamPage = () => {
  const navigate = useNavigate()
  const { examId } = useParams()
  const { id: studentId } = useSessionUser()
  const [tests, setTests] = useState<Test[]>([])
  const [selectedTest, setSelectedTest] = useState<Test | null>(null)
  const [loading, setLoading] = useState(true)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    loadTests()
  }, [])

  const loadTests = async () => {
    try {
      setLoading(true)
      if (!studentId) {
        setError('Student ID not found')
        return
      }
      // Fetch only unattempted exams for this student
      const data = await examsApi.getAvailableExamsForStudent(studentId)
      setTests(data)

      if (examId) {
        const test = data.find(t => t.id === examId)
        setSelectedTest(test || null)
      }
    } catch (err: any) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  const handleSubmitExam = async (answers: Record<string, string>) => {
    if (!selectedTest || !studentId) return

    try {
      setSubmitting(true)

      // Get questions to calculate score
      const questions = await testQuestionsApi.getTestQuestions(selectedTest.id)

      if (!questions || questions.length === 0) {
        throw new Error('No questions found for this test')
      }

      // Calculate score: 1 point per correct answer
      let correctCount = 0
      for (const question of questions) {
        const studentAnswer = answers[question.id]
        const correctAnswer = question.correct_option
        
        // Debug logging
        console.log(`Q${question.id}: Student=${studentAnswer}, Correct=${correctAnswer}, Match=${studentAnswer === correctAnswer}`)
        
        if (studentAnswer === correctAnswer) {
          correctCount++
        }
      }

      // Store score as number of correct answers
      const scoreObtained = correctCount
      
      console.log(`Exam submitted: ${scoreObtained}/${questions.length} correct`)

      // Submit result to test_results table
      const result = await testResultsApi.submitTestResult({
        student_id: studentId,
        test_id: selectedTest.id,
        score_obtained: scoreObtained,
      })
      
      console.log('Result saved:', result)

      // Navigate to results
      navigate(`/student/results/${selectedTest.id}`)
    } catch (err: any) {
      console.error('Submit error:', err)
      alert('Failed to submit: ' + err.message)
    } finally {
      setSubmitting(false)
    }
  }

  if (loading) {
    return <div className="text-center py-8">Loading tests...</div>
  }

  if (selectedTest) {
    return (
      <div className="space-y-4">
        <button
          onClick={() => {
            setSelectedTest(null)
            navigate('/student/exams')
          }}
          className="inline-flex items-center gap-2 px-4 py-2 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg"
        >
          <ChevronLeft size={18} />
          Back to Tests
        </button>
        <ExamTake
          test={selectedTest}
          onSubmit={handleSubmitExam}
          isLoading={submitting}
        />
      </div>
    )
  }

  return (
    <div className="max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">
        Available Tests
      </h1>

      {error && (
        <div className="mb-4 p-4 bg-red-50 dark:bg-red-900 border border-red-200 dark:border-red-700 rounded-lg text-red-700 dark:text-red-200">
          {error}
        </div>
      )}

      {tests.length === 0 ? (
        <div className="text-center py-12 bg-gray-50 dark:bg-gray-800 rounded-lg">
          <p className="text-gray-500 dark:text-gray-400">
            No tests available
          </p>
        </div>
      ) : (
        <div className="grid gap-4">
          {tests.map((test) => (
            <div
              key={test.id}
              className="bg-white dark:bg-gray-800 rounded-lg shadow p-6 hover:shadow-lg transition"
            >
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                    {test.title}
                  </h2>
                  <div className="flex flex-wrap gap-4 text-sm text-gray-600 dark:text-gray-400 mb-3">
                    <span><strong>Subject:</strong> {test.subject}</span>
                    <span><strong>Total Marks:</strong> {test.total_marks}</span>
                  </div>
                </div>
                <button
                  onClick={() => setSelectedTest(test)}
                  className="px-6 py-2 bg-gradient-to-r from-blue-500 to-purple-500 text-white rounded-lg hover:shadow-lg"
                >
                  Start Test
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

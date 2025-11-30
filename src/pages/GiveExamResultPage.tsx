import { useState, useEffect } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import { testResultsApi, type TestResult } from '../supabase/db/testResultsApi'
import { testsApi } from '../supabase/db/testsApi'
import { testQuestionsApi, type TestQuestion } from '../supabase/db/testQuestionsApi'
import { useSessionUser } from '../hooks/useRole'

export const GiveExamResultPage = () => {
  const navigate = useNavigate()
  const { examId } = useParams()
  const { id: studentId } = useSessionUser()
  const [loading, setLoading] = useState(true)
  const [testTitle, setTestTitle] = useState('')
  const [questions, setQuestions] = useState<TestQuestion[]>([])
  const [result, setResult] = useState<TestResult | null>(null)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    loadResult()
  }, [examId, studentId])

  const loadResult = async () => {
    if (!examId || !studentId) return

    try {
      setLoading(true)

      // Load test info
      const test = await testsApi.getTestById(examId)
      setTestTitle(test.title)

      // Load questions
      const questionsData = await testQuestionsApi.getTestQuestions(examId)
      setQuestions(questionsData)
      console.log(`Loaded ${questionsData.length} questions for result page`)

      // Load student's result (assume latest)
      const results = await testResultsApi.getStudentResults(studentId)
      console.log('All results for student:', results)
      
      const studentResult = results.find(r => r.test_id === examId)
      console.log('Student result for test:', studentResult)
      
      if (studentResult) {
        setResult(studentResult)
        console.log(`Result score: ${studentResult.score_obtained}/${questionsData.length}`)
      } else {
        setError('No result found')
      }
    } catch (err: any) {
      console.error('Error loading result:', err)
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return <div className="text-center py-8">Loading results...</div>
  }

  if (error || !result) {
    return (
      <div className="max-w-4xl mx-auto">
        <button
          onClick={() => navigate('/student/exams')}
          className="inline-flex items-center gap-2 px-4 py-2 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg mb-4"
        >
          <ArrowLeft size={18} />
          Back
        </button>
        <div className="p-4 bg-red-50 dark:bg-red-900 border border-red-200 dark:border-red-700 rounded-lg text-red-700 dark:text-red-200">
          {error || 'Failed to load results'}
        </div>
      </div>
    )
  }

  const percentage = Math.round((result.score_obtained / (questions.length || 1)) * 100)
  const isPassed = percentage >= 60

  return (
    <div className="max-w-4xl mx-auto">
      <button
        onClick={() => navigate('/student/exams')}
        className="inline-flex items-center gap-2 px-4 py-2 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg mb-6"
      >
        <ArrowLeft size={18} />
        Back
      </button>

      {/* Score Card */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-8 mb-6">
        <div className="text-center mb-6">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
            {testTitle}
          </h1>
          <p className="text-gray-600 dark:text-gray-400">Results</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {/* Score Circle */}
          <div className="flex flex-col items-center justify-center">
            <div className="relative w-32 h-32 mb-4">
              <svg
                className="absolute inset-0 transform -rotate-90"
                viewBox="0 0 120 120"
              >
                <circle
                  cx="60"
                  cy="60"
                  r="54"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="8"
                  className="text-gray-200 dark:text-gray-700"
                />
                <circle
                  cx="60"
                  cy="60"
                  r="54"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="8"
                  strokeDasharray={`${(percentage / 100) * 339.29} 339.29`}
                  className={isPassed ? 'text-green-500' : 'text-red-500'}
                />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center flex-col">
                <div className="text-3xl font-bold text-gray-900 dark:text-white">
                  {percentage}%
                </div>
                <div className="text-sm text-gray-600 dark:text-gray-400">
                  {isPassed ? 'PASSED' : 'FAILED'}
                </div>
              </div>
            </div>
          </div>

          {/* Stats */}
          <div className="space-y-4">
            <div className="bg-blue-50 dark:bg-blue-900 p-4 rounded-lg">
              <div className="text-sm text-blue-600 dark:text-blue-300 font-medium">
                Score
              </div>
              <div className="text-2xl font-bold text-blue-700 dark:text-blue-200">
                {result.score_obtained}/{questions.length}
              </div>
            </div>
            <div className="bg-purple-50 dark:bg-purple-900 p-4 rounded-lg">
              <div className="text-sm text-purple-600 dark:text-purple-300 font-medium">
                Correct
              </div>
              <div className="text-2xl font-bold text-purple-700 dark:text-purple-200">
                {result.score_obtained}
              </div>
            </div>
          </div>

          {/* Info */}
          <div className="space-y-4">
            <div className="bg-amber-50 dark:bg-amber-900 p-4 rounded-lg">
              <div className="text-sm text-amber-600 dark:text-amber-300 font-medium">
                Wrong
              </div>
              <div className="text-2xl font-bold text-amber-700 dark:text-amber-200">
                {questions.length - result.score_obtained}
              </div>
            </div>
            <div className="bg-gray-100 dark:bg-gray-700 p-4 rounded-lg">
              <div className="text-sm text-gray-600 dark:text-gray-400 font-medium">
                Submitted
              </div>
              <div className="text-sm text-gray-900 dark:text-white font-semibold">
                {new Date(result.created_at).toLocaleString()}
              </div>
            </div>
          </div>
        </div>

        {isPassed && (
          <div className="p-4 bg-green-50 dark:bg-green-900 border border-green-200 dark:border-green-700 rounded-lg text-center">
            <p className="text-green-700 dark:text-green-300 font-medium">
              ✅ Congratulations! You passed the test.
            </p>
          </div>
        )}
      </div>

      {/* Questions Review */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
          Answer Review
        </h2>

        <div className="space-y-4">
          {questions.map((question, idx) => (
            <div
              key={question.id}
              className="border-l-4 p-4 rounded bg-gray-50 dark:bg-gray-700"
              style={{
                borderColor: '#6b7280',
              }}
            >
              <h3 className="font-semibold text-gray-900 dark:text-white mb-3">
                Q{idx + 1}: {question.question_text}
              </h3>

              <div className="space-y-2 text-sm">
                {['a', 'b', 'c', 'd'].map((opt) => (
                  <div
                    key={opt}
                    className="p-2 rounded bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                  >
                    <span className="font-bold">{opt.toUpperCase()}.</span>{' '}
                    {question[`option_${opt}` as keyof TestQuestion]}
                    {question.correct_option === opt && (
                      <span className="ml-2 text-green-600 dark:text-green-400">✓ Correct</span>
                    )}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-6 flex gap-3 justify-center">
        <button
          onClick={() => navigate('/student/exams')}
          className="px-6 py-2 bg-gray-200 dark:bg-gray-700 text-gray-900 dark:text-white rounded-lg hover:bg-gray-300 dark:hover:bg-gray-600"
        >
          Back to Tests
        </button>
      </div>
    </div>
  )
}

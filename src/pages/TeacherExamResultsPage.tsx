import { useState, useEffect } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { ChevronLeft } from 'lucide-react'
import { testsApi, type Test } from '../supabase/db/testsApi'
import { examAttemptsApi, type ExamAttempt } from '../supabase/db/examAttemptsApi'

export const TeacherExamResultsPage = () => {
  const navigate = useNavigate()
  const { examId } = useParams()
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [test, setTest] = useState<Test | null>(null)
  const [results, setResults] = useState<ExamAttempt[]>([])

  useEffect(() => {
    if (examId) {
      loadResults()
    }
  }, [examId])

  const loadResults = async () => {
    if (!examId) return

    try {
      setLoading(true)
      setError(null)

      // Load test info
      const testData = await testsApi.getTestById(examId)
      setTest(testData)

      // Load all results for this test
      const resultsData = await examAttemptsApi.getExamResults(examId)
      setResults(resultsData)
    } catch (err: any) {
      setError(err.message || 'Failed to load results')
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="text-center py-8">Loading exam results...</div>
    )
  }

  return (
    <div className="max-w-6xl mx-auto">
      <button
        onClick={() => navigate('/teacher/exams')}
        className="inline-flex items-center gap-2 px-4 py-2 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg mb-4"
      >
        <ChevronLeft size={18} />
        Back to Exams
      </button>

      {error && (
        <div className="mb-4 p-4 bg-red-50 dark:bg-red-900 border border-red-200 dark:border-red-700 rounded-lg text-red-700 dark:text-red-200">
          {error}
        </div>
      )}

      {test && (
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
            {test.title}
          </h1>
          <div className="flex gap-6 text-sm text-gray-600 dark:text-gray-400">
            <span><strong>Subject:</strong> {test.subject}</span>
            <span><strong>Total Marks:</strong> {test.total_marks}</span>
            <span><strong>Attempts:</strong> {results.length}</span>
          </div>
        </div>
      )}

      {results.length === 0 ? (
        <div className="text-center py-12 bg-gray-50 dark:bg-gray-800 rounded-lg">
          <p className="text-gray-500 dark:text-gray-400">
            No students have attempted this exam yet
          </p>
        </div>
      ) : (
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow overflow-hidden">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-900">
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900 dark:text-white">
                  Student
                </th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900 dark:text-white">
                  Score
                </th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900 dark:text-white">
                  Percentage
                </th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900 dark:text-white">
                  Status
                </th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900 dark:text-white">
                  Submitted
                </th>
              </tr>
            </thead>
            <tbody>
              {results.map((result: ExamAttempt, idx) => {
                const totalMarks = test?.total_marks || 1
                const percentage = Math.round((result.score_obtained / totalMarks) * 100)
                const isPassed = percentage >= 60

                return (
                  <tr
                    key={result.id}
                    className={`border-b border-gray-200 dark:border-gray-700 ${
                      idx % 2 === 0
                        ? 'bg-white dark:bg-gray-800'
                        : 'bg-gray-50 dark:bg-gray-900'
                    } hover:bg-gray-100 dark:hover:bg-gray-700`}
                  >
                    <td className="px-6 py-4 text-sm text-gray-900 dark:text-white">
                      {result.profile?.id || 'Unknown Student'}
                    </td>
                    <td className="px-6 py-4 text-sm font-semibold text-gray-900 dark:text-white">
                      {result.score_obtained}/{totalMarks}
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-900 dark:text-white">
                      <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${
                        isPassed
                          ? 'bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200'
                          : 'bg-red-100 dark:bg-red-900 text-red-800 dark:text-red-200'
                      }`}>
                        {percentage}%
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm">
                      <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${
                        isPassed
                          ? 'bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200'
                          : 'bg-red-100 dark:bg-red-900 text-red-800 dark:text-red-200'
                      }`}>
                        {isPassed ? '✓ Pass' : '✗ Fail'}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-600 dark:text-gray-400">
                      {new Date(result.created_at).toLocaleDateString()} {' '}
                      {new Date(result.created_at).toLocaleTimeString([], {
                        hour: '2-digit',
                        minute: '2-digit'
                      })}
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>

          {/* Statistics */}
          <div className="border-t border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-900 px-6 py-4 grid grid-cols-1 md:grid-cols-4 gap-4">
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400">Total Attempts</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">{results.length}</p>
            </div>
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400">Passed</p>
              <p className="text-2xl font-bold text-green-600">
                {results.filter(r => (r.score_obtained / (test?.total_marks || 1)) >= 0.6).length}
              </p>
            </div>
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400">Failed</p>
              <p className="text-2xl font-bold text-red-600">
                {results.filter(r => (r.score_obtained / (test?.total_marks || 1)) < 0.6).length}
              </p>
            </div>
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400">Average Score</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">
                {results.length > 0
                  ? (results.reduce((sum, r) => sum + r.score_obtained, 0) / results.length).toFixed(1)
                  : '0'}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

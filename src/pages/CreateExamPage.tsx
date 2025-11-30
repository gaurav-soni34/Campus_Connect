import { useState, useEffect } from 'react'
import { Plus, Trash2, Eye } from 'lucide-react'
import { testsApi, type Test } from '../supabase/db/testsApi'
import { ExamForm, type ExamFormData } from '../components/ExamForm'
import { testQuestionsApi } from '../supabase/db/testQuestionsApi'

import { useNavigate } from 'react-router-dom'

export const CreateExamPage = () => {
  const navigate = useNavigate()
  const [tests, setTests] = useState<Test[]>([])
  const [showForm, setShowForm] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [success, setSuccess] = useState<string | null>(null)

  useEffect(() => {
    loadTests()
  }, [])

  const loadTests = async () => {
    try {
      setLoading(true)
      const data = await testsApi.getAllTests()
      setTests(data)
    } catch (err: any) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  const handleCreateExam = async (formData: ExamFormData) => {
    try {
      setIsLoading(true)
      setError(null)

      // Create test
      const test = await testsApi.createTest({
        title: formData.title,
        subject: formData.subject,
        total_marks: formData.questions.length,
      })

      // Store questions for this test
      for (let i = 0; i < formData.questions.length; i++) {
        const question = formData.questions[i]
        await testQuestionsApi.createQuestion({
          test_id: test.id,
          question_text: question.question_text,
          option_a: question.option_a,
          option_b: question.option_b,
          option_c: question.option_c,
          option_d: question.option_d,
          correct_option: question.correct_option,
          order: i + 1,
        })
      }

      setTests([test, ...tests])
      setSuccess('Exam created successfully!')
      setShowForm(false)
      setTimeout(() => setSuccess(null), 3000)
    } catch (err: any) {
      setError(err.message || 'Failed to create exam')
    } finally {
      setIsLoading(false)
    }
  }

  const handleDeleteTest = async (testId: string) => {
    if (!window.confirm('Are you sure?')) return
    try {
      await testQuestionsApi.deleteTestQuestions(testId)
      await testsApi.deleteTest(testId)
      setTests(tests.filter(t => t.id !== testId))
    } catch (err: any) {
      setError(err.message || 'Failed to delete')
    }
  }

  if (loading) {
    return <div className="text-center py-8">Loading tests...</div>
  }

  return (
    <div className="max-w-6xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
          Create & Manage Tests
        </h1>
        <button
          onClick={() => setShowForm(!showForm)}
          className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-500 to-purple-500 text-white rounded-lg hover:shadow-lg"
        >
          <Plus size={20} />
          {showForm ? 'Cancel' : 'New Test'}
        </button>
      </div>

      {error && (
        <div className="mb-4 p-4 bg-red-50 dark:bg-red-900 border border-red-200 dark:border-red-700 rounded-lg text-red-700 dark:text-red-200">
          {error}
        </div>
      )}

      {success && (
        <div className="mb-4 p-4 bg-green-50 dark:bg-green-900 border border-green-200 dark:border-green-700 rounded-lg text-green-700 dark:text-green-200">
          {success}
        </div>
      )}

      {showForm ? (
        <div className="bg-white dark:bg-gray-900 rounded-lg shadow-lg p-6 mb-6">
          <ExamForm onSubmit={handleCreateExam} isLoading={isLoading} />
        </div>
      ) : tests.length === 0 ? (
        <div className="text-center py-12 bg-gray-50 dark:bg-gray-800 rounded-lg">
          <p className="text-gray-500 dark:text-gray-400 mb-4">
            No tests created yet
          </p>
          <button
            onClick={() => setShowForm(true)}
            className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-500 to-purple-500 text-white rounded-lg"
          >
            <Plus size={20} />
            Create First Test
          </button>
        </div>
      ) : (
        <div className="grid gap-4">
          {tests.map((test) => (
            <div
              key={test.id}
              className="bg-white dark:bg-gray-800 rounded-lg shadow p-6 hover:shadow-lg transition"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                    {test.title}
                  </h3>
                  <div className="flex flex-wrap gap-4 text-sm text-gray-600 dark:text-gray-400">
                    <span><strong>Subject:</strong> {test.subject}</span>
                    <span><strong>Total Marks:</strong> {test.total_marks}</span>
                  </div>
                </div>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => navigate(`/teacher/exams/${test.id}/results`)}
                  className="inline-flex items-center gap-2 px-4 py-2 bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-300 rounded-lg"
                >
                  <Eye size={18} />
                  View Results
                </button>
                <button
                  onClick={() => handleDeleteTest(test.id)}
                  className="inline-flex items-center gap-2 px-4 py-2 bg-red-100 dark:bg-red-900 text-red-700 dark:text-red-300 rounded-lg"
                >
                  <Trash2 size={18} />
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

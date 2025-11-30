import { useState, useEffect } from 'react'
import { ChevronLeft, ChevronRight, Send } from 'lucide-react'
import { Timer } from './Timer'
import { testQuestionsApi, type TestQuestion } from '../supabase/db/testQuestionsApi'
import { type Test } from '../supabase/db/testsApi'

interface ExamTakeProps {
  test: Test
  onSubmit: (answers: Record<string, string>) => Promise<void>
  isLoading?: boolean
}

export const ExamTake = ({ test, onSubmit, isLoading = false }: ExamTakeProps) => {
  const [questions, setQuestions] = useState<TestQuestion[]>([])
  const [loading, setLoading] = useState(true)
  const [currentIndex, setCurrentIndex] = useState(0)
  const [answers, setAnswers] = useState<Record<string, string>>({})
  const [showConfirm, setShowConfirm] = useState(false)
  const [timeUp, setTimeUp] = useState(false)

  useEffect(() => {
    const fetchQuestions = async () => {
      try {
        const data = await testQuestionsApi.getTestQuestions(test.id)
        
        if (!data || data.length === 0) {
          console.warn(`No questions found for test ${test.id}`)
        } else {
          console.log(`Loaded ${data.length} questions for test ${test.id}`)
          // Log first question structure to verify format
          console.log('First question structure:', data[0])
        }
        
        setQuestions(data)
      } catch (err) {
        console.error('Failed to load questions:', err)
      } finally {
        setLoading(false)
      }
    }

    fetchQuestions()
  }, [test.id])

  const handleAnswer = (questionId: string, answer: 'a' | 'b' | 'c' | 'd') => {
    console.log(`Answer set: Question ${questionId} = ${answer}`)
    setAnswers((prev) => ({
      ...prev,
      [questionId]: answer,
    }))
  }

  const handleSubmit = async () => {
    try {
      await onSubmit(answers)
      setShowConfirm(false)
    } catch (err) {
      alert('Failed to submit exam')
    }
  }

  const handleTimeUp = async () => {
    setTimeUp(true)
    await handleSubmit()
  }

  if (loading) {
    return <div className="text-center py-8">Loading questions...</div>
  }

  const currentQuestion = questions[currentIndex]
  const answeredCount = Object.keys(answers).length

  return (
    <div className="max-w-4xl mx-auto">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {/* Main exam area */}
        <div className="md:col-span-3 space-y-6">
          {/* Header with timer */}
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6 flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
                {test.title}
              </h1>
              <p className="text-gray-600 dark:text-gray-400">
                Question {currentIndex + 1} of {questions.length}
              </p>
            </div>
            <Timer
              initialMinutes={30} 
              onTimeUp={handleTimeUp}
              isActive={!timeUp && !showConfirm}
            />
          </div>

          {/* Question display */}
          {currentQuestion && (
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6 space-y-6">
              <div>
                <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
                  {currentQuestion.question_text}
                </h2>

                <div className="space-y-3">
                  {['a', 'b', 'c', 'd'].map((option) => (
                    <label
                      key={option}
                      className="flex items-start gap-4 p-4 border-2 rounded-lg cursor-pointer transition hover:bg-gray-50 dark:hover:bg-gray-700"
                      style={{
                        borderColor:
                          answers[currentQuestion.id] === option
                            ? '#3b82f6'
                            : '#e5e7eb',
                      }}
                    >
                      <input
                        type="radio"
                        name={`question_${currentQuestion.id}`}
                        value={option}
                        checked={answers[currentQuestion.id] === option}
                        onChange={() =>
                          handleAnswer(
                            currentQuestion.id,
                            option as 'a' | 'b' | 'c' | 'd'
                          )
                        }
                        className="w-5 h-5 mt-1"
                        disabled={timeUp}
                      />
                      <div>
                        <div className="font-medium text-gray-900 dark:text-white">
                          {option.toUpperCase()}.
                        </div>
                        <div className="text-gray-600 dark:text-gray-400">
                          {currentQuestion[`option_${option}` as keyof typeof currentQuestion]}
                        </div>
                      </div>
                    </label>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Navigation and submit */}
          <div className="flex gap-3 justify-between">
            <button
              onClick={() => setCurrentIndex(Math.max(0, currentIndex - 1))}
              disabled={currentIndex === 0 || timeUp}
              className="inline-flex items-center gap-2 px-4 py-2 bg-gray-200 dark:bg-gray-700 text-gray-900 dark:text-white rounded-lg disabled:opacity-50"
            >
              <ChevronLeft size={18} />
              Previous
            </button>

            <button
              onClick={() =>
                setCurrentIndex(Math.min(questions.length - 1, currentIndex + 1))
              }
              disabled={currentIndex === questions.length - 1 || timeUp}
              className="inline-flex items-center gap-2 px-4 py-2 bg-gray-200 dark:bg-gray-700 text-gray-900 dark:text-white rounded-lg disabled:opacity-50"
            >
              Next
              <ChevronRight size={18} />
            </button>

            <button
              onClick={() => setShowConfirm(true)}
              disabled={timeUp || isLoading}
              className="inline-flex items-center gap-2 px-6 py-2 bg-green-500 hover:bg-green-600 text-white rounded-lg disabled:opacity-50"
            >
              <Send size={18} />
              Submit Exam
            </button>
          </div>
        </div>

        {/* Questions sidebar */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-4 h-fit">
          <h3 className="font-semibold text-gray-900 dark:text-white mb-4">
            Questions ({answeredCount}/{questions.length})
          </h3>
          <div className="grid grid-cols-5 gap-2">
            {questions.map((q, idx) => (
              <button
                key={q.id}
                onClick={() => setCurrentIndex(idx)}
                className={`w-10 h-10 rounded font-semibold text-sm transition ${
                  idx === currentIndex
                    ? 'bg-blue-500 text-white ring-2 ring-blue-300'
                    : answers[q.id]
                      ? 'bg-green-100 dark:bg-green-900 text-green-700 dark:text-green-300'
                      : 'bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300'
                }`}
                disabled={timeUp}
              >
                {idx + 1}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Confirmation modal */}
      {showConfirm && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 max-w-md">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
              Submit Exam?
            </h2>
            <p className="text-gray-600 dark:text-gray-400 mb-2">
              You have answered {answeredCount} out of {questions.length} questions.
            </p>
            {answeredCount < questions.length && (
              <p className="text-yellow-600 dark:text-yellow-400 font-medium mb-4">
                ⚠️ {questions.length - answeredCount} question(s) left unanswered
              </p>
            )}
            <p className="text-gray-600 dark:text-gray-400 mb-6">
              Are you sure you want to submit? You cannot change your answers
              after submission.
            </p>
            <div className="flex gap-3">
              <button
                onClick={() => setShowConfirm(false)}
                className="flex-1 px-4 py-2 bg-gray-200 dark:bg-gray-700 text-gray-900 dark:text-white rounded-lg hover:bg-gray-300 dark:hover:bg-gray-600"
              >
                Continue Exam
              </button>
              <button
                onClick={handleSubmit}
                disabled={isLoading}
                className="flex-1 px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 disabled:opacity-50"
              >
                {isLoading ? 'Submitting...' : 'Submit'}
              </button>
            </div>
          </div>
        </div>
      )}

      {timeUp && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 max-w-md text-center">
            <h2 className="text-2xl font-bold text-red-600 dark:text-red-400 mb-4">
              Time's Up!
            </h2>
            <p className="text-gray-600 dark:text-gray-400 mb-4">
              Your exam has been automatically submitted.
            </p>
            <p className="text-gray-600 dark:text-gray-400">
              You answered {answeredCount} out of {questions.length} questions.
            </p>
          </div>
        </div>
      )}
    </div>
  )
}

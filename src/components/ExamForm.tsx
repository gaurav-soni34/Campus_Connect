import { useState } from 'react'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { QuestionBuilder, type Question } from './QuestionBuilder'

interface ExamFormProps {
  onSubmit: (examData: ExamFormData) => Promise<void>
  isLoading?: boolean
}

export interface ExamFormData {
  title: string
  subject: string
  description: string
  start_time: string
  end_time: string
  duration_minutes: number
  questions: Question[]
}

export const ExamForm = ({ onSubmit, isLoading = false }: ExamFormProps) => {
  const [step, setStep] = useState<'details' | 'questions'>('details')
  const [formData, setFormData] = useState<ExamFormData>({
    title: '',
    subject: '',
    description: '',
    start_time: '',
    end_time: '',
    duration_minutes: 60,
    questions: [],
  })
  const [error, setError] = useState<string | null>(null)

  const handleDetailsChange = (
    field: keyof Omit<ExamFormData, 'questions'>,
    value: string | number
  ) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }))
  }

  const handleQuestionsChange = (questions: Question[]) => {
    setFormData((prev) => ({
      ...prev,
      questions,
    }))
  }

  const validateDetails = (): boolean => {
    if (!formData.title.trim()) {
      setError('Title is required')
      return false
    }
    if (!formData.subject.trim()) {
      setError('Subject is required')
      return false
    }
    if (!formData.start_time) {
      setError('Start time is required')
      return false
    }
    if (!formData.end_time) {
      setError('End time is required')
      return false
    }
    if (new Date(formData.start_time) >= new Date(formData.end_time)) {
      setError('End time must be after start time')
      return false
    }
    if (formData.duration_minutes <= 0) {
      setError('Duration must be greater than 0')
      return false
    }
    setError(null)
    return true
  }

  const handleNextStep = () => {
    if (validateDetails()) {
      setStep('questions')
    }
  }

  const handleSubmit = async () => {
    if (formData.questions.length !== 10) {
      setError('Exactly 10 questions are required')
      return
    }

    try {
      setError(null)
      await onSubmit(formData)
    } catch (err: any) {
      setError(err.message || 'Failed to create exam')
    }
  }

  return (
    <div className="max-w-4xl mx-auto">
      {error && (
        <div className="mb-4 p-4 bg-red-50 dark:bg-red-900 border border-red-200 dark:border-red-700 rounded-lg text-red-700 dark:text-red-200">
          {error}
        </div>
      )}

      {step === 'details' ? (
        <div className="space-y-6">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
            Create New Exam
          </h2>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Exam Title
              </label>
              <input
                type="text"
                value={formData.title}
                onChange={(e) => handleDetailsChange('title', e.target.value)}
                placeholder="e.g., Mathematics Final Exam"
                className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-purple-500"
                disabled={isLoading}
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Subject
                </label>
                <input
                  type="text"
                  value={formData.subject}
                  onChange={(e) =>
                    handleDetailsChange('subject', e.target.value)
                  }
                  placeholder="e.g., Mathematics"
                  className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-purple-500"
                  disabled={isLoading}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Duration (minutes)
                </label>
                <input
                  type="number"
                  value={formData.duration_minutes}
                  onChange={(e) =>
                    handleDetailsChange('duration_minutes', parseInt(e.target.value) || 0)
                  }
                  min="1"
                  className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-purple-500"
                  disabled={isLoading}
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Description
              </label>
              <textarea
                value={formData.description}
                onChange={(e) =>
                  handleDetailsChange('description', e.target.value)
                }
                placeholder="Enter exam description or instructions..."
                rows={3}
                className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-purple-500"
                disabled={isLoading}
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Start Time
                </label>
                <input
                  type="datetime-local"
                  value={formData.start_time}
                  onChange={(e) =>
                    handleDetailsChange('start_time', e.target.value)
                  }
                  className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-purple-500"
                  disabled={isLoading}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  End Time
                </label>
                <input
                  type="datetime-local"
                  value={formData.end_time}
                  onChange={(e) =>
                    handleDetailsChange('end_time', e.target.value)
                  }
                  className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-purple-500"
                  disabled={isLoading}
                />
              </div>
            </div>
          </div>

          <div className="flex justify-end">
            <button
              onClick={handleNextStep}
              disabled={isLoading}
              className="inline-flex items-center gap-2 px-6 py-2 bg-gradient-to-r from-blue-500 to-purple-500 text-white rounded-lg hover:shadow-lg disabled:opacity-50"
            >
              Next: Add Questions
              <ArrowRight size={18} />
            </button>
          </div>
        </div>
      ) : (
        <div className="space-y-6">
          <div className="flex items-center gap-4">
            <button
              onClick={() => setStep('details')}
              disabled={isLoading}
              className="inline-flex items-center gap-2 px-4 py-2 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg"
            >
              <ArrowLeft size={18} />
              Back
            </button>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
              Add Questions
            </h2>
          </div>

          <div className="bg-blue-50 dark:bg-blue-900 p-4 rounded-lg">
            <p className="text-sm text-blue-700 dark:text-blue-200">
              <strong>Exam:</strong> {formData.title} • <strong>Subject:</strong>{' '}
              {formData.subject} • <strong>Duration:</strong>{' '}
              {formData.duration_minutes} minutes
            </p>
          </div>

          <QuestionBuilder
            questions={formData.questions}
            onQuestionsChange={handleQuestionsChange}
            onSave={handleSubmit}
            isLoading={isLoading}
          />

          {formData.questions.length < 10 && (
            <div className="p-4 bg-yellow-50 dark:bg-yellow-900 rounded-lg text-yellow-700 dark:text-yellow-200">
              Please add {10 - formData.questions.length} more question(s) to complete the exam
            </div>
          )}
        </div>
      )}
    </div>
  )
}

import { useState } from 'react'
import { Plus, Trash2 } from 'lucide-react'

export interface Question {
  id?: string
  question_text: string
  option_a: string
  option_b: string
  option_c: string
  option_d: string
  correct_option: 'a' | 'b' | 'c' | 'd'
}

interface QuestionBuilderProps {
  questions: Question[]
  onQuestionsChange: (questions: Question[]) => void
  onSave?: () => void
  isLoading?: boolean
}

export const QuestionBuilder = ({
  questions,
  onQuestionsChange,
  onSave,
  isLoading = false,
}: QuestionBuilderProps) => {
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null)

  const addQuestion = () => {
    const newQuestion: Question = {
      question_text: '',
      option_a: '',
      option_b: '',
      option_c: '',
      option_d: '',
      correct_option: 'a',
    }
    onQuestionsChange([...questions, newQuestion])
    setExpandedIndex(questions.length)
  }

  const updateQuestion = (index: number, updates: Partial<Question>) => {
    const updated = [...questions]
    updated[index] = { ...updated[index], ...updates }
    onQuestionsChange(updated)
  }

  const deleteQuestion = (index: number) => {
    onQuestionsChange(questions.filter((_, i) => i !== index))
    if (expandedIndex === index) setExpandedIndex(null)
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
          Questions ({questions.length}/10)
        </h3>
        {questions.length < 10 && (
          <button
            onClick={addQuestion}
            disabled={isLoading}
            className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-500 to-purple-500 text-white rounded-lg hover:shadow-lg disabled:opacity-50"
          >
            <Plus size={18} />
            Add Question
          </button>
        )}
      </div>

      <div className="space-y-3">
        {questions.map((question, index) => (
          <div
            key={index}
            className="border border-gray-200 dark:border-gray-700 rounded-lg overflow-hidden"
          >
            <button
              onClick={() =>
                setExpandedIndex(expandedIndex === index ? null : index)
              }
              className="w-full px-4 py-3 bg-gray-50 dark:bg-gray-800 hover:bg-gray-100 dark:hover:bg-gray-700 flex items-center justify-between"
            >
              <span className="font-medium text-gray-900 dark:text-white">
                Q{index + 1}: {question.question_text || '(No question text)'}
              </span>
              <div className="flex items-center gap-2">
                <button
                  onClick={(e) => {
                    e.stopPropagation()
                    deleteQuestion(index)
                  }}
                  className="p-1 hover:bg-red-100 dark:hover:bg-red-900 rounded text-red-600 dark:text-red-400"
                  disabled={isLoading}
                >
                  <Trash2 size={18} />
                </button>
                <span>{expandedIndex === index ? '−' : '+'}</span>
              </div>
            </button>

            {expandedIndex === index && (
              <div className="p-4 space-y-4 border-t border-gray-200 dark:border-gray-700">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Question Text
                  </label>
                  <textarea
                    value={question.question_text}
                    onChange={(e) =>
                      updateQuestion(index, {
                        question_text: e.target.value,
                      })
                    }
                    rows={2}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                    disabled={isLoading}
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  {['a', 'b', 'c', 'd'].map((opt) => (
                    <div key={opt}>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                        Option {opt.toUpperCase()}
                      </label>
                      <input
                        type="text"
                        value={question[`option_${opt}` as keyof Question] || ''}
                        onChange={(e) =>
                          updateQuestion(index, {
                            [`option_${opt}`]: e.target.value,
                          } as any)
                        }
                        className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                        disabled={isLoading}
                      />
                    </div>
                  ))}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Correct Answer
                  </label>
                  <div className="flex gap-2">
                    {['a', 'b', 'c', 'd'].map((opt) => (
                      <label key={opt} className="flex items-center gap-2">
                        <input
                          type="radio"
                          name={`correct_${index}`}
                          checked={question.correct_option === opt}
                          onChange={() =>
                            updateQuestion(index, {
                              correct_option: opt as 'a' | 'b' | 'c' | 'd',
                            })
                          }
                          disabled={isLoading}
                          className="w-4 h-4"
                        />
                        <span className="text-gray-700 dark:text-gray-300">
                          {opt.toUpperCase()}
                        </span>
                      </label>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>

      {questions.length === 0 && (
        <div className="text-center py-8 text-gray-500 dark:text-gray-400">
          No questions added yet. Click "Add Question" to create MCQs.
        </div>
      )}

      {questions.length >= 10 && onSave && (
        <button
          onClick={onSave}
          disabled={isLoading}
          className="w-full px-4 py-2 bg-green-500 hover:bg-green-600 text-white rounded-lg disabled:opacity-50"
        >
          {isLoading ? 'Saving...' : 'Save All Questions'}
        </button>
      )}
    </div>
  )
}

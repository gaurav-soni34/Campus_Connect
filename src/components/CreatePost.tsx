import { useState } from 'react'
import { Image as ImageIcon, PlusCircle, X } from 'lucide-react'
import { communityApi } from '../supabase/db/communityApi'
import { useSessionUser } from '../hooks/useRole'

interface CreatePostProps {
  onPostCreated: () => void
}

export const CreatePost = ({ onPostCreated }: CreatePostProps) => {
  const { id: userId } = useSessionUser()
  const [content, setContent] = useState('')
  const [imageUrl, setImageUrl] = useState<string | null>(null)
  const [imageFile, setImageFile] = useState<File | null>(null)
  const [isPoll, setIsPoll] = useState(false)
  const [pollQuestion, setPollQuestion] = useState('')
  const [pollOptions, setPollOptions] = useState(['', ''])
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleImageSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    if (file.size > 5 * 1024 * 1024) {
      setError('Image size must be less than 5MB')
      return
    }

    setImageFile(file)
    const reader = new FileReader()
    reader.onload = (event) => {
      setImageUrl(event.target?.result as string)
    }
    reader.readAsDataURL(file)
  }

  const handlePollOptionChange = (index: number, value: string) => {
    const newOptions = [...pollOptions]
    newOptions[index] = value
    setPollOptions(newOptions)
  }

  const addPollOption = () => {
    setPollOptions([...pollOptions, ''])
  }

  const removePollOption = (index: number) => {
    if (pollOptions.length > 2) {
      setPollOptions(pollOptions.filter((_, i) => i !== index))
    }
  }

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (!userId) return

    if (!content.trim() && !isPoll) {
      setError('Please write something')
      return
    }

    if (isPoll && !pollQuestion.trim()) {
      setError('Please enter a poll question')
      return
    }

    if (isPoll && pollOptions.some((opt) => !opt.trim())) {
      setError('All poll options must be filled')
      return
    }

    setIsLoading(true)
    setError(null)

    try {
      let uploadedImageUrl = null

      if (imageFile) {
        uploadedImageUrl = await communityApi.uploadImage(imageFile, userId)
      }

      await communityApi.createPost(
        userId,
        content || '',
        uploadedImageUrl,
        isPoll ? pollQuestion : null,
        isPoll ? pollOptions : null
      )

      setContent('')
      setImageUrl(null)
      setImageFile(null)
      setIsPoll(false)
      setPollQuestion('')
      setPollOptions(['', ''])
      onPostCreated()
    } catch (err: any) {
      setError(err.message || 'Failed to create post')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 mb-6">
      <div className="flex items-start gap-4">
        <div className="w-12 h-12 bg-gradient-to-br from-blue-400 to-purple-500 rounded-full" />
        <div className="flex-1">
          <form onSubmit={handleSubmit} className="space-y-4">
            <textarea
              placeholder="What's on your mind?"
              value={content}
              onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) => setContent(e.target.value)}
              disabled={isLoading || isPoll}
              className="w-full px-4 py-3 bg-gray-50 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 rounded-lg resize-none focus:outline-none focus:ring-2 focus:ring-blue-500"
              rows={3}
            />

            {isPoll && (
              <div className="bg-gray-50 dark:bg-gray-700 p-4 rounded-lg space-y-3">
                <input
                  type="text"
                  placeholder="What's your question?"
                  value={pollQuestion}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) => setPollQuestion(e.target.value)}
                  disabled={isLoading}
                  className="w-full px-4 py-2 bg-white dark:bg-gray-600 border border-gray-300 dark:border-gray-500 text-gray-900 dark:text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <div className="space-y-2">
                  {pollOptions.map((option, index) => (
                    <div key={index} className="flex gap-2">
                      <input
                        type="text"
                        placeholder={`Option ${index + 1}`}
                        value={option}
                        onChange={(e: React.ChangeEvent<HTMLInputElement>) => handlePollOptionChange(index, e.target.value)}
                        disabled={isLoading}
                        className="flex-1 px-4 py-2 bg-white dark:bg-gray-600 border border-gray-300 dark:border-gray-500 text-gray-900 dark:text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                      {pollOptions.length > 2 && (
                        <button
                          type="button"
                          onClick={() => removePollOption(index)}
                          className="text-red-500 hover:text-red-700"
                        >
                          <X size={20} />
                        </button>
                      )}
                    </div>
                  ))}
                  {pollOptions.length < 5 && (
                    <button
                      type="button"
                      onClick={addPollOption}
                      className="text-blue-500 hover:text-blue-700 flex items-center gap-1 text-sm"
                    >
                      <PlusCircle size={16} /> Add option
                    </button>
                  )}
                </div>
              </div>
            )}

            {imageUrl && (
              <div className="relative">
                <img
                  src={imageUrl}
                  alt="preview"
                  className="w-full max-h-96 object-cover rounded-lg"
                />
                <button
                  type="button"
                  onClick={() => {
                    setImageUrl(null)
                    setImageFile(null)
                  }}
                  className="absolute top-2 right-2 bg-red-500 text-white p-1 rounded-full hover:bg-red-600"
                >
                  <X size={20} />
                </button>
              </div>
            )}

            {error && (
              <div className="bg-red-50 dark:bg-red-900 text-red-700 dark:text-red-200 p-3 rounded-lg text-sm">
                {error}
              </div>
            )}

            <div className="flex items-center justify-between gap-2">
              <div className="flex gap-2">
                <label>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleImageSelect}
                    disabled={isLoading || isPoll}
                    className="hidden"
                  />
                  <button
                    type="button"
                    onClick={(e: React.MouseEvent<HTMLButtonElement>) => {
                      const inputElement = (e.currentTarget.parentElement as HTMLElement)?.querySelector('input[type="file"]') as HTMLInputElement
                      inputElement?.click()
                    }}
                    disabled={isLoading || isPoll}
                    className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg text-gray-600 dark:text-gray-400 disabled:opacity-50 transition"
                    title="Add image"
                  >
                    <ImageIcon size={20} />
                  </button>
                </label>

                <button
                  type="button"
                  onClick={() => {
                    setIsPoll(!isPoll)
                    setContent('')
                  }}
                  disabled={isLoading}
                  className={`p-2 rounded-lg text-sm font-medium flex items-center gap-1 transition ${
                    isPoll
                      ? 'bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-300'
                      : 'hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-600 dark:text-gray-400'
                  }`}
                >
                  <PlusCircle size={18} /> Poll
                </button>
              </div>

              <button
                type="submit"
                disabled={isLoading || (!content.trim() && !isPoll)}
                className="px-6 py-2 bg-gradient-to-r from-blue-500 to-purple-600 hover:shadow-lg disabled:opacity-50 text-white rounded-lg font-medium transition"
              >
                {isLoading ? 'Posting...' : 'Post'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}

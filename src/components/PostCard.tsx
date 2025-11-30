import { useState } from 'react'
import { Heart, MessageCircle, MoreVertical } from 'lucide-react'
import { type Post } from '../supabase/db/communityApi'
import { communityApi } from '../supabase/db/communityApi'
import { useSessionUser } from '../hooks/useRole'
import { CommentsModal } from './CommentsModal'

interface PostCardProps {
  post: Post
  onPostUpdated: () => void
}

export const PostCard = ({ post, onPostUpdated }: PostCardProps) => {
  const { id: userId } = useSessionUser()
  const [showComments, setShowComments] = useState(false)
  const [showMenu, setShowMenu] = useState(false)
  const [isLiked, setIsLiked] = useState(post.liked_by_user || false)
  const [likesCount, setLikesCount] = useState(post.likes_count || 0)
  const [selectedVote, setSelectedVote] = useState<number | null>(null)
  const [pollVotes, setPollVotes] = useState<{ [key: number]: number }>({})
  const [isDeleting, setIsDeleting] = useState(false)

  const handleLikeClick = async () => {
    try {
      if (isLiked) {
        await communityApi.unlikePost(post.id, userId!)
        setLikesCount(likesCount - 1)
      } else {
        await communityApi.likePost(post.id, userId!)
        setLikesCount(likesCount + 1)
      }
      setIsLiked(!isLiked)
    } catch (err) {
      console.error('Error toggling like:', err)
    }
  }

  const handlePollVote = async (optionIndex: number) => {
    try {
      if (selectedVote === optionIndex) return
      await communityApi.votePoll(post.id, userId!, optionIndex)
      setSelectedVote(optionIndex)

      const newVotes = { ...pollVotes }
      if (selectedVote !== null) {
        newVotes[selectedVote] = (newVotes[selectedVote] || 0) - 1
      }
      newVotes[optionIndex] = (newVotes[optionIndex] || 0) + 1
      setPollVotes(newVotes)
    } catch (err: any) {
      if (err.message !== 'You have already voted on this poll') {
        console.error('Error voting on poll:', err)
      }
    }
  }

  const handleDeletePost = async () => {
    if (!confirm('Are you sure you want to delete this post?')) return

    try {
      setIsDeleting(true)

      if (post.image_url) {
        await communityApi.deleteImage(post.image_url)
      }

      await communityApi.deletePost(post.id)
      onPostUpdated()
    } catch (err) {
      console.error('Error deleting post:', err)
      alert('Failed to delete post')
    } finally {
      setIsDeleting(false)
      setShowMenu(false)
    }
  }

  return (
    <>
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 mb-6">
        {/* Header */}
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-gradient-to-br from-blue-400 to-purple-500 rounded-full" />
            <div>
              <h3 className="font-semibold text-gray-900 dark:text-white">
                {post.author_profile?.full_name || 'Unknown'}
              </h3>
              <p className="text-xs text-gray-500 dark:text-gray-400">
                {post.author_profile?.role || 'student'}
              </p>
              <p className="text-xs text-gray-400 dark:text-gray-500">
                {new Date(post.created_at).toLocaleDateString()}
              </p>
            </div>
          </div>

          {/* Menu */}
          {userId === post.author_id && (
            <div className="relative">
              <button
                onClick={() => setShowMenu(!showMenu)}
                className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-full text-gray-600 dark:text-gray-400"
              >
                <MoreVertical size={18} />
              </button>
              {showMenu && (
                <div className="absolute right-0 mt-2 w-48 bg-white dark:bg-gray-700 rounded-lg shadow-lg border border-gray-200 dark:border-gray-600 z-10">
                  <button
                    onClick={handleDeletePost}
                    disabled={isDeleting}
                    className="w-full text-left px-4 py-2 text-red-600 hover:bg-red-50 dark:hover:bg-red-900 disabled:opacity-50 font-medium"
                  >
                    {isDeleting ? 'Deleting...' : 'Delete'}
                  </button>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Content */}
        {post.content && (
          <p className="text-gray-900 dark:text-gray-100 mb-4">{post.content}</p>
        )}

        {/* Image */}
        {post.image_url && (
          <img
            src={post.image_url}
            alt="post"
            className="w-full max-h-96 object-cover rounded-lg mb-4"
          />
        )}

        {/* Poll */}
        {post.poll_question && post.poll_options && (
          <div className="bg-gray-50 dark:bg-gray-700 p-4 rounded-lg mb-4">
            <h4 className="font-semibold text-gray-900 dark:text-white mb-3">
              {post.poll_question}
            </h4>
            <div className="space-y-2">
              {post.poll_options.map((option, index) => {
                const votes = pollVotes[index] || 0
                const isSelected = selectedVote === index
                return (
                  <button
                    key={index}
                    onClick={() => handlePollVote(index)}
                    disabled={selectedVote !== null && !isSelected}
                    className={`w-full text-left p-3 rounded-lg border-2 transition disabled:opacity-50 ${
                      isSelected
                        ? 'border-blue-500 bg-blue-50 dark:bg-blue-900'
                        : 'border-gray-300 dark:border-gray-600 hover:border-blue-300 dark:hover:border-blue-500'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-gray-900 dark:text-white">{option}</span>
                      {votes > 0 && (
                        <span className="text-xs text-gray-500 dark:text-gray-400">
                          {votes} votes
                        </span>
                      )}
                    </div>
                  </button>
                )
              })}
            </div>
          </div>
        )}

        {/* Interactions */}
        <div className="flex items-center justify-between pt-4 border-t border-gray-200 dark:border-gray-700">
          <button
            onClick={handleLikeClick}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg transition ${
              isLiked
                ? 'text-red-500 bg-red-50 dark:bg-red-900'
                : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700'
            }`}
          >
            <Heart size={18} fill={isLiked ? 'currentColor' : 'none'} />
            <span className="text-sm font-medium">{likesCount}</span>
          </button>

          <button
            onClick={() => setShowComments(true)}
            className="flex items-center gap-2 px-4 py-2 text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition"
          >
            <MessageCircle size={18} />
            <span className="text-sm font-medium">{post.comments_count || 0}</span>
          </button>
        </div>
      </div>

      {showComments && (
        <CommentsModal postId={post.id} onClose={() => setShowComments(false)} />
      )}
    </>
  )
}

import { useState, useEffect } from 'react'
import { CreatePost } from './CreatePost'
import { PostCard } from './PostCard'
import { communityApi, type Post } from '../supabase/db/communityApi'
import { useSessionUser } from '../hooks/useRole'

export const MainFeed = () => {
  const { id: userId } = useSessionUser()
  const [posts, setPosts] = useState<Post[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    loadPosts()
  }, [userId])

  const loadPosts = async () => {
    try {
      setIsLoading(true)
      setError(null)

      if (userId) {
        const data = await communityApi.getPostsWithLikeStatus(userId)
        setPosts(data)
      } else {
        const data = await communityApi.getPosts()
        setPosts(data)
      }
    } catch (err: any) {
      console.error('Error loading posts:', err)
      setError('Failed to load posts')
    } finally {
      setIsLoading(false)
    }
  }

  const handlePostCreated = () => {
    loadPosts()
  }

  return (
    <div className="max-w-2xl mx-auto">
      <CreatePost onPostCreated={handlePostCreated} />

      {error && (
        <div className="bg-red-50 dark:bg-red-900 text-red-700 dark:text-red-200 p-4 rounded-lg mb-6 text-center">
          {error}
        </div>
      )}

      {isLoading ? (
        <div className="flex items-center justify-center py-12">
          <p className="text-gray-500 dark:text-gray-400">Loading posts...</p>
        </div>
      ) : posts.length === 0 ? (
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-12 text-center">
          <p className="text-gray-500 dark:text-gray-400 mb-2">No posts yet</p>
          <p className="text-sm text-gray-400 dark:text-gray-500">Be the first to share something!</p>
        </div>
      ) : (
        posts.map((post) => <PostCard key={post.id} post={post} onPostUpdated={handlePostCreated} />)
      )}
    </div>
  )
}

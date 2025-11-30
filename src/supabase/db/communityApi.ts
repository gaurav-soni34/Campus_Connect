import { supabase } from '../../lib/supabaseClient'

export type Post = {
  id: string
  author_id: string
  author_name?: string
  author_role?: string
  content: string
  image_url?: string | null
  poll_question?: string | null
  poll_options?: string[] | null
  created_at: string
  updated_at: string
  likes_count?: number
  comments_count?: number
  liked_by_user?: boolean
  author_profile?: {
    full_name: string
    role: string
  }
}

export type Comment = {
  id: string
  post_id: string
  author_id: string
  author_name?: string
  author_role?: string
  content: string
  created_at: string
  updated_at: string
  author_profile?: {
    full_name: string
    role: string
  }
}

export type Like = {
  id: string
  post_id: string
  user_id: string
  created_at: string
}

export type PollVote = {
  id: string
  post_id: string
  user_id: string
  option_index: number
  created_at: string
}

export const communityApi = {
  // Get all posts with likes and comments count
  async getPosts() {
    try {
      const { data: posts, error } = await supabase
        .from('posts')
        .select(
          `id, author_id, content, image_url, poll_question, poll_options, 
           created_at, updated_at, 
           author_profile:author_id(full_name, role),
           likes(id),
           comments(id),
           poll_votes(id)`
        )
        .order('created_at', { ascending: false })

      if (error) throw error

      // Transform to include counts
      const transformedPosts = posts?.map((post: any) => ({
        ...post,
        author_profile: Array.isArray(post.author_profile) ? post.author_profile[0] : post.author_profile,
        likes_count: post.likes?.length || 0,
        comments_count: post.comments?.length || 0,
        poll_votes_count: post.poll_votes?.length || 0,
      })) || []

      return transformedPosts as unknown as Post[]
    } catch (err: any) {
      console.error('Error fetching posts:', err)
      throw err
    }
  },

  // Get posts with current user's like status
  async getPostsWithLikeStatus(userId: string) {
    try {
      const { data: posts, error } = await supabase
        .from('posts')
        .select(
          `id, author_id, content, image_url, poll_question, poll_options, 
           created_at, updated_at,
           author_profile:author_id(full_name, role),
           likes(id, user_id),
           comments(id),
           poll_votes(id, user_id, option_index)`
        )
        .order('created_at', { ascending: false })

      if (error) throw error

      const transformedPosts = posts?.map((post: any) => ({
        ...post,
        author_profile: Array.isArray(post.author_profile) ? post.author_profile[0] : post.author_profile,
        likes_count: post.likes?.length || 0,
        comments_count: post.comments?.length || 0,
        liked_by_user: post.likes?.some((like: any) => like.user_id === userId) || false,
        poll_votes: post.poll_votes || [],
      })) || []

      return transformedPosts as unknown as Post[]
    } catch (err: any) {
      console.error('Error fetching posts with like status:', err)
      throw err
    }
  },

  // Create a new post
  async createPost(
    authorId: string,
    content: string,
    imageUrl?: string | null,
    pollQuestion?: string | null,
    pollOptions?: string[] | null
  ) {
    try {
      const { data, error } = await supabase
        .from('posts')
        .insert([
          {
            author_id: authorId,
            content,
            image_url: imageUrl || null,
            poll_question: pollQuestion || null,
            poll_options: pollOptions || null,
          },
        ])
        .select(
          `id, author_id, content, image_url, poll_question, poll_options, 
           created_at, updated_at,
           author_profile:author_id(full_name, role),
           likes(id),
           comments(id)`
        )
        .single()

      if (error) throw error

      const post = {
        ...data,
        author_profile: Array.isArray(data.author_profile) ? data.author_profile[0] : data.author_profile,
        likes_count: 0,
        comments_count: 0,
        liked_by_user: false,
      }

      console.log('Post created:', post)
      return post as unknown as Post
    } catch (err: any) {
      console.error('Error creating post:', err)
      throw err
    }
  },

  // Update a post
  async updatePost(
    postId: string,
    content: string,
    imageUrl?: string | null,
    pollQuestion?: string | null,
    pollOptions?: string[] | null
  ) {
    try {
      const { data, error } = await supabase
        .from('posts')
        .update({
          content,
          image_url: imageUrl || null,
          poll_question: pollQuestion || null,
          poll_options: pollOptions || null,
          updated_at: new Date().toISOString(),
        })
        .eq('id', postId)
        .select(
          `id, author_id, content, image_url, poll_question, poll_options, 
           created_at, updated_at,
           author_profile:author_id(full_name, role),
           likes(id),
           comments(id)`
        )
        .single()

      if (error) throw error

      const post = {
        ...data,
        author_profile: Array.isArray(data.author_profile) ? data.author_profile[0] : data.author_profile,
        likes_count: data.likes?.length || 0,
        comments_count: data.comments?.length || 0,
      }

      console.log('Post updated:', post)
      return post as unknown as Post
    } catch (err: any) {
      console.error('Error updating post:', err)
      throw err
    }
  },

  // Delete a post
  async deletePost(postId: string) {
    try {
      const { error } = await supabase.from('posts').delete().eq('id', postId)

      if (error) throw error

      console.log('Post deleted:', postId)
    } catch (err: any) {
      console.error('Error deleting post:', err)
      throw err
    }
  },

  // Like a post
  async likePost(postId: string, userId: string) {
    try {
      const { data, error } = await supabase
        .from('likes')
        .insert([{ post_id: postId, user_id: userId }])
        .select()
        .single()

      if (error) throw error

      console.log('Post liked:', postId)
      return data as Like
    } catch (err: any) {
      console.error('Error liking post:', err)
      throw err
    }
  },

  // Unlike a post
  async unlikePost(postId: string, userId: string) {
    try {
      const { error } = await supabase
        .from('likes')
        .delete()
        .eq('post_id', postId)
        .eq('user_id', userId)

      if (error) throw error

      console.log('Post unliked:', postId)
    } catch (err: any) {
      console.error('Error unliking post:', err)
      throw err
    }
  },

  // Get comments for a post
  async getComments(postId: string) {
    try {
      const { data, error } = await supabase
        .from('comments')
        .select(
          `id, post_id, author_id, content, created_at, updated_at,
           author_profile:author_id(full_name, role)`
        )
        .eq('post_id', postId)
        .order('created_at', { ascending: true })

      if (error) throw error

      const comments = (data || []).map((comment: any) => ({
        ...comment,
        author_profile: Array.isArray(comment.author_profile)
          ? comment.author_profile[0]
          : comment.author_profile,
      }))

      return comments as unknown as Comment[]
    } catch (err: any) {
      console.error('Error fetching comments:', err)
      throw err
    }
  },

  // Add a comment
  async addComment(postId: string, authorId: string, content: string) {
    try {
      const { data, error } = await supabase
        .from('comments')
        .insert([{ post_id: postId, author_id: authorId, content }])
        .select(
          `id, post_id, author_id, content, created_at, updated_at,
           author_profile:author_id(full_name, role)`
        )
        .single()

      if (error) throw error

      const comment = {
        ...data,
        author_profile: Array.isArray(data.author_profile)
          ? data.author_profile[0]
          : data.author_profile,
      }

      console.log('Comment added:', comment)
      return comment as unknown as Comment
    } catch (err: any) {
      console.error('Error adding comment:', err)
      throw err
    }
  },

  // Vote on a poll
  async votePoll(postId: string, userId: string, optionIndex: number) {
    try {
      // Check if user already voted
      const { data: existingVote } = await supabase
        .from('poll_votes')
        .select('id')
        .eq('post_id', postId)
        .eq('user_id', userId)
        .single()

      if (existingVote) {
        throw new Error('You have already voted on this poll')
      }

      const { data, error } = await supabase
        .from('poll_votes')
        .insert([{ post_id: postId, user_id: userId, option_index: optionIndex }])
        .select()
        .single()

      if (error) throw error

      console.log('Poll voted:', postId, optionIndex)
      return data as PollVote
    } catch (err: any) {
      console.error('Error voting on poll:', err)
      throw err
    }
  },

  // Upload image to storage
  async uploadImage(file: File, userId: string) {
    try {
      const fileExt = file.name.split('.').pop()
      const fileName = `${userId}/${Date.now()}.${fileExt}`

      const { error: uploadError } = await supabase.storage
        .from('images')
        .upload(fileName, file, { cacheControl: '3600', upsert: false })

      if (uploadError) throw uploadError

      const {
        data: { publicUrl },
      } = supabase.storage.from('images').getPublicUrl(fileName)

      console.log('Image uploaded:', publicUrl)
      return publicUrl
    } catch (err: any) {
      console.error('Error uploading image:', err)
      throw err
    }
  },

  // Delete image from storage
  async deleteImage(imageUrl: string) {
    try {
      const fileName = imageUrl.split('/').pop()
      if (!fileName) return

      const { error } = await supabase.storage
        .from('images')
        .remove([fileName])

      if (error) throw error

      console.log('Image deleted:', fileName)
    } catch (err: any) {
      console.error('Error deleting image:', err)
      throw err
    }
  },
}

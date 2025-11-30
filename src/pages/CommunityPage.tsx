import { useState } from 'react'
import { Heart, MessageCircle, Share2, MoreVertical, Zap, TrendingUp, Users, Award } from 'lucide-react'
import { Calendar } from 'lucide-react'

// Mock data
const mockPosts = [
  {
    id: 1,
    author: {
      name: 'Rajesh Kumar',
      role: 'Teacher',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face',
    },
    content: 'Just finished an amazing React workshop! Excited to see how my students apply these concepts in their projects.',
    image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=400&h=300&fit=crop',
    timestamp: '2 hours ago',
    likes: 142,
    comments: 23,
    shares: 8,
    liked: false,
  },
  {
    id: 2,
    author: {
      name: 'Priya Sharma',
      role: 'Student',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop&crop=face',
    },
    content: 'Looking for study partners for the upcoming Data Structures exam. Anyone interested? 📚',
    timestamp: '4 hours ago',
    likes: 89,
    comments: 34,
    shares: 5,
    liked: false,
  },
  {
    id: 3,
    author: {
      name: 'Amit Patel',
      role: 'Alumni',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop&crop=face',
    },
    content: 'Happy to announce that I just got placed at Google! Thank you to all my teachers and friends who supported me throughout my journey. Grateful to this amazing community! 🎉',
    image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=400&h=300&fit=crop',
    timestamp: '1 day ago',
    likes: 456,
    comments: 89,
    shares: 124,
    liked: false,
  },
]

const filterItems = [
  { name: 'All Posts', icon: Zap },
  { name: 'Trending', icon: TrendingUp },
  { name: 'Following', icon: Users },
  { name: 'Saved', icon: Award },
]

const trendingTopics = ['#ReactJS', '#DataStructures', '#WebDevelopment', '#AI', '#Internships', '#Placement']

const upcomingEvents = [
  {
    title: 'React Workshop',
    date: 'Dec 5, 2024',
    details: 'Learn advanced React patterns and hooks',
  },
  {
    title: 'Placement Drive',
    date: 'Dec 15, 2024',
    details: 'Multiple companies hiring for internships',
  },
  {
    title: 'Alumni Meet',
    date: 'Dec 20, 2024',
    details: 'Connect with successful alumni',
  },
]

const communityStats = [
  { label: 'Total Members', value: '2,456', icon: Users, subtitle: 'Active this month' },
  { label: 'Posts Today', value: '342', icon: Zap, subtitle: 'Growing community' },
  { label: 'Trending Topics', value: '18', icon: TrendingUp, subtitle: 'Hot discussions' },
  { label: 'Success Stories', value: '156', icon: Award, subtitle: 'Placed members' },
]

const featuredAlumni = [
  {
    name: 'Alex Thompson',
    role: 'CEO at TechCorp',
    avatar: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=50&h=50&fit=crop&crop=face',
  },
  {
    name: 'Sarah Johnson',
    role: 'Senior Developer at Microsoft',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=50&h=50&fit=crop&crop=face',
  },
]

export const CommunityPage = () => {
  const [posts, setPosts] = useState(mockPosts)
  const [activeFilter, setActiveFilter] = useState('All Posts')

  const toggleLike = (postId) => {
    setPosts(
      posts.map((post) =>
        post.id === postId
          ? { ...post, liked: !post.liked, likes: post.liked ? post.likes - 1 : post.likes + 1 }
          : post
      )
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-gray-900 dark:to-gray-800 py-8 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-blue-900 dark:text-white mb-2">Community</h1>
          <p className="text-blue-700 dark:text-blue-300">
            Connect with students and teachers. Share ideas, ask questions, and collaborate.
          </p>
        </div>

        {/* Main Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Left Sidebar */}
          <aside className="space-y-6">
            {/* Filters */}
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg border border-blue-200 dark:border-blue-900 overflow-hidden">
              <div className="bg-blue-900 text-white p-4">
                <h3 className="text-lg font-semibold">Filters</h3>
              </div>
              <div className="p-4 space-y-2">
                {filterItems.map((item) => (
                  <button
                    key={item.name}
                    onClick={() => setActiveFilter(item.name)}
                    className={`w-full flex items-center px-4 py-2 rounded-lg transition-all duration-200 text-sm font-medium ${
                      activeFilter === item.name
                        ? 'bg-blue-900 text-white'
                        : 'text-blue-900 dark:text-blue-300 hover:bg-blue-100 dark:hover:bg-blue-900'
                    }`}
                  >
                    <item.icon className="h-4 w-4 mr-3" />
                    {item.name}
                  </button>
                ))}
              </div>
            </div>

            {/* Trending Topics */}
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg border border-blue-200 dark:border-blue-900 overflow-hidden">
              <div className="bg-blue-900 text-white p-4">
                <h3 className="text-lg font-semibold">Trending Topics</h3>
              </div>
              <div className="p-4">
                <div className="flex flex-wrap gap-2">
                  {trendingTopics.map((topic) => (
                    <span
                      key={topic}
                      className="px-3 py-1 bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-300 rounded-full text-sm hover:bg-blue-200 dark:hover:bg-blue-800 cursor-pointer transition-colors"
                    >
                      {topic}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Featured Alumni */}
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg border border-blue-200 dark:border-blue-900 overflow-hidden">
              <div className="bg-blue-900 text-white p-4">
                <h3 className="text-lg font-semibold">Featured Alumni</h3>
              </div>
              <div className="p-4 space-y-3">
                {featuredAlumni.map((alumni) => (
                  <div
                    key={alumni.name}
                    className="flex items-center space-x-3 p-3 bg-blue-50 dark:bg-blue-900 rounded-lg hover:bg-blue-100 dark:hover:bg-blue-800 transition-colors cursor-pointer"
                  >
                    <img
                      src={alumni.avatar}
                      alt={alumni.name}
                      className="w-12 h-12 rounded-full border-2 border-blue-200 dark:border-blue-700"
                    />
                    <div className="min-w-0">
                      <p className="font-medium text-blue-900 dark:text-blue-100 text-sm truncate">{alumni.name}</p>
                      <p className="text-xs text-blue-700 dark:text-blue-300 truncate">{alumni.role}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </aside>

          {/* Main Feed */}
          <div className="lg:col-span-2 space-y-6">
            {posts.map((post) => (
              <div
                key={post.id}
                className="bg-white dark:bg-gray-800 rounded-lg shadow-lg border border-blue-200 dark:border-blue-900 overflow-hidden hover:shadow-xl transition-shadow"
              >
                {/* Post Header */}
                <div className="p-4 border-b border-blue-100 dark:border-blue-900">
                  <div className="flex items-start justify-between">
                    <div className="flex items-center space-x-3">
                      <img
                        src={post.author.avatar}
                        alt={post.author.name}
                        className="w-12 h-12 rounded-full border-2 border-blue-200 dark:border-blue-700"
                      />
                      <div>
                        <h4 className="font-semibold text-blue-900 dark:text-white">{post.author.name}</h4>
                        <p className="text-xs text-blue-600 dark:text-blue-400">{post.author.role}</p>
                      </div>
                    </div>
                    <button className="p-2 hover:bg-blue-100 dark:hover:bg-blue-900 rounded-full">
                      <MoreVertical className="h-4 w-4 text-blue-600 dark:text-blue-400" />
                    </button>
                  </div>
                </div>

                {/* Post Content */}
                <div className="p-4">
                  <p className="text-blue-900 dark:text-blue-100 mb-3">{post.content}</p>
                  {post.image && (
                    <img
                      src={post.image}
                      alt="Post"
                      className="w-full h-64 object-cover rounded-lg mb-3"
                    />
                  )}
                  <p className="text-xs text-blue-600 dark:text-blue-400">{post.timestamp}</p>
                </div>

                {/* Post Stats */}
                <div className="px-4 py-2 bg-blue-50 dark:bg-blue-900 bg-opacity-50 text-xs text-blue-700 dark:text-blue-300 border-t border-blue-100 dark:border-blue-900">
                  <div className="flex justify-between">
                    <span>{post.likes} likes</span>
                    <span>{post.comments} comments • {post.shares} shares</span>
                  </div>
                </div>

                {/* Post Actions */}
                <div className="px-4 py-3 flex items-center justify-around border-t border-blue-100 dark:border-blue-900">
                  <button
                    onClick={() => toggleLike(post.id)}
                    className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-all duration-200 ${
                      post.liked
                        ? 'bg-red-50 dark:bg-red-900 text-red-600 dark:text-red-400'
                        : 'hover:bg-blue-100 dark:hover:bg-blue-900 text-blue-600 dark:text-blue-400'
                    }`}
                  >
                    <Heart
                      className={`h-5 w-5 ${post.liked ? 'fill-current' : ''}`}
                    />
                    <span className="text-sm">Like</span>
                  </button>
                  <button className="flex items-center space-x-2 px-4 py-2 rounded-lg hover:bg-blue-100 dark:hover:bg-blue-900 text-blue-600 dark:text-blue-400 transition-all duration-200">
                    <MessageCircle className="h-5 w-5" />
                    <span className="text-sm">Comment</span>
                  </button>
                  <button className="flex items-center space-x-2 px-4 py-2 rounded-lg hover:bg-blue-100 dark:hover:bg-blue-900 text-blue-600 dark:text-blue-400 transition-all duration-200">
                    <Share2 className="h-5 w-5" />
                    <span className="text-sm">Share</span>
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Right Sidebar */}
          <aside className="space-y-6">
            {/* Upcoming Events */}
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg border border-blue-200 dark:border-blue-900 overflow-hidden">
              <div className="bg-blue-900 text-white p-4">
                <h3 className="text-lg font-semibold">Upcoming Events</h3>
              </div>
              <div className="p-4 space-y-3">
                {upcomingEvents.map((event, idx) => (
                  <div
                    key={idx}
                    className="p-3 rounded-lg bg-blue-50 dark:bg-blue-900 border border-blue-200 dark:border-blue-800"
                  >
                    <h4 className="font-medium text-blue-900 dark:text-blue-100 mb-2">{event.title}</h4>
                    <div className="flex items-center text-xs text-blue-700 dark:text-blue-300 mb-1">
                      <Calendar className="h-3 w-3 mr-2" />
                      {event.date}
                    </div>
                    <p className="text-xs text-blue-700 dark:text-blue-300">{event.details}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Community Stats */}
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg border border-blue-200 dark:border-blue-900 overflow-hidden">
              <div className="bg-blue-900 text-white p-4">
                <h3 className="text-lg font-semibold">Community Stats</h3>
              </div>
              <div className="p-4 space-y-3">
                {communityStats.map((stat, idx) => (
                  <div
                    key={idx}
                    className="flex items-center justify-between p-2 rounded-lg bg-blue-50 dark:bg-blue-900"
                  >
                    <div className="flex items-center space-x-2">
                      <div className="p-2 rounded-full bg-blue-100 dark:bg-blue-800">
                        <stat.icon className="h-4 w-4 text-blue-900 dark:text-blue-400" />
                      </div>
                      <div>
                        <p className="text-xs text-blue-700 dark:text-blue-300">{stat.label}</p>
                        {stat.subtitle && (
                          <p className="text-xs text-blue-600 dark:text-blue-400">{stat.subtitle}</p>
                        )}
                      </div>
                    </div>
                    <p className="font-semibold text-blue-900 dark:text-blue-100">{stat.value}</p>
                  </div>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  )
}

import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { SVVVConnecLogo } from '../components/SVVVConnecLogo'
import { BookOpen, Users, BarChart3, Lock, Zap, ArrowRight, Sparkles, Star, CalendarDays, Globe } from 'lucide-react'

export const LandingPage = () => {
  const { role } = useAuth()
  const navigate = useNavigate()

  const roleFeatures: Record<string, { title: string; description: string; features: string[] }> = {
    student: {
      title: 'Welcome, Scholar!',
      description: 'Access your learning resources, track progress, and collaborate with peers.',
      features: ['Browse resource library', 'Track learning progress', 'Join study groups', 'Get personalized recommendations'],
    },
    teacher: {
      title: 'Welcome, Educator!',
      description: 'Manage your courses, monitor student progress, and create engaging content.',
      features: ['Create & manage courses', 'Monitor student progress', 'Share resources', 'View analytics & insights'],
    },
    admin: {
      title: 'Welcome, Administrator!',
      description: 'Oversee the entire platform, manage users, and configure system settings.',
      features: ['User management', 'Platform analytics', 'Content moderation', 'System configuration'],
    },
  }

  const currentRoleData = roleFeatures[role] || roleFeatures.student
  const heroStats = [
    { label: 'Active learners', value: '5K+' },
    { label: 'Resources curated', value: '12K+' },
    { label: 'Courses live', value: '540+' },
  ]

  const timeline = [
    { title: 'AI Bootcamp Applications Close', tag: 'Events', date: 'Dec 12' },
    { title: 'Campus Hackathon Finals', tag: 'Challenges', date: 'Dec 21' },
    { title: 'Winter Placement Drive', tag: 'Careers', date: 'Jan 04' },
  ]

  const quickActions = [
    { title: 'Discover learning circles', desc: 'Join curated micro-communities to speed-run your goals.', action: () => navigate('/student/community') },
    { title: 'Share a resource', desc: 'Turn your notes, decks, or videos into instant value for peers.', action: () => navigate('/library') },
    { title: 'Host a study sprint', desc: 'Create a three-day focus sprint with built-in reminders.', action: () => navigate('/student/community') },
  ]

  const communityStats = [
    { value: '230+', label: 'Campus lounge hours / week' },
    { value: '1,200+', label: 'Mentor sessions completed' },
    { value: '780+', label: 'Peer projects started' },
    { value: '68', label: 'Active micro communities' },
  ]

  const testimonials = [
    { quote: '“The collaborative study rooms changed the way my team prepares for exams.”', name: 'Priya Sharma · Student' },
    { quote: '“Tracking student progress is now effortless, insightful, and fast.”', name: 'Prof. Neha Sharma · Faculty' },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-purple-50 dark:from-slate-950 dark:via-blue-950 dark:to-purple-950 text-slate-900 dark:text-white">
      {/* Hero */}
      <section className="relative overflow-hidden pt-20 pb-16 px-4 sm:px-6 lg:px-8">
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-300/20 rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-300/20 rounded-full blur-3xl" />
        </div>

        <div className="max-w-6xl mx-auto grid gap-10 lg:grid-cols-[minmax(0,520px),minmax(0,360px)] items-stretch">
          <div className="space-y-8">
           {/* TOP HEADING — RIGHT BELOW NAVBAR */}
<div className="w-full text-center mt-4 mb-10">
<h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-black dark:text-white">
  SVVV-CONNECT
</h1>


  <p className="text-lg sm:text-xl font-light text-black/70">
    Connecting Minds, Sharing Knowledge, Growing Together
  </p>
</div>


            <div className="grid grid-cols-3 gap-4">
              {heroStats.map((stat) => (
                <div key={stat.label} className="rounded-2xl bg-white/80 dark:bg-slate-900/60 border border-white/40 dark:border-slate-800 p-4 shadow-sm text-center">
                  <p className="text-2xl font-bold text-blue-600 dark:text-blue-300">{stat.value}</p>
                  <p className="text-xs uppercase tracking-wide text-slate-500 dark:text-slate-400">{stat.label}</p>
                </div>
              ))}
            </div>

            <div className="bg-white/85 dark:bg-slate-800/80 backdrop-blur-xl rounded-3xl border border-white/60 dark:border-slate-700/60 p-8 shadow-xl space-y-8">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-gradient-to-br from-blue-500 to-purple-500 rounded-2xl text-white">
                  <BookOpen className="w-8 h-8" />
                </div>
                <div>
                  <p className="text-sm uppercase tracking-[0.5em] text-slate-500 dark:text-slate-400">For you</p>
                  <h2 className="text-3xl font-bold mb-1">{currentRoleData.title}</h2>
                  <p className="text-slate-600 dark:text-slate-300">{currentRoleData.description}</p>
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-3">
                {currentRoleData.features.map((feature, idx) => (
                  <div key={idx} className="flex items-center gap-3 p-4 rounded-2xl bg-gradient-to-br from-blue-50 to-purple-50 dark:from-slate-700/50 dark:to-slate-600/50">
                    <Zap className="w-5 h-5 text-blue-500 dark:text-blue-300 flex-shrink-0" />
                    <span className="text-sm font-medium">{feature}</span>
                  </div>
                ))}
              </div>

              <div className="flex flex-col sm:flex-row gap-3">
                <button
                  onClick={() => navigate('/dashboard')}
                  className="flex-1 inline-flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-blue-600 to-purple-600 px-5 py-3 text-white font-semibold shadow-lg shadow-purple-500/30 hover:-translate-y-0.5 transition"
                >
                  Go to Dashboard
                  <ArrowRight className="w-5 h-5" />
                </button>
                <button
                  onClick={() => navigate('/library')}
                  className="flex-1 inline-flex items-center justify-center gap-2 rounded-2xl border-2 border-blue-200 dark:border-blue-800 px-5 py-3 text-blue-600 dark:text-blue-300 font-semibold hover:bg-blue-50 dark:hover:bg-slate-800 transition"
                >
                  Browse Library
                  <ArrowRight className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>

          <div className="relative rounded-3xl border border-white/40 dark:border-slate-800 bg-white/90 dark:bg-slate-900/70 backdrop-blur-xl shadow-2xl p-8 flex flex-col justify-between">
            <div className="space-y-4">
              <p className="inline-flex items-center gap-2 text-sm font-semibold text-blue-600 dark:text-blue-300">
                <Sparkles className="w-4 h-4" /> Reserve this space
              </p>
              <h3 className="text-2xl font-semibold">Bring your 3D or AR library here.</h3>
              <p className="text-sm text-slate-600 dark:text-slate-300">
                Drop in a campus walkthrough, AR render, or dynamic stats visualizer. This panel is a dedicated canvas for future
                immersive experiences.
              </p>

              <div className="grid grid-cols-2 gap-3">
                {[
                  { value: '24', label: 'Live sessions', icon: Star },
                  { value: '83+', label: 'Mentor hours today', icon: Users },
                  { value: '12', label: 'Scholarships open', icon: Sparkles },
                  { value: '5', label: 'Hackathons this month', icon: CalendarDays },
                ].map((stat, idx) => (
                  <div key={idx} className="flex items-center gap-3 p-3 rounded-2xl bg-white/85 dark:bg-slate-800/80 border border-white/60 dark:border-slate-700/60">
                    <stat.icon className="w-5 h-5 text-blue-600 dark:text-blue-300" />
                    <div>
                      <p className="text-xl font-semibold">{stat.value}</p>
                      <p className="text-xs uppercase tracking-wide text-slate-500 dark:text-slate-400">{stat.label}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <button className="mt-6 inline-flex items-center justify-center gap-2 rounded-2xl bg-slate-900 text-white py-3 px-4 font-semibold hover:bg-slate-800 transition">
              Keep for immersive demo
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* Feature highlights */}
      <section className="px-4 sm:px-6 lg:px-8 pb-12">
        <div className="max-w-6xl mx-auto grid sm:grid-cols-3 gap-6">
          {[
            { icon: Users, title: 'Collaborate', desc: 'Connect with students and teachers across campus' },
            { icon: BarChart3, title: 'Track Progress', desc: 'Monitor your learning journey with detailed insights' },
            { icon: Lock, title: 'Secure & Private', desc: 'Your data is protected with enterprise-grade security' },
          ].map((item, idx) => {
            const Icon = item.icon
            return (
              <div key={idx} className="p-6 rounded-2xl bg-white/80 dark:bg-slate-800/70 border border-white/50 dark:border-slate-700/60 shadow hover:shadow-lg hover:shadow-blue-500/10 transition">
                <div className="p-3 bg-gradient-to-br from-blue-100 to-purple-100 dark:from-blue-900/30 dark:to-purple-900/30 rounded-xl mb-4 w-fit">
                  <Icon className="w-6 h-6 text-blue-600 dark:text-blue-300" />
                </div>
                <h3 className="font-semibold text-lg mb-1">{item.title}</h3>
                <p className="text-sm text-slate-600 dark:text-slate-400">{item.desc}</p>
              </div>
            )
          })}
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 border-t border-slate-200 dark:border-slate-800">
        <div className="max-w-6xl mx-auto">
          <div className="grid sm:grid-cols-3 gap-8 text-center">
            {[
              { label: 'Active Users', value: '5,000+' },
              { label: 'Resources', value: '10,000+' },
              { label: 'Courses', value: '500+' },
            ].map((stat, idx) => (
              <div key={idx}>
                <p className="text-4xl sm:text-5xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 dark:from-blue-400 dark:to-purple-400 bg-clip-text text-transparent mb-2">
                  {stat.value}
                </p>
                <p className="text-slate-600 dark:text-slate-400">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Community pulse */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white/70 dark:bg-slate-900/40 backdrop-blur">
        <div className="max-w-6xl mx-auto space-y-12">
          <div className="text-center space-y-3">
            <p className="inline-flex items-center gap-2 px-4 py-1 rounded-full bg-blue-100 text-blue-700 dark:bg-blue-900/40 dark:text-blue-200 text-sm font-semibold">
              <Sparkles className="w-4 h-4" /> Community Pulse
            </p>
            <h2 className="text-3xl font-bold">What’s buzzing right now?</h2>
            <p className="text-slate-600 dark:text-slate-300 max-w-2xl mx-auto">
              Real stories, upcoming happenings, and quick wins from the SVVVConnec community.
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-6">
            <div className="p-6 rounded-3xl bg-gradient-to-br from-blue-600 to-purple-600 text-white shadow-2xl relative overflow-hidden">
              <Star className="w-12 h-12 opacity-30 absolute -top-4 -right-4" />
              <p className="uppercase text-xs tracking-[0.3em] mb-4">Voices</p>
              {testimonials.map((item, idx) => (
                <div key={idx} className="mb-6 last:mb-0">
                  <p className="text-lg leading-relaxed">{item.quote}</p>
                  <p className="mt-3 text-sm text-blue-100">{item.name}</p>
                </div>
              ))}
            </div>

            <div className="rounded-3xl bg-white dark:bg-slate-800 p-6 border border-slate-100 dark:border-slate-700 shadow-xl">
              <p className="text-sm font-semibold text-blue-600 dark:text-blue-300 mb-4 flex items-center gap-2">
                <CalendarDays className="w-4 h-4" /> Upcoming cadence
              </p>
              <div className="space-y-4">
                {timeline.map((event) => (
                  <div key={event.title} className="flex gap-4 items-start">
                    <div className="px-3 py-2 rounded-2xl bg-blue-50 text-blue-700 text-sm font-semibold dark:bg-blue-900/40 dark:text-blue-100">
                      {event.date}
                    </div>
                    <div>
                      <p className="font-semibold">{event.title}</p>
                      <p className="text-xs text-slate-500 dark:text-slate-400 uppercase tracking-wide">{event.tag}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-3xl bg-slate-900 text-white p-6 shadow-xl">
              <p className="text-sm uppercase tracking-[0.4em] text-slate-400 mb-4">Jump in</p>
              <div className="space-y-4">
                {quickActions.map((item) => (
                  <button
                    key={item.title}
                    onClick={item.action}
                    className="w-full text-left bg-white/10 hover:bg-white/20 rounded-2xl px-4 py-3 transition flex items-start gap-3"
                  >
                    <ArrowRight className="w-4 h-4 mt-1" />
                    <div>
                      <p className="font-semibold">{item.title}</p>
                      <p className="text-sm text-slate-200">{item.desc}</p>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Global reach */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto rounded-3xl bg-gradient-to-r from-blue-50 to-purple-50 dark:from-slate-800 dark:to-slate-900 p-8 border border-white/50 dark:border-slate-800 shadow-xl">
          <div className="flex flex-col lg:flex-row items-center gap-6">
            <div className="flex-1 space-y-3">
              <p className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/70 text-blue-700 font-semibold">
                <Globe className="w-4 h-4" /> Global impact
              </p>
              <h3 className="text-2xl font-bold">Learning communities across 12 countries</h3>
              <p className="text-slate-600 dark:text-slate-300">
                SVVVConnec alumni are powering learning pods from San Francisco to Singapore. Join weekly experience-sharing
                lounges, culture jams, and global mentorship circles.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-4 flex-1">
              {communityStats.map((item) => (
                <div key={item.label} className="p-4 rounded-2xl bg-white/80 dark:bg-slate-900/70 border border-white/70 dark:border-slate-800 text-center">
                  <p className="text-3xl font-bold text-blue-600 dark:text-blue-300">{item.value}</p>
                  <p className="text-xs uppercase tracking-wide text-slate-500 dark:text-slate-400">{item.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

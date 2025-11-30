// import { useState } from 'react'
// import type { FormEvent } from 'react'
// import { motion } from 'framer-motion'
// import { Link, useNavigate } from 'react-router-dom'
// import { useAuth } from '../context/AuthContext'

// export const LoginPage = () => {
//   const { signIn, authLoading, authError, clearAuthError } = useAuth()
//   const [form, setForm] = useState({ email: '', password: '' })
//   const navigate = useNavigate()

//   const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
//     event.preventDefault()
//     clearAuthError()
//     const success = await signIn(form.email, form.password)
//     if (success) {
//       navigate('/dashboard')
//     }
//   }

//   return (
//     <div className="flex min-h-screen items-center justify-center bg-slate-950 text-white">
//       <motion.div
//         initial={{ opacity: 0, y: 20 }}
//         animate={{ opacity: 1, y: 0 }}
//         className="w-full max-w-md rounded-3xl border border-white/10 bg-slate-900/70 p-8 shadow-2xl"
//       >
//         <p className="text-xs uppercase tracking-[0.4em] text-slate-500">
//           campus connect
//         </p>
//         <h1 className="mt-2 text-3xl font-bold">Welcome back</h1>
//         <p className="text-sm text-slate-400">
//           Sign in with your Supabase account to unlock dashboards.
//         </p>
//         <form onSubmit={handleSubmit} className="mt-6 space-y-4">
//           <div>
//             <label className="text-xs uppercase tracking-wide text-slate-400">
//               Email
//             </label>
//             <input
//               type="email"
//               required
//               value={form.email}
//               onChange={(event) =>
//                 setForm((prev) => ({ ...prev, email: event.target.value }))
//               }
//               className="mt-1 w-full rounded-2xl border border-white/10 bg-transparent px-4 py-3 text-white focus:border-white/40 focus:outline-none"
//               placeholder="you@campus.edu"
//             />
//           </div>
//           <div>
//             <label className="text-xs uppercase tracking-wide text-slate-400">
//               Password
//             </label>
//             <input
//               type="password"
//               required
//               value={form.password}
//               onChange={(event) =>
//                 setForm((prev) => ({ ...prev, password: event.target.value }))
//               }
//               className="mt-1 w-full rounded-2xl border border-white/10 bg-transparent px-4 py-3 text-white focus:border-white/40 focus:outline-none"
//               placeholder="••••••••"
//             />
//           </div>
//           {authError && (
//             <p className="rounded-2xl bg-red-500/10 px-4 py-2 text-sm text-red-200">
//               {authError}
//             </p>
//           )}
//           <button
//             type="submit"
//             disabled={authLoading}
//             className="w-full rounded-2xl bg-white/90 py-3 text-base font-semibold text-slate-900 transition hover:bg-white disabled:opacity-70"
//           >
//             {authLoading ? 'Signing in…' : 'Sign in'}
//           </button>
//         </form>
//         <p className="mt-6 text-center text-sm text-slate-400">
//           Need an account?{' '}
//           <Link to="/signup" className="font-semibold text-white underline">
//             Create one
//           </Link>
//         </p>
//       </motion.div>
//     </div>
//   )
// }

import { useState } from 'react'
import type { FormEvent } from 'react'
import { motion } from 'framer-motion'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export const LoginPage = () => {
  const { signIn, authLoading, authError, clearAuthError } = useAuth()
  const [form, setForm] = useState({ email: '', password: '' })
  const navigate = useNavigate()

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    clearAuthError()
    const success = await signIn(form.email, form.password)
    if (success) navigate('/')
  }

  return (
    <div className="flex min-h-screen items-center justify-center 
      bg-gradient-to-b from-[#0E0F0F] to-[#1A1A1A] text-white">

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md rounded-3xl border border-white/10 
        bg-[#111111]/70 backdrop-blur-xl p-10 shadow-[0_0_50px_-10px_rgba(0,0,0,0.6)]"
      >

        <p className="text-xs tracking-[0.4em] text-[#A1BC98]/80 uppercase">
          campus connect
        </p>

        <h1 className="mt-3 text-4xl font-semibold text-[#D7C097]">
          Welcome Back
        </h1>

      
        <form onSubmit={handleSubmit} className="mt-8 space-y-5">
          
          {/* Email */}
          <div>
            <label className="text-xs uppercase tracking-wide text-gray-300">
              Email
            </label>
            <input
              type="email"
              required
              value={form.email}
              onChange={(e) =>
                setForm((prev) => ({ ...prev, email: e.target.value }))
              }
              className="mt-2 w-full rounded-2xl border border-white/10 
              bg-black/30 backdrop-blur-sm px-4 py-3 text-white 
              focus:border-[#A1BC98] focus:ring-2 focus:ring-[#A1BC98]/40 
              outline-none transition"
              placeholder="you@campus.edu"
            />
          </div>

          {/* Password */}
          <div>
            <label className="text-xs uppercase tracking-wide text-gray-300">
              Password
            </label>
            <input
              type="password"
              required
              value={form.password}
              onChange={(e) =>
                setForm((prev) => ({ ...prev, password: e.target.value }))
              }
              className="mt-2 w-full rounded-2xl border border-white/10 
              bg-black/30 backdrop-blur-sm px-4 py-3 text-white 
              focus:border-[#A1BC98] focus:ring-2 focus:ring-[#A1BC98]/40 
              outline-none transition"
              placeholder="••••••••"
            />
          </div>

          {authError && (
            <p className="rounded-xl bg-red-500/15 px-4 py-2 text-sm text-red-300">
              {authError}
            </p>
          )}

          <button
            type="submit"
            disabled={authLoading}
            className="w-full rounded-2xl bg-gradient-to-r 
            from-[#D7C097] to-[#A1BC98] py-3 text-base font-semibold 
            text-black shadow-lg shadow-black/20 hover:opacity-90 
            transition disabled:opacity-70"
          >
            {authLoading ? 'Signing in…' : 'Sign In'}
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-gray-400">
          Need an account?{' '}
          <Link to="/signup" className="font-semibold text-[#D7C097] underline">
            Create one
          </Link>
        </p>

      </motion.div>
    </div>
  )
}
